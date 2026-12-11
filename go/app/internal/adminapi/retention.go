package adminapi

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"html"
	"io"
	"math"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"

	"next/internal/db"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

const (
	defaultRetentionBaseURL = "https://cpnsbisa.com"
	defaultRetentionFrom    = "CPNSbisa! <noreply@cpnsbisa.com>"
	resendRetentionEndpoint = "https://api.resend.com/emails"
)

var validRetentionCampaigns = map[string]bool{
	"h3-deadline":        true,
	"weekly-tryout":      true,
	"first-tryout-nudge": true,
}

type retentionCandidate struct {
	ID                string
	Name              string
	Email             string
	TargetInstansi    sql.NullString
	SubmittedAttempts int
}

type retentionEmailDraft struct {
	Subject string
	HTML    string
	Text    string
}

func resolveRetentionBaseURL() string {
	raw := strings.TrimSpace(os.Getenv("APP_BASE_URL"))
	if raw == "" {
		return defaultRetentionBaseURL
	}
	return strings.TrimRight(raw, "/")
}

func (h *Handler) buildDigestUnsubscribeURL(userID string) (string, error) {
	sig, err := h.auth.SignDigestUnsubscribe(userID)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf(
		"%s/api/email/unsubscribe?u=%s&s=%s",
		resolveRetentionBaseURL(),
		url.QueryEscape(userID),
		url.QueryEscape(sig),
	), nil
}

