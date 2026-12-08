package socialapi

import (
	"database/sql"
	"fmt"
	"hash/fnv"
	"net/http"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"golang.org/x/text/unicode/norm"

	"next/internal/auth"
	"next/internal/db"
	"next/internal/httpx"
	"next/internal/moderation"
	"next/internal/ratelimit"
)

const lockStripeCount = 256

type Handler struct {
	db        *sql.DB
	auth      *auth.Service
	sec       httpx.SecurityHeaders
	welcomeMu sync.Mutex
	skbSeedMu sync.Mutex
	stripes   [lockStripeCount]sync.Mutex
}

func NewHandler(database *sql.DB, authSvc *auth.Service, sec httpx.SecurityHeaders) *Handler {
	return &Handler{
		db:   database,
		auth: authSvc,
		sec:  sec,
	}
}

func (h *Handler) lockKey(key string) func() {
	hasher := fnv.New32a()
	_, _ = hasher.Write([]byte(key))
	mu := &h.stripes[hasher.Sum32()%lockStripeCount]
	mu.Lock()
	return func() { mu.Unlock() }
}

func (h *Handler) Register(mux *http.ServeMux) {
	mux.HandleFunc("/api/chat", h.handleChat)
	mux.HandleFunc("/api/chat/{id}", h.handleChatByID)

	mux.HandleFunc("/api/skb-requests", h.handleSkbRequests)

	mux.HandleFunc("/api/duels", h.handleDuels)
	mux.HandleFunc("/api/duels/{code}", h.handleDuelByCode)
	mux.HandleFunc("/api/duels/{code}/join", h.handleDuelJoin)
	mux.HandleFunc("/api/duels/{code}/start", h.handleDuelStart)
	mux.HandleFunc("/api/duels/{code}/answer", h.handleDuelAnswer)
	mux.HandleFunc("/api/duels/{code}/submit", h.handleDuelSubmit)
	mux.HandleFunc("/api/duels/{code}/rematch", h.handleDuelRematch)

	mux.HandleFunc("/api/study-rooms", h.handleStudyRooms)
	mux.HandleFunc("/api/study-rooms/{code}", h.handleStudyRoomByCode)
	mux.HandleFunc("/api/study-rooms/{code}/join", h.handleStudyRoomJoin)
	mux.HandleFunc("/api/study-rooms/{code}/start", h.handleStudyRoomStart)
	mux.HandleFunc("/api/study-rooms/{code}/answer", h.handleStudyRoomAnswer)
	mux.HandleFunc("/api/study-rooms/{code}/submit", h.handleStudyRoomSubmit)
}

var reWhitespace = regexp.MustCompile(`\s+`)

func sliceCap(s string, maxLen int) string {
	r := []rune(s)
	if len(r) > maxLen {
		return string(r[:maxLen])
	}
	return s
}

func strField(m map[string]any, key string) string {
	v, ok := m[key]
	if !ok || v == nil {
		return ""
	}
	if s, ok := v.(string); ok {
		return s
	}
	return ""
}

func (h *Handler) ensureWelcomeMessage(channel string) {
	h.welcomeMu.Lock()
	defer h.welcomeMu.Unlock()

	var cnt int
	if err := h.db.QueryRow(`SELECT COUNT(*) FROM CommunityChatMessage WHERE channel = ?`, channel).Scan(&cnt); err != nil || cnt > 0 {
		return
	}
	var adminID string
	if err := h.db.QueryRow(`SELECT id FROM User WHERE role = 'ADMIN' ORDER BY createdAt ASC LIMIT 1`).Scan(&adminID); err != nil {
		return
	}
	var welcomePin string
	for _, c := range moderation.ChatChannels {
		if c.ID == channel {
			welcomePin = c.WelcomePin
			break
		}
	}
	if welcomePin == "" {
		return
	}
	_, _ = h.db.Exec(`
		INSERT INTO CommunityChatMessage (id, channel, userId, body, isPinned, isDeleted, createdAt)
		VALUES (?, ?, ?, ?, 1, 0, ?)
	`, db.NewID(), channel, adminID, welcomePin, db.NowMillis())
}

type chatMsgUser struct {
	ID             string  `json:"id"`
	Name           string  `json:"name"`
	Role           string  `json:"role"`
	TargetInstansi *string `json:"targetInstansi"`
}

type chatMsgReply struct {
	ID       string `json:"id"`
	Body     string `json:"body"`
	UserName string `json:"userName"`
}

