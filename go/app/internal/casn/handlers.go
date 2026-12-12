package casn

import (
	"math"
	"net/http"
	"strconv"
	"strings"

	"next/internal/httpx"
	"next/internal/ratelimit"
)

type Handler struct {
	sec httpx.SecurityHeaders
}

func NewHandler(sec httpx.SecurityHeaders) *Handler {
	return &Handler{sec: sec}
}

func (h *Handler) Register(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/casn/events", h.HandleEvents)
	mux.HandleFunc("GET /api/casn/formasi", h.HandleFormasiList)
	mux.HandleFunc("GET /api/casn/formasi/{id}", h.HandleFormasiDetail)
	mux.HandleFunc("GET /api/casn/formasi-sepi", h.HandleFormasiSepi)
	mux.HandleFunc("GET /api/casn/kuadran", h.HandleKuadran)
	mux.HandleFunc("GET /api/casn/suggest", h.HandleSuggest)
	mux.HandleFunc("GET /api/casn/peluang", h.HandlePeluang)
	mux.HandleFunc("GET /api/casn/tahapan", h.HandleTahapan)
	mux.HandleFunc("GET /api/casn/stats", h.HandleStats)
	mux.HandleFunc("GET /api/casn/jabatan-catalog", h.HandleJabatanCatalog)
	mux.HandleFunc("GET /api/casn/tahapan/nasional", h.HandleTahapanNasional)
}

func sliceCap(s string, maxLen int) string {
	r := []rune(s)
	if len(r) > maxLen {
		return string(r[:maxLen])
	}
	return s
}

func parseJSNumberOrDefault(raw string, def int) int {
	if raw == "" {
		return def
	}
	f, err := strconv.ParseFloat(raw, 64)
	if err != nil || math.IsNaN(f) || math.IsInf(f, 0) || f == 0 {
		return def
	}
	return int(f)
}

func checkCasnRate(r *http.Request, prefix string, externalLimit int) ratelimit.Result {
	if ratelimit.IsDirectLoopback(r) {
		return ratelimit.Check(prefix+":ssr-loopback", 600, 60*1000)
	}
	return ratelimit.Check(prefix+":"+ratelimit.GetRateLimitIP(r), externalLimit, 60*1000)
}

func (h *Handler) HandleEvents(w http.ResponseWriter, r *http.Request) {
	rate := checkCasnRate(r, "casn-events:ip", 60)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}
	events, err := GetCasnEvents()
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadGateway, "Gagal memuat daftar event seleksi CASN.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"events": events},
		map[string]string{"Cache-Control": "public, max-age=300, stale-while-revalidate=600"})
}

func (h *Handler) HandleFormasiList(w http.ResponseWriter, r *http.Request) {
	rate := checkCasnRate(r, "casn:list:ip", 45)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan pencarian formasi. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	q := r.URL.Query()
	var ids []string
	if idsRaw := q.Get("ids"); idsRaw != "" {
		for _, part := range strings.Split(idsRaw, ",") {
			t := strings.TrimSpace(part)
			if len(t) > 0 && len(t) <= 80 {
				ids = append(ids, t)
				if len(ids) >= 100 {
					break
				}
			}
		}
	}

	res, err := QueryCasnFormasi(QueryFormasiParams{
		EventID:       q.Get("eventId"),
		Instansi:      sliceCap(q.Get("instansi"), 160),
		Jabatan:       sliceCap(q.Get("jabatan"), 160),
		Lokasi:        sliceCap(q.Get("lokasi"), 200),
		JenisFormasi:  sliceCap(q.Get("jenisFormasi"), 80),
		SkbMode:       sliceCap(q.Get("skbMode"), 32),
		Pendidikan:    sliceCap(q.Get("pendidikan"), 160),
		Jenjang:       sliceCap(q.Get("jenjang"), 80),
		Q:             sliceCap(q.Get("q"), 120),
		Sort:          sliceCap(q.Get("sort"), 32),
		IDs:           ids,
		Page:          parseJSNumberOrDefault(q.Get("page"), 1),
		Limit:         parseJSNumberOrDefault(q.Get("limit"), 20),
		IncludeFacets: q.Get("includeFacets") == "1",
	})
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadGateway, "Gagal mengambil data formasi dari server BKN. Silakan coba beberapa saat lagi.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, res,
		map[string]string{"Cache-Control": "public, max-age=60, stale-while-revalidate=300"})
}

func (h *Handler) HandleFormasiDetail(w http.ResponseWriter, r *http.Request) {
	rate := checkCasnRate(r, "casn:detail:ip", 60)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan detail formasi. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	id := r.PathValue("id")
	eventID := r.URL.Query().Get("eventId")
	if id == "" || len(id) > 80 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "ID formasi tidak valid.")
		return
	}

	detail, err := GetCasnFormasiDetail(eventID, id)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadGateway, "Gagal memuat detail formasi.")
		return
	}
	if detail == nil {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Detail formasi tidak ditemukan.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"detail": detail},
		map[string]string{"Cache-Control": "public, max-age=180, stale-while-revalidate=600"})
}

