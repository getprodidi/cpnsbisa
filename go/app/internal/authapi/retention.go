package authapi

import (
	"crypto/hmac"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/hex"
	"net/http"
	"strings"

	"next/internal/db"
	"next/internal/httpx"
)

func (h *Handler) signDigestUnsubscribe(userID string) string {
	secret := "cpnsbisa-local-dev-secret-change-in-production-2026"
	if h.cfg != nil && strings.TrimSpace(h.cfg.JWTSecret) != "" {
		secret = strings.TrimSpace(h.cfg.JWTSecret)
	}
	mac := hmac.New(sha256.New, []byte(secret))
	_, _ = mac.Write([]byte("digest-unsub:v1:" + userID))
	sum := hex.EncodeToString(mac.Sum(nil))
	if len(sum) > 32 {
		return sum[:32]
	}
	return sum
}

func (h *Handler) handleEmailUnsubscribe(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	userID := strings.TrimSpace(r.URL.Query().Get("u"))
	sig := strings.TrimSpace(r.URL.Query().Get("s"))
	expected := h.signDigestUnsubscribe(userID)

	h.sec.Apply(w, "")
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")

	if userID == "" || len(sig) != len(expected) || subtle.ConstantTimeCompare([]byte(sig), []byte(expected)) != 1 {
		w.WriteHeader(http.StatusBadRequest)
		_, _ = w.Write([]byte(`<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tautan Tidak Valid | CPNSbisa!</title></head><body style="font-family:sans-serif;background:#FAF9F5;color:#101A17;padding:32px 16px;"><div style="max-width:480px;margin:40px auto;background:#fff;border:1px solid #E5E3DB;border-radius:16px;padding:28px;"><h1 style="margin:0 0 10px;font-size:20px;">Tautan Berhenti Berlangganan Tidak Valid</h1><p style="font-size:14px;color:#3B4A45;line-height:1.6;">Silakan atur preferensi pengingat email langsung melalui halaman <a href="/profile" style="color:#0F6855;font-weight:700;">Profil Akun CPNSbisa!</a>.</p></div></body></html>`))
		return
	}

	_, _ = h.db.Exec(
		`UPDATE User SET emailDigestEnabled = 0, updatedAt = ? WHERE id = ?`,
		db.NowMillis(), userID,
	)

	w.WriteHeader(http.StatusOK)
	_, _ = w.Write([]byte(`<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Berhenti Berlangganan | CPNSbisa!</title></head><body style="font-family:sans-serif;background:#FAF9F5;color:#101A17;padding:32px 16px;"><div style="max-width:480px;margin:40px auto;background:#fff;border:1px solid #E5E3DB;border-radius:16px;padding:28px;"><div style="font-size:16px;font-weight:800;margin-bottom:12px;">CPNS<span style="color:#117560;">bisa!</span></div><h1 style="margin:0 0 10px;font-size:20px;">Pengingat Email Berhasil Dimatikan</h1><p style="font-size:14px;color:#3B4A45;line-height:1.6;">Kamu tidak akan lagi menerima email pengingat mingguan atau digest tryout. Kamu bisa mengaktifkannya kembali kapan saja lewat halaman <a href="/profile" style="color:#0F6855;font-weight:700;">Profil Akun</a>.</p><p style="margin-top:18px;"><a href="/dashboard" style="display:inline-block;background:#117560;color:#fff;text-decoration:none;font-size:13px;font-weight:700;padding:10px 18px;border-radius:10px;">Kembali ke Dashboard</a></p></div></body></html>`))
}
