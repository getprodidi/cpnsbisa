package socialapi

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"math"
	"net/http"
	"sort"
	"strconv"
	"strings"
	"time"

	"next/internal/db"
	"next/internal/examapi"
	"next/internal/httpx"
	"next/internal/moderation"
	"next/internal/ratelimit"
)

var (
	studyRoomCounts     = map[int]bool{10: true, 15: true, 20: true, 30: true}
	studyRoomDurations  = map[int]bool{300: true, 600: true, 900: true, 1200: true}
	studyRoomCapacities = map[int]bool{5: true, 10: true, 15: true, 20: true}
)

type studyRoomParticipantRow struct {
	id            string
	roomID        string
	userID        string
	userName      string
	answersJSON   string
	answeredCount int
	score         int
	maxScore      int
	correctCount  int
	finishedAt    db.PrismaTime
	elapsedSec    *int
	joinedAt      db.PrismaTime
}

type studyRoomRow struct {
	id              string
	code            string
	title           string
	hostID          string
	hostName        string
	subtestFilter   string
	questionCount   int
	durationSec     int
	maxParticipants int
	questionIdsJSON string
	status          string
	startedAt       db.PrismaTime
	expiresAt       db.PrismaTime
	participants    []studyRoomParticipantRow
}

func (h *Handler) generateUniqueStudyRoomCode() string {
	for i := 0; i < 8; i++ {
		code := "G" + generateDuelCode(5)
		var exists string
		if err := h.db.QueryRow(`SELECT id FROM StudyRoom WHERE code = ?`, code).Scan(&exists); err != nil {
			return code
		}
	}
	return "G" + generateDuelCode(7)
}

func (h *Handler) loadStudyRoomByID(roomID string) *studyRoomRow {
	var r studyRoomRow
	err := h.db.QueryRow(`
		SELECT r.id, r.code, r.title, r.hostId, u.name, r.subtestFilter, r.questionCount,
		       r.durationSec, r.maxParticipants, r.questionIdsJson, r.status, r.startedAt, r.expiresAt
		FROM StudyRoom r
		JOIN User u ON u.id = r.hostId
		WHERE r.id = ?
	`, roomID).Scan(
		&r.id, &r.code, &r.title, &r.hostID, &r.hostName, &r.subtestFilter, &r.questionCount,
		&r.durationSec, &r.maxParticipants, &r.questionIdsJSON, &r.status, &r.startedAt, &r.expiresAt,
	)
	if err != nil {
		return nil
	}
	rows, err := h.db.Query(`
		SELECT p.id, p.roomId, p.userId, u.name, p.answersJson, p.answeredCount, p.score, p.maxScore,
		       p.correctCount, p.finishedAt, p.elapsedSec, p.joinedAt
		FROM StudyRoomParticipant p
		JOIN User u ON u.id = p.userId
		WHERE p.roomId = ?
		ORDER BY p.joinedAt ASC
	`, roomID)
	if err == nil {
		defer rows.Close()
		for rows.Next() {
			var p studyRoomParticipantRow
			var el sql.NullInt64
			if rows.Scan(&p.id, &p.roomID, &p.userID, &p.userName, &p.answersJSON, &p.answeredCount,
				&p.score, &p.maxScore, &p.correctCount, &p.finishedAt, &el, &p.joinedAt) == nil {
				if el.Valid {
					v := int(el.Int64)
					p.elapsedSec = &v
				}
				r.participants = append(r.participants, p)
			}
		}
	}
	return &r
}

