package authapi

import (
	"database/sql"
	"math"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"next/internal/auth"
	"next/internal/config"
	"next/internal/db"
	"next/internal/httpx"
	"next/internal/moderation"
	"next/internal/ratelimit"
)

const (
	dummyPasswordHash   = "$2b$10$C6UzMDM.H6dfI/f/IKcEeO6W4lE7Z1K8iV8vJ9B6r4p0oR9V5j7yS"
	loginWindowMs       = 15 * 60 * 1000
	failLimitPerIP      = 5
	failLimitPerAccount = 50
)

var emailRe = regexp.MustCompile(`^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`)

type Handler struct {
	cfg  *config.Config
	db   *sql.DB
	auth *auth.Service
	sec  httpx.SecurityHeaders
}

func NewHandler(cfg *config.Config, database *sql.DB, authSvc *auth.Service, sec httpx.SecurityHeaders) *Handler {
	return &Handler{cfg: cfg, db: database, auth: authSvc, sec: sec}
}

func (h *Handler) Register(mux *http.ServeMux) {
	mux.HandleFunc("/api/auth/login", h.handleLogin)
	mux.HandleFunc("/api/auth/register", h.handleRegister)
	mux.HandleFunc("/api/auth/logout", h.handleLogout)
	mux.HandleFunc("/api/auth/change-password", h.handleChangePassword)
	mux.HandleFunc("/api/auth/verify-email/send", h.handleVerifyEmailSend)
	mux.HandleFunc("/api/auth/verify-email/confirm", h.handleVerifyEmailConfirm)
	mux.HandleFunc("/api/auth/forgot-password", h.handleForgotPassword)
	mux.HandleFunc("/api/auth/reset-password", h.handleResetPassword)
	mux.HandleFunc("/api/auth/google", h.handleGoogleStart)
	mux.HandleFunc("/api/auth/google/callback", h.handleGoogleCallback)
	mux.HandleFunc("/api/profile", h.handleProfile)
	mux.HandleFunc("/api/user/sync", h.handleUserSync)
	mux.HandleFunc("/api/email/unsubscribe", h.handleEmailUnsubscribe)
}

func sliceCap(s string, maxLen int) string {
	r := []rune(s)
	if len(r) > maxLen {
		return string(r[:maxLen])
	}
	return s
}

func anyString(m map[string]any, key string) string {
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

func anyNumberOr(m map[string]any, key string, def float64) float64 {
	v, ok := m[key]
	if !ok || v == nil {
		return def
	}
	switch x := v.(type) {
	case float64:
		if math.IsNaN(x) || math.IsInf(x, 0) || x == 0 {
			return def
		}
		return x
	case string:
		if f, err := strconv.ParseFloat(strings.TrimSpace(x), 64); err == nil && !math.IsNaN(f) && !math.IsInf(f, 0) && f != 0 {
			return f
		}
	}
	return def
}

func (h *Handler) handleLogin(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}

	ip := ratelimit.GetClientIP(r)
	rlIP := ratelimit.NormalizeIPForRateLimit(ip)
	ipLimit := ratelimit.Check("login:ip:"+rlIP, 15, loginWindowMs)
	if !ipLimit.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak percobaan masuk. Coba lagi beberapa menit lagi.",
			map[string]string{"Retry-After": strconv.Itoa(ipLimit.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
		return
	}

	email := sliceCap(strings.ToLower(strings.TrimSpace(anyString(body, "email"))), 120)
	password := anyString(body, "password")
	if email == "" || password == "" || len([]byte(password)) > 72 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Email dan kata sandi wajib diisi (maksimal 72 karakter).")
		return
	}

	ipFailKey := "login:fail-ip:" + email + ":" + rlIP
	accountFailKey := "login:fail-account:" + email

	ipFailCnt, ipFailRetry := ratelimit.Peek(ipFailKey)
	if ipFailCnt >= failLimitPerIP {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak percobaan pada akun ini. Tunggu beberapa menit sebelum mencoba lagi.",
			map[string]string{"Retry-After": strconv.Itoa(ipFailRetry)})
		return
	}
	accFailCnt, accFailRetry := ratelimit.Peek(accountFailKey)
	if accFailCnt >= failLimitPerAccount {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak percobaan pada akun ini. Tunggu beberapa menit sebelum mencoba lagi.",
			map[string]string{"Retry-After": strconv.Itoa(accFailRetry)})
		return
	}

	var id, name, userEmail, role, passwordHash string
	var targetInstansi, targetFormasiID sql.NullString
	err := h.db.QueryRow(`SELECT id, name, email, role, passwordHash, targetInstansi, targetFormasiId FROM User WHERE email = ?`, email).
		Scan(&id, &name, &userEmail, &role, &passwordHash, &targetInstansi, &targetFormasiID)

	ok := false
	if err == nil && strings.HasPrefix(passwordHash, "$2") {
		ok = auth.ComparePassword(passwordHash, password)
	} else {
		_ = auth.ComparePassword(dummyPasswordHash, password)
	}

	if !ok {
		ratelimit.Check(ipFailKey, failLimitPerIP, loginWindowMs)
		ratelimit.Check(accountFailKey, failLimitPerAccount, loginWindowMs)
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Email atau kata sandi tidak sesuai.")
		return
	}

	ratelimit.Reset(ipFailKey)
	ratelimit.Reset(accountFailKey)
	_, _ = h.db.Exec(`UPDATE User SET lastLoginIp = ?, updatedAt = ? WHERE id = ?`, ip, db.NowMillis(), id)

	if err := h.auth.SetSessionCookie(w, r, auth.SessionPayload{
		UserID: id,
		Email:  userEmail,
		Role:   role,
		Name:   name,
		PwdVer: auth.DerivePwdVersion(passwordHash),
	}); err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memproses sesi login.")
		return
	}

	needsOnboarding := h.shouldPromptOnboarding(r, id, role, targetInstansi, targetFormasiID, false)

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"user": map[string]any{
			"id":    id,
			"name":  name,
			"email": userEmail,
			"role":  role,
		},
		"needsOnboarding": needsOnboarding,
	}, map[string]string{"Cache-Control": "no-store", "Pragma": "no-cache"})
}

