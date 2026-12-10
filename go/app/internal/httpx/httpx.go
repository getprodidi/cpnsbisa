package httpx

import (
	"bytes"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"next/internal/config"
)

var (
	ErrBodyTooLarge = errors.New("request body exceeds size limit")
	safeHostRe      = regexp.MustCompile(`^[a-zA-Z0-9.-]+(:[0-9]{1,5})?$`)
)

const (
	NextRouteVary = "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch"
)

type SecurityHeaders struct {
	CSP string
}

func BuildSecurityHeaders(cfg *config.Config) SecurityHeaders {
	raw := cfg.NextPublicR2URL
	if raw == "" {
		raw = cfg.R2PublicURL
	}
	extraOrigin := ""
	if strings.HasPrefix(raw, "https://") {
		if u, err := url.Parse(raw); err == nil && u.Scheme == "https" && u.Host != "" && safeHostRe.MatchString(u.Host) {
			extraOrigin = "https://" + u.Host
		}
	}
	r2Origins := []string{"https://*.cpnsbisa.com"}
	if extraOrigin != "" && extraOrigin != "https://cpnsbisa.com" {
		r2Origins = append(r2Origins, extraOrigin)
	}
	r2Joined := strings.Join(r2Origins, " ")

	cspParts := []string{
		"default-src 'self'",
		"base-uri 'self'",
		"form-action 'self'",
		"frame-ancestors 'none'",
		"object-src 'none'",
		"script-src 'self' 'unsafe-inline'",
		"style-src 'self' 'unsafe-inline'",
		"img-src 'self' data: blob: https://i.ytimg.com " + r2Joined,
		"font-src 'self' data:",
		"connect-src 'self'",
		"media-src 'self' blob: " + r2Joined,
		"frame-src 'self' blob: https://www.youtube-nocookie.com",
		"worker-src 'self'",
		"manifest-src 'self'",
		"upgrade-insecure-requests",
	}
	return SecurityHeaders{CSP: strings.Join(cspParts, "; ")}
}

func (s SecurityHeaders) Apply(w http.ResponseWriter, vary string) {
	h := w.Header()
	h.Set("Content-Security-Policy", s.CSP)
	h.Set("X-Frame-Options", "DENY")
	h.Set("X-Content-Type-Options", "nosniff")
	h.Set("Referrer-Policy", "strict-origin-when-cross-origin")
	h.Set("Permissions-Policy", "camera=(self), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()")
	h.Set("Cross-Origin-Opener-Policy", "same-origin")
	h.Set("Cross-Origin-Resource-Policy", "same-origin")
	h.Set("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
	if vary != "" {
		h.Set("Vary", vary)
	}
}

// MarshalNoEscape marshals v to compact JSON without HTML escaping (<, >, &) and without trailing newline,
// matching Node.js JSON.stringify byte-for-byte.
func MarshalNoEscape(v any) ([]byte, error) {
	var buf bytes.Buffer
	enc := json.NewEncoder(&buf)
	enc.SetEscapeHTML(false)
	if err := enc.Encode(v); err != nil {
		return nil, err
	}
	b := buf.Bytes()
	if len(b) > 0 && b[len(b)-1] == '\n' {
		b = b[:len(b)-1]
	}
	return b, nil
}

// WriteJSON writes a JSON response with NextResponse.json parity (exact headers, no HTML escaping, no trailing newline).
func WriteJSON(w http.ResponseWriter, sec SecurityHeaders, status int, payload any, extraHeaders map[string]string) {
	WriteJSONWithVary(w, sec, status, payload, extraHeaders, NextRouteVary)
}

func WriteJSONWithVary(w http.ResponseWriter, sec SecurityHeaders, status int, payload any, extraHeaders map[string]string, vary string) {
	body, err := MarshalNoEscape(payload)
	if err != nil {
		body = []byte(`{"error":"Internal serialization error"}`)
		status = http.StatusInternalServerError
	}
	hasExplicitCache := false
	isPublicCache := false
	for k, v := range extraHeaders {
		if strings.EqualFold(k, "Cache-Control") {
			hasExplicitCache = true
			if strings.Contains(strings.ToLower(v), "public") {
				isPublicCache = true
			}
			break
		}
	}
	effectiveVary := vary
	if !isPublicCache && effectiveVary != "" && !strings.Contains(strings.ToLower(effectiveVary), "cookie") {
		effectiveVary += ", Cookie"
	}
	sec.Apply(w, effectiveVary)
	if !hasExplicitCache {
		w.Header().Set("Cache-Control", "private, no-store")
	}
	for k, v := range extraHeaders {
		w.Header().Set(k, v)
	}
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_, _ = w.Write(body)
}

func WriteError(w http.ResponseWriter, sec SecurityHeaders, status int, msg string, extraHeaders ...map[string]string) {
	var extra map[string]string
	if len(extraHeaders) > 0 {
		extra = extraHeaders[0]
	}
	WriteJSON(w, sec, status, map[string]string{"error": msg}, extra)
}

// WriteMethodNotAllowed matches Next.js App Router 405 responses (security headers + Vary, empty body, no Allow header).
func WriteMethodNotAllowed(w http.ResponseWriter, sec SecurityHeaders) {
	sec.Apply(w, NextRouteVary)
	w.WriteHeader(http.StatusMethodNotAllowed)
}

// DecodeJSON reads and decodes a JSON request body (capped at maxBytes, default 128 KiB).
func DecodeJSON(r *http.Request, dst any, maxBytes ...int64) error {
	limit := int64(128 << 10)
	if len(maxBytes) > 0 && maxBytes[0] > 0 {
		limit = maxBytes[0]
	}
	defer r.Body.Close()
	limitedReader := http.MaxBytesReader(nil, r.Body, limit)
	data, err := io.ReadAll(limitedReader)
	if err != nil {
		var maxErr *http.MaxBytesError
		if errors.As(err, &maxErr) {
			return ErrBodyTooLarge
		}
		return err
	}
	if len(bytes.TrimSpace(data)) == 0 {
		return io.EOF
	}
	return json.Unmarshal(data, dst)
}