func (h *Handler) syncStudyRoomLifecycle(roomID string) *studyRoomRow {
	room := h.loadStudyRoomByID(roomID)
	if room == nil {
		return nil
	}
	nowMs := time.Now().UnixMilli()

	if room.status == "WAITING" && room.expiresAt.Valid && room.expiresAt.Time.UnixMilli() < nowMs {
		_, _ = h.db.Exec(`UPDATE StudyRoom SET status = 'EXPIRED', updatedAt = ? WHERE id = ? AND status = 'WAITING'`, nowMs, room.id)
		return h.loadStudyRoomByID(room.id)
	}

	if room.status == "IN_PROGRESS" && room.startedAt.Valid {
		deadlineMs := room.startedAt.Time.UnixMilli() + int64(room.durationSec)*1000
		isExpired := nowMs >= deadlineMs
		allFinished := len(room.participants) > 0
		for _, p := range room.participants {
			if !p.finishedAt.Valid {
				allFinished = false
				break
			}
		}
		if isExpired || allFinished {
			qs := h.loadOrderedDuelQuestions(parseQuestionIDsJSON(room.questionIdsJSON))
			endCapMs := nowMs
			if deadlineMs < endCapMs {
				endCapMs = deadlineMs
			}
			for _, p := range room.participants {
				if !p.finishedAt.Valid {
					answers := parseAnswersJSON(p.answersJSON)
					score, maxScore, correctCount := evaluateDuelAnswers(qs, answers)
					el := int(math.Floor(float64(endCapMs-room.startedAt.Time.UnixMilli())/1000.0 + 0.5))
					if el < 1 {
						el = 1
					}
					if el > room.durationSec {
						el = room.durationSec
					}
					_, _ = h.db.Exec(`
						UPDATE StudyRoomParticipant
						SET score = ?, maxScore = ?, correctCount = ?, answeredCount = ?, elapsedSec = ?, finishedAt = ?
						WHERE id = ? AND finishedAt IS NULL
					`, score, maxScore, correctCount, len(answers), el, endCapMs, p.id)
				}
			}
			_, _ = h.db.Exec(`UPDATE StudyRoom SET status = 'COMPLETED', updatedAt = ? WHERE id = ? AND status = 'IN_PROGRESS'`, nowMs, room.id)
			return h.loadStudyRoomByID(room.id)
		}
	}
	return room
}

func (h *Handler) handleStudyRooms(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan masuk untuk melihat ruang mabar.")
			return
		}
		rate := ratelimit.Check("studyroom:list:"+user.ID, 60, 60*1000)
		if !rate.Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
				"Terlalu banyak permintaan daftar ruang.",
				map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
			return
		}

		rows, err := h.db.Query(`
			SELECT r.code, r.title, r.status, r.subtestFilter, r.questionCount, r.durationSec,
			       r.maxParticipants, r.hostId, hu.name, r.createdAt,
			       p.score, p.maxScore, p.finishedAt,
			       (SELECT COUNT(*) FROM StudyRoomParticipant sp WHERE sp.roomId = r.id)
			FROM StudyRoomParticipant p
			JOIN StudyRoom r ON r.id = p.roomId
			JOIN User hu ON hu.id = r.hostId
			WHERE p.userId = ?
			ORDER BY p.joinedAt DESC
			LIMIT 20
		`, user.ID)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memuat daftar ruang mabar.")
			return
		}
		defer rows.Close()

		rooms := []map[string]any{}
		for rows.Next() {
			var code, title, status, subFilter, hostID, hostName string
			var qCount, durSec, maxPart, myScore, maxScore, partCount int
			var createdAt, finishedAt db.PrismaTime
			if rows.Scan(&code, &title, &status, &subFilter, &qCount, &durSec, &maxPart, &hostID, &hostName, &createdAt, &myScore, &maxScore, &finishedAt, &partCount) != nil {
				continue
			}
			if maxScore == 0 {
				maxScore = qCount * 5
			}
			rooms = append(rooms, map[string]any{
				"code":             code,
				"title":            title,
				"status":           status,
				"subtestFilter":    subFilter,
				"questionCount":    qCount,
				"durationSec":      durSec,
				"maxParticipants":  maxPart,
				"participantCount": partCount,
				"hostName":         hostName,
				"isHost":           hostID == user.ID,
				"myScore":          myScore,
				"maxScore":         maxScore,
				"finished":         finishedAt.Valid,
				"createdAtIso":     createdAt.ISOString(),
			})
		}
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"rooms": rooms}, nil)

	case http.MethodPost:
		user := h.auth.GetSessionUser(r)
		if user == nil {
			httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan masuk untuk membuat ruang mabar.")
			return
		}
		if !ratelimit.Check("studyroom:create:"+user.ID, 12, 10*60*1000).Allowed {
			httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak ruang dibuat. Tunggu beberapa menit sebelum membuat lagi.")
			return
		}

		var body map[string]any
		if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal membuat ruang belajar grup.")
			return
		}

		rawTitle := strings.TrimSpace(moderation.StripUnsafeControlChars(strField(body, "title")))
		title := sliceCap(rawTitle, 64)
		if title == "" {
			title = "Ruang Mabar CPNS 2026"
		} else {
			cleanedTitle, modErr := moderation.CheckModerationPolicy(title, user.Role == "ADMIN")
			if modErr != "" {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, modErr)
				return
			}
			title = sliceCap(cleanedTitle, 64)
		}
		sub := strField(body, "subtestFilter")
		if !duelSubtests[sub] {
			sub = "ALL"
		}
		qCount := 15
		if f, ok := body["questionCount"].(float64); ok && studyRoomCounts[int(f)] {
			qCount = int(f)
		}
		durSec := 600
		if f, ok := body["durationSec"].(float64); ok && studyRoomDurations[int(f)] {
			durSec = int(f)
		}
		maxPart := 10
		if f, ok := body["maxParticipants"].(float64); ok && studyRoomCapacities[int(f)] {
			maxPart = int(f)
		}

		qIDs := h.pickDuelQuestionIDs(user.ID, user.Role == "ADMIN", sub, qCount)
		if len(qIDs) == 0 {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Bank soal latihan belum mencukupi untuk subtes yang dipilih.")
			return
		}

		code := h.generateUniqueStudyRoomCode()
		nowMs := db.NowMillis()
		expiresMs := nowMs + 6*60*60*1000
		roomID := db.NewID()
		qJSON, _ := json.Marshal(qIDs)

		tx, err := h.db.Begin()
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal membuat ruang belajar grup.")
			return
		}
		_, err1 := tx.Exec(`
			INSERT INTO StudyRoom (id, code, title, hostId, subtestFilter, questionCount, durationSec, maxParticipants, questionIdsJson, status, expiresAt, createdAt, updatedAt)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'WAITING', ?, ?, ?)
		`, roomID, code, title, user.ID, sub, len(qIDs), durSec, maxPart, string(qJSON), expiresMs, nowMs, nowMs)
		_, err2 := tx.Exec(`
			INSERT INTO StudyRoomParticipant (id, roomId, userId, answersJson, joinedAt)
			VALUES (?, ?, ?, '{}', ?)
		`, db.NewID(), roomID, user.ID, nowMs)
		if err1 != nil || err2 != nil {
			_ = tx.Rollback()
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal membuat ruang belajar grup.")
			return
		}
		if err := tx.Commit(); err != nil {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Gagal membuat ruang belajar grup.")
			return
		}

		httpx.WriteJSON(w, h.sec, http.StatusCreated, map[string]string{"code": code, "id": roomID}, nil)

	default:
		httpx.WriteMethodNotAllowed(w, h.sec)
	}
}

