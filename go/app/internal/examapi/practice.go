package examapi

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"errors"
	"math"
	"math/big"
	"net/http"
	"os"
	"sort"
	"strconv"
	"strings"
	"time"

	"next/internal/db"
	"next/internal/httpx"
	"next/internal/moderation"
	"next/internal/ratelimit"
)

const diagTokenTTLMs = 60 * 60 * 1000

var (
	diagPassingGrades = map[string]int{"TWK": 65, "TIU": 80, "TKP": 166}
	diagFullCounts    = map[string]int{"TWK": 30, "TIU": 35, "TKP": 45}
)

func (h *Handler) handleDaily(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}
	rate := ratelimit.Check("daily:submit:"+user.ID, 10, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak percobaan submit. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	todayISO := db.WIBDateKey(time.Now())
	var existingID string
	if err := h.db.QueryRow(`SELECT id FROM DailyQuizAttempt WHERE userId = ? AND quizDate = ?`, user.ID, todayISO).Scan(&existingID); err == nil {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Kamu sudah menyelesaikan Kuis Harian hari ini.")
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		if errors.Is(err, httpx.ErrBodyTooLarge) {
			httpx.WriteError(w, h.sec, http.StatusRequestEntityTooLarge, "Ukuran payload melebihi batas.")
			return
		}
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format jawaban Kuis Harian tidak valid.")
		return
	}

	submitted := map[string]string{}
	if rawAns, ok := body["answers"].(map[string]any); ok {
		for k, v := range rawAns {
			if s, ok := v.(string); ok {
				submitted[k] = s
			}
		}
	}

	questions, err := GetDailyQuizQuestions(h.db, todayISO)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan jawaban Kuis Harian.")
		return
	}
	if len(questions) == 0 {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Soal harian belum tersedia.")
		return
	}

	score := 0
	correctCount := 0
	cleanAnswers := make(map[string]*string, len(questions))
	for _, q := range questions {
		pickedID := submitted[q.ID]
		var chosen *ExamQuestionOption
		for i := range q.Options {
			if q.Options[i].ID == pickedID {
				chosen = &q.Options[i]
				break
			}
		}
		if chosen != nil {
			id := chosen.ID
			cleanAnswers[q.ID] = &id
			score += chosen.ScoreWeight
			if chosen.ScoreWeight == 5 {
				correctCount++
			}
		} else {
			cleanAnswers[q.ID] = nil
		}
	}
	maxScore := len(questions) * 5
	ansJSON, _ := json.Marshal(cleanAnswers)
	attemptID := db.NewID()

	_, err = h.db.Exec(`
		INSERT INTO DailyQuizAttempt (id, userId, quizDate, score, maxScore, correctCount, answersJson, completedAt)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?)
	`, attemptID, user.ID, todayISO, score, maxScore, correctCount, string(ansJSON), db.NowMillis())
	if err != nil {
		if strings.Contains(strings.ToLower(err.Error()), "unique") {
			httpx.WriteError(w, h.sec, http.StatusConflict, "Kamu sudah menyelesaikan Kuis Harian hari ini.")
			return
		}
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan jawaban Kuis Harian.")
		return
	}

	UpsertStudyActivity(h.db, user.ID, todayISO, len(questions), 3)

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"attemptId":    attemptID,
		"score":        score,
		"maxScore":     maxScore,
		"correctCount": correctCount,
	}, nil)
}

func cryptoRandInt(max int) int {
	if max <= 1 {
		return 0
	}
	n, err := rand.Int(rand.Reader, big.NewInt(int64(max)))
	if err != nil {
		return 0
	}
	return int(n.Int64())
}

