package casn

import (
	"math"
	"sort"
	"strings"
)

type CasnQuadrantItem struct {
	CanonicalInstansi       string  `json:"canonicalInstansi"`
	ShortName               string  `json:"shortName"`
	Slug                    string  `json:"slug"`
	LogoPath                *string `json:"logoPath"`
	Category                string  `json:"category"`
	PelamarRank             int     `json:"pelamarRank"`
	Pelamar                 int     `json:"pelamar"`
	Submit                  int     `json:"submit"`
	SubmitPct               float64 `json:"submitPct"`
	TotalKuota              int     `json:"totalKuota"`
	TotalFormasi            int     `json:"totalFormasi"`
	PelamarPerKuota         float64 `json:"pelamarPerKuota"`
	SubmitPerKuota          float64 `json:"submitPerKuota"`
	AvgSalaryMax            int     `json:"avgSalaryMax"`
	HighestSalaryMax        int     `json:"highestSalaryMax"`
	LowestSalaryMin         *int    `json:"lowestSalaryMin"`
	TopJabatan              string  `json:"topJabatan"`
	MatchesJurusan          bool    `json:"matchesJurusan"`
	MatchedFormasiCount     int     `json:"matchedFormasiCount"`
	MatchedKuota            int     `json:"matchedKuota"`
	MatchedAvgSalaryMax     int     `json:"matchedAvgSalaryMax"`
	MatchedHighestSalaryMax int     `json:"matchedHighestSalaryMax"`
	MatchedTopJabatan       string  `json:"matchedTopJabatan"`
	SkbMode                 string  `json:"skbMode"`
	SkbShortBadge           string  `json:"skbShortBadge"`
	SkbHeadline             string  `json:"skbHeadline"`
	HasDisqualifyingStage   bool    `json:"hasDisqualifyingStage"`
}

type CasnQuadrantResult struct {
	EventID              string             `json:"eventId"`
	AsOf                 string             `json:"asOf"`
	Jurusan              string             `json:"jurusan"`
	TotalInstansi        int                `json:"totalInstansi"`
	MatchedInstansiCount int                `json:"matchedInstansiCount"`
	MedianRatio          float64            `json:"medianRatio"`
	MedianAvgSalary      int                `json:"medianAvgSalary"`
	MedianMaxSalary      int                `json:"medianMaxSalary"`
	Items                []CasnQuadrantItem `json:"items"`
}

type quadrantInstMeta struct {
	shortName             string
	slug                  string
	logoPath              string
	category              string
	skbMode               string
	skbShortBadge         string
	skbHeadline           string
	hasDisqualifyingStage bool
}