func (h *Handler) handleStudyRoomByCode(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan masuk untuk mengakses ruang mabar.")
		return
	}
	ip := ratelimit.GetRateLimitIP(r)
	rate := ratelimit.Check("studyroom:get:"+user.ID+":"+ip, 90, 60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan ke ruang mabar. Coba sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	code := normalizeDuelCode(r.PathValue("code"))
	if code == "" {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Kode ruang mabar tidak ditemukan.")
		return
	}
	var roomID string
	if err := h.db.QueryRow(`SELECT id FROM StudyRoom WHERE code = ?`, code).Scan(&roomID); err != nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Kode ruang mabar tidak ditemukan.")
		return
	}
	room := h.syncStudyRoomLifecycle(roomID)
	if room == nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Kode ruang mabar tidak ditemukan.")
		return
	}

	var myRow *studyRoomParticipantRow
	for i := range room.participants {
		if room.participants[i].userID == user.ID {
			myRow = &room.participants[i]
			break
		}
	}
	isParticipant := myRow != nil
	isHost := room.hostID == user.ID
	canJoin := !isParticipant && room.status == "WAITING" && len(room.participants) < room.maxParticipants

	remainingSec := room.durationSec
	if room.status == "IN_PROGRESS" && room.startedAt.Valid {
		endMs := room.startedAt.Time.UnixMilli() + int64(room.durationSec)*1000
		rem := int(math.Ceil(float64(endMs-time.Now().UnixMilli()) / 1000.0))
		if rem < 0 {
			rem = 0
		}
		remainingSec = rem
	} else if room.status == "COMPLETED" || room.status == "EXPIRED" {
		remainingSec = 0
	}

	sortedParts := make([]studyRoomParticipantRow, len(room.participants))
	copy(sortedParts, room.participants)
	sort.SliceStable(sortedParts, func(i, j int) bool {
		a, b := sortedParts[i], sortedParts[j]
		aDone := a.finishedAt.Valid
		bDone := b.finishedAt.Valid
		if room.status == "COMPLETED" || (aDone && bDone) {
			if a.score != b.score {
				return a.score > b.score
			}
			if a.correctCount != b.correctCount {
				return a.correctCount > b.correctCount
			}
			aEl, bEl := math.MaxInt, math.MaxInt
			if a.elapsedSec != nil {
				aEl = *a.elapsedSec
			}
			if b.elapsedSec != nil {
				bEl = *b.elapsedSec
			}
			if aEl != bEl {
				return aEl < bEl
			}
		}
		if aDone != bDone {
			return aDone
		}
		if a.answeredCount != b.answeredCount {
			return a.answeredCount > b.answeredCount
		}
		return a.joinedAt.Time.UnixMilli() < b.joinedAt.Time.UnixMilli()
	})

	participants := []map[string]any{}
	if isParticipant {
		for idx, p := range sortedParts {
			sc, cc := 0, 0
			if p.finishedAt.Valid || room.status == "COMPLETED" {
				sc = p.score
				cc = p.correctCount
			}
			maxSc := p.maxScore
			if maxSc == 0 {
				maxSc = room.questionCount * 5
			}
			el := 0
			if p.elapsedSec != nil {
				el = *p.elapsedSec
			}
			participants = append(participants, map[string]any{
				"userId":        p.userID,
				"name":          p.userName,
				"isHost":        p.userID == room.hostID,
				"isMe":          p.userID == user.ID,
				"answeredCount": p.answeredCount,
				"finished":      p.finishedAt.Valid,
				"score":         sc,
				"maxScore":      maxSc,
				"correctCount":  cc,
				"elapsedSec":    el,
				"rank":          idx + 1,
			})
		}
	}

	questions := []map[string]any{}
	if isParticipant && (room.status == "IN_PROGRESS" || room.status == "COMPLETED") {
		loaded := h.loadOrderedDuelQuestions(parseQuestionIDsJSON(room.questionIdsJSON))
		reveal := room.status == "COMPLETED"
		var lockedPkgs, lockedQs map[string]bool
		if reveal && user.Role != "ADMIN" {
			lockedPkgs, lockedQs = examapi.GetLockedQuestionFilters(h.db, user.ID)
		}
		for _, q := range loaded {
			canReveal := reveal && !lockedPkgs[q.PackageID] && !lockedQs[q.ID]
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
				"content":     q.Content,
				"topicName":   q.TopicName,
				"subtestCode": q.SubtestCode,
				"options":     opts,
			}
			if canReveal {
				qm["explanation"] = q.Explanation
			}
			questions = append(questions, qm)
		}
	}

	var myPart any
	if myRow != nil {
		maxSc := myRow.maxScore
		if maxSc == 0 {
			maxSc = room.questionCount * 5
		}
		el := 0
		if myRow.elapsedSec != nil {
			el = *myRow.elapsedSec
		}
		myPart = map[string]any{
			"finished":     myRow.finishedAt.Valid,
			"score":        myRow.score,
			"maxScore":     maxSc,
			"correctCount": myRow.correctCount,
			"elapsedSec":   el,
			"answers":      parseAnswersJSON(myRow.answersJSON),
		}
	}

	label := duelSubLabels[room.subtestFilter]
	if label == "" {
		label = room.subtestFilter
	}

	exposedHostID := room.hostID
	exposedHostName := room.hostName
	if !isParticipant && room.status != "WAITING" {
		exposedHostID = ""
		exposedHostName = "Host Ruang"
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"id":               room.id,
		"code":             room.code,
		"title":            room.title,
		"status":           room.status,
		"subtestFilter":    room.subtestFilter,
		"subtestLabel":     label,
		"questionCount":    room.questionCount,
		"durationSec":      room.durationSec,
		"maxParticipants":  room.maxParticipants,
		"participantCount": len(room.participants),
		"hostId":           exposedHostID,
		"hostName":         exposedHostName,
		"isHost":           isHost,
		"isParticipant":    isParticipant,
		"canJoin":          canJoin,
		"remainingSec":     remainingSec,
		"startedAtIso":     room.startedAt.ISOStringPtr(),
		"participants":     participants,
		"myParticipant":    myPart,
		"questions":        questions,
	}, nil)
}

