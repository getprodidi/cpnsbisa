package authapi

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"html"
	"io"
	"net/http"
	"strings"
	"sync"
	"time"
)

const (
	defaultEmailFrom  = "CPNSbisa! <noreply@cpnsbisa.com>"
	defaultAppBaseURL = "https://cpnsbisa.com"
	resendEmailsURL   = "https://api.resend.com/emails"
)

type OutgoingEmail struct {
	To      string
	Subject string
	HTML    string
	Text    string
}

type EmailSenderFunc func(ctx context.Context, msg OutgoingEmail) error

var (
	emailSenderMu       sync.RWMutex
	emailSenderOverride EmailSenderFunc
	resendHTTPClient    = &http.Client{Timeout: 8 * time.Second}
)

// SetEmailSenderForTest swaps outbound email delivery in unit/integration tests and returns a restore callback.
func SetEmailSenderForTest(fn EmailSenderFunc) func() {
	emailSenderMu.Lock()
	prev := emailSenderOverride
	emailSenderOverride = fn
	emailSenderMu.Unlock()
	return func() {
		emailSenderMu.Lock()
		emailSenderOverride = prev
		emailSenderMu.Unlock()
	}
}

func (h *Handler) emailConfigured() bool {
	emailSenderMu.RLock()
	hasOverride := emailSenderOverride != nil
	emailSenderMu.RUnlock()
	if hasOverride {
		return true
	}
	return h.cfg != nil && strings.TrimSpace(h.cfg.ResendAPIKey) != ""
}

func (h *Handler) resolveEmailFrom() string {
	if h.cfg != nil && strings.TrimSpace(h.cfg.EmailFrom) != "" {
		return strings.TrimSpace(h.cfg.EmailFrom)
	}
	return defaultEmailFrom
}

func (h *Handler) resolveAppBaseURL(r *http.Request) string {
	if h.cfg != nil && strings.TrimSpace(h.cfg.AppBaseURL) != "" {
		return strings.TrimRight(strings.TrimSpace(h.cfg.AppBaseURL), "/")
	}
	if r != nil {
		host := strings.TrimSpace(strings.Split(r.Host, ",")[0])
		if strings.EqualFold(host, "www.cpnsbisa.com") {
			host = "cpnsbisa.com"
		}
		if host != "" && (strings.HasPrefix(host, "localhost") || strings.HasPrefix(host, "127.0.0.1")) {
			return "http://" + host
		}
	}
	return defaultAppBaseURL
}

func (h *Handler) sendTransactionalEmail(ctx context.Context, msg OutgoingEmail) error {
	emailSenderMu.RLock()
	override := emailSenderOverride
	emailSenderMu.RUnlock()
	if override != nil {
		return override(ctx, msg)
	}
	if h.cfg == nil || strings.TrimSpace(h.cfg.ResendAPIKey) == "" {
		return errors.New("RESEND_API_KEY is not configured")
	}

	payload := map[string]any{
		"from":    h.resolveEmailFrom(),
		"to":      []string{msg.To},
		"subject": msg.Subject,
		"html":    msg.HTML,
		"text":    msg.Text,
	}
	raw, err := json.Marshal(payload)
	if err != nil {
		return err
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, resendEmailsURL, bytes.NewReader(raw))
	if err != nil {
		return err
	}
	req.Header.Set("Authorization", "Bearer "+strings.TrimSpace(h.cfg.ResendAPIKey))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("User-Agent", "CPNSbisa-Mailer/1.0")

	resp, err := resendHTTPClient.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	respBody, _ := io.ReadAll(io.LimitReader(resp.Body, 4096))
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return fmt.Errorf("resend API status %d: %s", resp.StatusCode, strings.TrimSpace(string(respBody)))
	}
	return nil
}

