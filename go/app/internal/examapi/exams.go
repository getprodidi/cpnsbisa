package examapi

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"
	"sync"
	"time"

	"next/internal/auth"
	"next/internal/config"
	"next/internal/db"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

const (
	strictModeWeeklyLimit = 3
	maxViolations         = 3
)

var allowedViolationTypes = map[string]bool{
	"TAB_SWITCH":      true,
	"EXIT_FULLSCREEN": true,
	"CAMERA_OFF":      true,
	"CAMERA_COVERED":  true,
}

type Handler struct {
	cfg        *config.Config
	db         *sql.DB
	auth       *auth.Service
	sec        httpx.SecurityHeaders
	startMu    sync.Mutex
	startLocks map[string]bool
}

func NewHandler(cfg *config.Config, database *sql.DB, authSvc *auth.Service, sec httpx.SecurityHeaders) *Handler {
	return &Handler{
		cfg:        cfg,
		db:         database,
		auth:       authSvc,
		sec:        sec,
		startLocks: make(map[string]bool),
	}
}

func (h *Handler) Register(mux *http.ServeMux) {
	mux.HandleFunc("/api/exams/start", h.handleExamStart)
	mux.HandleFunc("/api/exams/{attemptId}/questions", h.handleExamQuestions)
	mux.HandleFunc("/api/exams/{attemptId}/answer", h.handleExamAnswer)
	mux.HandleFunc("/api/exams/{attemptId}/submit", h.handleExamSubmit)
	mux.HandleFunc("/api/exams/{attemptId}/violation", h.handleExamViolation)
	mux.HandleFunc("/api/exams/{attemptId}/cancel", h.handleExamCancel)

	mux.HandleFunc("/api/daily", h.handleDaily)
	mux.HandleFunc("/api/drill/custom", h.handleDrillCustom)
	mux.HandleFunc("/api/drill/wrong-srs", h.handleWrongSrs)
	mux.HandleFunc("/api/diagnostik", h.handleDiagnostik)
	mux.HandleFunc("/api/bookmarks", h.handleBookmarks)
	mux.HandleFunc("/api/materials/{materialId}/progress", h.handleMaterialProgress)
	mux.HandleFunc("/api/questions/{questionId}/comments", h.handleQuestionComments)
	mux.HandleFunc("/api/comments/{commentId}/upvote", h.handleCommentUpvote)
	mux.HandleFunc("/api/reports", h.handleReports)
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

func boolField(m map[string]any, key string) bool {
	v, ok := m[key]
	if !ok || v == nil {
		return false
	}
	if b, ok := v.(bool); ok {
		return b
	}
	return false
}

func sliceCap(s string, maxLen int) string {
	r := []rune(s)
	if len(r) > maxLen {
		return string(r[:maxLen])
	}
	return s
}

func (h *Handler) handleExamStart(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}

	rate := ratelimit.Check("exam:start:user:"+user.ID, 15, 10*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu sering memulai sesi tryout baru. Coba lagi beberapa menit lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memulai simulasi ujian.")
		return
	}

	packageID := strField(body, "packageId")
	forceNew := boolField(body, "forceNew")
	requestedStrictMode := boolField(body, "strictMode")
	requestedNetraDuration := boolField(body, "extendedDurationNetra")

	var (
		pkgID           string
		pkgType         string
		durationMinutes int
		isPublished     int
		questionCount   int
	)
	err := h.db.QueryRow(`
		SELECT p.id, p.type, p.durationMinutes, p.isPublished,
		       (SELECT COUNT(*) FROM Question q WHERE q.packageId = p.id) AS qCount
		FROM ExamPackage p WHERE p.id = ?
	`, packageID).Scan(&pkgID, &pkgType, &durationMinutes, &isPublished, &questionCount)
	if err != nil || isPublished == 0 || questionCount == 0 {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Paket tryout tidak ditemukan atau belum memiliki soal.")
		return
	}

	strictMode := requestedStrictMode && pkgType == "SKD"
	lockKey := user.ID + ":" + pkgID

	h.startMu.Lock()
	if h.startLocks[lockKey] {
		h.startMu.Unlock()
		httpx.WriteError(w, h.sec, http.StatusConflict, "Sesi tryout sedang disiapkan. Tunggu sebentar.")
		return
	}
	h.startLocks[lockKey] = true
	h.startMu.Unlock()
	defer func() {
		h.startMu.Lock()
		delete(h.startLocks, lockKey)
		h.startMu.Unlock()
	}()

	now := time.Now()
	nowMs := now.UnixMilli()

	if !forceNew && !strictMode {
		var existingID string
		err := h.db.QueryRow(`
			SELECT id FROM ExamAttempt
			WHERE userId = ? AND packageId = ? AND status = 'IN_PROGRESS' AND strictMode = 0 AND expiresAt > ?
			ORDER BY startedAt DESC LIMIT 1
		`, user.ID, pkgID, nowMs).Scan(&existingID)
		if err == nil {
			httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"attemptId": existingID, "resumed": true}, nil)
			return
		}
	}

	if strictMode {
		startMs, endMs := CurrentWeeklyAkbarWindowMs(now)
		var usedStrict int
		_ = h.db.QueryRow(`
			SELECT COUNT(*) FROM ExamAttempt
			WHERE userId = ? AND packageId = ? AND strictMode = 1 AND startedAt >= ? AND startedAt <= ?
		`, user.ID, pkgID, startMs, endMs).Scan(&usedStrict)
		if usedStrict >= strictModeWeeklyLimit {
			httpx.WriteJSON(w, h.sec, http.StatusTooManyRequests, map[string]any{
				"error":           fmt.Sprintf("Kuota Mode Ujian Ketat BKN untuk paket ini (%d/%d minggu ini) sudah habis. Reset otomatis Senin pukul 00.00 WIB, atau coba paket SKD lain / Mode Standar!", usedStrict, strictModeWeeklyLimit),
				"strictRemaining": 0,
				"strictLimit":     strictModeWeeklyLimit,
			}, nil)
			return
		}
	}

	var prevCount int
	_ = h.db.QueryRow(`SELECT COUNT(*) FROM ExamAttempt WHERE userId = ? AND packageId = ?`, user.ID, pkgID).Scan(&prevCount)

	effectiveDuration := durationMinutes
	if requestedNetraDuration && !strictMode {
		if pkgType == "SKD" && durationMinutes == 100 {
			effectiveDuration = 130
		} else if pkgType == "SKB" && durationMinutes == 90 {
			effectiveDuration = 120
		}
	}
	expiresMs := nowMs + int64(effectiveDuration)*60*1000
	attemptID := db.NewID()

	_, err = h.db.Exec(`
		INSERT INTO ExamAttempt (id, userId, packageId, attemptNumber, startedAt, expiresAt, status, totalScore, subtestScoresJson, isPassed, strictMode, violationCount, violationLogJson, isProctorVerified)
		VALUES (?, ?, ?, ?, ?, ?, 'IN_PROGRESS', 0, '{}', 0, ?, 0, '[]', 0)
	`, attemptID, user.ID, pkgID, prevCount+1, nowMs, expiresMs, db.BoolToInt(strictMode))
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memulai simulasi ujian.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"attemptId": attemptID, "resumed": false}, nil)
}

