package auth

import (
	"crypto/hmac"
	"crypto/sha256"
	"crypto/subtle"
	"database/sql"
	"encoding/hex"
	"errors"
	"fmt"
	"net"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"

	"next/internal/config"
	"next/internal/db"
	"next/internal/ratelimit"
)

const CookieName = "cpnsbisa_session"

type SessionPayload struct {
	UserID string `json:"userId"`
	Email  string `json:"email"`
	Role   string `json:"role"`
	Name   string `json:"name"`
	PwdVer string `json:"pwdVer,omitempty"`
	SV     int    `json:"sv,omitempty"`
}

type TargetFormasiSummary struct {
	ID   string `json:"id"`
	Name string `json:"name"`
	Slug string `json:"slug"`
}

type SessionUser struct {
	ID                   string                `json:"id"`
	Name                 string                `json:"name"`
	Email                string                `json:"email"`
	Role                 string                `json:"role"`
	TargetInstansi       *string               `json:"targetInstansi"`
	TargetFormasiID      *string               `json:"targetFormasiId"`
	TargetFormasi        *TargetFormasiSummary `json:"targetFormasi"`
	DailyTargetQuestions int                   `json:"dailyTargetQuestions"`
	CreatedAt            string                `json:"createdAt"`
}

type Service struct {
	cfg *config.Config
	db  *sql.DB
}

func NewService(cfg *config.Config, database *sql.DB) *Service {
	return &Service{cfg: cfg, db: database}
}

func DerivePwdVersion(passwordHash string) string {
	sum := sha256.Sum256([]byte(passwordHash))
	return hex.EncodeToString(sum[:])[:16]
}

func HashPassword(plain string) (string, error) {
	b, err := bcrypt.GenerateFromPassword([]byte(plain), 10)
	if err != nil {
		return "", err
	}
	return string(b), nil
}

func ComparePassword(hash, plain string) bool {
	return bcrypt.CompareHashAndPassword([]byte(hash), []byte(plain)) == nil
}

func (s *Service) SignDigestUnsubscribe(userID string) (string, error) {
	key, err := s.secretKey()
	if err != nil {
		return "", err
	}
	mac := hmac.New(sha256.New, key)
	_, _ = mac.Write([]byte("digest-unsub:v1:" + userID))
	sum := hex.EncodeToString(mac.Sum(nil))
	if len(sum) > 32 {
		return sum[:32], nil
	}
	return sum, nil
}

func (s *Service) VerifyDigestUnsubscribe(userID, sig string) (bool, error) {
	if userID == "" || sig == "" {
		return false, nil
	}
	expected, err := s.SignDigestUnsubscribe(userID)
	if err != nil {
		return false, err
	}
	if len(sig) != len(expected) {
		return false, nil
	}
	return subtle.ConstantTimeCompare([]byte(sig), []byte(expected)) == 1, nil
}

func (s *Service) secretKey() ([]byte, error) {
	envSecret := s.cfg.JWTSecret
	if len(envSecret) >= 32 {
		return []byte(envSecret), nil
	}
	allowDev := (s.cfg.NodeEnv == "development" || s.cfg.NodeEnv == "test") ||
		strings.TrimSpace(os.Getenv("ALLOW_DEV_FALLBACK_SECRET")) == "1"
	if !allowDev {
		return nil, errors.New("JWT_SECRET environment variable must be at least 32 characters")
	}
	if envSecret == "" {
		envSecret = "cpnsbisa-local-dev-secret-change-in-production-2026"
	}
	return []byte(envSecret), nil
}

type sessionClaims struct {
	UserID string `json:"userId"`
	Email  string `json:"email"`
	Role   string `json:"role"`
	Name   string `json:"name"`
	PwdVer string `json:"pwdVer,omitempty"`
	SV     int    `json:"sv,omitempty"`
	jwt.RegisteredClaims
}

