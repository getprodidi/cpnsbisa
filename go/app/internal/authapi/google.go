package authapi

import (
	"context"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"database/sql"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"path"
	"strings"
	"time"
	"unicode"

	"next/internal/auth"
	"next/internal/db"
	"next/internal/httpx"
	"next/internal/moderation"
	"next/internal/ratelimit"
)

const (
	googleOAuthCookieName     = "cpnsbisa_google_oauth"
	googleOAuthCookiePath     = "/api/auth/google/callback"
	googleOAuthCookieMaxAge   = 600 // 10 minutes
	googleOAuthSignDomain     = "cpnsbisa-google-oauth-v1:"
	googleOAuthMaxResponseLen = 1 << 20 // 1 MiB
	googleOAuthRateWindowMs   = 15 * 60 * 1000
	googleOAuthRateLimitPerIP = 30
	onboardingSeenCookieName  = "cpnsbisa_onboarding_seen"
)

var (
	googleAuthBaseURL = "https://accounts.google.com/o/oauth2/v2/auth"
	googleTokenURL    = "https://oauth2.googleapis.com/token"
	googleUserInfoURL = "https://openidconnect.googleapis.com/v1/userinfo"
	googleHTTPClient  = &http.Client{
		Timeout: 10 * time.Second,
		CheckRedirect: func(*http.Request, []*http.Request) error {
			return http.ErrUseLastResponse
		},
	}
)

// SetGoogleOAuthEndpointsForTest swaps Google OAuth endpoints and HTTP client for tests
// and returns a restore callback.
func SetGoogleOAuthEndpointsForTest(authURL, tokenURL, userInfoURL string, client *http.Client) func() {
	prevAuth := googleAuthBaseURL
	prevToken := googleTokenURL
	prevUserInfo := googleUserInfoURL
	prevClient := googleHTTPClient

	if authURL != "" {
		googleAuthBaseURL = authURL
	}
	if tokenURL != "" {
		googleTokenURL = tokenURL
	}
	if userInfoURL != "" {
		googleUserInfoURL = userInfoURL
	}
	if client != nil {
		googleHTTPClient = client
	}
	return func() {
		googleAuthBaseURL = prevAuth
		googleTokenURL = prevToken
		googleUserInfoURL = prevUserInfo
		googleHTTPClient = prevClient
	}
}

type googleOAuthCookiePayload struct {
	State        string `json:"s"`
	CodeVerifier string `json:"v"`
	Next         string `json:"n"`
	From         string `json:"f"`
	Exp          int64  `json:"e"`
}

type googleTokenResponse struct {
	AccessToken string `json:"access_token"`
	TokenType   string `json:"token_type"`
	Scope       string `json:"scope"`
	Error       string `json:"error"`
}

type googleUserInfo struct {
	Sub           string `json:"sub"`
	Email         string `json:"email"`
	EmailVerified bool   `json:"email_verified"`
	Name          string `json:"name"`
	GivenName     string `json:"given_name"`
}

func randomBase64URL(numBytes int) (string, error) {
	buf := make([]byte, numBytes)
	if _, err := rand.Read(buf); err != nil {
		return "", err
	}
	return base64.RawURLEncoding.EncodeToString(buf), nil
}

func randomHexBytes(numBytes int) (string, error) {
	buf := make([]byte, numBytes)
	if _, err := rand.Read(buf); err != nil {
		return "", err
	}
	return hex.EncodeToString(buf), nil
}

func computePKCEChallengeS256(verifier string) string {
	sum := sha256.Sum256([]byte(verifier))
	return base64.RawURLEncoding.EncodeToString(sum[:])
}

func sanitizeAuthFrom(raw string) string {
	if strings.EqualFold(strings.TrimSpace(raw), "register") {
		return "register"
	}
	return "login"
}

