package casn

import (
	"math"
	"strings"
)

const (
	BknPelamar2026EventID   = "01a1f6d0-b9de-7098-8ffc-ea929f5ad285"
	BknPelamar2026AsOf      = "11 Desember 2026 pukul 12.30 WIB"
	BknPelamar2026ShortAsOf = "11 Des 2026 12.30 WIB"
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
	{Rank: 1, BknLabel: "Kementerian Kehutanan", CanonicalInstansi: "Kementerian Kehutanan", Pelamar: 188965, Submit: 93205},
	{Rank: 2, BknLabel: "Kementerian Imigrasi dan Pemasyarakatan", CanonicalInstansi: "Kementerian Imigrasi dan Pemasyarakatan", Pelamar: 156041, Submit: 75737},
	{Rank: 3, BknLabel: "Kementerian Hukum", CanonicalInstansi: "Kementerian Hukum", Pelamar: 114905, Submit: 62116},
	{Rank: 4, BknLabel: "Kementerian Hak Asasi Manusia", CanonicalInstansi: "Kementerian Hak Asasi Manusia", Pelamar: 91746, Submit: 49375},
	{Rank: 5, BknLabel: "Badan Pusat Statistik", CanonicalInstansi: "Badan Pusat Statistik", Pelamar: 88167, Submit: 42152},
	{Rank: 6, BknLabel: "Kementerian Pertanian", CanonicalInstansi: "Kementerian Pertanian", Pelamar: 64088, Submit: 31117},
	{Rank: 7, BknLabel: "Kementerian Pendidikan Dasar dan Menengah", CanonicalInstansi: "Kementerian Pendidikan Dasar dan Menengah", Pelamar: 51824, Submit: 17266},
	{Rank: 8, BknLabel: "Mahkamah Agung RI", CanonicalInstansi: "Mahkamah Agung RI", Pelamar: 51595, Submit: 13292},
	{Rank: 9, BknLabel: "Badan Pengawasan Keuangan dan Pembangunan", CanonicalInstansi: "Badan Pengawasan Keuangan dan Pembangunan", Pelamar: 51390, Submit: 26053},
	{Rank: 10, BknLabel: "Badan Gizi Nasional", CanonicalInstansi: "Badan Gizi Nasional", Pelamar: 44208, Submit: 17680},
	{Rank: 11, BknLabel: "Kementerian Koperasi", CanonicalInstansi: "Kementerian Koperasi", Pelamar: 40428, Submit: 21095},
	{Rank: 12, BknLabel: "Badan Pemeriksa Keuangan", CanonicalInstansi: "Badan Pemeriksa Keuangan", Pelamar: 35980, Submit: 15032},
	{Rank: 13, BknLabel: "Kementerian Kelautan dan Perikanan", CanonicalInstansi: "Kementerian Kelautan dan Perikanan", Pelamar: 32731, Submit: 16144},
	{Rank: 14, BknLabel: "Kementerian Kesehatan", CanonicalInstansi: "Kementerian Kesehatan", Pelamar: 27923, Submit: 12190},
	{Rank: 15, BknLabel: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi", CanonicalInstansi: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi", Pelamar: 25658, Submit: 8258},
	{Rank: 16, BknLabel: "Kementerian Keuangan", CanonicalInstansi: "Kementerian Keuangan", Pelamar: 25610, Submit: 12391},
	{Rank: 17, BknLabel: "Kementerian Agama", CanonicalInstansi: "Kementerian Agama", Pelamar: 20514, Submit: 10441},
	{Rank: 18, BknLabel: "Badan Siber dan Sandi Negara", CanonicalInstansi: "Badan Siber dan Sandi Negara", Pelamar: 19605, Submit: 3344},
	{Rank: 19, BknLabel: "Kepolisian Negara", CanonicalInstansi: "Kepolisian Negara", Pelamar: 12667, Submit: 4192},
	{
		Rank:              20,
		BknLabel:          "Kementerian Kependudukan Dan Pembangunan Keluarga/BKKBN",
		CanonicalInstansi: "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
		Pelamar:           12257,
		Submit:            4736,
	},
	{Rank: 21, BknLabel: "Kejaksaan Republik Indonesia", CanonicalInstansi: "Kejaksaan Republik Indonesia", Pelamar: 5597, Submit: 1401},
	{Rank: 22, BknLabel: "Badan Intelijen Negara", CanonicalInstansi: "Badan Intelijen Negara", Pelamar: 4750, Submit: 784},
	{Rank: 23, BknLabel: "Kementerian Luar Negeri", CanonicalInstansi: "Kementerian Luar Negeri", Pelamar: 4167, Submit: 1238},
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
