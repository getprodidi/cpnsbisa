package examapi

import (
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"sort"
	"strconv"
	"strings"
	"time"

	"next/internal/db"
)

const MinSecondsPerQuestionForVerification = 5

type SubtestScoreSummary struct {
	Score          int  `json:"score"`
	MaxScore       int  `json:"maxScore"`
	PassingGrade   int  `json:"passingGrade"`
	Passed         bool `json:"passed"`
	CorrectCount   int  `json:"correctCount"`
	TotalQuestions int  `json:"totalQuestions"`
}

type EvalOption struct {
	ID          string
	ScoreWeight int
}

type EvalQuestion struct {
	ID          string
	SubtestCode string
	Options     []EvalOption
}

func ParsePassingGrade(jsonStr string) map[string]int {
	out := make(map[string]int)
	if jsonStr == "" {
		return out
	}
	var raw map[string]float64
	if err := json.Unmarshal([]byte(jsonStr), &raw); err == nil {
		for k, v := range raw {
			out[k] = int(v)
		}
	}
	return out
}

func EvaluateExamScores(
	questions []EvalQuestion,
	answersByQuestionID map[string]string,
	passingGrade map[string]int,
) (int, map[string]*SubtestScoreSummary, bool) {
	subtestScores := make(map[string]*SubtestScoreSummary)
	totalScore := 0

	for _, q := range questions {
		code := q.SubtestCode
		entry, ok := subtestScores[code]
		if !ok {
			entry = &SubtestScoreSummary{
				PassingGrade: passingGrade[code],
				Passed:       true,
			}
			subtestScores[code] = entry
		}

		maxWeight := 5
		for _, o := range q.Options {
			if o.ScoreWeight > maxWeight {
				maxWeight = o.ScoreWeight
			}
		}
		entry.MaxScore += maxWeight
		entry.TotalQuestions++

		if selectedID, ok := answersByQuestionID[q.ID]; ok && selectedID != "" {
			for _, o := range q.Options {
				if o.ID == selectedID {
					entry.Score += o.ScoreWeight
					totalScore += o.ScoreWeight
					if o.ScoreWeight == maxWeight {
						entry.CorrectCount++
					}
					break
				}
			}
		}
	}

	isPassed := true
	for _, entry := range subtestScores {
		entry.Passed = entry.Score >= entry.PassingGrade
		if !entry.Passed {
			isPassed = false
		}
	}

	return totalScore, subtestScores, isPassed
}

var canonicalSubtestOrder = []string{"TWK", "TIU", "TKP", "SKB"}

func categoryRank(code string) int {
	for i, c := range canonicalSubtestOrder {
		if c == code {
			return i
		}
	}
	return len(canonicalSubtestOrder)
}

func deterministicOrderKey(seed, category, questionID string) string {
	sum := sha256.Sum256([]byte(seed + ":" + category + ":" + questionID))
	return hex.EncodeToString(sum[:])
}

type ExamQuestionOption struct {
	ID          string `json:"id"`
	Label       string `json:"label"`
	Content     string `json:"content"`
	ScoreWeight int    `json:"-"`
}

type ExamQuestionFull struct {
	ID          string
	OrderNumber int
	SubtestCode string
	SubtestName string
	TopicID     string
	TopicName   string
	Content     string
	Explanation string
	SourceNote  string
	PackageID   string
	Options     []ExamQuestionOption
}

// OrderPackageQuestionsForAttempt matches src/lib/exam-order.ts exactly.
func OrderPackageQuestionsForAttempt(questions []ExamQuestionFull, attemptID, packageType string) []ExamQuestionFull {
	baseline := make([]ExamQuestionFull, len(questions))
	copy(baseline, questions)
	sort.SliceStable(baseline, func(i, j int) bool {
		return baseline[i].OrderNumber < baseline[j].OrderNumber
	})

	if strings.ToUpper(packageType) != "SKD" {
		return baseline
	}

	buckets := make(map[string][]ExamQuestionFull)
	for _, q := range baseline {
		code := strings.ToUpper(strings.TrimSpace(q.SubtestCode))
		buckets[code] = append(buckets[code], q)
	}

	cats := make([]string, 0, len(buckets))
	for k := range buckets {
		cats = append(cats, k)
	}
	sort.SliceStable(cats, func(i, j int) bool {
		ra, rb := categoryRank(cats[i]), categoryRank(cats[j])
		if ra != rb {
			return ra < rb
		}
		return cats[i] < cats[j]
	})

	ordered := make([]ExamQuestionFull, 0, len(baseline))
	for _, cat := range cats {
		items := buckets[cat]
		type keyed struct {
			item ExamQuestionFull
			key  string
		}
		ks := make([]keyed, len(items))
		for i, it := range items {
			ks[i] = keyed{item: it, key: deterministicOrderKey(attemptID, cat, it.ID)}
		}
		sort.SliceStable(ks, func(i, j int) bool {
			if ks[i].key != ks[j].key {
				return ks[i].key < ks[j].key
			}
			return ks[i].item.ID < ks[j].item.ID
		})
		for _, k := range ks {
			ordered = append(ordered, k.item)
		}
	}

	for i := range ordered {
		ordered[i].OrderNumber = i + 1
	}
	return ordered
}