func buildRetentionEmailDraft(campaign string, c retentionCandidate, unsubURL string) retentionEmailDraft {
	baseURL := resolveRetentionBaseURL()
	plainName := strings.TrimSpace(c.Name)
	if plainName == "" {
		plainName = "Pejuang CPNS"
	}
	safeName := html.EscapeString(plainName)
	profileURL := baseURL + "/profile"

	badge := "PENGINGAT CPNS 2026"
	subject := "Update Persiapan CPNS 2026 dari CPNSbisa!"
	heading := "Lanjutkan Persiapan CPNS 2026"
	intro := ""
	var bullets []string
	ctaLabel := "Buka Dashboard CPNSbisa!"
	ctaURL := baseURL + "/dashboard"

	switch campaign {
	case "h3-deadline":
		badge = "DEADLINE 21 DESEMBER 2026"
		subject = "Pengingat Penting: Cek Risiko TMS Sebelum Pendaftaran CPNS 2026 Tutup"
		heading = "Jangan Klik Akhiri Pendaftaran Sebelum Cek 10 Titik Rawan TMS"
		targetNote := ""
		if c.TargetInstansi.Valid && strings.TrimSpace(c.TargetInstansi.String) != "" {
			targetNote = " untuk target " + html.EscapeString(strings.TrimSpace(c.TargetInstansi.String))
		}
		intro = fmt.Sprintf(
			"Halo %s, penutupan pendaftaran SSCASN CPNS 2026 tinggal hitungan hari (21 Desember 2026). Sebelum mengunci Resume di portal SSCASN%s, pastikan 10 titik rawan TMS sudah lolos pengecekan:",
			safeName, targetNote,
		)
		bullets = []string{
			"Audit 60 detik di /cek-tms (prodi ijazah, akreditasi tanggal lulus, usia, dan format PDF).",
			"Simulasikan posisi kotak e-Meterai agar tanda tangan tidak menimpa QR code di /alat-berkas.",
			"Pastikan redaksi Surat Lamaran dan Surat Pernyataan 2026 sesuai format instansi di /generator-surat.",
		}
		ctaLabel = "Mulai Cek Risiko TMS 60 Detik"
		ctaURL = baseURL + "/cek-tms"

	case "first-tryout-nudge":
		badge = "MISI HARI 1 SKD 2026"
		subject = "Mulai Skor SKD Pertamamu dalam 3 Menit (Tanpa Harus 110 Soal)"
		heading = "Cukup 3 Menit untuk Aktifkan Radar Skor SKD Kamu"
		intro = fmt.Sprintf(
			"Halo %s, akun CPNSbisa! kamu sudah aktif, tetapi kamu belum mencatat sesi latihan pertama. Kamu tidak perlu langsung mengerjakan 110 soal; mulai saja dari pemanasan singkat hari ini:",
			safeName,
		)
		bullets = []string{
			"Kuis Harian 5 Soal (3 menit): langsung melatih 2 TWK, 2 TIU, dan 1 TKP plus mengaktifkan streak belajar.",
			"Tes Diagnostik SKD 15 Soal (10 menit): proyeksi langsung status Passing Grade KepmenPANRB 674/2026.",
			"Tryout Akbar HOTS Ekstrem Seri 3 (110 Soal) & Mode Tampilan Klasik CAT BKN saat kamu sudah siap.",
		}
		ctaLabel = "Kerjakan Kuis 5 Soal (3 Menit)"
		ctaURL = baseURL + "/daily"

	default:
		badge = "DIGEST MINGGUAN CPNSBISA!"
		subject = "Baru Live: Tryout HOTS Ekstrem Seri 3 (110 Soal) & Mode Klasik CAT BKN"
		heading = "Latihan Minggu Ini Menuju SKD CAT Februari 2027"
		statsNote := "Siap menguji ketajaman penalaranmu minggu ini?"
		if c.SubmittedAttempts > 0 {
			statsNote = fmt.Sprintf("Kamu sudah menuntaskan %d sesi tryout.", c.SubmittedAttempts)
		}
		intro = fmt.Sprintf("Halo %s, %s Berikut pembaruan terbaru yang sudah live gratis di CPNSbisa!:", safeName, statsNote)
		bullets = []string{
			"Tryout Akbar SKD 2026: HOTS Ekstrem Seri 3 (110 Soal Ultra Kompleks) sesuai KepmenPANRB 674/2026.",
			"Mode Tampilan Klasik CAT BKN 1:1 di ruang ujian agar mental sudah terbiasa sebelum hari-H.",
			"Smart Review Soal Salah (H+1 / H+3 / H+7) di /drill/wrong agar kesalahan lama tidak terulang.",
		}
		ctaLabel = "Kerjakan Tryout HOTS Seri 3"
		ctaURL = baseURL + "/tryouts/skd"
	}

	var bHTML strings.Builder
	for _, b := range bullets {
		bHTML.WriteString(`<li style="margin:0 0 10px;font-size:14px;line-height:1.55;color:#24322D;">`)
		bHTML.WriteString(html.EscapeString(b))
		bHTML.WriteString(`</li>`)
	}

	htmlBody := fmt.Sprintf(`<!DOCTYPE html>
<html lang="id">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#FAF9F5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#101A17;">
  <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E3DB;border-radius:16px;padding:28px 24px;">
    <div style="font-size:18px;font-weight:800;color:#101A17;margin-bottom:14px;">CPNS<span style="color:#117560;">bisa!</span></div>
    <div style="display:inline-block;background:#EBF3EF;border:1px solid #C6DED4;color:#0F6855;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:700;padding:4px 10px;border-radius:6px;margin-bottom:12px;">%s</div>
    <h1 style="margin:0 0 12px;font-size:21px;line-height:1.3;color:#101A17;">%s</h1>
    <p style="margin:0 0 16px;font-size:14px;line-height:1.65;color:#3B4A45;">%s</p>
    <ul style="margin:0 0 22px;padding-left:20px;">%s</ul>
    <div style="text-align:center;margin:0 0 24px;">
      <a href="%s" style="display:inline-block;background:#117560;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:700;padding:13px 24px;border-radius:10px;">%s</a>
    </div>
    <p style="margin:0;font-size:12px;line-height:1.6;color:#66756F;border-top:1px solid #E5E3DB;padding-top:14px;">
      Kamu menerima email ini karena pengingat belajar aktif di akun CPNSbisa! kamu.
      Atur preferensi kapan saja di <a href="%s" style="color:#0F6855;">halaman Profil</a> atau
      <a href="%s" style="color:#0F6855;">berhenti berlangganan 1-klik di sini</a>.
    </p>
  </div>
</body>
</html>`,
		html.EscapeString(badge),
		html.EscapeString(heading),
		intro,
		bHTML.String(),
		html.EscapeString(ctaURL),
		html.EscapeString(ctaLabel),
		html.EscapeString(profileURL),
		html.EscapeString(unsubURL),
	)

	textLines := []string{
		"Halo " + plainName + ",",
		"",
		heading,
		"",
	}
	for _, b := range bullets {
		textLines = append(textLines, "- "+b)
	}
	textLines = append(textLines,
		"",
		ctaLabel+": "+ctaURL,
		"",
		"Atur preferensi email: "+profileURL,
		"Berhenti berlangganan 1-klik: "+unsubURL,
	)

	return retentionEmailDraft{
		Subject: subject,
		HTML:    htmlBody,
		Text:    strings.Join(textLines, "\n"),
	}
}

