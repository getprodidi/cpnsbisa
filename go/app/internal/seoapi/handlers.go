package seoapi

import (
	"bytes"
	"database/sql"
	_ "embed"
	"encoding/xml"
	"net/http"
	"strings"
	"time"

	"next/internal/db"
	"next/internal/httpx"
)

//go:embed pwa_icon_192.png
var pwaIcon192PNG []byte

//go:embed pwa_icon_512.png
var pwaIcon512PNG []byte

const siteBaseURL = "https://cpnsbisa.com"

type Handler struct {
	db        *sql.DB
	sec       httpx.SecurityHeaders
	startedAt time.Time
}

func NewHandler(database *sql.DB, sec httpx.SecurityHeaders) *Handler {
	return &Handler{
		db:        database,
		sec:       sec,
		startedAt: time.Now(),
	}
}

func (h *Handler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/health", h.handleHealth)
	mux.HandleFunc("GET /robots.txt", h.handleRobots)
	mux.HandleFunc("GET /sitemap.xml", h.handleSitemap)
	mux.HandleFunc("GET /manifest.webmanifest", h.handleManifest)
	mux.HandleFunc("GET /pwa-icon/{size}", h.handlePWAIcon)
}

func (h *Handler) handleHealth(w http.ResponseWriter, _ *http.Request) {
	dbStatus := "ok"
	if h.db == nil {
		dbStatus = "unconfigured"
	} else if err := h.db.Ping(); err != nil {
		dbStatus = "error"
	}
	status := http.StatusOK
	if dbStatus == "error" {
		status = http.StatusServiceUnavailable
	}
	httpx.WriteJSON(w, h.sec, status, map[string]any{
		"ok":        dbStatus == "ok",
		"service":   "cpnsbisa-go",
		"db":        dbStatus,
		"uptimeSec": int64(time.Since(h.startedAt).Seconds()),
	}, map[string]string{"Cache-Control": "no-store"})
}

const robotsTxtBody = `User-Agent: *
Allow: /
Allow: /formasi
Allow: /formasi/
Allow: /statistik-formasi
Allow: /banding-formasi
Allow: /formasi-sepi
Allow: /peluang-jurusan
Allow: /peluang-jurusan/
Allow: /jadwal
Allow: /checklist
Allow: /alat-berkas
Allow: /kartu-target
Allow: /cek-tms
Allow: /generator-surat
Allow: /sanggah-administrasi
Allow: /gaji-pns
Allow: /tryout-akbar
Allow: /diagnostik
Allow: /rencana-belajar
Allow: /sprint-tiu
Allow: /ruang-belajar
Allow: /calculator
Allow: /simulasi-ranking
Allow: /duel
Allow: /changelog
Allow: /kisi-kisi
Allow: /kisi-kisi/
Allow: /trik-tiu
Allow: /bedah-tiu
Allow: /latihan-matriks
Allow: /leaderboard
Allow: /kebijakan-privasi
Allow: /syarat-ketentuan
Allow: /login
Allow: /register
Disallow: /admin
Disallow: /admin/
Disallow: /api/
Disallow: /dashboard
Disallow: /onboarding
Disallow: /duel/
Disallow: /ruang-belajar/
Disallow: /exam/
Disallow: /history/
Disallow: /sertifikat/
Disallow: /profile
Disallow: /bookmarks
Disallow: /progress
Disallow: /drill/
Disallow: /daily
Disallow: /tryouts/skd
Disallow: /tryouts/skb
Disallow: /ai-tutor
Disallow: /flashcards

Sitemap: https://cpnsbisa.com/sitemap.xml
`

func (h *Handler) handleRobots(w http.ResponseWriter, _ *http.Request) {
	h.sec.Apply(w, "")
	w.Header().Set("Content-Type", "text/plain; charset=utf-8")
	w.Header().Set("Cache-Control", "public, max-age=3600")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write([]byte(robotsTxtBody))
}

type xmlURLSet struct {
	XMLName xml.Name    `xml:"urlset"`
	Xmlns   string      `xml:"xmlns,attr"`
	URLs    []xmlURLEnt `xml:"url"`
}

type xmlURLEnt struct {
	Loc        string `xml:"loc"`
	LastMod    string `xml:"lastmod"`
	ChangeFreq string `xml:"changefreq"`
	Priority   string `xml:"priority"`
}

