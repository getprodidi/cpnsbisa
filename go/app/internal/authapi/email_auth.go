package authapi

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"database/sql"
	"encoding/hex"
	"fmt"
	"math/big"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"sync"
	"time"

	"next/internal/auth"
	"next/internal/db"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

const (
	purposeVerifyEmail     = "VERIFY_EMAIL"
	purposeResetPassword   = "RESET_PASSWORD"
	verifyOTPTtlMs         = 15 * 60 * 1000
	resetTokenTtlMs        = 20 * 60 * 1000
	verifyMaxWrongAttempts  = 5
	emailRateWindowMs       = 15 * 60 * 1000
	emailGlobalWindowMs     = 24 * 60 * 60 * 1000
	emailGlobalVerifyLimit  = 80
	emailGlobalResetLimit   = 50
	tokenRetentionMs        = 7 * 24 * 60 * 60 * 1000
)

var (
	emailSchemaMu   sync.Mutex
	emailSchemaDone = map[*sql.DB]bool{}
)

func (h *Handler) ensureEmailAuthSchema() {
	if h.db == nil {
		return
	}
	emailSchemaMu.Lock()
	defer emailSchemaMu.Unlock()
	if emailSchemaDone[h.db] {
		return
	}

	hasVerifiedCol := false
	if rows, err := h.db.Query(`PRAGMA table_info('User')`); err == nil {
		for rows.Next() {
			var cid int
			var name, ctype string
			var notnull int
			var dflt sql.NullString
			var pk int
			if scanErr := rows.Scan(&cid, &name, &ctype, &notnull, &dflt, &pk); scanErr == nil && name == "emailVerifiedAt" {
				hasVerifiedCol = true
			}
		}
		_ = rows.Close()
	} else {
		return
	}
	if !hasVerifiedCol {
		if _, err := h.db.Exec(`ALTER TABLE "User" ADD COLUMN "emailVerifiedAt" DATETIME`); err != nil {
			return
		}
	}

	ddl := []string{
		`CREATE TABLE IF NOT EXISTS "AuthEmailToken" (
			"id" TEXT NOT NULL PRIMARY KEY,
			"userId" TEXT NOT NULL,
			"email" TEXT NOT NULL,
			"purpose" TEXT NOT NULL,
			"codeHash" TEXT NOT NULL,
			"linkHash" TEXT,
			"expiresAt" DATETIME NOT NULL,
			"consumedAt" DATETIME,
			"attempts" INTEGER NOT NULL DEFAULT 0,
			"createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
			CONSTRAINT "AuthEmailToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
		)`,
		`CREATE INDEX IF NOT EXISTS "AuthEmailToken_userId_purpose_idx" ON "AuthEmailToken"("userId", "purpose")`,
		`CREATE INDEX IF NOT EXISTS "AuthEmailToken_email_purpose_idx" ON "AuthEmailToken"("email", "purpose")`,
		`CREATE INDEX IF NOT EXISTS "AuthEmailToken_codeHash_idx" ON "AuthEmailToken"("codeHash")`,
		`CREATE INDEX IF NOT EXISTS "AuthEmailToken_linkHash_idx" ON "AuthEmailToken"("linkHash")`,
	}
	for _, stmt := range ddl {
		if _, err := h.db.Exec(stmt); err != nil {
			return
		}
	}

	emailSchemaDone[h.db] = true
}

func generateSixDigitOTP() (string, error) {
	n, err := rand.Int(rand.Reader, big.NewInt(1000000))
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("%06d", n.Int64()), nil
}

func hashEmailSecret(purpose, secret string) string {
	sum := sha256.Sum256([]byte(purpose + ":" + secret))
	return hex.EncodeToString(sum[:])
}

func maskEmailAddress(email string) string {
	parts := strings.SplitN(strings.TrimSpace(email), "@", 2)
	if len(parts) != 2 || parts[0] == "" {
		return email
	}
	local := []rune(parts[0])
	if len(local) <= 2 {
		return string(local[:1]) + "***@" + parts[1]
	}
	return string(local[:2]) + "***@" + parts[1]
}

