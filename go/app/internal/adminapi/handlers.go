package adminapi

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"math"
	"net"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"
	"time"

	"next/internal/auth"
	"next/internal/db"
	"next/internal/httpx"
	"next/internal/moderation"
	"next/internal/ratelimit"
)

const (
	defaultTTSModel = "eleven_v4"
	parseOrigin     = "https://cpnsbisa.com"
)

type voiceInfo struct {
	ID    string `json:"id"`
	Label string `json:"label"`
}

var promoVoices = map[string]voiceInfo{
	"george":  {ID: "JBFqnCBsd6RMkjVDRZzb", Label: "George (Pria, Narasi)"},
	"jessica": {ID: "cgSgspJ2msm6clMCkdW9", Label: "Jessica (Wanita, Ceria & Hangat)"},
	"liam":    {ID: "TX3LPaxmHKxFdv7VOQHJ", Label: "Liam (Pria, Energik Sosmed)"},
	"charlie": {ID: "IKne3meq5aSn9XLyUdCD", Label: "Charlie (Pria, Percaya Diri)"},
	"alice":   {ID: "Xb7hH8MSUJpSbSDYk0k2", Label: "Alice (Wanita, Edukatif)"},
	"sarah":   {ID: "EXAVITQu4vr4xnSDxMaL", Label: "Sarah (Wanita, Ramah)"},
	"daniel":  {ID: "onwK4e9ZLuTAKqWW03F9", Label: "Daniel (Pria, Tegas)"},
}

var (
	reSafeID        = regexp.MustCompile(`^[a-zA-Z0-9_-]{8,64}$`)
	reSlugClean     = regexp.MustCompile(`[^a-z0-9]+`)
	reControlChars  = regexp.MustCompile(`[\x00-\x1F\x7F]`)
	reVoiceID       = regexp.MustCompile(`^[A-Za-z0-9]{15,32}$`)
	reYouTubeID     = regexp.MustCompile(`^[a-zA-Z0-9_-]{11}$`)
	reDirectVidExt  = regexp.MustCompile(`(?i)\.(mp4|webm|m4v)(\?.*)?$`)
	allowedBadges   = map[string]bool{"INFO": true, "TRYOUT": true, "JADWAL": true}
	allowedPkgTypes = map[string]bool{"SKD": true, "SKB": true, "MINI_DRILL": true}
	allowedPGKeys   = map[string]bool{"TWK": true, "TIU": true, "TKP": true, "SKB": true}
	allowedLabels   = map[string]bool{"A": true, "B": true, "C": true, "D": true, "E": true}
	allowedVidCats  = map[string]bool{"PANDUAN": true, "FORMASI": true, "TIU": true, "TWK": true, "TKP": true, "SKB": true}

	adminHTTPClient = &http.Client{
		Transport: &http.Transport{
			DialContext: (&net.Dialer{
				Timeout:   5 * time.Second,
				KeepAlive: 30 * time.Second,
			}).DialContext,
			TLSHandshakeTimeout:   5 * time.Second,
			ResponseHeaderTimeout: 30 * time.Second,
			IdleConnTimeout:       60 * time.Second,
		},
		CheckRedirect: func(_ *http.Request, _ []*http.Request) error {
			return http.ErrUseLastResponse
		},
	}
)

func isPrivateOrLocalHost(host string) bool {
	h := strings.Trim(strings.ToLower(strings.TrimSpace(host)), "[]")
	if h == "" || h == "localhost" || strings.HasSuffix(h, ".local") || strings.HasSuffix(h, ".internal") {
		return true
	}
	ip := net.ParseIP(h)
	if ip == nil {
		return false
	}
	if ip.IsLoopback() || ip.IsPrivate() || ip.IsLinkLocalUnicast() || ip.IsLinkLocalMulticast() || ip.IsUnspecified() || ip.IsMulticast() {
		return true
	}
	if ip4 := ip.To4(); ip4 != nil && ip4[0] == 100 && ip4[1] >= 64 && ip4[1] <= 127 {
		return true
	}
	return false
}

type Handler struct {
	db   *sql.DB
	auth *auth.Service
	sec  httpx.SecurityHeaders
}

func NewHandler(database *sql.DB, authSvc *auth.Service, sec httpx.SecurityHeaders) *Handler {
	return &Handler{db: database, auth: authSvc, sec: sec}
}

func (h *Handler) Register(mux *http.ServeMux) {
	mux.HandleFunc("/api/admin/announcements", h.handleAnnouncements)
	mux.HandleFunc("/api/admin/comments", h.handleComments)
	mux.HandleFunc("/api/admin/contact", h.handleContact)
	mux.HandleFunc("/api/admin/materials", h.handleMaterials)
	mux.HandleFunc("/api/admin/packages", h.handlePackages)
	mux.HandleFunc("/api/admin/promo-voiceover", h.handlePromoVoiceover)
	mux.HandleFunc("/api/admin/questions/import", h.handleQuestionsImport)
	mux.HandleFunc("/api/admin/reports", h.handleReports)
	mux.HandleFunc("/api/admin/retention-email", h.handleRetentionEmail)
	mux.HandleFunc("/api/admin/reviews", h.handleReviews)
	mux.HandleFunc("/api/admin/users", h.handleUsers)
	mux.HandleFunc("/api/admin/videos", h.handleVideos)
}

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
	switch x := v.(type) {
	case string:
		return x
	case float64:
		return strconv.FormatFloat(x, 'f', -1, 64)
	case bool:
		return strconv.FormatBool(x)
	default:
		return ""
	}
}

