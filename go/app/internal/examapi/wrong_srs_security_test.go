package examapi

import (
	"bytes"
	"database/sql"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"testing"
	"time"

	"next/internal/auth"
	"next/internal/config"
	"next/internal/db"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

func setupWrongSRSTestEnv(t *testing.T) (*http.ServeMux, *sql.DB, *auth.Service, string) {
	t.Helper()
	ratelimit.ResetAll()

	dbPath := filepath.Join(t.TempDir(), "wrong_srs_test.db")
	sqlDB, err := db.Open(dbPath)
	if err != nil {
		t.Fatalf("open db: %v", err)
	}
	t.Cleanup(func() { _ = sqlDB.Close() })

	schema := `
	CREATE TABLE User (
		id TEXT PRIMARY KEY,
		name TEXT NOT NULL,
		email TEXT NOT NULL UNIQUE,
		passwordHash TEXT NOT NULL,
		role TEXT NOT NULL DEFAULT 'USER',
		targetInstansi TEXT,
		targetFormasiId TEXT,
		dailyTargetQuestions INTEGER NOT NULL DEFAULT 15,
		sessionVersion INTEGER NOT NULL DEFAULT 1,
		createdAt INTEGER NOT NULL,
		updatedAt INTEGER NOT NULL
	);
	CREATE TABLE Formasi (
		id TEXT PRIMARY KEY,
		name TEXT NOT NULL,
		slug TEXT NOT NULL UNIQUE
	);
	CREATE TABLE Subtest (
		id TEXT PRIMARY KEY,
		code TEXT NOT NULL UNIQUE,
		name TEXT NOT NULL
	);
	CREATE TABLE Topic (
		id TEXT PRIMARY KEY,
		subtestId TEXT NOT NULL,
		name TEXT NOT NULL,
		slug TEXT NOT NULL UNIQUE
	);
	CREATE TABLE ExamPackage (
		id TEXT PRIMARY KEY,
		title TEXT NOT NULL,
		slug TEXT NOT NULL UNIQUE,
		type TEXT NOT NULL,
		isPublished INTEGER NOT NULL DEFAULT 1
	);
	CREATE TABLE Question (
		id TEXT PRIMARY KEY,
		packageId TEXT NOT NULL,
		topicId TEXT NOT NULL,
		orderNumber INTEGER NOT NULL,
		content TEXT NOT NULL,
		explanation TEXT NOT NULL,
		sourceNote TEXT NOT NULL DEFAULT ''
	);
	CREATE TABLE Option (
		id TEXT PRIMARY KEY,
		questionId TEXT NOT NULL,
		label TEXT NOT NULL,
		content TEXT NOT NULL,
		scoreWeight INTEGER NOT NULL
	);
	CREATE TABLE ExamAttempt (
		id TEXT PRIMARY KEY,
		userId TEXT NOT NULL,
		packageId TEXT NOT NULL,
		status TEXT NOT NULL,
		expiresAt INTEGER NOT NULL
	);
	CREATE TABLE DuelRoom (
		id TEXT PRIMARY KEY,
		hostId TEXT NOT NULL,
		opponentId TEXT,
		status TEXT NOT NULL,
		questionIdsJson TEXT NOT NULL,
		expiresAt INTEGER
	);
	CREATE TABLE StudyRoom (
		id TEXT PRIMARY KEY,
		status TEXT NOT NULL,
		questionIdsJson TEXT NOT NULL,
		startedAt INTEGER,
		durationSec INTEGER NOT NULL DEFAULT 600
	);
	CREATE TABLE StudyRoomParticipant (
		id TEXT PRIMARY KEY,
		roomId TEXT NOT NULL,
		userId TEXT NOT NULL,
		finishedAt INTEGER
	);
	CREATE TABLE DailyQuizAttempt (
		id TEXT PRIMARY KEY,
		userId TEXT NOT NULL,
		quizDate TEXT NOT NULL
	);
	CREATE TABLE WrongQuestionSrs (
		id TEXT PRIMARY KEY,
		userId TEXT NOT NULL,
		questionId TEXT NOT NULL,
		stage INTEGER NOT NULL,
		consecutiveCorrect INTEGER NOT NULL,
		reviewCount INTEGER NOT NULL,
		nextReviewAt INTEGER NOT NULL,
		lastReviewedAt INTEGER NOT NULL,
		createdAt INTEGER NOT NULL,
		updatedAt INTEGER NOT NULL
	);
	`
	if _, err := sqlDB.Exec(schema); err != nil {
		t.Fatalf("init schema: %v", err)
	}

	now := time.Now().UnixMilli()
	pwdHash := "$2a$10$abcdefghijklmnopqrstuv"
	_, err = sqlDB.Exec(`
		INSERT INTO User (id, name, email, passwordHash, role, createdAt, updatedAt)
		VALUES ('user-1', 'Peserta Test', 'peserta@example.com', ?, 'USER', ?, ?);
		INSERT INTO Subtest (id, code, name) VALUES ('sub-twk', 'TWK', 'TWK');
		INSERT INTO Topic (id, subtestId, name, slug) VALUES ('top-1', 'sub-twk', 'Pilar Negara', 'pilar-negara');
		INSERT INTO ExamPackage (id, title, slug, type, isPublished) VALUES
			('pkg-skd', 'Tryout SKD 1', 'tryout-skd-1', 'SKD', 1),
			('pkg-draft', 'Draft SKD', 'draft-skd', 'SKD', 0);
		INSERT INTO Question (id, packageId, topicId, orderNumber, content, explanation) VALUES
			('q-skd-1', 'pkg-skd', 'top-1', 1, 'Soal SKD 1', 'Pembahasan 1'),
			('q-draft-1', 'pkg-draft', 'top-1', 1, 'Soal Draft', 'Pembahasan Draft');
		INSERT INTO Option (id, questionId, label, content, scoreWeight) VALUES
			('opt-skd-correct', 'q-skd-1', 'A', 'Benar', 5),
			('opt-draft-correct', 'q-draft-1', 'A', 'Benar', 5);
	`, pwdHash, now, now)
	if err != nil {
		t.Fatalf("seed db: %v", err)
	}

	cfg := &config.Config{
		NodeEnv:   "production",
		JWTSecret: "0123456789abcdef0123456789abcdef0123456789abcdef",
	}
	authSvc := auth.NewService(cfg, sqlDB)
	sec := httpx.BuildSecurityHeaders(cfg)
	mux := http.NewServeMux()
	NewHandler(cfg, sqlDB, authSvc, sec).Register(mux)

	tok, err := authSvc.CreateSessionToken(auth.SessionPayload{
		UserID: "user-1",
		Email:  "peserta@example.com",
		Role:   "USER",
		Name:   "Peserta Test",
		PwdVer: auth.DerivePwdVersion(pwdHash),
	})
	if err != nil {
		t.Fatalf("create token: %v", err)
	}
	return mux, sqlDB, authSvc, tok
}

func postWrongSRS(mux *http.ServeMux, token, questionID, optionID string) *httptest.ResponseRecorder {
	body, _ := json.Marshal(map[string]string{
		"questionId":       questionID,
		"selectedOptionId": optionID,
	})
	req := httptest.NewRequest(http.MethodPost, "/api/drill/wrong-srs", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	if token != "" {
		req.AddCookie(&http.Cookie{Name: auth.CookieName, Value: token})
	}
	rr := httptest.NewRecorder()
	mux.ServeHTTP(rr, req)
	return rr
}

func TestWrongSRSBlocksOracleOnLockedAndUnpublishedQuestions(t *testing.T) {
	mux, sqlDB, _, token := setupWrongSRSTestEnv(t)

	// 1. Unpublished draft package must return 404 (not reveal answer weight)
	rrDraft := postWrongSRS(mux, token, "q-draft-1", "opt-draft-correct")
	if rrDraft.Code != http.StatusNotFound {
		t.Fatalf("expected 404 for unpublished question, got %d (%s)", rrDraft.Code, rrDraft.Body.String())
	}

	// 2. Unsubmitted SKD package must return 403 (prevents pre-exam answer-key oracle)
	rrUnsubmitted := postWrongSRS(mux, token, "q-skd-1", "opt-skd-correct")
	if rrUnsubmitted.Code != http.StatusForbidden {
		t.Fatalf("expected 403 for unsubmitted SKD question, got %d (%s)", rrUnsubmitted.Code, rrUnsubmitted.Body.String())
	}

	// 3. Active IN_PROGRESS attempt must still return 403 even after a prior submission
	now := time.Now().UnixMilli()
	_, err := sqlDB.Exec(`
		INSERT INTO ExamAttempt (id, userId, packageId, status, expiresAt) VALUES
			('att-sub', 'user-1', 'pkg-skd', 'SUBMITTED', ?),
			('att-live', 'user-1', 'pkg-skd', 'IN_PROGRESS', ?)
	`, now-1000, now+3600_000)
	if err != nil {
		t.Fatalf("insert attempts: %v", err)
	}
	rrActive := postWrongSRS(mux, token, "q-skd-1", "opt-skd-correct")
	if rrActive.Code != http.StatusForbidden {
		t.Fatalf("expected 403 during active exam attempt, got %d (%s)", rrActive.Code, rrActive.Body.String())
	}

	// 3b. During the 15-second answer-submission grace window after expiresAt, lock must still hold (403)
	if _, err := sqlDB.Exec(`UPDATE ExamAttempt SET expiresAt = ? WHERE id = 'att-live'`, now-5_000); err != nil {
		t.Fatalf("set grace-window expiresAt: %v", err)
	}
	rrGrace := postWrongSRS(mux, token, "q-skd-1", "opt-skd-correct")
	if rrGrace.Code != http.StatusForbidden {
		t.Fatalf("expected 403 during 15s grace window after expiresAt, got %d (%s)", rrGrace.Code, rrGrace.Body.String())
	}

	// 4. Once active attempt is finished, Smart Review succeeds (200)
	if _, err := sqlDB.Exec(`UPDATE ExamAttempt SET status = 'SUBMITTED' WHERE id = 'att-live'`); err != nil {
		t.Fatalf("close active attempt: %v", err)
	}
	rrAllowed := postWrongSRS(mux, token, "q-skd-1", "opt-skd-correct")
	if rrAllowed.Code != http.StatusOK {
		t.Fatalf("expected 200 after submitting exam, got %d (%s)", rrAllowed.Code, rrAllowed.Body.String())
	}
}

func TestCurrentWeeklyAkbarWindowCoversFinal999MsOfSunday(t *testing.T) {
	// Sunday 2026-12-13 23:59:59.500 WIB == 2026-12-13 16:59:59.500 UTC
	sundayFinalMs := time.Date(2026, 12, 13, 16, 59, 59, 500_000_000, time.UTC)
	startMs, endMs := CurrentWeeklyAkbarWindowMs(sundayFinalMs)
	ts := sundayFinalMs.UnixMilli()
	if ts < startMs || ts > endMs {
		t.Fatalf("Sunday 23:59:59.500 WIB (%d) fell outside weekly window [%d, %d]", ts, startMs, endMs)
	}
}
