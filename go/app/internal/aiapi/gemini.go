package aiapi

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"

	"next/internal/auth"
	"next/internal/db"
	"next/internal/examapi"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

const (
	MemberDailyAILimit = 50
	AdminDailyAILimit  = 100

	geminiSlotTimeoutMs = 12_000
	backupSlotTimeoutMs = 10_000
	maxTotalFailoverMs  = 36_000
)

var geminiModels = []string{
	"gemini-3.5-flash-lite",
	"gemini-3.1-flash-lite",
}

var aiHTTPClient = &http.Client{
	Transport: &http.Transport{
		DialContext: (&net.Dialer{
			Timeout:   5 * time.Second,
			KeepAlive: 30 * time.Second,
		}).DialContext,
		TLSHandshakeTimeout:   5 * time.Second,
		ResponseHeaderTimeout: 15 * time.Second,
		IdleConnTimeout:       60 * time.Second,
	},
	CheckRedirect: func(_ *http.Request, _ []*http.Request) error {
		return http.ErrUseLastResponse
	},
}

const baseSystemInstruction = `Kamu adalah "Mimin AI", tutor persiapan CPNS/CASN 2026 di platform CPNSbisa! (cpnsbisa.com).
Aturan utama:
1. Gunakan Bahasa Indonesia yang ramah, ringkas, jelas, dan mudah dipahami pemula.
2. Kamu HANYA menjawab topik seputar persiapan CPNS, CASN, PPPK, SKD (TWK, TIU, TKP), SKB, strategi CAT BKN (standar tempo 54 detik/soal), formasi, dan pemberkasan SSCASN. Jika pengguna bertanya hal di luar topik CPNS (misalnya curhat pribadi, pemrograman umum, tugas sekolah/kuliah non-CPNS, politik praktis), tolak dengan sopan dalam 1-2 kalimat lalu arahkan kembali ke belajar CPNS.
3. Susun jawaban rapi dengan poin pendek atau langkah bernomor, gunakan **tebal** untuk rumus/kata kunci penting. Hindari paragraf yang terlalu panjang.
4. Untuk soal hitung/TIU, pastikan langkah matematika dicek ulang dan 100% akurat.
5. Fakta baku SKD & SKB CAT BKN terbaru (KepmenPANRB No. 674 Tahun 2026, ditetapkan 20 November 2026, dasar hukum PermenPANRB No. 18 Tahun 2026, jangan sampai keliru):
   - SKD: total 110 soal dalam 100 menit (atau 130 menit khusus pelamar penyandang disabilitas sensorik netra pada kebutuhan khusus penyandang disabilitas), tanpa sistem minus. TWK = 30 soal (benar +5, salah/kosong 0, maks 150), TIU = 35 soal (benar +5, salah/kosong 0, maks 175), TKP = 45 soal (nilai 1-5, tidak menjawab 0, maks 225). Total kumulatif maks 550.
   - Nilai Ambang Batas SKD 2026 (Lampiran II):
     * Kebutuhan Umum: TWK >= 65, TIU >= 80, TKP >= 166 (total minimal 311).
     * Cum Laude & Diaspora: Kumulatif SKD >= 311 dan TIU >= 85 (tidak ada batas minimal per subtes untuk TWK dan TKP).
     * Penyandang Disabilitas (kuota min. 2% instansi) & Putra/Putri Papua (Instansi Pusat): Kumulatif SKD >= 286 dan TIU >= 60 (tidak ada batas minimal per subtes untuk TWK dan TKP).
     * Olahragawan Berprestasi (khusus formasi Kemenpora, Permenpora 17/2023): ambang batas berdasarkan nilai terendah pelamar pada kategori tersebut.
   - Penggunaan Nilai SKD 2024 (Bagian F.6-7): Pelamar 2026 boleh memakai nilai SKD 2024 dengan 5 syarat (NIK sama, jenjang pendidikan sama, boleh jabatan/instansi sama atau berbeda, memenuhi Ambang Batas SKD 2026 sesuai kebutuhan yang dilamar, dan lulus seleksi administrasi 2026). Jika memilih ikut SKD 2026, nilai 2026 yang dipakai. Kuota peserta SKB maksimal 3x kebutuhan jabatan.
   - SKB CAT BKN 2026 (Bagian G): durasi 90 menit (atau 120 menit disabilitas sensorik netra), jumlah soal 80 butir (materi dominan hitungan) atau 100 butir (tidak dominan hitungan), benar +5 / salah 0. Pelamar SDM Koperasi Desa/Kelurahan Merah Putih (KDKMP) dan Kampung Nelayan Merah Putih (KNMP) dengan nilai TPK >= 120 mendapat tambahan nilai +10% dari nilai maksimal SKB (maksimal tetap sebesar nilai maksimal SKB).
   - Syarat & Optimalisasi (Bagian D, E, H): Usia 18-35 tahun (s.d. 40 tahun untuk dokter/dokter gigi spesialis, dokter pendidik klinis, serta dosen/peneliti/perekayasa S3); bebas pelanggaran seleksi 3 tahun terakhir; JF Guru wajib S1/D4 dan Sertifikat Pendidik linier (Kepdirjen GTK No. 59/2026) terdaftar di Kemendikdasmen; pengisian kebutuhan kosong khusus Disabilitas dan Putra/Putri Papua hanya dapat diisi pelamar pada jenis kebutuhan khusus yang sama.
6. Peta Kisi-kisi Resmi SKD 2026 (Bagian F KepmenPANRB 674/2026):
   - TWK: Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan (menggantikan Pilar Negara: Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika), Bahasa Indonesia (menggantikan Bahasa Negara: kebahasaan & berbahasa untuk memahami, menggunakan, mengevaluasi, dan merefleksi informasi).
   - TIU (Tes Intelegensia Umum):
     * Verbal: Silogisme (deduktif tanpa asumsi di luar batas informasi), Penalaran Induktif (BARU 2026, menggantikan Analogi), Analitis (mengurai informasi kompleks, hubungan antar variabel, kombinasi keputusan valid berdasarkan syarat dan batasan).
     * Numerik: Berhitung (hitung sederhana), Deret Angka (pola hubungan angka), Perbandingan Kuantitatif (menarik kesimpulan berdasarkan DUA ATAU TIGA data kuantitatif; di CPNSbisa! juga dilatih variasi HOTS Kecukupan Data), Soal Cerita (analisis kuantitatif dari informasi yang diberikan; termasuk variasi HOTS Tabel Pernyataan & optimasi kendala).
     * Figural: Serial, Analogi, Penalaran Matriks (BARU 2026, menggantikan Ketidaksamaan; memahami pola melalui berbagai perspektif).
   - TKP: Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Adaptasi terhadap Perkembangan TIK (pemanfaatan TIK secara bijak dengan mematuhi prinsip etis yang relevan), Profesionalisme, Anti Radikalisme (menolak kekerasan/pemaksaan kehendak atas keyakinan pribadi agama/politik/aliran serta menerima perbedaan ideologi yang tidak bertentangan dengan ideologi bangsa).`

