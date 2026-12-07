package casn

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"sync"
	"time"
)

type BknTahapanStage struct {
	ID              string  `json:"id"`
	Nama            string  `json:"nama"`
	Urutan          int     `json:"urutan"`
	TanggalMulai    string  `json:"tanggalMulai"`
	TanggalAkhir    string  `json:"tanggalAkhir"`
	TanggalMulaiIso string  `json:"tanggalMulaiIso"`
	TanggalAkhirIso string  `json:"tanggalAkhirIso"`
	Link            *string `json:"link"`
}

type BknInstansiSchedule struct {
	RekrutmenID    string            `json:"rekrutmenId"`
	InstansiID     string            `json:"instansiId"`
	InstansiNama   string            `json:"instansiNama"`
	JenisPengadaan string            `json:"jenisPengadaan"`
	PortalLink     *string           `json:"portalLink"`
	Tahapan        []BknTahapanStage `json:"tahapan"`
}

type BknEventScheduleGroup struct {
	EventID            string                `json:"eventId"`
	EventNama          string                `json:"eventNama"`
	EventTahun         string                `json:"eventTahun"`
	JenisPengadaanList []string              `json:"jenisPengadaanList"`
	Instansi           []BknInstansiSchedule `json:"instansi"`
}

type BknTahapanResponse struct {
	FetchedAt int64                   `json:"fetchedAt"`
	Events    []BknEventScheduleGroup `json:"events"`
}

type rawBknTahapanItem struct {
	ID           string  `json:"id"`
	Nama         *string `json:"nama"`
	Link         *string `json:"link"`
	Urutan       *int    `json:"urutan"`
	TanggalMulai *string `json:"tanggal_mulai"`
	TanggalAkhir *string `json:"tanggal_akhir"`
}

type rawBknRecord struct {
	EventID               string              `json:"event_id"`
	EventNama             string              `json:"event_nama"`
	EventTahun            string              `json:"event_tahun"`
	JenisPengadaanNama    string              `json:"jenis_pengadaan_nama"`
	RekrutmenID           string              `json:"rekrutmen_id"`
	RekrutmenInstansiID   string              `json:"rekrutmen_instansi_id"`
	RekrutmenInstansiNama string              `json:"rekrutmen_instansi_nama"`
	RekrutmenTahapan      []rawBknTahapanItem `json:"rekrutmen_tahapan"`
}

const (
	bknTahapanURL         = "https://api-rekrutmen.bkn.go.id/portal/api/tahapan"
	tahapanCacheTTLMs     = 30 * 60 * 1000
	tahapanFailCooldownMs = 2 * 60 * 1000
	tahapanFetchTimeout   = 12 * time.Second
)

var (
	reWibDateTime = regexp.MustCompile(`^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$`)
	reWibDate     = regexp.MustCompile(`^\d{4}-\d{2}-\d{2}$`)
	reWhitespace  = regexp.MustCompile(`\s+`)

	tahapanMu          sync.Mutex
	tahapanCache       *BknTahapanResponse
	tahapanLastFailure int64
	tahapanInFlight    chan struct{}
)

func tahapanCacheFile() string {
	return filepath.Join(diskCacheDir(), "tahapan.json")
}

func readTahapanDiskCache() *BknTahapanResponse {
	var parsed BknTahapanResponse
	if !readJSONDisk(tahapanCacheFile(), &parsed) {
		return nil
	}
	if len(parsed.Events) == 0 {
		return nil
	}
	return &parsed
}

func sanitizeHTTPURL(raw *string) *string {
	if raw == nil {
		return nil
	}
	s := strings.TrimSpace(*raw)
	if s == "" {
		return nil
	}
	u, err := url.Parse(s)
	if err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" {
		return nil
	}
	out := u.String()
	return &out
}

func toWibISO(raw string) string {
	s := strings.TrimSpace(raw)
	if reWibDateTime.MatchString(s) {
		return strings.Replace(s, " ", "T", 1) + "+07:00"
	}
	if reWibDate.MatchString(s) {
		return s + "T00:00:00+07:00"
	}
	return ""
}