var quadrantMetaByLower = map[string]quadrantInstMeta{
	"kementerian kehutanan": {
		shortName:             "Kemenhut",
		slug:                  "kementerian-kehutanan",
		logoPath:              "/logos/instansi/kemenhut.png",
		category:              "Kementerian",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 50-60% + Kesamaptaan & Kesehatan (Gugur)",
		skbHeadline:           "Polhut & Manggala Agni: CAT 50-60% + Kesamaptaan 30-40% + Kesehatan (Gugur)",
		hasDisqualifyingStage: true,
	},
	"kementerian imigrasi dan pemasyarakatan": {
		shortName:             "Kemenimipas",
		slug:                  "kementerian-imigrasi-dan-pemasyarakatan",
		logoPath:              "/logos/instansi/kemenimipas.png",
		category:              "Kementerian",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 50-70% + Kesehatan & Kesamaptaan (Gugur)",
		skbHeadline:           "CAT 50-70% + Kesehatan (Menggugurkan) + Kesamaptaan SLTA (Menggugurkan)",
		hasDisqualifyingStage: true,
	},
	"kementerian hukum": {
		shortName:             "Kemenkum",
		slug:                  "kementerian-hukum",
		logoPath:              "/logos/instansi/kemenkum.png",
		category:              "Kementerian",
		skbMode:               "full_cat",
		skbShortBadge:         "Full CAT 100%",
		skbHeadline:           "SKB Full CAT BKN (100%), Tidak Menggugurkan",
		hasDisqualifyingStage: false,
	},
	"kementerian hak asasi manusia": {
		shortName:             "Kemenham",
		slug:                  "kementerian-hak-asasi-manusia",
		logoPath:              "/logos/instansi/kemenham.png",
		category:              "Kementerian",
		skbMode:               "tambahan_non_gugur",
		skbShortBadge:         "CAT 50% + Praktik & Wawancara",
		skbHeadline:           "CAT BKN 50% + Tes Praktik Kerja 40% + Wawancara 10%",
		hasDisqualifyingStage: false,
	},
	"kementerian kesehatan": {
		shortName:             "Kemenkes",
		slug:                  "kementerian-kesehatan",
		logoPath:              "/logos/instansi/kemenkes.png",
		category:              "Kementerian",
		skbMode:               "tambahan_non_gugur",
		skbShortBadge:         "Full CAT (Nakes) / Tambahan Non-Gugur (Medis)",
		skbHeadline:           "Tenaga Kesehatan Full CAT 100%; Tenaga Medis + Portofolio & Wawancara (Non-Gugur)",
		hasDisqualifyingStage: false,
	},
	"kementerian pendidikan tinggi, sains, dan teknologi": {
		shortName:             "Kemdiktisaintek",
		slug:                  "kemdiktisaintek",
		logoPath:              "/logos/instansi/kemdiktisaintek.png",
		category:              "Kementerian",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 80% + Microteaching/Psikotes (Gugur)",
		skbHeadline:           "Dosen: CAT 80% + Microteaching 10% (NAB 12,5 · Gugur) + Wawancara 10%",
		hasDisqualifyingStage: true,
	},
	"kementerian agama": {
		shortName:             "Kemenag",
		slug:                  "kementerian-agama",
		logoPath:              "/logos/instansi/kemenag.png",
		category:              "Kementerian",
		skbMode:               "tambahan_non_gugur",
		skbShortBadge:         "CAT 50% + Moderasi Beragama (Non-Gugur)",
		skbHeadline:           "CAT BKN 50% + Praktik & Wawancara Moderasi Beragama 50% (Non-Gugur)",
		hasDisqualifyingStage: false,
	},
	"kementerian pendidikan dasar dan menengah": {
		shortName:             "Kemendikdasmen",
		slug:                  "kemendikdasmen",
		logoPath:              "/logos/instansi/kemendikdasmen.png",
		category:              "Kementerian",
		skbMode:               "tambahan_non_gugur",
		skbShortBadge:         "CAT 50% + Praktik & Inggris (Non-Gugur)",
		skbHeadline:           "JF Guru: CAT 50% + Praktik Mengajar 35% + Bhs. Inggris 15% (Non-Gugur)",
		hasDisqualifyingStage: false,
	},
	"kementerian pertanian": {
		shortName:             "Kementan",
		slug:                  "kementerian-pertanian",
		logoPath:              "/logos/instansi/kementan.png",
		category:              "Kementerian",
		skbMode:               "tambahan_non_gugur",
		skbShortBadge:         "CAT BKN + SKB Non-CAT",
		skbHeadline:           "SKB CAT BKN + SKB Tambahan Non-CAT pada Jabatan Tertentu",
		hasDisqualifyingStage: false,
	},
	"kementerian kelautan dan perikanan": {
		shortName:             "KKP",
		slug:                  "kementerian-kelautan-dan-perikanan",
		logoPath:              "/logos/instansi/kkp.png",
		category:              "Kementerian",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 50% + Tambahan 50% (Fisik Lapangan Gugur)",
		skbHeadline:           "CAT BKN 50% + SKB Tambahan 50% (Kesamaptaan/Fisik Gugur di Formasi Kapal)",
		hasDisqualifyingStage: true,
	},
	"kementerian keuangan": {
		shortName:             "Kemenkeu",
		slug:                  "kementerian-keuangan",
		logoPath:              "/logos/instansi/kemenkeu.png",
		category:              "Kementerian",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 50% + Psikotes & TKK (Menggugurkan)",
		skbHeadline:           "CAT 50% + Psikotes 30% (Menggugurkan) + TKK 20% (Menggugurkan)",
		hasDisqualifyingStage: true,
	},
	"kementerian koperasi": {
		shortName:             "Kemenkop",
		slug:                  "kementerian-koperasi",
		logoPath:              "/logos/instansi/kemenkop.png",
		category:              "Kementerian",
		skbMode:               "full_cat",
		skbShortBadge:         "Full CAT 100%",
		skbHeadline:           "SKB Full CAT BKN (100%) + Opsi Afirmasi Khusus",
		hasDisqualifyingStage: false,
	},
	"kementerian luar negeri": {
		shortName:             "Kemlu",
		slug:                  "kementerian-luar-negeri",
		logoPath:              "/logos/instansi/kemenlu.png",
		category:              "Kementerian",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 50% + Bhs. Asing 40% + Kesehatan (Gugur)",
		skbHeadline:           "CAT 50% + Bahasa Asing/Esai 40% + Wawancara 10% + Kesehatan Fisik/Jiwa (Gugur)",
		hasDisqualifyingStage: true,
	},
	"kementerian kependudukan dan pembangunan keluarga/badan kependudukan dan keluarga berencana nasional": {
		shortName:             "Kemendukbangga / BKKBN",
		slug:                  "bkkbn",
		logoPath:              "/logos/instansi/bkkbn.png",
		category:              "Kementerian",
		skbMode:               "full_cat",
		skbShortBadge:         "Full CAT 100%",
		skbHeadline:           "SKB Full CAT BKN (100%), Tanpa Tes Non-CAT",
		hasDisqualifyingStage: false,
	},
	"badan gizi nasional": {
		shortName:             "BGN",
		slug:                  "badan-gizi-nasional",
		logoPath:              "/logos/instansi/bgn.png",
		category:              "Lembaga",
		skbMode:               "full_cat",
		skbShortBadge:         "Full CAT 100%",
		skbHeadline:           "SKB Full CAT BKN (100%), Tanpa Tes Tambahan",
		hasDisqualifyingStage: false,
	},
	"badan pusat statistik": {
		shortName:             "BPS",
		slug:                  "badan-pusat-statistik",
		logoPath:              "/logos/instansi/bps.png",
		category:              "Lembaga",
		skbMode:               "full_cat",
		skbShortBadge:         "Full CAT 100%",
		skbHeadline:           "SKB Full CAT BKN (100%), Tanpa Wawancara / Fisik",
		hasDisqualifyingStage: false,
	},
	"badan pemeriksa keuangan": {
		shortName:             "BPK",
		slug:                  "badan-pemeriksa-keuangan",
		logoPath:              "/logos/instansi/bpk.png",
		category:              "Lembaga",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 50% + Psikologi & Psikiatri (Menggugurkan)",
		skbHeadline:           "CAT 50% + Psikologi 25% & Psikiatri 15% (NAB 51 · Menggugurkan) + Wawancara 10%",
		hasDisqualifyingStage: true,
	},
	"badan pengawasan keuangan dan pembangunan": {
		shortName:             "BPKP",
		slug:                  "bpkp",
		logoPath:              "/logos/instansi/bpkp.png",
		category:              "Lembaga",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 50% + Psikotes NAB 61 (Menggugurkan)",
		skbHeadline:           "CAT BKN 50% + Psikotes 40% (NAB 61 · Menggugurkan) + Wawancara 10%",
		hasDisqualifyingStage: true,
	},
	"badan intelijen negara": {
		shortName:             "BIN",
		slug:                  "badan-intelijen-negara",
		logoPath:              "/logos/instansi/bin.png",
		category:              "Lembaga",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "Psikologi, Kesehatan, Jasmani & MI (Menggugurkan)",
		skbHeadline:           "SKB Intelijen Terpusat: Psikologi, Kesehatan, Kesamaptaan & Mental Ideologi (Gugur)",
		hasDisqualifyingStage: true,
	},
	"badan siber dan sandi negara": {
		shortName:             "BSSN",
		slug:                  "bssn",
		logoPath:              "/logos/instansi/bssn.png",
		category:              "Lembaga",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 50% + Potensi 50% + Kesehatan & Litpers (Gugur)",
		skbHeadline:           "CAT 50% + Seleksi Potensi 50% + Kesehatan & Litpers (Sistem Gugur)",
		hasDisqualifyingStage: true,
	},
	"kejaksaan republik indonesia": {
		shortName:             "Kejaksaan RI",
		slug:                  "kejaksaan-ri",
		logoPath:              "/logos/instansi/kejaksaan.png",
		category:              "Penegak Hukum",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 50% + Praktik + Kesehatan/Psiko (Gugur)",
		skbHeadline:           "CAT 50% + Praktik 40% + Wawancara 10% + Kesehatan/Jiwa/Psikotes (Menggugurkan)",
		hasDisqualifyingStage: true,
	},
	"mahkamah agung ri": {
		shortName:             "Mahkamah Agung",
		slug:                  "mahkamah-agung",
		logoPath:              "/logos/instansi/ma.png",
		category:              "Penegak Hukum",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT 50% + Kesamaptaan / Psikotes",
		skbHeadline:           "CAT 50% + Subtes Tambahan 50% (Kesamaptaan Menggugurkan di Formasi Pengamanan)",
		hasDisqualifyingStage: true,
	},
	"kepolisian negara": {
		shortName:             "Polri (CPNS)",
		slug:                  "polri",
		logoPath:              "/logos/instansi/polri.png",
		category:              "Penegak Hukum",
		skbMode:               "tambahan_gugur",
		skbShortBadge:         "CAT + Rikkes, Psikologi & Jasmani (Gugur)",
		skbHeadline:           "SKB CAT BKN + Pemeriksaan Kesehatan (Rikkes), Psikologi & Kesamaptaan (Gugur)",
		hasDisqualifyingStage: true,
	},
}

