package authapi

import (
	"database/sql"
	"net/http"
	"strconv"
	"strings"

	"next/internal/auth"
	"next/internal/db"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

const (
	changePwdWindowMs       = 15 * 60 * 1000
	changePwdUserLimit      = 10
	changePwdIPLimit        = 20
	changePwdFailLimit      = 5
	oauthPlaceholderPrefix  = "!oauth:"
)

func (h *Handler) handleChangePassword(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}

	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}

	rlIP := ratelimit.NormalizeIPForRateLimit(ratelimit.GetClientIP(r))
	if ipLimit := ratelimit.Check("changepwd:ip:"+rlIP, changePwdIPLimit, changePwdWindowMs); !ipLimit.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan ganti kata sandi dari jaringan ini. Coba lagi beberapa menit lagi.",
			map[string]string{"Retry-After": strconv.Itoa(ipLimit.RetryAfterSec)})
		return
	}
	if userLimit := ratelimit.Check("changepwd:user:"+user.ID, changePwdUserLimit, changePwdWindowMs); !userLimit.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu sering mengubah kata sandi. Tunggu beberapa menit sebelum mencoba lagi.",
			map[string]string{"Retry-After": strconv.Itoa(userLimit.RetryAfterSec)})
		return
	}

	failKey := "changepwd:fail:" + user.ID
	if failCnt, failRetry := ratelimit.Peek(failKey); failCnt >= changePwdFailLimit {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak percobaan kata sandi lama yang salah. Coba lagi beberapa menit lagi.",
			map[string]string{"Retry-After": strconv.Itoa(failRetry)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
		return
	}

	currentPassword := anyString(body, "currentPassword")
	newPassword := anyString(body, "newPassword")
	confirmPassword := anyString(body, "confirmPassword")

	if len([]rune(newPassword)) < 8 || len(newPassword) < 8 || strings.TrimSpace(newPassword) == "" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kata sandi baru minimal 8 karakter dan tidak boleh hanya spasi.")
		return
	}
	if len([]byte(newPassword)) > 72 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kata sandi baru maksimal 72 byte (sekitar 72 karakter).")
		return
	}
	if confirmPassword != newPassword {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Konfirmasi kata sandi baru tidak cocok.")
		return
	}

	var storedHash string
	err := h.db.QueryRow(`SELECT passwordHash FROM User WHERE id = ?`, user.ID).Scan(&storedHash)
	if err != nil {
		if err == sql.ErrNoRows {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Sesi akun tidak valid.")
			return
		}
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memuat data keamanan akun.")
		return
	}

	hasExistingPassword := !strings.HasPrefix(storedHash, oauthPlaceholderPrefix)
	if hasExistingPassword {
		if currentPassword == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kata sandi saat ini wajib diisi.")
			return
		}
		if len([]byte(currentPassword)) > 72 || !auth.ComparePassword(storedHash, currentPassword) {
			ratelimit.Check(failKey, changePwdFailLimit, changePwdWindowMs)
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kata sandi saat ini tidak sesuai.")
			return
		}
		if newPassword == currentPassword {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kata sandi baru harus berbeda dari kata sandi saat ini.")
			return
		}
	}

	newHash, err := auth.HashPassword(newPassword)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memproses kata sandi baru. Coba lagi.")
		return
	}

	nowMs := db.NowMillis()
	if _, err := h.db.Exec(`UPDATE User SET passwordHash = ?, updatedAt = ? WHERE id = ?`, newHash, nowMs, user.ID); err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan kata sandi baru. Coba lagi.")
		return
	}

	// Revoke any pending reset-password links now that the user actively changed their password.
	h.ensureEmailAuthSchema()
	_, _ = h.db.Exec(`
		UPDATE AuthEmailToken SET consumedAt = ?
		WHERE userId = ? AND purpose = ? AND consumedAt IS NULL
	`, nowMs, user.ID, purposeResetPassword)

	ratelimit.Reset(failKey)

	// Re-issue session cookie with updated PwdVer so this device stays signed in
	// while sessions on other devices are immediately invalidated.
	if err := h.auth.SetSessionCookie(w, r, auth.SessionPayload{
		UserID: user.ID,
		Email:  user.Email,
		Role:   user.Role,
		Name:   user.Name,
		PwdVer: auth.DerivePwdVersion(newHash),
	}); err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memperbarui sesi login. Silakan masuk ulang.")
		return
	}

	msg := "Kata sandi berhasil diperbarui. Sesi di perangkat lain otomatis keluar demi keamanan."
	if !hasExistingPassword {
		msg = "Kata sandi login berhasil dibuat. Kini kamu bisa masuk lewat Google maupun email dan kata sandi."
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"ok":          true,
		"hasPassword": true,
		"message":     msg,
	}, map[string]string{
		"Cache-Control": "no-store",
		"Pragma":        "no-cache",
	})
}