type chatMsgDTO struct {
	ID        string        `json:"id"`
	Channel   string        `json:"channel"`
	Body      string        `json:"body"`
	IsPinned  bool          `json:"isPinned"`
	CreatedAt string        `json:"createdAt"`
	User      chatMsgUser   `json:"user"`
	ReplyTo   *chatMsgReply `json:"replyTo"`
}

func (h *Handler) fetchChatMessages(whereClause string, args []any, limit int) []chatMsgDTO {
	rows, err := h.db.Query(`
		SELECT m.id, m.channel, m.body, m.isPinned, m.createdAt,
		       u.id, u.name, u.role, u.targetInstansi,
		       r.id, r.body, r.isDeleted, ru.name
		FROM CommunityChatMessage m
		JOIN User u ON u.id = m.userId
		LEFT JOIN CommunityChatMessage r ON r.id = m.replyToId
		LEFT JOIN User ru ON ru.id = r.userId
		WHERE `+whereClause+`
		ORDER BY m.createdAt DESC
		LIMIT ?
	`, append(args, limit)...)
	if err != nil {
		return []chatMsgDTO{}
	}
	defer rows.Close()

	list := []chatMsgDTO{}
	for rows.Next() {
		var item chatMsgDTO
		var pinnedInt int
		var ct db.PrismaTime
		var tInst sql.NullString
		var rID, rBody, rUserName sql.NullString
		var rDeleted sql.NullInt64
		if rows.Scan(
			&item.ID, &item.Channel, &item.Body, &pinnedInt, &ct,
			&item.User.ID, &item.User.Name, &item.User.Role, &tInst,
			&rID, &rBody, &rDeleted, &rUserName,
		) != nil {
			continue
		}
		item.IsPinned = pinnedInt != 0
		item.CreatedAt = ct.ISOString()
		if tInst.Valid {
			s := tInst.String
			item.User.TargetInstansi = &s
		}
		if rID.Valid && (!rDeleted.Valid || rDeleted.Int64 == 0) {
			item.ReplyTo = &chatMsgReply{
				ID:       rID.String,
				Body:     sliceCap(rBody.String, 90),
				UserName: rUserName.String,
			}
		}
		list = append(list, item)
	}
	return list
}