// ExamAnswerGraceMs matches the 15-second answer-submission grace window enforced in handleExamAnswer.
const ExamAnswerGraceMs int64 = 15_000

// WeeklyAkbarWindow computes Mon 00:00 WIB -> Sun 23:59:59.999 WIB in UTC epoch ms.
func CurrentWeeklyAkbarWindowMs(now time.Time) (startMs int64, endMs int64) {
	const wibOffsetMs = int64(7 * 60 * 60 * 1000)
	wibNow := time.UnixMilli(now.UnixMilli() + wibOffsetMs).UTC()
	day := int(wibNow.Weekday()) // 0=Sun, 1=Mon...
	daysSinceMonday := (day + 6) % 7
	mondayWib := time.Date(wibNow.Year(), wibNow.Month(), wibNow.Day()-daysSinceMonday, 0, 0, 0, 0, time.UTC)
	startWibMs := mondayWib.UnixMilli()
	endWibMs := startWibMs + 7*24*60*60*1000 - 1
	return startWibMs - wibOffsetMs, endWibMs - wibOffsetMs
}

func fnv1a32(input string) uint32 {
	var h uint32 = 2166136261
	for _, r := range input {
		h ^= uint32(r)
		h *= 16777619
	}
	return h
}

func pickDeterministic(items []ExamQuestionFull, count int, seedKey string) []ExamQuestionFull {
	if len(items) <= count {
		return items
	}
	type scored struct {
		item   ExamQuestionFull
		weight uint32
	}
	arr := make([]scored, len(items))
	for i, it := range items {
		arr[i] = scored{item: it, weight: fnv1a32(seedKey + ":" + strconv.Itoa(i))}
	}
	sort.SliceStable(arr, func(i, j int) bool {
		return arr[i].weight < arr[j].weight
	})
	out := make([]ExamQuestionFull, count)
	for i := 0; i < count; i++ {
		out[i] = arr[i].item
	}
	return out
}