func (h *Handler) handleRegister(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}

	rawIP := ratelimit.GetClientIP(r)
	rlIP := ratelimit.NormalizeIPForRateLimit(rawIP)
	ipLimit := ratelimit.Check("register:ip:"+rlIP, 5, 15*60*1000)
	if !ipLimit.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak percobaan pendaftaran dari jaringan ini. Coba lagi nanti.",
			map[string]string{"Retry-After": strconv.Itoa(ipLimit.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
		return
	}

	name := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(anyString(body, "name"))), 80)
	email := sliceCap(strings.ToLower(strings.TrimSpace(anyString(body, "email"))), 120)
	password := anyString(body, "password")

	var targetInstansi *string
	if rawInst := strings.TrimSpace(moderation.StripUnsafeControlChars(anyString(body, "targetInstansi"))); rawInst != "" {
		v := sliceCap(normalizeTargetInstansi(rawInst), 120)
		targetInstansi = &v
	}
	rawFormasiID := strings.TrimSpace(anyString(body, "targetFormasiId"))
	dailyTarget := int(math.Floor(anyNumberOr(body, "dailyTargetQuestions", 20) + 0.5))
	if dailyTarget < 5 {
		dailyTarget = 5
	}
	if dailyTarget > 110 {
		dailyTarget = 110
	}

	if len([]rune(name)) < 2 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Nama lengkap minimal 2 karakter.")
		return
	}
	if moderation.IsReservedDisplayName(name) {
		httpx.WriteError(w, h.sec, http.StatusBadRequest,
			"Nama tersebut dicadangkan untuk tim pengelola CPNSbisa. Gunakan nama asli atau panggilan lain.")
		return
	}
	if !emailRe.MatchString(email) {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format email tidak valid.")
		return
	}
	if len(password) < 8 || len([]byte(password)) > 72 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kata sandi harus antara 8 hingga 72 karakter.")
		return
	}

	var validFormasiID *string
	if rawFormasiID != "" {
		var fid string
		if err := h.db.QueryRow(`SELECT id FROM Formasi WHERE id = ?`, rawFormasiID).Scan(&fid); err == nil {
			validFormasiID = &fid
		}
	}

	var existingID string
	if err := h.db.QueryRow(`SELECT id FROM User WHERE email = ?`, email).Scan(&existingID); err == nil {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Email sudah terdaftar. Silakan masuk dengan akun tersebut.")
		return
	}

	passwordHash, err := auth.HashPassword(password)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mendaftarkan akun. Coba lagi.")
		return
	}

	nowMs := db.NowMillis()
	newID := db.NewID()
	h.ensureEmailAuthSchema()
	_, err = h.db.Exec(`
		INSERT INTO User (id, name, email, passwordHash, role, targetInstansi, targetFormasiId, dailyTargetQuestions, registeredIp, lastLoginIp, createdAt, updatedAt)
		VALUES (?, ?, ?, ?, 'USER', ?, ?, ?, ?, ?, ?, ?)
	`, newID, name, email, passwordHash, targetInstansi, validFormasiID, dailyTarget, rawIP, rawIP, nowMs, nowMs)
	if err != nil {
		if strings.Contains(strings.ToLower(err.Error()), "unique") {
			httpx.WriteError(w, h.sec, http.StatusConflict, "Email sudah terdaftar. Silakan masuk dengan akun tersebut.")
			return
		}
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mendaftarkan akun. Coba lagi.")
		return
	}

	verificationSent := false
	if h.emailConfigured() {
		if sendErr := h.issueAndSendVerificationEmail(r, newID, name, email); sendErr == nil {
			verificationSent = true
			// Start 60s resend cooldown immediately since registration already dispatched the email.
			ratelimit.Check("verify:send:cool:"+newID, 1, 60*1000)
		}
	}

	if err := h.auth.SetSessionCookie(w, r, auth.SessionPayload{
		UserID: newID,
		Email:  email,
		Role:   "USER",
		Name:   name,
		PwdVer: auth.DerivePwdVersion(passwordHash),
	}); err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal membuat sesi akun. Silakan coba masuk.")
		return
	}

	needsOnboarding := targetInstansi == nil && validFormasiID == nil

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"user": map[string]any{
			"id":            newID,
			"name":          name,
			"email":         email,
			"role":          "USER",
			"emailVerified": false,
		},
		"needsOnboarding":  needsOnboarding,
		"verificationSent": verificationSent,
	}, map[string]string{"Cache-Control": "no-store", "Pragma": "no-cache"})
}

