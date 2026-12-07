package casn

import (
	"math"
	"strings"
)

const (
	BknPelamar2026EventID   = "01a1f6d0-b9de-7098-8ffc-ea929f5ad285"
	BknPelamar2026AsOf      = "4 Desember 2026 pukul 11.00 WIB"
	BknPelamar2026ShortAsOf = "4 Des 2026 11.00 WIB"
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
	{Rank: 1, BknLabel: "Kementerian Kehutanan", CanonicalInstansi: "Kementerian Kehutanan", Pelamar: 97788, Submit: 36262},
	{Rank: 2, BknLabel: "Kementerian Hukum", CanonicalInstansi: "Kementerian Hukum", Pelamar: 67288, Submit: 28817},
	{Rank: 3, BknLabel: "Kementerian Hak Asasi Manusia", CanonicalInstansi: "Kementerian Hak Asasi Manusia", Pelamar: 51403, Submit: 21761},
	{Rank: 4, BknLabel: "Kementerian Imigrasi dan Pemasyarakatan", CanonicalInstansi: "Kementerian Imigrasi dan Pemasyarakatan", Pelamar: 62059, Submit: 20454},
	{Rank: 5, BknLabel: "Badan Pengawasan Keuangan dan Pembangunan", CanonicalInstansi: "Badan Pengawasan Keuangan dan Pembangunan", Pelamar: 29724, Submit: 11784},
	{Rank: 6, BknLabel: "Kementerian Koperasi", CanonicalInstansi: "Kementerian Koperasi", Pelamar: 27315, Submit: 11208},
	{Rank: 7, BknLabel: "Kementerian Pertanian", CanonicalInstansi: "Kementerian Pertanian", Pelamar: 26942, Submit: 9456},
	{Rank: 8, BknLabel: "Badan Pusat Statistik", CanonicalInstansi: "Badan Pusat Statistik", Pelamar: 28378, Submit: 9191},
	{Rank: 9, BknLabel: "Badan Pemeriksa Keuangan", CanonicalInstansi: "Badan Pemeriksa Keuangan", Pelamar: 25861, Submit: 7770},
	{Rank: 10, BknLabel: "Kementerian Kelautan dan Perikanan", CanonicalInstansi: "Kementerian Kelautan dan Perikanan", Pelamar: 16415, Submit: 6169},
	{Rank: 11, BknLabel: "Badan Gizi Nasional", CanonicalInstansi: "Badan Gizi Nasional", Pelamar: 21353, Submit: 5639},
	{Rank: 12, BknLabel: "Kementerian Keuangan", CanonicalInstansi: "Kementerian Keuangan", Pelamar: 11426, Submit: 4093},
	{Rank: 13, BknLabel: "Mahkamah Agung RI", CanonicalInstansi: "Mahkamah Agung RI", Pelamar: 29982, Submit: 4013},
	{Rank: 14, BknLabel: "Kementerian Kesehatan", CanonicalInstansi: "Kementerian Kesehatan", Pelamar: 12074, Submit: 3577},
	{Rank: 15, BknLabel: "Kementerian Pendidikan Dasar dan Menengah", CanonicalInstansi: "Kementerian Pendidikan Dasar dan Menengah", Pelamar: 18442, Submit: 3242},
	{Rank: 16, BknLabel: "Kementerian Agama", CanonicalInstansi: "Kementerian Agama", Pelamar: 8395, Submit: 3049},
	{Rank: 17, BknLabel: "Kepolisian Negara", CanonicalInstansi: "Kepolisian Negara", Pelamar: 8329, Submit: 1698},
	{Rank: 18, BknLabel: "Badan Siber dan Sandi Negara", CanonicalInstansi: "Badan Siber dan Sandi Negara", Pelamar: 16337, Submit: 1426},
	{
		Rank:              19,
		BknLabel:          "Kementerian Kependudukan Dan Pembangunan Keluarga/BKKBN",
		CanonicalInstansi: "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
		Pelamar:           4641,
		Submit:            1024,
	},
	{Rank: 20, BknLabel: "Kejaksaan Republik Indonesia", CanonicalInstansi: "Kejaksaan Republik Indonesia", Pelamar: 2811, Submit: 345},
	{Rank: 21, BknLabel: "Kementerian Luar Negeri", CanonicalInstansi: "Kementerian Luar Negeri", Pelamar: 1620, Submit: 294},
	{Rank: 22, BknLabel: "Badan Intelijen Negara", CanonicalInstansi: "Badan Intelijen Negara", Pelamar: 1963, Submit: 154},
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