var staticSitemapRoutes = []struct {
	path       string
	changeFreq string
	priority   string
}{
	{"/", "daily", "1"},
	{"/formasi", "daily", "0.96"},
	{"/formasi-sepi", "daily", "0.95"},
	{"/peluang-jurusan", "daily", "0.94"},
	{"/statistik-formasi", "daily", "0.92"},
	{"/banding-formasi", "daily", "0.88"},
	{"/jadwal", "daily", "0.92"},
	{"/cek-tms", "weekly", "0.95"},
	{"/generator-surat", "weekly", "0.94"},
	{"/sanggah-administrasi", "weekly", "0.92"},
	{"/alat-berkas", "weekly", "0.92"},
	{"/kartu-target", "weekly", "0.92"},
	{"/gaji-pns", "weekly", "0.92"},
	{"/checklist", "weekly", "0.86"},
	{"/tryout-akbar", "daily", "0.94"},
	{"/diagnostik", "weekly", "0.9"},
	{"/rencana-belajar", "weekly", "0.86"},
	{"/sprint-tiu", "weekly", "0.88"},
	{"/ruang-belajar", "daily", "0.82"},
	{"/duel", "daily", "0.88"},
	{"/calculator", "weekly", "0.86"},
	{"/simulasi-ranking", "weekly", "0.92"},
	{"/kisi-kisi", "daily", "0.95"},
	{"/trik-tiu", "daily", "0.95"},
	{"/bedah-tiu", "weekly", "0.94"},
	{"/latihan-matriks", "weekly", "0.95"},
	{"/leaderboard", "hourly", "0.8"},
	{"/changelog", "weekly", "0.72"},
	{"/kebijakan-privasi", "monthly", "0.4"},
	{"/syarat-ketentuan", "monthly", "0.4"},
	// 23 Programmatic SEO Instansi CPNS 2026 pages
	{"/formasi/kementerian-kehutanan", "daily", "0.9"},
	{"/formasi/kementerian-imigrasi-dan-pemasyarakatan", "daily", "0.9"},
	{"/formasi/kementerian-hukum", "daily", "0.9"},
	{"/formasi/kementerian-hak-asasi-manusia", "daily", "0.9"},
	{"/formasi/kementerian-kesehatan", "daily", "0.9"},
	{"/formasi/kemdiktisaintek", "daily", "0.9"},
	{"/formasi/kementerian-agama", "daily", "0.9"},
	{"/formasi/kemendikdasmen", "daily", "0.9"},
	{"/formasi/kementerian-pertanian", "daily", "0.9"},
	{"/formasi/kementerian-kelautan-dan-perikanan", "daily", "0.9"},
	{"/formasi/kementerian-keuangan", "daily", "0.9"},
	{"/formasi/kementerian-koperasi", "daily", "0.9"},
	{"/formasi/kementerian-luar-negeri", "daily", "0.9"},
	{"/formasi/bkkbn", "daily", "0.9"},
	{"/formasi/badan-gizi-nasional", "daily", "0.9"},
	{"/formasi/badan-pusat-statistik", "daily", "0.9"},
	{"/formasi/badan-pemeriksa-keuangan", "daily", "0.9"},
	{"/formasi/bpkp", "daily", "0.9"},
	{"/formasi/badan-intelijen-negara", "daily", "0.9"},
	{"/formasi/bssn", "daily", "0.9"},
	{"/formasi/kejaksaan-ri", "daily", "0.9"},
	{"/formasi/mahkamah-agung", "daily", "0.9"},
	{"/formasi/polri", "daily", "0.9"},
	// 25 Programmatic SEO Jurusan CPNS 2026 pages
	{"/peluang-jurusan/sma-sederajat", "daily", "0.88"},
	{"/peluang-jurusan/smk-sederajat", "daily", "0.88"},
	{"/peluang-jurusan/s1-manajemen", "daily", "0.88"},
	{"/peluang-jurusan/s1-hukum", "daily", "0.88"},
	{"/peluang-jurusan/s1-ekonomi", "daily", "0.88"},
	{"/peluang-jurusan/s1-akuntansi", "daily", "0.88"},
	{"/peluang-jurusan/s1-sistem-informasi", "daily", "0.88"},
	{"/peluang-jurusan/s1-teknik-informatika", "daily", "0.88"},
	{"/peluang-jurusan/s1-ilmu-komunikasi", "daily", "0.88"},
	{"/peluang-jurusan/s1-administrasi-publik", "daily", "0.88"},
	{"/peluang-jurusan/s1-ilmu-pemerintahan", "daily", "0.88"},
	{"/peluang-jurusan/s1-statistika", "daily", "0.88"},
	{"/peluang-jurusan/s1-psikologi", "daily", "0.88"},
	{"/peluang-jurusan/s1-hubungan-internasional", "daily", "0.88"},
	{"/peluang-jurusan/s1-teknik-sipil", "daily", "0.88"},
	{"/peluang-jurusan/s1-pertanian", "daily", "0.88"},
	{"/peluang-jurusan/s1-kehutanan", "daily", "0.88"},
	{"/peluang-jurusan/s1-biologi", "daily", "0.88"},
	{"/peluang-jurusan/s1-peternakan", "daily", "0.88"},
	{"/peluang-jurusan/s1-perikanan", "daily", "0.88"},
	{"/peluang-jurusan/profesi-dokter", "daily", "0.88"},
	{"/peluang-jurusan/profesi-dokter-gigi", "daily", "0.88"},
	{"/peluang-jurusan/profesi-ners", "daily", "0.88"},
	{"/peluang-jurusan/d3-keperawatan", "daily", "0.88"},
	{"/peluang-jurusan/d3-akuntansi", "daily", "0.88"},
}