func (h *Handler) handleDrillCustom(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPost:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
			return
		}
		rate := ratelimit.Check("drill:custom:user:"+user.ID, 25, 10*60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu sering membuat sesi latihan. Coba lagi sebentar lagi.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}

		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			if errors.Is(err, httpx.ErrBodyTooLarge) {
				httpx.WriteError(w, h.sec, http.StatusRequestEntityTooLarge, "Ukuran payload melebihi batas.")
				return
			}
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan latihan custom tidak valid.")
			return
		}

		subtestCode := ""
		if sc := strField(body, "subtestCode"); sc == "TWK" || sc == "TIU" || sc == "TKP" || sc == "SKB" {
			subtestCode = sc
		}
		var topicIDs []string
		if arr, ok := body["topicIds"].([]any); ok {
			for _, item := range arr {
				if s, ok := item.(string); ok && len(s) <= 64 {
					topicIDs = append(topicIDs, s)
					if len(topicIDs) >= 30 {
						break
					}
				}
			}
		}
		count := 10
		if f, ok := body["count"].(float64); ok && !math.IsNaN(f) && !math.IsInf(f, 0) && f != 0 {
			count = int(math.Floor(f + 0.5))
		}
		if count < 5 {
			count = 5
		}
		if count > 30 {
			count = 30
		}

		var lockedPkgs, lockedQs map[string]bool
		if user.Role != "ADMIN" {
			lockedPkgs, lockedQs = GetLockedQuestionFilters(h.db, user.ID)
		}

		var where []string
		var args []any
		where = append(where, "p.isPublished = 1", "p.type != 'SKD'")

		if len(topicIDs) > 0 {
			ph := make([]string, len(topicIDs))
			for i, tid := range topicIDs {
				ph[i] = "?"
				args = append(args, tid)
			}
			where = append(where, "q.topicId IN ("+strings.Join(ph, ",")+")")
		} else if subtestCode != "" {
			where = append(where, "s.code = ?")
			args = append(args, subtestCode)
		}

		query := `
			SELECT q.id, q.packageId, q.topicId, q.orderNumber, q.content, q.explanation, q.sourceNote,
			       t.name, s.code, s.name
			FROM Question q
			JOIN ExamPackage p ON p.id = q.packageId
			JOIN Topic t ON t.id = q.topicId
			JOIN Subtest s ON s.id = t.subtestId
			WHERE ` + strings.Join(where, " AND ") + `
			LIMIT 400
		`
		rows, err := h.db.Query(query, args...)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal membuat sesi latihan custom.")
			return
		}
		defer rows.Close()

		candidates := make([]ExamQuestionFull, 0, 250)
		for rows.Next() {
			var q ExamQuestionFull
			if rows.Scan(&q.ID, &q.PackageID, &q.TopicID, &q.OrderNumber, &q.Content, &q.Explanation, &q.SourceNote, &q.TopicName, &q.SubtestCode, &q.SubtestName) != nil {
				continue
			}
			if lockedPkgs[q.PackageID] || lockedQs[q.ID] {
				continue
			}
			candidates = append(candidates, q)
			if len(candidates) >= 250 {
				break
			}
		}
		if len(candidates) == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Belum ada soal yang cocok dengan filter topik tersebut.")
			return
		}

		for i := len(candidates) - 1; i > 0; i-- {
			j := cryptoRandInt(i + 1)
			candidates[i], candidates[j] = candidates[j], candidates[i]
		}
		if len(candidates) > count {
			candidates = candidates[:count]
		}
		_ = attachOptions(h.db, candidates)

		type outOpt struct {
			ID          string `json:"id"`
			Label       string `json:"label"`
			Content     string `json:"content"`
			ScoreWeight int    `json:"scoreWeight"`
		}
		type outQ struct {
			ID          string   `json:"id"`
			SubtestCode string   `json:"subtestCode"`
			TopicName   string   `json:"topicName"`
			SourceNote  string   `json:"sourceNote"`
			Content     string   `json:"content"`
			Explanation string   `json:"explanation"`
			Options     []outOpt `json:"options"`
		}
		out := make([]outQ, len(candidates))
		for i, q := range candidates {
			opts := make([]outOpt, len(q.Options))
			for j, o := range q.Options {
				opts[j] = outOpt{ID: o.ID, Label: o.Label, Content: o.Content, ScoreWeight: o.ScoreWeight}
			}
			out[i] = outQ{
				ID:          q.ID,
				SubtestCode: q.SubtestCode,
				TopicName:   q.TopicName,
				SourceNote:  q.SourceNote,
				Content:     q.Content,
				Explanation: q.Explanation,
				Options:     opts,
			}
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"questions": out}, nil)

	case http.MethodPatch:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
			return
		}
		rate := ratelimit.Check("drill:custom:patch:"+user.ID, 20, 10*60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak permintaan penyimpanan aktivitas.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}
		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": false}, nil)
			return
		}
		answered := 5
		if f, ok := body["answeredCount"].(float64); ok && !math.IsNaN(f) && f != 0 {
			answered = int(math.Floor(f + 0.5))
		}
		if answered < 1 {
			answered = 1
		}
		if answered > 30 {
			answered = 30
		}
		minutes := 2
		if f, ok := body["minutesStudied"].(float64); ok && !math.IsNaN(f) && f != 0 {
			minutes = int(math.Floor(f + 0.5))
		}
		if minutes < 1 {
			minutes = 1
		}
		if minutes > 60 {
			minutes = 60
		}
		UpsertStudyActivity(h.db, user.ID, db.WIBDateKey(time.Now()), answered, minutes)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) diagSigningSecret() ([]byte, error) {
	secret := h.cfg.JWTSecret
	if len(secret) >= 32 {
		return []byte("diagnostik-v1:" + secret), nil
	}
	allowDev := (h.cfg.NodeEnv == "development" || h.cfg.NodeEnv == "test") ||
		strings.TrimSpace(os.Getenv("ALLOW_DEV_FALLBACK_SECRET")) == "1"
	if !allowDev {
		return nil, errors.New("JWT_SECRET must be at least 32 characters")
	}
	if secret == "" {
		secret = "cpnsbisa-local-dev-secret-change-in-production-2026"
	}
	return []byte("diagnostik-v1:" + secret), nil
}

func (h *Handler) signDiagToken(questionIDs []string) (string, error) {
	key, err := h.diagSigningSecret()
	if err != nil {
		return "", err
	}
	payload, _ := json.Marshal(map[string]any{
		"ids": questionIDs,
		"exp": time.Now().UnixMilli() + diagTokenTTLMs,
	})
	encoded := base64.RawURLEncoding.EncodeToString(payload)
	mac := hmac.New(sha256.New, key)
	_, _ = mac.Write([]byte(encoded))
	sig := base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
	return encoded + "." + sig, nil
}