func calcMedianFloat(nums []float64) float64 {
	valid := make([]float64, 0, len(nums))
	for _, n := range nums {
		if !math.IsNaN(n) && !math.IsInf(n, 0) && n > 0 {
			valid = append(valid, n)
		}
	}
	if len(valid) == 0 {
		return 0
	}
	sort.Float64s(valid)
	mid := len(valid) / 2
	if len(valid)%2 == 1 {
		return valid[mid]
	}
	return (valid[mid-1] + valid[mid]) / 2
}

func matchesJurusanTokens(pendidikanLow, groupPendLow, jabatanLow string, tokens []string) bool {
	for _, tok := range tokens {
		if strings.Contains(pendidikanLow, tok) ||
			strings.Contains(groupPendLow, tok) ||
			strings.Contains(jabatanLow, tok) {
			return true
		}
	}
	return false
}

func GetCasnQuadrantData(rawJurusan string) (*CasnQuadrantResult, error) {
	dataset, err := GetEventDataset(BknPelamar2026EventID)
	if err != nil {
		return nil, err
	}

	jurusan := sliceCap(strings.TrimSpace(rawJurusan), 100)
	lowJurusan := strings.ToLower(jurusan)

	var tokens []string
	if len([]rune(lowJurusan)) >= 2 {
		if lowJurusan == "sma/smk" || lowJurusan == "sma" || lowJurusan == "slta" {
			tokens = []string{"sma", "smk", "slta", "sederajat"}
		} else if strings.Contains(lowJurusan, "/") {
			for _, part := range strings.Split(lowJurusan, "/") {
				p := strings.TrimSpace(part)
				if len([]rune(p)) >= 2 {
					tokens = append(tokens, p)
				}
			}
		} else {
			tokens = []string{lowJurusan}
		}
	}
	hasFilter := len(tokens) > 0

	type instAgg struct {
		totalKuota   int
		totalFormasi int
		salSum       float64
		salCnt       int
		maxSal       int
		minSal       *int
		topJabatan   string
		mFormasi     int
		mKuota       int
		mSalSum      float64
		mSalCnt      int
		mMaxSal      int
		mTopJabatan  string
	}

	byInst := make(map[string]*instAgg, 32)
	for i := range dataset.rows {
		r := &dataset.rows[i]
		key := r.lowInstansi
		agg, ok := byInst[key]
		if !ok {
			agg = &instAgg{topJabatan: r.namaJabatan}
			byInst[key] = agg
		}

		agg.totalFormasi++
		agg.totalKuota += r.jumlah

		salMax := 0
		if r.penghasilanMax != nil && *r.penghasilanMax > 0 {
			salMax = *r.penghasilanMax
		}
		salMin := 0
		if r.penghasilanMin != nil && *r.penghasilanMin > 0 {
			salMin = *r.penghasilanMin
		}

		if salMax > 0 {
			agg.salSum += float64(salMax)
			agg.salCnt++
			if salMax > agg.maxSal {
				agg.maxSal = salMax
				agg.topJabatan = r.namaJabatan
			}
		}
		if salMin > 0 && (agg.minSal == nil || salMin < *agg.minSal) {
			v := salMin
			agg.minSal = &v
		}

		if !hasFilter || matchesJurusanTokens(r.lowPendidikan, r.lowGroupPendidikan, r.lowJabatan, tokens) {
			agg.mFormasi++
			agg.mKuota += r.jumlah
			if salMax > 0 {
				agg.mSalSum += float64(salMax)
				agg.mSalCnt++
				if salMax > agg.mMaxSal {
					agg.mMaxSal = salMax
					agg.mTopJabatan = r.namaJabatan
				}
			} else if agg.mTopJabatan == "" {
				agg.mTopJabatan = r.namaJabatan
			}
		}
	}

	items := make([]CasnQuadrantItem, 0, len(BknPelamar2026Rows))
	ratioNums := make([]float64, 0, len(BknPelamar2026Rows))
	avgSalNums := make([]float64, 0, len(BknPelamar2026Rows))
	maxSalNums := make([]float64, 0, len(BknPelamar2026Rows))
	matchedCount := 0

	for _, row := range BknPelamar2026Rows {
		key := strings.ToLower(row.CanonicalInstansi)
		agg := byInst[key]

		totalKuota := 1
		totalFormasi := 0
		avgSalaryMax := 0
		highestSalaryMax := 0
		var lowestSalaryMin *int
		topJabatan := "Jabatan Fungsional"

		mFormasi := 0
		mKuota := 0
		mAvgSalaryMax := 0
		mHighestSalaryMax := 0
		mTopJabatan := ""

		if agg != nil {
			if agg.totalKuota > 1 {
				totalKuota = agg.totalKuota
			}
			totalFormasi = agg.totalFormasi
			if agg.salCnt > 0 {
				avgSalaryMax = int(jsRound(agg.salSum / float64(agg.salCnt)))
			}
			highestSalaryMax = agg.maxSal
			lowestSalaryMin = agg.minSal
			if agg.topJabatan != "" {
				topJabatan = agg.topJabatan
			}
			mFormasi = agg.mFormasi
			mKuota = agg.mKuota
			if agg.mSalCnt > 0 {
				mAvgSalaryMax = int(jsRound(agg.mSalSum / float64(agg.mSalCnt)))
			} else {
				mAvgSalaryMax = avgSalaryMax
			}
			if agg.mMaxSal > 0 {
				mHighestSalaryMax = agg.mMaxSal
			} else {
				mHighestSalaryMax = highestSalaryMax
			}
			mTopJabatan = agg.mTopJabatan
		}
		if mTopJabatan == "" {
			mTopJabatan = topJabatan
		}

		matchesJurusan := !hasFilter || mFormasi > 0
		if matchesJurusan {
			matchedCount++
		}

		meta, hasMeta := quadrantMetaByLower[key]
		shortName := row.BknLabel
		slug := "kementerian-keuangan"
		var logoPath *string
		category := "Kementerian / Lembaga"
		skbMode := "tambahan_gugur"
		skbShortBadge := "SKB Tambahan"
		skbHeadline := "SKB sesuai ketentuan instansi"
		hasDisqualifying := true
		if hasMeta {
			shortName = meta.shortName
			slug = meta.slug
			if meta.logoPath != "" {
				lp := meta.logoPath
				logoPath = &lp
			}
			category = meta.category
			skbMode = meta.skbMode
			skbShortBadge = meta.skbShortBadge
			skbHeadline = meta.skbHeadline
			hasDisqualifying = meta.hasDisqualifyingStage
		}

		submitPct := 0.0
		if row.Pelamar > 0 {
			submitPct = jsRound((float64(row.Submit)/float64(row.Pelamar))*1000) / 10
		}
		pelamarPerKuota := jsRound((float64(row.Pelamar)/float64(totalKuota))*10) / 10
		submitPerKuota := jsRound((float64(row.Submit)/float64(totalKuota))*10) / 10

		ratioNums = append(ratioNums, pelamarPerKuota)
		avgSalNums = append(avgSalNums, float64(avgSalaryMax))
		maxSalNums = append(maxSalNums, float64(highestSalaryMax))

		items = append(items, CasnQuadrantItem{
			CanonicalInstansi:       row.CanonicalInstansi,
			ShortName:               shortName,
			Slug:                    slug,
			LogoPath:                logoPath,
			Category:                category,
			PelamarRank:             row.Rank,
			Pelamar:                 row.Pelamar,
			Submit:                  row.Submit,
			SubmitPct:               submitPct,
			TotalKuota:              totalKuota,
			TotalFormasi:            totalFormasi,
			PelamarPerKuota:         pelamarPerKuota,
			SubmitPerKuota:          submitPerKuota,
			AvgSalaryMax:            avgSalaryMax,
			HighestSalaryMax:        highestSalaryMax,
			LowestSalaryMin:         lowestSalaryMin,
			TopJabatan:              topJabatan,
			MatchesJurusan:          matchesJurusan,
			MatchedFormasiCount:     mFormasi,
			MatchedKuota:            mKuota,
			MatchedAvgSalaryMax:     mAvgSalaryMax,
			MatchedHighestSalaryMax: mHighestSalaryMax,
			MatchedTopJabatan:       mTopJabatan,
			SkbMode:                 skbMode,
			SkbShortBadge:           skbShortBadge,
			SkbHeadline:             skbHeadline,
			HasDisqualifyingStage:   hasDisqualifying,
		})
	}

	return &CasnQuadrantResult{
		EventID:              BknPelamar2026EventID,
		AsOf:                 BknPelamar2026Totals.ShortAsOf,
		Jurusan:              jurusan,
		TotalInstansi:        len(items),
		MatchedInstansiCount: matchedCount,
		MedianRatio:          jsRound(calcMedianFloat(ratioNums)*10) / 10,
		MedianAvgSalary:      int(jsRound(calcMedianFloat(avgSalNums))),
		MedianMaxSalary:      int(jsRound(calcMedianFloat(maxSalNums))),
		Items:                items,
	}, nil
}
