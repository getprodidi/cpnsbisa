package authapi

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"next/internal/auth"
	"next/internal/config"
	"next/internal/db"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

func TestNormalizeTargetInstansi(t *testing.T) {
	cases := []struct {
		in   string
		want string
	}{
		{"kemenkeu", "Kementerian Keuangan"},
		{"  Kementrian   Keuangan RI ", "Kementerian Keuangan"},
		{"Kemendiktisaintek", "Kementerian Pendidikan Tinggi, Sains, dan Teknologi"},
		{"Kemenkumham", "Kementerian Hukum"},
		{"Kejaksaan RI", "Kejaksaan Republik Indonesia"},
		{"BKKBN", "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional"},
		{"Pemprov Jawa Barat", "Pemprov Jawa Barat"},
		{"   ", ""},
	}
	for _, tc := range cases {
		if got := normalizeTargetInstansi(tc.in); got != tc.want {
			t.Errorf("normalizeTargetInstansi(%q) = %q; want %q", tc.in, got, tc.want)
		}
	}
}

func TestPassword72ByteRejection(t *testing.T) {
	h := &Handler{sec: httpx.SecurityHeaders{}}

	longASCII := strings.Repeat("a", 73)
	// 25 * 3-byte UTF-8 runes = 75 bytes (>72) even though rune count is 25
	longUTF8 := strings.Repeat("€", 25)

	for _, pwd := range []string{longASCII, longUTF8} {
		// Register must return 400 (not 500 from bcrypt.ErrPasswordTooLong)
		regBody, _ := json.Marshal(map[string]any{
			"name":     "Peserta Uji",
			"email":    "peserta@example.com",
			"password": pwd,
		})
		req := httptest.NewRequest(http.MethodPost, "/api/auth/register", bytes.NewReader(regBody))
		req.Header.Set("Content-Type", "application/json")
		req.RemoteAddr = "198.51.100.10:12345"
		rec := httptest.NewRecorder()
		h.handleRegister(rec, req)
		if rec.Code != http.StatusBadRequest {
			t.Fatalf("register password len=%d bytes got HTTP %d, want 400: %s", len([]byte(pwd)), rec.Code, rec.Body.String())
		}

		// Login must also return 400 cleanly
		loginBody, _ := json.Marshal(map[string]any{
			"email":    "peserta@example.com",
			"password": pwd,
		})
		lreq := httptest.NewRequest(http.MethodPost, "/api/auth/login", bytes.NewReader(loginBody))
		lreq.Header.Set("Content-Type", "application/json")
		lreq.RemoteAddr = "198.51.100.11:12345"
		lrec := httptest.NewRecorder()
		h.handleLogin(lrec, lreq)
		if lrec.Code != http.StatusBadRequest {
			t.Fatalf("login password len=%d bytes got HTTP %d, want 400: %s", len([]byte(pwd)), lrec.Code, lrec.Body.String())
		}
	}
}

func TestUserSyncSanitizers(t *testing.T) {
	ids, ok := sanitizeSavedFormasiIDs([]any{
		"00261547-6a04-4ea1-adc5-eb20c1e42ddc",
		"00261547-6a04-4ea1-adc5-eb20c1e42ddc", // duplicate dropped
		"bad/id/with/slash",                    // rejected
		"ab",                                   // too short
		"valid_formasi_id_2026",
	})
	if !ok || len(ids) != 2 {
		t.Fatalf("expected 2 valid unique IDs, got ok=%v ids=%v", ok, ids)
	}

	cl, ok := sanitizeChecklistPayload(map[string]any{
		"items": []any{
			map[string]any{"id": "core-ktp", "label": "e-KTP\x00 Asli", "mandatory": true, "checked": true, "group": "core"},
			map[string]any{"id": "custom-1", "label": "Catatan", "group": "invalid-group"},
		},
		"importedMeta": map[string]any{
			"formasiId":   "abc-1234",
			"namaJabatan": "Analis",
			"instansi":    "Kementerian Hukum",
			"importedAt":  "2026-12-10T00:00:00Z",
		},
	})
	if !ok || cl == nil || len(cl.Items) != 2 {
		t.Fatalf("unexpected checklist sanitize result: ok=%v cl=%+v", ok, cl)
	}
	if cl.Items[1].Group != "custom" {
		t.Fatalf("expected invalid group fallback to custom, got %q", cl.Items[1].Group)
	}
	if strings.ContainsRune(cl.Items[0].Label, '\x00') {
		t.Fatalf("expected control char stripped from label, got %q", cl.Items[0].Label)
	}
}