type aiTutorUserError struct {
	msg string
}

func (e *aiTutorUserError) Error() string { return e.msg }

type tutorOption struct {
	Label       string
	Content     string
	ScoreWeight int
}

type tutorQuestionContext struct {
	SubtestCode       string
	TopicName         string
	Content           string
	Explanation       string
	Options           []tutorOption
	UserSelectedLabel string
}

type tutorChatMessage struct {
	Role string
	Text string
}

type backupConfig struct {
	URL    string
	APIKey string
	Models []string
}

type Handler struct {
	db         *sql.DB
	auth       *auth.Service
	sec        httpx.SecurityHeaders
	inFlightMu sync.Mutex
	inFlight   map[string]bool
	cooldownMu sync.Mutex
	cooldowns  map[string]int64
}

func NewHandler(database *sql.DB, authSvc *auth.Service, sec httpx.SecurityHeaders) *Handler {
	return &Handler{
		db:        database,
		auth:      authSvc,
		sec:       sec,
		inFlight:  make(map[string]bool),
		cooldowns: make(map[string]int64),
	}
}

func (h *Handler) Register(mux *http.ServeMux) {
	mux.HandleFunc("/api/ai/tutor", h.handleTutor)
}

func getGeminiAPIKeys() []string {
	var raw []string
	if v := os.Getenv("GEMINI_API_KEY"); v != "" {
		raw = append(raw, v)
	}
	for i := 2; i <= 5; i++ {
		if v := os.Getenv(fmt.Sprintf("GEMINI_API_KEY_%d", i)); v != "" {
			raw = append(raw, v)
		}
	}
	if v := os.Getenv("GEMINI_API_KEYS"); v != "" {
		raw = append(raw, strings.Split(v, ",")...)
	}
	seen := make(map[string]bool)
	keys := make([]string, 0, len(raw))
	for _, k := range raw {
		k = strings.TrimSpace(k)
		if k != "" && !seen[k] {
			seen[k] = true
			keys = append(keys, k)
		}
	}
	return keys
}