func (h *Handler) verifyDiagToken(token string) []string {
	key, err := h.diagSigningSecret()
	if err != nil {
		return nil
	}
	if len(token) < 16 || len(token) > 4096 {
		return nil
	}
	dotIdx := strings.IndexByte(token, '.')
	if dotIdx <= 0 || dotIdx == len(token)-1 {
		return nil
	}
	encoded := token[:dotIdx]
	sig := token[dotIdx+1:]

	mac := hmac.New(sha256.New, key)
	_, _ = mac.Write([]byte(encoded))
	expectedSig := base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
	if len(sig) != len(expectedSig) || subtle.ConstantTimeCompare([]byte(sig), []byte(expectedSig)) != 1 {
		return nil
	}

	raw, err := base64.RawURLEncoding.DecodeString(encoded)
	if err != nil {
		return nil
	}
	var parsed struct {
		IDs []string `json:"ids"`
		Exp int64    `json:"exp"`
	}
	if err := json.Unmarshal(raw, &parsed); err != nil {
		return nil
	}
	if parsed.Exp < time.Now().UnixMilli() || len(parsed.IDs) == 0 || len(parsed.IDs) > 20 {
		return nil
	}
	for _, id := range parsed.IDs {
		if id == "" || len(id) > 64 {
			return nil
		}
	}
	return parsed.IDs
}

func sampleBalanced(rows []ExamQuestionFull, count int) []ExamQuestionFull {
	shuffled := make([]ExamQuestionFull, len(rows))
	copy(shuffled, rows)
	for i := len(shuffled) - 1; i > 0; i-- {
		j := cryptoRandInt(i + 1)
		shuffled[i], shuffled[j] = shuffled[j], shuffled[i]
	}
	picked := make([]ExamQuestionFull, 0, count)
	usedTopics := make(map[string]bool)
	pickedIDs := make(map[string]bool)
	for _, r := range shuffled {
		if len(picked) >= count {
			break
		}
		if !usedTopics[r.TopicID] {
			picked = append(picked, r)
			usedTopics[r.TopicID] = true
			pickedIDs[r.ID] = true
		}
	}
	for _, r := range shuffled {
		if len(picked) >= count {
			break
		}
		if !pickedIDs[r.ID] {
			picked = append(picked, r)
			pickedIDs[r.ID] = true
		}
	}
	return picked
}

