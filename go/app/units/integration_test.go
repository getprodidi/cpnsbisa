package units_test

import (
	"bytes"
	"context"
	"crypto/sha256"
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"next/internal/adminapi"
	"next/internal/aiapi"
	"next/internal/auth"
	"next/internal/authapi"
	"next/internal/casn"
	"next/internal/config"
	"next/internal/db"
	"next/internal/examapi"
	"next/internal/httpx"
	"next/internal/pdfapi"
	"next/internal/publicapi"
	"next/internal/ratelimit"
	"next/internal/security"
	"next/internal/seoapi"
	"next/internal/socialapi"
)

type testEnv struct {
	t       *testing.T
	db      *sql.DB
	handler http.Handler
	authSvc *auth.Service
}

func newTestEnv(t *testing.T) *testEnv {
	t.Helper()
	ratelimit.ResetAll()

	seedPath := filepath.Join("..", "..", "..", "prisma", "dev.seed.db")
	rawDB, err := os.ReadFile(seedPath)
	if err != nil {
		seedPath = filepath.Join("..", "..", "..", "prisma", "dev.db")
		rawDB, err = os.ReadFile(seedPath)
	}
	if err != nil {
		t.Skipf("skipping integration test: no local sqlite seed db found (%v)", err)
	}
	tmpDBPath := filepath.Join(t.TempDir(), "test.db")
	if err := os.WriteFile(tmpDBPath, rawDB, 0o600); err != nil {
		t.Fatalf("write temp db: %v", err)
	}

	conn, err := db.Open(tmpDBPath)
	if err != nil {
		t.Fatalf("open temp sqlite: %v", err)
	}
	t.Cleanup(func() { _ = conn.Close() })

	cfg := &config.Config{
		RootDir:      filepath.Join("..", "..", ".."),
		DatabasePath: tmpDBPath,
		JWTSecret:    "cpnsbisa-local-dev-secret-change-in-production-2026",
		NodeEnv:      "test",
	}
	sec := httpx.BuildSecurityHeaders(cfg)
	authSvc := auth.NewService(cfg, conn)

	mux := http.NewServeMux()
	casn.NewHandler(sec).Register(mux)
	authapi.NewHandler(cfg, conn, authSvc, sec).Register(mux)
	publicapi.NewHandler(conn, authSvc, sec).Register(mux)
	examapi.NewHandler(cfg, conn, authSvc, sec).Register(mux)
	socialapi.NewHandler(conn, authSvc, sec).Register(mux)
	aiapi.NewHandler(conn, authSvc, sec).Register(mux)
	pdfapi.NewHandler(conn, authSvc, sec).Register(mux)
	adminapi.NewHandler(conn, authSvc, sec).Register(mux)
	seoapi.NewHandler(conn, sec).Register(mux)

	return &testEnv{
		t:       t,
		db:      conn,
		handler: security.Middleware(sec, mux),
		authSvc: authSvc,
	}
}

func (e *testEnv) req(method, path string, body any, cookie *http.Cookie, headers map[string]string) *httptest.ResponseRecorder {
	e.t.Helper()
	var reader io.Reader
	if body != nil {
		b, err := json.Marshal(body)
		if err != nil {
			e.t.Fatalf("marshal body: %v", err)
		}
		reader = bytes.NewReader(b)
	}
	r := httptest.NewRequest(method, "http://localhost:3000"+path, reader)
	r.Host = "localhost:3000"
	if body != nil {
		r.Header.Set("Content-Type", "application/json")
	}
	if cookie != nil {
		r.AddCookie(cookie)
		r.Header.Set("Origin", "http://localhost:3000")
	}
	for k, v := range headers {
		r.Header.Set(k, v)
	}
	w := httptest.NewRecorder()
	e.handler.ServeHTTP(w, r)
	return w
}

func decodeMap(t *testing.T, w *httptest.ResponseRecorder) map[string]any {
	t.Helper()
	var m map[string]any
	if err := json.Unmarshal(w.Body.Bytes(), &m); err != nil {
		t.Fatalf("decode JSON (status=%d, body=%q): %v", w.Code, w.Body.String(), err)
	}
	return m
}

func extractSessionCookie(w *httptest.ResponseRecorder) *http.Cookie {
	for _, c := range w.Result().Cookies() {
		if c.Name == auth.CookieName && c.Value != "" {
			return c
		}
	}
	return nil
}

func (e *testEnv) makeCookieForEmail(email string) (*http.Cookie, string) {
	e.t.Helper()
	var id, name, role, pwdHash string
	if err := e.db.QueryRow(`SELECT id, name, role, passwordHash FROM User WHERE email = ?`, email).
		Scan(&id, &name, &role, &pwdHash); err != nil {
		e.t.Fatalf("lookup user %s: %v", email, err)
	}
	tok, err := e.authSvc.CreateSessionToken(auth.SessionPayload{
		UserID: id,
		Email:  email,
		Role:   role,
		Name:   name,
		PwdVer: auth.DerivePwdVersion(pwdHash),
	})
	if err != nil {
		e.t.Fatalf("create token: %v", err)
	}
	return &http.Cookie{Name: auth.CookieName, Value: tok}, id
}

func TestSecurityMiddleware(t *testing.T) {
	env := newTestEnv(t)

	w1 := env.req("POST", "/api/contact", map[string]any{"name": "Test"}, nil, map[string]string{"Next-Action": "probe"})
	if w1.Code != 400 {
		t.Fatalf("Next-Action expected 400, got %d", w1.Code)
	}

	w2 := env.req("POST", "/api/contact", map[string]any{"name": "Test"}, nil, map[string]string{"Sec-Fetch-Site": "cross-site"})
	if w2.Code != 403 {
		t.Fatalf("cross-site expected 403, got %d", w2.Code)
	}

	w3 := env.req("POST", "/api/contact", map[string]any{"name": "Test"}, nil, map[string]string{"Origin": "https://evil.example"})
	if w3.Code != 403 {
		t.Fatalf("origin mismatch expected 403, got %d", w3.Code)
	}
}

func TestWave1_CASNFormasiEngine(t *testing.T) {
	env := newTestEnv(t)

	w := env.req("GET", "/api/casn/events", nil, nil, nil)
	if w.Code != 200 {
		t.Fatalf("events status=%d", w.Code)
	}
	m := decodeMap(t, w)
	if len(m["events"].([]any)) == 0 {
		t.Fatal("expected non-empty events")
	}

	w = env.req("GET", "/api/casn/formasi?q=pranata&limit=5&sort=ketat_asc&includeFacets=1", nil, nil, nil)
	if w.Code != 200 {
		t.Fatalf("formasi list status=%d body=%s", w.Code, w.Body.String())
	}
	fm := decodeMap(t, w)
	items := fm["items"].([]any)
	if len(items) == 0 {
		t.Fatal("expected formasi items for pranata")
	}
	firstID := items[0].(map[string]any)["id"].(string)

	w = env.req("GET", "/api/casn/formasi/"+firstID, nil, nil, nil)
	if w.Code != 200 {
		t.Fatalf("formasi detail status=%d", w.Code)
	}
	detail := decodeMap(t, w)["detail"].(map[string]any)
	if detail["recommendedSkbSlug"] == nil {
		t.Fatal("expected recommendedSkbSlug")
	}

	w = env.req("GET", "/api/casn/formasi-sepi?jurusan=informatika&limit=5", nil, nil, nil)
	if w.Code != 200 {
		t.Fatalf("formasi-sepi status=%d", w.Code)
	}

	w = env.req("GET", "/api/casn/peluang?jurusan=informatika", nil, nil, nil)
	if w.Code != 200 {
		t.Fatalf("peluang status=%d", w.Code)
	}
	if decodeMap(t, w)["totalFormasi"].(float64) < 1 {
		t.Fatal("expected peluang totalFormasi >= 1")
	}

	w = env.req("GET", "/api/casn/suggest?field=pendidikan&q=informatika", nil, nil, nil)
	if w.Code != 200 {
		t.Fatalf("suggest status=%d", w.Code)
	}

	w = env.req("GET", "/api/casn/tahapan", nil, nil, nil)
	if w.Code != 200 {
		t.Fatalf("tahapan status=%d", w.Code)
	}
}