func TestBuildOnboardingRedirectPreservesQueryParams(t *testing.T) {
	got := buildOnboardingRedirect("/onboarding?instansi=Kementerian+Keuangan&jabatan=Auditor")
	want := "/onboarding?instansi=Kementerian+Keuangan&jabatan=Auditor"
	if got != want {
		t.Fatalf("buildOnboardingRedirect() = %q; want %q", got, want)
	}

	gotNormal := buildOnboardingRedirect("/formasi?instansi=Kementerian+Keuangan")
	if !strings.HasPrefix(gotNormal, "/onboarding?next=") {
		t.Fatalf("expected /onboarding?next=... for non-onboarding path, got %q", gotNormal)
	}

	if gotDash := buildOnboardingRedirect("/dashboard"); gotDash != "/onboarding" {
		t.Fatalf("expected /onboarding for /dashboard, got %q", gotDash)
	}
}

type roundTripFunc func(*http.Request) (*http.Response, error)

func (fn roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) {
	return fn(r)
}

func TestHostHeaderPrefixBypassRejected(t *testing.T) {
	hProd := &Handler{
		cfg: &config.Config{NodeEnv: "production"},
		sec: httpx.SecurityHeaders{},
	}
	hDev := &Handler{
		cfg: &config.Config{NodeEnv: "development"},
		sec: httpx.SecurityHeaders{},
	}

	maliciousHosts := []string{
		"localhost.evil.com",
		"127.0.0.1.evil.com:3000",
		"[::1].evil.com",
		"cpnsbisa.com.evil.com",
		"evilcpnsbisa.com",
	}
	for _, host := range maliciousHosts {
		req := httptest.NewRequest(http.MethodGet, "/api/auth/google", nil)
		req.Host = host
		if got := hProd.resolveAppBaseURL(req); got != defaultAppBaseURL {
			t.Fatalf("prod resolveAppBaseURL(%q) = %q; want %q", host, got, defaultAppBaseURL)
		}
		if got := hProd.resolveGoogleRedirectURI(req); got != defaultAppBaseURL+"/api/auth/google/callback" {
			t.Fatalf("prod resolveGoogleRedirectURI(%q) = %q", host, got)
		}
		if got := hDev.resolveAppBaseURL(req); got != defaultAppBaseURL {
			t.Fatalf("dev prefix bypass resolveAppBaseURL(%q) = %q; want %q", host, got, defaultAppBaseURL)
		}
		if got := hDev.resolveGoogleRedirectURI(req); got != defaultAppBaseURL+"/api/auth/google/callback" {
			t.Fatalf("dev prefix bypass resolveGoogleRedirectURI(%q) = %q", host, got)
		}
	}

	devReq := httptest.NewRequest(http.MethodGet, "http://localhost:3000/api/auth/google", nil)
	devReq.Host = "localhost:3000"
	if got := hDev.resolveAppBaseURL(devReq); got != "http://localhost:3000" {
		t.Fatalf("dev exact localhost resolveAppBaseURL = %q; want http://localhost:3000", got)
	}
	if got := hProd.resolveGoogleRedirectURI(devReq); got != defaultAppBaseURL+"/api/auth/google/callback" {
		t.Fatalf("prod must ignore localhost host header, got %q", got)
	}

	badNexts := []string{
		"/.//evil.com",
		"/foo/..//evil.com",
		"/\\evil.com",
		"/api/auth/logout",
		"https://evil.com/phish",
	}
	for _, next := range badNexts {
		if got := sanitizeInternalNextPath(next); got != "/dashboard" {
			t.Fatalf("sanitizeInternalNextPath(%q) = %q; want /dashboard", next, got)
		}
	}
	if got := sanitizeInternalNextPath("/formasi?instansi=Kemenkeu"); got != "/formasi?instansi=Kemenkeu" {
		t.Fatalf("valid next path altered: %q", got)
	}
}