func buildVerifyEmailContent(name, otpCode, verifyURL string) (subject, htmlBody, textBody string) {
	safeName := html.EscapeString(strings.TrimSpace(name))
	if safeName == "" {
		safeName = "Pejuang CPNS"
	}
	safeURL := html.EscapeString(verifyURL)
	subject = fmt.Sprintf("Kode Verifikasi CPNSbisa!: %s", otpCode)
	textBody = fmt.Sprintf(
		"Halo %s,\n\nKode verifikasi email CPNSbisa! kamu adalah: %s\n(Berlaku selama 15 menit)\n\nAtau klik tautan ini untuk verifikasi otomatis:\n%s\n\nJika kamu tidak merasa mendaftar di CPNSbisa!, abaikan saja email ini.\n\nSalam semangat,\nTim CPNSbisa! (https://cpnsbisa.com)\n",
		strings.TrimSpace(name), otpCode, verifyURL,
	)
	htmlBody = fmt.Sprintf(`<!DOCTYPE html>
<html lang="id">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#FAF9F5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#101A17;">
  <div style="max-width:520px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E3DB;border-radius:16px;padding:28px 24px;">
    <div style="font-size:18px;font-weight:800;color:#101A17;margin-bottom:16px;">CPNS<span style="color:#117560;">bisa!</span></div>
    <h1 style="margin:0 0 10px;font-size:20px;line-height:1.3;color:#101A17;">Verifikasi Alamat Email Kamu</h1>
    <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#3B4A45;">Halo <strong>%s</strong>, masukkan kode 6 digit berikut di halaman Dashboard atau Profil CPNSbisa! untuk mengamankan akun dan mengaktifkan fitur reset sandi mandiri:</p>
    <div style="background:#EBF3EF;border:1px solid #C6DED4;border-radius:12px;padding:18px;text-align:center;margin:0 0 20px;">
      <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:32px;font-weight:800;letter-spacing:0.22em;color:#0F6855;">%s</div>
      <div style="font-size:12px;color:#3B4A45;margin-top:6px;">Berlaku selama 15 menit</div>
    </div>
    <p style="margin:0 0 16px;font-size:13px;line-height:1.6;color:#3B4A45;">Atau klik tombol di bawah ini untuk verifikasi 1-klik:</p>
    <div style="text-align:center;margin:0 0 22px;">
      <a href="%s" style="display:inline-block;background:#117560;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:700;padding:12px 24px;border-radius:10px;">Verifikasi Email Sekarang</a>
    </div>
    <p style="margin:0;font-size:12px;line-height:1.6;color:#66756F;border-top:1px solid #E5E3DB;padding-top:14px;">Jika kamu tidak merasa membuat akun di CPNSbisa!, cukup abaikan email ini. Jangan pernah membagikan kode verifikasi kepada siapa pun.</p>
  </div>
</body>
</html>`, safeName, html.EscapeString(otpCode), safeURL)
	return subject, htmlBody, textBody
}

func buildResetPasswordEmailContent(name, resetURL string) (subject, htmlBody, textBody string) {
	safeName := html.EscapeString(strings.TrimSpace(name))
	if safeName == "" {
		safeName = "Pejuang CPNS"
	}
	safeURL := html.EscapeString(resetURL)
	subject = "Tautan Reset Kata Sandi CPNSbisa!"
	textBody = fmt.Sprintf(
		"Halo %s,\n\nKami menerima permintaan untuk mereset kata sandi akun CPNSbisa! kamu.\nKlik tautan berikut untuk membuat kata sandi baru (berlaku 20 menit):\n%s\n\nJika kamu tidak meminta reset kata sandi, abaikan saja email ini. Akunmu tetap aman.\n\nTim CPNSbisa! (https://cpnsbisa.com)\n",
		strings.TrimSpace(name), resetURL,
	)
	htmlBody = fmt.Sprintf(`<!DOCTYPE html>
<html lang="id">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#FAF9F5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#101A17;">
  <div style="max-width:520px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E3DB;border-radius:16px;padding:28px 24px;">
    <div style="font-size:18px;font-weight:800;color:#101A17;margin-bottom:16px;">CPNS<span style="color:#117560;">bisa!</span></div>
    <h1 style="margin:0 0 10px;font-size:20px;line-height:1.3;color:#101A17;">Reset Kata Sandi Akun Kamu</h1>
    <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#3B4A45;">Halo <strong>%s</strong>, kami menerima permintaan reset kata sandi untuk akun CPNSbisa! kamu. Klik tombol berikut untuk membuat kata sandi baru:</p>
    <div style="text-align:center;margin:0 0 20px;">
      <a href="%s" style="display:inline-block;background:#117560;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:700;padding:12px 24px;border-radius:10px;">Buat Kata Sandi Baru</a>
    </div>
    <p style="margin:0 0 14px;font-size:12px;line-height:1.6;color:#3B4A45;">Tautan ini hanya berlaku <strong>20 menit</strong> dan hanya bisa digunakan satu kali. Setelah kata sandi diperbarui, sesi lama di perangkat lain otomatis keluar.</p>
    <p style="margin:0;font-size:12px;line-height:1.6;color:#66756F;border-top:1px solid #E5E3DB;padding-top:14px;">Jika kamu tidak merasa meminta reset kata sandi, abaikan email ini. Kata sandi akunmu tidak akan berubah.</p>
  </div>
</body>
</html>`, safeName, safeURL)
	return subject, htmlBody, textBody
}