func boolField(m map[string]any, key string, def bool) bool {
	v, ok := m[key]
	if !ok || v == nil {
		return def
	}
	if b, ok := v.(bool); ok {
		return b
	}
	return def
}

func makeSlugWithSuffix(title string) string {
	base := strings.Trim(reSlugClean.ReplaceAllString(strings.ToLower(title), "-"), "-")
	ts := strconv.FormatInt(time.Now().UnixMilli(), 36)
	if len(ts) > 4 {
		ts = ts[len(ts)-4:]
	}
	return base + "-" + ts
}

func sanitizeSafeHref(raw string) *string {
	trimmed := sliceCap(strings.TrimSpace(raw), 200)
	if trimmed == "" || reControlChars.MatchString(trimmed) {
		return nil
	}
	if strings.HasPrefix(trimmed, "/") {
		if strings.HasPrefix(trimmed, "//") || strings.Contains(trimmed, "\\") {
			return nil
		}
		base, _ := url.Parse(parseOrigin)
		u, err := base.Parse(trimmed)
		if err != nil || u.Scheme+"://"+u.Host != parseOrigin ||
			!strings.HasPrefix(u.Path, "/") || strings.HasPrefix(u.Path, "//") || strings.Contains(u.Path, "\\") {
			return nil
		}
		out := u.Path
		if u.RawQuery != "" {
			out += "?" + u.RawQuery
		}
		if u.Fragment != "" {
			out += "#" + u.Fragment
		}
		return &out
	}
	if strings.HasPrefix(trimmed, "https://") {
		u, err := url.Parse(trimmed)
		if err != nil || !strings.EqualFold(u.Scheme, "https") || u.Host == "" || u.User != nil || isPrivateOrLocalHost(u.Hostname()) {
			return nil
		}
		out := u.String()
		return &out
	}
	return nil
}

func syncAnnouncementToDiscord(title, body, badge string, ctaLabel, ctaHref *string) bool {
	webhookURL := strings.TrimSpace(os.Getenv("DISCORD_ANNOUNCEMENT_WEBHOOK_URL"))
	u, err := url.Parse(webhookURL)
	if err != nil || !strings.EqualFold(u.Scheme, "https") || !strings.EqualFold(u.Host, "discord.com") || !strings.HasPrefix(u.Path, "/api/webhooks/") {
		return false
	}
	color := 0x117560
	if badge == "TRYOUT" {
		color = 0x5eead4
	} else if badge == "JADWAL" {
		color = 0x10b981
	}
	fullURL := parseOrigin
	if ctaHref != nil && *ctaHref != "" {
		if strings.HasPrefix(*ctaHref, "/") {
			fullURL = parseOrigin + *ctaHref
		} else {
			fullURL = *ctaHref
		}
	}
	fields := []map[string]any{}
	if ctaLabel != nil && *ctaLabel != "" {
		safeLabel := strings.NewReplacer("[", "", "]", "", "(", "", ")", "", "\r", " ", "\n", " ").Replace(*ctaLabel)
		safeLabel = strings.TrimSpace(safeLabel)
		if safeLabel != "" {
			fields = append(fields, map[string]any{
				"name":   "Akses Langsung",
				"value":  fmt.Sprintf("[%s](%s)", safeLabel, fullURL),
				"inline": false,
			})
		}
	}
	payload, _ := json.Marshal(map[string]any{
		"username": "CPNSbisa! Pengumuman",
		"embeds": []map[string]any{{
			"title":       fmt.Sprintf("[%s] %s", badge, title),
			"description": body,
			"url":         fullURL,
			"color":       color,
			"fields":      fields,
			"footer":      map[string]string{"text": "Pengumuman Resmi cpnsbisa.com • Auto-Sync"},
			"timestamp":   db.FormatJSISO(time.Now()),
		}},
	})
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, webhookURL, bytes.NewReader(payload))
	if err != nil {
		return false
	}
	req.Header.Set("Content-Type", "application/json")
	resp, err := adminHTTPClient.Do(req)
	if err != nil {
		return false
	}
	_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 4096))
	resp.Body.Close()
	return resp.StatusCode >= 200 && resp.StatusCode < 300
}

func (h *Handler) requireAdmin(w http.ResponseWriter, r *http.Request, msg string) *auth.SessionUser {
	u := h.auth.GetSessionUser(r)
	if u == nil || u.Role != "ADMIN" {
		httpx.WriteError(w, h.sec, http.StatusForbidden, msg)
		return nil
	}
	return u
}

