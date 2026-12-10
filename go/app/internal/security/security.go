package security

import (
	"net/http"
	"net/url"
	"strings"

	"next/internal/httpx"
	"next/internal/ratelimit"
)

func isMutating(method string) bool {
	switch method {
	case http.MethodPost, http.MethodPut, http.MethodPatch, http.MethodDelete:
		return true
	default:
		return false
	}
}

// Middleware ports src/middleware.ts exactly:
// 1. Blocks automated React Server Action probes (`Next-Action` header).
// 2. Defense-in-depth CSRF verification on mutating /api/* requests.
func Middleware(sec httpx.SecurityHeaders, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if _, hasNextAction := r.Header["Next-Action"]; hasNextAction {
			httpx.WriteJSONWithVary(w, sec, http.StatusBadRequest,
				map[string]string{"error": "Server Actions tidak aktif di layanan ini."},
				nil, "Accept-Encoding")
			return
		}

		if !strings.HasPrefix(r.URL.Path, "/api/") || !isMutating(r.Method) {
			next.ServeHTTP(w, r)
			return
		}

		secFetchSite := strings.ToLower(strings.TrimSpace(r.Header.Get("Sec-Fetch-Site")))
		if secFetchSite != "" && secFetchSite != "same-origin" && secFetchSite != "none" {
			httpx.WriteJSONWithVary(w, sec, http.StatusForbidden,
				map[string]string{"error": "Permintaan lintas situs (cross-site) tidak diizinkan."},
				nil, "Accept-Encoding")
			return
		}

		hostHeader := r.Host
		if hostHeader == "" {
			hostHeader = r.Header.Get("Host")
		}
		host := strings.ToLower(strings.TrimSpace(strings.Split(hostHeader, ",")[0]))
		forwardedProto := ""
		if ratelimit.IsTrustedProxyAddr(r.RemoteAddr) {
			forwardedProto = strings.ToLower(strings.TrimSpace(strings.Split(r.Header.Get("X-Forwarded-Proto"), ",")[0]))
		}
		if r.TLS != nil {
			forwardedProto = "https"
		}
		origin := r.Header.Get("Origin")
		referer := r.Header.Get("Referer")

		if origin != "" {
			u, err := url.Parse(origin)
			if err != nil || u.Scheme == "" || u.Host == "" {
				httpx.WriteJSONWithVary(w, sec, http.StatusForbidden,
					map[string]string{"error": "Header Origin tidak valid."},
					nil, "Accept-Encoding")
				return
			}
			originHost := strings.ToLower(u.Host)
			if host == "" || originHost != host {
				httpx.WriteJSONWithVary(w, sec, http.StatusForbidden,
					map[string]string{"error": "Origin permintaan tidak cocok dengan host server."},
					nil, "Accept-Encoding")
				return
			}
			if forwardedProto == "https" && !strings.EqualFold(u.Scheme, "https") {
				httpx.WriteJSONWithVary(w, sec, http.StatusForbidden,
					map[string]string{"error": "Protokol Origin tidak sesuai dengan koneksi HTTPS server."},
					nil, "Accept-Encoding")
				return
			}
		} else if referer != "" {
			u, err := url.Parse(referer)
			if err != nil || u.Scheme == "" || u.Host == "" {
				httpx.WriteJSONWithVary(w, sec, http.StatusForbidden,
					map[string]string{"error": "Header Referer tidak valid."},
					nil, "Accept-Encoding")
				return
			}
			refererHost := strings.ToLower(u.Host)
			if host == "" || refererHost != host {
				httpx.WriteJSONWithVary(w, sec, http.StatusForbidden,
					map[string]string{"error": "Referer permintaan tidak cocok dengan host server."},
					nil, "Accept-Encoding")
				return
			}
			if forwardedProto == "https" && !strings.EqualFold(u.Scheme, "https") {
				httpx.WriteJSONWithVary(w, sec, http.StatusForbidden,
					map[string]string{"error": "Protokol Referer tidak sesuai dengan koneksi HTTPS server."},
					nil, "Accept-Encoding")
				return
			}
		} else {
			if _, err := r.Cookie("cpnsbisa_session"); err == nil && secFetchSite != "same-origin" {
				httpx.WriteJSONWithVary(w, sec, http.StatusForbidden,
					map[string]string{"error": "Header asal permintaan (Origin/Referer) diperlukan untuk sesi terautentikasi."},
					nil, "Accept-Encoding")
				return
			}
		}

		next.ServeHTTP(w, r)
	})
}
