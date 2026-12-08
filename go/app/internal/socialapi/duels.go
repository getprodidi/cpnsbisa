package socialapi

import (
	"crypto/rand"
	"database/sql"
	"encoding/json"
	"math"
	"math/big"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"

	"next/internal/db"
	"next/internal/examapi"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

const (
	duelCountdownMs = 3000
	codeAlphabet    = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
)

var (
	reNonAlnumUpper = regexp.MustCompile(`[^A-Z0-9]`)
	duelSubtests    = map[string]bool{"ALL": true, "TWK": true, "TIU": true, "TKP": true, "SKB": true}
	duelCounts      = map[int]bool{5: true, 10: true, 15: true}
	duelDurations   = map[int]bool{180: true, 300: true, 420: true, 600: true}
	duelSubLabels   = map[string]string{
		"ALL": "Campuran SKD",
		"TWK": "TWK Cepat",
		"TIU": "TIU Cepat",
		"TKP": "TKP Cepat",
		"SKB": "SKB Cepat",
	}
)

func generateDuelCode(length int) string {
	b := make([]byte, length)
	_, _ = rand.Read(b)
	var sb strings.Builder
	sb.Grow(length)
	for _, x := range b {
		sb.WriteByte(codeAlphabet[int(x)%len(codeAlphabet)])
	}
	return sb.String()
}

func normalizeDuelCode(raw string) string {
	s := reNonAlnumUpper.ReplaceAllString(strings.ToUpper(raw), "")
	if len(s) > 12 {
		return s[:12]
	}
	return s
}

func parseQuestionIDsJSON(raw string) []string {
	var parsed []string
	if err := json.Unmarshal([]byte(raw), &parsed); err != nil {
		return []string{}
	}
	out := make([]string, 0, len(parsed))
	for _, id := range parsed {
		if id != "" {
			out = append(out, id)
		}
	}
	return out
}

func parseAnswersJSON(raw string) map[string]string {
	var parsed map[string]any
	if err := json.Unmarshal([]byte(raw), &parsed); err != nil || parsed == nil {
		return map[string]string{}
	}
	out := make(map[string]string, len(parsed))
	for k, v := range parsed {
		if s, ok := v.(string); ok && s != "" {
			out[k] = s
		}
	}
	return out
}

func shuffleStrings(items []string) []string {
	arr := make([]string, len(items))
	copy(arr, items)
	for i := len(arr) - 1; i > 0; i-- {
		n, _ := rand.Int(rand.Reader, big.NewInt(int64(i+1)))
		j := int(n.Int64())
		arr[i], arr[j] = arr[j], arr[i]
	}
	return arr
}

func (h *Handler) sampleCandidateIDs(subtestCodes []string, lockedPkgs, lockedQs map[string]bool, exclude []string, takeCount int) []string {
	if takeCount <= 0 || len(subtestCodes) == 0 {
		return nil
	}
	excl := make(map[string]bool, len(exclude))
	for _, id := range exclude {
		excl[id] = true
	}
	ph := make([]string, len(subtestCodes))
	args := make([]any, len(subtestCodes))
	for i, c := range subtestCodes {
		ph[i] = "?"
		args[i] = c
	}
	rows, err := h.db.Query(`
		SELECT q.id, q.packageId
		FROM Question q
		JOIN ExamPackage p ON p.id = q.packageId
		JOIN Topic t ON t.id = q.topicId
		JOIN Subtest s ON s.id = t.subtestId
		WHERE p.isPublished = 1 AND p.type != 'SKD' AND s.code IN (`+strings.Join(ph, ",")+`)
		LIMIT 400
	`, args...)
	if err != nil {
		return nil
	}
	defer rows.Close()

	pool := make([]string, 0, 320)
	for rows.Next() {
		var id, pkgID string
		if rows.Scan(&id, &pkgID) != nil {
			continue
		}
		if lockedPkgs[pkgID] || lockedQs[id] || excl[id] {
			continue
		}
		pool = append(pool, id)
		if len(pool) >= 320 {
			break
		}
	}
	shuffled := shuffleStrings(pool)
	if len(shuffled) > takeCount {
		return shuffled[:takeCount]
	}
	return shuffled
}

func (h *Handler) pickDuelQuestionIDs(userID string, isAdmin bool, subtestFilter string, questionCount int) []string {
	var lockedPkgs, lockedQs map[string]bool
	if !isAdmin {
		lockedPkgs, lockedQs = examapi.GetLockedQuestionFilters(h.db, userID)
	}
	if subtestFilter != "ALL" {
		return h.sampleCandidateIDs([]string{subtestFilter}, lockedPkgs, lockedQs, nil, questionCount)
	}
	twkTarget := maxInt(1, int(math.Floor(float64(questionCount)*0.3+0.5)))
	tiuTarget := maxInt(1, int(math.Floor(float64(questionCount)*0.35+0.5)))
	tkpTarget := maxInt(1, questionCount-twkTarget-tiuTarget)

	picked := make([]string, 0, questionCount)
	picked = append(picked, h.sampleCandidateIDs([]string{"TWK"}, lockedPkgs, lockedQs, nil, twkTarget)...)
	picked = append(picked, h.sampleCandidateIDs([]string{"TIU"}, lockedPkgs, lockedQs, nil, tiuTarget)...)
	picked = append(picked, h.sampleCandidateIDs([]string{"TKP"}, lockedPkgs, lockedQs, nil, tkpTarget)...)

	if len(picked) < questionCount {
		fb := h.sampleCandidateIDs([]string{"TWK", "TIU", "TKP"}, lockedPkgs, lockedQs, picked, questionCount-len(picked))
		picked = append(picked, fb...)
	}
	picked = shuffleStrings(picked)
	if len(picked) > questionCount {
		picked = picked[:questionCount]
	}
	return picked
}

type loadedDuelOpt struct {
	ID          string
	Label       string
	Content     string
	ScoreWeight int
}

type loadedDuelQ struct {
	ID          string
	PackageID   string
	SubtestCode string
	TopicName   string
	SourceNote  string
	Content     string
	Explanation string
	Options     []loadedDuelOpt
}

func (h *Handler) loadOrderedDuelQuestions(questionIDs []string) []loadedDuelQ {
	if len(questionIDs) == 0 {
		return []loadedDuelQ{}
	}
	ph := make([]string, len(questionIDs))
	args := make([]any, len(questionIDs))
	for i, id := range questionIDs {
		ph[i] = "?"
		args[i] = id
	}
	rows, err := h.db.Query(`
		SELECT q.id, q.packageId, s.code, t.name, q.sourceNote, q.content, q.explanation
		FROM Question q
		JOIN Topic t ON t.id = q.topicId
		JOIN Subtest s ON s.id = t.subtestId
		WHERE q.id IN (`+strings.Join(ph, ",")+`)
	`, args...)
	if err != nil {
		return []loadedDuelQ{}
	}
	byID := make(map[string]*loadedDuelQ, len(questionIDs))
	for rows.Next() {
		q := &loadedDuelQ{Options: []loadedDuelOpt{}}
		if rows.Scan(&q.ID, &q.PackageID, &q.SubtestCode, &q.TopicName, &q.SourceNote, &q.Content, &q.Explanation) == nil {
			byID[q.ID] = q
		}
	}
	rows.Close()

	if oRows, err := h.db.Query(`SELECT id, questionId, label, content, scoreWeight FROM Option WHERE questionId IN (`+strings.Join(ph, ",")+`) ORDER BY label ASC`, args...); err == nil {
		defer oRows.Close()
		for oRows.Next() {
			var o loadedDuelOpt
			var qID string
			if oRows.Scan(&o.ID, &qID, &o.Label, &o.Content, &o.ScoreWeight) == nil {
				if q, ok := byID[qID]; ok {
					q.Options = append(q.Options, o)
				}
			}
		}
	}

	out := make([]loadedDuelQ, 0, len(questionIDs))
	for _, id := range questionIDs {
		if q, ok := byID[id]; ok {
			out = append(out, *q)
		}
	}
	return out
}

func evaluateDuelAnswers(questions []loadedDuelQ, answers map[string]string) (score, maxScore, correctCount int) {
	for _, q := range questions {
		qMax := 5
		for _, o := range q.Options {
			if o.ScoreWeight > qMax {
				qMax = o.ScoreWeight
			}
		}
		maxScore += qMax
		optID := answers[q.ID]
		if optID == "" {
			continue
		}
		for _, o := range q.Options {
			if o.ID == optID {
				score += o.ScoreWeight
				if o.ScoreWeight == qMax {
					correctCount++
				}
				break
			}
		}
	}
	return
}

func resolveDuelWinner(hostID string, opponentID *string, hScore, hCorrect, hElapsed, oScore, oCorrect, oElapsed int) string {
	if opponentID == nil || *opponentID == "" {
		return hostID
	}
	if hScore != oScore {
		if hScore > oScore {
			return hostID
		}
		return *opponentID
	}
	if hCorrect != oCorrect {
		if hCorrect > oCorrect {
			return hostID
		}
		return *opponentID
	}
	if hElapsed != oElapsed {
		if hElapsed < oElapsed {
			return hostID
		}
		return *opponentID
	}
	return "DRAW"
}

type duelRoomRecord struct {
	id                    string
	code                  string
	hostID                string
	hostName              string
	hostTargetInstansi    *string
	opponentID            *string
	opponentName          *string
	opponentTargetInst    *string
	subtestFilter         string
	questionCount         int
	durationSec           int
	questionIdsJSON       string
	status                string
	countdownStartAt      db.PrismaTime
	startedAt             db.PrismaTime
	expiresAt             db.PrismaTime
	hostAnswersJSON       string
	hostAnsweredCount     int
	hostScore             int
	hostMaxScore          int
	hostCorrectCount      int
	hostFinishedAt        db.PrismaTime
	hostElapsedSec        *int
	opponentAnswersJSON   string
	opponentAnsweredCount int
	opponentScore         int
	opponentMaxScore      int
	opponentCorrectCount  int
	opponentFinishedAt    db.PrismaTime
	opponentElapsedSec    *int
	winnerID              *string
	rematchCode           *string
}

func (h *Handler) getDuelRoomByCode(code string) *duelRoomRecord {
	clean := normalizeDuelCode(code)
	if clean == "" {
		return nil
	}
	var (
		r          duelRoomRecord
		hInst      sql.NullString
		oID, oName sql.NullString
		oInst      sql.NullString
		hEl, oEl   sql.NullInt64
		win, rem   sql.NullString
	)
	err := h.db.QueryRow(`
		SELECT d.id, d.code, d.hostId, hu.name, hu.targetInstansi,
		       d.opponentId, ou.name, ou.targetInstansi,
		       d.subtestFilter, d.questionCount, d.durationSec, d.questionIdsJson, d.status,
		       d.countdownStartAt, d.startedAt, d.expiresAt,
		       d.hostAnswersJson, d.hostAnsweredCount, d.hostScore, d.hostMaxScore, d.hostCorrectCount, d.hostFinishedAt, d.hostElapsedSec,
		       d.opponentAnswersJson, d.opponentAnsweredCount, d.opponentScore, d.opponentMaxScore, d.opponentCorrectCount, d.opponentFinishedAt, d.opponentElapsedSec,
		       d.winnerId, d.rematchCode
		FROM DuelRoom d
		JOIN User hu ON hu.id = d.hostId
		LEFT JOIN User ou ON ou.id = d.opponentId
		WHERE d.code = ?
	`, clean).Scan(
		&r.id, &r.code, &r.hostID, &r.hostName, &hInst,
		&oID, &oName, &oInst,
		&r.subtestFilter, &r.questionCount, &r.durationSec, &r.questionIdsJSON, &r.status,
		&r.countdownStartAt, &r.startedAt, &r.expiresAt,
		&r.hostAnswersJSON, &r.hostAnsweredCount, &r.hostScore, &r.hostMaxScore, &r.hostCorrectCount, &r.hostFinishedAt, &hEl,
		&r.opponentAnswersJSON, &r.opponentAnsweredCount, &r.opponentScore, &r.opponentMaxScore, &r.opponentCorrectCount, &r.opponentFinishedAt, &oEl,
		&win, &rem,
	)
	if err != nil {
		return nil
	}
	if hInst.Valid {
		s := hInst.String
		r.hostTargetInstansi = &s
	}
	if oID.Valid {
		s := oID.String
		r.opponentID = &s
	}
	if oName.Valid {
		s := oName.String
		r.opponentName = &s
	}
	if oInst.Valid {
		s := oInst.String
		r.opponentTargetInst = &s
	}
	if hEl.Valid {
		v := int(hEl.Int64)
		r.hostElapsedSec = &v
	}
	if oEl.Valid {
		v := int(oEl.Int64)
		r.opponentElapsedSec = &v
	}
	if win.Valid {
		s := win.String
		r.winnerID = &s
	}
	if rem.Valid {
		s := rem.String
		r.rematchCode = &s
	}
	return &r
}

func (h *Handler) reconcileDuelRoom(room *duelRoomRecord) *duelRoomRecord {
	nowMs := time.Now().UnixMilli()

	if room.status == "COUNTDOWN" && room.countdownStartAt.Valid {
		if nowMs >= room.countdownStartAt.Time.UnixMilli()+duelCountdownMs {
			expMs := nowMs + int64(room.durationSec)*1000
			_, _ = h.db.Exec(`
				UPDATE DuelRoom SET status = 'IN_PROGRESS', startedAt = ?, expiresAt = ?, updatedAt = ?
				WHERE id = ? AND status = 'COUNTDOWN'
			`, nowMs, expMs, nowMs, room.id)
			if refreshed := h.getDuelRoomByCode(room.code); refreshed != nil {
				return refreshed
			}
		}
		return room
	}

	if room.status == "IN_PROGRESS" {
		isExpired := room.expiresAt.Valid && nowMs >= room.expiresAt.Time.UnixMilli()
		bothFinished := room.hostFinishedAt.Valid && room.opponentFinishedAt.Valid
		if !isExpired && !bothFinished {
			return room
		}

		qs := h.loadOrderedDuelQuestions(parseQuestionIDsJSON(room.questionIdsJSON))
		hScore, hMax, hCorrect := room.hostScore, room.hostMaxScore, room.hostCorrectCount
		hFinMs := int64(0)
		if room.hostFinishedAt.Valid {
			hFinMs = room.hostFinishedAt.Time.UnixMilli()
		}
		hEl := room.durationSec
		if room.hostElapsedSec != nil {
			hEl = *room.hostElapsedSec
		}
		if !room.hostFinishedAt.Valid {
			hScore, hMax, hCorrect = evaluateDuelAnswers(qs, parseAnswersJSON(room.hostAnswersJSON))
			if room.expiresAt.Valid {
				hFinMs = room.expiresAt.Time.UnixMilli()
			} else {
				hFinMs = nowMs
			}
			hEl = room.durationSec
		}

		oScore, oMax, oCorrect := room.opponentScore, room.opponentMaxScore, room.opponentCorrectCount
		var oFinMs *int64
		if room.opponentFinishedAt.Valid {
			v := room.opponentFinishedAt.Time.UnixMilli()
			oFinMs = &v
		}
		oEl := room.durationSec
		if room.opponentElapsedSec != nil {
			oEl = *room.opponentElapsedSec
		}
		if room.opponentID != nil && !room.opponentFinishedAt.Valid {
			oScore, oMax, oCorrect = evaluateDuelAnswers(qs, parseAnswersJSON(room.opponentAnswersJSON))
			fin := nowMs
			if room.expiresAt.Valid {
				fin = room.expiresAt.Time.UnixMilli()
			}
			oFinMs = &fin
			oEl = room.durationSec
		}

		winnerID := resolveDuelWinner(room.hostID, room.opponentID, hScore, hCorrect, hEl, oScore, oCorrect, oEl)
		_, _ = h.db.Exec(`
			UPDATE DuelRoom
			SET status = 'COMPLETED',
			    hostScore = ?, hostMaxScore = ?, hostCorrectCount = ?, hostFinishedAt = ?, hostElapsedSec = ?,
			    opponentScore = ?, opponentMaxScore = ?, opponentCorrectCount = ?, opponentFinishedAt = ?, opponentElapsedSec = ?,
			    winnerId = ?, updatedAt = ?
			WHERE id = ? AND status = 'IN_PROGRESS'
		`, hScore, hMax, hCorrect, hFinMs, hEl, oScore, oMax, oCorrect, oFinMs, oEl, winnerID, nowMs, room.id)
		if refreshed := h.getDuelRoomByCode(room.code); refreshed != nil {
			return refreshed
		}
	}
	return room
}

func (h *Handler) lockDuelUser(code, userID string) func() {
	return h.lockKey("duel:" + normalizeDuelCode(code) + ":" + userID)
}

func (h *Handler) buildDuelStateDTO(room *duelRoomRecord, viewerUserID string, viewerIsAdmin bool) map[string]any {
	nowMs := time.Now().UnixMilli()
	isHost := viewerUserID == room.hostID
	isOpponent := room.opponentID != nil && viewerUserID == *room.opponentID
	viewerRole := "SPECTATOR"
	if isHost {
		viewerRole = "HOST"
	} else if isOpponent {
		viewerRole = "OPPONENT"
	}

	revealSecrets := room.status == "COMPLETED"
	showQuestions := (isHost || isOpponent) && (room.status == "IN_PROGRESS" || room.status == "COMPLETED")

	questions := []map[string]any{}
	if showQuestions {
		rawQs := h.loadOrderedDuelQuestions(parseQuestionIDsJSON(room.questionIdsJSON))
		var lockedPkgs, lockedQs map[string]bool
		if revealSecrets && !viewerIsAdmin {
			lockedPkgs, lockedQs = examapi.GetLockedQuestionFilters(h.db, viewerUserID)
		}
		for _, q := range rawQs {
			canReveal := revealSecrets && !lockedPkgs[q.PackageID] && !lockedQs[q.ID]
			opts := make([]map[string]any, len(q.Options))
			for j, o := range q.Options {
				om := map[string]any{"id": o.ID, "label": o.Label, "content": o.Content}
				if canReveal {
					om["scoreWeight"] = o.ScoreWeight
				}
				opts[j] = om
			}
			qm := map[string]any{
				"id":          q.ID,
				"subtestCode": q.SubtestCode,
				"topicName":   q.TopicName,
				"sourceNote":  q.SourceNote,
				"content":     q.Content,
				"options":     opts,
			}
			if canReveal {
				qm["explanation"] = q.Explanation
			}
			questions = append(questions, qm)
		}
	}

	hostAnswers := parseAnswersJSON(room.hostAnswersJSON)
	oppAnswers := parseAnswersJSON(room.opponentAnswersJSON)
	myAnswers := map[string]string{}
	if isHost {
		myAnswers = hostAnswers
	} else if isOpponent {
		myAnswers = oppAnswers
	}

	isParticipantOrAdmin := isHost || isOpponent || viewerIsAdmin
	showHostName := isParticipantOrAdmin || room.status == "WAITING"

	canSeeHostScore := isParticipantOrAdmin && (room.status == "COMPLETED" || (isHost && room.hostFinishedAt.Valid))
	canSeeOppScore := isParticipantOrAdmin && (room.status == "COMPLETED" || (isOpponent && room.opponentFinishedAt.Valid))

	countdownRemMs := int64(0)
	if room.status == "COUNTDOWN" && room.countdownStartAt.Valid {
		countdownRemMs = room.countdownStartAt.Time.UnixMilli() + duelCountdownMs - nowMs
		if countdownRemMs < 0 {
			countdownRemMs = 0
		}
	}

	remainingSec := 0
	if room.status == "IN_PROGRESS" && room.expiresAt.Valid {
		rem := int(math.Ceil(float64(room.expiresAt.Time.UnixMilli()-nowMs) / 1000.0))
		if rem > 0 {
			remainingSec = rem
		}
	} else if room.status == "WAITING" || room.status == "COUNTDOWN" {
		remainingSec = room.durationSec
	}

	var hostScore, hostMaxScore, hostCorrect, hostElapsed any
	if canSeeHostScore {
		hostScore = room.hostScore
		hostMaxScore = room.hostMaxScore
		hostCorrect = room.hostCorrectCount
		hostElapsed = room.hostElapsedSec
	}

	var oppDTO any
	if room.opponentID != nil && room.opponentName != nil {
		var oScore, oMaxScore, oCorrect, oElapsed any
		if canSeeOppScore {
			oScore = room.opponentScore
			oMaxScore = room.opponentMaxScore
			oCorrect = room.opponentCorrectCount
			oElapsed = room.opponentElapsedSec
		}
		oppID := ""
		oppName := "Peserta 2"
		var oppInst any
		oppAnswered := 0
		if isParticipantOrAdmin {
			oppID = *room.opponentID
			oppName = *room.opponentName
			oppInst = room.opponentTargetInst
			oppAnswered = room.opponentAnsweredCount
		}
		oppDTO = map[string]any{
			"id":             oppID,
			"name":           oppName,
			"targetInstansi": oppInst,
			"answeredCount":  oppAnswered,
			"finished":       room.opponentFinishedAt.Valid,
			"score":          oScore,
			"maxScore":       oMaxScore,
			"correctCount":   oCorrect,
			"elapsedSec":     oElapsed,
		}
	}

	var oppAnsDTO any
	if room.status == "COMPLETED" {
		if isHost {
			oppAnsDTO = oppAnswers
		} else if isOpponent {
			oppAnsDTO = hostAnswers
		}
	}

	var rematch any
	if isHost || isOpponent {
		rematch = room.rematchCode
	}

	label := duelSubLabels[room.subtestFilter]
	if label == "" {
		label = room.subtestFilter
	}

	var winnerDTO any
	hostID := ""
	hostName := "Peserta 1"
	var hostInst any
	hostAnswered := 0
	if showHostName {
		hostName = room.hostName
	}
	if isParticipantOrAdmin {
		winnerDTO = room.winnerID
		hostID = room.hostID
		hostInst = room.hostTargetInstansi
		hostAnswered = room.hostAnsweredCount
	}

	return map[string]any{
		"code":                 room.code,
		"status":               room.status,
		"subtestFilter":        room.subtestFilter,
		"subtestLabel":         label,
		"questionCount":        room.questionCount,
		"durationSec":          room.durationSec,
		"serverNowMs":          nowMs,
		"countdownRemainingMs": countdownRemMs,
		"remainingSec":         remainingSec,
		"viewerRole":           viewerRole,
		"winnerId":             winnerDTO,
		"rematchCode":          rematch,
		"host": map[string]any{
			"id":             hostID,
			"name":           hostName,
			"targetInstansi": hostInst,
			"answeredCount":  hostAnswered,
			"finished":       room.hostFinishedAt.Valid,
			"score":          hostScore,
			"maxScore":       hostMaxScore,
			"correctCount":   hostCorrect,
			"elapsedSec":     hostElapsed,
		},
		"opponent":        oppDTO,
		"myAnswers":       myAnswers,
		"opponentAnswers": oppAnsDTO,
		"questions":       questions,
	}
}

func (h *Handler) createDuelRoomForUser(userID string, isAdmin bool, subtestFilter string, questionCount, durationSec int) (string, int, string) {
	qIDs := h.pickDuelQuestionIDs(userID, isAdmin, subtestFilter, questionCount)
	if len(qIDs) == 0 {
		return "", http.StatusNotFound, "Belum ada soal tersedia untuk kategori duel tersebut."
	}
	qJSON, _ := json.Marshal(qIDs)
	nowMs := db.NowMillis()
	for i := 0; i < 8; i++ {
		code := generateDuelCode(6)
		_, err := h.db.Exec(`
			INSERT INTO DuelRoom (id, code, hostId, subtestFilter, questionCount, durationSec, questionIdsJson, status, hostAnswersJson, opponentAnswersJson, createdAt, updatedAt)
			VALUES (?, ?, ?, ?, ?, ?, ?, 'WAITING', '{}', '{}', ?, ?)
		`, db.NewID(), code, userID, subtestFilter, len(qIDs), durationSec, string(qJSON), nowMs, nowMs)
		if err == nil {
			return code, http.StatusCreated, ""
		}
	}
	return "", http.StatusInternalServerError, "Gagal menghasilkan kode room unik. Coba lagi."
}

func (h *Handler) handleDuels(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
			return
		}
		rate := ratelimit.Check("duel:list:user:"+user.ID, 60, 60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak permintaan riwayat duel. Coba sebentar lagi.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}
		rows, err := h.db.Query(`
			SELECT d.code, d.status, d.subtestFilter, d.questionCount, d.durationSec,
			       d.hostId, hu.name, ou.name, d.hostScore, d.opponentScore, d.winnerId, d.createdAt
			FROM DuelRoom d
			JOIN User hu ON hu.id = d.hostId
			LEFT JOIN User ou ON ou.id = d.opponentId
			WHERE d.hostId = ? OR d.opponentId = ?
			ORDER BY d.createdAt DESC LIMIT 15
		`, user.ID, user.ID)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memuat riwayat duel.")
			return
		}
		defer rows.Close()

		rooms := []map[string]any{}
		totalCompleted, wins, draws := 0, 0, 0
		for rows.Next() {
			var code, status, subFilter, hostID, hostName string
			var oppName, winnerID sql.NullString
			var qCount, durSec, hScore, oScore int
			var ct db.PrismaTime
			if rows.Scan(&code, &status, &subFilter, &qCount, &durSec, &hostID, &hostName, &oppName, &hScore, &oScore, &winnerID, &ct) != nil {
				continue
			}
			var oppPtr, winPtr *string
			if oppName.Valid {
				s := oppName.String
				oppPtr = &s
			}
			if winnerID.Valid {
				s := winnerID.String
				winPtr = &s
			}
			if status == "COMPLETED" {
				totalCompleted++
				if winnerID.Valid && winnerID.String == user.ID {
					wins++
				} else if winnerID.Valid && winnerID.String == "DRAW" {
					draws++
				}
			}
			rooms = append(rooms, map[string]any{
				"code":          code,
				"status":        status,
				"subtestFilter": subFilter,
				"questionCount": qCount,
				"durationSec":   durSec,
				"hostId":        hostID,
				"hostName":      hostName,
				"opponentName":  oppPtr,
				"hostScore":     hScore,
				"opponentScore": oScore,
				"winnerId":      winPtr,
				"createdAt":     ct.ISOString(),
			})
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"stats": map[string]int{
				"totalCompleted": totalCompleted,
				"wins":           wins,
				"draws":          draws,
				"losses":         totalCompleted - wins - draws,
			},
			"rooms": rooms,
		}, nil)

	case http.MethodPost:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
			return
		}
		rate := ratelimit.Check("duel:create:user:"+user.ID, 15, 10*60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu sering membuat room duel. Tunggu sebentar ya.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}
		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal membuat room duel.")
			return
		}
		sub := strings.ToUpper(strField(body, "subtestFilter"))
		if !duelSubtests[sub] {
			sub = "ALL"
		}
		qCount := 10
		if f, ok := body["questionCount"].(float64); ok && duelCounts[int(f)] {
			qCount = int(f)
		}
		durSec := 300
		if f, ok := body["durationSec"].(float64); ok && duelDurations[int(f)] {
			durSec = int(f)
		}
		code, st, errMsg := h.createDuelRoomForUser(user.ID, user.Role == "ADMIN", sub, qCount, durSec)
		if errMsg != "" {
			httpx.WriteError(w, h.sec, st, errMsg)
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusCreated, map[string]string{"code": code}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) handleDuelByCode(w http.ResponseWriter, r *http.Request) {
	code := r.PathValue("code")
	switch r.Method {
	case http.MethodGet:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
			return
		}
		rate := ratelimit.Check("duel:get:user:"+user.ID, 90, 60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak polling room duel.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}
		rawRoom := h.getDuelRoomByCode(code)
		if rawRoom == nil {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Room duel tidak ditemukan.")
			return
		}
		room := h.reconcileDuelRoom(rawRoom)
		httpx.WriteJSON(w, h.sec, http.StatusOK, h.buildDuelStateDTO(room, user.ID, user.Role == "ADMIN"), nil)

	case http.MethodDelete:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
			return
		}
		rate := ratelimit.Check("duel:del:user:"+user.ID, 20, 5*60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak permintaan pembatalan room.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}
		res, err := h.db.Exec(`
			UPDATE DuelRoom SET status = 'CANCELLED', updatedAt = ?
			WHERE code = ? AND hostId = ? AND status = 'WAITING'
		`, db.NowMillis(), normalizeDuelCode(code), user.ID)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusConflict, "Room tidak dapat dibatalkan (mungkin sudah dimulai atau bukan milikmu).")
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			httpx.WriteError(w, h.sec, http.StatusConflict, "Room tidak dapat dibatalkan (mungkin sudah dimulai atau bukan milikmu).")
			return
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) handleDuelJoin(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}
	rate := ratelimit.Check("duel:join:user:"+user.ID, 30, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu sering mencoba gabung room. Coba lagi sebentar.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	room := h.getDuelRoomByCode(r.PathValue("code"))
	if room == nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Kode room tidak ditemukan.")
		return
	}
	if room.hostID == user.ID || (room.opponentID != nil && *room.opponentID == user.ID) {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "alreadyParticipant": true}, nil)
		return
	}
	if room.status != "WAITING" {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Duel sudah dimulai atau sudah berakhir.")
		return
	}
	if room.opponentID != nil {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Room sudah penuh (2 pemain sudah terisi).")
		return
	}

	res, err := h.db.Exec(`
		UPDATE DuelRoom SET opponentId = ?, updatedAt = ?
		WHERE id = ? AND status = 'WAITING' AND opponentId IS NULL
	`, user.ID, db.NowMillis(), room.id)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Room baru saja diisi peserta lain atau sudah dimulai.")
		return
	}
	if n, _ := res.RowsAffected(); n == 0 {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Room baru saja diisi peserta lain atau sudah dimulai.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)
}