// sanitizeInternalNextPath keeps post-login redirects strictly on the same origin.
func sanitizeInternalNextPath(raw string) string {
	const fallback = "/dashboard"
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" || len(trimmed) > 300 {
		return fallback
	}
	if !strings.HasPrefix(trimmed, "/") || strings.HasPrefix(trimmed, "//") || strings.ContainsRune(trimmed, '\\') {
		return fallback
	}
	for _, r := range trimmed {
		if r <= 0x1F || r == 0x7F {
			return fallback
		}
	}
	parsed, err := url.Parse(trimmed)
	if err != nil || parsed.Scheme != "" || parsed.Host != "" || parsed.User != nil {
		return fallback
	}
	if !strings.HasPrefix(parsed.Path, "/") || strings.HasPrefix(parsed.Path, "//") {
		return fallback
	}
	// Reject dot-segments (e.g. /.//evil.com or /a/..//evil.com) that URL parsers collapse to //evil.com.
	for _, seg := range strings.Split(parsed.Path, "/") {
		if seg == "." || seg == ".." {
			return fallback
		}
	}
	cleanedPath := path.Clean(parsed.Path)
	if !strings.HasPrefix(cleanedPath, "/") || strings.HasPrefix(cleanedPath, "//") {
		return fallback
	}
	// Prevent redirect loops back into auth endpoints.
	if strings.HasPrefix(parsed.Path, "/api/auth/") {
		return fallback
	}
	out := parsed.Path
	if parsed.RawQuery != "" {
		out += "?" + parsed.RawQuery
	}
	if parsed.Fragment != "" {
		out += "#" + parsed.Fragment
	}
	return out
}

func buildAuthErrorRedirect(from, nextPath, errCode string) string {
	base := "/login"
	if from == "register" {
		base = "/register"
	}
	q := url.Values{}
	q.Set("oauthError", errCode)
	if nextPath != "" && nextPath != "/dashboard" {
		q.Set("next", nextPath)
	}
	return base + "?" + q.Encode()
}

func buildOnboardingRedirect(nextPath string) string {
	if strings.HasPrefix(nextPath, "/onboarding") {
		return nextPath
	}
	if nextPath != "" && nextPath != "/dashboard" {
		return "/onboarding?next=" + url.QueryEscape(nextPath)
	}
	return "/onboarding"
}

func (h *Handler) shouldPromptOnboarding(
	r *http.Request,
	userID, role string,
	targetInstansi, targetFormasiID sql.NullString,
	isNewUser bool,
) bool {
	if role != "USER" {
		return false
	}
	if isNewUser {
		return true
	}
	if strings.TrimSpace(targetInstansi.String) != "" || strings.TrimSpace(targetFormasiID.String) != "" {
		return false
	}
	if c, err := r.Cookie(onboardingSeenCookieName); err == nil && strings.TrimSpace(c.Value) != "" {
		return false
	}
	if h.db == nil {
		return false
	}
	var attemptCount int
	if err := h.db.QueryRow(`SELECT COUNT(*) FROM ExamAttempt WHERE userId = ?`, userID).Scan(&attemptCount); err != nil {
		return false
	}
	return attemptCount == 0
}

func (h *Handler) googleConfigured() bool {
	return h.cfg != nil &&
		strings.TrimSpace(h.cfg.GoogleClientID) != "" &&
		strings.TrimSpace(h.cfg.GoogleClientSecret) != ""
}

func isExactLocalhostHost(rawHost string) (string, bool) {
	trimmed := strings.TrimSpace(strings.Split(rawHost, ",")[0])
	if trimmed == "" {
		return "", false
	}
	host := trimmed
	port := ""
	if strings.Contains(trimmed, ":") {
		h, p, err := net.SplitHostPort(trimmed)
		if err != nil {
			h = strings.Trim(trimmed, "[]")
		} else {
			host = h
			port = p
		}
	}
	lowerHost := strings.ToLower(strings.Trim(host, "[]"))
	if lowerHost != "localhost" && lowerHost != "127.0.0.1" && lowerHost != "::1" {
		return "", false
	}
	if port != "" {
		for _, r := range port {
			if r < '0' || r > '9' {
				return "", false
			}
		}
		if lowerHost == "::1" {
			return "[::1]:" + port, true
		}
		return lowerHost + ":" + port, true
	}
	if lowerHost == "::1" {
		return "[::1]", true
	}
	return lowerHost, true
}