func (h *Handler) hasTestEmailOverride() bool {
	emailSenderMu.RLock()
	has := emailSenderOverride != nil
	emailSenderMu.RUnlock()
	return has
}

func (h *Handler) pruneExpiredEmailTokens(nowMs int64) {
	if h.db == nil {
		return
	}
	cutoff := nowMs - tokenRetentionMs
	_, _ = h.db.Exec(`DELETE FROM AuthEmailToken WHERE createdAt < ?`, cutoff)
}

// issueAndSendVerificationEmail creates a fresh 6-digit OTP + one-click link token and dispatches it via Resend.
func (h *Handler) issueAndSendVerificationEmail(r *http.Request, userID, name, email string) error {
	h.ensureEmailAuthSchema()
	if !h.emailConfigured() {
		return fmt.Errorf("email service not configured")
	}
	if emailLim := ratelimit.Check("verify:send:email:"+strings.ToLower(strings.TrimSpace(email)), 3, emailRateWindowMs); !emailLim.Allowed {
		return fmt.Errorf("per-email verification rate limit exceeded")
	}
	if globalLim := ratelimit.Check("email:global:verify:24h", emailGlobalVerifyLimit, emailGlobalWindowMs); !globalLim.Allowed {
		return fmt.Errorf("daily verification email budget exceeded")
	}

	otpCode, err := generateSixDigitOTP()
	if err != nil {
		return err
	}
	linkToken, err := randomBase64URL(32)
	if err != nil {
		return err
	}

	nowMs := db.NowMillis()
	h.pruneExpiredEmailTokens(nowMs)
	expMs := nowMs + verifyOTPTtlMs
	tokID := db.NewID()
	codeHash := hashEmailSecret(purposeVerifyEmail+":otp", otpCode)
	linkHash := hashEmailSecret(purposeVerifyEmail+":link", linkToken)

	// Invalidate prior active verification tokens for this user.
	_, _ = h.db.Exec(`
		UPDATE AuthEmailToken SET consumedAt = ?
		WHERE userId = ? AND purpose = ? AND consumedAt IS NULL
	`, nowMs, userID, purposeVerifyEmail)

	_, err = h.db.Exec(`
		INSERT INTO AuthEmailToken (id, userId, email, purpose, codeHash, linkHash, expiresAt, consumedAt, attempts, createdAt)
		VALUES (?, ?, ?, ?, ?, ?, ?, NULL, 0, ?)
	`, tokID, userID, email, purposeVerifyEmail, codeHash, linkHash, expMs, nowMs)
	if err != nil {
		return err
	}

	verifyURL := h.resolveAppBaseURL(r) + "/verify-email?token=" + url.QueryEscape(linkToken)
	subject, htmlBody, textBody := buildVerifyEmailContent(name, otpCode, verifyURL)

	ctx, cancel := context.WithTimeout(r.Context(), 7*time.Second)
	defer cancel()
	if err := h.sendTransactionalEmail(ctx, OutgoingEmail{
		To:      email,
		Subject: subject,
		HTML:    htmlBody,
		Text:    textBody,
	}); err != nil {
		// Roll back unsendable token so user isn't stuck with a phantom token.
		_, _ = h.db.Exec(`DELETE FROM AuthEmailToken WHERE id = ?`, tokID)
		return err
	}
	return nil
}

