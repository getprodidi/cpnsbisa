package casn

import (
	"math"
	"strings"
)

const (
	BknPelamar2026EventID   = "01a1f6d0-b9de-7098-8ffc-ea929f5ad285"
	BknPelamar2026AsOf      = "8 Desember 2026 pukul 09.30 WIB"
	BknPelamar2026ShortAsOf = "8 Des 2026 09.30 WIB"
	BknPelamar2026Source    = "Infografis Resmi BKN (@BKNgoidofficial)"
)

type BknInstansiPelamarEntry struct {
	Rank              int
	BknLabel          string
	CanonicalInstansi string
	Pelamar           int
	Submit            int
}

type InstansiPelamarSnapshot struct {
	Rank            int     `json:"rank"`
	BknLabel        string  `json:"bknLabel"`
	Pelamar         int     `json:"pelamar"`
	Submit          int     `json:"submit"`
	SubmitPct       float64 `json:"submitPct"`
	InstansiKuota   int     `json:"instansiKuota"`
	PelamarPerKuota float64 `json:"pelamarPerKuota"`
	SubmitPerKuota  float64 `json:"submitPerKuota"`
	AsOf            string  `json:"asOf"`
}

var BknPelamar2026Rows = []BknInstansiPelamarEntry{
	{Rank: 1, BknLabel: "Kementerian Kehutanan", CanonicalInstansi: "Kementerian Kehutanan", Pelamar: 146865, Submit: 64802},
	{Rank: 2, BknLabel: "Kementerian Imigrasi dan Pemasyarakatan", CanonicalInstansi: "Kementerian Imigrasi dan Pemasyarakatan", Pelamar: 114674, Submit: 48644},
	{Rank: 3, BknLabel: "Kementerian Hukum", CanonicalInstansi: "Kementerian Hukum", Pelamar: 92694, Submit: 45923},
	{Rank: 4, BknLabel: "Kementerian Hak Asasi Manusia", CanonicalInstansi: "Kementerian Hak Asasi Manusia", Pelamar: 73630, Submit: 36008},
	{Rank: 5, BknLabel: "Badan Pusat Statistik", CanonicalInstansi: "Badan Pusat Statistik", Pelamar: 59562, Submit: 24457},
	{Rank: 6, BknLabel: "Kementerian Pertanian", CanonicalInstansi: "Kementerian Pertanian", Pelamar: 47054, Submit: 20119},
	{Rank: 7, BknLabel: "Mahkamah Agung RI", CanonicalInstansi: "Mahkamah Agung RI", Pelamar: 41532, Submit: 7781},
	{Rank: 8, BknLabel: "Badan Pengawasan Keuangan dan Pembangunan", CanonicalInstansi: "Badan Pengawasan Keuangan dan Pembangunan", Pelamar: 41156, Submit: 18834},
	{Rank: 9, BknLabel: "Kementerian Pendidikan Dasar dan Menengah", CanonicalInstansi: "Kementerian Pendidikan Dasar dan Menengah", Pelamar: 37433, Submit: 9649},
	{Rank: 10, BknLabel: "Kementerian Koperasi", CanonicalInstansi: "Kementerian Koperasi", Pelamar: 34138, Submit: 16193},
	{Rank: 11, BknLabel: "Badan Gizi Nasional", CanonicalInstansi: "Badan Gizi Nasional", Pelamar: 33413, Submit: 11234},
	{Rank: 12, BknLabel: "Badan Pemeriksa Keuangan", CanonicalInstansi: "Badan Pemeriksa Keuangan", Pelamar: 31255, Submit: 11451},
	{Rank: 13, BknLabel: "Kementerian Kelautan dan Perikanan", CanonicalInstansi: "Kementerian Kelautan dan Perikanan", Pelamar: 25172, Submit: 11084},
	{Rank: 14, BknLabel: "Kementerian Kesehatan", CanonicalInstansi: "Kementerian Kesehatan", Pelamar: 20608, Submit: 7843},
	{Rank: 15, BknLabel: "Kementerian Keuangan", CanonicalInstansi: "Kementerian Keuangan", Pelamar: 19279, Submit: 8350},
	{Rank: 16, BknLabel: "Badan Siber dan Sandi Negara", CanonicalInstansi: "Badan Siber dan Sandi Negara", Pelamar: 18192, Submit: 2352},
	{Rank: 17, BknLabel: "Kementerian Agama", CanonicalInstansi: "Kementerian Agama", Pelamar: 15234, Submit: 6748},
	{Rank: 18, BknLabel: "Kepolisian Negara", CanonicalInstansi: "Kepolisian Negara", Pelamar: 10646, Submit: 2760},
	{
		Rank:              19,
		BknLabel:          "Kementerian Kependudukan Dan Pembangunan Keluarga/BKKBN",
		CanonicalInstansi: "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
		Pelamar:           8549,
		Submit:            2745,
	},
	{Rank: 20, BknLabel: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi", CanonicalInstansi: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi", Pelamar: 4698, Submit: 573},
	{Rank: 21, BknLabel: "Kejaksaan Republik Indonesia", CanonicalInstansi: "Kejaksaan Republik Indonesia", Pelamar: 4211, Submit: 736},
	{Rank: 22, BknLabel: "Badan Intelijen Negara", CanonicalInstansi: "Badan Intelijen Negara", Pelamar: 3555, Submit: 399},
	{Rank: 23, BknLabel: "Kementerian Luar Negeri", CanonicalInstansi: "Kementerian Luar Negeri", Pelamar: 3033, Submit: 766},
}