func (h *Handler) resolveGoogleRedirectURI(r *http.Request) string {
	if h.cfg != nil && strings.TrimSpace(h.cfg.GoogleRedirectURI) != "" {
		return strings.TrimSpace(h.cfg.GoogleRedirectURI)
	}
	host := "cpnsbisa.com"
	scheme := "https"
	if h.cfg == nil || h.cfg.NodeEnv != "production" {
		if localHost, ok := isExactLocalhostHost(r.Host); ok {
			host = localHost
			scheme = "http"
			if h.auth != nil && h.auth.IsHTTPSCookie(r) {
				scheme = "https"
			}
		}
	}
	return fmt.Sprintf("%s://%s%s", scheme, host, googleOAuthCookiePath)
}

func signGoogleOAuthCookie(secret []byte, payload googleOAuthCookiePayload) (string, error) {
	raw, err := json.Marshal(payload)
	if err != nil {
		return "", err
	}
	encoded := base64.RawURLEncoding.EncodeToString(raw)
	mac := hmac.New(sha256.New, secret)
	_, _ = mac.Write([]byte(googleOAuthSignDomain))
	_, _ = mac.Write([]byte(encoded))
	sig := base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
	return encoded + "." + sig, nil
}

func verifyGoogleOAuthCookie(secret []byte, value string) (*googleOAuthCookiePayload, error) {
	dot := strings.IndexByte(value, '.')
	if dot <= 0 || dot >= len(value)-1 {
		return nil, errors.New("malformed oauth state cookie")
	}
	encoded := value[:dot]
	sigPart := value[dot+1:]
	if strings.ContainsRune(sigPart, '.') {
		return nil, errors.New("malformed oauth state cookie")
	}

	mac := hmac.New(sha256.New, secret)
	_, _ = mac.Write([]byte(googleOAuthSignDomain))
	_, _ = mac.Write([]byte(encoded))
	expectedSig := base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
	if len(expectedSig) != len(sigPart) || subtle.ConstantTimeCompare([]byte(expectedSig), []byte(sigPart)) != 1 {
		return nil, errors.New("invalid oauth state signature")
	}

	raw, err := base64.RawURLEncoding.DecodeString(encoded)
	if err != nil {
		return nil, err
	}
	var payload googleOAuthCookiePayload
	if err := json.Unmarshal(raw, &payload); err != nil {
		return nil, err
	}
	return &payload, nil
}

func formatGoogleOAuthCookieHeader(value string, maxAge int, secure bool) string {
	base := fmt.Sprintf("%s=%s; Path=%s; Max-Age=%d; HttpOnly; SameSite=Lax",
		googleOAuthCookieName, value, googleOAuthCookiePath, maxAge)
	if secure {
		base += "; Secure"
	}
	return base
}

func (h *Handler) redirectNoStore(w http.ResponseWriter, r *http.Request, target string) {
	h.sec.Apply(w, "")
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("Pragma", "no-cache")
	http.Redirect(w, r, target, http.StatusFound)
}

func deriveGoogleDisplayName(info googleUserInfo, email string) string {
	candidates := []string{info.Name, info.GivenName}
	if at := strings.IndexByte(email, '@'); at > 0 {
		local := email[:at]
		var cleaned strings.Builder
		for _, r := range local {
			if unicode.IsLetter(r) || unicode.IsDigit(r) {
				cleaned.WriteRune(r)
			} else {
				cleaned.WriteRune(' ')
			}
		}
		candidates = append(candidates, strings.Join(strings.Fields(cleaned.String()), " "))
	}

	for _, raw := range candidates {
		clean := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(raw)), 80)
		if len([]rune(clean)) >= 2 && !moderation.IsReservedDisplayName(clean) {
			return clean
		}
	}
	return "Peserta CPNS"
}

