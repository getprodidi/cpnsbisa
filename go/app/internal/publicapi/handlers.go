package publicapi

import (
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"math"
	"net/http"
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

var (
	reSessionHashClean = regexp.MustCompile(`[^a-zA-Z0-9_-]`)
	reSafeID           = regexp.MustCompile(`^[a-zA-Z0-9_-]{8,64}$`)
	reSlugNonAlnum     = regexp.MustCompile(`[^a-z0-9]+`)
	reWhitespace       = regexp.MustCompile(`\s+`)

	allowedContactCategories = map[string]bool{
		"SARAN": true, "BUG": true, "PERTANYAAN": true, "LAINNYA": true,
	}
	allowedReviewTags = map[string]bool{
		"mirip-bkn":         true,
		"pembahasan-jelas":  true,
		"ui-nyaman":         true,
		"butuh-lebih-sulit": true,
		"ada-typo-bug":      true,
	}
)

type pageViewRow struct {
	id          string
	path        string
	sessionHash string
	userID      *string
	referrer    string
	deviceType  string
	ipAddress   string
	createdAt   int64
}

const (
	pageViewBufferCap     = 512
	pageViewBatchSize     = 32
	pageViewFlushInterval = 5 * time.Second
	pageViewPruneInterval = 6 * time.Hour
	pageViewRetentionDays = 90
	pageViewPruneBatch    = 5000
)

type Handler struct {
	db   *sql.DB
	auth *auth.Service
	sec  httpx.SecurityHeaders
	pvCh chan pageViewRow
}

func NewHandler(database *sql.DB, authSvc *auth.Service, sec httpx.SecurityHeaders) *Handler {
	h := &Handler{
		db:   database,
		auth: authSvc,
		sec:  sec,
	}
	if database != nil {
		h.pvCh = make(chan pageViewRow, pageViewBufferCap)
		go h.runPageViewWorker()
	}
	return h
}

func isClosedDBErr(err error) bool {
	if err == nil {
		return false
	}
	return errors.Is(err, sql.ErrConnDone) || strings.Contains(strings.ToLower(err.Error()), "database is closed")
}

func (h *Handler) runPageViewWorker() {
	flushTicker := time.NewTicker(pageViewFlushInterval)
	defer flushTicker.Stop()
	pruneTicker := time.NewTicker(pageViewPruneInterval)
	defer pruneTicker.Stop()

	batch := make([]pageViewRow, 0, pageViewBatchSize)
	flush := func() bool {
		if len(batch) == 0 {
			return true
		}
		err := h.flushPageViews(batch)
		batch = batch[:0]
		return !isClosedDBErr(err)
	}

	for {
		select {
		case row, ok := <-h.pvCh:
			if !ok {
				_ = flush()
				return
			}
			batch = append(batch, row)
			if len(batch) >= pageViewBatchSize {
				if !flush() {
					return
				}
			}
		case <-flushTicker.C:
			if !flush() {
				return
			}
		case <-pruneTicker.C:
			if isClosedDBErr(h.pruneOldPageViews()) {
				return
			}
		}
	}
}

func (h *Handler) flushPageViews(rows []pageViewRow) error {
	if h.db == nil || len(rows) == 0 {
		return nil
	}
	tx, err := h.db.Begin()
	if err != nil {
		return err
	}
	stmt, err := tx.Prepare(`
		INSERT INTO PageViewEvent (id, path, sessionHash, userId, referrer, deviceType, ipAddress, createdAt)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?)
	`)
	if err != nil {
		_ = tx.Rollback()
		return err
	}
	for _, r := range rows {
		if _, err := stmt.Exec(r.id, r.path, r.sessionHash, r.userID, r.referrer, r.deviceType, r.ipAddress, r.createdAt); err != nil {
			_ = stmt.Close()
			_ = tx.Rollback()
			return err
		}
	}
	_ = stmt.Close()
	return tx.Commit()
}

func (h *Handler) pruneOldPageViews() error {
	if h.db == nil {
		return nil
	}
	cutoff := time.Now().UTC().AddDate(0, 0, -pageViewRetentionDays).UnixMilli()
	_, err := h.db.Exec(`
		DELETE FROM PageViewEvent
		WHERE rowid IN (
			SELECT rowid FROM PageViewEvent WHERE createdAt < ? LIMIT ?
		)
	`, cutoff, pageViewPruneBatch)
	return err
}

func (h *Handler) Register(mux *http.ServeMux) {
	mux.HandleFunc("/api/analytics/pageview", h.handlePageview)
	mux.HandleFunc("/api/contact", h.handleContact)
	mux.HandleFunc("/api/reviews", h.handleReviews)
	mux.HandleFunc("/api/formasi", h.handleFormasi)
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

func sanitizeReviewTags(raw any) []string {
	arr, ok := raw.([]any)
	if !ok {
		return []string{}
	}
	out := make([]string, 0, 5)
	seen := make(map[string]bool)
	for _, item := range arr {
		s, ok := item.(string)
		if !ok {
			continue
		}
		id := strings.TrimSpace(s)
		if allowedReviewTags[id] && !seen[id] {
			seen[id] = true
			out = append(out, id)
		}
		if len(out) >= 5 {
			break
		}
	}
	return out
}

func (h *Handler) handlePageview(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	ip := ratelimit.GetClientIP(r)
	rate := ratelimit.Check("pv:ip:"+ratelimit.NormalizeIPForRateLimit(ip), 60, 60*1000)
	if !rate.Allowed {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "throttled": true}, nil)
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": false}, nil)
		return
	}

	rawPath := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "path"))), 200)
	if rawPath == "" {
		rawPath = "/"
	}
	pagePath := "/"
	if strings.HasPrefix(rawPath, "/") && !strings.HasPrefix(rawPath, "//") && !strings.Contains(rawPath, "\\") {
		pagePath = rawPath
	}

	rawHash := strField(body, "sessionHash")
	if rawHash == "" {
		rawHash = "anon"
	}
	sessionHash := sliceCap(reSessionHashClean.ReplaceAllString(rawHash, ""), 64)
	if sessionHash == "" {
		sessionHash = "anon"
	}

	referrer := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "referrer"))), 100)
	if referrer == "" {
		referrer = "Direct"
	}

	deviceType := "DESKTOP"
	if strField(body, "deviceType") == "MOBILE" {
		deviceType = "MOBILE"
	}

	var userID *string
	if user := h.auth.GetSessionUser(r); user != nil {
		uid := user.ID
		userID = &uid
	}

	row := pageViewRow{
		id:          db.NewID(),
		path:        pagePath,
		sessionHash: sessionHash,
		userID:      userID,
		referrer:    referrer,
		deviceType:  deviceType,
		ipAddress:   ip,
		createdAt:   db.NowMillis(),
	}
	if h.pvCh != nil {
		select {
		case h.pvCh <- row:
		default:
			// Drop gracefully under extreme burst rather than stalling HTTP requests.
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true}, nil)
		return
	}

	_, err := h.db.Exec(`
		INSERT INTO PageViewEvent (id, path, sessionHash, userId, referrer, deviceType, ipAddress, createdAt)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?)
	`, row.id, row.path, row.sessionHash, row.userID, row.referrer, row.deviceType, row.ipAddress, row.createdAt)
	if err != nil {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": false}, nil)
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true}, nil)
}