func TestWave2_AuthProfilePublic(t *testing.T) {
	env := newTestEnv(t)

	w := env.req("POST", "/api/auth/register", map[string]any{
		"name":                 "Budi Santoso",
		"email":                "budi.go.test@example.com",
		"password":             "Rahasia12345!",
		"targetInstansi":       "Kementerian Keuangan",
		"dailyTargetQuestions": 30,
	}, nil, nil)
	if w.Code != 200 {
		t.Fatalf("register status=%d body=%s", w.Code, w.Body.String())
	}
	cookie := extractSessionCookie(w)
	if cookie == nil {
		t.Fatal("expected session cookie on register")
	}

	wDup := env.req("POST", "/api/auth/register", map[string]any{
		"name":     "Budi 2",
		"email":    "budi.go.test@example.com",
		"password": "Rahasia12345!",
	}, nil, nil)
	if wDup.Code != 409 {
		t.Fatalf("duplicate register expected 409, got %d", wDup.Code)
	}

	wLogin := env.req("POST", "/api/auth/login", map[string]any{
		"email":    "budi.go.test@example.com",
		"password": "Rahasia12345!",
	}, nil, nil)
	if wLogin.Code != 200 || extractSessionCookie(wLogin) == nil {
		t.Fatalf("login failed status=%d body=%s", wLogin.Code, wLogin.Body.String())
	}

	wProf := env.req("PATCH", "/api/profile", map[string]any{
		"name":                 "Budi Santoso CPNS",
		"targetInstansi":       "Badan Pusat Statistik",
		"dailyTargetQuestions": 45,
	}, cookie, nil)
	if wProf.Code != 200 {
		t.Fatalf("profile patch status=%d body=%s", wProf.Code, wProf.Body.String())
	}

	if env.req("POST", "/api/analytics/pageview", map[string]any{"path": "/dashboard", "deviceType": "DESKTOP"}, cookie, nil).Code != 200 {
		t.Fatal("pageview failed")
	}
	if env.req("POST", "/api/contact", map[string]any{
		"name":     "Budi",
		"category": "SARAN",
		"message":  "Mantap sekali aplikasi CPNSbisa versi Go!",
	}, nil, nil).Code != 200 {
		t.Fatal("contact failed")
	}
	if env.req("GET", "/api/formasi", nil, nil, nil).Code != 200 {
		t.Fatal("formasi list failed")
	}

	if env.req("POST", "/api/auth/logout", nil, cookie, nil).Code != 200 {
		t.Fatal("logout failed")
	}
}

func TestWave3AndWave5_ExamLifecycleAndPDFs(t *testing.T) {
	env := newTestEnv(t)
	userCookie, _ := env.makeCookieForEmail("peserta@cpnsbisa.id")
	adminCookie, _ := env.makeCookieForEmail("admin@cpnsbisa.id")

	var pkgID string
	if err := env.db.QueryRow(`SELECT id FROM ExamPackage WHERE isPublished = 1 AND type = 'SKD' LIMIT 1`).Scan(&pkgID); err != nil {
		t.Fatalf("find SKD package: %v", err)
	}

	wStart := env.req("POST", "/api/exams/start", map[string]any{
		"packageId": pkgID,
		"forceNew":  true,
	}, userCookie, nil)
	if wStart.Code != 200 {
		t.Fatalf("exam start status=%d body=%s", wStart.Code, wStart.Body.String())
	}
	attemptID := decodeMap(t, wStart)["attemptId"].(string)

	wQs := env.req("GET", "/api/exams/"+attemptID+"/questions", nil, userCookie, nil)
	if wQs.Code != 200 {
		t.Fatalf("exam questions status=%d body=%s", wQs.Code, wQs.Body.String())
	}
	qs := decodeMap(t, wQs)["questions"].([]any)
	if len(qs) == 0 {
		t.Fatal("expected exam questions")
	}

	// Pick highest-weight option so the attempt passes PG and unlocks the certificate PDF.
	for _, rawQ := range qs {
		q := rawQ.(map[string]any)
		qID := q["id"].(string)
		var bestOptID string
		if err := env.db.QueryRow(`SELECT id FROM Option WHERE questionId = ? ORDER BY scoreWeight DESC, label ASC LIMIT 1`, qID).Scan(&bestOptID); err != nil {
			t.Fatalf("find best option: %v", err)
		}
		wAns := env.req("POST", "/api/exams/"+attemptID+"/answer", map[string]any{
			"questionId":       qID,
			"selectedOptionId": bestOptID,
			"timeSpentSec":     12,
		}, userCookie, nil)
		if wAns.Code != 200 {
			t.Fatalf("exam answer status=%d body=%s", wAns.Code, wAns.Body.String())
		}
	}

	wSub := env.req("POST", "/api/exams/"+attemptID+"/submit", map[string]any{"cameraVerified": false}, userCookie, nil)
	if wSub.Code != 200 {
		t.Fatalf("exam submit status=%d body=%s", wSub.Code, wSub.Body.String())
	}
	subResp := decodeMap(t, wSub)
	if subResp["totalScore"].(float64) <= 0 {
		t.Fatalf("expected positive totalScore, got %v", subResp["totalScore"])
	}

	wRev := env.req("POST", "/api/reviews", map[string]any{
		"attemptId":   attemptID,
		"rating":      5,
		"tags":        []string{"mirip-bkn", "pembahasan-jelas"},
		"comment":     "Tryout sangat cepat dan akurat!",
		"allowPublic": true,
	}, userCookie, nil)
	if wRev.Code != 200 {
		t.Fatalf("review post status=%d body=%s", wRev.Code, wRev.Body.String())
	}
	reviewID := decodeMap(t, wRev)["review"].(map[string]any)["id"].(string)

	if w := env.req("PATCH", "/api/admin/reviews", map[string]any{"id": reviewID, "isApproved": true}, adminCookie, nil); w.Code != 200 {
		t.Fatalf("admin review approve status=%d body=%s", w.Code, w.Body.String())
	}

	if subResp["isPassed"].(bool) {
		wCert := env.req("GET", "/api/sertifikat/"+attemptID+"/pdf", nil, userCookie, nil)
		if wCert.Code != 200 || wCert.Header().Get("Content-Type") != "application/pdf" || !strings.HasPrefix(wCert.Body.String(), "%PDF-") {
			t.Fatalf("certificate pdf invalid: status=%d ct=%s len=%d", wCert.Code, wCert.Header().Get("Content-Type"), wCert.Body.Len())
		}
	}

	wRevPDF := env.req("GET", "/api/history/"+attemptID+"/review-pdf", nil, userCookie, nil)
	if wRevPDF.Code != 200 || wRevPDF.Header().Get("Content-Type") != "application/pdf" || !strings.HasPrefix(wRevPDF.Body.String(), "%PDF-") {
		t.Fatalf("review pdf invalid: status=%d ct=%s len=%d", wRevPDF.Code, wRevPDF.Header().Get("Content-Type"), wRevPDF.Body.Len())
	}

	wStrict := env.req("POST", "/api/exams/start", map[string]any{"packageId": pkgID, "strictMode": true}, userCookie, nil)
	if wStrict.Code != 200 {
		t.Fatalf("strict start status=%d body=%s", wStrict.Code, wStrict.Body.String())
	}
	strictID := decodeMap(t, wStrict)["attemptId"].(string)
	if w := env.req("POST", "/api/exams/"+strictID+"/violation", map[string]any{"type": "TAB_SWITCH", "detail": "test"}, userCookie, nil); w.Code != 200 {
		t.Fatalf("violation status=%d", w.Code)
	}
	if w := env.req("POST", "/api/exams/"+strictID+"/cancel", nil, userCookie, nil); w.Code != 200 {
		t.Fatalf("cancel status=%d", w.Code)
	}

	wDaily := env.req("POST", "/api/daily", map[string]any{"answers": map[string]string{}}, userCookie, nil)
	if wDaily.Code != 200 {
		t.Fatalf("daily submit status=%d body=%s", wDaily.Code, wDaily.Body.String())
	}
	if wDaily2 := env.req("POST", "/api/daily", map[string]any{"answers": map[string]string{}}, userCookie, nil); wDaily2.Code != 409 {
		t.Fatalf("daily duplicate expected 409, got %d", wDaily2.Code)
	}

	if w := env.req("POST", "/api/drill/custom", map[string]any{"subtestCode": "TIU", "count": 5}, userCookie, nil); w.Code != 200 {
		t.Fatalf("custom drill status=%d body=%s", w.Code, w.Body.String())
	}
	if w := env.req("PATCH", "/api/drill/custom", map[string]any{"answeredCount": 5, "minutesStudied": 4}, userCookie, nil); w.Code != 200 {
		t.Fatalf("custom drill patch status=%d", w.Code)
	}

	wDiagGet := env.req("GET", "/api/diagnostik", nil, userCookie, nil)
	if wDiagGet.Code != 200 {
		t.Fatalf("diagnostik GET status=%d", wDiagGet.Code)
	}
	diagToken := decodeMap(t, wDiagGet)["diagToken"].(string)
	wDiagPost := env.req("POST", "/api/diagnostik", map[string]any{"diagToken": diagToken, "answers": map[string]string{}}, userCookie, nil)
	if wDiagPost.Code != 200 {
		t.Fatalf("diagnostik POST status=%d body=%s", wDiagPost.Code, wDiagPost.Body.String())
	}

	firstQID := qs[0].(map[string]any)["id"].(string)
	if w := env.req("POST", "/api/bookmarks", map[string]any{"questionId": firstQID, "note": "Penting"}, userCookie, nil); w.Code != 200 {
		t.Fatalf("bookmark status=%d body=%s", w.Code, w.Body.String())
	}

	var matID string
	_ = env.db.QueryRow(`SELECT id FROM StudyMaterial WHERE isPublished = 1 LIMIT 1`).Scan(&matID)
	if w := env.req("POST", "/api/materials/"+matID+"/progress", nil, userCookie, nil); w.Code != 200 {
		t.Fatalf("material progress status=%d", w.Code)
	}

	wCom := env.req("POST", "/api/questions/"+firstQID+"/comments", map[string]any{"body": "Pembahasan soal ini jelas sekali!"}, userCookie, nil)
	if wCom.Code != 200 {
		t.Fatalf("create comment status=%d body=%s", wCom.Code, wCom.Body.String())
	}
	comID := decodeMap(t, wCom)["comment"].(map[string]any)["id"].(string)
	if w := env.req("GET", "/api/questions/"+firstQID+"/comments", nil, userCookie, nil); w.Code != 200 {
		t.Fatalf("get comments status=%d", w.Code)
	}
	if w := env.req("POST", "/api/comments/"+comID+"/upvote", nil, userCookie, nil); w.Code != 200 {
		t.Fatalf("upvote status=%d", w.Code)
	}
	if w := env.req("POST", "/api/reports", map[string]any{"questionId": firstQID, "reason": "Cek typo tanda baca di opsi B"}, userCookie, nil); w.Code != 200 {
		t.Fatalf("report status=%d body=%s", w.Code, w.Body.String())
	}
}