func (h *Handler) handleStudyRoomJoin(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan masuk untuk bergabung ke ruang mabar.")
		return
	}
	rate := ratelimit.Check("studyroom:join:"+user.ID, 20, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak percobaan bergabung ruang. Coba lagi sebentar.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}
	code := normalizeDuelCode(r.PathValue("code"))
	if code == "" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Kode ruang tidak valid.")
		return
	}
	var roomID string
	if err := h.db.QueryRow(`SELECT id FROM StudyRoom WHERE code = ?`, code).Scan(&roomID); err != nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Kode ruang mabar tidak ditemukan.")
		return
	}
	unlockRoom := h.lockKey("studyroom-join:" + code)
	defer unlockRoom()

	synced := h.syncStudyRoomLifecycle(roomID)
	if synced == nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Ruang mabar tidak tersedia.")
		return
	}
	for _, p := range synced.participants {
		if p.userID == user.ID {
			httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "code": synced.code}, nil)
			return
		}
	}

	tx, err := h.db.Begin()
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal bergabung ke ruang mabar.")
		return
	}
	var curStatus string
	var curMax, curCount int
	if err := tx.QueryRow(`
		SELECT status, maxParticipants,
		       (SELECT COUNT(*) FROM StudyRoomParticipant sp WHERE sp.roomId = StudyRoom.id)
		FROM StudyRoom WHERE id = ?
	`, synced.id).Scan(&curStatus, &curMax, &curCount); err != nil {
		_ = tx.Rollback()
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Ruang mabar tidak tersedia.")
		return
	}
	if curStatus != "WAITING" {
		_ = tx.Rollback()
		httpx.WriteError(w, h.sec, http.StatusConflict, "Ruang ini sudah dimulai atau selesai, sehingga tidak dapat dimasuki peserta baru.")
		return
	}
	if curCount >= curMax {
		_ = tx.Rollback()
		httpx.WriteError(w, h.sec, http.StatusConflict, fmt.Sprintf("Ruang sudah penuh (maksimal %d peserta).", curMax))
		return
	}

	if _, err := tx.Exec(`
		INSERT OR IGNORE INTO StudyRoomParticipant (id, roomId, userId, answersJson, joinedAt)
		VALUES (?, ?, ?, '{}', ?)
	`, db.NewID(), synced.id, user.ID, db.NowMillis()); err != nil {
		_ = tx.Rollback()
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal bergabung ke ruang mabar.")
		return
	}
	if err := tx.Commit(); err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal bergabung ke ruang mabar.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "code": synced.code}, nil)
}