func (h *Handler) handleContact(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	ip := ratelimit.GetRateLimitIP(r)
	rate := ratelimit.Check("contact:ip:"+ip, 5, 10*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			fmt.Sprintf("Terlalu banyak pesan dikirim. Coba lagi dalam %d detik.", rate.RetryAfterSec))
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal mengirim pesan. Coba lagi.")
		return
	}

	if strings.TrimSpace(strField(body, "website")) != "" {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)
		return
	}

	name := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "name"))), 80)
	contact := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "contact"))), 120)
	rawCat := strings.ToUpper(strings.TrimSpace(strField(body, "category")))
	if rawCat == "" || !allowedContactCategories[rawCat] {
		rawCat = "SARAN"
	}
	message := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "message"))), 1500)
	rawPath := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "pagePath"))), 200)
	if rawPath == "" {
		rawPath = "/"
	}
	pagePath := "/"
	if strings.HasPrefix(rawPath, "/") && !strings.HasPrefix(rawPath, "//") && !strings.Contains(rawPath, "\\") {
		pagePath = rawPath
	}

	if len([]rune(name)) < 2 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Nama minimal 2 karakter.")
		return
	}
	if len([]rune(message)) < 10 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Isi pesan minimal 10 karakter agar kami mudah memahaminya.")
		return
	}

	_, err := h.db.Exec(`
		INSERT INTO ContactMessage (id, name, contact, category, message, pagePath, ipAddress, status, createdAt)
		VALUES (?, ?, ?, ?, ?, ?, ?, 'NEW', ?)
	`, db.NewID(), name, contact, rawCat, message, pagePath, ip, db.NowMillis())
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal mengirim pesan. Coba lagi.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)
}