func TestWave4_ChatSkbDuelsStudyRoomsAI(t *testing.T) {
	env := newTestEnv(t)
	hostCookie, _ := env.makeCookieForEmail("peserta@cpnsbisa.id")
	oppCookie, _ := env.makeCookieForEmail("bagus@test.com")
	adminCookie, _ := env.makeCookieForEmail("admin@cpnsbisa.id")

	if w := env.req("GET", "/api/chat?mode=summary", nil, nil, nil); w.Code != 200 {
		t.Fatalf("guest chat summary expected 200, got %d", w.Code)
	}
	if w := env.req("GET", "/api/chat?channel=umum", nil, hostCookie, nil); w.Code != 200 {
		t.Fatalf("member chat get status=%d", w.Code)
	}
	wSpam := env.req("POST", "/api/chat", map[string]any{"channel": "umum", "body": "daftar slot gacor maxwin disini"}, oppCookie, nil)
	if wSpam.Code != 400 {
		t.Fatalf("spam filter expected 400, got %d", wSpam.Code)
	}
	wMsg := env.req("POST", "/api/chat", map[string]any{"channel": "umum", "body": "Semangat pejuang NIP 2026!"}, hostCookie, nil)
	if wMsg.Code != 201 {
		t.Fatalf("chat post status=%d body=%s", wMsg.Code, wMsg.Body.String())
	}
	msgID := decodeMap(t, wMsg)["message"].(map[string]any)["id"].(string)
	if w := env.req("PATCH", "/api/chat/"+msgID, map[string]any{"action": "pin"}, adminCookie, nil); w.Code != 200 {
		t.Fatalf("chat pin status=%d", w.Code)
	}
	if w := env.req("DELETE", "/api/chat/"+msgID, nil, hostCookie, nil); w.Code != 200 {
		t.Fatalf("chat delete status=%d", w.Code)
	}

	if w := env.req("GET", "/api/skb-requests", nil, nil, nil); w.Code != 200 {
		t.Fatalf("skb list status=%d", w.Code)
	}
	wSkb := env.req("POST", "/api/skb-requests", map[string]any{
		"title":    "Analis Anggaran Ahli Pertama",
		"instansi": "Kementerian Keuangan",
		"notes":    "APBN, PNBP & penyusunan RKA-KL",
	}, hostCookie, nil)
	if wSkb.Code != 201 {
		t.Fatalf("skb post status=%d body=%s", wSkb.Code, wSkb.Body.String())
	}
	skbID := decodeMap(t, wSkb)["item"].(map[string]any)["id"].(string)
	if w := env.req("PATCH", "/api/skb-requests", map[string]any{"id": skbID}, oppCookie, nil); w.Code != 200 {
		t.Fatalf("skb upvote status=%d", w.Code)
	}
	if w := env.req("DELETE", "/api/skb-requests?id="+skbID, nil, hostCookie, nil); w.Code != 200 {
		t.Fatalf("skb delete status=%d", w.Code)
	}

	wDuel := env.req("POST", "/api/duels", map[string]any{"subtestFilter": "TIU", "questionCount": 5, "durationSec": 300}, hostCookie, nil)
	if wDuel.Code != 201 {
		t.Fatalf("duel create status=%d body=%s", wDuel.Code, wDuel.Body.String())
	}
	duelCode := decodeMap(t, wDuel)["code"].(string)
	if w := env.req("POST", "/api/duels/"+duelCode+"/join", nil, oppCookie, nil); w.Code != 200 {
		t.Fatalf("duel join status=%d body=%s", w.Code, w.Body.String())
	}
	if w := env.req("POST", "/api/duels/"+duelCode+"/start", nil, hostCookie, nil); w.Code != 200 {
		t.Fatalf("duel start status=%d", w.Code)
	}
	// Fast-forward countdownStartAt by 5s so reconcile transitions to IN_PROGRESS.
	_, _ = env.db.Exec(`UPDATE DuelRoom SET countdownStartAt = countdownStartAt - 5000 WHERE code = ?`, duelCode)
	wState := env.req("GET", "/api/duels/"+duelCode, nil, hostCookie, nil)
	stateMap := decodeMap(t, wState)
	if stateMap["status"] != "IN_PROGRESS" {
		t.Fatalf("expected IN_PROGRESS, got %v", stateMap["status"])
	}
	firstDuelQ := stateMap["questions"].([]any)[0].(map[string]any)
	firstDuelOpt := firstDuelQ["options"].([]any)[0].(map[string]any)["id"].(string)
	if w := env.req("PATCH", "/api/duels/"+duelCode+"/answer", map[string]any{
		"questionId": firstDuelQ["id"],
		"optionId":   firstDuelOpt,
	}, hostCookie, nil); w.Code != 200 {
		t.Fatalf("duel answer status=%d body=%s", w.Code, w.Body.String())
	}
	if w := env.req("POST", "/api/duels/"+duelCode+"/submit", map[string]any{}, hostCookie, nil); w.Code != 200 {
		t.Fatalf("duel host submit status=%d", w.Code)
	}
	wOppSub := env.req("POST", "/api/duels/"+duelCode+"/submit", map[string]any{}, oppCookie, nil)
	if wOppSub.Code != 200 || decodeMap(t, wOppSub)["status"] != "COMPLETED" {
		t.Fatalf("duel complete expected COMPLETED, got status=%d body=%s", wOppSub.Code, wOppSub.Body.String())
	}
	if w := env.req("POST", "/api/duels/"+duelCode+"/rematch", nil, hostCookie, nil); w.Code != 200 {
		t.Fatalf("duel rematch status=%d", w.Code)
	}

	wSR := env.req("POST", "/api/study-rooms", map[string]any{
		"title":           "Mabar TIU Go Migration",
		"subtestFilter":   "TIU",
		"questionCount":   10,
		"durationSec":     300,
		"maxParticipants": 5,
	}, hostCookie, nil)
	if wSR.Code != 201 {
		t.Fatalf("study room create status=%d body=%s", wSR.Code, wSR.Body.String())
	}
	srCode := decodeMap(t, wSR)["code"].(string)
	if w := env.req("POST", "/api/study-rooms/"+srCode+"/join", nil, oppCookie, nil); w.Code != 200 {
		t.Fatalf("study room join status=%d", w.Code)
	}
	if w := env.req("POST", "/api/study-rooms/"+srCode+"/start", nil, hostCookie, nil); w.Code != 200 {
		t.Fatalf("study room start status=%d", w.Code)
	}
	wSRState := env.req("GET", "/api/study-rooms/"+srCode, nil, hostCookie, nil)
	srQ := decodeMap(t, wSRState)["questions"].([]any)[0].(map[string]any)
	srOpt := srQ["options"].([]any)[0].(map[string]any)["id"].(string)
	if w := env.req("POST", "/api/study-rooms/"+srCode+"/answer", map[string]any{
		"questionId": srQ["id"],
		"optionId":   srOpt,
	}, hostCookie, nil); w.Code != 200 {
		t.Fatalf("study room answer status=%d", w.Code)
	}
	if w := env.req("POST", "/api/study-rooms/"+srCode+"/submit", nil, hostCookie, nil); w.Code != 200 {
		t.Fatalf("study room submit status=%d", w.Code)
	}
	if w := env.req("GET", "/api/study-rooms", nil, hostCookie, nil); w.Code != 200 {
		t.Fatalf("study rooms list status=%d", w.Code)
	}

	if w := env.req("GET", "/api/ai/tutor", nil, hostCookie, nil); w.Code != 200 {
		t.Fatalf("ai tutor GET status=%d", w.Code)
	}
}