func (h *Handler) handleStudyRoomStart(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan masuk terlebih dahulu.")
		return
	}
	rate := ratelimit.Check("studyroom:start:"+user.ID, 15, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan memulai ruang.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}
	code := normalizeDuelCode(r.PathValue("code"))
	unlockRoom := h.lockKey("studyroom-join:" + code)
	defer unlockRoom()

	var roomID string
	if err := h.db.QueryRow(`SELECT id FROM StudyRoom WHERE code = ?`, code).Scan(&roomID); err != nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Ruang mabar tidak ditemukan.")
		return
	}
	synced := h.syncStudyRoomLifecycle(roomID)
	if synced == nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Ruang tidak ditemukan.")
		return
	}
	if synced.hostID != user.ID {
		httpx.WriteError(w, h.sec, http.StatusForbidden, "Hanya pembuat ruang (host) yang dapat memulai sesi.")
		return
	}
	nowMs := db.NowMillis()
	res, err := h.db.Exec(`
		UPDATE StudyRoom SET status = 'IN_PROGRESS', startedAt = ?, updatedAt = ?
		WHERE id = ? AND hostId = ? AND status = 'WAITING'
	`, nowMs, nowMs, synced.id, user.ID)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Sesi ruang mabar sudah berjalan atau selesai.")
		return
	}
	if n, _ := res.RowsAffected(); n == 0 {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Sesi ruang mabar sudah berjalan atau selesai.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, nil)
}