type violationLogEntry struct {
	Type   string `json:"type"`
	Detail string `json:"detail"`
	At     string `json:"at"`
}

func (h *Handler) handleExamQuestions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
		return
	}
	rl := ratelimit.Check("exam:questions:user:"+user.ID, 30, 10*60*1000)
	if !rl.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan soal. Coba sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
		return
	}

	attemptID := r.PathValue("attemptId")
	var (
		attUserID        string
		packageID        string
		pkgType          string
		status           string
		strictModeInt    int
		expiresAt        db.PrismaTime
		violationLogJSON string
	)
	err := h.db.QueryRow(`
		SELECT a.userId, a.packageId, p.type, a.status, a.strictMode, a.expiresAt, a.violationLogJson
		FROM ExamAttempt a
		JOIN ExamPackage p ON p.id = a.packageId
		WHERE a.id = ?
	`, attemptID).Scan(&attUserID, &packageID, &pkgType, &status, &strictModeInt, &expiresAt, &violationLogJSON)
	if err != nil || attUserID != user.ID {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Sesi ujian tidak ditemukan.")
		return
	}
	if status != "IN_PROGRESS" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Sesi ujian tidak lagi aktif.")
		return
	}
	if time.Now().UnixMilli() > expiresAt.Time.UnixMilli()+15000 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Waktu ujian telah habis.")
		return
	}

	if strictModeInt != 0 {
		var logs []violationLogEntry
		_ = json.Unmarshal([]byte(violationLogJSON), &logs)
		disclosed := false
		for _, entry := range logs {
			if entry.Type == "QUESTIONS_DISCLOSED" {
				disclosed = true
				break
			}
		}
		if !disclosed {
			logs = append(logs, violationLogEntry{
				Type:   "QUESTIONS_DISCLOSED",
				Detail: "Soal Mode Ketat dimuat setelah verifikasi pre-flight",
				At:     db.FormatJSISO(time.Now()),
			})
			rawLogs, _ := json.Marshal(logs)
			res, err := h.db.Exec(`
				UPDATE ExamAttempt SET violationLogJson = ?
				WHERE id = ? AND userId = ? AND status = 'IN_PROGRESS'
			`, string(rawLogs), attemptID, user.ID)
			if err != nil {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, "Sesi ujian tidak lagi aktif.")
				return
			}
			if n, _ := res.RowsAffected(); n == 0 {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, "Sesi ujian tidak lagi aktif.")
				return
			}
		}
	}

	rows, err := h.db.Query(`
		SELECT q.id, q.orderNumber, q.content, t.name, s.code
		FROM Question q
		JOIN Topic t ON t.id = q.topicId
		JOIN Subtest s ON s.id = t.subtestId
		WHERE q.packageId = ?
		ORDER BY q.orderNumber ASC
	`, packageID)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memuat soal.")
		return
	}
	defer rows.Close()

	qs := make([]ExamQuestionFull, 0, 110)
	for rows.Next() {
		var q ExamQuestionFull
		if rows.Scan(&q.ID, &q.OrderNumber, &q.Content, &q.TopicName, &q.SubtestCode) == nil {
			qs = append(qs, q)
		}
	}
	_ = attachOptions(h.db, qs)
	ordered := OrderPackageQuestionsForAttempt(qs, attemptID, pkgType)

	type outOpt struct {
		ID      string `json:"id"`
		Label   string `json:"label"`
		Content string `json:"content"`
	}
	type outQ struct {
		ID          string   `json:"id"`
		OrderNumber int      `json:"orderNumber"`
		SubtestCode string   `json:"subtestCode"`
		TopicName   string   `json:"topicName"`
		Content     string   `json:"content"`
		Options     []outOpt `json:"options"`
	}
	out := make([]outQ, len(ordered))
	for i, q := range ordered {
		opts := make([]outOpt, len(q.Options))
		for j, o := range q.Options {
			opts[j] = outOpt{ID: o.ID, Label: o.Label, Content: o.Content}
		}
		out[i] = outQ{
			ID:          q.ID,
			OrderNumber: q.OrderNumber,
			SubtestCode: q.SubtestCode,
			TopicName:   q.TopicName,
			Content:     q.Content,
			Options:     opts,
		}
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"questions": out},
		map[string]string{"Cache-Control": "no-store"})
}