func TestWave5_AllAdminAPIs(t *testing.T) {
	env := newTestEnv(t)
	userCookie, _ := env.makeCookieForEmail("peserta@cpnsbisa.id")
	adminCookie, _ := env.makeCookieForEmail("admin@cpnsbisa.id")

	if w := env.req("POST", "/api/admin/announcements", map[string]any{"title": "Test", "body": "Test announcement body"}, userCookie, nil); w.Code != 403 {
		t.Fatalf("non-admin expected 403, got %d", w.Code)
	}

	wAnn := env.req("POST", "/api/admin/announcements", map[string]any{
		"title":    "Rilis Backend Go CPNSbisa",
		"body":     "Migrasi 59 API route ke pure Go selesai 100%.",
		"badge":    "INFO",
		"ctaLabel": "Lihat",
		"ctaHref":  "/dashboard",
	}, adminCookie, nil)
	if wAnn.Code != 200 {
		t.Fatalf("admin ann post status=%d body=%s", wAnn.Code, wAnn.Body.String())
	}
	annID := decodeMap(t, wAnn)["announcement"].(map[string]any)["id"].(string)
	if env.req("PATCH", "/api/admin/announcements", map[string]any{"id": annID, "isActive": false}, adminCookie, nil).Code != 200 {
		t.Fatal("admin ann patch failed")
	}
	if env.req("DELETE", "/api/admin/announcements", map[string]any{"id": annID}, adminCookie, nil).Code != 200 {
		t.Fatal("admin ann delete failed")
	}

	wPkg := env.req("POST", "/api/admin/packages", map[string]any{
		"title":           "Paket Test Go Import",
		"description":     "Paket pengujian import soal Go",
		"type":            "MINI_DRILL",
		"durationMinutes": 20,
	}, adminCookie, nil)
	if wPkg.Code != 200 {
		t.Fatalf("admin pkg post status=%d body=%s", wPkg.Code, wPkg.Body.String())
	}
	pkgID := decodeMap(t, wPkg)["package"].(map[string]any)["id"].(string)
	if env.req("PATCH", "/api/admin/packages", map[string]any{"id": pkgID, "isPublished": false}, adminCookie, nil).Code != 200 {
		t.Fatal("admin pkg patch failed")
	}

	var topicSlug, topicID string
	_ = env.db.QueryRow(`SELECT id, slug FROM Topic LIMIT 1`).Scan(&topicID, &topicSlug)
	wImp := env.req("POST", "/api/admin/questions/import", map[string]any{
		"packageId": pkgID,
		"questions": []map[string]any{{
			"topicSlug":   topicSlug,
			"content":     "Ibu kota NKRI saat proklamasi 1945 adalah?",
			"explanation": "Proklamasi dibacakan di Jalan Pegangsaan Timur 56 Jakarta.",
			"options": []map[string]any{
				{"label": "A", "content": "Jakarta", "scoreWeight": 5},
				{"label": "B", "content": "Bandung", "scoreWeight": 0},
			},
		}},
	}, adminCookie, nil)
	if wImp.Code != 200 || decodeMap(t, wImp)["importedCount"].(float64) != 1 {
		t.Fatalf("admin import failed status=%d body=%s", wImp.Code, wImp.Body.String())
	}

	wMat := env.req("POST", "/api/admin/materials", map[string]any{
		"topicId":          topicID,
		"title":            "Ringkasan Materi Test Go",
		"contentMarkdown":  "Ini adalah ringkasan materi uji coba migrasi Go yang cukup panjang.",
		"estimatedReadMin": 6,
	}, adminCookie, nil)
	if wMat.Code != 200 {
		t.Fatalf("admin material post status=%d body=%s", wMat.Code, wMat.Body.String())
	}
	matID := decodeMap(t, wMat)["material"].(map[string]any)["id"].(string)
	if env.req("PATCH", "/api/admin/materials", map[string]any{"id": matID, "isPublished": false}, adminCookie, nil).Code != 200 {
		t.Fatal("admin material patch failed")
	}

	wVid := env.req("POST", "/api/admin/videos", map[string]any{
		"title":      "Bedah TIU Test Episode",
		"category":   "TIU",
		"youtubeUrl": "https://cpnsbisa.com/media/bedah-tiu/eps-01.mp4",
	}, adminCookie, nil)
	if wVid.Code != 200 {
		t.Fatalf("admin video post status=%d body=%s", wVid.Code, wVid.Body.String())
	}
	vidID := decodeMap(t, wVid)["video"].(map[string]any)["id"].(string)
	if env.req("PATCH", "/api/admin/videos", map[string]any{"id": vidID, "isActive": false}, adminCookie, nil).Code != 200 {
		t.Fatal("admin video patch failed")
	}
	if env.req("DELETE", "/api/admin/videos", map[string]any{"id": vidID}, adminCookie, nil).Code != 200 {
		t.Fatal("admin video delete failed")
	}

	if w := env.req("GET", "/api/admin/promo-voiceover", nil, adminCookie, nil); w.Code != 200 {
		t.Fatalf("admin promo-voiceover GET status=%d", w.Code)
	}

	_, targetUserID := env.makeCookieForEmail("promo@cpnsbisa.local")
	if w := env.req("PATCH", "/api/admin/users", map[string]any{"userId": targetUserID, "action": "resetPassword", "newPassword": "NewPassword99!"}, adminCookie, nil); w.Code != 200 {
		t.Fatalf("admin resetPassword status=%d body=%s", w.Code, w.Body.String())
	}
	if w := env.req("PATCH", "/api/admin/users", map[string]any{"userId": targetUserID, "action": "toggleRole"}, adminCookie, nil); w.Code != 200 {
		t.Fatalf("admin toggleRole status=%d", w.Code)
	}
	if w := env.req("DELETE", "/api/admin/users", map[string]any{"userId": targetUserID}, adminCookie, nil); w.Code != 200 {
		t.Fatalf("admin delete user status=%d", w.Code)
	}
}