func TestPreATOOAuthRotationOnUnverifiedUser(t *testing.T) {
	ratelimit.ResetAll()
	t.Cleanup(ratelimit.ResetAll)

	tmpDB := filepath.Join(t.TempDir(), "oauth_test.db")
	conn, err := db.Open(tmpDB)
	if err != nil {
		t.Fatalf("db.Open: %v", err)
	}
	t.Cleanup(func() { _ = conn.Close() })

	_, err = conn.Exec(`
		CREATE TABLE User (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL,
			email TEXT NOT NULL UNIQUE,
			passwordHash TEXT NOT NULL,
			role TEXT NOT NULL DEFAULT 'USER',
			targetInstansi TEXT,
			targetFormasiId TEXT,
			dailyTargetQuestions INTEGER NOT NULL DEFAULT 20,
			registeredIp TEXT,
			lastLoginIp TEXT,
			emailVerifiedAt INTEGER,
			sessionVersion INTEGER NOT NULL DEFAULT 1,
			createdAt INTEGER NOT NULL,
			updatedAt INTEGER NOT NULL
		);
		CREATE TABLE AuthEmailToken (
			id TEXT PRIMARY KEY,
			userId TEXT NOT NULL,
			purpose TEXT NOT NULL,
			tokenHash TEXT NOT NULL,
			expiresAt INTEGER NOT NULL,
			consumedAt INTEGER,
			createdAt INTEGER NOT NULL
		);
		CREATE TABLE ExamAttempt (
			id TEXT PRIMARY KEY,
			userId TEXT NOT NULL
		);
	`)
	if err != nil {
		t.Fatalf("create schema: %v", err)
	}

	nowMs := time.Now().UnixMilli()
	attackerHash := "$2a$10$attackerKnownHashPlaceholder000000000000000000000000000"
	_, err = conn.Exec(`
		INSERT INTO User (id, name, email, passwordHash, role, dailyTargetQuestions, createdAt, updatedAt)
		VALUES ('u-unverified', 'Attacker Seed', 'victim@example.com', ?, 'USER', 20, ?, ?)
	`, attackerHash, nowMs, nowMs)
	if err != nil {
		t.Fatalf("insert unverified user: %v", err)
	}
	_, err = conn.Exec(`
		INSERT INTO AuthEmailToken (id, userId, purpose, tokenHash, expiresAt, consumedAt, createdAt)
		VALUES ('tok-1', 'u-unverified', 'RESET_PASSWORD', 'hash1', ?, NULL, ?)
	`, nowMs+3600_000, nowMs)
	if err != nil {
		t.Fatalf("insert token: %v", err)
	}

	cfg := &config.Config{
		NodeEnv:            "test",
		JWTSecret:          "cpnsbisa-unit-test-secret-0123456789abcdef0123456789",
		GoogleClientID:     "test-client-id",
		GoogleClientSecret: "test-client-secret",
	}
	sec := httpx.BuildSecurityHeaders(cfg)
	authSvc := auth.NewService(cfg, conn)
	h := NewHandler(cfg, conn, authSvc, sec)

	mockClient := &http.Client{
		Transport: roundTripFunc(func(req *http.Request) (*http.Response, error) {
			switch req.URL.String() {
			case "https://mock.google.test/token":
				return &http.Response{
					StatusCode: http.StatusOK,
					Header:     http.Header{"Content-Type": []string{"application/json"}},
					Body:       io.NopCloser(strings.NewReader(`{"access_token":"mock-access-token"}`)),
				}, nil
			case "https://mock.google.test/userinfo":
				return &http.Response{
					StatusCode: http.StatusOK,
					Header:     http.Header{"Content-Type": []string{"application/json"}},
					Body:       io.NopCloser(strings.NewReader(`{"sub":"google-sub-1","email":"victim@example.com","email_verified":true,"name":"Real Victim"}`)),
				}, nil
			default:
				return &http.Response{
					StatusCode: http.StatusNotFound,
					Body:       io.NopCloser(strings.NewReader("not found")),
				}, nil
			}
		}),
	}
	restore := SetGoogleOAuthEndpointsForTest(
		"https://mock.google.test/auth",
		"https://mock.google.test/token",
		"https://mock.google.test/userinfo",
		mockClient,
	)
	t.Cleanup(restore)

	startReq := httptest.NewRequest(http.MethodGet, "https://cpnsbisa.com/api/auth/google?from=login&next=/dashboard", nil)
	startReq.Host = "cpnsbisa.com"
	startReq.RemoteAddr = "198.51.100.5:1234"
	startRec := httptest.NewRecorder()
	h.handleGoogleStart(startRec, startReq)
	if startRec.Code != http.StatusFound {
		t.Fatalf("handleGoogleStart code=%d, want 302", startRec.Code)
	}
	locURL, err := url.Parse(startRec.Header().Get("Location"))
	if err != nil {
		t.Fatalf("parse start redirect: %v", err)
	}
	state := locURL.Query().Get("state")
	var oauthCookie *http.Cookie
	for _, c := range startRec.Result().Cookies() {
		if c.Name == googleOAuthCookieName {
			oauthCookie = c
			break
		}
	}
	if oauthCookie == nil || state == "" {
		t.Fatalf("missing OAuth state or cookie from start response")
	}

	cbReq := httptest.NewRequest(http.MethodGet, "https://cpnsbisa.com/api/auth/google/callback?state="+url.QueryEscape(state)+"&code=auth-code-1", nil)
	cbReq.Host = "cpnsbisa.com"
	cbReq.RemoteAddr = "198.51.100.5:1234"
	cbReq.AddCookie(oauthCookie)
	cbRec := httptest.NewRecorder()
	h.handleGoogleCallback(cbRec, cbReq)
	if cbRec.Code != http.StatusFound {
		t.Fatalf("handleGoogleCallback code=%d, want 302", cbRec.Code)
	}
	if errParam := cbRec.Header().Get("Location"); strings.Contains(errParam, "oauth_error=") {
		t.Fatalf("unexpected oauth_error redirect: %s", errParam)
	}

	var gotHash string
	var gotVerifiedAt *int64
	if err := conn.QueryRow(`SELECT passwordHash, emailVerifiedAt FROM User WHERE id = 'u-unverified'`).Scan(&gotHash, &gotVerifiedAt); err != nil {
		t.Fatalf("query updated user: %v", err)
	}
	if !strings.HasPrefix(gotHash, "!oauth:google:") {
		t.Fatalf("expected attacker passwordHash rotated to !oauth:google:..., got %q", gotHash)
	}
	if gotVerifiedAt == nil || *gotVerifiedAt == 0 {
		t.Fatalf("expected emailVerifiedAt populated on OAuth link")
	}

	var consumedAt *int64
	if err := conn.QueryRow(`SELECT consumedAt FROM AuthEmailToken WHERE id = 'tok-1'`).Scan(&consumedAt); err != nil {
		t.Fatalf("query token: %v", err)
	}
	if consumedAt == nil || *consumedAt == 0 {
		t.Fatalf("expected pending RESET_PASSWORD token invalidated after OAuth link")
	}
}