func (s *Service) CreateSessionToken(payload SessionPayload) (string, error) {
	key, err := s.secretKey()
	if err != nil {
		return "", err
	}
	now := time.Now()
	claims := sessionClaims{
		UserID: payload.UserID,
		Email:  payload.Email,
		Role:   payload.Role,
		Name:   payload.Name,
		PwdVer: payload.PwdVer,
		SV:     payload.SV,
		RegisteredClaims: jwt.RegisteredClaims{
			IssuedAt:  jwt.NewNumericDate(now),
			ExpiresAt: jwt.NewNumericDate(now.Add(7 * 24 * time.Hour)),
		},
	}
	tok := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return tok.SignedString(key)
}

func (s *Service) VerifySessionToken(tokenStr string) (*SessionPayload, error) {
	key, err := s.secretKey()
	if err != nil {
		return nil, err
	}
	claims := &sessionClaims{}
	parsed, err := jwt.ParseWithClaims(tokenStr, claims, func(t *jwt.Token) (any, error) {
		if t.Method.Alg() != jwt.SigningMethodHS256.Alg() {
			return nil, fmt.Errorf("unexpected alg %s", t.Method.Alg())
		}
		return key, nil
	}, jwt.WithValidMethods([]string{jwt.SigningMethodHS256.Alg()}))
	if err != nil || !parsed.Valid {
		return nil, errors.New("invalid session token")
	}
	if claims.UserID == "" || claims.Email == "" || claims.Role == "" {
		return nil, errors.New("incomplete session payload")
	}
	return &SessionPayload{
		UserID: claims.UserID,
		Email:  claims.Email,
		Role:   claims.Role,
		Name:   claims.Name,
		PwdVer: claims.PwdVer,
		SV:     claims.SV,
	}, nil
}

// SigningSecret returns the server signing key, failing closed in production when unset or weak.
func (s *Service) SigningSecret() ([]byte, error) {
	return s.secretKey()
}

// IsHTTPSCookie reports whether cookies for this request should carry the Secure attribute.
func (s *Service) IsHTTPSCookie(r *http.Request) bool {
	return s.resolveIsHTTPSCookie(r)
}

func isLoopbackHost(hostHeader string) bool {
	trimmed := strings.TrimSpace(strings.Split(hostHeader, ",")[0])
	if h, _, err := net.SplitHostPort(trimmed); err == nil {
		trimmed = h
	}
	trimmed = strings.ToLower(strings.Trim(trimmed, "[]"))
	return trimmed == "localhost" || trimmed == "127.0.0.1" || trimmed == "::1"
}

func (s *Service) resolveIsHTTPSCookie(r *http.Request) bool {
	if s.cfg.CookieSecure == "true" {
		return true
	}
	if s.cfg.CookieSecure == "false" {
		return false
	}
	if r.TLS != nil {
		return true
	}
	if ratelimit.IsTrustedProxyAddr(r.RemoteAddr) {
		proto := strings.ToLower(strings.TrimSpace(strings.Split(r.Header.Get("X-Forwarded-Proto"), ",")[0]))
		if proto == "https" {
			return true
		}
		if proto == "http" && isLoopbackHost(r.Host) {
			return false
		}
	}
	return s.cfg.NodeEnv == "production" && !isLoopbackHost(r.Host)
}

func formatSessionCookieHeader(value string, maxAge int, secure bool) string {
	base := fmt.Sprintf("%s=%s; Path=/; Max-Age=%d; HttpOnly; SameSite=lax", CookieName, value, maxAge)
	if secure {
		base += "; Secure"
	}
	return base
}