func (h *Handler) handleGoogleStart(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}

	from := sanitizeAuthFrom(r.URL.Query().Get("from"))
	nextPath := sanitizeInternalNextPath(r.URL.Query().Get("next"))

	rl := ratelimit.Check("oauth:google:start:"+ratelimit.GetRateLimitIP(r), googleOAuthRateLimitPerIP, googleOAuthRateWindowMs)
	if !rl.Allowed {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "ratelimit"))
		return
	}

	if !h.googleConfigured() {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "not_configured"))
		return
	}

	secret, err := h.auth.SigningSecret()
	if err != nil {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
		return
	}

	state, err := randomBase64URL(32)
	if err != nil {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
		return
	}
	codeVerifier, err := randomBase64URL(32)
	if err != nil {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
		return
	}

	signedCookie, err := signGoogleOAuthCookie(secret, googleOAuthCookiePayload{
		State:        state,
		CodeVerifier: codeVerifier,
		Next:         nextPath,
		From:         from,
		Exp:          time.Now().Add(googleOAuthCookieMaxAge * time.Second).Unix(),
	})
	if err != nil {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
		return
	}

	isHTTPS := h.auth.IsHTTPSCookie(r)
	w.Header().Add("Set-Cookie", formatGoogleOAuthCookieHeader(signedCookie, googleOAuthCookieMaxAge, isHTTPS))

	redirectURI := h.resolveGoogleRedirectURI(r)
	params := url.Values{}
	params.Set("client_id", strings.TrimSpace(h.cfg.GoogleClientID))
	params.Set("redirect_uri", redirectURI)
	params.Set("response_type", "code")
	params.Set("scope", "openid email profile")
	params.Set("state", state)
	params.Set("code_challenge", computePKCEChallengeS256(codeVerifier))
	params.Set("code_challenge_method", "S256")
	params.Set("prompt", "select_account")

	h.redirectNoStore(w, r, googleAuthBaseURL+"?"+params.Encode())
}

func (h *Handler) exchangeGoogleCode(ctx context.Context, code, codeVerifier, redirectURI string) (string, error) {
	form := url.Values{}
	form.Set("code", code)
	form.Set("client_id", strings.TrimSpace(h.cfg.GoogleClientID))
	form.Set("client_secret", strings.TrimSpace(h.cfg.GoogleClientSecret))
	form.Set("redirect_uri", redirectURI)
	form.Set("grant_type", "authorization_code")
	form.Set("code_verifier", codeVerifier)

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, googleTokenURL, strings.NewReader(form.Encode()))
	if err != nil {
		return "", err
	}
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	req.Header.Set("Accept", "application/json")

	resp, err := googleHTTPClient.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(io.LimitReader(resp.Body, googleOAuthMaxResponseLen))
	if err != nil {
		return "", err
	}
	if resp.StatusCode != http.StatusOK {
		return "", fmt.Errorf("google token exchange HTTP %d", resp.StatusCode)
	}

	var tok googleTokenResponse
	if err := json.Unmarshal(body, &tok); err != nil {
		return "", err
	}
	if tok.AccessToken == "" {
		return "", errors.New("missing google access_token")
	}
	return tok.AccessToken, nil
}

func (h *Handler) fetchGoogleUserInfo(ctx context.Context, accessToken string) (*googleUserInfo, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, googleUserInfoURL, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+accessToken)
	req.Header.Set("Accept", "application/json")

	resp, err := googleHTTPClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(io.LimitReader(resp.Body, googleOAuthMaxResponseLen))
	if err != nil {
		return nil, err
	}
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("google userinfo HTTP %d", resp.StatusCode)
	}

	var info googleUserInfo
	if err := json.Unmarshal(body, &info); err != nil {
		return nil, err
	}
	return &info, nil
}