func TestHybridExtras_HealthSeoPwaCasnSSR(t *testing.T) {
	env := newTestEnv(t)

	wHealth := env.req("GET", "/api/health", nil, nil, nil)
	if wHealth.Code != 200 || decodeMap(t, wHealth)["ok"] != true {
		t.Fatalf("health expected 200 ok=true, got status=%d body=%s", wHealth.Code, wHealth.Body.String())
	}

	wRob := env.req("GET", "/robots.txt", nil, nil, nil)
	if wRob.Code != 200 || !strings.Contains(wRob.Body.String(), "Sitemap: https://cpnsbisa.com/sitemap.xml") {
		t.Fatalf("robots.txt invalid: status=%d", wRob.Code)
	}

	wMap := env.req("GET", "/sitemap.xml", nil, nil, nil)
	if wMap.Code != 200 || !strings.Contains(wMap.Body.String(), "<urlset") || !strings.Contains(wMap.Body.String(), "/kisi-kisi/") {
		t.Fatalf("sitemap.xml invalid: status=%d len=%d", wMap.Code, wMap.Body.Len())
	}

	wMan := env.req("GET", "/manifest.webmanifest", nil, nil, nil)
	if wMan.Code != 200 || decodeMap(t, wMan)["short_name"] != "CPNSbisa!" {
		t.Fatalf("manifest invalid: status=%d body=%s", wMan.Code, wMan.Body.String())
	}

	pngMagic := []byte{0x89, 'P', 'N', 'G', '\r', '\n', 0x1a, '\n'}
	for _, sz := range []string{"192", "512"} {
		wIcon := env.req("GET", "/pwa-icon/"+sz, nil, nil, nil)
		if wIcon.Code != 200 || wIcon.Header().Get("Content-Type") != "image/png" || !bytes.HasPrefix(wIcon.Body.Bytes(), pngMagic) {
			t.Fatalf("pwa-icon/%s invalid: status=%d ct=%s len=%d", sz, wIcon.Code, wIcon.Header().Get("Content-Type"), wIcon.Body.Len())
		}
	}

	wStats := env.req("GET", "/api/casn/stats", nil, nil, nil)
	if wStats.Code != 200 || decodeMap(t, wStats)["totalFormasi"].(float64) < 1000 {
		t.Fatalf("casn stats invalid: status=%d", wStats.Code)
	}
	wCat := env.req("GET", "/api/casn/jabatan-catalog", nil, nil, nil)
	if wCat.Code != 200 || len(decodeMap(t, wCat)["items"].([]any)) == 0 {
		t.Fatalf("casn jabatan-catalog invalid: status=%d", wCat.Code)
	}
	wNas := env.req("GET", "/api/casn/tahapan/nasional", nil, nil, nil)
	if wNas.Code != 200 || decodeMap(t, wNas)["schedule"] == nil {
		t.Fatalf("casn tahapan/nasional invalid: status=%d", wNas.Code)
	}
}

func TestSecurityHardening_AuditRegressions(t *testing.T) {
	env := newTestEnv(t)
	adminCookie, _ := env.makeCookieForEmail("admin@cpnsbisa.id")

	// Reject private IPv4/IPv6/CGNAT video URLs in admin videos handler.
	for _, badURL := range []string{
		"https://172.16.0.5/vid.mp4",
		"https://100.64.1.2/vid.mp4",
		"https://[::1]/vid.mp4",
		"https://[fe80::1]/vid.mp4",
	} {
		w := env.req("POST", "/api/admin/videos", map[string]any{
			"title":      "Private SSRF Video Test",
			"category":   "TIU",
			"youtubeUrl": badURL,
		}, adminCookie, nil)
		if w.Code != 400 {
			t.Fatalf("expected 400 for private video URL %s, got %d", badURL, w.Code)
		}
	}

	// Verify diagnostik fails closed in production when JWT_SECRET is too short.
	prodCfg := &config.Config{NodeEnv: "production", JWTSecret: "too-short"}
	prodSec := httpx.BuildSecurityHeaders(prodCfg)
	prodAuth := auth.NewService(prodCfg, env.db)
	prodMux := http.NewServeMux()
	examapi.NewHandler(prodCfg, env.db, prodAuth, prodSec).Register(prodMux)
	req := httptest.NewRequest("GET", "/api/diagnostik", nil)
	rec := httptest.NewRecorder()
	prodMux.ServeHTTP(rec, req)
	if rec.Code != 500 {
		t.Fatalf("expected 500 when production JWT_SECRET < 32 chars for /api/diagnostik, got %d", rec.Code)
	}

	// Regression: huge page numbers must not trigger signed integer overflow panic in QueryCasnFormasi.
	for _, path := range []string{
		"/api/casn/formasi?page=999999999999999999&limit=50",
		"/api/casn/formasi?q=pranata&page=999999999999999999&limit=50",
	} {
		w := env.req("GET", path, nil, nil, nil)
		if w.Code != 200 {
			t.Fatalf("huge page query %s expected 200, got %d body=%s", path, w.Code, w.Body.String())
		}
		if items, ok := decodeMap(t, w)["items"].([]any); !ok || len(items) != 0 {
			t.Fatalf("huge page query %s expected empty items slice, got %v", path, items)
		}
	}

	// Regression: IPv6 addresses in the same /64 must share a single rate-limit bucket, and
	// IPv4-mapped IPv6 must unwrap to canonical IPv4.
	k1 := ratelimit.NormalizeIPForRateLimit("2001:db8:abcd:0012::1")
	k2 := ratelimit.NormalizeIPForRateLimit("2001:0db8:abcd:12:ffff:9999::2")
	if k1 != k2 || !strings.HasSuffix(k1, "/64") {
		t.Fatalf("expected matching /64 bucket keys, got %q vs %q", k1, k2)
	}
	if got := ratelimit.NormalizeIPForRateLimit("::ffff:203.0.113.7"); got != "203.0.113.7" {
		t.Fatalf("expected canonical IPv4 203.0.113.7, got %q", got)
	}

	// Verify IPv6 host-suffix rotation hits login per-IP/prefix fail limit after 5 attempts.
	ratelimit.ResetAll()
	for i := 1; i <= 5; i++ {
		hdr := map[string]string{"X-Real-Ip": "2001:db8:feed:1::" + string(rune('0'+i))}
		w := env.req("POST", "/api/auth/login", map[string]any{
			"email":    "ipv6.audit@example.com",
			"password": "WrongPassword123!",
		}, nil, hdr)
		if w.Code != 401 {
			t.Fatalf("ipv6 attempt %d expected 401, got %d", i, w.Code)
		}
	}
	wIPv6Blocked := env.req("POST", "/api/auth/login", map[string]any{
		"email":    "ipv6.audit@example.com",
		"password": "WrongPassword123!",
	}, nil, map[string]string{"X-Real-Ip": "2001:db8:feed:1:aaaa::99"})
	if wIPv6Blocked.Code != 429 {
		t.Fatalf("expected 429 on 6th attempt from same IPv6 /64, got %d", wIPv6Blocked.Code)
	}

	// Regression: global distributed brute-force circuit breaker blocks fresh IPs once account hits 50 failures.
	ratelimit.ResetAll()
	targetEmail := "distributed.audit@example.com"
	for i := 0; i < 50; i++ {
		ratelimit.Check("login:fail-account:"+targetEmail, 50, 15*60*1000)
	}
	wDistBlocked := env.req("POST", "/api/auth/login", map[string]any{
		"email":    targetEmail,
		"password": "SomeGuessPassword!",
	}, nil, map[string]string{"X-Real-Ip": "198.51.100.42"})
	if wDistBlocked.Code != 429 {
		t.Fatalf("expected 429 from global per-account circuit breaker on fresh IP, got %d", wDistBlocked.Code)
	}
}