func getBackupEndpointConfig() *backupConfig {
	rawBase := strings.TrimSpace(os.Getenv("AI_BACKUP_BASE_URL"))
	apiKey := strings.TrimSpace(os.Getenv("AI_BACKUP_API_KEY"))
	rawModels := strings.TrimSpace(os.Getenv("AI_BACKUP_MODEL"))
	if rawBase == "" || apiKey == "" || rawModels == "" {
		return nil
	}
	var models []string
	for _, m := range strings.Split(rawModels, ",") {
		if t := strings.TrimSpace(m); t != "" {
			models = append(models, t)
		}
	}
	if len(models) == 0 {
		return nil
	}
	trimmed := strings.TrimRight(rawBase, "/")
	u, err := url.Parse(trimmed)
	if err != nil || u.Host == "" {
		return nil
	}
	if !strings.EqualFold(u.Scheme, "https") {
		host := strings.ToLower(u.Hostname())
		if os.Getenv("NODE_ENV") == "production" || (host != "127.0.0.1" && host != "localhost") {
			return nil
		}
	}
	endpoint := trimmed
	if !strings.HasSuffix(trimmed, "/chat/completions") {
		endpoint = trimmed + "/chat/completions"
	}
	return &backupConfig{URL: endpoint, APIKey: apiKey, Models: models}
}

func isGeminiConfigured() bool {
	return len(getGeminiAPIKeys()) > 0 || getBackupEndpointConfig() != nil
}

func dailyLimitForRole(role string) int {
	if role == "ADMIN" {
		return AdminDailyAILimit
	}
	return MemberDailyAILimit
}

func buildQuestionContextText(q *tutorQuestionContext, includeKey bool) string {
	var optLines []string
	for _, o := range q.Options {
		tag := ""
		if includeKey && o.ScoreWeight == 5 {
			tag = " [KUNCI +5]"
		} else if includeKey && q.SubtestCode == "TKP" {
			tag = fmt.Sprintf(" [Poin %d]", o.ScoreWeight)
		}
		optLines = append(optLines, fmt.Sprintf("%s. %s%s", o.Label, o.Content, tag))
	}
	parts := []string{
		fmt.Sprintf("Subtes: %s | Topik: %s", q.SubtestCode, q.TopicName),
		"Soal:\n" + q.Content,
		"Pilihan Jawaban:\n" + strings.Join(optLines, "\n"),
	}
	if q.UserSelectedLabel != "" {
		parts = append(parts, "Jawaban pilihan peserta: Opsi "+q.UserSelectedLabel)
	}
	if includeKey && q.Explanation != "" {
		parts = append(parts, "Pembahasan dasar: "+q.Explanation)
	}
	return strings.Join(parts, "\n\n")
}

func sliceCap(s string, maxLen int) string {
	r := []rune(s)
	if len(r) > maxLen {
		return string(r[:maxLen])
	}
	return s
}