func (h *Handler) handleAnnouncements(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPost:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if rl := ratelimit.Check("admin:ann:post:"+admin.ID, 20, 60*1000); !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak pembuatan pengumuman dalam waktu singkat.",
				map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
			return
		}
		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal membuat pengumuman.")
			return
		}
		title := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "title"))), 160)
		content := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "body"))), 800)
		badge := strField(body, "badge")
		if !allowedBadges[badge] {
			badge = "INFO"
		}
		var ctaLabel *string
		if raw := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "ctaLabel"))), 60); raw != "" {
			ctaLabel = &raw
		}
		ctaHref := sanitizeSafeHref(strField(body, "ctaHref"))

		if len([]rune(title)) < 4 || len([]rune(content)) < 8 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Judul (min. 4 karakter) dan isi pengumuman (min. 8 karakter) wajib diisi.")
			return
		}
		newID := db.NewID()
		nowMs := db.NowMillis()
		_, err := h.db.Exec(`
			INSERT INTO Announcement (id, title, body, badge, ctaLabel, ctaHref, isActive, createdAt, updatedAt)
			VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)
		`, newID, title, content, badge, ctaLabel, ctaHref, nowMs, nowMs)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal membuat pengumuman.")
			return
		}
		synced := syncAnnouncementToDiscord(title, content, badge, ctaLabel, ctaHref)
		t, _ := db.ParsePrismaTime(nowMs)
		iso := db.FormatJSISO(t)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"announcement": map[string]any{
				"id": newID, "title": title, "body": content, "badge": badge,
				"ctaLabel": ctaLabel, "ctaHref": ctaHref, "isActive": true,
				"createdAt": iso, "updatedAt": iso,
			},
			"syncedToDiscord": synced,
		}, nil)

	case http.MethodPatch:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if rl := ratelimit.Check("admin:ann:patch:"+admin.ID, 60, 60*1000); !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.",
				map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID pengumuman wajib diisi.")
			return
		}
		active := boolField(body, "isActive", false)
		nowMs := db.NowMillis()
		res, err := h.db.Exec(`UPDATE Announcement SET isActive = ?, updatedAt = ? WHERE id = ?`, db.BoolToInt(active), nowMs, id)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Pengumuman tidak ditemukan.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Pengumuman tidak ditemukan.")
			return
		}
		var title, content, badge string
		var ctaLbl, ctaHref sql.NullString
		var ct, ut db.PrismaTime
		_ = h.db.QueryRow(`SELECT title, body, badge, ctaLabel, ctaHref, createdAt, updatedAt FROM Announcement WHERE id = ?`, id).
			Scan(&title, &content, &badge, &ctaLbl, &ctaHref, &ct, &ut)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"announcement": map[string]any{
				"id": id, "title": title, "body": content, "badge": badge,
				"ctaLabel": nullStrPtr(ctaLbl), "ctaHref": nullStrPtr(ctaHref),
				"isActive": active, "createdAt": ct.ISOString(), "updatedAt": ut.ISOString(),
			},
		}, nil)

	case http.MethodDelete:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if rl := ratelimit.Check("admin:ann:del:"+admin.ID, 40, 60*1000); !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.",
				map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID pengumuman wajib diisi.")
			return
		}
		res, err := h.db.Exec(`DELETE FROM Announcement WHERE id = ?`, id)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Pengumuman tidak ditemukan.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Pengumuman tidak ditemukan.")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func nullStrPtr(s sql.NullString) *string {
	if !s.Valid {
		return nil
	}
	v := s.String
	return &v
}