func (h *Handler) handleVerifyEmailSend(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	h.ensureEmailAuthSchema()

	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}

	var verifiedAt sql.NullInt64
	if err := h.db.QueryRow(`SELECT emailVerifiedAt FROM User WHERE id = ?`, user.ID).Scan(&verifiedAt); err != nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Sesi akun tidak valid.")
		return
	}
	if verifiedAt.Valid && verifiedAt.Int64 > 0 {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"ok":              true,
			"alreadyVerified": true,
			"message":         "Email akunmu sudah terverifikasi.",
		}, map[string]string{"Cache-Control": "no-store"})
		return
	}

	if !h.emailConfigured() {
		httpx.WriteJSON(w, h.sec, http.StatusServiceUnavailable, map[string]any{
			"error":           "Layanan kirim email verifikasi sedang disiapkan. Jika memakai Gmail, kamu bisa langsung verifikasi instan lewat tombol Masuk dengan Google.",
			"emailConfigured": false,
		}, map[string]string{"Cache-Control": "no-store"})
		return
	}

	rlIP := ratelimit.NormalizeIPForRateLimit(ratelimit.GetClientIP(r))
	if ipLimit := ratelimit.Check("verify:send:ip:"+rlIP, 12, emailRateWindowMs); !ipLimit.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan kirim kode verifikasi dari jaringan ini. Coba beberapa menit lagi.",
			map[string]string{"Retry-After": strconv.Itoa(ipLimit.RetryAfterSec)})
		return
	}
	if cooldown := ratelimit.Check("verify:send:cool:"+user.ID, 1, 60*1000); !cooldown.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Tunggu sebentar sebelum meminta kode verifikasi baru.",
			map[string]string{"Retry-After": strconv.Itoa(cooldown.RetryAfterSec)})
		return
	}
	if userLimit := ratelimit.Check("verify:send:user:"+user.ID, 5, emailRateWindowMs); !userLimit.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Batas kirim ulang kode tercapai. Tunggu beberapa menit sebelum mencoba lagi.",
			map[string]string{"Retry-After": strconv.Itoa(userLimit.RetryAfterSec)})
		return
	}

	if err := h.issueAndSendVerificationEmail(r, user.ID, user.Name, user.Email); err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadGateway, "Gagal mengirim email verifikasi saat ini. Coba lagi sebentar lagi.")
		return
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"ok":      true,
		"message": "Kode verifikasi 6 digit sudah dikirim ke " + maskEmailAddress(user.Email) + ". Cek Inbox atau folder Spam.",
	}, map[string]string{"Cache-Control": "no-store"})
}