func (h *Handler) handleDuelStart(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}
	rate := ratelimit.Check("duel:start:user:"+user.ID, 20, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan memulai duel. Tunggu sebentar.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}
	room := h.getDuelRoomByCode(r.PathValue("code"))
	if room == nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Room duel tidak ditemukan.")
		return
	}
	if room.hostID != user.ID {
		httpx.WriteError(w, h.sec, http.StatusForbidden, "Hanya pembuat room yang bisa memulai duel.")
		return
	}
	if room.opponentID == nil {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Tunggu lawan bergabung dulu sebelum mulai.")
		return
	}
	if room.status != "WAITING" {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "status": room.status}, nil)
		return
	}

	nowMs := db.NowMillis()
	res, err := h.db.Exec(`
		UPDATE DuelRoom SET status = 'COUNTDOWN', countdownStartAt = ?, updatedAt = ?
		WHERE id = ? AND hostId = ? AND status = 'WAITING' AND opponentId IS NOT NULL
	`, nowMs, nowMs, room.id, user.ID)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Duel gagal dimulai. Refresh sebentar.")
		return
	}
	if n, _ := res.RowsAffected(); n == 0 {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Duel gagal dimulai. Refresh sebentar.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)
}

func (h *Handler) handleDuelAnswer(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPatch {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Unauthorized")
		return
	}
	if !ratelimit.Check("duel:ans:user:"+user.ID, 120, 60*1000).Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu cepat mengirim jawaban.")
		return
	}
	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Payload tidak valid.")
		return
	}
	questionID := strField(body, "questionId")
	optionID := strField(body, "optionId")
	code := r.PathValue("code")

	unlock := h.lockDuelUser(code, user.ID)
	defer unlock()

	rawRoom := h.getDuelRoomByCode(code)
	if rawRoom == nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Room tidak ditemukan.")
		return
	}
	room := h.reconcileDuelRoom(rawRoom)
	isHost := room.hostID == user.ID
	isOpponent := room.opponentID != nil && *room.opponentID == user.ID
	if !isHost && !isOpponent {
		httpx.WriteError(w, h.sec, http.StatusForbidden, "Bukan peserta duel ini.")
		return
	}
	if room.status != "IN_PROGRESS" {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Duel sedang tidak berjalan.")
		return
	}
	if (isHost && room.hostFinishedAt.Valid) || (isOpponent && room.opponentFinishedAt.Valid) {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Kamu sudah mengumpulkan jawaban.")
		return
	}

	validQIDs := parseQuestionIDsJSON(room.questionIdsJSON)
	inRoom := false
	for _, id := range validQIDs {
		if id == questionID {
			inRoom = true
			break
		}
	}
	if !inRoom {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Soal tidak termasuk dalam room duel ini.")
		return
	}

	var optExists string
	if err := h.db.QueryRow(`SELECT id FROM Option WHERE id = ? AND questionId = ?`, optionID, questionID).Scan(&optExists); err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Pilihan jawaban tidak valid.")
		return
	}

	rawAns := room.opponentAnswersJSON
	if isHost {
		rawAns = room.hostAnswersJSON
	}
	curAns := parseAnswersJSON(rawAns)
	curAns[questionID] = optionID
	answeredCount := 0
	for _, qid := range validQIDs {
		if curAns[qid] != "" {
			answeredCount++
		}
	}
	serialized, _ := json.Marshal(curAns)

	var res sql.Result
	var err error
	if isHost {
		res, err = h.db.Exec(`
			UPDATE DuelRoom SET hostAnswersJson = ?, hostAnsweredCount = ?, updatedAt = ?
			WHERE id = ? AND status = 'IN_PROGRESS' AND hostFinishedAt IS NULL
		`, string(serialized), answeredCount, db.NowMillis(), room.id)
	} else {
		res, err = h.db.Exec(`
			UPDATE DuelRoom SET opponentAnswersJson = ?, opponentAnsweredCount = ?, updatedAt = ?
			WHERE id = ? AND status = 'IN_PROGRESS' AND opponentFinishedAt IS NULL
		`, string(serialized), answeredCount, db.NowMillis(), room.id)
	}
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan jawaban.")
		return
	}
	if n, _ := res.RowsAffected(); n == 0 {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Duel sudah selesai atau jawaban sudah dikumpulkan.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "answeredCount": answeredCount}, nil)
}