func (h *Handler) handleChat(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		ip := ratelimit.GetRateLimitIP(r)
		rl := ratelimit.Check("chat-read:"+ip, 120, 60_000)
		if !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		mode := r.URL.Query().Get("mode")
		sessionUser := h.auth.GetSessionUser(r)
		if sessionUser == nil {
			if mode == "summary" {
				// Preserve exact key order: authenticated, channels
				type guestSummary struct {
					Authenticated bool           `json:"authenticated"`
					Channels      map[string]any `json:"channels"`
				}
				httpx.WriteJSON(w, h.sec, http.StatusOK, guestSummary{
					Authenticated: false,
					Channels:      map[string]any{},
				}, nil)
				return
			}
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Chat komunitas khusus untuk member yang sudah masuk.")
			return
		}

		if mode == "summary" {
			channels := make(map[string]any, len(moderation.ChatChannels))
			for _, ch := range moderation.ChatChannels {
				var mID, mBody, uID, uName, uRole string
				var ct db.PrismaTime
				err := h.db.QueryRow(`
					SELECT m.id, m.body, m.createdAt, u.id, u.name, u.role
					FROM CommunityChatMessage m
					JOIN User u ON u.id = m.userId
					WHERE m.channel = ? AND m.isDeleted = 0
					ORDER BY m.createdAt DESC LIMIT 1
				`, ch.ID).Scan(&mID, &mBody, &ct, &uID, &uName, &uRole)
				if err == nil {
					channels[ch.ID] = map[string]any{
						"id":        mID,
						"body":      sliceCap(mBody, 110),
						"createdAt": ct.ISOString(),
						"isMine":    uID == sessionUser.ID,
						"userName":  uName,
						"userRole":  uRole,
					}
				} else {
					channels[ch.ID] = nil
				}
			}
			httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
				"authenticated": true,
				"channels":      channels,
			}, nil)
			return
		}

		rawChannel := r.URL.Query().Get("channel")
		if !moderation.IsValidChannel(rawChannel) {
			rawChannel = "umum"
		}
		h.ensureWelcomeMessage(rawChannel)

		var me map[string]any
		var dbID, dbName, dbRole string
		var dbInst sql.NullString
		var mutedUntil db.PrismaTime
		if err := h.db.QueryRow(`SELECT id, name, role, targetInstansi, chatMutedUntil FROM User WHERE id = ?`, sessionUser.ID).
			Scan(&dbID, &dbName, &dbRole, &dbInst, &mutedUntil); err == nil {
			var instPtr *string
			if dbInst.Valid {
				s := dbInst.String
				instPtr = &s
			}
			var mutedPtr *string
			if mutedUntil.Valid && mutedUntil.Time.UnixMilli() > time.Now().UnixMilli() {
				s := mutedUntil.ISOString()
				mutedPtr = &s
			}
			me = map[string]any{
				"id":             dbID,
				"name":           dbName,
				"role":           dbRole,
				"targetInstansi": instPtr,
				"mutedUntil":     mutedPtr,
			}
		}

		recent := h.fetchChatMessages("m.channel = ? AND m.isDeleted = 0", []any{rawChannel}, 60)
		for i, j := 0, len(recent)-1; i < j; i, j = i+1, j-1 {
			recent[i], recent[j] = recent[j], recent[i]
		}
		pinned := h.fetchChatMessages("m.channel = ? AND m.isDeleted = 0 AND m.isPinned = 1", []any{rawChannel}, 2)

		var activeCount24h int
		sinceMs := time.Now().UnixMilli() - 24*60*60*1000
		_ = h.db.QueryRow(`SELECT COUNT(DISTINCT userId) FROM CommunityChatMessage WHERE isDeleted = 0 AND createdAt >= ?`, sinceMs).Scan(&activeCount24h)

		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"channel":        rawChannel,
			"me":             me,
			"pinned":         pinned,
			"messages":       recent,
			"activeCount24h": activeCount24h,
		}, nil)

	case http.MethodPost:
		sessionUser := h.auth.GetSessionUser(r)
		if sessionUser == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan masuk terlebih dahulu untuk mengirim pesan.")
			return
		}
		var dbID, dbName, dbRole string
		var dbInst sql.NullString
		var mutedUntil db.PrismaTime
		if err := h.db.QueryRow(`SELECT id, name, role, targetInstansi, chatMutedUntil FROM User WHERE id = ?`, sessionUser.ID).
			Scan(&dbID, &dbName, &dbRole, &dbInst, &mutedUntil); err != nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Akun tidak ditemukan.")
			return
		}
		if mutedUntil.Valid && mutedUntil.Time.UnixMilli() > time.Now().UnixMilli() {
			httpx.WriteError(w, h.sec, http.StatusForbidden, "Akun kamu sedang dibatasi mengirim pesan sementara oleh Admin.")
			return
		}

		isAdmin := dbRole == "ADMIN"
		if !isAdmin {
			ip := ratelimit.GetRateLimitIP(r)
			if !ratelimit.Check("chat-post-ip:"+ip, 25, 5*60_000).Allowed {
				httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak pesan dari jaringan ini. Coba beberapa menit lagi.")
				return
			}
			if burst := ratelimit.Check("chat-burst:"+dbID, 1, 4_000); !burst.Allowed {
				httpx.WriteError(w, h.sec, http.StatusTooManyRequests, fmt.Sprintf("Tunggu %d detik sebelum mengirim pesan lagi.", burst.RetryAfterSec))
				return
			}
			if !ratelimit.Check("chat-sustained:"+dbID, 12, 5*60_000).Allowed {
				httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Batas pengiriman pesan tercapai. Coba lagi beberapa menit lagi.")
				return
			}
		}

		var payload map[string]any
		if err := httpx.DecodeJSON(r, &payload); err != nil || payload == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
			return
		}
		rawChannel := strField(payload, "channel")
		if rawChannel == "" {
			rawChannel = "umum"
		}
		if !moderation.IsValidChannel(rawChannel) {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Channel chat tidak dikenal.")
			return
		}
		cleanedBody, errMsg := moderation.SanitizeAndValidateChatBody(strField(payload, "body"), isAdmin)
		if errMsg != "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, errMsg)
			return
		}

		if !isAdmin {
			var dupID string
			if err := h.db.QueryRow(`
				SELECT id FROM CommunityChatMessage
				WHERE userId = ? AND channel = ? AND body = ? AND createdAt >= ? LIMIT 1
			`, dbID, rawChannel, cleanedBody, time.Now().UnixMilli()-30_000).Scan(&dupID); err == nil {
				httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Pesan yang sama baru saja dikirim.")
				return
			}
		}

		var validReplyID *string
		var replyDTO *chatMsgReply
		if rawReply := strings.TrimSpace(strField(payload, "replyToId")); rawReply != "" {
			var rID, rBody, rUserName string
			if err := h.db.QueryRow(`
				SELECT m.id, m.body, u.name
				FROM CommunityChatMessage m JOIN User u ON u.id = m.userId
				WHERE m.id = ? AND m.channel = ? AND m.isDeleted = 0
			`, rawReply, rawChannel).Scan(&rID, &rBody, &rUserName); err == nil {
				validReplyID = &rID
				replyDTO = &chatMsgReply{ID: rID, Body: sliceCap(rBody, 90), UserName: rUserName}
			}
		}

		newID := db.NewID()
		nowMs := db.NowMillis()
		_, err := h.db.Exec(`
			INSERT INTO CommunityChatMessage (id, channel, userId, replyToId, body, isPinned, isDeleted, createdAt)
			VALUES (?, ?, ?, ?, ?, 0, 0, ?)
		`, newID, rawChannel, dbID, validReplyID, cleanedBody, nowMs)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mengirim pesan.")
			return
		}

		var instPtr *string
		if dbInst.Valid {
			s := dbInst.String
			instPtr = &s
		}
		t, _ := db.ParsePrismaTime(nowMs)
		msg := chatMsgDTO{
			ID:        newID,
			Channel:   rawChannel,
			Body:      cleanedBody,
			IsPinned:  false,
			CreatedAt: db.FormatJSISO(t),
			User:      chatMsgUser{ID: dbID, Name: dbName, Role: dbRole, TargetInstansi: instPtr},
			ReplyTo:   replyDTO,
		}
		httpx.WriteJSON(w, h.sec, http.StatusCreated, map[string]any{"message": msg}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) handleChatByID(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	switch r.Method {
	case http.MethodPatch:
		user := h.auth.GetSessionUser(r)
		if user == nil || user.Role != "ADMIN" {
			httpx.WriteError(w, h.sec, http.StatusForbidden, "Khusus Admin.")
			return
		}
		rate := ratelimit.Check("chat-mod:admin:"+user.ID, 60, 60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak aksi moderasi. Coba lagi sebentar lagi.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}

		var payload map[string]any
		_ = httpx.DecodeJSON(r, &payload)
		action := strField(payload, "action")

		var msgUserID, msgUserRole string
		var isDeleted int
		if err := h.db.QueryRow(`
			SELECT m.userId, u.role, m.isDeleted
			FROM CommunityChatMessage m JOIN User u ON u.id = m.userId
			WHERE m.id = ?
		`, id).Scan(&msgUserID, &msgUserRole, &isDeleted); err != nil || isDeleted != 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Pesan tidak ditemukan.")
			return
		}

		if action == "pin" || action == "unpin" {
			nextPinned := action == "pin"
			_, _ = h.db.Exec(`UPDATE CommunityChatMessage SET isPinned = ? WHERE id = ?`, db.BoolToInt(nextPinned), id)
			httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "isPinned": nextPinned}, nil)
			return
		}
		if action == "mute" {
			if msgUserRole == "ADMIN" {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tidak dapat membisukan akun Admin.")
				return
			}
			mutedUntilMs := time.Now().UnixMilli() + 24*60*60*1000
			tx, err := h.db.Begin()
			if err != nil {
				httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memproses aksi moderasi.")
				return
			}
			_, err1 := tx.Exec(`UPDATE User SET chatMutedUntil = ?, updatedAt = ? WHERE id = ?`, mutedUntilMs, db.NowMillis(), msgUserID)
			_, err2 := tx.Exec(`UPDATE CommunityChatMessage SET isDeleted = 1, isPinned = 0 WHERE id = ?`, id)
			if err1 != nil || err2 != nil {
				_ = tx.Rollback()
				httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memproses aksi moderasi.")
				return
			}
			if err := tx.Commit(); err != nil {
				httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memproses aksi moderasi.")
				return
			}
			t, _ := db.ParsePrismaTime(mutedUntilMs)
			httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "mutedUntil": db.FormatJSISO(t)}, nil)
			return
		}
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Aksi tidak valid.")

	case http.MethodDelete:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
			return
		}
		rate := ratelimit.Check("chat-del:user:"+user.ID, 30, 60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak permintaan hapus pesan. Coba lagi sebentar lagi.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}
		var msgUserID string
		var isDeleted int
		if err := h.db.QueryRow(`SELECT userId, isDeleted FROM CommunityChatMessage WHERE id = ?`, id).Scan(&msgUserID, &isDeleted); err != nil || isDeleted != 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Pesan tidak ditemukan.")
			return
		}
		if user.Role != "ADMIN" && msgUserID != user.ID {
			httpx.WriteError(w, h.sec, http.StatusForbidden, "Kamu hanya bisa menghapus pesanmu sendiri.")
			return
		}
		_, _ = h.db.Exec(`UPDATE CommunityChatMessage SET isDeleted = 1, isPinned = 0 WHERE id = ?`, id)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