func (h *Handler) handleVerifyEmailConfirm(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	h.ensureEmailAuthSchema()

	rlIP := ratelimit.NormalizeIPForRateLimit(ratelimit.GetClientIP(r))
	if ipLimit := ratelimit.Check("verify:confirm:ip:"+rlIP, 20, emailRateWindowMs); !ipLimit.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak percobaan verifikasi. Coba lagi beberapa menit lagi.",
			map[string]string{"Retry-After": strconv.Itoa(ipLimit.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
		return
	}

	rawToken := strings.TrimSpace(anyString(body, "token"))
	rawCode := strings.TrimSpace(anyString(body, "code"))
	nowMs := db.NowMillis()

	// Flow A: One-click link verification (?token=...), works even if opened in another browser.
	if rawToken != "" {
		if len(rawToken) < 20 || len(rawToken) > 120 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tautan verifikasi tidak valid atau sudah kedaluwarsa.")
			return
		}
		linkHash := hashEmailSecret(purposeVerifyEmail+":link", rawToken)

		var tokID, userID, email string
		var expiresAt int64
		var consumedAt sql.NullInt64
		err := h.db.QueryRow(`
			SELECT id, userId, email, expiresAt, consumedAt
			FROM AuthEmailToken
			WHERE purpose = ? AND linkHash = ?
			ORDER BY createdAt DESC LIMIT 1
		`, purposeVerifyEmail, linkHash).Scan(&tokID, &userID, &email, &expiresAt, &consumedAt)
		if err != nil || consumedAt.Valid || expiresAt < nowMs {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tautan verifikasi tidak valid atau sudah kedaluwarsa. Silakan minta kode baru dari Dashboard/Profil.")
			return
		}

		res, err := h.db.Exec(`UPDATE AuthEmailToken SET consumedAt = ? WHERE id = ? AND consumedAt IS NULL`, nowMs, tokID)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memverifikasi email.")
			return
		}
		if affected, _ := res.RowsAffected(); affected == 0 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tautan verifikasi ini sudah digunakan sebelumnya.")
			return
		}
		if _, err := h.db.Exec(`UPDATE User SET emailVerifiedAt = COALESCE(emailVerifiedAt, ?), updatedAt = ? WHERE id = ?`, nowMs, nowMs, userID); err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memperbarui status verifikasi akun.")
			return
		}

		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"ok":      true,
			"email":   maskEmailAddress(email),
			"message": "Alamat email berhasil diverifikasi! Akun CPNSbisa! kamu sekarang makin aman.",
		}, map[string]string{"Cache-Control": "no-store"})
		return
	}

	// Flow B: 6-digit OTP verification (requires active logged-in session).
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu untuk memasukkan kode OTP.")
		return
	}

	cleanCode := strings.ReplaceAll(rawCode, " ", "")
	if len(cleanCode) != 6 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Masukkan 6 digit kode verifikasi yang dikirim ke emailmu.")
		return
	}
	for _, ch := range cleanCode {
		if ch < '0' || ch > '9' {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kode verifikasi harus berupa 6 angka.")
			return
		}
	}

	var tokID, storedCodeHash string
	var expiresAt int64
	var attempts int
	err := h.db.QueryRow(`
		SELECT id, codeHash, expiresAt, attempts
		FROM AuthEmailToken
		WHERE userId = ? AND purpose = ? AND consumedAt IS NULL
		ORDER BY createdAt DESC LIMIT 1
	`, user.ID, purposeVerifyEmail).Scan(&tokID, &storedCodeHash, &expiresAt, &attempts)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Belum ada kode aktif. Klik Kirim Kode terlebih dahulu.")
		return
	}
	if expiresAt < nowMs {
		_, _ = h.db.Exec(`UPDATE AuthEmailToken SET consumedAt = ? WHERE id = ?`, nowMs, tokID)
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kode verifikasi sudah kedaluwarsa. Klik Kirim Ulang Kode untuk kode baru.")
		return
	}
	if attempts >= verifyMaxWrongAttempts {
		_, _ = h.db.Exec(`UPDATE AuthEmailToken SET consumedAt = ? WHERE id = ?`, nowMs, tokID)
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Terlalu banyak salah memasukkan kode. Silakan klik Kirim Ulang Kode.")
		return
	}

	candidateHash := hashEmailSecret(purposeVerifyEmail+":otp", cleanCode)
	if len(candidateHash) != len(storedCodeHash) || subtle.ConstantTimeCompare([]byte(candidateHash), []byte(storedCodeHash)) != 1 {
		// Atomic attempt increment prevents concurrent brute-force race beyond verifyMaxWrongAttempts.
		_, _ = h.db.Exec(`
			UPDATE AuthEmailToken
			SET attempts = attempts + 1,
				consumedAt = CASE WHEN attempts + 1 >= ? THEN ? ELSE consumedAt END
			WHERE id = ? AND consumedAt IS NULL
		`, verifyMaxWrongAttempts, nowMs, tokID)
		var updatedAttempts int
		_ = h.db.QueryRow(`SELECT attempts FROM AuthEmailToken WHERE id = ?`, tokID).Scan(&updatedAttempts)
		if updatedAttempts >= verifyMaxWrongAttempts {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kode tidak cocok dan batas percobaan habis. Silakan klik Kirim Ulang Email.")
			return
		}
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kode verifikasi tidak cocok. Periksa kembali 6 angka di emailmu.")
		return
	}

	res, err := h.db.Exec(`
		UPDATE AuthEmailToken SET consumedAt = ?
		WHERE id = ? AND consumedAt IS NULL AND attempts < ?
	`, nowMs, tokID, verifyMaxWrongAttempts)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan status verifikasi.")
		return
	}
	if affected, _ := res.RowsAffected(); affected == 0 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kode verifikasi sudah dipakai.")
		return
	}

	if _, err := h.db.Exec(`UPDATE User SET emailVerifiedAt = COALESCE(emailVerifiedAt, ?), updatedAt = ? WHERE id = ?`, nowMs, nowMs, user.ID); err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memperbarui status verifikasi akun.")
		return
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"ok":      true,
		"message": "Email berhasil diverifikasi! Akunmu sekarang terlindungi penuh.",
	}, map[string]string{"Cache-Control": "no-store"})
}