func (h *Handler) handleReviews(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan masuk terlebih dahulu.")
		return
	}

	rl := ratelimit.Check("review:post:"+user.ID, 15, 60*1000)
	if !rl.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak pengiriman ulasan dalam waktu singkat. Coba lagi sebentar.",
			map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan ulasan.")
		return
	}

	attemptID := strings.TrimSpace(strField(body, "attemptId"))
	if !reSafeID.MatchString(attemptID) {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID percobaan tidak valid.")
		return
	}

	ratingVal, ok := body["rating"].(float64)
	if !ok || math.Trunc(ratingVal) != ratingVal || ratingVal < 1 || ratingVal > 5 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Pilih rating bintang 1 sampai 5.")
		return
	}
	rating := int(ratingVal)

	tags := sanitizeReviewTags(body["tags"])
	tagsBytes, _ := json.Marshal(tags)
	comment := sliceCap(strings.TrimSpace(reWhitespace.ReplaceAllString(strField(body, "comment"), " ")), 400)
	allowPublic := true
	if ap, exists := body["allowPublic"]; exists {
		if b, ok := ap.(bool); ok {
			allowPublic = b
		}
	}

	var attUserID, pkgID, status string
	err := h.db.QueryRow(`SELECT userId, packageId, status FROM ExamAttempt WHERE id = ?`, attemptID).
		Scan(&attUserID, &pkgID, &status)
	if err != nil || attUserID != user.ID {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Riwayat tryout tidak ditemukan.")
		return
	}
	if status != "SUBMITTED" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Ulasan hanya dapat dikirim setelah tryout selesai dikumpulkan.")
		return
	}

	nowMs := db.NowMillis()
	var reviewID string
	err = h.db.QueryRow(`SELECT id FROM TryoutReview WHERE attemptId = ?`, attemptID).Scan(&reviewID)
	if err == sql.ErrNoRows {
		reviewID = db.NewID()
		_, err = h.db.Exec(`
			INSERT INTO TryoutReview (id, attemptId, userId, packageId, rating, tagsJson, comment, allowPublic, isApproved, createdAt, updatedAt)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
		`, reviewID, attemptID, user.ID, pkgID, rating, string(tagsBytes), comment, db.BoolToInt(allowPublic), nowMs, nowMs)
	} else if err == nil {
		_, err = h.db.Exec(`
			UPDATE TryoutReview SET rating = ?, tagsJson = ?, comment = ?, allowPublic = ?, isApproved = 0, updatedAt = ?
			WHERE attemptId = ?
		`, rating, string(tagsBytes), comment, db.BoolToInt(allowPublic), nowMs, attemptID)
	}
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan ulasan.")
		return
	}

	updatedAt, _ := db.ParsePrismaTime(nowMs)
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"review": map[string]any{
			"id":          reviewID,
			"attemptId":   attemptID,
			"rating":      rating,
			"tags":        tags,
			"comment":     comment,
			"allowPublic": allowPublic,
			"updatedAt":   db.FormatJSISO(updatedAt),
		},
	}, nil)
}

type formasiRow struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Slug        string `json:"slug"`
	Description string `json:"description"`
	IconKey     string `json:"iconKey"`
	CreatedAt   string `json:"createdAt"`
	Count       struct {
		Packages int `json:"packages"`
	} `json:"_count"`
}

func (h *Handler) handleFormasi(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		rate := ratelimit.Check("formasi-list:ip:"+ratelimit.GetRateLimitIP(r), 60, 60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan. Coba lagi sebentar lagi.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}

		rows, err := h.db.Query(`
			SELECT f.id, f.name, f.slug, f.description, f.iconKey, f.createdAt,
			       (SELECT COUNT(*) FROM ExamPackage p WHERE p.formasiId = f.id AND p.isPublished = 1) AS pkgCount
			FROM Formasi f
			ORDER BY f.name ASC
		`)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memuat formasi.")
			return
		}
		defer rows.Close()

		list := []formasiRow{}
		for rows.Next() {
			var item formasiRow
			var createdAt db.PrismaTime
			if err := rows.Scan(&item.ID, &item.Name, &item.Slug, &item.Description, &item.IconKey, &createdAt, &item.Count.Packages); err != nil {
				continue
			}
			item.CreatedAt = createdAt.ISOString()
			list = append(list, item)
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"formasi": list}, nil)

	case http.MethodPost:
		user := h.auth.GetSessionUser(r)
		if user == nil || user.Role != "ADMIN" {
			httpx.WriteError(w, h.sec, http.StatusForbidden, "Akses admin diperlukan.")
			return
		}
		rate := ratelimit.Check("formasi-create:admin:"+user.ID, 20, 60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak permintaan pembuatan formasi. Coba lagi sebentar lagi.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}

		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
			return
		}
		name := sliceCap(strings.TrimSpace(strField(body, "name")), 120)
		description := sliceCap(strings.TrimSpace(strField(body, "description")), 500)
		if len([]rune(name)) < 3 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Nama formasi minimal 3 karakter.")
			return
		}
		slug := strings.Trim(reSlugNonAlnum.ReplaceAllString(strings.ToLower(name), "-"), "-")
		if description == "" {
			description = "Latihan SKB formasi " + name
		}
		nowMs := db.NowMillis()
		newID := db.NewID()
		_, err := h.db.Exec(`
			INSERT INTO Formasi (id, name, slug, description, iconKey, createdAt)
			VALUES (?, ?, ?, ?, 'briefcase', ?)
		`, newID, name, slug, description, nowMs)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusConflict, "Slug formasi sudah digunakan.")
			return
		}
		createdAt, _ := db.ParsePrismaTime(nowMs)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"formasi": map[string]any{
				"id":          newID,
				"name":        name,
				"slug":        slug,
				"description": description,
				"iconKey":     "briefcase",
				"createdAt":   db.FormatJSISO(createdAt),
			},
		}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}
