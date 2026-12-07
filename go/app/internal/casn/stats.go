package casn

import (
	"sort"
	"strings"
	"sync"
	"time"
)

type CasnTopSalaryPosition struct {
	ID             string `json:"id"`
	NamaJabatan    string `json:"namaJabatan"`
	Instansi       string `json:"instansi"`
	JenisPengadaan string `json:"jenisPengadaan"`
	JenisFormasi   string `json:"jenisFormasi"`
	PenghasilanMin *int   `json:"penghasilanMin"`
	PenghasilanMax int    `json:"penghasilanMax"`
	Jumlah         int    `json:"jumlah"`
}

type CasnTopInstansiQuota struct {
	Name         string `json:"name"`
	Abbr         string `json:"abbr"`
	FormasiCount int    `json:"formasiCount"`
	Kebutuhan    int    `json:"kebutuhan"`
	AvgSalaryMax *int   `json:"avgSalaryMax"`
}

type CasnCountBucket struct {
	Name         string `json:"name"`
	FormasiCount int    `json:"formasiCount"`
	Kebutuhan    int    `json:"kebutuhan"`
}

type CasnPelamarRow struct {
	Rank            int     `json:"rank"`
	Name            string  `json:"name"`
	BknLabel        string  `json:"bknLabel"`
	FormasiCount    int     `json:"formasiCount"`
	Kebutuhan       int     `json:"kebutuhan"`
	Pelamar         int     `json:"pelamar"`
	Submit          int     `json:"submit"`
	SubmitPct       float64 `json:"submitPct"`
	PelamarPerKuota float64 `json:"pelamarPerKuota"`
	SubmitPerKuota  float64 `json:"submitPerKuota"`
}

type CasnPelamarSnapshot struct {
	AsOf         string           `json:"asOf"`
	Source       string           `json:"source"`
	TotalPelamar int              `json:"totalPelamar"`
	TotalSubmit  int              `json:"totalSubmit"`
	SubmitPct    float64          `json:"submitPct"`
	Rows         []CasnPelamarRow `json:"rows"`
}

type CasnFormasiStats struct {
	EventID            string                  `json:"eventId"`
	NamaEvent          string                  `json:"namaEvent"`
	TotalFormasi       int                     `json:"totalFormasi"`
	TotalKebutuhan     int                     `json:"totalKebutuhan"`
	InstansiCount      int                     `json:"instansiCount"`
	AvgSalaryMax       *int                    `json:"avgSalaryMax"`
	HighestSalaryMax   *int                    `json:"highestSalaryMax"`
	TopSalaryPositions []CasnTopSalaryPosition `json:"topSalaryPositions"`
	TopInstansiByQuota []CasnTopInstansiQuota  `json:"topInstansiByQuota"`
	TopPendidikan      []CasnCountBucket       `json:"topPendidikan"`
	JenisFormasiDist   []CasnCountBucket       `json:"jenisFormasiDist"`
	PelamarSnapshot    *CasnPelamarSnapshot    `json:"pelamarSnapshot"`
}