func (h *Handler) handleDiagnostik(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		ip := ratelimit.GetRateLimitIP(r)
		rate := ratelimit.Check("diagnostik:get:"+ip, 20, 5*60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak permintaan soal diagnostik. Tunggu sebentar ya.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}

		user := h.auth.GetSessionUser(r)
		var lockedPkgs, lockedQs map[string]bool
		if user != nil && user.Role != "ADMIN" {
			lockedPkgs, lockedQs = GetLockedQuestionFilters(h.db, user.ID)
		} else if user == nil {
			lockedQs = make(map[string]bool)
			if dailyQs, err := GetDailyQuizQuestions(h.db, db.WIBDateKey(time.Now())); err == nil {
				for _, q := range dailyQs {
					lockedQs[q.ID] = true
				}
			}
		}

		selected := make([]ExamQuestionFull, 0, 15)
		for _, code := range []string{"TWK", "TIU", "TKP"} {
			rows, err := h.db.Query(`
				SELECT q.id, q.packageId, q.topicId, q.content, t.name, s.code, s.name
				FROM Question q
				JOIN ExamPackage p ON p.id = q.packageId
				JOIN Topic t ON t.id = q.topicId
				JOIN Subtest s ON s.id = t.subtestId
				WHERE p.isPublished = 1 AND p.type != 'SKD' AND s.code = ?
				LIMIT 120
			`, code)
			if err != nil {
				continue
			}
			pool := make([]ExamQuestionFull, 0, 90)
			for rows.Next() {
				var q ExamQuestionFull
				if rows.Scan(&q.ID, &q.PackageID, &q.TopicID, &q.Content, &q.TopicName, &q.SubtestCode, &q.SubtestName) != nil {
					continue
				}
				if lockedPkgs[q.PackageID] || lockedQs[q.ID] {
					continue
				}
				pool = append(pool, q)
				if len(pool) >= 90 {
					break
				}
			}
			rows.Close()
			selected = append(selected, sampleBalanced(pool, 5)...)
		}

		if len(selected) == 0 {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Bank soal diagnostik belum tersedia saat ini.")
			return
		}
		_ = attachOptions(h.db, selected)

		ids := make([]string, len(selected))
		for i, q := range selected {
			ids[i] = q.ID
		}
		diagToken, err := h.signDiagToken(ids)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Konfigurasi keamanan server belum lengkap.")
			return
		}

		type diagOpt struct {
			ID      string `json:"id"`
			Label   string `json:"label"`
			Content string `json:"content"`
		}
		type diagQ struct {
			Number      int       `json:"number"`
			ID          string    `json:"id"`
			SubtestCode string    `json:"subtestCode"`
			SubtestName string    `json:"subtestName"`
			TopicName   string    `json:"topicName"`
			Content     string    `json:"content"`
			Options     []diagOpt `json:"options"`
		}
		outQs := make([]diagQ, len(selected))
		for i, q := range selected {
			opts := make([]diagOpt, len(q.Options))
			for j, o := range q.Options {
				opts[j] = diagOpt{ID: o.ID, Label: o.Label, Content: o.Content}
			}
			outQs[i] = diagQ{
				Number:      i + 1,
				ID:          q.ID,
				SubtestCode: q.SubtestCode,
				SubtestName: q.SubtestName,
				TopicName:   q.TopicName,
				Content:     q.Content,
				Options:     opts,
			}
		}

		// Preserve exact JS key order: durationSec, diagToken, questions
		type diagResponse struct {
			DurationSec int     `json:"durationSec"`
			DiagToken   string  `json:"diagToken"`
			Questions   []diagQ `json:"questions"`
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, diagResponse{
			DurationSec: 600,
			DiagToken:   diagToken,
			Questions:   outQs,
		}, nil)

	case http.MethodPost:
		ip := ratelimit.GetRateLimitIP(r)
		rate := ratelimit.Check("diagnostik:post:"+ip, 20, 5*60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak pengiriman diagnostik. Coba lagi sebentar.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}

		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan tidak valid.")
			return
		}

		verifiedIDs := h.verifyDiagToken(strField(body, "diagToken"))
		if len(verifiedIDs) == 0 {
			httpx.WriteError(w, h.sec, http.StatusForbidden,
				"Sesi diagnostik tidak valid atau sudah kedaluwarsa. Mulai paket diagnostik baru.")
			return
		}

		answersMap := map[string]string{}
		if rawAns, ok := body["answers"].(map[string]any); ok {
			for _, qID := range verifiedIDs {
				if s, ok := rawAns[qID].(string); ok && len(s) > 0 && len(s) <= 64 {
					answersMap[qID] = s
				}
			}
		}

		user := h.auth.GetSessionUser(r)
		var lockedPkgs, lockedQs map[string]bool
		if user != nil && user.Role != "ADMIN" {
			lockedPkgs, lockedQs = GetLockedQuestionFilters(h.db, user.ID)
		} else if user == nil {
			lockedQs = make(map[string]bool)
			if dailyQs, err := GetDailyQuizQuestions(h.db, db.WIBDateKey(time.Now())); err == nil {
				for _, q := range dailyQs {
					lockedQs[q.ID] = true
				}
			}
		}

		ph := make([]string, len(verifiedIDs))
		args := make([]any, len(verifiedIDs))
		for i, id := range verifiedIDs {
			ph[i] = "?"
			args[i] = id
		}
		rows, err := h.db.Query(`
			SELECT q.id, q.packageId, q.topicId, q.content, q.explanation, t.name, s.code, s.name
			FROM Question q
			JOIN ExamPackage p ON p.id = q.packageId
			JOIN Topic t ON t.id = q.topicId
			JOIN Subtest s ON s.id = t.subtestId
			WHERE q.id IN (`+strings.Join(ph, ",")+`) AND p.isPublished = 1 AND p.type != 'SKD'
		`, args...)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menilai jawaban diagnostik. Silakan coba lagi.")
			return
		}
		defer rows.Close()

		loaded := make([]ExamQuestionFull, 0, len(verifiedIDs))
		for rows.Next() {
			var q ExamQuestionFull
			if rows.Scan(&q.ID, &q.PackageID, &q.TopicID, &q.Content, &q.Explanation, &q.TopicName, &q.SubtestCode, &q.SubtestName) != nil {
				continue
			}
			if lockedPkgs[q.PackageID] || lockedQs[q.ID] {
				continue
			}
			loaded = append(loaded, q)
		}
		_ = attachOptions(h.db, loaded)

		byID := make(map[string]ExamQuestionFull, len(loaded))
		for _, q := range loaded {
			byID[q.ID] = q
		}

		type subAgg struct {
			rawScore       int
			maxRaw         int
			count          int
			fullScoreCount int
		}
		subtestAgg := map[string]*subAgg{
			"TWK": {},
			"TIU": {},
			"TKP": {},
		}
		type topicAggItem struct {
			topicName   string
			subtestCode string
			earned      int
			max         int
			count       int
		}
		topicAgg := make(map[string]*topicAggItem)
		topicOrder := make([]string, 0)

		type reviewItem struct {
			Number        int     `json:"number"`
			QuestionID    string  `json:"questionId"`
			SubtestCode   string  `json:"subtestCode"`
			TopicName     string  `json:"topicName"`
			Content       string  `json:"content"`
			ChosenLabel   *string `json:"chosenLabel"`
			ChosenContent *string `json:"chosenContent"`
			BestLabel     string  `json:"bestLabel"`
			BestContent   string  `json:"bestContent"`
			EarnedPoints  int     `json:"earnedPoints"`
			MaxPoints     int     `json:"maxPoints"`
			IsFullScore   bool    `json:"isFullScore"`
			Explanation   string  `json:"explanation"`
		}
		reviews := make([]reviewItem, 0, len(verifiedIDs))
		idx := 0
		for _, id := range verifiedIDs {
			q, ok := byID[id]
			if !ok {
				continue
			}
			idx++
			chosenID := answersMap[q.ID]
			var chosenOpt *ExamQuestionOption
			var bestOpt *ExamQuestionOption
			for i := range q.Options {
				o := &q.Options[i]
				if o.ID == chosenID {
					chosenOpt = o
				}
				if bestOpt == nil || o.ScoreWeight > bestOpt.ScoreWeight {
					bestOpt = o
				}
			}
			maxWeight := 5
			bestLabel := "-"
			bestContent := ""
			if bestOpt != nil {
				maxWeight = bestOpt.ScoreWeight
				bestLabel = bestOpt.Label
				bestContent = bestOpt.Content
			}
			earned := 0
			var chosenLabel, chosenContent *string
			if chosenOpt != nil {
				earned = chosenOpt.ScoreWeight
				l, c := chosenOpt.Label, chosenOpt.Content
				chosenLabel = &l
				chosenContent = &c
			}

			if agg, ok := subtestAgg[q.SubtestCode]; ok {
				agg.rawScore += earned
				agg.maxRaw += maxWeight
				agg.count++
				if earned == maxWeight {
					agg.fullScoreCount++
				}
			}

			tKey := q.SubtestCode + "::" + q.TopicName
			ta, ok := topicAgg[tKey]
			if !ok {
				ta = &topicAggItem{topicName: q.TopicName, subtestCode: q.SubtestCode}
				topicAgg[tKey] = ta
				topicOrder = append(topicOrder, tKey)
			}
			ta.earned += earned
			ta.max += maxWeight
			ta.count++

			reviews = append(reviews, reviewItem{
				Number:        idx,
				QuestionID:    q.ID,
				SubtestCode:   q.SubtestCode,
				TopicName:     q.TopicName,
				Content:       q.Content,
				ChosenLabel:   chosenLabel,
				ChosenContent: chosenContent,
				BestLabel:     bestLabel,
				BestContent:   bestContent,
				EarnedPoints:  earned,
				MaxPoints:     maxWeight,
				IsFullScore:   earned == maxWeight,
				Explanation:   q.Explanation,
			})
		}

		type subtestOut struct {
			Code             string `json:"code"`
			Count            int    `json:"count"`
			RawScore         int    `json:"rawScore"`
			MaxRaw           int    `json:"maxRaw"`
			FullScoreCount   int    `json:"fullScoreCount"`
			ProjectedScore   int    `json:"projectedScore"`
			FullMax          int    `json:"fullMax"`
			PassingGrade     int    `json:"passingGrade"`
			PassesProjection bool   `json:"passesProjection"`
		}
		subtests := make([]subtestOut, 0, 3)
		totalRaw, totalMaxRaw, totalProjected := 0, 0, 0
		allPass := true
		for _, code := range []string{"TWK", "TIU", "TKP"} {
			agg := subtestAgg[code]
			fullMax := diagFullCounts[code] * 5
			projected := 0
			if agg.maxRaw > 0 {
				projected = int(math.Floor((float64(agg.rawScore)/float64(agg.maxRaw))*float64(fullMax) + 0.5))
			}
			pg := diagPassingGrades[code]
			passes := projected >= pg
			if !passes {
				allPass = false
			}
			totalRaw += agg.rawScore
			totalMaxRaw += agg.maxRaw
			totalProjected += projected
			subtests = append(subtests, subtestOut{
				Code:             code,
				Count:            agg.count,
				RawScore:         agg.rawScore,
				MaxRaw:           agg.maxRaw,
				FullScoreCount:   agg.fullScoreCount,
				ProjectedScore:   projected,
				FullMax:          fullMax,
				PassingGrade:     pg,
				PassesProjection: passes,
			})
		}

		type weakTopic struct {
			TopicName   string `json:"topicName"`
			SubtestCode string `json:"subtestCode"`
			Earned      int    `json:"earned"`
			Max         int    `json:"max"`
			Count       int    `json:"count"`
			Pct         int    `json:"pct"`
		}
		weakTopics := make([]weakTopic, 0, len(topicOrder))
		for _, k := range topicOrder {
			t := topicAgg[k]
			pct := 0
			if t.max > 0 {
				pct = int(math.Floor((float64(t.earned)/float64(t.max))*100 + 0.5))
			}
			weakTopics = append(weakTopics, weakTopic{
				TopicName:   t.topicName,
				SubtestCode: t.subtestCode,
				Earned:      t.earned,
				Max:         t.max,
				Count:       t.count,
				Pct:         pct,
			})
		}
		sort.SliceStable(weakTopics, func(i, j int) bool {
			return weakTopics[i].Pct < weakTopics[j].Pct
		})
		if len(weakTopics) > 5 {
			weakTopics = weakTopics[:5]
		}

		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"totalRaw":          totalRaw,
			"totalMaxRaw":       totalMaxRaw,
			"totalProjected":    totalProjected,
			"allPassProjection": allPass,
			"subtests":          subtests,
			"weakTopics":        weakTopics,
			"reviews":           reviews,
		}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) handleBookmarks(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
		return
	}
	rate := ratelimit.Check("bookmark:user:"+user.ID, 40, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan bookmark. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan bookmark.")
		return
	}

	questionID := strings.TrimSpace(strField(body, "questionId"))
	if questionID == "" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "questionId wajib diisi.")
		return
	}
	_, hasNote := body["note"]
	var noteVal *string
	if hasNote && body["note"] != nil {
		s := sliceCap(strings.TrimSpace(strField(body, "note")), 500)
		noteVal = &s
	}

	var pkgID string
	var isPublished int
	err := h.db.QueryRow(`
		SELECT q.packageId, p.isPublished
		FROM Question q JOIN ExamPackage p ON p.id = q.packageId
		WHERE q.id = ?
	`, questionID).Scan(&pkgID, &isPublished)
	if err != nil || (isPublished == 0 && user.Role != "ADMIN") {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Soal tidak ditemukan.")
		return
	}
	if user.Role != "ADMIN" {
		if lockReason := GetQuestionLockReason(h.db, user.ID, questionID, pkgID); lockReason != "" {
			msg := "Soal yang sedang diujikan belum bisa di-bookmark. Selesaikan sesi ujian/kuis dulu ya."
			if lockReason == "UNSUBMITTED_EXAM" {
				msg = "Soal tryout bisa di-bookmark setelah kamu mengumpulkan tryoutnya."
			}
			httpx.WriteError(w, h.sec, http.StatusForbidden, msg)
			return
		}
	}

	var existingID string
	var existingNote sql.NullString
	var existingCreatedAt db.PrismaTime
	err = h.db.QueryRow(`
		SELECT id, note, createdAt FROM QuestionBookmark WHERE userId = ? AND questionId = ?
	`, user.ID, questionID).Scan(&existingID, &existingNote, &existingCreatedAt)

	if err == nil && !hasNote {
		_, _ = h.db.Exec(`DELETE FROM QuestionBookmark WHERE id = ?`, existingID)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"bookmarked": false}, nil)
		return
	}

	if err == sql.ErrNoRows {
		newID := db.NewID()
		nowMs := db.NowMillis()
		_, err = h.db.Exec(`
			INSERT INTO QuestionBookmark (id, userId, questionId, note, createdAt)
			VALUES (?, ?, ?, ?, ?)
		`, newID, user.ID, questionID, noteVal, nowMs)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan bookmark.")
			return
		}
		t, _ := db.ParsePrismaTime(nowMs)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"bookmarked": true,
			"bookmark": map[string]any{
				"id":         newID,
				"userId":     user.ID,
				"questionId": questionID,
				"note":       noteVal,
				"createdAt":  db.FormatJSISO(t),
			},
		}, nil)
		return
	}

	finalNote := noteVal
	if finalNote == nil && existingNote.Valid {
		s := existingNote.String
		finalNote = &s
	}
	_, _ = h.db.Exec(`UPDATE QuestionBookmark SET note = ? WHERE id = ?`, finalNote, existingID)
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"bookmarked": true,
		"bookmark": map[string]any{
			"id":         existingID,
			"userId":     user.ID,
			"questionId": questionID,
			"note":       finalNote,
			"createdAt":  existingCreatedAt.ISOString(),
		},
	}, nil)
}