func (h *Handler) handleDuelSubmit(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}
	rate := ratelimit.Check("duel:submit:user:"+user.ID, 20, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan submit duel. Tunggu sebentar.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	var body map[string]any
	_ = httpx.DecodeJSON(r, &body)
	submittedMap := map[string]string{}
	if body != nil {
		if rawAns, ok := body["answers"].(map[string]any); ok {
			for k, v := range rawAns {
				if s, ok := v.(string); ok {
					submittedMap[k] = s
				}
			}
		}
	}

	code := r.PathValue("code")
	unlock := h.lockDuelUser(code, user.ID)
	defer unlock()

	rawRoom := h.getDuelRoomByCode(code)
	if rawRoom == nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Room duel tidak ditemukan.")
		return
	}
	room := h.reconcileDuelRoom(rawRoom)
	isHost := room.hostID == user.ID
	isOpponent := room.opponentID != nil && *room.opponentID == user.ID
	if !isHost && !isOpponent {
		httpx.WriteError(w, h.sec, http.StatusForbidden, "Kamu bukan peserta duel ini.")
		return
	}

	if room.status == "COMPLETED" || (isHost && room.hostFinishedAt.Valid) || (isOpponent && room.opponentFinishedAt.Valid) {
		httpx.WriteJSON(w, h.sec, http.StatusOK, h.buildDuelStateDTO(room, user.ID, user.Role == "ADMIN"), nil)
		return
	}
	if room.status != "IN_PROGRESS" {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Duel belum dimulai.")
		return
	}

	qIDs := parseQuestionIDsJSON(room.questionIdsJSON)
	qs := h.loadOrderedDuelQuestions(qIDs)
	validOpts := make(map[string]map[string]bool, len(qs))
	for _, q := range qs {
		m := make(map[string]bool, len(q.Options))
		for _, o := range q.Options {
			m[o.ID] = true
		}
		validOpts[q.ID] = m
	}

	existing := parseAnswersJSON(room.opponentAnswersJSON)
	if isHost {
		existing = parseAnswersJSON(room.hostAnswersJSON)
	}
	for qid, oid := range submittedMap {
		if validOpts[qid][oid] {
			existing[qid] = oid
		}
	}

	answeredCount := 0
	for _, qid := range qIDs {
		if existing[qid] != "" {
			answeredCount++
		}
	}
	score, maxScore, correctCount := evaluateDuelAnswers(qs, existing)
	now := time.Now()
	nowMs := now.UnixMilli()
	startMs := nowMs
	if room.startedAt.Valid {
		startMs = room.startedAt.Time.UnixMilli()
	}
	elapsedSec := int(math.Floor(float64(nowMs-startMs)/1000.0 + 0.5))
	if elapsedSec < 1 {
		elapsedSec = 1
	}
	if elapsedSec > room.durationSec {
		elapsedSec = room.durationSec
	}

	ansBytes, _ := json.Marshal(existing)
	var res sql.Result
	var err error
	if isHost {
		res, err = h.db.Exec(`
			UPDATE DuelRoom
			SET hostAnswersJson = ?, hostAnsweredCount = ?, hostScore = ?, hostMaxScore = ?, hostCorrectCount = ?, hostFinishedAt = ?, hostElapsedSec = ?, updatedAt = ?
			WHERE id = ? AND status = 'IN_PROGRESS' AND hostFinishedAt IS NULL
		`, string(ansBytes), answeredCount, score, maxScore, correctCount, nowMs, elapsedSec, nowMs, room.id)
	} else {
		res, err = h.db.Exec(`
			UPDATE DuelRoom
			SET opponentAnswersJson = ?, opponentAnsweredCount = ?, opponentScore = ?, opponentMaxScore = ?, opponentCorrectCount = ?, opponentFinishedAt = ?, opponentElapsedSec = ?, updatedAt = ?
			WHERE id = ? AND status = 'IN_PROGRESS' AND opponentFinishedAt IS NULL
		`, string(ansBytes), answeredCount, score, maxScore, correctCount, nowMs, elapsedSec, nowMs, room.id)
	}
	if err == nil {
		if n, _ := res.RowsAffected(); n > 0 && answeredCount > 0 {
			mins := int(math.Ceil(float64(elapsedSec) / 60.0))
			if mins < 1 {
				mins = 1
			}
			examapi.UpsertStudyActivity(h.db, user.ID, db.WIBDateKey(now), answeredCount, mins)
		}
	}

	if refreshed := h.getDuelRoomByCode(room.code); refreshed != nil {
		room = h.reconcileDuelRoom(refreshed)
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, h.buildDuelStateDTO(room, user.ID, user.Role == "ADMIN"), nil)
}