func GetCasnFormasiStats(requestedEventID string) (*CasnFormasiStats, error) {
	dataset, err := GetEventDataset(requestedEventID)
	if err != nil {
		return nil, err
	}

	salarySum := 0.0
	salaryCount := 0
	var highestSalaryMax *int

	bestSalary := make(map[string]*CasnTopSalaryPosition)
	bestOrder := make([]string, 0, 256)

	type instAggRec struct {
		formasiCount int
		kebutuhan    int
		salSum       float64
		salCnt       int
	}
	instAgg := make(map[string]*instAggRec)
	instOrder := make([]string, 0, 64)

	type cntAgg struct {
		formasiCount int
		kebutuhan    int
	}
	pendAgg := make(map[string]*cntAgg)
	pendOrder := make([]string, 0, 256)
	jfAgg := make(map[string]*cntAgg)
	jfOrder := make([]string, 0, 16)

	for i := range dataset.rows {
		r := &dataset.rows[i]
		salMax := 0
		if r.penghasilanMax != nil && *r.penghasilanMax > 0 {
			salMax = *r.penghasilanMax
		}
		if salMax > 0 {
			salarySum += float64(salMax)
			salaryCount++
			if highestSalaryMax == nil || salMax > *highestSalaryMax {
				v := salMax
				highestSalaryMax = &v
			}
			key := r.instansi + "::" + r.namaJabatan
			if ex, ok := bestSalary[key]; !ok {
				bestSalary[key] = &CasnTopSalaryPosition{
					ID:             r.id,
					NamaJabatan:    r.namaJabatan,
					Instansi:       r.instansi,
					JenisPengadaan: r.jenisPengadaan,
					JenisFormasi:   r.jenisFormasi,
					PenghasilanMin: r.penghasilanMin,
					PenghasilanMax: salMax,
					Jumlah:         r.jumlah,
				}
				bestOrder = append(bestOrder, key)
			} else {
				ex.Jumlah += r.jumlah
				if salMax > ex.PenghasilanMax {
					ex.PenghasilanMax = salMax
					ex.PenghasilanMin = r.penghasilanMin
				}
			}
		}

		if ia, ok := instAgg[r.instansi]; ok {
			ia.formasiCount++
			ia.kebutuhan += r.jumlah
			if salMax > 0 {
				ia.salSum += float64(salMax)
				ia.salCnt++
			}
		} else {
			rec := &instAggRec{formasiCount: 1, kebutuhan: r.jumlah}
			if salMax > 0 {
				rec.salSum = float64(salMax)
				rec.salCnt = 1
			}
			instAgg[r.instansi] = rec
			instOrder = append(instOrder, r.instansi)
		}

		if ja, ok := jfAgg[r.jenisFormasi]; ok {
			ja.formasiCount++
			ja.kebutuhan += r.jumlah
		} else {
			jfAgg[r.jenisFormasi] = &cntAgg{formasiCount: 1, kebutuhan: r.jumlah}
			jfOrder = append(jfOrder, r.jenisFormasi)
		}

		if r.namaPendidikan != "" {
			seenPend := make(map[string]bool)
			for _, rawP := range strings.Split(r.namaPendidikan, "|") {
				pt := strings.TrimSpace(rawP)
				if pt == "" || seenPend[pt] {
					continue
				}
				seenPend[pt] = true
				if pa, ok := pendAgg[pt]; ok {
					pa.formasiCount++
					pa.kebutuhan += r.jumlah
				} else {
					pendAgg[pt] = &cntAgg{formasiCount: 1, kebutuhan: r.jumlah}
					pendOrder = append(pendOrder, pt)
				}
			}
		}
	}

	topSalary := make([]CasnTopSalaryPosition, 0, len(bestOrder))
	for _, k := range bestOrder {
		topSalary = append(topSalary, *bestSalary[k])
	}
	sort.SliceStable(topSalary, func(i, j int) bool {
		if topSalary[i].PenghasilanMax != topSalary[j].PenghasilanMax {
			return topSalary[i].PenghasilanMax > topSalary[j].PenghasilanMax
		}
		return topSalary[i].Jumlah > topSalary[j].Jumlah
	})
	if len(topSalary) > 15 {
		topSalary = topSalary[:15]
	}

	topInst := make([]CasnTopInstansiQuota, 0, len(instOrder))
	for _, name := range instOrder {
		agg := instAgg[name]
		var avgSal *int
		if agg.salCnt > 0 {
			v := int(jsRound(agg.salSum / float64(agg.salCnt)))
			avgSal = &v
		}
		topInst = append(topInst, CasnTopInstansiQuota{
			Name:         name,
			Abbr:         makeInstansiAbbr(name),
			FormasiCount: agg.formasiCount,
			Kebutuhan:    agg.kebutuhan,
			AvgSalaryMax: avgSal,
		})
	}
	sort.SliceStable(topInst, func(i, j int) bool {
		return topInst[i].Kebutuhan > topInst[j].Kebutuhan
	})
	if len(topInst) > 12 {
		topInst = topInst[:12]
	}

	topPend := make([]CasnCountBucket, 0, len(pendOrder))
	for _, name := range pendOrder {
		agg := pendAgg[name]
		topPend = append(topPend, CasnCountBucket{Name: name, FormasiCount: agg.formasiCount, Kebutuhan: agg.kebutuhan})
	}
	sort.SliceStable(topPend, func(i, j int) bool {
		return topPend[i].FormasiCount > topPend[j].FormasiCount
	})
	if len(topPend) > 15 {
		topPend = topPend[:15]
	}

	jfDist := make([]CasnCountBucket, 0, len(jfOrder))
	for _, name := range jfOrder {
		agg := jfAgg[name]
		jfDist = append(jfDist, CasnCountBucket{Name: name, FormasiCount: agg.formasiCount, Kebutuhan: agg.kebutuhan})
	}
	sort.SliceStable(jfDist, func(i, j int) bool {
		return jfDist[i].Kebutuhan > jfDist[j].Kebutuhan
	})

	var pelamarSnap *CasnPelamarSnapshot
	if IsCasnNasional2026Event(dataset.eventID) {
		pRows := make([]CasnPelamarRow, 0, len(dataset.facets.Instansi))
		for _, f := range dataset.facets.Instansi {
			if f.Pelamar == nil || f.Submit == nil || f.PelamarRank == nil || f.SubmitPct == nil || f.PelamarPerKuota == nil || f.SubmitPerKuota == nil {
				continue
			}
			pRows = append(pRows, CasnPelamarRow{
				Rank:            *f.PelamarRank,
				Name:            f.Name,
				BknLabel:        f.BknLabel,
				FormasiCount:    f.Count,
				Kebutuhan:       f.Kebutuhan,
				Pelamar:         *f.Pelamar,
				Submit:          *f.Submit,
				SubmitPct:       *f.SubmitPct,
				PelamarPerKuota: *f.PelamarPerKuota,
				SubmitPerKuota:  *f.SubmitPerKuota,
			})
		}
		sort.SliceStable(pRows, func(i, j int) bool {
			return pRows[i].Rank < pRows[j].Rank
		})
		if len(pRows) > 0 {
			pelamarSnap = &CasnPelamarSnapshot{
				AsOf:         BknPelamar2026Totals.AsOf,
				Source:       BknPelamar2026Totals.Source,
				TotalPelamar: BknPelamar2026Totals.TotalPelamar,
				TotalSubmit:  BknPelamar2026Totals.TotalSubmit,
				SubmitPct:    BknPelamar2026Totals.SubmitPct,
				Rows:         pRows,
			}
		}
	}

	var avgSalMax *int
	if salaryCount > 0 {
		v := int(jsRound(salarySum / float64(salaryCount)))
		avgSalMax = &v
	}
	namaEvent := "Seleksi CASN 2026"
	if len(dataset.rows) > 0 && dataset.rows[0].namaEvent != "" {
		namaEvent = dataset.rows[0].namaEvent
	}

	return &CasnFormasiStats{
		EventID:            dataset.eventID,
		NamaEvent:          namaEvent,
		TotalFormasi:       dataset.facets.TotalRows,
		TotalKebutuhan:     dataset.facets.TotalKebutuhan,
		InstansiCount:      len(dataset.facets.Instansi),
		AvgSalaryMax:       avgSalMax,
		HighestSalaryMax:   highestSalaryMax,
		TopSalaryPositions: topSalary,
		TopInstansiByQuota: topInst,
		TopPendidikan:      topPend,
		JenisFormasiDist:   jfDist,
		PelamarSnapshot:    pelamarSnap,
	}, nil
}