func TestGoogleOAuthFlow(t *testing.T) {
	env := newTestEnv(t)

	// 1. Unconfigured Google OAuth fails gracefully back to /login?oauthError=not_configured.
	wUnconf := env.req("GET", "/api/auth/google?from=login&next=%2Ftryout", nil, nil, nil)
	if wUnconf.Code != http.StatusFound {
		t.Fatalf("unconfigured start expected 302, got %d", wUnconf.Code)
	}
	if loc := wUnconf.Header().Get("Location"); !strings.Contains(loc, "/login?") || !strings.Contains(loc, "oauthError=not_configured") {
		t.Fatalf("unexpected unconfigured redirect: %q", loc)
	}

	// Build a configured auth handler with mocked Google token & userinfo endpoints.
	var (
		expectedChallenge string
		mockUserEmail     = "google.peserta.2026@gmail.com"
		mockUserName      = "Siti Rahmawati"
		mockEmailVerified = true
	)

	mockGoogle := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/token":
			if err := r.ParseForm(); err != nil {
				http.Error(w, "bad form", http.StatusBadRequest)
				return
			}
			if r.Form.Get("client_id") != "test-google-client-id" ||
				r.Form.Get("client_secret") != "test-google-client-secret" ||
				r.Form.Get("code") != "mock-auth-code-123" ||
				r.Form.Get("grant_type") != "authorization_code" {
				http.Error(w, "invalid token params", http.StatusBadRequest)
				return
			}
			verifier := r.Form.Get("code_verifier")
			sum := sha256.Sum256([]byte(verifier))
			gotChallenge := base64.RawURLEncoding.EncodeToString(sum[:])
			if gotChallenge != expectedChallenge {
				http.Error(w, "pkce mismatch", http.StatusBadRequest)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			_ = json.NewEncoder(w).Encode(map[string]any{
				"access_token": "mock-google-access-token",
				"token_type":   "Bearer",
			})
		case "/userinfo":
			if r.Header.Get("Authorization") != "Bearer mock-google-access-token" {
				http.Error(w, "unauthorized", http.StatusUnauthorized)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			_ = json.NewEncoder(w).Encode(map[string]any{
				"sub":            "google-sub-999111",
				"email":          mockUserEmail,
				"email_verified": mockEmailVerified,
				"name":           mockUserName,
			})
		default:
			http.NotFound(w, r)
		}
	}))
	defer mockGoogle.Close()

	restore := authapi.SetGoogleOAuthEndpointsForTest(
		"https://accounts.google.com/o/oauth2/v2/auth",
		mockGoogle.URL+"/token",
		mockGoogle.URL+"/userinfo",
		mockGoogle.Client(),
	)
	defer restore()

	cfg := &config.Config{
		RootDir:            filepath.Join("..", "..", ".."),
		JWTSecret:          "cpnsbisa-local-dev-secret-change-in-production-2026",
		NodeEnv:            "test",
		GoogleClientID:     "test-google-client-id",
		GoogleClientSecret: "test-google-client-secret",
		GoogleRedirectURI:  "https://cpnsbisa.com/api/auth/google/callback",
	}
	sec := httpx.BuildSecurityHeaders(cfg)
	authSvc := auth.NewService(cfg, env.db)
	mux := http.NewServeMux()
	authapi.NewHandler(cfg, env.db, authSvc, sec).Register(mux)
	handler := security.Middleware(sec, mux)

	doReq := func(target string, cookies ...*http.Cookie) *httptest.ResponseRecorder {
		r := httptest.NewRequest(http.MethodGet, "https://cpnsbisa.com"+target, nil)
		r.Host = "cpnsbisa.com"
		r.Header.Set("X-Forwarded-Proto", "https")
		for _, c := range cookies {
			if c != nil {
				r.AddCookie(c)
			}
		}
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, r)
		return w
	}

	findCookie := func(w *httptest.ResponseRecorder, name string) *http.Cookie {
		for _, c := range w.Result().Cookies() {
			if c.Name == name {
				return c
			}
		}
		return nil
	}

	// 2. Start flow from /register with custom ?next=/tryout.
	wStart := doReq("/api/auth/google?from=register&next=%2Ftryout")
	if wStart.Code != http.StatusFound {
		t.Fatalf("google start expected 302, got %d", wStart.Code)
	}
	authLoc, err := url.Parse(wStart.Header().Get("Location"))
	if err != nil {
		t.Fatalf("parse redirect URL: %v", err)
	}
	if authLoc.Host != "accounts.google.com" {
		t.Fatalf("expected accounts.google.com host, got %q", authLoc.Host)
	}
	q := authLoc.Query()
	if q.Get("client_id") != "test-google-client-id" ||
		q.Get("redirect_uri") != "https://cpnsbisa.com/api/auth/google/callback" ||
		q.Get("code_challenge_method") != "S256" ||
		q.Get("state") == "" ||
		q.Get("code_challenge") == "" {
		t.Fatalf("missing required Google OAuth params: %v", q)
	}
	expectedChallenge = q.Get("code_challenge")
	oauthCookie := findCookie(wStart, "cpnsbisa_google_oauth")
	if oauthCookie == nil || oauthCookie.Value == "" || !oauthCookie.HttpOnly || !oauthCookie.Secure || oauthCookie.SameSite != http.SameSiteLaxMode {
		t.Fatalf("invalid oauth state cookie: %+v", oauthCookie)
	}

	// 3. Open-redirect ?next=//evil.com must be downgraded to /dashboard.
	wEvil := doReq("/api/auth/google?next=//evil.com/phish")
	evilCookie := findCookie(wEvil, "cpnsbisa_google_oauth")
	if evilCookie == nil {
		t.Fatal("expected oauth state cookie on evil next test")
	}
	evilLoc, _ := url.Parse(wEvil.Header().Get("Location"))
	expectedChallenge = evilLoc.Query().Get("code_challenge")

	// 4. Mismatched state is rejected and clears oauth cookie.
	wBadState := doReq("/api/auth/google/callback?code=mock-auth-code-123&state=wrong-state", oauthCookie)
	if wBadState.Code != http.StatusFound || !strings.Contains(wBadState.Header().Get("Location"), "/register?") || !strings.Contains(wBadState.Header().Get("Location"), "oauthError=state") {
		t.Fatalf("mismatched state unexpected response: status=%d loc=%q", wBadState.Code, wBadState.Header().Get("Location"))
	}
	if cleared := findCookie(wBadState, "cpnsbisa_google_oauth"); cleared == nil || cleared.MaxAge >= 0 && cleared.Value != "" {
		t.Fatalf("expected cleared oauth cookie, got %+v", cleared)
	}

	// 5. Cancelled consent redirects cleanly back to /register?oauthError=cancelled.
	wCancel := doReq("/api/auth/google/callback?error=access_denied", oauthCookie)
	if wCancel.Code != http.StatusFound || !strings.Contains(wCancel.Header().Get("Location"), "oauthError=cancelled") {
		t.Fatalf("cancelled oauth unexpected response: status=%d loc=%q", wCancel.Code, wCancel.Header().Get("Location"))
	}

	// 6. Unverified email is rejected.
	mockEmailVerified = false
	expectedChallenge = q.Get("code_challenge")
	wUnver := doReq("/api/auth/google/callback?code=mock-auth-code-123&state="+url.QueryEscape(q.Get("state")), oauthCookie)
	if wUnver.Code != http.StatusFound || !strings.Contains(wUnver.Header().Get("Location"), "oauthError=unverified") {
		t.Fatalf("unverified email unexpected response: status=%d loc=%q", wUnver.Code, wUnver.Header().Get("Location"))
	}

	// 7. Happy path: brand-new Google user is created, receives a valid cpnsbisa_session cookie,
	// and is routed to optional /onboarding preserving custom ?next=/tryout.
	mockEmailVerified = true
	wOK := doReq("/api/auth/google/callback?code=mock-auth-code-123&state="+url.QueryEscape(q.Get("state")), oauthCookie)
	if wOK.Code != http.StatusFound || wOK.Header().Get("Location") != "/onboarding?next=%2Ftryout" {
		t.Fatalf("happy path expected 302 -> /onboarding?next=%%2Ftryout, got %d -> %q", wOK.Code, wOK.Header().Get("Location"))
	}
	sessCookie := extractSessionCookie(wOK)
	if sessCookie == nil {
		t.Fatal("expected cpnsbisa_session cookie on successful Google OAuth")
	}
	checkReq := httptest.NewRequest(http.MethodGet, "https://cpnsbisa.com/dashboard", nil)
	checkReq.AddCookie(sessCookie)
	sessUser := authSvc.GetSessionUser(checkReq)
	if sessUser == nil || sessUser.Email != mockUserEmail || sessUser.Name != mockUserName || sessUser.Role != "USER" {
		t.Fatalf("unexpected session user: %+v", sessUser)
	}

	// Password login must fail for Google-only account (unusable passwordHash).
	wPwdFail := env.req("POST", "/api/auth/login", map[string]any{
		"email":    mockUserEmail,
		"password": "AnyRandomPassword123!",
	}, nil, nil)
	if wPwdFail.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 for password login on Google-only account, got %d", wPwdFail.Code)
	}

	// 8. Re-login with same Google email AFTER skipping onboarding (cpnsbisa_onboarding_seen=1)
	// links to existing user (no duplicate row), skips onboarding, and strips evil ?next=.
	expectedChallenge = evilLoc.Query().Get("code_challenge")
	seenCookie := &http.Cookie{Name: "cpnsbisa_onboarding_seen", Value: "1"}
	wRelogin := doReq("/api/auth/google/callback?code=mock-auth-code-123&state="+url.QueryEscape(evilLoc.Query().Get("state")), evilCookie, seenCookie)
	if wRelogin.Code != http.StatusFound || wRelogin.Header().Get("Location") != "/dashboard" {
		t.Fatalf("relogin expected 302 -> /dashboard (evil next stripped, onboarding skipped), got %d -> %q", wRelogin.Code, wRelogin.Header().Get("Location"))
	}
	var userCount int
	if err := env.db.QueryRow(`SELECT COUNT(*) FROM User WHERE email = ?`, mockUserEmail).Scan(&userCount); err != nil || userCount != 1 {
		t.Fatalf("expected exactly 1 User row for %s, got %d (err=%v)", mockUserEmail, userCount, err)
	}

	// 9. Instansi suggest endpoint returns BKN instansi matches for /onboarding autocomplete.
	wSug := env.req("GET", "/api/casn/suggest?field=instansi&q=keuangan", nil, nil, nil)
	if wSug.Code != http.StatusOK {
		t.Fatalf("instansi suggest expected 200, got %d body=%s", wSug.Code, wSug.Body.String())
	}
	sugMap := decodeMap(t, wSug)
	if sugs, ok := sugMap["suggestions"].([]any); !ok || len(sugs) == 0 {
		t.Fatalf("expected non-empty instansi suggestions for 'keuangan', got %v", sugMap["suggestions"])
	}
}