func (h *Handler) handleExamAnswer(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
		return
	}
	rate := ratelimit.Check("exam:answer:user:"+user.ID, 180, 60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan penyimpanan jawaban.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	attemptID := r.PathValue("attemptId")
	var (
		attUserID      string
		packageID      string
		status         string
		strictModeInt  int
		violationCount int
		expiresAt      db.PrismaTime
	)
	err := h.db.QueryRow(`
		SELECT userId, packageId, status, strictMode, violationCount, expiresAt
		FROM ExamAttempt WHERE id = ?
	`, attemptID).Scan(&attUserID, &packageID, &status, &strictModeInt, &violationCount, &expiresAt)
	if err != nil || attUserID != user.ID {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Sesi ujian tidak ditemukan.")
		return
	}
	if status != "IN_PROGRESS" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Sesi ujian sudah selesai.")
		return
	}
	if strictModeInt != 0 && violationCount >= maxViolations {
		httpx.WriteError(w, h.sec, http.StatusForbidden,
			"Batas pelanggaran Mode Ketat telah tercapai. Silakan kumpulkan ujian.")
		return
	}
	if time.Now().UnixMilli() > expiresAt.Time.UnixMilli()+15000 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Waktu ujian telah habis.")
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan jawaban.")
		return
	}

	questionID := strings.TrimSpace(strField(body, "questionId"))
	if questionID == "" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "questionId wajib diisi.")
		return
	}

	_, hasSelectedOpt := body["selectedOptionId"]
	var selectedOptionID *string
	if rawSel := strings.TrimSpace(strField(body, "selectedOptionId")); rawSel != "" {
		selectedOptionID = &rawSel
	}

	var isFlaggedPtr *bool
	if v, ok := body["isFlagged"].(bool); ok {
		b := v
		isFlaggedPtr = &b
	}

	deltaTimeSec := 0
	if rawTime, ok := body["timeSpentSec"]; ok && rawTime != nil {
		if f, ok := rawTime.(float64); ok && !math.IsNaN(f) && !math.IsInf(f, 0) {
			n := int(math.Floor(f + 0.5))
			if n < 0 {
				n = 0
			}
			if n > 600 {
				n = 600
			}
			deltaTimeSec = n
		}
	}

	var validQID string
	if err := h.db.QueryRow(`SELECT id FROM Question WHERE id = ? AND packageId = ?`, questionID, packageID).Scan(&validQID); err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Soal tidak valid untuk paket ujian ini.")
		return
	}
	if selectedOptionID != nil {
		var validOptID string
		if err := h.db.QueryRow(`SELECT id FROM Option WHERE id = ? AND questionId = ?`, *selectedOptionID, questionID).Scan(&validOptID); err != nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Opsi jawaban tidak valid untuk soal ini.")
			return
		}
	}

	var initFlag int
	if isFlaggedPtr != nil && *isFlaggedPtr {
		initFlag = 1
	}
	_, err = h.db.Exec(`
		INSERT INTO AttemptAnswer (id, attemptId, questionId, selectedOptionId, isFlagged, timeSpentSec)
		VALUES (?, ?, ?, ?, ?, ?)
		ON CONFLICT(attemptId, questionId) DO UPDATE SET
			selectedOptionId = CASE WHEN ? THEN excluded.selectedOptionId ELSE AttemptAnswer.selectedOptionId END,
			isFlagged = CASE WHEN ? THEN excluded.isFlagged ELSE AttemptAnswer.isFlagged END,
			timeSpentSec = MIN(600, AttemptAnswer.timeSpentSec + excluded.timeSpentSec)
	`,
		db.NewID(), attemptID, questionID, selectedOptionID, initFlag, deltaTimeSec,
		db.BoolToInt(hasSelectedOpt), db.BoolToInt(isFlaggedPtr != nil),
	)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan jawaban.")
		return
	}

	var (
		finalID        string
		existingOpt    sql.NullString
		finalFlagged   int
		finalTimeSpent int
	)
	if err = h.db.QueryRow(`
		SELECT id, selectedOptionId, isFlagged, timeSpentSec
		FROM AttemptAnswer WHERE attemptId = ? AND questionId = ?
	`, attemptID, questionID).Scan(&finalID, &existingOpt, &finalFlagged, &finalTimeSpent); err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal menyimpan jawaban.")
		return
	}
	var finalOpt *string
	if existingOpt.Valid {
		v := existingOpt.String
		finalOpt = &v
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"answer": map[string]any{
			"id":               finalID,
			"attemptId":        attemptID,
			"questionId":       questionID,
			"selectedOptionId": finalOpt,
			"isFlagged":        finalFlagged != 0,
			"timeSpentSec":     finalTimeSpent,
		},
	}, nil)
}