func (h *Handler) handleForgotPassword(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	h.ensureEmailAuthSchema()

	if !h.emailConfigured() {
		httpx.WriteJSON(w, h.sec, http.StatusServiceUnavailable, map[string]any{
			"error":           "Reset kata sandi otomatis via email sedang diaktifkan. Gunakan tombol Masuk dengan Google (untuk Gmail) atau kirim permintaan bantuan di bawah.",
			"emailConfigured": false,
		}, map[string]string{"Cache-Control": "no-store"})
		return
	}

	rlIP := ratelimit.NormalizeIPForRateLimit(ratelimit.GetClientIP(r))
	if ipLimit := ratelimit.Check("pwdreset:req:ip:"+rlIP, 8, emailRateWindowMs); !ipLimit.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan reset kata sandi dari jaringan ini. Coba beberapa menit lagi.",
			map[string]string{"Retry-After": strconv.Itoa(ipLimit.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
		return
	}

	email := sliceCap(strings.ToLower(strings.TrimSpace(anyString(body, "email"))), 120)
	if !emailRe.MatchString(email) {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Masukkan alamat email yang valid.")
		return
	}

	if accLimit := ratelimit.Check("pwdreset:req:email:"+email, 3, emailRateWindowMs); !accLimit.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Permintaan reset untuk email ini sudah dikirim. Cek Inbox/Spam atau tunggu beberapa menit lagi.",
			map[string]string{"Retry-After": strconv.Itoa(accLimit.RetryAfterSec)})
		return
	}

	// Anti-enumeration response returned regardless of whether email exists.
	// Dispatch outbound email asynchronously in production so response latency and
	// upstream Resend errors never act as an account-existence timing/status oracle.
	const genericOKMsg = "Jika email tersebut terdaftar di CPNSbisa!, tautan reset kata sandi telah dikirim ke Inbox atau folder Spam kamu (berlaku 20 menit)."

	var userID, userName string
	if err := h.db.QueryRow(`SELECT id, name FROM User WHERE email = ?`, email).Scan(&userID, &userName); err == nil && userID != "" {
		if globalReset := ratelimit.Check("email:global:reset:24h", emailGlobalResetLimit, emailGlobalWindowMs); globalReset.Allowed {
			if rawToken, genErr := randomBase64URL(32); genErr == nil {
				nowMs := db.NowMillis()
				h.pruneExpiredEmailTokens(nowMs)
				expMs := nowMs + resetTokenTtlMs
				tokID := db.NewID()
				codeHash := hashEmailSecret(purposeResetPassword, rawToken)

				_, _ = h.db.Exec(`
					UPDATE AuthEmailToken SET consumedAt = ?
					WHERE userId = ? AND purpose = ? AND consumedAt IS NULL
				`, nowMs, userID, purposeResetPassword)

				if _, insErr := h.db.Exec(`
					INSERT INTO AuthEmailToken (id, userId, email, purpose, codeHash, linkHash, expiresAt, consumedAt, attempts, createdAt)
					VALUES (?, ?, ?, ?, ?, NULL, ?, NULL, 0, ?)
				`, tokID, userID, email, purposeResetPassword, codeHash, expMs, nowMs); insErr == nil {
					resetURL := h.resolveAppBaseURL(r) + "/reset-password?token=" + url.QueryEscape(rawToken)
					subject, htmlBody, textBody := buildResetPasswordEmailContent(userName, resetURL)
					msg := OutgoingEmail{
						To:      email,
						Subject: subject,
						HTML:    htmlBody,
						Text:    textBody,
					}
					if h.hasTestEmailOverride() {
						ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
						if sendErr := h.sendTransactionalEmail(ctx, msg); sendErr != nil {
							_, _ = h.db.Exec(`DELETE FROM AuthEmailToken WHERE id = ?`, tokID)
						}
						cancel()
					} else {
						go func(tokenRowID string, out OutgoingEmail) {
							ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
							defer cancel()
							if sendErr := h.sendTransactionalEmail(ctx, out); sendErr != nil {
								_, _ = h.db.Exec(`DELETE FROM AuthEmailToken WHERE id = ?`, tokenRowID)
							}
						}(tokID, msg)
					}
				}
			}
		}
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"ok":      true,
		"message": genericOKMsg,
	}, map[string]string{
		"Cache-Control": "no-store",
		"Pragma":        "no-cache",
	})
}