var starterSkbRequests = []struct {
	Title    string
	Instansi string
	Notes    string
}{
	{"Pranata Komputer Ahli Pertama", "Kementerian / Pemda", "Algoritma, Basis Data, Jaringan, Keamanan Informasi & SPBE"},
	{"Perawat Terampil & Ahli Pertama", "Kemenkes / RSUD Pemda", "Asuhan Keperawatan, UU Kesehatan, Etika & Keselamatan Pasien"},
	{"Analis Kebijakan Ahli Pertama", "Kementerian / Lembaga", "Perumusan Kebijakan Publik, Tata Kelola Pemerintahan & Evaluasi"},
	{"Auditor Ahli Pertama", "Inspektorat / BPKP / BPK", "Audit Sektor Publik, SPIP, Manajemen Risiko & Akuntansi Pemerintah"},
}

func (h *Handler) ensureStarterSkbRequests() {
	h.skbSeedMu.Lock()
	defer h.skbSeedMu.Unlock()

	var cnt int
	if err := h.db.QueryRow(`SELECT COUNT(*) FROM SkbRequest`).Scan(&cnt); err != nil || cnt > 0 {
		return
	}
	var adminID string
	if err := h.db.QueryRow(`SELECT id FROM User WHERE role = 'ADMIN' ORDER BY createdAt ASC LIMIT 1`).Scan(&adminID); err != nil {
		return
	}
	for _, item := range starterSkbRequests {
		nowMs := db.NowMillis()
		_, _ = h.db.Exec(`
			INSERT INTO SkbRequest (id, title, instansi, notes, status, userId, createdAt, updatedAt)
			VALUES (?, ?, ?, ?, 'OPEN', ?, ?, ?)
		`, db.NewID(), item.Title, item.Instansi, item.Notes, adminID, nowMs, nowMs)
	}
}