func fetchBknTahapanOnce() ([]rawBknRecord, error) {
	ctx, cancel := context.WithTimeout(context.Background(), tahapanFetchTimeout)
	defer cancel()
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, bknTahapanURL, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("User-Agent", "Mozilla/5.0 (compatible; CPNSbisa/1.7)")
	req.Header.Set("Accept", "application/json")
	resp, err := bknHTTPClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return nil, fmt.Errorf("BKN tahapan API HTTP %d", resp.StatusCode)
	}
	var payload struct {
		Data []rawBknRecord `json:"data"`
	}
	if err := json.NewDecoder(io.LimitReader(resp.Body, 32<<20)).Decode(&payload); err != nil {
		return nil, err
	}
	return payload.Data, nil
}

func fetchBknTahapanWithRetry() ([]rawBknRecord, error) {
	data, err := fetchBknTahapanOnce()
	if err == nil {
		return data, nil
	}
	time.Sleep(400 * time.Millisecond)
	data2, err2 := fetchBknTahapanOnce()
	if err2 == nil {
		return data2, nil
	}
	return nil, err
}

func buildTahapanResponse(records []rawBknRecord) BknTahapanResponse {
	type groupBuilder struct {
		eventID    string
		eventNama  string
		eventTahun string
		jenisOrder []string
		jenisSet   map[string]struct{}
		instansi   []BknInstansiSchedule
	}
	eventMap := make(map[string]*groupBuilder)
	eventOrder := make([]string, 0)

	for _, rec := range records {
		eventID := strings.TrimSpace(rec.EventID)
		eventNama := strings.TrimSpace(rec.EventNama)
		if eventID == "" || eventNama == "" {
			continue
		}
		g, ok := eventMap[eventID]
		if !ok {
			tahun := strings.TrimSpace(rec.EventTahun)
			if tahun == "" {
				tahun = "2026"
			}
			g = &groupBuilder{
				eventID:    eventID,
				eventNama:  eventNama,
				eventTahun: tahun,
				jenisOrder: []string{},
				jenisSet:   make(map[string]struct{}),
				instansi:   []BknInstansiSchedule{},
			}
			eventMap[eventID] = g
			eventOrder = append(eventOrder, eventID)
		}

		jenis := strings.TrimSpace(rec.JenisPengadaanNama)
		if jenis == "" {
			jenis = "CASN"
		}
		if _, exists := g.jenisSet[jenis]; !exists {
			g.jenisSet[jenis] = struct{}{}
			g.jenisOrder = append(g.jenisOrder, jenis)
		}

		var portalLink *string
		cleanStages := []BknTahapanStage{}
		for _, st := range rec.RekrutmenTahapan {
			validLink := sanitizeHTTPURL(st.Link)
			if portalLink == nil && validLink != nil {
				portalLink = validLink
			}
			namaRaw := ""
			if st.Nama != nil {
				namaRaw = *st.Nama
			}
			namaClean := strings.TrimSpace(reWhitespace.ReplaceAllString(namaRaw, " "))
			if namaClean == "" {
				continue
			}
			mulai := ""
			if st.TanggalMulai != nil {
				mulai = strings.TrimSpace(*st.TanggalMulai)
			}
			akhir := ""
			if st.TanggalAkhir != nil {
				akhir = strings.TrimSpace(*st.TanggalAkhir)
			}
			if mulai == "" || akhir == "" {
				continue
			}
			urutan := len(cleanStages) + 1
			if st.Urutan != nil {
				urutan = *st.Urutan
			}
			stID := st.ID
			if stID == "" {
				if st.Urutan != nil {
					stID = fmt.Sprintf("%s-%d", rec.RekrutmenID, *st.Urutan)
				} else {
					stID = fmt.Sprintf("%s-%d", rec.RekrutmenID, len(cleanStages))
				}
			}
			cleanStages = append(cleanStages, BknTahapanStage{
				ID:              stID,
				Nama:            namaClean,
				Urutan:          urutan,
				TanggalMulai:    mulai,
				TanggalAkhir:    akhir,
				TanggalMulaiIso: toWibISO(mulai),
				TanggalAkhirIso: toWibISO(akhir),
				Link:            validLink,
			})
		}

		sort.SliceStable(cleanStages, func(i, j int) bool {
			return cleanStages[i].Urutan < cleanStages[j].Urutan
		})

		rekID := rec.RekrutmenID
		if rekID == "" {
			rekID = eventID + "-" + rec.RekrutmenInstansiID
		}
		instNama := strings.TrimSpace(rec.RekrutmenInstansiNama)
		if instNama == "" {
			instNama = "Instansi"
		}
		g.instansi = append(g.instansi, BknInstansiSchedule{
			RekrutmenID:    rekID,
			InstansiID:     rec.RekrutmenInstansiID,
			InstansiNama:   instNama,
			JenisPengadaan: jenis,
			PortalLink:     portalLink,
			Tahapan:        cleanStages,
		})
	}

	events := make([]BknEventScheduleGroup, 0, len(eventOrder))
	for _, id := range eventOrder {
		g := eventMap[id]
		sort.SliceStable(g.instansi, func(i, j int) bool {
			return compareID(g.instansi[i].InstansiNama, g.instansi[j].InstansiNama) < 0
		})
		events = append(events, BknEventScheduleGroup{
			EventID:            g.eventID,
			EventNama:          g.eventNama,
			EventTahun:         g.eventTahun,
			JenisPengadaanList: g.jenisOrder,
			Instansi:           g.instansi,
		})
	}

	sort.SliceStable(events, func(i, j int) bool {
		aPri := 1
		if strings.Contains(strings.ToLower(events[i].EventNama), "nasional") {
			aPri = 0
		}
		bPri := 1
		if strings.Contains(strings.ToLower(events[j].EventNama), "nasional") {
			bPri = 0
		}
		if aPri != bPri {
			return aPri < bPri
		}
		return len(events[i].Instansi) > len(events[j].Instansi)
	})

	return BknTahapanResponse{
		FetchedAt: time.Now().UnixMilli(),
		Events:    events,
	}
}