func (h *Handler) handleExamSubmit(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
		return
	}
	rl := ratelimit.Check("exam:submit:user:"+user.ID, 20, 10*60*1000)
	if !rl.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan pengumpulan ujian.",
			map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
		return
	}

	// Drain optional JSON body without trusting client-asserted proctoring booleans.
	var body map[string]any
	_ = httpx.DecodeJSON(r, &body)

	attemptID := r.PathValue("attemptId")
	var (
		attUserID        string
		packageID        string
		attemptNumber    int
		status           string
		totalScorePrev   int
		isPassedPrev     int
		strictModeInt    int
		violationCount   int
		violationLogJSON string
		startedAt        db.PrismaTime
		expiresAt        db.PrismaTime
		passingGradeJSON string
	)
	err := h.db.QueryRow(`
		SELECT a.userId, a.packageId, a.attemptNumber, a.status, a.totalScore, a.isPassed, a.strictMode, a.violationCount,
		       a.violationLogJson, a.startedAt, a.expiresAt, p.passingGradeJson
		FROM ExamAttempt a
		JOIN ExamPackage p ON p.id = a.packageId
		WHERE a.id = ?
	`, attemptID).Scan(
		&attUserID, &packageID, &attemptNumber, &status, &totalScorePrev, &isPassedPrev, &strictModeInt,
		&violationCount, &violationLogJSON, &startedAt, &expiresAt, &passingGradeJSON,
	)
	if err != nil || attUserID != user.ID {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Sesi ujian tidak ditemukan.")
		return
	}

	if status != "IN_PROGRESS" {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"attemptId":        attemptID,
			"totalScore":       totalScorePrev,
			"isPassed":         isPassedPrev != 0,
			"alreadySubmitted": true,
		}, nil)
		return
	}

	answersMap := make(map[string]string)
	answeredCount := 0
	if aRows, err := h.db.Query(`SELECT questionId, selectedOptionId FROM AttemptAnswer WHERE attemptId = ?`, attemptID); err == nil {
		defer aRows.Close()
		for aRows.Next() {
			var qID string
			var sel sql.NullString
			if aRows.Scan(&qID, &sel) == nil && sel.Valid && sel.String != "" {
				answersMap[qID] = sel.String
				answeredCount++
			}
		}
	}

	qRows, err := h.db.Query(`
		SELECT q.id, s.code
		FROM Question q
		JOIN Topic t ON t.id = q.topicId
		JOIN Subtest s ON s.id = t.subtestId
		WHERE q.packageId = ?
	`, packageID)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal mengevaluasi ujian.")
		return
	}
	evalQs := make([]EvalQuestion, 0, 110)
	idxByQ := make(map[string]int, 110)
	for qRows.Next() {
		var eq EvalQuestion
		if qRows.Scan(&eq.ID, &eq.SubtestCode) == nil {
			idxByQ[eq.ID] = len(evalQs)
			evalQs = append(evalQs, eq)
		}
	}
	qRows.Close()

	if len(evalQs) > 0 {
		optRows, err := h.db.Query(`
			SELECT o.id, o.questionId, o.scoreWeight
			FROM Option o
			JOIN Question q ON q.id = o.questionId
			WHERE q.packageId = ?
		`, packageID)
		if err == nil {
			defer optRows.Close()
			for optRows.Next() {
				var oID, qID string
				var w int
				if optRows.Scan(&oID, &qID, &w) == nil {
					if idx, ok := idxByQ[qID]; ok {
						evalQs[idx].Options = append(evalQs[idx].Options, EvalOption{ID: oID, ScoreWeight: w})
					}
				}
			}
		}
	}

	passingGrade := ParsePassingGrade(passingGradeJSON)
	totalScore, subtestScores, isPassed := EvaluateExamScores(evalQs, answersMap, passingGrade)

	now := time.Now()
	nowMs := now.UnixMilli()
	elapsedSec := int(math.Floor(float64(nowMs-startedAt.Time.UnixMilli())/1000.0 + 0.5))
	if elapsedSec < 0 {
		elapsedSec = 0
	}
	elapsedMin := int(math.Floor(float64(elapsedSec)/60.0 + 0.5))
	if elapsedMin < 1 {
		elapsedMin = 1
	}
	withinGrace := nowMs <= expiresAt.Time.UnixMilli()+120_000
	qCount := len(evalQs)
	realisticDuration := qCount < 30 || elapsedSec >= 30
	humanPaced := elapsedSec >= qCount*MinSecondsPerQuestionForVerification

	questionsDisclosed := false
	if strictModeInt != 0 {
		var logs []violationLogEntry
		_ = json.Unmarshal([]byte(violationLogJSON), &logs)
		for _, entry := range logs {
			if entry.Type == "QUESTIONS_DISCLOSED" {
				questionsDisclosed = true
				break
			}
		}
	}

	earlierExposedOrSubmitted := 0
	if strictModeInt != 0 {
		_ = h.db.QueryRow(`
			SELECT COUNT(*) FROM ExamAttempt a
			WHERE a.userId = ? AND a.packageId = ? AND a.id != ?
			  AND (
				a.status IN ('SUBMITTED', 'EXPIRED', 'CANCELLED')
				OR a.strictMode = 0
				OR a.violationLogJson LIKE '%QUESTIONS_DISCLOSED%'
				OR EXISTS (SELECT 1 FROM AttemptAnswer aa WHERE aa.attemptId = a.id)
			  )
		`, user.ID, packageID, attemptID).Scan(&earlierExposedOrSubmitted)
	}

	// Computed solely from server-verified strict-mode integrity signals (first attempt,
	// recorded disclosure, zero violations, realistic duration, and human pacing).
	isProctorVerified := strictModeInt != 0 &&
		attemptNumber == 1 &&
		questionsDisclosed &&
		earlierExposedOrSubmitted == 0 &&
		violationCount == 0 &&
		answeredCount > 0 &&
		withinGrace &&
		realisticDuration &&
		humanPaced

	subScoresBytes, _ := json.Marshal(subtestScores)
	res, err := h.db.Exec(`
		UPDATE ExamAttempt
		SET status = 'SUBMITTED', submittedAt = ?, totalScore = ?, subtestScoresJson = ?, isPassed = ?, isProctorVerified = ?
		WHERE id = ? AND userId = ? AND status = 'IN_PROGRESS'
	`, nowMs, totalScore, string(subScoresBytes), db.BoolToInt(isPassed), db.BoolToInt(isProctorVerified), attemptID, user.ID)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan hasil ujian.")
		return
	}
	if n, _ := res.RowsAffected(); n == 0 {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"attemptId":        attemptID,
			"totalScore":       totalScore,
			"subtestScores":    subtestScores,
			"isPassed":         isPassed,
			"alreadySubmitted": true,
		}, nil)
		return
	}

	UpsertStudyActivity(h.db, user.ID, db.WIBDateKey(now), answeredCount, elapsedMin)

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"attemptId":     attemptID,
		"totalScore":    totalScore,
		"subtestScores": subtestScores,
		"isPassed":      isPassed,
	}, nil)
}

