package adminapi

import (
	"bytes"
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

func TestSanitizeSafeHrefHardening(t *testing.T) {
	rejected := []string{
		"",
		"javascript:alert(1)",
		"http://cpnsbisa.com/tryout",
		"//evil.com/phish",
		"/.//evil.com",
		"/foo\\bar",
		"https://cpnsbisa.com@evil.com/phish",
		"https://user:pass@cpnsbisa.com/",
		"https://127.0.0.1/admin",
		"https://169.254.169.254/latest/meta-data",
		"https://localhost/internal",
		"https://[::1]/secret",
	}
	for _, raw := range rejected {
		if got := sanitizeSafeHref(raw); got != nil {
			t.Errorf("expected %q to be rejected, got %q", raw, *got)
		}
	}

	accepted := map[string]string{
		"/tryouts/skd":              "/tryouts/skd",
		"/formasi?q=analis#top":     "/formasi?q=analis#top",
		"https://sscasn.bkn.go.id/": "https://sscasn.bkn.go.id/",
	}
	for raw, want := range accepted {
		got := sanitizeSafeHref(raw)
		if got == nil || *got != want {
			t.Errorf("sanitizeSafeHref(%q) = %v, want %q", raw, got, want)
		}
	}
}

func TestRetentionEmailEndpointAndFailClosedSecret(t *testing.T) {
	ratelimit.ResetAll()

	// Fail closed when JWT_SECRET is empty in production
	weakSvc := auth.NewService(&config.Config{NodeEnv: "production", JWTSecret: ""}, nil)
	if _, err := weakSvc.SignDigestUnsubscribe("user-1"); err == nil {
		t.Fatalf("expected SignDigestUnsubscribe to fail closed without production JWT_SECRET")
	}

	dbPath := filepath.Join(t.TempDir(), "admin_retention_test.db")
	sqlDB, err := db.Open(dbPath)
	if err != nil {
		t.Fatalf("open db: %v", err)
	}
	t.Cleanup(func() { _ = sqlDB.Close() })

	_, err = sqlDB.Exec(`
		CREATE TABLE User (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL,
			email TEXT NOT NULL UNIQUE,
			passwordHash TEXT NOT NULL,
			role TEXT NOT NULL,
			targetInstansi TEXT,
			targetFormasiId TEXT,
			dailyTargetQuestions INTEGER NOT NULL DEFAULT 15,
			emailDigestEnabled INTEGER NOT NULL DEFAULT 1,
			emailVerifiedAt INTEGER,
			emailDigestLastSentAt INTEGER,
			sessionVersion INTEGER NOT NULL DEFAULT 1,
			createdAt INTEGER NOT NULL,
			updatedAt INTEGER NOT NULL
		);
		CREATE TABLE Formasi (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL,
			slug TEXT NOT NULL UNIQUE
		);
		CREATE TABLE ExamAttempt (
			id TEXT PRIMARY KEY,
			userId TEXT NOT NULL,
			status TEXT NOT NULL
		);
	`)
	if err != nil {
		t.Fatalf("schema: %v", err)
	}

	now := time.Now().UnixMilli()
	pwdHash := "$2a$10$abcdefghijklmnopqrstuv"
	_, err = sqlDB.Exec(`
		INSERT INTO User (id, name, email, passwordHash, role, emailDigestEnabled, emailVerifiedAt, createdAt, updatedAt) VALUES
			('admin-1', 'Admin', 'admin@cpnsbisa.com', ?, 'ADMIN', 1, ?, ?, ?),
			('user-1', 'Peserta', 'user@example.com', ?, 'USER', 1, ?, ?, ?)
	`, pwdHash, now, now, now, pwdHash, now, now, now)
	if err != nil {
		t.Fatalf("seed: %v", err)
	}

	cfg := &config.Config{
		NodeEnv:   "production",
		JWTSecret: "0123456789abcdef0123456789abcdef0123456789abcdef",
	}
	authSvc := auth.NewService(cfg, sqlDB)
	sec := httpx.BuildSecurityHeaders(cfg)
	mux := http.NewServeMux()
	NewHandler(sqlDB, authSvc, sec).Register(mux)

	// Unauthenticated POST -> 403
	reqUnauth := httptest.NewRequest(http.MethodPost, "/api/admin/retention-email", bytes.NewReader([]byte(`{"dryRun":true}`)))
	rrUnauth := httptest.NewRecorder()
	mux.ServeHTTP(rrUnauth, reqUnauth)
	if rrUnauth.Code != http.StatusForbidden {
		t.Fatalf("expected 403 unauth, got %d", rrUnauth.Code)
	}

	// Admin dryRun -> 200 with eligibleCount=2
	adminTok, err := authSvc.CreateSessionToken(auth.SessionPayload{
		UserID: "admin-1",
		Email:  "admin@cpnsbisa.com",
		Role:   "ADMIN",
		Name:   "Admin",
		PwdVer: auth.DerivePwdVersion(pwdHash),
	})
	if err != nil {
		t.Fatalf("token: %v", err)
	}
	reqDry := httptest.NewRequest(http.MethodPost, "/api/admin/retention-email", bytes.NewReader([]byte(`{"campaign":"weekly-tryout","dryRun":true}`)))
	reqDry.AddCookie(&http.Cookie{Name: auth.CookieName, Value: adminTok})
	rrDry := httptest.NewRecorder()
	mux.ServeHTTP(rrDry, reqDry)
	if rrDry.Code != http.StatusOK {
		t.Fatalf("expected 200 dryRun, got %d (%s)", rrDry.Code, rrDry.Body.String())
	}
	var parsed map[string]any
	if err := json.Unmarshal(rrDry.Body.Bytes(), &parsed); err != nil {
		t.Fatalf("decode response: %v", err)
	}
	if parsed["eligibleCount"] != float64(2) || parsed["dryRun"] != true {
		t.Fatalf("unexpected dryRun payload: %#v", parsed)
	}

	// Invalid campaign -> 400
	reqBad := httptest.NewRequest(http.MethodPost, "/api/admin/retention-email", bytes.NewReader([]byte(`{"campaign":"evil"}`)))
	reqBad.AddCookie(&http.Cookie{Name: auth.CookieName, Value: adminTok})
	rrBad := httptest.NewRecorder()
	mux.ServeHTTP(rrBad, reqBad)
	if rrBad.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 invalid campaign, got %d", rrBad.Code)
	}
}