func TestLogoutRevokesSessionServerSide(t *testing.T) {
	tmpDB := filepath.Join(t.TempDir(), "logout_revoke.db")
	conn, err := db.Open(tmpDB)
	if err != nil {
		t.Fatalf("db.Open: %v", err)
	}
	t.Cleanup(func() { _ = conn.Close() })

	_, err = conn.Exec(`
		CREATE TABLE User (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL,
			email TEXT NOT NULL UNIQUE,
			passwordHash TEXT NOT NULL,
			role TEXT NOT NULL DEFAULT 'USER',
			targetInstansi TEXT,
			targetFormasiId TEXT,
			dailyTargetQuestions INTEGER NOT NULL DEFAULT 20,
			sessionVersion INTEGER NOT NULL DEFAULT 1,
			createdAt INTEGER NOT NULL,
			updatedAt INTEGER NOT NULL
		);
		CREATE TABLE Formasi (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL,
			slug TEXT NOT NULL UNIQUE
		);
	`)
	if err != nil {
		t.Fatalf("create schema: %v", err)
	}

	nowMs := time.Now().UnixMilli()
	pwdHash := "$2a$10$validHashPlaceholder0000000000000000000000000000000000"
	if _, err := conn.Exec(`
		INSERT INTO User (id, name, email, passwordHash, role, dailyTargetQuestions, sessionVersion, createdAt, updatedAt)
		VALUES ('u-logout', 'Test User', 'logout@example.com', ?, 'USER', 20, 1, ?, ?)
	`, pwdHash, nowMs, nowMs); err != nil {
		t.Fatalf("insert user: %v", err)
	}

	cfg := &config.Config{
		NodeEnv:   "production",
		JWTSecret: "0123456789abcdef0123456789abcdef0123456789abcdef",
	}
	authSvc := auth.NewService(cfg, conn)
	h := NewHandler(cfg, conn, authSvc, httpx.BuildSecurityHeaders(cfg))

	// Issue a valid session cookie
	loginRec := httptest.NewRecorder()
	loginReq := httptest.NewRequest(http.MethodPost, "https://cpnsbisa.com/api/auth/login", nil)
	if err := authSvc.SetSessionCookie(loginRec, loginReq, auth.SessionPayload{
		UserID: "u-logout",
		Email:  "logout@example.com",
		Role:   "USER",
		Name:   "Test User",
	}); err != nil {
		t.Fatalf("SetSessionCookie: %v", err)
	}
	var sessionCookie *http.Cookie
	for _, c := range loginRec.Result().Cookies() {
		if c.Name == auth.CookieName {
			sessionCookie = c
			break
		}
	}
	if sessionCookie == nil {
		t.Fatalf("missing session cookie")
	}

	// Pre-logout request authenticates cleanly
	checkReq := httptest.NewRequest(http.MethodGet, "https://cpnsbisa.com/api/profile", nil)
	checkReq.AddCookie(sessionCookie)
	if u := authSvc.GetSessionUser(checkReq); u == nil || u.ID != "u-logout" {
		t.Fatalf("expected valid session before logout, got %+v", u)
	}

	// Call handleLogout with that session cookie
	logoutReq := httptest.NewRequest(http.MethodPost, "https://cpnsbisa.com/api/auth/logout", nil)
	logoutReq.RemoteAddr = "198.51.100.9:4321"
	logoutReq.AddCookie(sessionCookie)
	logoutRec := httptest.NewRecorder()
	h.handleLogout(logoutRec, logoutReq)
	if logoutRec.Code != http.StatusOK {
		t.Fatalf("handleLogout status=%d, want 200", logoutRec.Code)
	}

	// Replaying the captured pre-logout cookie must now fail server-side
	replayReq := httptest.NewRequest(http.MethodGet, "https://cpnsbisa.com/api/profile", nil)
	replayReq.AddCookie(sessionCookie)
	if u := authSvc.GetSessionUser(replayReq); u != nil {
		t.Fatalf("expected revoked session after logout, got %+v", u)
	}
}