func (h *Handler) handleExamViolation(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
		return
	}
	rl := ratelimit.Check("exam:violation:"+user.ID, 25, 60_000)
	if !rl.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan.")
		return
	}

	attemptID := r.PathValue("attemptId")
	var (
		attUserID        string
		status           string
		strictModeInt    int
		violationCount   int
		violationLogJSON string
	)
	err := h.db.QueryRow(`
		SELECT userId, status, strictMode, violationCount, violationLogJson
		FROM ExamAttempt WHERE id = ?
	`, attemptID).Scan(&attUserID, &status, &strictModeInt, &violationCount, &violationLogJSON)
	if err != nil || attUserID != user.ID {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Sesi ujian tidak ditemukan.")
		return
	}

	if status != "IN_PROGRESS" || strictModeInt == 0 {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"violationCount":     violationCount,
			"maxViolations":      maxViolations,
			"autoSubmitRequired": false,
		}, nil)
		return
	}

	var body map[string]any
	_ = httpx.DecodeJSON(r, &body)
	rawType := strings.ToUpper(strField(body, "type"))
	if !allowedViolationTypes[rawType] {
		rawType = "TAB_SWITCH"
	}
	detail := sliceCap(strings.TrimSpace(strField(body, "detail")), 140)
	if detail == "" {
		detail = rawType
	}

	var logs []violationLogEntry
	_ = json.Unmarshal([]byte(violationLogJSON), &logs)
	logs = append(logs, violationLogEntry{
		Type:   rawType,
		Detail: detail,
		At:     db.FormatJSISO(time.Now()),
	})
	if len(logs) > 12 {
		logs = logs[len(logs)-12:]
	}
	rawLogs, _ := json.Marshal(logs)

	res, err := h.db.Exec(`
		UPDATE ExamAttempt
		SET violationCount = violationCount + 1, violationLogJson = ?, isProctorVerified = 0
		WHERE id = ? AND userId = ? AND status = 'IN_PROGRESS' AND strictMode = 1
	`, string(rawLogs), attemptID, user.ID)
	var affected int64
	if err == nil && res != nil {
		affected, _ = res.RowsAffected()
	}

	latestCount := violationCount
	_ = h.db.QueryRow(`SELECT violationCount FROM ExamAttempt WHERE id = ?`, attemptID).Scan(&latestCount)

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"violationCount":     latestCount,
		"maxViolations":      maxViolations,
		"autoSubmitRequired": affected > 0 && latestCount >= maxViolations,
	}, nil)
}