func (h *Handler) handleComments(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPatch:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if !ratelimit.Check("admin:comments:patch:"+admin.ID, 60, 60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID komentar wajib diisi.")
			return
		}
		pinned := boolField(body, "isPinned", false)
		res, err := h.db.Exec(`UPDATE QuestionComment SET isPinned = ? WHERE id = ?`, db.BoolToInt(pinned), id)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Komentar tidak ditemukan atau data tidak valid.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Komentar tidak ditemukan atau data tidak valid.")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"comment": map[string]any{"id": id, "isPinned": pinned}}, nil)

	case http.MethodDelete:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if !ratelimit.Check("admin:comments:del:"+admin.ID, 60, 60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID komentar wajib diisi.")
			return
		}
		res, err := h.db.Exec(`DELETE FROM QuestionComment WHERE id = ?`, id)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Komentar tidak ditemukan.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Komentar tidak ditemukan.")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) handleContact(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPatch:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if !ratelimit.Check("admin:contact:patch:"+admin.ID, 60, 60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID pesan wajib diisi.")
			return
		}
		status := "NEW"
		if strField(body, "status") == "RESOLVED" {
			status = "RESOLVED"
		}
		res, err := h.db.Exec(`UPDATE ContactMessage SET status = ? WHERE id = ?`, status, id)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Pesan tidak ditemukan.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Pesan tidak ditemukan.")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"item": map[string]any{"id": id, "status": status}}, nil)

	case http.MethodDelete:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if !ratelimit.Check("admin:contact:del:"+admin.ID, 60, 60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID pesan wajib diisi.")
			return
		}
		res, err := h.db.Exec(`DELETE FROM ContactMessage WHERE id = ?`, id)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Pesan tidak ditemukan.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Pesan tidak ditemukan.")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) handleMaterials(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPost:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if !ratelimit.Check("admin:mat:post:"+admin.ID, 30, 60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan materi. Periksa topik tujuan.")
			return
		}
		topicID := strings.TrimSpace(strField(body, "topicId"))
		title := sliceCap(strings.TrimSpace(strField(body, "title")), 200)
		summary := sliceCap(strings.TrimSpace(strField(body, "summary")), 500)
		contentMD := sliceCap(strings.TrimSpace(strField(body, "contentMarkdown")), 100000)
		estMin := 5
		if f, ok := body["estimatedReadMin"].(float64); ok && !math.IsNaN(f) && f != 0 {
			estMin = int(math.Floor(f + 0.5))
		}
		if estMin < 1 {
			estMin = 1
		}
		if estMin > 60 {
			estMin = 60
		}
		if topicID == "" || len([]rune(title)) < 4 || len([]rune(contentMD)) < 20 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Topik, judul (min. 4 karakter), dan isi materi (min. 20 karakter) wajib diisi.")
			return
		}
		if summary == "" {
			summary = title
		}
		var maxOrder sql.NullInt64
		_ = h.db.QueryRow(`SELECT MAX(orderNumber) FROM StudyMaterial`).Scan(&maxOrder)
		nextOrder := 1
		if maxOrder.Valid {
			nextOrder = int(maxOrder.Int64) + 1
		}
		slug := makeSlugWithSuffix(title)
		newID := db.NewID()
		nowMs := db.NowMillis()
		_, err := h.db.Exec(`
			INSERT INTO StudyMaterial (id, topicId, title, slug, summary, contentMarkdown, estimatedReadMin, orderNumber, isPublished, createdAt)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
		`, newID, topicID, title, slug, summary, contentMD, estMin, nextOrder, nowMs)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan materi. Periksa topik tujuan.")
			return
		}
		t, _ := db.ParsePrismaTime(nowMs)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"material": map[string]any{
				"id": newID, "topicId": topicID, "title": title, "slug": slug,
				"summary": summary, "contentMarkdown": contentMD, "estimatedReadMin": estMin,
				"orderNumber": nextOrder, "isPublished": true, "createdAt": db.FormatJSISO(t),
			},
		}, nil)

	case http.MethodPatch:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if !ratelimit.Check("admin:mat:patch:"+admin.ID, 60, 60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID materi wajib diisi.")
			return
		}
		pub := boolField(body, "isPublished", false)
		res, err := h.db.Exec(`UPDATE StudyMaterial SET isPublished = ? WHERE id = ?`, db.BoolToInt(pub), id)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Materi tidak ditemukan.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Materi tidak ditemukan.")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"material": map[string]any{"id": id, "isPublished": pub}}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func sanitizePassingGrade(raw any, pkgType string) map[string]int {
	fallback := map[string]int{"SKB": 30}
	if pkgType == "SKD" {
		fallback = map[string]int{"TWK": 65, "TIU": 80, "TKP": 166}
	}
	m, ok := raw.(map[string]any)
	if !ok || m == nil {
		return fallback
	}
	out := map[string]int{}
	for k, v := range m {
		key := strings.ToUpper(strings.TrimSpace(k))
		if !allowedPGKeys[key] {
			continue
		}
		if f, ok := v.(float64); ok && !math.IsNaN(f) && !math.IsInf(f, 0) && f >= 0 && f <= 550 {
			out[key] = int(math.Floor(f + 0.5))
		}
	}
	if len(out) == 0 {
		return fallback
	}
	return out
}

func (h *Handler) handlePackages(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPost:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if rl := ratelimit.Check("admin:pkg:post:"+admin.ID, 30, 60*1000); !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.",
				map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
			return
		}
		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal membuat paket tryout.")
			return
		}
		title := sliceCap(strings.TrimSpace(strField(body, "title")), 200)
		description := sliceCap(strings.TrimSpace(strField(body, "description")), 1000)
		pkgType := strField(body, "type")
		if !allowedPkgTypes[pkgType] {
			pkgType = "SKD"
		}
		var formasiID *string
		if pkgType == "SKB" {
			if fid := strings.TrimSpace(strField(body, "formasiId")); fid != "" {
				formasiID = &fid
			}
		}
		dur := 35
		if f, ok := body["durationMinutes"].(float64); ok && !math.IsNaN(f) && f != 0 {
			dur = int(math.Floor(f + 0.5))
		}
		if dur < 5 {
			dur = 5
		}
		if dur > 180 {
			dur = 180
		}
		if len([]rune(title)) < 4 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Judul paket minimal 4 karakter.")
			return
		}
		if description == "" {
			description = "Paket latihan CAT CPNS gratis."
		}
		pgBytes, _ := json.Marshal(sanitizePassingGrade(body["passingGrade"], pkgType))
		isPub := boolField(body, "isPublished", true)
		slug := makeSlugWithSuffix(title)
		newID := db.NewID()
		nowMs := db.NowMillis()
		_, err := h.db.Exec(`
			INSERT INTO ExamPackage (id, title, slug, description, type, formasiId, durationMinutes, passingGradeJson, isPublished, createdAt)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
		`, newID, title, slug, description, pkgType, formasiID, dur, string(pgBytes), db.BoolToInt(isPub), nowMs)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal membuat paket tryout.")
			return
		}
		t, _ := db.ParsePrismaTime(nowMs)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"package": map[string]any{
				"id": newID, "title": title, "slug": slug, "description": description,
				"type": pkgType, "formasiId": formasiID, "durationMinutes": dur,
				"passingGradeJson": string(pgBytes), "isPublished": isPub, "createdAt": db.FormatJSISO(t),
			},
		}, nil)

	case http.MethodPatch:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if rl := ratelimit.Check("admin:pkg:patch:"+admin.ID, 60, 60*1000); !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.",
				map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID paket wajib diisi.")
			return
		}
		if pub, ok := body["isPublished"].(bool); ok {
			res, err := h.db.Exec(`UPDATE ExamPackage SET isPublished = ? WHERE id = ?`, db.BoolToInt(pub), id)
			if err != nil {
				httpx.WriteError(w, h.sec, http.StatusNotFound, "Paket tidak ditemukan.")
				return
			}
			if n, _ := res.RowsAffected(); n == 0 {
				httpx.WriteError(w, h.sec, http.StatusNotFound, "Paket tidak ditemukan.")
				return
			}
		} else {
			var exists string
			if err := h.db.QueryRow(`SELECT id FROM ExamPackage WHERE id = ?`, id).Scan(&exists); err != nil {
				httpx.WriteError(w, h.sec, http.StatusNotFound, "Paket tidak ditemukan.")
				return
			}
		}
		var title, slug, desc, pType, pgJSON string
		var fID sql.NullString
		var dur, pubInt int
		var ct db.PrismaTime
		_ = h.db.QueryRow(`SELECT title, slug, description, type, formasiId, durationMinutes, passingGradeJson, isPublished, createdAt FROM ExamPackage WHERE id = ?`, id).
			Scan(&title, &slug, &desc, &pType, &fID, &dur, &pgJSON, &pubInt, &ct)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"package": map[string]any{
				"id": id, "title": title, "slug": slug, "description": desc, "type": pType,
				"formasiId": nullStrPtr(fID), "durationMinutes": dur, "passingGradeJson": pgJSON,
				"isPublished": pubInt != 0, "createdAt": ct.ISOString(),
			},
		}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func resolveVoiceID(voice string) string {
	key := strings.TrimSpace(voice)
	if key == "" {
		key = "george"
	}
	if v, ok := promoVoices[key]; ok {
		return v.ID
	}
	if reVoiceID.MatchString(key) {
		return key
	}
	return promoVoices["george"].ID
}

