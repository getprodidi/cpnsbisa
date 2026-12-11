package units

import (
	"database/sql"
	"log"
	"net/http"
	"os"
	"strings"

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
	"next/internal/security"
	"next/internal/seoapi"
	"next/internal/socialapi"
	"next/original"
)

func resolveAppRoot() string {
	if envRoot := strings.TrimSpace(os.Getenv("APP_ROOT")); envRoot != "" {
		return envRoot
	}
	apiOnly := strings.EqualFold(strings.TrimSpace(os.Getenv("GO_API_ONLY")), "1") ||
		strings.EqualFold(strings.TrimSpace(os.Getenv("GO_API_ONLY")), "true")
	if apiOnly || strings.TrimSpace(os.Getenv("NEXT_UPSTREAM_URL")) != "" {
		if wd, err := os.Getwd(); err == nil && wd != "" {
			return wd
		}
	}
	if origRoot := original.Root(); origRoot != "" {
		if fi, err := os.Stat(origRoot); err == nil && fi.IsDir() {
			return origRoot
		}
	}
	if wd, err := os.Getwd(); err == nil && wd != "" {
		return wd
	}
	return "."
}

func Router(orig *original.Original) http.Handler {
	var fb http.Handler
	if orig != nil {
		fb = http.HandlerFunc(orig.Proxy)
	}
	return NewRouter(fb)
}

// NewRouter builds the full Go router; nil fallback serves JSON 404 for unmatched routes.
func NewRouter(fallback http.Handler) http.Handler {
	cfg := config.Load(resolveAppRoot())
	sec := httpx.BuildSecurityHeaders(cfg)

	var sqlDB *sql.DB
	if conn, err := db.Open(cfg.DatabasePath); err != nil {
		log.Printf("[go/app] warning: sqlite open failed (%s): %v", cfg.DatabasePath, err)
	} else {
		sqlDB = conn
	}
	authSvc := auth.NewService(cfg, sqlDB)

	mux := http.NewServeMux()

	if os.Getenv("GO_ANYTHING_UNIT_CASN") != "original" {
		casn.NewHandler(sec).Register(mux)
	}
	if os.Getenv("GO_ANYTHING_UNIT_WAVE2") != "original" {
		authapi.NewHandler(cfg, sqlDB, authSvc, sec).Register(mux)
		publicapi.NewHandler(sqlDB, authSvc, sec).Register(mux)
	}
	if os.Getenv("GO_ANYTHING_UNIT_WAVE3") != "original" {
		examapi.NewHandler(cfg, sqlDB, authSvc, sec).Register(mux)
	}
	if os.Getenv("GO_ANYTHING_UNIT_WAVE4") != "original" {
		socialapi.NewHandler(sqlDB, authSvc, sec).Register(mux)
		aiapi.NewHandler(sqlDB, authSvc, sec).Register(mux)
	}
	if os.Getenv("GO_ANYTHING_UNIT_WAVE5") != "original" {
		pdfapi.NewHandler(sqlDB, authSvc, sec).Register(mux)
		adminapi.NewHandler(sqlDB, authSvc, sec).Register(mux)
	}
	if os.Getenv("GO_ANYTHING_UNIT_SEO") != "original" {
		seoapi.NewHandler(sqlDB, sec).Register(mux)
	}

	if fallback != nil {
		mux.Handle("/", fallback)
	} else {
		mux.HandleFunc("/", func(w http.ResponseWriter, _ *http.Request) {
			httpx.WriteError(w, sec, http.StatusNotFound, "Endpoint tidak ditemukan.")
		})
	}

	var handler http.Handler = mux
	if sqlDB == nil {
		inner := handler
		handler = http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			p := r.URL.Path
			if strings.HasPrefix(p, "/api/") && !strings.HasPrefix(p, "/api/casn/") && p != "/api/formasi" {
				httpx.WriteError(w, sec, http.StatusServiceUnavailable, "Layanan database sedang memulihkan koneksi. Coba sebentar lagi.")
				return
			}
			inner.ServeHTTP(w, r)
		})
	}
	handler = httpx.GzipMiddleware(handler)
	if os.Getenv("GO_ANYTHING_UNIT_SECURITY") == "original" {
		return handler
	}
	return security.Middleware(sec, handler)
}