func (h *Handler) generateReply(mode, prompt string, hintLevel int, qCtx *tutorQuestionContext, history []tutorChatMessage) (string, error) {
	apiKeys := getGeminiAPIKeys()
	backup := getBackupEndpointConfig()
	if len(apiKeys) == 0 && backup == nil {
		return "", &aiTutorUserError{msg: "Layanan AI Tutor sedang dalam tahap konfigurasi di server. Coba lagi sebentar."}
	}

	var modeInstruction string
	switch {
	case mode == "hint" && qCtx != nil:
		switch hintLevel {
		case 1:
			modeInstruction = "MODE HINT LEVEL 1 (KONSEP/RUMUS): Berikan 1 petunjuk konsep, rumus, atau kata kunci agar peserta bisa menemukan jawabannya sendiri. DILARANG KERAS menyebut huruf opsi jawaban (A/B/C/D/E) maupun hasil akhir soal!"
		case 2:
			modeInstruction = "MODE HINT LEVEL 2 (LANGKAH AWAL): Berikan langkah pertama pengerjaan dan tunjukkan cara menyingkirkan 2 opsi pengecoh yang kurang tepat, tetapi JANGAN langsung menyebut huruf jawaban akhir agar peserta tetap melatih logikanya."
		default:
			modeInstruction = "MODE HINT LEVEL 3 (PENJELASAN PENUH): Peserta masih bingung setelah mencoba. Jelaskan langkah demi langkah dengan sederhana, sebutkan jawaban paling tepat, dan berikan 1 tips cepat agar bisa menjawab < 54 detik saat CAT."
		}
	case mode == "explain" && qCtx != nil:
		modeInstruction = "MODE PEMBAHASAN SOAL: Peserta sudah selesai mengerjakan soal ini. Jawab pertanyaan peserta berdasarkan konteks soal dan kunci resmi di atas. Jika jawaban peserta salah, jelaskan letak jebakannya dengan suportif lalu beri trik cepat CAT (< 54 detik)."
	default:
		modeInstruction = "MODE CHAT TUTOR CPNS: Bantu peserta memahami konsep, rumus cepat, latihan mini, atau strategi belajar CPNS 2026."
	}

	systemText := baseSystemInstruction + "\n\n" + modeInstruction

	type gemPart struct {
		Text string `json:"text"`
	}
	type gemContent struct {
		Role  string    `json:"role"`
		Parts []gemPart `json:"parts"`
	}
	contents := make([]gemContent, 0, 10)
	if qCtx != nil {
		includeKey := mode == "explain" || hintLevel == 3
		ctxText := buildQuestionContextText(qCtx, includeKey)
		contents = append(contents,
			gemContent{Role: "user", Parts: []gemPart{{Text: "Berikut konteks soal yang sedang saya pelajari:\n\n" + ctxText}}},
			gemContent{Role: "model", Parts: []gemPart{{Text: "Baik, saya sudah membaca soal dan opsi jawabannya. Apa yang ingin kamu tanyakan?"}}},
		)
	}
	for _, turn := range history {
		t := strings.TrimSpace(turn.Text)
		if t == "" {
			continue
		}
		role := "user"
		if turn.Role == "model" {
			role = "model"
		}
		contents = append(contents, gemContent{Role: role, Parts: []gemPart{{Text: sliceCap(t, 1000)}}})
	}
	contents = append(contents, gemContent{Role: "user", Parts: []gemPart{{Text: sliceCap(strings.TrimSpace(prompt), 500)}}})

	payloadBytes, _ := json.Marshal(map[string]any{
		"systemInstruction": map[string]any{"parts": []gemPart{{Text: systemText}}},
		"contents":          contents,
		"generationConfig": map[string]any{
			"temperature":     0.4,
			"maxOutputTokens": 1024,
		},
	})

	now := time.Now().UnixMilli()
	deadlineMs := now + maxTotalFailoverMs

	h.cooldownMu.Lock()
	if len(h.cooldowns) > 64 {
		for k, until := range h.cooldowns {
			if until <= now {
				delete(h.cooldowns, k)
			}
		}
	}
	h.cooldownMu.Unlock()

	type gemSlot struct {
		apiKey string
		model  string
		slotID string
	}
	var slots []gemSlot
	for _, m := range geminiModels {
		for idx, k := range apiKeys {
			slots = append(slots, gemSlot{apiKey: k, model: m, slotID: fmt.Sprintf("k%d:%s", idx, m)})
		}
	}

	var readySlots []gemSlot
	h.cooldownMu.Lock()
	for _, s := range slots {
		if h.cooldowns[s.slotID] <= now {
			readySlots = append(readySlots, s)
		}
	}
	h.cooldownMu.Unlock()
	if len(readySlots) == 0 {
		readySlots = slots
	}

	sawRateLimit := false
	for _, slot := range readySlots {
		rem := deadlineMs - time.Now().UnixMilli()
		if rem < 2500 {
			break
		}
		tMs := minInt64(geminiSlotTimeoutMs, rem)
		ctx, cancel := context.WithTimeout(context.Background(), time.Duration(tMs)*time.Millisecond)
		endpoint := fmt.Sprintf("https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent", slot.model)
		req, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, bytes.NewReader(payloadBytes))
		if err != nil {
			cancel()
			continue
		}
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("x-goog-api-key", slot.apiKey)
		resp, err := aiHTTPClient.Do(req)
		if err != nil {
			cancel()
			h.setCooldown(slot.slotID, 30_000)
			continue
		}
		bodyBytes, readErr := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
		resp.Body.Close()
		cancel()
		if readErr != nil {
			h.setCooldown(slot.slotID, 30_000)
			continue
		}
		if resp.StatusCode < 200 || resp.StatusCode >= 300 {
			switch {
			case resp.StatusCode == 429:
				sawRateLimit = true
				h.setCooldown(slot.slotID, 90_000)
			case resp.StatusCode == 401 || resp.StatusCode == 403 || resp.StatusCode == 404:
				h.setCooldown(slot.slotID, 5*60_000)
			case resp.StatusCode >= 500:
				h.setCooldown(slot.slotID, 30_000)
			}
			continue
		}
		var data struct {
			Candidates []struct {
				Content struct {
					Parts []struct {
						Text string `json:"text"`
					} `json:"parts"`
				} `json:"content"`
			} `json:"candidates"`
		}
		if json.Unmarshal(bodyBytes, &data) == nil && len(data.Candidates) > 0 {
			var sb strings.Builder
			for _, p := range data.Candidates[0].Content.Parts {
				sb.WriteString(p.Text)
			}
			reply := strings.TrimSpace(sb.String())
			if reply != "" {
				h.clearCooldown(slot.slotID)
				return reply, nil
			}
		}
	}

	if backup != nil {
		type oaiMsg struct {
			Role    string `json:"role"`
			Content string `json:"content"`
		}
		msgs := make([]oaiMsg, 0, len(contents)+1)
		msgs = append(msgs, oaiMsg{Role: "system", Content: systemText})
		for _, c := range contents {
			role := "user"
			if c.Role == "model" {
				role = "assistant"
			}
			var ps []string
			for _, p := range c.Parts {
				ps = append(ps, p.Text)
			}
			msgs = append(msgs, oaiMsg{Role: role, Content: strings.Join(ps, "\n")})
		}

		var readyBackup []string
		now2 := time.Now().UnixMilli()
		h.cooldownMu.Lock()
		for _, m := range backup.Models {
			if h.cooldowns["backup:"+m] <= now2 {
				readyBackup = append(readyBackup, m)
			}
		}
		h.cooldownMu.Unlock()
		if len(readyBackup) == 0 {
			readyBackup = backup.Models
		}

		for _, bm := range readyBackup {
			rem := deadlineMs - time.Now().UnixMilli()
			if rem < 2500 {
				break
			}
			tMs := minInt64(backupSlotTimeoutMs, rem)
			slotID := "backup:" + bm
			bodyObj := map[string]any{
				"model":       bm,
				"messages":    msgs,
				"temperature": 0.4,
				"max_tokens":  1536,
			}
			if strings.Contains(strings.ToLower(bm), "qwen") {
				bodyObj["chat_template_kwargs"] = map[string]any{"enable_thinking": false}
			}
			bBytes, _ := json.Marshal(bodyObj)
			ctx, cancel := context.WithTimeout(context.Background(), time.Duration(tMs)*time.Millisecond)
			req, err := http.NewRequestWithContext(ctx, http.MethodPost, backup.URL, bytes.NewReader(bBytes))
			if err != nil {
				cancel()
				continue
			}
			req.Header.Set("Content-Type", "application/json")
			req.Header.Set("Authorization", "Bearer "+backup.APIKey)
			resp, err := aiHTTPClient.Do(req)
			if err != nil {
				cancel()
				h.setCooldown(slotID, 30_000)
				continue
			}
			respBytes, readErr := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
			resp.Body.Close()
			cancel()
			if readErr != nil {
				h.setCooldown(slotID, 30_000)
				continue
			}
			if resp.StatusCode >= 200 && resp.StatusCode < 300 {
				var parsed struct {
					Choices []struct {
						Message struct {
							Content any `json:"content"`
						} `json:"message"`
					} `json:"choices"`
				}
				if json.Unmarshal(respBytes, &parsed) == nil && len(parsed.Choices) > 0 {
					reply := extractOAIContent(parsed.Choices[0].Message.Content)
					if reply != "" {
						h.clearCooldown(slotID)
						return reply, nil
					}
				}
			} else {
				if resp.StatusCode == 429 {
					sawRateLimit = true
					h.setCooldown(slotID, 90_000)
				} else if resp.StatusCode == 401 || resp.StatusCode == 403 || resp.StatusCode == 404 {
					h.setCooldown(slotID, 5*60_000)
				} else {
					h.setCooldown(slotID, 30_000)
				}
			}
		}
	}

	if sawRateLimit {
		return "", &aiTutorUserError{msg: "Server AI sedang padat. Coba ulangi beberapa detik lagi."}
	}
	return "", &aiTutorUserError{msg: "Gagal menghubungi layanan AI Tutor. Coba lagi sebentar."}
}