func (h *Handler) handleMaterialProgress(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
		return
	}
	rate := ratelimit.Check("mat-prog:user:"+user.ID, 30, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan progres materi. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	materialID := r.PathValue("materialId")
	var isPublished, estimatedReadMin int
	err := h.db.QueryRow(`SELECT isPublished, estimatedReadMin FROM StudyMaterial WHERE id = ?`, materialID).
		Scan(&isPublished, &estimatedReadMin)
	if err != nil || (isPublished == 0 && user.Role != "ADMIN") {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Materi tidak ditemukan.")
		return
	}

	var existingID string
	if err := h.db.QueryRow(`SELECT id FROM UserMaterialProgress WHERE userId = ? AND materialId = ?`, user.ID, materialID).Scan(&existingID); err == nil {
		_, _ = h.db.Exec(`DELETE FROM UserMaterialProgress WHERE userId = ? AND materialId = ?`, user.ID, materialID)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"completed": false}, nil)
		return
	}

	_, _ = h.db.Exec(`
		INSERT OR IGNORE INTO UserMaterialProgress (id, userId, materialId, isCompleted, completedAt)
		VALUES (?, ?, ?, 1, ?)
	`, db.NewID(), user.ID, materialID, db.NowMillis())

	creditGate := ratelimit.Check("mat-credit:"+user.ID+":"+materialID, 1, 24*60*60*1000)
	if creditGate.Allowed {
		UpsertStudyActivity(h.db, user.ID, db.WIBDateKey(time.Now()), 0, estimatedReadMin)
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"completed": true}, nil)
}