func (h *Handler) HandleFormasiSepi(w http.ResponseWriter, r *http.Request) {
	rate := checkCasnRate(r, "casn:formasi-sepi", 60)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan. Coba lagi dalam beberapa detik.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	q := r.URL.Query()
	jurusan := sliceCap(q.Get("jurusan"), 120)
	jenis := q.Get("jenis")
	if jenis == "" {
		jenis = "semua"
	}
	jenis = sliceCap(jenis, 40)
	skbMode := sliceCap(q.Get("skbMode"), 32)
	sortMode := q.Get("sort")
	if sortMode == "" {
		sortMode = "peluang"
	}
	sortMode = sliceCap(sortMode, 30)

	limit := 20
	if rawLim := q.Get("limit"); rawLim != "" {
		if f, err := strconv.ParseFloat(rawLim, 64); err == nil && !math.IsNaN(f) && !math.IsInf(f, 0) {
			limit = int(jsRound(f))
			if limit < 5 {
				limit = 5
			}
			if limit > 30 {
				limit = 30
			}
		}
	}

	data, err := GetCasnLowCompetitionOpportunities(jurusan, jenis, skbMode, sortMode, limit, "")
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memuat rekomendasi formasi paling longgar. Silakan coba lagi.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, data, nil)
}

func (h *Handler) HandleSuggest(w http.ResponseWriter, r *http.Request) {
	ip := ratelimit.GetRateLimitIP(r)
	rate := ratelimit.Check("casn:suggest:ip:"+ip, 80, 60*1000)
	if !rate.Allowed {
		httpx.WriteJSON(w, h.sec, http.StatusTooManyRequests,
			map[string]any{"suggestions": []string{}, "error": "Terlalu banyak permintaan."},
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	q := r.URL.Query()
	eventID := q.Get("eventId")
	field := q.Get("field")
	if field == "" {
		field = "jabatan"
	}
	query := sliceCap(q.Get("q"), 120)

	if field != "jabatan" && field != "lokasi" && field != "pendidikan" && field != "instansi" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Field tidak didukung.")
		return
	}

	suggestions, err := SuggestCasnField(eventID, field, query)
	if err != nil {
		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"suggestions": []string{}}, nil)
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"suggestions": suggestions},
		map[string]string{"Cache-Control": "public, max-age=120"})
}

func (h *Handler) HandlePeluang(w http.ResponseWriter, r *http.Request) {
	rate := checkCasnRate(r, "casn:peluang", 40)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan. Coba lagi sebentar lagi.")
		return
	}

	q := r.URL.Query()
	jurusan := sliceCap(strings.TrimSpace(q.Get("jurusan")), 120)
	eventID := q.Get("event")
	if len([]rune(jurusan)) < 2 {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Masukkan minimal 2 huruf nama jurusan.")
		return
	}

	data, err := GetCasnMajorOpportunity(jurusan, eventID)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadGateway, "Gagal mengambil data peluang jurusan CASN.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, data, nil)
}

func (h *Handler) HandleTahapan(w http.ResponseWriter, r *http.Request) {
	ip := ratelimit.GetRateLimitIP(r)
	rate := ratelimit.Check("casn:tahapan:"+ip, 40, 60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan. Coba lagi sebentar lagi.")
		return
	}
	data := GetBknTahapanData()
	httpx.WriteJSON(w, h.sec, http.StatusOK, data, nil)
}

func (h *Handler) HandleStats(w http.ResponseWriter, r *http.Request) {
	rate := checkCasnRate(r, "casn:stats", 60)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan. Coba lagi sebentar lagi.")
		return
	}
	stats, err := GetCasnFormasiStats(r.URL.Query().Get("eventId"))
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadGateway, "Gagal memuat statistik formasi CASN.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, stats,
		map[string]string{"Cache-Control": "public, max-age=180, stale-while-revalidate=600"})
}

func (h *Handler) HandleJabatanCatalog(w http.ResponseWriter, r *http.Request) {
	rate := checkCasnRate(r, "casn:catalog", 60)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan. Coba lagi sebentar lagi.")
		return
	}
	items := GetBknJabatanCatalog()
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"items": items},
		map[string]string{"Cache-Control": "public, max-age=300, stale-while-revalidate=600"})
}

func (h *Handler) HandleKuadran(w http.ResponseWriter, r *http.Request) {
	rate := checkCasnRate(r, "casn:kuadran", 60)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	jurusan := sliceCap(strings.TrimSpace(r.URL.Query().Get("jurusan")), 100)
	data, err := GetCasnQuadrantData(jurusan)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusBadGateway, "Gagal memuat data Kuadran Emas CPNS 2026.")
		return
	}
	httpx.WriteJSON(w, h.sec, http.StatusOK, data,
		map[string]string{"Cache-Control": "public, max-age=180, stale-while-revalidate=600"})
}

func (h *Handler) HandleTahapanNasional(w http.ResponseWriter, r *http.Request) {
	rate := checkCasnRate(r, "casn:tahapan-nasional", 60)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests, "Terlalu banyak permintaan. Coba lagi sebentar lagi.")
		return
	}
	sched := GetCasnNasionalSchedule()
	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{"schedule": sched},
		map[string]string{"Cache-Control": "public, max-age=180, stale-while-revalidate=600"})
}