type BknJabatanCatalogItem struct {
	NamaJabatan         string   `json:"namaJabatan"`
	TotalKuota          int      `json:"totalKuota"`
	FormasiRows         int      `json:"formasiRows"`
	InstansiCount       int      `json:"instansiCount"`
	SampleInstansi      []string `json:"sampleInstansi"`
	JobdescSnippet      string   `json:"jobdescSnippet"`
	RecommendedSkbSlug  string   `json:"recommendedSkbSlug"`
	RecommendedSkbLabel string   `json:"recommendedSkbLabel"`
	MaterialSlug        string   `json:"materialSlug"`
}

var (
	jabatanCatMu    sync.Mutex
	jabatanCatCache *struct {
		fetchedAt int64
		items     []BknJabatanCatalogItem
	}
)

func trimJobdescSnippet(raw string) string {
	clean := strings.TrimSpace(reWhitespace.ReplaceAllString(raw, " "))
	if clean == "" {
		return ""
	}
	r := []rune(clean)
	if len(r) <= 220 {
		return clean
	}
	return strings.TrimRight(string(r[:217]), " ") + "..."
}

func GetBknJabatanCatalog() []BknJabatanCatalogItem {
	jabatanCatMu.Lock()
	if jabatanCatCache != nil && time.Now().UnixMilli()-jabatanCatCache.fetchedAt < spfCacheTTLMs && len(jabatanCatCache.items) > 0 {
		out := append([]BknJabatanCatalogItem{}, jabatanCatCache.items...)
		jabatanCatMu.Unlock()
		return out
	}
	jabatanCatMu.Unlock()

	events, err := GetCasnEvents()
	if err != nil {
		return []BknJabatanCatalogItem{}
	}

	type jabRec struct {
		namaJabatan    string
		totalKuota     int
		formasiRows    int
		instOrder      []string
		instSet        map[string]bool
		jobdescSnippet string
	}
	byJab := make(map[string]*jabRec)
	jabOrder := make([]string, 0, 512)

	for _, ev := range events {
		ds, err := GetEventDataset(ev.EventID)
		if err != nil || ds == nil {
			continue
		}
		for i := range ds.rows {
			r := &ds.rows[i]
			name := strings.TrimSpace(r.namaJabatan)
			if name == "" || name == "-" {
				continue
			}
			key := strings.ToLower(name)
			rec, ok := byJab[key]
			if !ok {
				rec = &jabRec{
					namaJabatan:    name,
					totalKuota:     r.jumlah,
					formasiRows:    1,
					instSet:        map[string]bool{},
					jobdescSnippet: trimJobdescSnippet(r.jobdesc),
				}
				if r.instansi != "" && r.instansi != "-" {
					rec.instSet[r.instansi] = true
					rec.instOrder = append(rec.instOrder, r.instansi)
				}
				byJab[key] = rec
				jabOrder = append(jabOrder, key)
			} else {
				rec.totalKuota += r.jumlah
				rec.formasiRows++
				if r.instansi != "" && r.instansi != "-" && !rec.instSet[r.instansi] {
					rec.instSet[r.instansi] = true
					rec.instOrder = append(rec.instOrder, r.instansi)
				}
				if rec.jobdescSnippet == "" && r.jobdesc != "" {
					rec.jobdescSnippet = trimJobdescSnippet(r.jobdesc)
				}
			}
		}
	}

	items := make([]BknJabatanCatalogItem, 0, len(jabOrder))
	for _, k := range jabOrder {
		e := byJab[k]
		rec := MatchRecommendedSkb(e.namaJabatan)
		sample := e.instOrder
		if len(sample) > 3 {
			sample = sample[:3]
		}
		if sample == nil {
			sample = []string{}
		}
		items = append(items, BknJabatanCatalogItem{
			NamaJabatan:         e.namaJabatan,
			TotalKuota:          e.totalKuota,
			FormasiRows:         e.formasiRows,
			InstansiCount:       len(e.instSet),
			SampleInstansi:      sample,
			JobdescSnippet:      e.jobdescSnippet,
			RecommendedSkbSlug:  rec.Slug,
			RecommendedSkbLabel: rec.Label,
			MaterialSlug:        rec.MaterialSlug,
		})
	}
	sort.SliceStable(items, func(i, j int) bool {
		if items[i].TotalKuota != items[j].TotalKuota {
			return items[i].TotalKuota > items[j].TotalKuota
		}
		if items[i].InstansiCount != items[j].InstansiCount {
			return items[i].InstansiCount > items[j].InstansiCount
		}
		return compareID(items[i].NamaJabatan, items[j].NamaJabatan) < 0
	})

	if len(items) > 0 {
		jabatanCatMu.Lock()
		jabatanCatCache = &struct {
			fetchedAt int64
			items     []BknJabatanCatalogItem
		}{fetchedAt: time.Now().UnixMilli(), items: items}
		jabatanCatMu.Unlock()
	}
	return items
}