func extractOAIContent(v any) string {
	switch x := v.(type) {
	case string:
		return strings.TrimSpace(x)
	case []any:
		var sb strings.Builder
		for _, item := range x {
			if m, ok := item.(map[string]any); ok {
				if t, ok := m["text"].(string); ok {
					sb.WriteString(t)
				}
			}
		}
		return strings.TrimSpace(sb.String())
	default:
		return ""
	}
}

func (h *Handler) setCooldown(slotID string, durationMs int64) {
	h.cooldownMu.Lock()
	h.cooldowns[slotID] = time.Now().UnixMilli() + durationMs
	h.cooldownMu.Unlock()
}

func (h *Handler) clearCooldown(slotID string) {
	h.cooldownMu.Lock()
	delete(h.cooldowns, slotID)
	h.cooldownMu.Unlock()
}

func minInt64(a, b int64) int64 {
	if a < b {
		return a
	}
	return b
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

func (h *Handler) handleTutor(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login dulu untuk memakai AI Tutor.")
			return
		}
		rate := ratelimit.Check("ai-tutor:get:"+user.ID, 60, 60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak permintaan status kuota AI Tutor.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}
		dateKey := db.WIBDateKey(time.Now())
		dailyLimit := dailyLimitForRole(user.Role)
		var usedToday int
		_ = h.db.QueryRow(`SELECT COUNT(*) FROM AiTutorUsage WHERE userId = ? AND dateKey = ?`, user.ID, dateKey).Scan(&usedToday)
		rem := dailyLimit - usedToday
		if rem < 0 {
			rem = 0
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"configured":     isGeminiConfigured(),
			"dailyLimit":     dailyLimit,
			"usedToday":      usedToday,
			"remainingToday": rem,
			"resetLabel":     "00.00 WIB",
		}, nil)

	case http.MethodPost:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login dulu untuk menggunakan fitur AI Tutor CPNS.")
			return
		}
		if !isGeminiConfigured() {
			httpx.WriteError(w, h.sec, http.StatusServiceUnavailable,
				"Fitur AI Tutor sedang dalam tahap aktivasi API Key oleh Admin. Silakan coba lagi sebentar lagi.")
			return
		}
		rl := ratelimit.Check("ai-tutor:"+user.ID, 6, 60*1000)
		if !rl.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				fmt.Sprintf("Terlalu cepat mengirim pertanyaan. Tunggu %d detik lalu coba lagi.", rl.RetryAfterSec))
			return
		}

		h.inFlightMu.Lock()
		if h.inFlight[user.ID] {
			h.inFlightMu.Unlock()
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Permintaan AI sebelumnya masih diproses. Tunggu sebentar ya.")
			return
		}
		h.inFlight[user.ID] = true
		h.inFlightMu.Unlock()
		defer func() {
			h.inFlightMu.Lock()
			delete(h.inFlight, user.ID)
			h.inFlightMu.Unlock()
		}()

		dateKey := db.WIBDateKey(time.Now())
		dailyLimit := dailyLimitForRole(user.Role)
		var usedBefore int
		_ = h.db.QueryRow(`SELECT COUNT(*) FROM AiTutorUsage WHERE userId = ? AND dateKey = ?`, user.ID, dateKey).Scan(&usedBefore)
		if usedBefore >= dailyLimit {
			httpx.WriteJSON(w, h.sec, http.StatusTooManyRequests, map[string]any{
				"error":          fmt.Sprintf("Kuota AI Tutor harianmu (%d/%d) sudah habis. Kuota akan reset otomatis pukul 00.00 WIB besok.", dailyLimit, dailyLimit),
				"usedToday":      usedBefore,
				"remainingToday": 0,
				"dailyLimit":     dailyLimit,
			}, nil)
			return
		}

		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest,
				"Format permintaan AI Tutor tidak valid atau melebihi batas ukuran.")
			return
		}

		rawMode := strings.TrimSpace(strField(body, "mode"))
		mode := "chat"
		if rawMode == "hint" || rawMode == "explain" {
			mode = rawMode
		}
		questionID := strings.TrimSpace(strField(body, "questionId"))
		selectedOptionID := strings.TrimSpace(strField(body, "selectedOptionId"))
		hintLevel := 1
		if f, ok := body["hintLevel"].(float64); ok {
			if int(f) == 2 {
				hintLevel = 2
			} else if int(f) == 3 {
				hintLevel = 3
			}
		}

		prompt := strings.TrimSpace(strField(body, "prompt"))
		if mode == "hint" && prompt == "" {
			switch hintLevel {
			case 1:
				prompt = "Beri saya Hint 1 (konsep atau rumus kunci saja tanpa membocorkan jawaban)."
			case 2:
				prompt = "Beri saya Hint 2 (langkah awal dan cara menyingkirkan opsi pengecoh tanpa langsung menyebut kunci akhir)."
			default:
				prompt = "Saya masih bingung, jelaskan langkah lengkap soal ini dan tips cepatnya."
			}
		}
		if mode == "explain" && prompt == "" {
			prompt = "Jelaskan pembahasan soal ini dengan bahasa sederhana dan berikan trik cepatnya."
		}
		if prompt == "" {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Pertanyaan tidak boleh kosong.")
			return
		}
		if len([]rune(prompt)) > 500 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Pertanyaan maksimal 500 karakter.")
			return
		}

		// Block ALL AI Tutor modes (chat, hint, explain) while user has any active timed
		// CAT ExamAttempt (including 15s answer grace window), DuelRoom, or StudyRoom.
		if user.Role != "ADMIN" {
			nowMs := db.NowMillis()
			examGraceCutoff := nowMs - examapi.ExamAnswerGraceMs
			var activeID string
			if h.db.QueryRow(`SELECT id FROM ExamAttempt WHERE userId = ? AND status = 'IN_PROGRESS' AND expiresAt > ? LIMIT 1`, user.ID, examGraceCutoff).Scan(&activeID) == nil {
				httpx.WriteError(w, h.sec, http.StatusForbidden, "AI Tutor dinonaktifkan sementara selama sesi Tryout CAT berlangsung. Selesaikan ujian dulu ya.")
				return
			}
			if h.db.QueryRow(`SELECT id FROM DuelRoom WHERE status IN ('COUNTDOWN', 'IN_PROGRESS') AND (hostId = ? OR opponentId = ?) AND (expiresAt IS NULL OR expiresAt > ?) LIMIT 1`, user.ID, user.ID, nowMs).Scan(&activeID) == nil {
				httpx.WriteError(w, h.sec, http.StatusForbidden, "AI Tutor dinonaktifkan sementara selama Duel 1v1 berlangsung. Selesaikan duel dulu ya.")
				return
			}
			if rows, err := h.db.Query(`
				SELECT r.startedAt, r.expiresAt, r.durationSec FROM StudyRoom r
				JOIN StudyRoomParticipant p ON p.roomId = r.id
				WHERE r.status = 'IN_PROGRESS' AND p.userId = ? AND p.finishedAt IS NULL
			`, user.ID); err == nil {
				activeStudy := false
				for rows.Next() {
					var startedAt, expiresAt db.PrismaTime
					var durSec int
					if rows.Scan(&startedAt, &expiresAt, &durSec) == nil {
						if expiresAt.Valid && expiresAt.Time.UnixMilli() <= nowMs {
							continue
						}
						if startedAt.Valid && startedAt.Time.UnixMilli()+int64(durSec)*1000 <= nowMs {
							continue
						}
						activeStudy = true
						break
					}
				}
				rows.Close()
				if activeStudy {
					httpx.WriteError(w, h.sec, http.StatusForbidden, "AI Tutor dinonaktifkan sementara selama Ruang Mabar berlangsung. Kumpulkan jawaban dulu ya.")
					return
				}
			}
		}

		var qCtx *tutorQuestionContext
		isLockedDailyHint := false
		if mode == "hint" || mode == "explain" {
			if questionID == "" {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID soal wajib disertakan untuk bantuan soal.")
				return
			}
			var (
				pkgID       string
				isPublished int
				subCode     string
				topicName   string
				qContent    string
				qExpl       string
			)
			err := h.db.QueryRow(`
				SELECT q.packageId, p.isPublished, s.code, t.name, q.content, q.explanation
				FROM Question q
				JOIN ExamPackage p ON p.id = q.packageId
				JOIN Topic t ON t.id = q.topicId
				JOIN Subtest s ON s.id = t.subtestId
				WHERE q.id = ?
			`, questionID).Scan(&pkgID, &isPublished, &subCode, &topicName, &qContent, &qExpl)
			if err != nil || (isPublished == 0 && user.Role != "ADMIN") {
				httpx.WriteError(w, h.sec, http.StatusNotFound, "Soal tidak ditemukan.")
				return
			}

			if user.Role != "ADMIN" {
				lockReason := examapi.GetQuestionLockReason(h.db, user.ID, questionID, pkgID)
				switch lockReason {
				case "ACTIVE_DUEL":
					httpx.WriteError(w, h.sec, http.StatusForbidden,
						"AI Tutor dikunci untuk soal Duel 1v1 yang sedang berlangsung. Selesaikan duel dulu untuk melihat pembahasan.")
					return
				case "ACTIVE_STUDY_ROOM":
					httpx.WriteError(w, h.sec, http.StatusForbidden,
						"AI Tutor dikunci untuk soal Ruang Mabar Grup yang sedang berlangsung. Kumpulkan jawaban dulu untuk melihat pembahasan.")
					return
				case "ACTIVE_EXAM":
					httpx.WriteError(w, h.sec, http.StatusForbidden,
						"AI Tutor tidak dapat digunakan untuk soal dari sesi Tryout CAT yang sedang berlangsung. Selesaikan ujian dulu untuk melihat pembahasan.")
					return
				case "UNSUBMITTED_DAILY":
					if mode == "explain" || hintLevel == 3 {
						httpx.WriteError(w, h.sec, http.StatusForbidden,
							"Selesaikan dan kirim jawaban Kuis Harian hari ini dulu sebelum membuka pembahasan AI.")
						return
					}
					isLockedDailyHint = true
					if hintLevel == 1 {
						prompt = "Beri saya Hint 1 (konsep atau rumus kunci saja tanpa membocorkan jawaban)."
					} else {
						prompt = "Beri saya Hint 2 (langkah awal dan cara menyingkirkan opsi pengecoh tanpa langsung menyebut kunci akhir)."
					}
				case "UNSUBMITTED_EXAM":
					httpx.WriteError(w, h.sec, http.StatusForbidden,
						"Pembahasan AI untuk soal tryout baru terbuka setelah kamu mengumpulkan tryoutnya.")
					return
				}
			}

			opts := []tutorOption{}
			selectedLabel := ""
			if oRows, err := h.db.Query(`SELECT id, label, content, scoreWeight FROM Option WHERE questionId = ? ORDER BY label ASC`, questionID); err == nil {
				defer oRows.Close()
				for oRows.Next() {
					var oID, lbl, cnt string
					var w int
					if oRows.Scan(&oID, &lbl, &cnt, &w) == nil {
						opts = append(opts, tutorOption{Label: lbl, Content: cnt, ScoreWeight: w})
						if selectedOptionID != "" && oID == selectedOptionID {
							selectedLabel = lbl
						}
					}
				}
			}
			qCtx = &tutorQuestionContext{
				SubtestCode:       subCode,
				TopicName:         topicName,
				Content:           qContent,
				Explanation:       qExpl,
				Options:           opts,
				UserSelectedLabel: selectedLabel,
			}
		}

		var history []tutorChatMessage
		if !isLockedDailyHint {
			if rawHist, ok := body["history"].([]any); ok {
				if len(rawHist) > 6 {
					rawHist = rawHist[len(rawHist)-6:]
				}
				for _, item := range rawHist {
					if m, ok := item.(map[string]any); ok {
						if txt, ok := m["text"].(string); ok {
							role := "user"
							if rStr, _ := m["role"].(string); rStr == "model" {
								role = "model"
							}
							history = append(history, tutorChatMessage{Role: role, Text: sliceCap(txt, 1000)})
						}
					}
				}
			}
		}

		usageID := db.NewID()
		var qIDParam *string
		if questionID != "" {
			qIDParam = &questionID
		}
		_, err := h.db.Exec(`
			INSERT INTO AiTutorUsage (id, userId, dateKey, mode, questionId, createdAt)
			VALUES (?, ?, ?, ?, ?, ?)
		`, usageID, user.ID, dateKey, mode, qIDParam, db.NowMillis())
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError,
				"Terjadi kendala saat memproses permintaan AI Tutor. Coba lagi sebentar.")
			return
		}

		reply, err := h.generateReply(mode, prompt, hintLevel, qCtx, history)
		if err != nil {
			_, _ = h.db.Exec(`DELETE FROM AiTutorUsage WHERE id = ?`, usageID)
			var uErr *aiTutorUserError
			if errors.As(err, &uErr) {
				httpx.WriteError(w, h.sec, http.StatusServiceUnavailable, uErr.msg)
				return
			}
			httpx.WriteError(w, h.sec, http.StatusInternalServerError,
				"Terjadi kendala saat memproses permintaan AI Tutor. Coba lagi sebentar.")
			return
		}

		usedToday := usedBefore + 1
		rem := dailyLimit - usedToday
		if rem < 0 {
			rem = 0
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"reply":          reply,
			"usedToday":      usedToday,
			"remainingToday": rem,
			"dailyLimit":     dailyLimit,
		}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}