type BknPelamarTotals struct {
	TotalPelamar  int
	TotalSubmit   int
	SubmitPct     float64
	InstansiCount int
	AsOf          string
	ShortAsOf     string
	Source        string
}

var (
	BknPelamar2026Totals BknPelamarTotals
	pelamarByNormName    map[string]BknInstansiPelamarEntry
)

func jsRound(v float64) float64 {
	return math.Floor(v + 0.5)
}

func init() {
	pelamarByNormName = make(map[string]BknInstansiPelamarEntry, len(BknPelamar2026Rows)*2)
	totalPelamar := 0
	totalSubmit := 0
	for _, row := range BknPelamar2026Rows {
		totalPelamar += row.Pelamar
		totalSubmit += row.Submit
		pelamarByNormName[strings.ToLower(row.CanonicalInstansi)] = row
		pelamarByNormName[strings.ToLower(row.BknLabel)] = row
	}
	submitPct := 0.0
	if totalPelamar > 0 {
		submitPct = jsRound((float64(totalSubmit)/float64(totalPelamar))*1000) / 10
	}
	BknPelamar2026Totals = BknPelamarTotals{
		TotalPelamar:  totalPelamar,
		TotalSubmit:   totalSubmit,
		SubmitPct:     submitPct,
		InstansiCount: len(BknPelamar2026Rows),
		AsOf:          BknPelamar2026AsOf,
		ShortAsOf:     BknPelamar2026ShortAsOf,
		Source:        BknPelamar2026Source,
	}
}

func IsCasnNasional2026Event(eventID string) bool {
	return eventID == BknPelamar2026EventID
}

func FindBknPelamarByInstansi(instansiName, eventID string) *BknInstansiPelamarEntry {
	if eventID != "" && !IsCasnNasional2026Event(eventID) {
		return nil
	}
	key := strings.ToLower(strings.TrimSpace(instansiName))
	if key == "" {
		return nil
	}
	entry, ok := pelamarByNormName[key]
	if !ok {
		return nil
	}
	return &entry
}

func BuildInstansiPelamarSnapshot(instansiName string, instansiKuota int, eventID string) *InstansiPelamarSnapshot {
	entry := FindBknPelamarByInstansi(instansiName, eventID)
	if entry == nil {
		return nil
	}
	safeKuota := instansiKuota
	if safeKuota < 1 {
		safeKuota = 1
	}
	submitPct := 0.0
	if entry.Pelamar > 0 {
		submitPct = jsRound((float64(entry.Submit)/float64(entry.Pelamar))*1000) / 10
	}
	return &InstansiPelamarSnapshot{
		Rank:            entry.Rank,
		BknLabel:        entry.BknLabel,
		Pelamar:         entry.Pelamar,
		Submit:          entry.Submit,
		SubmitPct:       submitPct,
		InstansiKuota:   instansiKuota,
		PelamarPerKuota: jsRound((float64(entry.Pelamar)/float64(safeKuota))*10) / 10,
		SubmitPerKuota:  jsRound((float64(entry.Submit)/float64(safeKuota))*10) / 10,
		AsOf:            BknPelamar2026AsOf,
	}
}