// GetDailyQuizQuestions matches src/lib/daily-quiz.ts exactly (2 TWK + 2 TIU + 1 TKP from MINI_DRILL).
func GetDailyQuizQuestions(database *sql.DB, dateISO string) ([]ExamQuestionFull, error) {
	rows, err := database.Query(`
		SELECT q.id, q.packageId, q.topicId, q.orderNumber, q.content, q.explanation, q.sourceNote,
		       t.name, s.code, s.name
		FROM Question q
		JOIN ExamPackage p ON p.id = q.packageId
		JOIN Topic t ON t.id = q.topicId
		JOIN Subtest s ON s.id = t.subtestId
		WHERE p.isPublished = 1 AND p.type = 'MINI_DRILL' AND s.code IN ('TWK', 'TIU', 'TKP')
		ORDER BY q.id ASC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	byCode := map[string][]ExamQuestionFull{
		"TWK": {},
		"TIU": {},
		"TKP": {},
	}
	seenContent := make(map[string]bool)

	for rows.Next() {
		var q ExamQuestionFull
		if err := rows.Scan(&q.ID, &q.PackageID, &q.TopicID, &q.OrderNumber, &q.Content, &q.Explanation, &q.SourceNote, &q.TopicName, &q.SubtestCode, &q.SubtestName); err != nil {
			continue
		}
		if _, ok := byCode[q.SubtestCode]; !ok {
			continue
		}
		key := strings.ToLower(strings.TrimSpace(q.Content))
		if seenContent[key] {
			continue
		}
		seenContent[key] = true
		byCode[q.SubtestCode] = append(byCode[q.SubtestCode], q)
	}

	picked := make([]ExamQuestionFull, 0, 5)
	picked = append(picked, pickDeterministic(byCode["TWK"], 2, dateISO+":TWK")...)
	picked = append(picked, pickDeterministic(byCode["TIU"], 2, dateISO+":TIU")...)
	picked = append(picked, pickDeterministic(byCode["TKP"], 1, dateISO+":TKP")...)

	if err := attachOptions(database, picked); err != nil {
		return nil, err
	}
	return picked, nil
}

func attachOptions(database *sql.DB, questions []ExamQuestionFull) error {
	if len(questions) == 0 {
		return nil
	}
	placeholders := make([]string, len(questions))
	args := make([]any, len(questions))
	idxByID := make(map[string]int, len(questions))
	for i, q := range questions {
		placeholders[i] = "?"
		args[i] = q.ID
		idxByID[q.ID] = i
		questions[i].Options = []ExamQuestionOption{}
	}
	query := `SELECT id, questionId, label, content, scoreWeight FROM Option WHERE questionId IN (` + strings.Join(placeholders, ",") + `) ORDER BY label ASC`
	rows, err := database.Query(query, args...)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var opt ExamQuestionOption
		var qID string
		if err := rows.Scan(&opt.ID, &qID, &opt.Label, &opt.Content, &opt.ScoreWeight); err != nil {
			continue
		}
		if idx, ok := idxByID[qID]; ok {
			questions[idx].Options = append(questions[idx].Options, opt)
		}
	}
	return nil
}

func parseJSONStringArray(raw string) []string {
	var arr []string
	if err := json.Unmarshal([]byte(raw), &arr); err != nil {
		return nil
	}
	return arr
}

// GetQuestionLockReason matches src/lib/question-guard.ts.
func GetQuestionLockReason(database *sql.DB, userID, questionID, packageID string) string {
	nowMs := db.NowMillis()
	examGraceCutoff := nowMs - ExamAnswerGraceMs
	if packageID == "" {
		_ = database.QueryRow(`SELECT packageId FROM Question WHERE id = ?`, questionID).Scan(&packageID)
	}
	if packageID != "" {
		var activeID string
		if err := database.QueryRow(`
			SELECT id FROM ExamAttempt
			WHERE userId = ? AND packageId = ? AND status = 'IN_PROGRESS' AND expiresAt > ?
			LIMIT 1
		`, userID, packageID, examGraceCutoff).Scan(&activeID); err == nil {
			return "ACTIVE_EXAM"
		}

		var pkgType string
		if err := database.QueryRow(`SELECT type FROM ExamPackage WHERE id = ?`, packageID).Scan(&pkgType); err == nil && pkgType == "SKD" {
			var subCount int
			_ = database.QueryRow(`SELECT COUNT(*) FROM ExamAttempt WHERE userId = ? AND packageId = ? AND status = 'SUBMITTED'`, userID, packageID).Scan(&subCount)
			if subCount == 0 {
				return "UNSUBMITTED_EXAM"
			}
		}
	}

	if rows, err := database.Query(`
		SELECT questionIdsJson, expiresAt FROM DuelRoom
		WHERE status IN ('COUNTDOWN', 'IN_PROGRESS') AND (hostId = ? OR opponentId = ?)
	`, userID, userID); err == nil {
		defer rows.Close()
		for rows.Next() {
			var qJSON string
			var exp db.PrismaTime
			if rows.Scan(&qJSON, &exp) == nil {
				if exp.Valid && exp.Time.UnixMilli() <= nowMs {
					continue
				}
				for _, id := range parseJSONStringArray(qJSON) {
					if id == questionID {
						return "ACTIVE_DUEL"
					}
				}
			}
		}
	}

	if rows, err := database.Query(`
		SELECT r.questionIdsJson, r.startedAt, r.durationSec
		FROM StudyRoom r
		JOIN StudyRoomParticipant p ON p.roomId = r.id
		WHERE r.status = 'IN_PROGRESS' AND p.userId = ? AND p.finishedAt IS NULL
	`, userID); err == nil {
		defer rows.Close()
		for rows.Next() {
			var qJSON string
			var started db.PrismaTime
			var durSec int
			if rows.Scan(&qJSON, &started, &durSec) == nil {
				if started.Valid && started.Time.UnixMilli()+int64(durSec)*1000 <= nowMs {
					continue
				}
				for _, id := range parseJSONStringArray(qJSON) {
					if id == questionID {
						return "ACTIVE_STUDY_ROOM"
					}
				}
			}
		}
	}

	todayISO := db.WIBDateKey(time.Now())
	if dailyQs, err := GetDailyQuizQuestions(database, todayISO); err == nil {
		inDaily := false
		for _, dq := range dailyQs {
			if dq.ID == questionID {
				inDaily = true
				break
			}
		}
		if inDaily {
			var daID string
			if err := database.QueryRow(`SELECT id FROM DailyQuizAttempt WHERE userId = ? AND quizDate = ?`, userID, todayISO).Scan(&daID); err != nil {
				return "UNSUBMITTED_DAILY"
			}
		}
	}

	return ""
}

// GetLockedQuestionFilters matches src/lib/question-guard.ts.
func GetLockedQuestionFilters(database *sql.DB, userID string) (lockedPkgIDs map[string]bool, lockedQIDs map[string]bool) {
	lockedPkgIDs = make(map[string]bool)
	lockedQIDs = make(map[string]bool)
	nowMs := db.NowMillis()
	examGraceCutoff := nowMs - ExamAnswerGraceMs
	todayISO := db.WIBDateKey(time.Now())

	if rows, err := database.Query(`
		SELECT packageId FROM ExamAttempt
		WHERE userId = ? AND status = 'IN_PROGRESS' AND expiresAt > ?
	`, userID, examGraceCutoff); err == nil {
		defer rows.Close()
		for rows.Next() {
			var pid string
			if rows.Scan(&pid) == nil {
				lockedPkgIDs[pid] = true
			}
		}
	}

	if rows, err := database.Query(`
		SELECT questionIdsJson, expiresAt FROM DuelRoom
		WHERE status IN ('COUNTDOWN', 'IN_PROGRESS') AND (hostId = ? OR opponentId = ?)
	`, userID, userID); err == nil {
		defer rows.Close()
		for rows.Next() {
			var qJSON string
			var exp db.PrismaTime
			if rows.Scan(&qJSON, &exp) == nil {
				if exp.Valid && exp.Time.UnixMilli() <= nowMs {
					continue
				}
				for _, id := range parseJSONStringArray(qJSON) {
					lockedQIDs[id] = true
				}
			}
		}
	}

	if rows, err := database.Query(`
		SELECT r.questionIdsJson, r.startedAt, r.durationSec
		FROM StudyRoom r
		JOIN StudyRoomParticipant p ON p.roomId = r.id
		WHERE r.status = 'IN_PROGRESS' AND p.userId = ? AND p.finishedAt IS NULL
	`, userID); err == nil {
		defer rows.Close()
		for rows.Next() {
			var qJSON string
			var started db.PrismaTime
			var durSec int
			if rows.Scan(&qJSON, &started, &durSec) == nil {
				if started.Valid && started.Time.UnixMilli()+int64(durSec)*1000 <= nowMs {
					continue
				}
				for _, id := range parseJSONStringArray(qJSON) {
					lockedQIDs[id] = true
				}
			}
		}
	}

	var daID string
	if err := database.QueryRow(`SELECT id FROM DailyQuizAttempt WHERE userId = ? AND quizDate = ?`, userID, todayISO).Scan(&daID); err != nil {
		if dailyQs, err := GetDailyQuizQuestions(database, todayISO); err == nil {
			for _, q := range dailyQs {
				lockedQIDs[q.ID] = true
			}
		}
	}

	return lockedPkgIDs, lockedQIDs
}

func UpsertStudyActivity(database *sql.DB, userID, activityDate string, addQuestions, addMinutes int) {
	_, _ = database.Exec(`
		INSERT INTO StudyActivity (id, userId, activityDate, questionsAnswered, minutesStudied)
		VALUES (?, ?, ?, ?, ?)
		ON CONFLICT(userId, activityDate) DO UPDATE SET
			questionsAnswered = questionsAnswered + excluded.questionsAnswered,
			minutesStudied = minutesStudied + excluded.minutesStudied
	`, db.NewID(), userID, activityDate, addQuestions, addMinutes)
}