func TestChangePasswordFlow(t *testing.T) {
	env := newTestEnv(t)

	// 1. Guest must receive 401.
	wGuest := env.req("POST", "/api/auth/change-password", map[string]any{
		"currentPassword": "OldPassword123!",
		"newPassword":     "NewPassword456!",
		"confirmPassword": "NewPassword456!",
	}, nil, nil)
	if wGuest.Code != http.StatusUnauthorized {
		t.Fatalf("guest change-password expected 401, got %d", wGuest.Code)
	}

	// 2. Register standard user and log in from a second device.
	wReg := env.req("POST", "/api/auth/register", map[string]any{
		"name":     "Peserta Ganti Sandi",
		"email":    "gantisandi@example.com",
		"password": "OldPassword123!",
	}, nil, nil)
	if wReg.Code != http.StatusOK {
		t.Fatalf("register failed: %d %s", wReg.Code, wReg.Body.String())
	}
	cookieDev1 := extractSessionCookie(wReg)

	wLoginDev2 := env.req("POST", "/api/auth/login", map[string]any{
		"email":    "gantisandi@example.com",
		"password": "OldPassword123!",
	}, nil, nil)
	if wLoginDev2.Code != http.StatusOK {
		t.Fatalf("second device login failed: %d", wLoginDev2.Code)
	}
	cookieDev2 := extractSessionCookie(wLoginDev2)

	// 3. Reject wrong current password, mismatch confirm, >72 bytes, same password.
	badPayloads := []map[string]any{
		{"currentPassword": "WrongPassword!", "newPassword": "NewPassword456!", "confirmPassword": "NewPassword456!"},
		{"currentPassword": "OldPassword123!", "newPassword": "NewPassword456!", "confirmPassword": "Different456!"},
		{"currentPassword": "OldPassword123!", "newPassword": "short", "confirmPassword": "short"},
		{"currentPassword": "OldPassword123!", "newPassword": strings.Repeat("€", 25), "confirmPassword": strings.Repeat("€", 25)},
		{"currentPassword": "OldPassword123!", "newPassword": "OldPassword123!", "confirmPassword": "OldPassword123!"},
	}
	for i, p := range badPayloads {
		wBad := env.req("POST", "/api/auth/change-password", p, cookieDev1, nil)
		if wBad.Code != http.StatusBadRequest {
			t.Fatalf("badPayload[%d] expected 400, got %d: %s", i, wBad.Code, wBad.Body.String())
		}
	}

	// 4. Valid password change succeeds, rotates session cookie, and invalidates other devices.
	wOK := env.req("POST", "/api/auth/change-password", map[string]any{
		"currentPassword": "OldPassword123!",
		"newPassword":     "NewPassword456!",
		"confirmPassword": "NewPassword456!",
	}, cookieDev1, nil)
	if wOK.Code != http.StatusOK {
		t.Fatalf("valid change-password expected 200, got %d: %s", wOK.Code, wOK.Body.String())
	}
	if !strings.Contains(wOK.Header().Get("Cache-Control"), "no-store") {
		t.Fatalf("expected Cache-Control: no-store, got %q", wOK.Header().Get("Cache-Control"))
	}
	cookieDev1New := extractSessionCookie(wOK)
	if cookieDev1New == nil || cookieDev1New.Value == cookieDev1.Value {
		t.Fatal("expected rotated cpnsbisa_session cookie after password change")
	}

	// Device 2 old cookie must now be rejected (PwdVer rotated).
	wDev2After := env.req("GET", "/api/user/sync", nil, cookieDev2, nil)
	if wDev2After.Code != http.StatusUnauthorized {
		t.Fatalf("other-device cookie expected 401 after password change, got %d", wDev2After.Code)
	}
	// Device 1 rotated cookie stays authenticated.
	wDev1After := env.req("GET", "/api/user/sync", nil, cookieDev1New, nil)
	if wDev1After.Code != http.StatusOK {
		t.Fatalf("rotated cookie expected 200, got %d: %s", wDev1After.Code, wDev1After.Body.String())
	}

	// Old password login fails; new password login succeeds.
	if w := env.req("POST", "/api/auth/login", map[string]any{"email": "gantisandi@example.com", "password": "OldPassword123!"}, nil, nil); w.Code != http.StatusUnauthorized {
		t.Fatalf("old password login expected 401, got %d", w.Code)
	}
	if w := env.req("POST", "/api/auth/login", map[string]any{"email": "gantisandi@example.com", "password": "NewPassword456!"}, nil, nil); w.Code != http.StatusOK {
		t.Fatalf("new password login expected 200, got %d: %s", w.Code, w.Body.String())
	}

	// 5. Google OAuth user (!oauth: placeholder) can create a first manual password without currentPassword,
	// then subsequent changes require currentPassword.
	oauthHash := "!oauth:google:0123456789abcdef0123456789abcdef"
	nowMs := db.NowMillis()
	if _, err := env.db.Exec(`
		INSERT INTO User (id, name, email, passwordHash, role, dailyTargetQuestions, createdAt, updatedAt)
		VALUES ('oauth-user-1', 'Peserta Google', 'googleuser@example.com', ?, 'USER', 20, ?, ?)
	`, oauthHash, nowMs, nowMs); err != nil {
		t.Fatalf("seed oauth user: %v", err)
	}
	oauthTok, err := env.authSvc.CreateSessionToken(auth.SessionPayload{
		UserID: "oauth-user-1",
		Email:  "googleuser@example.com",
		Role:   "USER",
		Name:   "Peserta Google",
		PwdVer: auth.DerivePwdVersion(oauthHash),
	})
	if err != nil {
		t.Fatalf("create oauth session token: %v", err)
	}
	oauthCookie := &http.Cookie{Name: auth.CookieName, Value: oauthTok}

	wSetOAuth := env.req("POST", "/api/auth/change-password", map[string]any{
		"newPassword":     "GoogleSetPass99!",
		"confirmPassword": "GoogleSetPass99!",
	}, oauthCookie, nil)
	if wSetOAuth.Code != http.StatusOK {
		t.Fatalf("oauth initial password set expected 200, got %d: %s", wSetOAuth.Code, wSetOAuth.Body.String())
	}
	oauthCookieNew := extractSessionCookie(wSetOAuth)
	if oauthCookieNew == nil {
		t.Fatal("expected rotated cookie for oauth user")
	}

	// Now email+password login works for that Google user.
	if w := env.req("POST", "/api/auth/login", map[string]any{"email": "googleuser@example.com", "password": "GoogleSetPass99!"}, nil, nil); w.Code != http.StatusOK {
		t.Fatalf("oauth user password login expected 200, got %d: %s", w.Code, w.Body.String())
	}

	// Next change MUST require currentPassword.
	wMissingCur := env.req("POST", "/api/auth/change-password", map[string]any{
		"newPassword":     "AnotherPass88!",
		"confirmPassword": "AnotherPass88!",
	}, oauthCookieNew, nil)
	if wMissingCur.Code != http.StatusBadRequest {
		t.Fatalf("second change without currentPassword expected 400, got %d", wMissingCur.Code)
	}
}