func cleanSkbText(raw string, maxLen int) string {
	s := moderation.StripUnsafeControlChars(raw)
	s = strings.TrimSpace(reWhitespace.ReplaceAllString(s, " "))
	return sliceCap(s, maxLen)
}

func (h *Handler) handleSkbRequests(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		ip := ratelimit.GetRateLimitIP(r)
		if !ratelimit.Check("skb-req-get:"+ip, 90, 60_000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		h.ensureStarterSkbRequests()
		sessionUser := h.auth.GetSessionUser(r)

		rows, err := h.db.Query(`
			SELECT r.id, r.title, r.instansi, r.notes, r.status, r.userId, r.createdAt, u.name
			FROM SkbRequest r
			JOIN User u ON u.id = r.userId
			ORDER BY r.createdAt DESC
			LIMIT 60
		`)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memuat daftar request SKB.")
			return
		}
		defer rows.Close()

		type skbItem struct {
			ID         string `json:"id"`
			Title      string `json:"title"`
			Instansi   string `json:"instansi"`
			Notes      string `json:"notes"`
			Status     string `json:"status"`
			CreatedAt  string `json:"createdAt"`
			AuthorName string `json:"authorName"`
			IsMine     bool   `json:"isMine"`
			VoteCount  int    `json:"voteCount"`
			HasVoted   bool   `json:"hasVoted"`
			createdMs  int64
		}

		items := []skbItem{}
		idxByID := map[string]int{}
		for rows.Next() {
			var it skbItem
			var ownerID string
			var ct db.PrismaTime
			if rows.Scan(&it.ID, &it.Title, &it.Instansi, &it.Notes, &it.Status, &ownerID, &ct, &it.AuthorName) != nil {
				continue
			}
			it.CreatedAt = ct.ISOString()
			it.createdMs = ct.Time.UnixMilli()
			if sessionUser != nil && ownerID == sessionUser.ID {
				it.IsMine = true
			}
			idxByID[it.ID] = len(items)
			items = append(items, it)
		}

		if len(items) > 0 {
			if vRows, err := h.db.Query(`SELECT requestId, userId FROM SkbRequestVote`); err == nil {
				defer vRows.Close()
				for vRows.Next() {
					var reqID, uID string
					if vRows.Scan(&reqID, &uID) == nil {
						if idx, ok := idxByID[reqID]; ok {
							items[idx].VoteCount++
							if sessionUser != nil && uID == sessionUser.ID {
								items[idx].HasVoted = true
							}
						}
					}
				}
			}
		}

		sort.SliceStable(items, func(i, j int) bool {
			aDone := items[i].Status == "DONE"
			bDone := items[j].Status == "DONE"
			if aDone != bDone {
				return !aDone
			}
			if items[i].VoteCount != items[j].VoteCount {
				return items[i].VoteCount > items[j].VoteCount
			}
			return items[i].createdMs > items[j].createdMs
		})

		// Preserve exact JS key order: items, isAdmin, isLoggedIn
		type skbListResp struct {
			Items      []skbItem `json:"items"`
			IsAdmin    bool      `json:"isAdmin"`
			IsLoggedIn bool      `json:"isLoggedIn"`
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, skbListResp{
			Items:      items,
			IsAdmin:    sessionUser != nil && sessionUser.Role == "ADMIN",
			IsLoggedIn: sessionUser != nil,
		}, nil)

	case http.MethodPost:
		sessionUser := h.auth.GetSessionUser(r)
		if sessionUser == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Masuk terlebih dahulu untuk mengirim request soal SKB.")
			return
		}
		var dbID, dbName, dbRole string
		var mutedUntil db.PrismaTime
		if err := h.db.QueryRow(`SELECT id, name, role, chatMutedUntil FROM User WHERE id = ?`, sessionUser.ID).
			Scan(&dbID, &dbName, &dbRole, &mutedUntil); err != nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Akun tidak ditemukan.")
			return
		}
		if mutedUntil.Valid && mutedUntil.Time.UnixMilli() > time.Now().UnixMilli() {
			httpx.WriteError(w, h.sec, http.StatusForbidden, "Akun kamu sedang dibatasi mengirim kiriman sementara oleh Admin.")
			return
		}
		isAdmin := dbRole == "ADMIN"
		if !isAdmin {
			ip := ratelimit.GetRateLimitIP(r)
			if !ratelimit.Check("skb-req-post-ip:"+ip, 12, 24*60*60*1000).Allowed {
				httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak request dari jaringan ini. Coba lagi besok.")
				return
			}
			if !ratelimit.Check("skb-req-post:"+dbID, 5, 24*60*60*1000).Allowed {
				httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Batas maksimal 5 request soal SKB per hari telah tercapai.")
				return
			}
		}

		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
			return
		}
		title := cleanSkbText(strField(body, "title"), 90)
		instansi := cleanSkbText(strField(body, "instansi"), 60)
		notes := cleanSkbText(strField(body, "notes"), 220)
		if len([]rune(title)) < 4 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Nama formasi/jabatan minimal 4 karakter.")
			return
		}

		var combinedParts []string
		for _, p := range []string{title, instansi, notes} {
			if p != "" {
				combinedParts = append(combinedParts, p)
			}
		}
		if _, errMsg := moderation.CheckModerationPolicy(strings.Join(combinedParts, " "), isAdmin); errMsg != "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, errMsg)
			return
		}

		normTitle := strings.ToLower(norm.NFKC.String(title))
		if eRows, err := h.db.Query(`SELECT title FROM SkbRequest`); err == nil {
			defer eRows.Close()
			for eRows.Next() {
				var existingTitle string
				if eRows.Scan(&existingTitle) == nil && strings.ToLower(norm.NFKC.String(existingTitle)) == normTitle {
					httpx.WriteError(w, h.sec, http.StatusConflict,
						"Formasi tersebut sudah ada di daftar request. Silakan klik tombol upvote (▲) pada formasi tersebut!")
					return
				}
			}
		}

		newID := db.NewID()
		nowMs := db.NowMillis()
		tx, err := h.db.Begin()
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mengirim request soal SKB.")
			return
		}
		_, err1 := tx.Exec(`
			INSERT INTO SkbRequest (id, title, instansi, notes, status, userId, createdAt, updatedAt)
			VALUES (?, ?, ?, ?, 'OPEN', ?, ?, ?)
		`, newID, title, instansi, notes, dbID, nowMs, nowMs)
		_, err2 := tx.Exec(`
			INSERT INTO SkbRequestVote (id, requestId, userId, createdAt)
			VALUES (?, ?, ?, ?)
		`, db.NewID(), newID, dbID, nowMs)
		if err1 != nil || err2 != nil {
			_ = tx.Rollback()
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mengirim request soal SKB.")
			return
		}
		if err := tx.Commit(); err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mengirim request soal SKB.")
			return
		}

		t, _ := db.ParsePrismaTime(nowMs)
		httpx.WriteJSON(w, h.sec, http.StatusCreated, map[string]any{
			"item": map[string]any{
				"id":         newID,
				"title":      title,
				"instansi":   instansi,
				"notes":      notes,
				"status":     "OPEN",
				"createdAt":  db.FormatJSISO(t),
				"authorName": dbName,
				"isMine":     true,
				"voteCount":  1,
				"hasVoted":   true,
			},
		}, nil)

	case http.MethodPatch:
		sessionUser := h.auth.GetSessionUser(r)
		if sessionUser == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan masuk untuk melakukan vote.")
			return
		}
		if !ratelimit.Check("skb-req-patch:"+sessionUser.ID, 30, 60_000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak klik dalam waktu singkat. Coba sebentar lagi.")
			return
		}
		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil || strField(body, "id") == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Permintaan tidak valid.")
			return
		}
		targetID := strField(body, "id")
		var existsID string
		if err := h.db.QueryRow(`SELECT id FROM SkbRequest WHERE id = ?`, targetID).Scan(&existsID); err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Request tidak ditemukan.")
			return
		}

		if strField(body, "action") == "status" {
			if sessionUser.Role != "ADMIN" {
				httpx.WriteError(w, h.sec, http.StatusForbidden, "Khusus Admin.")
				return
			}
			nextStatus := strField(body, "status")
			if nextStatus != "OPEN" && nextStatus != "IN_PROGRESS" && nextStatus != "DONE" {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, "Status tidak valid.")
				return
			}
			_, _ = h.db.Exec(`UPDATE SkbRequest SET status = ?, updatedAt = ? WHERE id = ?`, nextStatus, db.NowMillis(), targetID)
			httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "status": nextStatus}, nil)
			return
		}

		var existingVoteID string
		hasVoted := false
		if err := h.db.QueryRow(`SELECT id FROM SkbRequestVote WHERE requestId = ? AND userId = ?`, targetID, sessionUser.ID).Scan(&existingVoteID); err == nil {
			_, _ = h.db.Exec(`DELETE FROM SkbRequestVote WHERE requestId = ? AND userId = ?`, targetID, sessionUser.ID)
			hasVoted = false
		} else {
			_, _ = h.db.Exec(`INSERT OR IGNORE INTO SkbRequestVote (id, requestId, userId, createdAt) VALUES (?, ?, ?, ?)`,
				db.NewID(), targetID, sessionUser.ID, db.NowMillis())
			hasVoted = true
		}
		var voteCount int
		_ = h.db.QueryRow(`SELECT COUNT(*) FROM SkbRequestVote WHERE requestId = ?`, targetID).Scan(&voteCount)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "hasVoted": hasVoted, "voteCount": voteCount}, nil)

	case http.MethodDelete:
		sessionUser := h.auth.GetSessionUser(r)
		if sessionUser == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Tidak diizinkan.")
			return
		}
		if !ratelimit.Check("skb-req-del:"+sessionUser.ID, 20, 60_000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		id := r.URL.Query().Get("id")
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID diperlukan.")
			return
		}
		var ownerID string
		if err := h.db.QueryRow(`SELECT userId FROM SkbRequest WHERE id = ?`, id).Scan(&ownerID); err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Request tidak ditemukan.")
			return
		}
		if ownerID != sessionUser.ID && sessionUser.Role != "ADMIN" {
			httpx.WriteError(w, h.sec, http.StatusForbidden, "Tidak diizinkan menghapus request ini.")
			return
		}
		_, _ = h.db.Exec(`DELETE FROM SkbRequest WHERE id = ?`, id)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}