func (h *Handler) handlePromoVoiceover(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		if h.requireAdmin(w, r, "Forbidden") == nil {
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"configured": strings.TrimSpace(os.Getenv("ELEVENLABS_API_KEY")) != "",
			"model":      defaultTTSModel,
			"voices":     promoVoices,
		}, nil)

	case http.MethodPost:
		admin := h.requireAdmin(w, r, "Forbidden")
		if admin == nil {
			return
		}
		if !ratelimit.Check("admin-promo-vo:"+admin.ID, 10, 10*60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan voiceover. Coba lagi beberapa menit lagi.")
			return
		}
		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			if errors.Is(err, httpx.ErrBodyTooLarge) {
				httpx.WriteError(w, h.sec, http.StatusRequestEntityTooLarge, "Ukuran payload melebihi batas.")
				return
			}
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan voiceover tidak valid.")
			return
		}
		text := strings.TrimSpace(strField(body, "text"))
		if text == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Teks narasi wajib diisi.")
			return
		}
		if len([]rune(text)) > 2000 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Teks maksimal 2.000 karakter per request.")
			return
		}
		apiKey := strings.TrimSpace(os.Getenv("ELEVENLABS_API_KEY"))
		if apiKey == "" {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menghasilkan audio voiceover ElevenLabs.")
			return
		}

		voice := strField(body, "voice")
		if voice == "" {
			voice = "george"
		}
		voiceID := resolveVoiceID(voice)
		stability := 0.55
		if f, ok := body["stability"].(float64); ok && !math.IsNaN(f) && !math.IsInf(f, 0) {
			stability = math.Max(0, math.Min(1, f))
		}
		similarity := 0.75
		if f, ok := body["similarityBoost"].(float64); ok && !math.IsNaN(f) && !math.IsInf(f, 0) {
			similarity = math.Max(0, math.Min(1, f))
		}

		reqBytes, _ := json.Marshal(map[string]any{
			"text":     text,
			"model_id": defaultTTSModel,
			"voice_settings": map[string]any{
				"stability":        stability,
				"similarity_boost": similarity,
			},
		})
		endpoint := fmt.Sprintf("https://api.elevenlabs.io/v1/text-to-speech/%s?output_format=mp3_44100_128", url.PathEscape(voiceID))
		ctx, cancel := context.WithTimeout(r.Context(), 30*time.Second)
		defer cancel()
		httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, bytes.NewReader(reqBytes))
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menghasilkan audio voiceover ElevenLabs.")
			return
		}
		httpReq.Header.Set("Content-Type", "application/json")
		httpReq.Header.Set("xi-api-key", apiKey)
		httpReq.Header.Set("Accept", "audio/mpeg")
		resp, err := adminHTTPClient.Do(httpReq)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menghasilkan audio voiceover ElevenLabs.")
			return
		}
		defer resp.Body.Close()
		if resp.StatusCode < 200 || resp.StatusCode >= 300 {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menghasilkan audio voiceover ElevenLabs.")
			return
		}
		audioBytes, err := io.ReadAll(io.LimitReader(resp.Body, 20<<20))
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menghasilkan audio voiceover ElevenLabs.")
			return
		}

		h.sec.Apply(w, httpx.NextRouteVary)
		w.Header().Set("Content-Type", "audio/mpeg")
		w.Header().Set("Content-Disposition", `attachment; filename="cpnsbisa-promo-vo.mp3"`)
		w.Header().Set("Cache-Control", "no-store")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(audioBytes)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) handleQuestionsImport(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
	if admin == nil {
		return
	}
	if rl := ratelimit.Check("admin:import:post:"+admin.ID, 15, 5*60*1000); !rl.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan import. Tunggu sebentar.",
			map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
		return
	}

	type optIn struct {
		Label       string   `json:"label"`
		Content     string   `json:"content"`
		ScoreWeight *float64 `json:"scoreWeight"`
	}
	type rowIn struct {
		TopicSlug   string  `json:"topicSlug"`
		Content     string  `json:"content"`
		Explanation string  `json:"explanation"`
		SourceNote  string  `json:"sourceNote"`
		Options     []optIn `json:"options"`
	}
	var payload struct {
		PackageID string  `json:"packageId"`
		Questions []rowIn `json:"questions"`
	}
	if err := httpx.DecodeJSON(r, &payload, 10<<20); err != nil {
		if errors.Is(err, httpx.ErrBodyTooLarge) {
			httpx.WriteError(w, h.sec, http.StatusRequestEntityTooLarge, "Ukuran file import melebihi batas 10 MB.")
			return
		}
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format JSON import soal tidak valid.")
		return
	}
	if payload.PackageID == "" || len(payload.Questions) == 0 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Paket tujuan dan daftar soal wajib diisi.")
		return
	}
	if len(payload.Questions) > 500 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Maksimal 500 soal per batch import untuk menjaga stabilitas database.")
		return
	}

	for i, q := range payload.Questions {
		if q.Content == "" || q.Explanation == "" || len(q.Options) < 2 || len(q.Options) > 5 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest,
				fmt.Sprintf("Baris soal #%d tidak lengkap (konten, pembahasan, dan 2-5 opsi wajib diisi).", i+1))
			return
		}
		for _, o := range q.Options {
			lbl := strings.ToUpper(strings.TrimSpace(o.Label))
			if !allowedLabels[lbl] || strings.TrimSpace(o.Content) == "" {
				httpx.WriteError(w, h.sec, http.StatusBadRequest,
					fmt.Sprintf("Label/isi opsi tidak valid pada baris #%d (label harus A-E).", i+1))
				return
			}
			if o.ScoreWeight == nil || math.IsNaN(*o.ScoreWeight) || math.IsInf(*o.ScoreWeight, 0) || *o.ScoreWeight < 0 || *o.ScoreWeight > 5 {
				httpx.WriteError(w, h.sec, http.StatusBadRequest,
					fmt.Sprintf("Bobot nilai tidak valid pada baris #%d (harus 0 sampai 5).", i+1))
				return
			}
		}
	}

	var pkgExists string
	if err := h.db.QueryRow(`SELECT id FROM ExamPackage WHERE id = ?`, payload.PackageID).Scan(&pkgExists); err != nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Paket tryout tidak ditemukan.")
		return
	}

	topicMap := map[string]string{}
	if tRows, err := h.db.Query(`SELECT id, slug FROM Topic`); err == nil {
		defer tRows.Close()
		for tRows.Next() {
			var tid, slug string
			if tRows.Scan(&tid, &slug) == nil {
				topicMap[slug] = tid
			}
		}
	}

	var missing []string
	missingSeen := map[string]bool{}
	for _, q := range payload.Questions {
		if _, ok := topicMap[q.TopicSlug]; !ok && !missingSeen[q.TopicSlug] {
			missingSeen[q.TopicSlug] = true
			missing = append(missing, q.TopicSlug)
		}
	}
	if len(missing) > 0 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Topik slug tidak dikenal: "+strings.Join(missing, ", "))
		return
	}

	var maxOrder sql.NullInt64
	_ = h.db.QueryRow(`SELECT MAX(orderNumber) FROM Question WHERE packageId = ?`, payload.PackageID).Scan(&maxOrder)
	nextOrder := 1
	if maxOrder.Valid {
		nextOrder = int(maxOrder.Int64) + 1
	}

	tx, err := h.db.Begin()
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mengimpor soal ke database.")
		return
	}
	nowMs := db.NowMillis()
	for _, q := range payload.Questions {
		qID := db.NewID()
		srcNote := sliceCap(strings.TrimSpace(q.SourceNote), 200)
		if srcNote == "" {
			srcNote = "Import Bank Soal Admin"
		}
		_, err := tx.Exec(`
			INSERT INTO Question (id, packageId, topicId, orderNumber, content, explanation, sourceNote, createdAt)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?)
		`, qID, payload.PackageID, topicMap[q.TopicSlug], nextOrder, sliceCap(strings.TrimSpace(q.Content), 6000),
			sliceCap(strings.TrimSpace(q.Explanation), 6000), srcNote, nowMs)
		if err != nil {
			_ = tx.Rollback()
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mengimpor soal ke database.")
			return
		}
		nextOrder++
		for _, o := range q.Options {
			_, err := tx.Exec(`
				INSERT INTO Option (id, questionId, label, content, scoreWeight)
				VALUES (?, ?, ?, ?, ?)
			`, db.NewID(), qID, strings.ToUpper(strings.TrimSpace(o.Label)),
				sliceCap(strings.TrimSpace(o.Content), 1500), int(math.Floor(*o.ScoreWeight+0.5)))
			if err != nil {
				_ = tx.Rollback()
				httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mengimpor soal ke database.")
				return
			}
		}
	}
	if err := tx.Commit(); err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mengimpor soal ke database.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]int{"importedCount": len(payload.Questions)}, nil)
}