type CasnInstansiPortal struct {
	InstansiNama string  `json:"instansiNama"`
	PortalLink   *string `json:"portalLink"`
}

type CasnNasionalSchedule struct {
	FetchedAt       int64                `json:"fetchedAt"`
	EventID         string               `json:"eventId"`
	EventNama       string               `json:"eventNama"`
	EventTahun      string               `json:"eventTahun"`
	InstansiCount   int                  `json:"instansiCount"`
	Tahapan         []BknTahapanStage    `json:"tahapan"`
	InstansiPortals []CasnInstansiPortal `json:"instansiPortals"`
}

func GetCasnNasionalSchedule() *CasnNasionalSchedule {
	data := GetBknTahapanData()
	var nasional *BknEventScheduleGroup
	for i := range data.Events {
		if data.Events[i].EventID == BknPelamar2026EventID {
			nasional = &data.Events[i]
			break
		}
	}
	if nasional == nil {
		for i := range data.Events {
			if strings.Contains(strings.ToLower(data.Events[i].EventNama), "nasional") {
				nasional = &data.Events[i]
				break
			}
		}
	}
	if nasional == nil && len(data.Events) > 0 {
		nasional = &data.Events[0]
	}
	if nasional == nil || len(nasional.Instansi) == 0 {
		return nil
	}

	bestIdx := 0
	for i := 1; i < len(nasional.Instansi); i++ {
		if len(nasional.Instansi[i].Tahapan) > len(nasional.Instansi[bestIdx].Tahapan) {
			bestIdx = i
		}
	}

	stages := make([]BknTahapanStage, len(nasional.Instansi[bestIdx].Tahapan))
	for i, st := range nasional.Instansi[bestIdx].Tahapan {
		st.Link = nil
		stages[i] = st
	}
	portals := make([]CasnInstansiPortal, len(nasional.Instansi))
	for i, inst := range nasional.Instansi {
		portals[i] = CasnInstansiPortal{
			InstansiNama: inst.InstansiNama,
			PortalLink:   inst.PortalLink,
		}
	}

	return &CasnNasionalSchedule{
		FetchedAt:       data.FetchedAt,
		EventID:         nasional.EventID,
		EventNama:       nasional.EventNama,
		EventTahun:      nasional.EventTahun,
		InstansiCount:   len(nasional.Instansi),
		Tahapan:         stages,
		InstansiPortals: portals,
	}
}