func (h *Handler) handleDuelRematch(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}
	if !ratelimit.Check("duel:rematch:user:"+user.ID, 12, 5*60*1000).Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu sering membuat rematch.")
		return
	}
	room := h.getDuelRoomByCode(r.PathValue("code"))
	if room == nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Room tidak ditemukan.")
		return
	}
	if room.hostID != user.ID && (room.opponentID == nil || *room.opponentID != user.ID) {
		httpx.WriteError(w, h.sec, http.StatusForbidden, "Hanya peserta duel yang bisa mengajak rematch.")
		return
	}
	if room.status != "COMPLETED" {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Duel belum selesai.")
		return
	}
	if room.rematchCode != nil && *room.rematchCode != "" {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]string{"code": *room.rematchCode}, nil)
		return
	}

	newCode, st, errMsg := h.createDuelRoomForUser(user.ID, user.Role == "ADMIN", room.subtestFilter, room.questionCount, room.durationSec)
	if errMsg != "" {
		httpx.WriteError(w, h.sec, st, errMsg)
		return
	}
	res, err := h.db.Exec(`UPDATE DuelRoom SET rematchCode = ?, updatedAt = ? WHERE id = ? AND rematchCode IS NULL`,
		newCode, db.NowMillis(), room.id)
	var affected int64
	if err == nil && res != nil {
		affected, _ = res.RowsAffected()
	}
	if affected == 0 {
		_, _ = h.db.Exec(`DELETE FROM DuelRoom WHERE code = ? AND hostId = ? AND status = 'WAITING' AND opponentId IS NULL`, newCode, user.ID)
	}
	var finalCode sql.NullString
	_ = h.db.QueryRow(`SELECT rematchCode FROM DuelRoom WHERE id = ?`, room.id).Scan(&finalCode)
	if finalCode.Valid && finalCode.String != "" {
		newCode = finalCode.String
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]string{"code": newCode}, nil)
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}