func (h *Handler) handleGoogleCallback(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}

	isHTTPS := h.auth.IsHTTPSCookie(r)
	// Always clear the single-use OAuth state cookie immediately.
	w.Header().Add("Set-Cookie", formatGoogleOAuthCookieHeader("", 0, isHTTPS))

	from := "login"
	nextPath := "/dashboard"

	secret, secretErr := h.auth.SigningSecret()
	var cookiePayload *googleOAuthCookiePayload
	if secretErr == nil {
		if c, err := r.Cookie(googleOAuthCookieName); err == nil && c.Value != "" {
			if parsed, err := verifyGoogleOAuthCookie(secret, c.Value); err == nil && parsed != nil {
				cookiePayload = parsed
				from = sanitizeAuthFrom(parsed.From)
				nextPath = sanitizeInternalNextPath(parsed.Next)
			}
		}
	}

	rl := ratelimit.Check("oauth:google:cb:"+ratelimit.GetRateLimitIP(r), googleOAuthRateLimitPerIP, googleOAuthRateWindowMs)
	if !rl.Allowed {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "ratelimit"))
		return
	}

	if !h.googleConfigured() {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "not_configured"))
		return
	}
	if secretErr != nil || h.db == nil {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
		return
	}

	q := r.URL.Query()
	if oauthErr := strings.TrimSpace(q.Get("error")); oauthErr != "" {
		if oauthErr == "access_denied" {
			h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "cancelled"))
			return
		}
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
		return
	}

	code := strings.TrimSpace(q.Get("code"))
	qState := strings.TrimSpace(q.Get("state"))
	if cookiePayload == nil ||
		cookiePayload.State == "" ||
		cookiePayload.CodeVerifier == "" ||
		cookiePayload.Exp <= time.Now().Unix() ||
		code == "" ||
		qState == "" ||
		len(cookiePayload.State) != len(qState) ||
		subtle.ConstantTimeCompare([]byte(cookiePayload.State), []byte(qState)) != 1 {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "state"))
		return
	}

	redirectURI := h.resolveGoogleRedirectURI(r)
	accessToken, err := h.exchangeGoogleCode(r.Context(), code, cookiePayload.CodeVerifier, redirectURI)
	if err != nil {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
		return
	}

	info, err := h.fetchGoogleUserInfo(r.Context(), accessToken)
	if err != nil || info == nil {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
		return
	}

	email := sliceCap(strings.ToLower(strings.TrimSpace(info.Email)), 120)
	if strings.TrimSpace(info.Sub) == "" || !info.EmailVerified || !emailRe.MatchString(email) {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "unverified"))
		return
	}

	clientIP := ratelimit.GetClientIP(r)
	nowMs := db.NowMillis()
	h.ensureEmailAuthSchema()

	var (
		userID          string
		userName        string
		userEmail       string
		userRole        string
		passwordHash    string
		emailVerifiedAt sql.NullString
		targetInstansi  sql.NullString
		targetFormasiID sql.NullString
		isNewUser       bool
	)

	err = h.db.QueryRow(`SELECT id, name, email, role, passwordHash, emailVerifiedAt, targetInstansi, targetFormasiId FROM User WHERE email = ?`, email).
		Scan(&userID, &userName, &userEmail, &userRole, &passwordHash, &emailVerifiedAt, &targetInstansi, &targetFormasiID)

	if err == nil {
		// Pre-ATO defense: any unverified account (emailVerifiedAt IS NULL) may have
		// had an attacker-planted passwordHash or active session prior to Google proof of ownership.
		// Unconditionally rotate passwordHash (invalidating old password + JWT PwdVer) and revoke
		// pending email tokens before marking emailVerifiedAt verified.
		rotatedPreATO := false
		if !emailVerifiedAt.Valid && !strings.HasPrefix(passwordHash, "!oauth:") {
			randHex, genErr := randomHexBytes(32)
			if genErr != nil {
				h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
				return
			}
			newHash := "!oauth:google:" + randHex
			if _, uErr := h.db.Exec(`UPDATE User SET passwordHash = ?, emailVerifiedAt = COALESCE(emailVerifiedAt, ?), lastLoginIp = ?, updatedAt = ? WHERE id = ?`, newHash, nowMs, clientIP, nowMs, userID); uErr != nil {
				h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
				return
			}
			_, _ = h.db.Exec(`UPDATE AuthEmailToken SET consumedAt = ? WHERE userId = ? AND purpose IN ('RESET_PASSWORD', 'VERIFY_EMAIL') AND consumedAt IS NULL`, nowMs, userID)
			passwordHash = newHash
			rotatedPreATO = true
		}
		if !rotatedPreATO {
			_, _ = h.db.Exec(`UPDATE User SET emailVerifiedAt = COALESCE(emailVerifiedAt, ?), lastLoginIp = ?, updatedAt = ? WHERE id = ?`, nowMs, clientIP, nowMs, userID)
		}
	} else if errors.Is(err, sql.ErrNoRows) {
		randHex, genErr := randomHexBytes(32)
		if genErr != nil {
			h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
			return
		}
		userID = db.NewID()
		userName = deriveGoogleDisplayName(*info, email)
		userEmail = email
		userRole = "USER"
		// Unusable bcrypt placeholder; still yields a unique SHA-256 pwdVer for session binding.
		passwordHash = "!oauth:google:" + randHex

		_, insErr := h.db.Exec(`
			INSERT INTO User (id, name, email, passwordHash, role, targetInstansi, targetFormasiId, dailyTargetQuestions, registeredIp, lastLoginIp, emailVerifiedAt, createdAt, updatedAt)
			VALUES (?, ?, ?, ?, 'USER', NULL, NULL, 20, ?, ?, ?, ?, ?)
		`, userID, userName, userEmail, passwordHash, clientIP, clientIP, nowMs, nowMs, nowMs)
		if insErr != nil {
			if strings.Contains(strings.ToLower(insErr.Error()), "unique") {
				if qErr := h.db.QueryRow(`SELECT id, name, email, role, passwordHash, emailVerifiedAt, targetInstansi, targetFormasiId FROM User WHERE email = ?`, email).
					Scan(&userID, &userName, &userEmail, &userRole, &passwordHash, &emailVerifiedAt, &targetInstansi, &targetFormasiID); qErr != nil {
					h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
					return
				}
				if !emailVerifiedAt.Valid && !strings.HasPrefix(passwordHash, "!oauth:") {
					if rh, rErr := randomHexBytes(32); rErr == nil {
						newHash := "!oauth:google:" + rh
						if _, uErr := h.db.Exec(`UPDATE User SET passwordHash = ?, emailVerifiedAt = COALESCE(emailVerifiedAt, ?), lastLoginIp = ?, updatedAt = ? WHERE id = ?`, newHash, nowMs, clientIP, nowMs, userID); uErr == nil {
							passwordHash = newHash
						}
					}
					_, _ = h.db.Exec(`UPDATE AuthEmailToken SET consumedAt = ? WHERE userId = ? AND purpose IN ('RESET_PASSWORD', 'VERIFY_EMAIL') AND consumedAt IS NULL`, nowMs, userID)
				} else {
					_, _ = h.db.Exec(`UPDATE User SET emailVerifiedAt = COALESCE(emailVerifiedAt, ?), lastLoginIp = ?, updatedAt = ? WHERE id = ?`, nowMs, clientIP, nowMs, userID)
				}
			} else {
				h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
				return
			}
		} else {
			isNewUser = true
		}
	} else {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
		return
	}

	if err := h.auth.SetSessionCookie(w, r, auth.SessionPayload{
		UserID: userID,
		Email:  userEmail,
		Role:   userRole,
		Name:   userName,
		PwdVer: auth.DerivePwdVersion(passwordHash),
	}); err != nil {
		h.redirectNoStore(w, r, buildAuthErrorRedirect(from, nextPath, "failed"))
		return
	}

	dest := nextPath
	if h.shouldPromptOnboarding(r, userID, userRole, targetInstansi, targetFormasiID, isNewUser) {
		dest = buildOnboardingRedirect(nextPath)
	} else if dest == "/dashboard" && userRole == "ADMIN" {
		dest = "/admin"
	}
	h.redirectNoStore(w, r, dest)
}