func (h *Handler) handleSitemap(w http.ResponseWriter, _ *http.Request) {
	nowISO := db.FormatJSISO(time.Now())
	urls := make([]xmlURLEnt, 0, len(staticSitemapRoutes)+60)
	for _, r := range staticSitemapRoutes {
		urls = append(urls, xmlURLEnt{
			Loc:        siteBaseURL + r.path,
			LastMod:    nowISO,
			ChangeFreq: r.changeFreq,
			Priority:   r.priority,
		})
	}

	if h.db != nil {
		if rows, err := h.db.Query(`SELECT slug, createdAt FROM StudyMaterial WHERE isPublished = 1 ORDER BY orderNumber ASC`); err == nil {
			defer rows.Close()
			for rows.Next() {
				var slug string
				var ct db.PrismaTime
				if rows.Scan(&slug, &ct) == nil && strings.TrimSpace(slug) != "" {
					lastMod := ct.ISOString()
					if lastMod == "" {
						lastMod = nowISO
					}
					urls = append(urls, xmlURLEnt{
						Loc:        siteBaseURL + "/kisi-kisi/" + slug,
						LastMod:    lastMod,
						ChangeFreq: "weekly",
						Priority:   "0.85",
					})
				}
			}
		}
	}

	doc := xmlURLSet{
		Xmlns: "http://www.sitemaps.org/schemas/sitemap/0.9",
		URLs:  urls,
	}
	var buf bytes.Buffer
	buf.WriteString(xml.Header)
	_ = xml.NewEncoder(&buf).Encode(doc)

	h.sec.Apply(w, "")
	w.Header().Set("Content-Type", "application/xml; charset=utf-8")
	w.Header().Set("Cache-Control", "public, max-age=600, stale-while-revalidate=1800")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(buf.Bytes())
}

func (h *Handler) handleManifest(w http.ResponseWriter, _ *http.Request) {
	manifest := map[string]any{
		"name":             "CPNSbisa! | Latihan CAT SKD & SKB CPNS Gratis",
		"short_name":       "CPNSbisa!",
		"description":      "Simulasi CAT SKD (TWK, TIU, TKP) & SKB 23 formasi, 48 modul kisi-kisi resmi, kuis harian 5 soal, dan flashcard hafalan gratis.",
		"start_url":        "/dashboard",
		"scope":            "/",
		"display":          "standalone",
		"orientation":      "portrait-primary",
		"background_color": "#FAF9F5",
		"theme_color":      "#117560",
		"lang":             "id",
		"categories":       []string{"education", "productivity"},
		"icons": []map[string]any{
			{"src": "/pwa-icon/192", "sizes": "192x192", "type": "image/png", "purpose": "any"},
			{"src": "/pwa-icon/512", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
			{"src": "/icon.svg", "sizes": "any", "type": "image/svg+xml"},
		},
	}
	body, _ := httpx.MarshalNoEscape(manifest)
	h.sec.Apply(w, "")
	w.Header().Set("Content-Type", "application/manifest+json")
	w.Header().Set("Cache-Control", "public, max-age=3600")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(body)
}

func (h *Handler) handlePWAIcon(w http.ResponseWriter, r *http.Request) {
	body := pwaIcon192PNG
	if r.PathValue("size") == "512" {
		body = pwaIcon512PNG
	}

	h.sec.Apply(w, "")
	w.Header().Set("Content-Type", "image/png")
	w.Header().Set("Cache-Control", "public, max-age=86400, stale-while-revalidate=604800")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(body)
}