func (h *Handler) handleLogout(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	rl := ratelimit.Check("logout:ip:"+ratelimit.GetRateLimitIP(r), 30, 60*1000)
	if !rl.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan keluar.",
			map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
		return
	}
	if user := h.auth.GetSessionUser(r); user != nil {
		_ = h.auth.RevokeUserSessions(user.ID)
	}
	h.auth.ClearSessionCookie(w, r)
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, map[string]string{"Cache-Control": "no-store", "Pragma": "no-cache"})
}

func (h *Handler) handleProfile(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPatch {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}

	rate := ratelimit.Check("profile:patch:user:"+user.ID, 20, 10*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu sering mengubah profil. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan profil.")
		return
	}

	var existingInstansi, existingFormasiID sql.NullString
	existingDailyTarget := 20
	if qErr := h.db.QueryRow(
		`SELECT targetInstansi, targetFormasiId, dailyTargetQuestions FROM User WHERE id = ?`,
		user.ID,
	).Scan(&existingInstansi, &existingFormasiID, &existingDailyTarget); qErr != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memuat profil saat ini.")
		return
	}

	rawName := anyString(body, "name")
	if rawName == "" {
		rawName = user.Name
	}
	name := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(rawName)), 80)

	var targetInstansi *string
	if _, hasInst := body["targetInstansi"]; hasInst {
		if rawInst := strings.TrimSpace(moderation.StripUnsafeControlChars(anyString(body, "targetInstansi"))); rawInst != "" {
			v := sliceCap(normalizeTargetInstansi(rawInst), 120)
			targetInstansi = &v
		}
	} else if existingInstansi.Valid && strings.TrimSpace(existingInstansi.String) != "" {
		v := existingInstansi.String
		targetInstansi = &v
	}

	dailyTarget := existingDailyTarget
	if _, hasDaily := body["dailyTargetQuestions"]; hasDaily {
		dailyTarget = int(math.Floor(anyNumberOr(body, "dailyTargetQuestions", float64(existingDailyTarget)) + 0.5))
	}
	if dailyTarget < 5 {
		dailyTarget = 5
	}
	if dailyTarget > 110 {
		dailyTarget = 110
	}

	if len([]rune(name)) < 2 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Nama minimal 2 karakter.")
		return
	}
	if user.Role != "ADMIN" && moderation.IsReservedDisplayName(name) {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Nama tersebut dicadangkan untuk tim pengelola CPNSbisa.")
		return
	}

	var validFormasiID *string
	if _, hasFormasi := body["targetFormasiId"]; hasFormasi {
		rawFormasiID := strings.TrimSpace(anyString(body, "targetFormasiId"))
		if rawFormasiID != "" {
			var fid string
			if err := h.db.QueryRow(`SELECT id FROM Formasi WHERE id = ?`, rawFormasiID).Scan(&fid); err == nil {
				validFormasiID = &fid
			}
		}
	} else if existingFormasiID.Valid && strings.TrimSpace(existingFormasiID.String) != "" {
		v := existingFormasiID.String
		validFormasiID = &v
	}

	_, err := h.db.Exec(`
		UPDATE User SET name = ?, targetInstansi = ?, targetFormasiId = ?, dailyTargetQuestions = ?, updatedAt = ?
		WHERE id = ?
	`, name, targetInstansi, validFormasiID, dailyTarget, db.NowMillis(), user.ID)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan profil.")
		return
	}

	emailDigestEnabled := true
	if rawDigest, hasDigest := body["emailDigestEnabled"]; hasDigest {
		if b, ok := rawDigest.(bool); ok {
			emailDigestEnabled = b
			digestInt := 0
			if b {
				digestInt = 1
			}
			_, _ = h.db.Exec(`UPDATE User SET emailDigestEnabled = ? WHERE id = ?`, digestInt, user.ID)
		}
	} else {
		var curDigest int
		if err := h.db.QueryRow(`SELECT emailDigestEnabled FROM User WHERE id = ?`, user.ID).Scan(&curDigest); err == nil {
			emailDigestEnabled = curDigest != 0
		}
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"user": map[string]any{
			"id":                   user.ID,
			"name":                 name,
			"email":                user.Email,
			"targetInstansi":       targetInstansi,
			"targetFormasiId":      validFormasiID,
			"dailyTargetQuestions": dailyTarget,
			"emailDigestEnabled":   emailDigestEnabled,
		},
	}, map[string]string{"Cache-Control": "no-store", "Pragma": "no-cache"})
}