func (h *Handler) handleReports(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPatch {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
	if admin == nil {
		return
	}
	if !ratelimit.Check("admin:reports:patch:"+admin.ID, 60, 60*1000).Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
		return
	}
	var body map[string]any
	_ = httpx.DecodeJSON(r, &body)
	id := strings.TrimSpace(strField(body, "id"))
	if id == "" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID laporan wajib diisi.")
		return
	}
	status := "OPEN"
	if strField(body, "status") == "RESOLVED" {
		status = "RESOLVED"
	}
	res, err := h.db.Exec(`UPDATE QuestionReport SET status = ? WHERE id = ?`, status, id)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Laporan tidak ditemukan.")
		return
	}
	if n, _ := res.RowsAffected(); n == 0 {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Laporan tidak ditemukan.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"report": map[string]any{"id": id, "status": status}}, nil)
}

func (h *Handler) handleReviews(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPatch:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if rl := ratelimit.Check("admin:reviews:patch:"+admin.ID, 60, 60*1000); !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan moderasi.",
				map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if !reSafeID.MatchString(id) {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID ulasan tidak valid.")
			return
		}
		wantApproved := boolField(body, "isApproved", false)
		var allowPublicInt int
		if err := h.db.QueryRow(`SELECT allowPublic FROM TryoutReview WHERE id = ?`, id).Scan(&allowPublicInt); err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Ulasan tidak ditemukan.")
			return
		}
		if wantApproved && allowPublicInt == 0 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Peserta memilih ulasan ini tetap privat (tidak ditampilkan di beranda).")
			return
		}
		_, _ = h.db.Exec(`UPDATE TryoutReview SET isApproved = ?, updatedAt = ? WHERE id = ?`, db.BoolToInt(wantApproved), db.NowMillis(), id)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"review": map[string]any{"id": id, "isApproved": wantApproved}}, nil)

	case http.MethodDelete:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if rl := ratelimit.Check("admin:reviews:delete:"+admin.ID, 40, 60*1000); !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan hapus.",
				map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if !reSafeID.MatchString(id) {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID ulasan tidak valid.")
			return
		}
		res, err := h.db.Exec(`DELETE FROM TryoutReview WHERE id = ?`, id)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Ulasan tidak ditemukan.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Ulasan tidak ditemukan.")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) handleUsers(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPatch:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if rl := ratelimit.Check("admin:users:patch:"+admin.ID, 30, 60*1000); !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak aksi pengelolaan akun. Coba sebentar lagi.",
				map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
			return
		}
		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memperbarui akun.")
			return
		}
		userID := strings.TrimSpace(strField(body, "userId"))
		action := strings.TrimSpace(strField(body, "action"))
		if userID == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "userId wajib diisi.")
			return
		}
		var targetRole string
		if err := h.db.QueryRow(`SELECT role FROM User WHERE id = ?`, userID).Scan(&targetRole); err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Akun tidak ditemukan.")
			return
		}
		if action == "resetPassword" {
			newPass := strField(body, "newPassword")
			if len([]rune(newPass)) < 8 || len(newPass) < 8 || len([]byte(newPass)) > 72 {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kata sandi baru minimal 8 karakter (maksimal 72 byte).")
				return
			}
			hash, err := auth.HashPassword(newPass)
			if err != nil {
				httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memperbarui akun.")
				return
			}
			nowMs := db.NowMillis()
			if _, err := h.db.Exec(`UPDATE User SET passwordHash = ?, updatedAt = ? WHERE id = ?`, hash, nowMs, userID); err != nil {
				httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memperbarui kata sandi akun.")
				return
			}
			if _, err := h.db.Exec(`UPDATE AuthEmailToken SET consumedAt = ? WHERE userId = ? AND purpose = 'RESET_PASSWORD' AND consumedAt IS NULL`, nowMs, userID); err != nil && !strings.Contains(strings.ToLower(err.Error()), "no such table") {
				httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mencabut token reset lama.")
				return
			}
			httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "message": "Kata sandi berhasil direset."}, map[string]string{"Cache-Control": "no-store"})
			return
		}
		if action == "toggleRole" {
			if userID == admin.ID {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tidak dapat mengubah role akun admin yang sedang dipakai.")
				return
			}
			nextRole := "ADMIN"
			if targetRole == "ADMIN" {
				nextRole = "USER"
			}
			if _, err := h.db.Exec(`UPDATE User SET role = ?, updatedAt = ? WHERE id = ?`, nextRole, db.NowMillis(), userID); err != nil {
				httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mengubah role akun.")
				return
			}
			httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
				"ok":   true,
				"user": map[string]any{"id": userID, "role": nextRole},
			}, nil)
			return
		}
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Aksi tidak dikenali.")

	case http.MethodDelete:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if rl := ratelimit.Check("admin:users:del:"+admin.ID, 20, 60*1000); !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak aksi penghapusan akun. Coba sebentar lagi.",
				map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		userID := strings.TrimSpace(strField(body, "userId"))
		if userID == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "userId wajib diisi.")
			return
		}
		if userID == admin.ID {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tidak dapat menghapus akun admin yang sedang login.")
			return
		}
		res, err := h.db.Exec(`DELETE FROM User WHERE id = ?`, userID)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Akun tidak ditemukan atau gagal dihapus.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Akun tidak ditemukan atau gagal dihapus.")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func normalizeVideoStorageValue(raw string) string {
	input := strings.TrimSpace(raw)
	if input == "" {
		return ""
	}
	if strings.HasPrefix(strings.ToLower(input), "https://") {
		if u, err := url.Parse(input); err == nil && u.User == nil {
			host := strings.ToLower(u.Hostname())
			if host != "" && !isPrivateOrLocalHost(host) && reDirectVidExt.MatchString(u.Path) {
				return u.String()
			}
		}
	}
	if reYouTubeID.MatchString(input) {
		return input
	}
	withScheme := input
	if !strings.HasPrefix(strings.ToLower(input), "http") {
		withScheme = "https://" + input
	}
	u, err := url.Parse(withScheme)
	if err != nil {
		return ""
	}
	host := strings.TrimPrefix(strings.ToLower(u.Hostname()), "www.")
	if host == "youtu.be" {
		parts := strings.Split(strings.Trim(u.Path, "/"), "/")
		if len(parts) > 0 && reYouTubeID.MatchString(parts[0]) {
			return parts[0]
		}
		return ""
	}
	if host == "youtube.com" || host == "m.youtube.com" || host == "youtube-nocookie.com" {
		if v := u.Query().Get("v"); reYouTubeID.MatchString(v) {
			return v
		}
		parts := strings.Split(strings.Trim(u.Path, "/"), "/")
		if len(parts) >= 2 && (parts[0] == "shorts" || parts[0] == "embed" || parts[0] == "live" || parts[0] == "v") {
			if reYouTubeID.MatchString(parts[1]) {
				return parts[1]
			}
		}
	}
	return ""
}