func (h *Handler) handleResetPassword(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	h.ensureEmailAuthSchema()

	rlIP := ratelimit.NormalizeIPForRateLimit(ratelimit.GetClientIP(r))
	if ipLimit := ratelimit.Check("pwdreset:confirm:ip:"+rlIP, 12, emailRateWindowMs); !ipLimit.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak percobaan reset kata sandi. Coba lagi beberapa menit lagi.",
			map[string]string{"Retry-After": strconv.Itoa(ipLimit.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
		return
	}

	rawToken := strings.TrimSpace(anyString(body, "token"))
	newPassword := anyString(body, "newPassword")
	confirmPassword := anyString(body, "confirmPassword")

	if len(rawToken) < 20 || len(rawToken) > 120 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tautan reset kata sandi tidak valid atau sudah kedaluwarsa.")
		return
	}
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

	nowMs := db.NowMillis()
	codeHash := hashEmailSecret(purposeResetPassword, rawToken)

	var tokID, userID, email string
	var expiresAt int64
	var consumedAt sql.NullInt64
	err := h.db.QueryRow(`
		SELECT id, userId, email, expiresAt, consumedAt
		FROM AuthEmailToken
		WHERE purpose = ? AND codeHash = ?
		ORDER BY createdAt DESC LIMIT 1
	`, purposeResetPassword, codeHash).Scan(&tokID, &userID, &email, &expiresAt, &consumedAt)
	if err != nil || consumedAt.Valid || expiresAt < nowMs {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tautan reset kata sandi sudah kedaluwarsa atau pernah digunakan. Silakan ajukan tautan reset baru di halaman Masuk.")
		return
	}

	newHash, err := auth.HashPassword(newPassword)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memproses kata sandi baru.")
		return
	}

	// Atomically consume token first to prevent concurrent double-use.
	res, err := h.db.Exec(`UPDATE AuthEmailToken SET consumedAt = ? WHERE id = ? AND consumedAt IS NULL`, nowMs, tokID)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memproses tautan reset.")
		return
	}
	if affected, _ := res.RowsAffected(); affected == 0 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tautan reset kata sandi sudah pernah digunakan.")
		return
	}

	if _, err := h.db.Exec(`
		UPDATE User SET passwordHash = ?, emailVerifiedAt = COALESCE(emailVerifiedAt, ?), updatedAt = ?
		WHERE id = ?
	`, newHash, nowMs, nowMs, userID); err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan kata sandi baru.")
		return
	}

	// Clear any login lockouts on this account now that the owner verified inbox ownership.
	ratelimit.Reset("login:fail-account:" + email)
	ratelimit.Reset("login:fail-ip:" + email + ":" + rlIP)
	ratelimit.Reset("changepwd:fail:" + userID)

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"ok":      true,
		"message": "Kata sandi berhasil diperbarui! Silakan masuk dengan kata sandi barumu.",
	}, map[string]string{
		"Cache-Control": "no-store",
		"Pragma":        "no-cache",
	})
}