func TestEmailVerificationAndPasswordResetFlow(t *testing.T) {
	env := newTestEnv(t)

	var sent []authapi.OutgoingEmail
	restore := authapi.SetEmailSenderForTest(func(_ context.Context, msg authapi.OutgoingEmail) error {
		sent = append(sent, msg)
		return nil
	})
	defer restore()

	// 1. Register triggers initial verification email (6-digit OTP + one-click link).
	wReg := env.req("POST", "/api/auth/register", map[string]any{
		"name":     "Peserta Verif",
		"email":    "verifuser@example.com",
		"password": "InitPassword123!",
	}, nil, nil)
	if wReg.Code != http.StatusOK {
		t.Fatalf("register expected 200, got %d: %s", wReg.Code, wReg.Body.String())
	}
	regResp := decodeMap(t, wReg)
	if regResp["verificationSent"] != true {
		t.Fatalf("expected verificationSent=true, got %v", regResp["verificationSent"])
	}
	if len(sent) != 1 || sent[0].To != "verifuser@example.com" {
		t.Fatalf("expected 1 verification email, got %d", len(sent))
	}
	cookie := extractSessionCookie(wReg)

	// Extract 6-digit OTP from subject "Kode Verifikasi CPNSbisa!: 123456"
	otpParts := strings.Split(sent[0].Subject, ":")
	otpCode := strings.TrimSpace(otpParts[len(otpParts)-1])
	if len(otpCode) != 6 {
		t.Fatalf("failed to extract 6-digit OTP from subject %q", sent[0].Subject)
	}

	// Wrong OTP rejected cleanly
	wWrong := env.req("POST", "/api/auth/verify-email/confirm", map[string]any{"code": "000000"}, cookie, nil)
	if otpCode != "000000" && wWrong.Code != http.StatusBadRequest {
		t.Fatalf("wrong OTP expected 400, got %d", wWrong.Code)
	}

	// Valid OTP verifies account
	wConfirm := env.req("POST", "/api/auth/verify-email/confirm", map[string]any{"code": otpCode}, cookie, nil)
	if wConfirm.Code != http.StatusOK {
		t.Fatalf("valid OTP expected 200, got %d: %s", wConfirm.Code, wConfirm.Body.String())
	}
	var verifiedAt sql.NullInt64
	if err := env.db.QueryRow(`SELECT emailVerifiedAt FROM User WHERE email = 'verifuser@example.com'`).Scan(&verifiedAt); err != nil || !verifiedAt.Valid || verifiedAt.Int64 == 0 {
		t.Fatalf("expected non-null emailVerifiedAt after OTP confirm, got %+v err=%v", verifiedAt, err)
	}

	// Resend when already verified returns alreadyVerified=true without sending another email
	wAlready := env.req("POST", "/api/auth/verify-email/send", map[string]any{}, cookie, nil)
	if wAlready.Code != http.StatusOK || decodeMap(t, wAlready)["alreadyVerified"] != true {
		t.Fatalf("expected alreadyVerified=true, got %d %s", wAlready.Code, wAlready.Body.String())
	}
	if len(sent) != 1 {
		t.Fatalf("expected no extra email sent when already verified, got %d", len(sent))
	}

	// 2. One-click link verification works unauthenticated for a second user.
	wReg2 := env.req("POST", "/api/auth/register", map[string]any{
		"name":     "Peserta Link",
		"email":    "linkuser@example.com",
		"password": "LinkPassword123!",
	}, nil, nil)
	if wReg2.Code != http.StatusOK || len(sent) != 2 {
		t.Fatalf("second register failed: %d sent=%d", wReg2.Code, len(sent))
	}
	linkIdx := strings.Index(sent[1].Text, "/verify-email?token=")
	if linkIdx < 0 {
		t.Fatalf("missing verify link in text: %s", sent[1].Text)
	}
	linkToken := strings.Fields(sent[1].Text[linkIdx+len("/verify-email?token="):])[0]
	wLinkOK := env.req("POST", "/api/auth/verify-email/confirm", map[string]any{"token": linkToken}, nil, nil)
	if wLinkOK.Code != http.StatusOK {
		t.Fatalf("unauthenticated link verify expected 200, got %d: %s", wLinkOK.Code, wLinkOK.Body.String())
	}

	// 3. Forgot password: anti-enumeration 200 for unknown email AND sends reset email for known user.
	wUnknown := env.req("POST", "/api/auth/forgot-password", map[string]any{"email": "nobody@example.com"}, nil, nil)
	if wUnknown.Code != http.StatusOK || len(sent) != 2 {
		t.Fatalf("unknown email forgot-password expected 200 with no email sent, got %d sent=%d", wUnknown.Code, len(sent))
	}
	wForgot := env.req("POST", "/api/auth/forgot-password", map[string]any{"email": "verifuser@example.com"}, nil, nil)
	if wForgot.Code != http.StatusOK || len(sent) != 3 {
		t.Fatalf("known email forgot-password expected 200 + 3rd email, got %d sent=%d", wForgot.Code, len(sent))
	}
	rIdx := strings.Index(sent[2].Text, "/reset-password?token=")
	if rIdx < 0 {
		t.Fatalf("missing reset link in text: %s", sent[2].Text)
	}
	resetToken := strings.Fields(sent[2].Text[rIdx+len("/reset-password?token="):])[0]

	// 4. Reset password updates hash, invalidates old session, prevents token replay, and allows new login.
	wReset := env.req("POST", "/api/auth/reset-password", map[string]any{
		"token":           resetToken,
		"newPassword":     "FreshResetPass99!",
		"confirmPassword": "FreshResetPass99!",
	}, nil, nil)
	if wReset.Code != http.StatusOK {
		t.Fatalf("reset-password expected 200, got %d: %s", wReset.Code, wReset.Body.String())
	}
	// Replay same token must fail
	wReplay := env.req("POST", "/api/auth/reset-password", map[string]any{
		"token":           resetToken,
		"newPassword":     "AnotherPass99!",
		"confirmPassword": "AnotherPass99!",
	}, nil, nil)
	if wReplay.Code != http.StatusBadRequest {
		t.Fatalf("replayed reset token expected 400, got %d", wReplay.Code)
	}
	// Old session cookie must now be invalid (PwdVer rotated!)
	if wOldSess := env.req("GET", "/api/user/sync", nil, cookie, nil); wOldSess.Code != http.StatusUnauthorized {
		t.Fatalf("old session cookie after reset expected 401, got %d", wOldSess.Code)
	}
	// New password login works and emits Cache-Control: no-store!
	wNewLogin := env.req("POST", "/api/auth/login", map[string]any{"email": "verifuser@example.com", "password": "FreshResetPass99!"}, nil, nil)
	if wNewLogin.Code != http.StatusOK {
		t.Fatalf("login with reset password expected 200, got %d: %s", wNewLogin.Code, wNewLogin.Body.String())
	}
	if !strings.Contains(wNewLogin.Header().Get("Cache-Control"), "no-store") {
		t.Fatalf("login expected Cache-Control: no-store, got %q", wNewLogin.Header().Get("Cache-Control"))
	}
	newSessCookie := extractSessionCookie(wNewLogin)

	// 5. Security regression: active reset token MUST be revoked when user changes password via /change-password.
	wForgot2 := env.req("POST", "/api/auth/forgot-password", map[string]any{"email": "verifuser@example.com"}, nil, nil)
	if wForgot2.Code != http.StatusOK || len(sent) != 4 {
		t.Fatalf("second forgot-password expected 200 + 4th email, got %d sent=%d", wForgot2.Code, len(sent))
	}
	rIdx2 := strings.Index(sent[3].Text, "/reset-password?token=")
	resetToken2 := strings.Fields(sent[3].Text[rIdx2+len("/reset-password?token="):])[0]

	wChg := env.req("POST", "/api/auth/change-password", map[string]any{
		"currentPassword": "FreshResetPass99!",
		"newPassword":     "ChangedActive99!",
		"confirmPassword": "ChangedActive99!",
	}, newSessCookie, nil)
	if wChg.Code != http.StatusOK {
		t.Fatalf("change-password expected 200, got %d: %s", wChg.Code, wChg.Body.String())
	}
	// Pending resetToken2 must now be revoked!
	wStaleReset := env.req("POST", "/api/auth/reset-password", map[string]any{
		"token":           resetToken2,
		"newPassword":     "AttackerHijack99!",
		"confirmPassword": "AttackerHijack99!",
	}, nil, nil)
	if wStaleReset.Code != http.StatusBadRequest {
		t.Fatalf("stale reset token after change-password expected 400, got %d", wStaleReset.Code)
	}

	// 6. Security regression: upstream mailer failure in forgot-password must NOT leak a 502 account oracle.
	restoreErr := authapi.SetEmailSenderForTest(func(_ context.Context, _ authapi.OutgoingEmail) error {
		return io.ErrUnexpectedEOF
	})
	defer restoreErr()
	wOracle := env.req("POST", "/api/auth/forgot-password", map[string]any{"email": "verifuser@example.com"}, nil, nil)
	if wOracle.Code != http.StatusOK {
		t.Fatalf("forgot-password on upstream mailer failure expected anti-oracle 200, got %d", wOracle.Code)
	}
}