func (s *Service) SetSessionCookie(w http.ResponseWriter, r *http.Request, payload SessionPayload) error {
	if (payload.PwdVer == "" || payload.SV <= 0) && s.db != nil {
		var hash string
		var sv int
		if err := s.db.QueryRow(`SELECT passwordHash, sessionVersion FROM User WHERE id = ?`, payload.UserID).Scan(&hash, &sv); err == nil {
			if payload.PwdVer == "" && hash != "" {
				payload.PwdVer = DerivePwdVersion(hash)
			}
			if payload.SV <= 0 && sv > 0 {
				payload.SV = sv
			}
		} else if payload.PwdVer == "" {
			if err2 := s.db.QueryRow(`SELECT passwordHash FROM User WHERE id = ?`, payload.UserID).Scan(&hash); err2 == nil && hash != "" {
				payload.PwdVer = DerivePwdVersion(hash)
			}
		}
	}
	if payload.SV <= 0 {
		payload.SV = 1
	}
	token, err := s.CreateSessionToken(payload)
	if err != nil {
		return err
	}
	isHTTPS := s.resolveIsHTTPSCookie(r)
	w.Header().Add("Set-Cookie", formatSessionCookieHeader(token, 60*60*24*7, isHTTPS))
	return nil
}

func (s *Service) RevokeUserSessions(userID string) error {
	if s.db == nil || userID == "" {
		return nil
	}
	_, err := s.db.Exec(`UPDATE User SET sessionVersion = sessionVersion + 1 WHERE id = ?`, userID)
	return err
}

func (s *Service) ClearSessionCookie(w http.ResponseWriter, r *http.Request) {
	isHTTPS := s.resolveIsHTTPSCookie(r)
	w.Header().Add("Set-Cookie", formatSessionCookieHeader("", 0, isHTTPS))
}

// GetSessionUser resolves and validates the session cookie against SQLite (including pwdVer and sessionVersion checks).
func (s *Service) GetSessionUser(r *http.Request) *SessionUser {
	if s.db == nil {
		return nil
	}
	c, err := r.Cookie(CookieName)
	if err != nil || c.Value == "" {
		return nil
	}
	payload, err := s.VerifySessionToken(c.Value)
	if err != nil || payload == nil || payload.PwdVer == "" {
		return nil
	}

	var (
		u              SessionUser
		passwordHash   string
		sessionVersion int
		tInstansi      sql.NullString
		tFormasiID     sql.NullString
		fID            sql.NullString
		fName          sql.NullString
		fSlug          sql.NullString
		createdAt      db.PrismaTime
	)

	err = s.db.QueryRow(`
		SELECT
			u.id, u.name, u.email, u.role, u.passwordHash, u.sessionVersion,
			u.targetInstansi, u.targetFormasiId, u.dailyTargetQuestions, u.createdAt,
			f.id, f.name, f.slug
		FROM User u
		LEFT JOIN Formasi f ON f.id = u.targetFormasiId
		WHERE u.id = ?
	`, payload.UserID).Scan(
		&u.ID, &u.Name, &u.Email, &u.Role, &passwordHash, &sessionVersion,
		&tInstansi, &tFormasiID, &u.DailyTargetQuestions, &createdAt,
		&fID, &fName, &fSlug,
	)
	if err != nil {
		return nil
	}

	expected := []byte(DerivePwdVersion(passwordHash))
	actual := []byte(payload.PwdVer)
	if len(expected) != len(actual) || subtle.ConstantTimeCompare(expected, actual) != 1 {
		return nil
	}
	// Server-side logout revocation: new tokens must match sessionVersion; legacy tokens without sv stay valid only while sessionVersion == 1.
	if payload.SV > 0 {
		if payload.SV != sessionVersion {
			return nil
		}
	} else if sessionVersion != 1 {
		return nil
	}

	if tInstansi.Valid {
		v := tInstansi.String
		u.TargetInstansi = &v
	}
	if tFormasiID.Valid {
		v := tFormasiID.String
		u.TargetFormasiID = &v
	}
	if fID.Valid {
		u.TargetFormasi = &TargetFormasiSummary{
			ID:   fID.String,
			Name: fName.String,
			Slug: fSlug.String,
		}
	}
	u.CreatedAt = createdAt.ISOString()
	return &u
}