func (h *Handler) handleVideos(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPost:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if !ratelimit.Check("admin:videos:post:"+admin.ID, 30, 60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan video panduan.")
			return
		}
		title := sliceCap(strings.TrimSpace(strField(body, "title")), 140)
		desc := sliceCap(strings.TrimSpace(strField(body, "description")), 400)
		dur := sliceCap(strings.TrimSpace(strField(body, "duration")), 24)
		if dur == "" {
			dur = "1 Menit"
		}
		cat := strings.ToUpper(strings.TrimSpace(strField(body, "category")))
		if !allowedVidCats[cat] {
			cat = "PANDUAN"
		}
		rawSrc := strField(body, "youtubeUrl")
		if rawSrc == "" {
			rawSrc = strField(body, "youtubeId")
		}
		parsedSrc := normalizeVideoStorageValue(rawSrc)

		if len([]rune(title)) < 4 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Judul video minimal 4 karakter.")
			return
		}
		if parsedSrc == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest,
				"Link video tidak valid. Masukkan link YouTube atau link MP4 HTTPS langsung (Cloudflare R2, mis. https://media.cpnsbisa.com/bedah-tiu/eps-13.mp4).")
			return
		}

		var cnt int
		_ = h.db.QueryRow(`SELECT COUNT(*) FROM TutorialVideo`).Scan(&cnt)
		newID := db.NewID()
		nowMs := db.NowMillis()
		_, err := h.db.Exec(`
			INSERT INTO TutorialVideo (id, title, description, category, youtubeId, duration, orderNumber, isActive, createdAt, updatedAt)
			VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
		`, newID, title, desc, cat, parsedSrc, dur, cnt+1, nowMs, nowMs)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan video panduan.")
			return
		}
		t, _ := db.ParsePrismaTime(nowMs)
		iso := db.FormatJSISO(t)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"video": map[string]any{
				"id": newID, "title": title, "description": desc, "category": cat,
				"youtubeId": parsedSrc, "duration": dur, "orderNumber": cnt + 1,
				"isActive": true, "createdAt": iso, "updatedAt": iso,
			},
		}, nil)

	case http.MethodPatch:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if !ratelimit.Check("admin:videos:patch:"+admin.ID, 60, 60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID video wajib diisi.")
			return
		}
		active := boolField(body, "isActive", false)
		res, err := h.db.Exec(`UPDATE TutorialVideo SET isActive = ?, updatedAt = ? WHERE id = ?`, db.BoolToInt(active), db.NowMillis(), id)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Video tidak ditemukan.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Video tidak ditemukan.")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"video": map[string]any{"id": id, "isActive": active}}, nil)

	case http.MethodDelete:
		admin := h.requireAdmin(w, r, "Akses admin diperlukan.")
		if admin == nil {
			return
		}
		if !ratelimit.Check("admin:videos:del:"+admin.ID, 40, 60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
			return
		}
		var body map[string]any
		_ = httpx.DecodeJSON(r, &body)
		id := strings.TrimSpace(strField(body, "id"))
		if id == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID video wajib diisi.")
			return
		}
		res, err := h.db.Exec(`DELETE FROM TutorialVideo WHERE id = ?`, id)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Video tidak ditemukan.")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Video tidak ditemukan.")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}