func (h *Handler) handleExamCancel(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
		return
	}
	rl := ratelimit.Check("exam:cancel:user:"+user.ID, 30, 10*60*1000)
	if !rl.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan pembatalan.",
			map[string]string{"Retry-After": strconv.Itoa(rl.RetryAfterSec)})
		return
	}

	attemptID := r.PathValue("attemptId")
	var (
		status           string
		strictModeInt    int
		violationCount   int
		violationLogJSON string
		answerCount      int
	)
	err := h.db.QueryRow(`
		SELECT a.status, a.strictMode, a.violationCount, a.violationLogJson,
		       (SELECT COUNT(*) FROM AttemptAnswer aa WHERE aa.attemptId = a.id)
		FROM ExamAttempt a
		WHERE a.id = ? AND a.userId = ?
	`, attemptID, user.ID).Scan(&status, &strictModeInt, &violationCount, &violationLogJSON, &answerCount)
	if err != nil || status != "IN_PROGRESS" || strictModeInt == 0 {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "deleted": false}, nil)
		return
	}

	questionsDisclosed := false
	var logs []violationLogEntry
	if json.Unmarshal([]byte(violationLogJSON), &logs) == nil {
		for _, e := range logs {
			if e.Type == "QUESTIONS_DISCLOSED" {
				questionsDisclosed = true
				break
			}
		}
	}

	if !questionsDisclosed && answerCount == 0 && violationCount == 0 {
		res, err := h.db.Exec(`
			DELETE FROM ExamAttempt
			WHERE id = ? AND userId = ? AND status = 'IN_PROGRESS' AND strictMode = 1
			  AND violationCount = 0 AND violationLogJson = '[]'
			  AND NOT EXISTS (SELECT 1 FROM AttemptAnswer aa WHERE aa.attemptId = ExamAttempt.id)
		`, attemptID, user.ID)
		if err == nil {
			if n, _ := res.RowsAffected(); n > 0 {
				httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "deleted": true}, nil)
				return
			}
		}
	}

	_, _ = h.db.Exec(`
		UPDATE ExamAttempt SET status = 'CANCELLED', expiresAt = ?
		WHERE id = ? AND userId = ? AND status = 'IN_PROGRESS'
	`, db.NowMillis(), attemptID, user.ID)

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "deleted": false, "cancelled": true}, nil)
}