func sendResendRetention(ctx context.Context, to string, draft retentionEmailDraft, unsubURL string) bool {
	apiKey := strings.TrimSpace(os.Getenv("RESEND_API_KEY"))
	if apiKey == "" {
		return false
	}
	from := strings.TrimSpace(os.Getenv("EMAIL_FROM"))
	if from == "" {
		from = defaultRetentionFrom
	}
	payload := map[string]any{
		"from":    from,
		"to":      []string{to},
		"subject": draft.Subject,
		"html":    draft.HTML,
		"text":    draft.Text,
	}
	if unsubURL != "" {
		payload["headers"] = map[string]string{
			"List-Unsubscribe": "<" + unsubURL + ">",
		}
	}
	raw, err := json.Marshal(payload)
	if err != nil {
		return false
	}
	reqCtx, cancel := context.WithTimeout(ctx, 8*time.Second)
	defer cancel()
	req, err := http.NewRequestWithContext(reqCtx, http.MethodPost, resendRetentionEndpoint, bytes.NewReader(raw))
	if err != nil {
		return false
	}
	req.Header.Set("Authorization", "Bearer "+apiKey)
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("User-Agent", "CPNSbisa-Retention/1.0")
	resp, err := adminHTTPClient.Do(req)
	if err != nil {
		return false
	}
	_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 4096))
	resp.Body.Close()
	return resp.StatusCode >= 200 && resp.StatusCode < 300
}

func (h *Handler) handleRetentionEmail(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	admin := h.requireAdmin(w, r, "Khusus admin.")
	if admin == nil {
		return
	}
	if rl := ratelimit.Check("admin:retention-email:post:"+admin.ID, 10, 10*60*1000); !rl.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan pengiriman digest. Tunggu beberapa menit.",
			map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil && !errors.Is(err, io.EOF) {
		if errors.Is(err, httpx.ErrBodyTooLarge) {
			httpx.WriteError(w, h.sec, http.StatusRequestEntityTooLarge, "Ukuran payload melebihi batas.")
			return
		}
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
		return
	}
	if body == nil {
		body = map[string]any{}
	}

	campaign := strings.TrimSpace(strField(body, "campaign"))
	if campaign == "" {
		campaign = "weekly-tryout"
	}
	if !validRetentionCampaigns[campaign] {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Campaign tidak valid.")
		return
	}
	dryRun := boolField(body, "dryRun", true)
	limit := 25
	if f, ok := body["limit"].(float64); ok && !math.IsNaN(f) && !math.IsInf(f, 0) && f > 0 {
		limit = int(math.Floor(f))
	}
	if limit < 1 {
		limit = 1
	}
	if limit > 50 {
		limit = 50
	}

	// Fail closed early if signing secret is not configured.
	if _, err := h.auth.SigningSecret(); err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Konfigurasi keamanan server belum lengkap.")
		return
	}

	cooldownCutoff := time.Now().Add(-72 * time.Hour).UnixMilli()
	query := `
		SELECT u.id, u.name, u.email, u.targetInstansi,
		       (SELECT COUNT(*) FROM ExamAttempt a WHERE a.userId = u.id AND a.status = 'SUBMITTED') AS submittedAttempts
		FROM User u
		WHERE u.emailDigestEnabled = 1
		  AND u.emailVerifiedAt IS NOT NULL
		  AND (u.emailDigestLastSentAt IS NULL OR u.emailDigestLastSentAt < ?)
	`
	if campaign == "first-tryout-nudge" {
		query += ` AND NOT EXISTS (SELECT 1 FROM ExamAttempt a WHERE a.userId = u.id AND a.status = 'SUBMITTED')`
	}
	query += ` ORDER BY u.createdAt DESC LIMIT ?`

	rows, err := h.db.Query(query, cooldownCutoff, limit)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memproses pengiriman digest.")
		return
	}
	defer rows.Close()

	candidates := make([]retentionCandidate, 0, limit)
	for rows.Next() {
		var c retentionCandidate
		if err := rows.Scan(&c.ID, &c.Name, &c.Email, &c.TargetInstansi, &c.SubmittedAttempts); err == nil {
			candidates = append(candidates, c)
		}
	}

	if dryRun {
		var sampleSubject *string
		if len(candidates) > 0 {
			unsubURL, err := h.buildDigestUnsubscribeURL(candidates[0].ID)
			if err != nil {
				httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Konfigurasi keamanan server belum lengkap.")
				return
			}
			draft := buildRetentionEmailDraft(campaign, candidates[0], unsubURL)
			sampleSubject = &draft.Subject
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"dryRun":        true,
			"campaign":      campaign,
			"eligibleCount": len(candidates),
			"sampleSubject": sampleSubject,
		}, nil)
		return
	}

	sent := 0
	failed := 0
	for _, target := range candidates {
		unsubURL, err := h.buildDigestUnsubscribeURL(target.ID)
		if err != nil {
			failed++
			continue
		}
		draft := buildRetentionEmailDraft(campaign, target, unsubURL)
		if sendResendRetention(r.Context(), target.Email, draft, unsubURL) {
			sent++
			_, _ = h.db.Exec(`UPDATE User SET emailDigestLastSentAt = ?, updatedAt = ? WHERE id = ?`, db.NowMillis(), db.NowMillis(), target.ID)
		} else {
			failed++
		}
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"dryRun":        false,
		"campaign":      campaign,
		"eligibleCount": len(candidates),
		"sent":          sent,
		"failed":        failed,
	}, nil)
}