func (h *Handler) handleQuestionComments(w http.ResponseWriter, r *http.Request) {
	questionID := r.PathValue("questionId")
	switch r.Method {
	case http.MethodGet:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login untuk melihat diskusi soal.")
			return
		}
		rate := ratelimit.Check("comment:get:user:"+user.ID, 60, 60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak permintaan diskusi. Coba lagi sebentar lagi.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}

		var pkgID string
		var isPublished int
		err := h.db.QueryRow(`SELECT q.packageId, p.isPublished FROM Question q JOIN ExamPackage p ON p.id = q.packageId WHERE q.id = ?`, questionID).
			Scan(&pkgID, &isPublished)
		if err != nil || (isPublished == 0 && user.Role != "ADMIN") {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Soal tidak ditemukan.")
			return
		}
		if user.Role != "ADMIN" {
			if lockReason := GetQuestionLockReason(h.db, user.ID, questionID, pkgID); lockReason != "" {
				msg := "Diskusi soal dikunci selama sesi ujian/kuis belum selesai."
				if lockReason == "UNSUBMITTED_EXAM" {
					msg = "Diskusi soal tryout baru terbuka setelah kamu mengumpulkan tryoutnya."
				}
				httpx.WriteError(w, h.sec, http.StatusForbidden, msg)
				return
			}
		}

		type commentUser struct {
			ID   string `json:"id"`
			Name string `json:"name"`
			Role string `json:"role"`
		}
		type replyItem struct {
			ID          string      `json:"id"`
			Body        string      `json:"body"`
			CreatedAt   string      `json:"createdAt"`
			User        commentUser `json:"user"`
			UpvoteCount int         `json:"upvoteCount"`
			UpvotedByMe bool        `json:"upvotedByMe"`
		}
		type commentItem struct {
			ID          string      `json:"id"`
			Body        string      `json:"body"`
			IsPinned    bool        `json:"isPinned"`
			CreatedAt   string      `json:"createdAt"`
			User        commentUser `json:"user"`
			UpvoteCount int         `json:"upvoteCount"`
			UpvotedByMe bool        `json:"upvotedByMe"`
			Replies     []replyItem `json:"replies"`
		}

		rows, err := h.db.Query(`
			SELECT c.id, c.body, c.isPinned, c.createdAt, u.id, u.name, u.role,
			       (SELECT COUNT(*) FROM CommentUpvote cu WHERE cu.commentId = c.id),
			       (SELECT COUNT(*) FROM CommentUpvote cu WHERE cu.commentId = c.id AND cu.userId = ?)
			FROM QuestionComment c
			JOIN User u ON u.id = c.userId
			WHERE c.questionId = ? AND c.parentId IS NULL
			ORDER BY c.isPinned DESC, c.createdAt DESC
			LIMIT 100
		`, user.ID, questionID)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memuat diskusi.")
			return
		}
		defer rows.Close()

		list := []commentItem{}
		idxByParent := map[string]int{}
		for rows.Next() {
			var c commentItem
			var pinnedInt, myUp int
			var ct db.PrismaTime
			if rows.Scan(&c.ID, &c.Body, &pinnedInt, &ct, &c.User.ID, &c.User.Name, &c.User.Role, &c.UpvoteCount, &myUp) != nil {
				continue
			}
			c.IsPinned = pinnedInt != 0
			c.CreatedAt = ct.ISOString()
			c.UpvotedByMe = myUp > 0
			c.Replies = []replyItem{}
			idxByParent[c.ID] = len(list)
			list = append(list, c)
		}

		if len(list) > 0 {
			rRows, err := h.db.Query(`
				SELECT c.id, c.parentId, c.body, c.createdAt, u.id, u.name, u.role,
				       (SELECT COUNT(*) FROM CommentUpvote cu WHERE cu.commentId = c.id),
				       (SELECT COUNT(*) FROM CommentUpvote cu WHERE cu.commentId = c.id AND cu.userId = ?)
				FROM QuestionComment c
				JOIN User u ON u.id = c.userId
				WHERE c.questionId = ? AND c.parentId IS NOT NULL
				ORDER BY c.createdAt ASC
				LIMIT 200
			`, user.ID, questionID)
			if err == nil {
				defer rRows.Close()
				for rRows.Next() {
					var rep replyItem
					var parentID string
					var myUp int
					var ct db.PrismaTime
					if rRows.Scan(&rep.ID, &parentID, &rep.Body, &ct, &rep.User.ID, &rep.User.Name, &rep.User.Role, &rep.UpvoteCount, &myUp) != nil {
						continue
					}
					rep.CreatedAt = ct.ISOString()
					rep.UpvotedByMe = myUp > 0
					if idx, ok := idxByParent[parentID]; ok {
						list[idx].Replies = append(list[idx].Replies, rep)
					}
				}
			}
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"comments": list}, nil)

	case http.MethodPost:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login untuk berdiskusi.")
			return
		}
		var mutedUntil db.PrismaTime
		if err := h.db.QueryRow(`SELECT chatMutedUntil FROM User WHERE id = ?`, user.ID).Scan(&mutedUntil); err == nil {
			if mutedUntil.Valid && mutedUntil.Time.After(time.Now()) {
				httpx.WriteError(w, h.sec, http.StatusForbidden, "Akun kamu sedang dibatasi mengirim komentar sementara oleh Admin.")
				return
			}
		}

		rate := ratelimit.Check("comment:user:"+user.ID, 15, 5*60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak komentar dalam waktu singkat. Coba lagi sebentar lagi.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}
		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal mengirim komentar.")
			return
		}
		text := strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "body")))
		var parentID *string
		if rawP := strings.TrimSpace(strField(body, "parentId")); rawP != "" {
			parentID = &rawP
		}
		if len([]rune(text)) < 3 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Komentar minimal 3 karakter.")
			return
		}
		if len([]rune(text)) > 2000 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Komentar maksimal 2.000 karakter.")
			return
		}
		if user.Role != "ADMIN" {
			if _, errMsg := moderation.CheckModerationPolicy(text, false); errMsg != "" {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, errMsg)
				return
			}
		}

		var pkgID string
		var isPublished int
		err := h.db.QueryRow(`SELECT q.packageId, p.isPublished FROM Question q JOIN ExamPackage p ON p.id = q.packageId WHERE q.id = ?`, questionID).
			Scan(&pkgID, &isPublished)
		if err != nil || (isPublished == 0 && user.Role != "ADMIN") {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Soal tidak ditemukan.")
			return
		}
		if user.Role != "ADMIN" {
			if lockReason := GetQuestionLockReason(h.db, user.ID, questionID, pkgID); lockReason != "" {
				msg := "Diskusi soal dikunci selama sesi ujian/kuis belum selesai."
				if lockReason == "UNSUBMITTED_EXAM" {
					msg = "Diskusi soal tryout baru terbuka setelah kamu mengumpulkan tryoutnya."
				}
				httpx.WriteError(w, h.sec, http.StatusForbidden, msg)
				return
			}
		}
		if parentID != nil {
			var pParent sql.NullString
			if err := h.db.QueryRow(`SELECT parentId FROM QuestionComment WHERE id = ? AND questionId = ?`, *parentID, questionID).Scan(&pParent); err != nil {
				httpx.WriteError(w, h.sec, http.StatusNotFound, "Komentar induk tidak ditemukan.")
				return
			}
			if pParent.Valid && pParent.String != "" {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, "Balasan hanya dapat ditujukan ke komentar utama.")
				return
			}
		}

		newID := db.NewID()
		nowMs := db.NowMillis()
		_, err = h.db.Exec(`
			INSERT INTO QuestionComment (id, questionId, userId, parentId, body, isPinned, createdAt)
			VALUES (?, ?, ?, ?, ?, 0, ?)
		`, newID, questionID, user.ID, parentID, text, nowMs)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal mengirim komentar.")
			return
		}
		t, _ := db.ParsePrismaTime(nowMs)
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"comment": map[string]any{
				"id":        newID,
				"body":      text,
				"isPinned":  false,
				"createdAt": db.FormatJSISO(t),
				"user": map[string]any{
					"id":   user.ID,
					"name": user.Name,
					"role": user.Role,
				},
				"upvoteCount": 0,
				"upvotedByMe": false,
				"replies":     []any{},
			},
		}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) handleCommentUpvote(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
		return
	}
	rate := ratelimit.Check("upvote:user:"+user.ID, 40, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu cepat menekan upvote. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	commentID := r.PathValue("commentId")
	var questionID, pkgID string
	var isPublished int
	err := h.db.QueryRow(`
		SELECT c.questionId, q.packageId, p.isPublished
		FROM QuestionComment c
		JOIN Question q ON q.id = c.questionId
		JOIN ExamPackage p ON p.id = q.packageId
		WHERE c.id = ?
	`, commentID).Scan(&questionID, &pkgID, &isPublished)
	if err != nil || (isPublished == 0 && user.Role != "ADMIN") {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Komentar tidak ditemukan.")
		return
	}
	if user.Role != "ADMIN" {
		if lockReason := GetQuestionLockReason(h.db, user.ID, questionID, pkgID); lockReason != "" {
			httpx.WriteError(w, h.sec, http.StatusForbidden, "Diskusi soal dikunci selama sesi ujian/kuis belum selesai.")
			return
		}
	}

	var existingID string
	upvoted := false
	if err := h.db.QueryRow(`SELECT id FROM CommentUpvote WHERE commentId = ? AND userId = ?`, commentID, user.ID).Scan(&existingID); err == nil {
		_, _ = h.db.Exec(`DELETE FROM CommentUpvote WHERE commentId = ? AND userId = ?`, commentID, user.ID)
		upvoted = false
	} else {
		_, _ = h.db.Exec(`INSERT OR IGNORE INTO CommentUpvote (id, commentId, userId) VALUES (?, ?, ?)`, db.NewID(), commentID, user.ID)
		upvoted = true
	}

	var cnt int
	_ = h.db.QueryRow(`SELECT COUNT(*) FROM CommentUpvote WHERE commentId = ?`, commentID).Scan(&cnt)
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"upvoted": upvoted, "upvoteCount": cnt}, nil)
}