func (h *Handler) handleStudyRoomAnswer(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan masuk terlebih dahulu.")
		return
	}
	rate := ratelimit.Check("studyroom:answer:"+user.ID, 120, 60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak perubahan jawaban per menit.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}
	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format permintaan jawaban tidak valid.")
		return
	}
	code := normalizeDuelCode(r.PathValue("code"))
	unlock := h.lockKey("studyroom-ans:" + code + ":" + user.ID)
	defer unlock()

	var roomID string
	if err := h.db.QueryRow(`SELECT id FROM StudyRoom WHERE code = ?`, code).Scan(&roomID); err != nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Ruang mabar tidak ditemukan.")
		return
	}
	synced := h.syncStudyRoomLifecycle(roomID)
	if synced == nil || synced.status != "IN_PROGRESS" {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Sesi sudah selesai atau belum dimulai.")
		return
	}
	var part *studyRoomParticipantRow
	for i := range synced.participants {
		if synced.participants[i].userID == user.ID {
			part = &synced.participants[i]
			break
		}
	}
	if part == nil {
		httpx.WriteError(w, h.sec, http.StatusForbidden, "Kamu bukan peserta di ruang ini.")
		return
	}
	if part.finishedAt.Valid {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Jawabanmu sudah dikumpulkan.")
		return
	}

	questionID := strField(body, "questionId")
	optionID := strField(body, "optionId")
	if len(questionID) > 64 || len(optionID) > 64 || questionID == "" || optionID == "" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Soal atau opsi jawaban tidak valid.")
		return
	}
	allowed := false
	for _, qid := range parseQuestionIDsJSON(synced.questionIdsJSON) {
		if qid == questionID {
			allowed = true
			break
		}
	}
	if !allowed {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Soal atau opsi jawaban tidak valid.")
		return
	}
	var optExists string
	if err := h.db.QueryRow(`SELECT id FROM Option WHERE id = ? AND questionId = ?`, optionID, questionID).Scan(&optExists); err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Opsi jawaban tidak cocok dengan soal.")
		return
	}

	curAns := parseAnswersJSON(part.answersJSON)
	curAns[questionID] = optionID
	ansBytes, _ := json.Marshal(curAns)
	res, err := h.db.Exec(`UPDATE StudyRoomParticipant SET answersJson = ?, answeredCount = ? WHERE id = ? AND finishedAt IS NULL`,
		string(ansBytes), len(curAns), part.id)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan jawaban.")
		return
	}
	if n, _ := res.RowsAffected(); n == 0 {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Jawabanmu sudah dikumpulkan.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"ok": true, "answeredCount": len(curAns)}, nil)
}

func (h *Handler) handleStudyRoomSubmit(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan masuk terlebih dahulu.")
		return
	}
	rate := ratelimit.Check("studyroom:submit:"+user.ID, 20, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak pengiriman ruang mabar.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}
	code := normalizeDuelCode(r.PathValue("code"))
	unlock := h.lockKey("studyroom-ans:" + code + ":" + user.ID)
	defer unlock()

	var roomID string
	if err := h.db.QueryRow(`SELECT id FROM StudyRoom WHERE code = ?`, code).Scan(&roomID); err != nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Ruang mabar tidak ditemukan.")
		return
	}
	synced := h.syncStudyRoomLifecycle(roomID)
	if synced == nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Ruang tidak ditemukan.")
		return
	}
	var part *studyRoomParticipantRow
	for i := range synced.participants {
		if synced.participants[i].userID == user.ID {
			part = &synced.participants[i]
			break
		}
	}
	if part == nil {
		httpx.WriteError(w, h.sec, http.StatusForbidden, "Kamu bukan peserta di ruang ini.")
		return
	}
	if part.finishedAt.Valid {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"ok":       true,
			"score":    part.score,
			"maxScore": part.maxScore,
		}, nil)
		return
	}
	if synced.status != "IN_PROGRESS" || !synced.startedAt.Valid {
		httpx.WriteError(w, h.sec, http.StatusConflict, "Sesi belum dimulai atau sudah berakhir.")
		return
	}

	qs := h.loadOrderedDuelQuestions(parseQuestionIDsJSON(synced.questionIdsJSON))
	answers := parseAnswersJSON(part.answersJSON)
	score, maxScore, correctCount := evaluateDuelAnswers(qs, answers)
	nowMs := time.Now().UnixMilli()
	elapsedSec := int(math.Floor(float64(nowMs-synced.startedAt.Time.UnixMilli())/1000.0 + 0.5))
	if elapsedSec < 1 {
		elapsedSec = 1
	}
	if elapsedSec > synced.durationSec {
		elapsedSec = synced.durationSec
	}

	_, _ = h.db.Exec(`
		UPDATE StudyRoomParticipant
		SET score = ?, maxScore = ?, correctCount = ?, answeredCount = ?, elapsedSec = ?, finishedAt = ?
		WHERE id = ? AND finishedAt IS NULL
	`, score, maxScore, correctCount, len(answers), elapsedSec, nowMs, part.id)

	h.syncStudyRoomLifecycle(synced.id)

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"ok":           true,
		"score":        score,
		"maxScore":     maxScore,
		"correctCount": correctCount,
		"elapsedSec":   elapsedSec,
	}, nil)
}