func GetBknTahapanData() BknTahapanResponse {
	tahapanMu.Lock()
	if tahapanCache == nil {
		if disk := readTahapanDiskCache(); disk != nil {
			tahapanCache = disk
		}
	}
	cached := tahapanCache
	now := time.Now().UnixMilli()
	if cached != nil && now-cached.FetchedAt < tahapanCacheTTLMs {
		out := *cached
		tahapanMu.Unlock()
		return out
	}
	if cached != nil && tahapanLastFailure > 0 && now-tahapanLastFailure < tahapanFailCooldownMs {
		out := *cached
		tahapanMu.Unlock()
		return out
	}

	if tahapanInFlight != nil {
		ch := tahapanInFlight
		if cached != nil {
			out := *cached
			tahapanMu.Unlock()
			return out
		}
		tahapanMu.Unlock()
		<-ch
		tahapanMu.Lock()
		defer tahapanMu.Unlock()
		if tahapanCache != nil {
			return *tahapanCache
		}
		return BknTahapanResponse{FetchedAt: time.Now().UnixMilli(), Events: []BknEventScheduleGroup{}}
	}

	ch := make(chan struct{})
	tahapanInFlight = ch
	hasCached := cached != nil
	var cachedCopy BknTahapanResponse
	if hasCached {
		cachedCopy = *cached
	}
	tahapanMu.Unlock()

	refresh := func() BknTahapanResponse {
		defer func() {
			tahapanMu.Lock()
			close(ch)
			tahapanInFlight = nil
			tahapanMu.Unlock()
		}()
		records, err := fetchBknTahapanWithRetry()
		if err != nil {
			tahapanMu.Lock()
			tahapanLastFailure = time.Now().UnixMilli()
			if tahapanCache != nil {
				out := *tahapanCache
				tahapanMu.Unlock()
				return out
			}
			tahapanMu.Unlock()
			return BknTahapanResponse{FetchedAt: time.Now().UnixMilli(), Events: []BknEventScheduleGroup{}}
		}
		payload := buildTahapanResponse(records)
		tahapanMu.Lock()
		tahapanCache = &payload
		tahapanLastFailure = 0
		tahapanMu.Unlock()
		if len(payload.Events) > 0 {
			writeJSONDisk(tahapanCacheFile(), payload)
		}
		return payload
	}

	if hasCached {
		go func() {
			_ = refresh()
		}()
		return cachedCopy
	}
	return refresh()
}