func (h *Handler) handleReports(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
		return
	}
	rate := ratelimit.Check("report:user:"+user.ID, 10, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak laporan dalam waktu singkat. Coba lagi nanti.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal mengirim laporan soal.")
		return
	}
	questionID := strings.TrimSpace(strField(body, "questionId"))
	reason := strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "reason")))
	if questionID == "" || len([]rune(reason)) < 5 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tuliskan alasan laporan minimal 5 karakter.")
		return
	}
	if len([]rune(reason)) > 1000 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Alasan laporan maksimal 1.000 karakter.")
		return
	}

	var isPublished int
	if err := h.db.QueryRow(`SELECT p.isPublished FROM Question q JOIN ExamPackage p ON p.id = q.packageId WHERE q.id = ?`, questionID).Scan(&isPublished); err != nil || (isPublished == 0 && user.Role != "ADMIN") {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Soal tidak ditemukan.")
		return
	}

	var openID string
	if err := h.db.QueryRow(`SELECT id FROM QuestionReport WHERE questionId = ? AND userId = ? AND status = 'OPEN' LIMIT 1`, questionID, user.ID).Scan(&openID); err == nil {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Laporan kamu untuk soal ini sudah masuk antrean dan sedang ditinjau Admin.")
		return
	}

	newID := db.NewID()
	nowMs := db.NowMillis()
	_, err := h.db.Exec(`
		INSERT INTO QuestionReport (id, questionId, userId, reason, status, createdAt)
		VALUES (?, ?, ?, ?, 'OPEN', ?)
	`, newID, questionID, user.ID, reason, nowMs)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal mengirim laporan soal.")
		return
	}
	t, _ := db.ParsePrismaTime(nowMs)
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"report": map[string]any{
			"id":         newID,
			"questionId": questionID,
			"userId":     user.ID,
			"reason":     reason,
			"status":     "OPEN",
			"createdAt":  db.FormatJSISO(t),
		},
	}, nil)
}
