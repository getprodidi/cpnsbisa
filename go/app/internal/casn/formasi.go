package casn

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"math"
	"net"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"sync"
	"time"

	"golang.org/x/text/collate"
	"golang.org/x/text/language"
)

type CasnEvent struct {
	EventID   string `json:"event_id"`
	NamaEvent string `json:"nama_event"`
}

type CasnPersyaratan struct {
	ID        string `json:"id"`
	Nama      string `json:"nama"`
	Mandatory int    `json:"mandatory"`
}

type rawPersyaratan struct {
	ID        string `json:"id"`
	Nama      string `json:"nama"`
	Mandatory *int   `json:"mandatory"`
}

type rawSpfRow struct {
	ID              string           `json:"id"`
	EventID         string           `json:"event_id"`
	NamaEvent       string           `json:"nama_event"`
	Instansi        *string          `json:"instansi"`
	JenisPengadaan  *string          `json:"jenis_pengadaan"`
	JenisFormasi    *string          `json:"jenis_formasi"`
	JabatanKode     *string          `json:"jabatan_kode"`
	NamaJabatan     *string          `json:"nama_jabatan"`
	GroupPendidikan *string          `json:"group_pendidikan"`
	NamaPendidikan  *string          `json:"nama_pendidikan"`
	LokasiFormasi   *string          `json:"lokasi_formasi"`
	IsDisabilitas   any              `json:"is_disabilitas"`
	Jumlah          *float64         `json:"jumlah"`
	UsiaMin         *float64         `json:"usia_min"`
	UsiaMax         *float64         `json:"usia_max"`
	Jobdesc         *string          `json:"jobdesc"`
	PenghasilanMin  *float64         `json:"penghasilan_min"`
	PenghasilanMax  *float64         `json:"penghasilan_max"`
	IsButuhStr      any              `json:"is_butuh_str"`
	Persyaratan     []rawPersyaratan `json:"persyaratan"`
}

type compactFormasiRow struct {
	id              string
	eventID         string
	namaEvent       string
	instansi        string
	jenisPengadaan  string
	jenisFormasi    string
	jabatanKode     string
	namaJabatan     string
	groupPendidikan string
	namaPendidikan  string
	lokasiFormasi   string
	isDisabilitas   bool
	isButuhStr      bool
	jumlah          int
	usiaMin         *int
	usiaMax         *int
	jobdesc         string
	penghasilanMin  *int
	penghasilanMax  *int
	persyaratanIDs  []string

	lowInstansi        string
	lowJabatan         string
	lowLokasi          string
	lowJenisFormasi    string
	lowPendidikan      string
	lowGroupPendidikan string
	lowSearch          string
	jabatanRank        int
}

type FormasiSummaryItem struct {
	ID             string `json:"id"`
	EventID        string `json:"eventId"`
	NamaEvent      string `json:"namaEvent"`
	Instansi       string `json:"instansi"`
	JenisPengadaan string `json:"jenisPengadaan"`
	JenisFormasi   string `json:"jenisFormasi"`
	NamaJabatan    string `json:"namaJabatan"`
	LokasiFormasi  string `json:"lokasiFormasi"`
	Jumlah         int    `json:"jumlah"`
	PenghasilanMin *int   `json:"penghasilanMin"`
	PenghasilanMax *int   `json:"penghasilanMax"`
	UsiaMin        *int   `json:"usiaMin"`
	UsiaMax        *int   `json:"usiaMax"`
	IsDisabilitas  bool   `json:"isDisabilitas"`
}

type FormasiDetailItem struct {
	ID                      string                   `json:"id"`
	EventID                 string                   `json:"eventId"`
	NamaEvent               string                   `json:"namaEvent"`
	Instansi                string                   `json:"instansi"`
	JenisPengadaan          string                   `json:"jenisPengadaan"`
	JenisFormasi            string                   `json:"jenisFormasi"`
	JabatanKode             string                   `json:"jabatanKode"`
	NamaJabatan             string                   `json:"namaJabatan"`
	GroupPendidikan         string                   `json:"groupPendidikan"`
	PendidikanList          []string                 `json:"pendidikanList"`
	LokasiFormasi           string                   `json:"lokasiFormasi"`
	LokasiParts             []string                 `json:"lokasiParts"`
	Jumlah                  int                      `json:"jumlah"`
	PenghasilanMin          *int                     `json:"penghasilanMin"`
	PenghasilanMax          *int                     `json:"penghasilanMax"`
	UsiaMin                 *int                     `json:"usiaMin"`
	UsiaMax                 *int                     `json:"usiaMax"`
	IsDisabilitas           bool                     `json:"isDisabilitas"`
	IsButuhStr              bool                     `json:"isButuhStr"`
	Jobdesc                 string                   `json:"jobdesc"`
	Persyaratan             []CasnPersyaratan        `json:"persyaratan"`
	RecommendedSkbSlug      *string                  `json:"recommendedSkbSlug"`
	RecommendedSkbLabel     *string                  `json:"recommendedSkbLabel"`
	RecommendedMaterialSlug *string                  `json:"recommendedMaterialSlug"`
	InstansiPelamar         *InstansiPelamarSnapshot `json:"instansiPelamar"`
}

type InstansiFacet struct {
	Name            string   `json:"name"`
	Count           int      `json:"count"`
	Kebutuhan       int      `json:"kebutuhan"`
	Abbr            string   `json:"abbr"`
	BknLabel        string   `json:"bknLabel,omitempty"`
	Pelamar         *int     `json:"pelamar,omitempty"`
	Submit          *int     `json:"submit,omitempty"`
	SubmitPct       *float64 `json:"submitPct,omitempty"`
	PelamarRank     *int     `json:"pelamarRank,omitempty"`
	PelamarPerKuota *float64 `json:"pelamarPerKuota,omitempty"`
	SubmitPerKuota  *float64 `json:"submitPerKuota,omitempty"`
}

type JenisFormasiFacet struct {
	Name  string `json:"name"`
	Count int    `json:"count"`
}

type EventFacets struct {
	TotalRows       int                 `json:"totalRows"`
	TotalKebutuhan  int                 `json:"totalKebutuhan"`
	Instansi        []InstansiFacet     `json:"instansi"`
	JenisFormasi    []JenisFormasiFacet `json:"jenisFormasi"`
	GroupPendidikan []string            `json:"groupPendidikan"`
	JabatanCount    int                 `json:"jabatanCount"`
	LokasiCount     int                 `json:"lokasiCount"`
	PendidikanCount int                 `json:"pendidikanCount"`
}

type CachedEventDataset struct {
	eventID             string
	fetchedAt           int64
	rows                []compactFormasiRow
	byID                map[string]*compactFormasiRow
	instansiKuotaByName map[string]int
	persyaratanMap      map[string]CasnPersyaratan
	facets              EventFacets
	jabatanList         []string
	lokasiList          []string
	pendidikanList      []string
}

type QueryFormasiParams struct {
	EventID       string
	Instansi      string
	Jabatan       string
	Lokasi        string
	JenisFormasi  string
	SkbMode       string
	Pendidikan    string
	Jenjang       string
	Q             string
	Sort          string
	IDs           []string
	Page          int
	Limit         int
	IncludeFacets bool
}

type QueryFormasiResult struct {
	EventID        string               `json:"eventId"`
	FetchedAt      int64                `json:"fetchedAt"`
	Total          int                  `json:"total"`
	TotalKebutuhan int                  `json:"totalKebutuhan"`
	Page           int                  `json:"page"`
	Limit          int                  `json:"limit"`
	HasMore        bool                 `json:"hasMore"`
	Items          []FormasiSummaryItem `json:"items"`
	Facets         *EventFacets         `json:"facets,omitempty"`
}

type CasnMajorHighestSalarySample struct {
	ID             string `json:"id"`
	NamaJabatan    string `json:"namaJabatan"`
	Instansi       string `json:"instansi"`
	LokasiFormasi  string `json:"lokasiFormasi"`
	PenghasilanMin *int   `json:"penghasilanMin"`
	PenghasilanMax *int   `json:"penghasilanMax"`
	Jumlah         int    `json:"jumlah"`
}

type CasnMajorInstansiItem struct {
	Name         string `json:"name"`
	Abbr         string `json:"abbr"`
	FormasiCount int    `json:"formasiCount"`
	Kebutuhan    int    `json:"kebutuhan"`
}

type CasnMajorFormasiItem struct {
	ID             string `json:"id"`
	NamaJabatan    string `json:"namaJabatan"`
	Instansi       string `json:"instansi"`
	LokasiFormasi  string `json:"lokasiFormasi"`
	JenisFormasi   string `json:"jenisFormasi"`
	Jumlah         int    `json:"jumlah"`
	PenghasilanMin *int   `json:"penghasilanMin"`
	PenghasilanMax *int   `json:"penghasilanMax"`
}

type CasnMajorOpportunity struct {
	EventID             string                        `json:"eventId"`
	NamaEvent           string                        `json:"namaEvent"`
	Jurusan             string                        `json:"jurusan"`
	TotalFormasi        int                           `json:"totalFormasi"`
	TotalKebutuhan      int                           `json:"totalKebutuhan"`
	InstansiCount       int                           `json:"instansiCount"`
	HighestSalaryMax    *int                          `json:"highestSalaryMax"`
	AvgSalaryMax        *int                          `json:"avgSalaryMax"`
	HighestSalarySample *CasnMajorHighestSalarySample `json:"highestSalarySample"`
	TopInstansi         []CasnMajorInstansiItem       `json:"topInstansi"`
	TopFormasi          []CasnMajorFormasiItem        `json:"topFormasi"`
}

type LowCompetitionFormasiItem struct {
	ID              string   `json:"id"`
	Instansi        string   `json:"instansi"`
	NamaJabatan     string   `json:"namaJabatan"`
	LokasiFormasi   string   `json:"lokasiFormasi"`
	JenisFormasi    string   `json:"jenisFormasi"`
	NamaPendidikan  string   `json:"namaPendidikan"`
	Jumlah          int      `json:"jumlah"`
	PenghasilanMin  *int     `json:"penghasilanMin"`
	PenghasilanMax  *int     `json:"penghasilanMax"`
	IsDisabilitas   bool     `json:"isDisabilitas"`
	InstansiPelamar *int     `json:"instansiPelamar"`
	InstansiSubmit  *int     `json:"instansiSubmit"`
	PelamarPerKuota *float64 `json:"pelamarPerKuota"`
	SubmitPerKuota  *float64 `json:"submitPerKuota"`
	Tier            string   `json:"tier"`
}

type LowCompetitionResult struct {
	EventID                string                      `json:"eventId"`
	NamaEvent              string                      `json:"namaEvent"`
	Jurusan                string                      `json:"jurusan"`
	Jenis                  string                      `json:"jenis"`
	Sort                   string                      `json:"sort"`
	AsOf                   string                      `json:"asOf"`
	TotalMatched           int                         `json:"totalMatched"`
	TotalKebutuhan         int                         `json:"totalKebutuhan"`
	TrackedInstansiMatched int                         `json:"trackedInstansiMatched"`
	Items                  []LowCompetitionFormasiItem `json:"items"`
}

const (
	bknBaseURL      = "https://api-rekrutmen.bkn.go.id/portal/api"
	eventCacheTTLMs = 60 * 60 * 1000
	spfCacheTTLMs   = 60 * 60 * 1000
)

var fallbackEvents = []CasnEvent{
	{EventID: "01a1f6d0-b9de-7098-8ffc-ea929f5ad285", NamaEvent: "Seleksi CASN Nasional 2026"},
	{EventID: "01a10b29-e7be-70f1-bf52-9abbb8d40000", NamaEvent: "Seleksi CASN Guru Agama Sekolah Rakyat 2026"},
	{EventID: "2a088b36-5cfe-40b5-ba85-331076b90411", NamaEvent: "Seleksi CASN Sekolah Rakyat 2026"},
}

var skbMaterialSlugByFormasi = map[string]string{
	"pranata-komputer":              "kisi-kisi-skb-pranata-komputer",
	"guru":                          "kisi-kisi-skb-guru-pedagogik",
	"perawat":                       "kisi-kisi-skb-perawat",
	"bidan":                         "kisi-kisi-skb-bidan-kebidanan",
	"dokter-kesmas":                 "kisi-kisi-skb-dokter-kesmas",
	"auditor-keuangan":              "kisi-kisi-skb-auditor-keuangan",
	"analis-hukum":                  "kisi-kisi-skb-analis-hukum",
	"analis-kebijakan":              "kisi-kisi-skb-analis-kebijakan",
	"pranata-humas":                 "kisi-kisi-skb-pranata-humas",
	"arsiparis":                     "kisi-kisi-skb-arsiparis",
	"polisi-kehutanan":              "skb-polisi-kehutanan-kisi-kisi",
	"statistisi":                    "skb-statistisi-kisi-kisi",
	"dosen-pendidikan-tinggi":       "skb-dosen-pendidikan-tinggi-kisi-kisi",
	"penata-layanan-administrasi":   "skb-penata-layanan-administrasi-kisi-kisi",
	"pemasyarakatan":                "skb-pemasyarakatan-kisi-kisi",
	"keimigrasian-ham":              "skb-keimigrasian-ham-kisi-kisi",
	"peradilan-kejaksaan":           "skb-peradilan-kejaksaan-kisi-kisi",
	"penunjang-medis":               "skb-penunjang-medis-kisi-kisi",
	"sdm-aparatur":                  "skb-sdm-aparatur-kisi-kisi",
	"koperasi-perdagangan-cukai":    "skb-koperasi-perdagangan-cukai-kisi-kisi",
	"pertanian-perikanan-veteriner": "skb-pertanian-perikanan-veteriner-kisi-kisi",
	"penyuluh-kb-sosial":              "skb-penyuluh-kb-sosial-kisi-kisi",
	"penyuluh-hukum":                  "skb-penyuluh-hukum-kisi-kisi",
	"pranata-laboratorium-pendidikan": "skb-pranata-lab-pendidikan-kisi-kisi",
}

type skbRule struct {
	re    *regexp.Regexp
	slug  string
	label string
}

var skbRules = []skbRule{
	{regexp.MustCompile(`polisi kehutanan|manggala agni|ekosistem hutan|penyuluh kehutanan|satwa liar|kehutanan`), "polisi-kehutanan", "SKB Polisi Kehutanan & Kehutanan"},
	{regexp.MustCompile(`pemasyarakatan|kemasyarakatan`), "pemasyarakatan", "SKB Pemasyarakatan (Kemenimipas)"},
	{regexp.MustCompile(`keimigrasian|imigrasi|hak asasi manusia|\bham\b`), "keimigrasian-ham", "SKB Keimigrasian & Analis HAM"},
	{regexp.MustCompile(`perkara peradilan|penanganan perkara|\bjaksa\b|\bhakim\b|peradilan`), "peradilan-kejaksaan", "SKB Analis Perkara Peradilan & Jaksa"},
	{regexp.MustCompile(`\bguru\b|pamong belajar`), "guru", "SKB Guru & Pedagogik"},
	{regexp.MustCompile(`\bdokter\b|kesehatan masyarakat|epidemiolog|sanitasi lingkungan|promosi kesehatan|kesehatan kerja|administrator kesehatan|layanan kesehatan|psikolog klinis`), "dokter-kesmas", "SKB Dokter & Kesehatan Masyarakat"},
	{regexp.MustCompile(`\bperawat\b|keperawatan`), "perawat", "SKB Perawat"},
	{regexp.MustCompile(`\bbidan\b|kebidanan`), "bidan", "SKB Bidan"},
	{regexp.MustCompile(`radiografer|apoteker|farmasi|laboratorium kesehatan|perekam medis|nutrisionis|\bgizi\b|fisioterapis|elektromedis|fisikawan medis|anestesi|transfusi darah|terapis gigi|teknisi gigi|okupasi terapis|operator laboratorium`), "penunjang-medis", "SKB Radiografer, Apoteker & Penunjang Medis"},
	{regexp.MustCompile(`statistisi|analis data ilmiah`), "statistisi", "SKB Statistisi & Asisten Statistisi"},
	{regexp.MustCompile(`pranata laboratorium pendidikan|laboratorium pendidikan`), "pranata-laboratorium-pendidikan", "SKB Pranata Laboratorium Pendidikan (Kemdiktisaintek)"},
	{regexp.MustCompile(`dosen|widyaiswara|instruktur|teknologi pembelajaran|penilaian pendidikan|pengembang kurikulum|pemanfaatan ilmu pengetahuan|perekayasa`), "dosen-pendidikan-tinggi", "SKB Dosen, Widyaiswara & Pendidik Tinggi"},
	{regexp.MustCompile(`pranata komputer|informatika|sistem informasi|teknologi informasi|sandiman|siber|sistem intelijen`), "pranata-komputer", "SKB Pranata Komputer & TI"},
	{regexp.MustCompile(`sumber daya manusia aparatur|sdm aparatur|konselor sdm|kompetensi asn|kepegawaian`), "sdm-aparatur", "SKB Analis & Pranata SDM Aparatur"},
	{regexp.MustCompile(`koperasi|perdagangan|bea cukai|kena cukai|impor|ekspor|penera|metrologi|kewirausahaan|standardisasi`), "koperasi-perdagangan-cukai", "SKB Pengawas Koperasi, Perdagangan & Bea Cukai"},
	{regexp.MustCompile(`pertanian|perikanan|kelautan|veteriner|akuakultur|ekosistem laut|kesehatan ikan|organisme pengganggu tumbuhan|benih tanaman|bibit ternak|mutu pakan|varietas tanaman|sumber daya air|\bkapal\b`), "pertanian-perikanan-veteriner", "SKB Pertanian, Perikanan & Medik Veteriner"},
	{regexp.MustCompile(`keluarga berencana|kependudukan|pekerja sosial|penyuluh sosial|swadaya masyarakat`), "penyuluh-kb-sosial", "SKB Penyuluh KB (PLKB) & Sosial"},
	{regexp.MustCompile(`arsiparis|kearsipan|pustakawan|perpustakaan`), "arsiparis", "SKB Arsiparis & Perpustakaan"},
	{regexp.MustCompile(`hubungan masyarakat|humas|keprotokolan|diplomat|kanselerai|penerjemah|\bbahasa\b|widyabasa|editor buku|ilustrator buku|buku elektronik|kerja sama`), "pranata-humas", "SKB Pranata Humas, Protokol & Bahasa"},
	{regexp.MustCompile(`hukum|perancang|perundang|kekayaan intelektual|\bpaten\b|\bmerek\b|desain industri|perizinan`), "analis-hukum", "SKB Analis Hukum & Perancang Peraturan"},
	{regexp.MustCompile(`auditor|^pemeriksa ahli|keuangan|\bapbn\b|akuntan|bendahara|anggaran|pajak|pengadaan barang|laksana barang`), "auditor-keuangan", "SKB Auditor & Pengelola Keuangan"},
	{regexp.MustCompile(`kebijakan|perencana|pemerintahan|intelijen`), "analis-kebijakan", "SKB Analis Kebijakan & Perencana"},
}

var (
	reNonAlnum   = regexp.MustCompile(`[^a-zA-Z0-9\s]`)
	reSafeCache  = regexp.MustCompile(`[^a-zA-Z0-9_-]`)
	idCollatorMu sync.Mutex
	idCollator   = collate.New(language.Indonesian)

	eventsMu    sync.Mutex
	eventsCache *struct {
		FetchedAt int64
		Events    []CasnEvent
	}
	eventsInFlight chan struct{}

	spfMu       sync.Mutex
	spfCache    = make(map[string]*CachedEventDataset)
	spfOrder    = make([]string, 0, 4)
	spfInFlight = make(map[string]chan struct{})

	bknHTTPClient = &http.Client{
		Transport: &http.Transport{
			DialContext: (&net.Dialer{
				Timeout:   5 * time.Second,
				KeepAlive: 30 * time.Second,
			}).DialContext,
			TLSHandshakeTimeout:   5 * time.Second,
			ResponseHeaderTimeout: 20 * time.Second,
			IdleConnTimeout:       60 * time.Second,
		},
		CheckRedirect: func(req *http.Request, via []*http.Request) error {
			if len(via) >= 2 {
				return http.ErrUseLastResponse
			}
			host := strings.ToLower(req.URL.Hostname())
			if req.URL.Scheme != "https" || (!strings.HasSuffix(host, ".bkn.go.id") && host != "bkn.go.id") {
				return http.ErrUseLastResponse
			}
			return nil
		},
	}
)

func compareID(a, b string) int {
	idCollatorMu.Lock()
	defer idCollatorMu.Unlock()
	return idCollator.CompareString(a, b)
}

func diskCacheDir() string {
	if custom := strings.TrimSpace(os.Getenv("CACHE_DIRECTORY")); custom != "" {
		first := strings.TrimSpace(strings.Split(custom, ":")[0])
		if first != "" {
			return filepath.Join(first, "bkn-cache")
		}
	}
	return filepath.Join(os.TempDir(), "cpnsbisa-bkn-cache")
}

func isSafeCacheDir(dir string) bool {
	fi, err := os.Lstat(dir)
	if err != nil {
		return false
	}
	return fi.Mode()&os.ModeSymlink == 0 && fi.IsDir()
}

func safeCacheName(id string) string {
	s := reSafeCache.ReplaceAllString(id, "_")
	if len(s) > 64 {
		return s[:64]
	}
	return s
}

func readJSONDisk(filePath string, dst any) bool {
	if !isSafeCacheDir(filepath.Dir(filePath)) {
		return false
	}
	fi, err := os.Lstat(filePath)
	if err != nil || fi.Mode()&os.ModeSymlink != 0 || fi.Size() > 32<<20 {
		return false
	}
	f, err := os.Open(filePath)
	if err != nil {
		return false
	}
	defer f.Close()
	raw, err := io.ReadAll(io.LimitReader(f, (32<<20)+1))
	if err != nil || len(raw) > 32<<20 {
		return false
	}
	return json.Unmarshal(raw, dst) == nil
}

func writeJSONDisk(filePath string, data any) {
	dir := filepath.Dir(filePath)
	_ = os.MkdirAll(dir, 0o700)
	if !isSafeCacheDir(dir) {
		return
	}
	if fi, err := os.Lstat(filePath); err == nil && fi.Mode()&os.ModeSymlink != 0 {
		return
	}
	raw, err := json.Marshal(data)
	if err != nil {
		return
	}
	var rb [4]byte
	_, _ = rand.Read(rb[:])
	tmp := fmt.Sprintf("%s.%d.%s.tmp", filePath, os.Getpid(), hex.EncodeToString(rb[:]))
	if err := os.WriteFile(tmp, raw, 0o600); err != nil {
		return
	}
	_ = os.Rename(tmp, filePath)
}

var instansiStopWords = map[string]struct{}{
	"dan": {}, "atau": {}, "republik": {}, "indonesia": {}, "ri": {}, "negeri": {}, "kelas": {},
}

func makeInstansiAbbr(name string) string {
	cleaned := reNonAlnum.ReplaceAllString(name, " ")
	fields := strings.Fields(cleaned)
	words := make([]string, 0, len(fields))
	for _, w := range fields {
		if _, skip := instansiStopWords[strings.ToLower(w)]; !skip {
			words = append(words, w)
		}
	}
	if len(words) == 0 {
		return "IN"
	}
	if len(words) == 1 {
		w := words[0]
		if len(w) > 3 {
			w = w[:3]
		}
		return strings.ToUpper(w)
	}
	n := 3
	if len(words) < n {
		n = len(words)
	}
	var sb strings.Builder
	for i := 0; i < n; i++ {
		sb.WriteString(strings.ToUpper(words[i][:1]))
	}
	return sb.String()
}

type RecommendedSkb struct {
	Slug         string
	Label        string
	MaterialSlug string
}

func MatchRecommendedSkb(namaJabatan string) RecommendedSkb {
	j := strings.ToLower(namaJabatan)
	for _, rule := range skbRules {
		if rule.re.MatchString(j) {
			return withMaterial(rule.slug, rule.label)
		}
	}
	return withMaterial("penata-layanan-administrasi", "SKB Penata Layanan Operasional & Administrasi")
}

func withMaterial(slug, label string) RecommendedSkb {
	mat, ok := skbMaterialSlugByFormasi[slug]
	if !ok {
		mat = "skb-penata-layanan-administrasi-kisi-kisi"
	}
	return RecommendedSkb{Slug: slug, Label: label, MaterialSlug: mat}
}

func sortEventsDefaultFirst(events []CasnEvent) []CasnEvent {
	out := make([]CasnEvent, len(events))
	copy(out, events)
	sort.SliceStable(out, func(i, j int) bool {
		aNat := 1
		if strings.Contains(strings.ToLower(out[i].NamaEvent), "nasional") {
			aNat = 0
		}
		bNat := 1
		if strings.Contains(strings.ToLower(out[j].NamaEvent), "nasional") {
			bNat = 0
		}
		if aNat != bNat {
			return aNat < bNat
		}
		return compareID(out[i].NamaEvent, out[j].NamaEvent) < 0
	})
	return out
}

func GetCasnEvents() ([]CasnEvent, error) {
	eventsPath := filepath.Join(diskCacheDir(), "events.json")
	eventsMu.Lock()
	if eventsCache == nil {
		var disk struct {
			FetchedAt int64       `json:"fetchedAt"`
			Events    []CasnEvent `json:"events"`
		}
		if readJSONDisk(eventsPath, &disk) && len(disk.Events) > 0 {
			eventsCache = &struct {
				FetchedAt int64
				Events    []CasnEvent
			}{FetchedAt: disk.FetchedAt, Events: disk.Events}
		}
	}
	cached := eventsCache
	if cached != nil && time.Now().UnixMilli()-cached.FetchedAt < eventCacheTTLMs {
		out := append([]CasnEvent{}, cached.Events...)
		eventsMu.Unlock()
		return out, nil
	}
	if eventsInFlight != nil {
		ch := eventsInFlight
		if cached != nil {
			out := append([]CasnEvent{}, cached.Events...)
			eventsMu.Unlock()
			return out, nil
		}
		eventsMu.Unlock()
		<-ch
		eventsMu.Lock()
		defer eventsMu.Unlock()
		if eventsCache != nil {
			return append([]CasnEvent{}, eventsCache.Events...), nil
		}
		return append([]CasnEvent{}, fallbackEvents...), nil
	}

	ch := make(chan struct{})
	eventsInFlight = ch
	var cachedCopy []CasnEvent
	if cached != nil {
		cachedCopy = append([]CasnEvent{}, cached.Events...)
	}
	eventsMu.Unlock()

	refresh := func() []CasnEvent {
		defer func() {
			eventsMu.Lock()
			close(ch)
			eventsInFlight = nil
			eventsMu.Unlock()
		}()
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		req, err := http.NewRequestWithContext(ctx, http.MethodGet, bknBaseURL+"/event", nil)
		if err == nil {
			req.Header.Set("Accept", "application/json")
			req.Header.Set("User-Agent", "CPNSbisa-Formasi-Explorer/1.0")
			resp, err := bknHTTPClient.Do(req)
			if err == nil {
				defer resp.Body.Close()
				if resp.StatusCode >= 200 && resp.StatusCode < 300 {
					var payload struct {
						Data []CasnEvent `json:"data"`
					}
					if json.NewDecoder(io.LimitReader(resp.Body, 4<<20)).Decode(&payload) == nil {
						list := payload.Data
						if len(list) == 0 {
							list = fallbackEvents
						}
						sorted := sortEventsDefaultFirst(list)
						entry := struct {
							FetchedAt int64       `json:"fetchedAt"`
							Events    []CasnEvent `json:"events"`
						}{FetchedAt: time.Now().UnixMilli(), Events: sorted}
						eventsMu.Lock()
						eventsCache = &struct {
							FetchedAt int64
							Events    []CasnEvent
						}{FetchedAt: entry.FetchedAt, Events: entry.Events}
						eventsMu.Unlock()
						writeJSONDisk(eventsPath, entry)
						return sorted
					}
				}
			}
		}
		if len(cachedCopy) > 0 {
			return cachedCopy
		}
		return append([]CasnEvent{}, fallbackEvents...)
	}

	if len(cachedCopy) > 0 {
		go func() {
			_ = refresh()
		}()
		return cachedCopy, nil
	}
	return refresh(), nil
}

func resolveAllowedEventID(eventID string) string {
	events, _ := GetCasnEvents()
	if eventID != "" {
		for _, e := range events {
			if e.EventID == eventID {
				return e.EventID
			}
		}
	}
	if len(events) > 0 {
		return events[0].EventID
	}
	return fallbackEvents[0].EventID
}

func strOrDefault(p *string, def string) string {
	if p == nil {
		return def
	}
	s := strings.TrimSpace(*p)
	if s == "" {
		return def
	}
	return s
}

func isOne(v any) bool {
	switch x := v.(type) {
	case string:
		return x == "1"
	case float64:
		return x == 1
	case int:
		return x == 1
	case int64:
		return x == 1
	default:
		return false
	}
}

func optInt(p *float64) *int {
	if p == nil || math.IsNaN(*p) || math.IsInf(*p, 0) {
		return nil
	}
	v := int(*p)
	return &v
}

func buildEventDataset(eventID string, rawRows []rawSpfRow, fetchedAt int64) *CachedEventDataset {
	persyaratanMap := make(map[string]CasnPersyaratan)
	byID := make(map[string]*compactFormasiRow, len(rawRows))

	type instAggRec struct {
		count     int
		kebutuhan int
	}
	instAgg := make(map[string]*instAggRec)
	instOrder := make([]string, 0, 64)

	jfAgg := make(map[string]int)
	jfOrder := make([]string, 0, 16)

	groupPendSet := make(map[string]struct{})
	jabatanSet := make(map[string]struct{})
	lokasiSet := make(map[string]struct{})
	pendidikanSet := make(map[string]struct{})

	totalKebutuhan := 0
	rows := make([]compactFormasiRow, len(rawRows))

	for i, r := range rawRows {
		instansi := strOrDefault(r.Instansi, "Instansi Pemerintah")
		namaJabatan := strOrDefault(r.NamaJabatan, "Jabatan CASN")
		lokasiFormasi := strOrDefault(r.LokasiFormasi, "-")
		jenisFormasi := strOrDefault(r.JenisFormasi, "UMUM")
		jenisPengadaan := strOrDefault(r.JenisPengadaan, "CPNS")
		groupPendidikan := strOrDefault(r.GroupPendidikan, "")
		namaPendidikan := strOrDefault(r.NamaPendidikan, "")
		jumlah := 1
		if r.Jumlah != nil && !math.IsNaN(*r.Jumlah) && !math.IsInf(*r.Jumlah, 0) {
			jumlah = int(*r.Jumlah)
		}
		totalKebutuhan += jumlah

		pIDs := make([]string, 0, len(r.Persyaratan))
		for _, p := range r.Persyaratan {
			nama := strings.TrimSpace(p.Nama)
			if nama == "" {
				continue
			}
			mandatory := 1
			if p.Mandatory != nil {
				mandatory = *p.Mandatory
			}
			pid := strings.TrimSpace(p.ID)
			if pid == "" {
				cut := nama
				if len(cut) > 64 {
					cut = cut[:64]
				}
				pid = fmt.Sprintf("%d:%s", mandatory, cut)
			}
			if _, ok := persyaratanMap[pid]; !ok {
				persyaratanMap[pid] = CasnPersyaratan{
					ID:        pid,
					Nama:      nama,
					Mandatory: mandatory,
				}
			}
			pIDs = append(pIDs, pid)
		}

		if ia, ok := instAgg[instansi]; ok {
			ia.count++
			ia.kebutuhan += jumlah
		} else {
			instAgg[instansi] = &instAggRec{count: 1, kebutuhan: jumlah}
			instOrder = append(instOrder, instansi)
		}

		if _, ok := jfAgg[jenisFormasi]; !ok {
			jfOrder = append(jfOrder, jenisFormasi)
		}
		jfAgg[jenisFormasi]++

		jabatanSet[namaJabatan] = struct{}{}
		if lokasiFormasi != "-" {
			lokasiSet[lokasiFormasi] = struct{}{}
		}
		if groupPendidikan != "" {
			for _, g := range strings.Split(groupPendidikan, "|") {
				if gt := strings.TrimSpace(g); gt != "" {
					groupPendSet[gt] = struct{}{}
				}
			}
		}
		if namaPendidikan != "" {
			for _, p := range strings.Split(namaPendidikan, "|") {
				if pt := strings.TrimSpace(p); pt != "" {
					pendidikanSet[pt] = struct{}{}
				}
			}
		}

		instLow := strings.ToLower(instansi)
		jabLow := strings.ToLower(namaJabatan)
		lokLow := strings.ToLower(lokasiFormasi)
		jfLow := strings.ToLower(jenisFormasi)
		pendLow := strings.ToLower(namaPendidikan)
		gpLow := strings.ToLower(groupPendidikan)

		evID := r.EventID
		if evID == "" {
			evID = eventID
		}

		rows[i] = compactFormasiRow{
			id:                 r.ID,
			eventID:            evID,
			namaEvent:          strings.TrimSpace(r.NamaEvent),
			instansi:           instansi,
			jenisPengadaan:     jenisPengadaan,
			jenisFormasi:       jenisFormasi,
			jabatanKode:        strOrDefault(r.JabatanKode, ""),
			namaJabatan:        namaJabatan,
			groupPendidikan:    groupPendidikan,
			namaPendidikan:     namaPendidikan,
			lokasiFormasi:      lokasiFormasi,
			isDisabilitas:      isOne(r.IsDisabilitas),
			isButuhStr:         isOne(r.IsButuhStr),
			jumlah:             jumlah,
			usiaMin:            optInt(r.UsiaMin),
			usiaMax:            optInt(r.UsiaMax),
			jobdesc:            strOrDefault(r.Jobdesc, ""),
			penghasilanMin:     optInt(r.PenghasilanMin),
			penghasilanMax:     optInt(r.PenghasilanMax),
			persyaratanIDs:     pIDs,
			lowInstansi:        instLow,
			lowJabatan:         jabLow,
			lowLokasi:          lokLow,
			lowJenisFormasi:    jfLow,
			lowPendidikan:      pendLow,
			lowGroupPendidikan: gpLow,
			lowSearch:          jabLow + " " + instLow + " " + lokLow + " " + pendLow,
		}
		byID[rows[i].id] = &rows[i]
	}

	instansiKuotaByName := make(map[string]int, len(instOrder))
	instansiFacets := make([]InstansiFacet, 0, len(instOrder))
	for _, name := range instOrder {
		agg := instAgg[name]
		instansiKuotaByName[name] = agg.kebutuhan
		f := InstansiFacet{
			Name:      name,
			Count:     agg.count,
			Kebutuhan: agg.kebutuhan,
			Abbr:      makeInstansiAbbr(name),
		}
		if snap := BuildInstansiPelamarSnapshot(name, agg.kebutuhan, eventID); snap != nil {
			pel := snap.Pelamar
			sub := snap.Submit
			spct := snap.SubmitPct
			rk := snap.Rank
			ppk := snap.PelamarPerKuota
			spk := snap.SubmitPerKuota
			f.BknLabel = snap.BknLabel
			f.Pelamar = &pel
			f.Submit = &sub
			f.SubmitPct = &spct
			f.PelamarRank = &rk
			f.PelamarPerKuota = &ppk
			f.SubmitPerKuota = &spk
		}
		instansiFacets = append(instansiFacets, f)
	}
	sort.SliceStable(instansiFacets, func(i, j int) bool {
		if instansiFacets[i].Count != instansiFacets[j].Count {
			return instansiFacets[i].Count > instansiFacets[j].Count
		}
		return compareID(instansiFacets[i].Name, instansiFacets[j].Name) < 0
	})

	jenisFormasiFacets := make([]JenisFormasiFacet, 0, len(jfOrder))
	for _, name := range jfOrder {
		jenisFormasiFacets = append(jenisFormasiFacets, JenisFormasiFacet{
			Name:  name,
			Count: jfAgg[name],
		})
	}
	sort.SliceStable(jenisFormasiFacets, func(i, j int) bool {
		return jenisFormasiFacets[i].Count > jenisFormasiFacets[j].Count
	})

	jabatanList := mapKeysSortedID(jabatanSet)
	jabatanRank := make(map[string]int, len(jabatanList))
	for rankIdx, jab := range jabatanList {
		jabatanRank[jab] = rankIdx
	}
	for i := range rows {
		rows[i].jabatanRank = jabatanRank[rows[i].namaJabatan]
	}
	lokasiList := mapKeysSortedID(lokasiSet)
	pendidikanList := mapKeysSortedID(pendidikanSet)
	groupPendidikanList := mapKeysSortedID(groupPendSet)

	return &CachedEventDataset{
		eventID:             eventID,
		fetchedAt:           fetchedAt,
		rows:                rows,
		byID:                byID,
		instansiKuotaByName: instansiKuotaByName,
		persyaratanMap:      persyaratanMap,
		facets: EventFacets{
			TotalRows:       len(rows),
			TotalKebutuhan:  totalKebutuhan,
			Instansi:        instansiFacets,
			JenisFormasi:    jenisFormasiFacets,
			GroupPendidikan: groupPendidikanList,
			JabatanCount:    len(jabatanList),
			LokasiCount:     len(lokasiList),
			PendidikanCount: len(pendidikanList),
		},
		jabatanList:    jabatanList,
		lokasiList:     lokasiList,
		pendidikanList: pendidikanList,
	}
}

func mapKeysSortedID(m map[string]struct{}) []string {
	out := make([]string, 0, len(m))
	for k := range m {
		out = append(out, k)
	}
	sort.SliceStable(out, func(i, j int) bool {
		return compareID(out[i], out[j]) < 0
	})
	return out
}

func GetEventDataset(requestedEventID string) (*CachedEventDataset, error) {
	eventID := resolveAllowedEventID(requestedEventID)
	spfDiskPath := filepath.Join(diskCacheDir(), "spf_"+safeCacheName(eventID)+".json")

	spfMu.Lock()
	existing := spfCache[eventID]
	if existing == nil {
		var diskRaw struct {
			FetchedAt int64       `json:"fetchedAt"`
			Data      []rawSpfRow `json:"data"`
		}
		if readJSONDisk(spfDiskPath, &diskRaw) && len(diskRaw.Data) > 0 {
			existing = buildEventDataset(eventID, diskRaw.Data, diskRaw.FetchedAt)
			setSpfCacheLocked(eventID, existing)
		}
	}
	if existing != nil && time.Now().UnixMilli()-existing.fetchedAt < spfCacheTTLMs {
		spfMu.Unlock()
		return existing, nil
	}
	if ch, pending := spfInFlight[eventID]; pending {
		if existing != nil {
			spfMu.Unlock()
			return existing, nil
		}
		spfMu.Unlock()
		<-ch
		spfMu.Lock()
		ds := spfCache[eventID]
		spfMu.Unlock()
		if ds != nil {
			return ds, nil
		}
		return nil, fmt.Errorf("failed fetching event dataset %s", eventID)
	}

	ch := make(chan struct{})
	spfInFlight[eventID] = ch
	spfMu.Unlock()

	refresh := func() (*CachedEventDataset, error) {
		defer func() {
			spfMu.Lock()
			close(ch)
			delete(spfInFlight, eventID)
			spfMu.Unlock()
		}()
		ctx, cancel := context.WithTimeout(context.Background(), 25*time.Second)
		defer cancel()
		endpoint := fmt.Sprintf("%s/spf/%s", bknBaseURL, url.PathEscape(eventID))
		req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint, nil)
		if err != nil {
			if existing != nil {
				return existing, nil
			}
			return nil, err
		}
		req.Header.Set("Accept", "application/json")
		req.Header.Set("User-Agent", "CPNSbisa-Formasi-Explorer/1.0")
		resp, err := bknHTTPClient.Do(req)
		if err != nil {
			if existing != nil {
				return existing, nil
			}
			return nil, err
		}
		defer resp.Body.Close()
		if resp.StatusCode < 200 || resp.StatusCode >= 300 {
			if existing != nil {
				return existing, nil
			}
			return nil, fmt.Errorf("BKN SPF HTTP %d", resp.StatusCode)
		}
		var payload struct {
			Data []rawSpfRow `json:"data"`
		}
		if err := json.NewDecoder(io.LimitReader(resp.Body, 128<<20)).Decode(&payload); err != nil {
			if existing != nil {
				return existing, nil
			}
			return nil, err
		}
		fetchedAt := time.Now().UnixMilli()
		ds := buildEventDataset(eventID, payload.Data, fetchedAt)
		if len(payload.Data) > 0 {
			writeJSONDisk(spfDiskPath, map[string]any{"fetchedAt": fetchedAt, "data": payload.Data})
		}
		spfMu.Lock()
		setSpfCacheLocked(eventID, ds)
		spfMu.Unlock()
		return ds, nil
	}

	if existing != nil {
		go func() {
			_, _ = refresh()
		}()
		return existing, nil
	}
	return refresh()
}

func setSpfCacheLocked(eventID string, ds *CachedEventDataset) {
	if _, exists := spfCache[eventID]; !exists {
		if len(spfCache) >= 4 && len(spfOrder) > 0 {
			oldest := spfOrder[0]
			spfOrder = spfOrder[1:]
			delete(spfCache, oldest)
		}
		spfOrder = append(spfOrder, eventID)
	}
	spfCache[eventID] = ds
}

func QueryCasnFormasi(params QueryFormasiParams) (*QueryFormasiResult, error) {
	dataset, err := GetEventDataset(params.EventID)
	if err != nil {
		return nil, err
	}

	instQ := strings.ToLower(strings.TrimSpace(params.Instansi))
	jabQ := strings.ToLower(strings.TrimSpace(params.Jabatan))
	lokQ := strings.ToLower(strings.TrimSpace(params.Lokasi))
	jfQ := strings.ToLower(strings.TrimSpace(params.JenisFormasi))
	skbQ := strings.ToLower(strings.TrimSpace(params.SkbMode))
	pendQ := strings.ToLower(strings.TrimSpace(params.Pendidikan))
	jenjQ := strings.ToLower(strings.TrimSpace(params.Jenjang))
	freeQ := strings.ToLower(strings.TrimSpace(params.Q))

	var idSet map[string]struct{}
	if len(params.IDs) > 0 {
		idSet = make(map[string]struct{}, len(params.IDs))
		for _, id := range params.IDs {
			idSet[id] = struct{}{}
		}
	}

	sortMode := strings.ToLower(params.Sort)
	if sortMode == "" {
		sortMode = "default"
	}
	hasFilters := idSet != nil || instQ != "" || jfQ != "" || skbQ != "" || jabQ != "" || lokQ != "" || pendQ != "" || jenjQ != "" || freeQ != ""

	limit := params.Limit
	if limit <= 0 {
		limit = 20
	}
	if limit > 50 {
		limit = 50
	}
	const maxCasnPage = 100_000
	page := params.Page
	if page < 1 {
		page = 1
	}
	if page > maxCasnPage {
		page = maxCasnPage
	}
	start := (page - 1) * limit

	var (
		total          int
		totalKebutuhan int
		sliceRows      []*compactFormasiRow
	)

	if !hasFilters && sortMode == "default" {
		total = len(dataset.rows)
		totalKebutuhan = dataset.facets.TotalKebutuhan
		end := start + limit
		if start >= 0 && start < total {
			if end > total {
				end = total
			}
			sliceRows = make([]*compactFormasiRow, 0, end-start)
			for i := start; i < end; i++ {
				sliceRows = append(sliceRows, &dataset.rows[i])
			}
		}
	} else {
		filtered := make([]*compactFormasiRow, 0, 256)
		for i := range dataset.rows {
			r := &dataset.rows[i]
			if idSet != nil {
				if _, ok := idSet[r.id]; !ok {
					continue
				}
			}
			if instQ != "" && r.lowInstansi != instQ {
				continue
			}
			if jfQ != "" && r.lowJenisFormasi != jfQ {
				continue
			}
			if skbQ != "" && !matchesSkbMode(r.lowInstansi, skbQ) {
				continue
			}
			if jabQ != "" && !strings.Contains(r.lowJabatan, jabQ) {
				continue
			}
			if lokQ != "" && !strings.Contains(r.lowLokasi, lokQ) {
				continue
			}
			if pendQ != "" && !strings.Contains(r.lowPendidikan, pendQ) {
				continue
			}
			if jenjQ != "" && !strings.Contains(r.lowGroupPendidikan, jenjQ) {
				continue
			}
			if freeQ != "" && !strings.Contains(r.lowSearch, freeQ) {
				continue
			}
			filtered = append(filtered, r)
			totalKebutuhan += r.jumlah
		}

		switch sortMode {
		case "kuota_desc":
			sort.SliceStable(filtered, func(i, j int) bool {
				return filtered[i].jumlah > filtered[j].jumlah
			})
		case "gaji_desc":
			sort.SliceStable(filtered, func(i, j int) bool {
				return derefInt(filtered[i].penghasilanMax) > derefInt(filtered[j].penghasilanMax)
			})
		case "jabatan_asc":
			sort.SliceStable(filtered, func(i, j int) bool {
				return filtered[i].jabatanRank < filtered[j].jabatanRank
			})
		case "ketat_asc", "pelamar_desc":
			facetByInst := make(map[string]InstansiFacet, len(dataset.facets.Instansi))
			for _, f := range dataset.facets.Instansi {
				facetByInst[f.Name] = f
			}
			if sortMode == "ketat_asc" {
				sort.SliceStable(filtered, func(i, j int) bool {
					ra := math.MaxFloat64
					if f, ok := facetByInst[filtered[i].instansi]; ok && f.PelamarPerKuota != nil {
						ra = *f.PelamarPerKuota
					}
					rb := math.MaxFloat64
					if f, ok := facetByInst[filtered[j].instansi]; ok && f.PelamarPerKuota != nil {
						rb = *f.PelamarPerKuota
					}
					if ra != rb {
						return ra < rb
					}
					return filtered[i].jumlah > filtered[j].jumlah
				})
			} else {
				sort.SliceStable(filtered, func(i, j int) bool {
					pa := -1
					if f, ok := facetByInst[filtered[i].instansi]; ok && f.Pelamar != nil {
						pa = *f.Pelamar
					}
					pb := -1
					if f, ok := facetByInst[filtered[j].instansi]; ok && f.Pelamar != nil {
						pb = *f.Pelamar
					}
					if pa != pb {
						return pa > pb
					}
					return filtered[i].jumlah > filtered[j].jumlah
				})
			}
		}

		total = len(filtered)
		if start >= 0 && start < total {
			end := start + limit
			if end > total {
				end = total
			}
			sliceRows = filtered[start:end]
		}
	}

	items := make([]FormasiSummaryItem, len(sliceRows))
	for i, r := range sliceRows {
		items[i] = FormasiSummaryItem{
			ID:             r.id,
			EventID:        r.eventID,
			NamaEvent:      r.namaEvent,
			Instansi:       r.instansi,
			JenisPengadaan: r.jenisPengadaan,
			JenisFormasi:   r.jenisFormasi,
			NamaJabatan:    r.namaJabatan,
			LokasiFormasi:  r.lokasiFormasi,
			Jumlah:         r.jumlah,
			PenghasilanMin: r.penghasilanMin,
			PenghasilanMax: r.penghasilanMax,
			UsiaMin:        r.usiaMin,
			UsiaMax:        r.usiaMax,
			IsDisabilitas:  r.isDisabilitas,
		}
	}

	res := &QueryFormasiResult{
		EventID:        dataset.eventID,
		FetchedAt:      dataset.fetchedAt,
		Total:          total,
		TotalKebutuhan: totalKebutuhan,
		Page:           page,
		Limit:          limit,
		HasMore:        start+len(sliceRows) < total,
		Items:          items,
	}
	if params.IncludeFacets {
		facetsCopy := dataset.facets
		res.Facets = &facetsCopy
	}
	return res, nil
}

func derefInt(p *int) int {
	if p == nil {
		return 0
	}
	return *p
}

func SuggestCasnField(eventID, field, query string) ([]string, error) {
	dataset, err := GetEventDataset(eventID)
	if err != nil {
		return nil, err
	}
	var source []string
	switch field {
	case "instansi":
		source = make([]string, 0, len(dataset.facets.Instansi))
		for _, inst := range dataset.facets.Instansi {
			if strings.TrimSpace(inst.Name) != "" {
				source = append(source, inst.Name)
			}
		}
	case "jabatan":
		source = dataset.jabatanList
	case "lokasi":
		source = dataset.lokasiList
	default:
		source = dataset.pendidikanList
	}
	q := strings.ToLower(strings.TrimSpace(query))
	if q == "" {
		n := len(source)
		if n > 40 {
			n = 40
		}
		out := make([]string, n)
		copy(out, source[:n])
		return out, nil
	}
	starts := make([]string, 0, 40)
	contains := make([]string, 0, 40)
	for _, item := range source {
		low := strings.ToLower(item)
		if strings.HasPrefix(low, q) {
			starts = append(starts, item)
			if len(starts) >= 40 {
				break
			}
		} else if strings.Contains(low, q) && len(contains) < 40 {
			contains = append(contains, item)
		}
	}
	combined := append(starts, contains...)
	if len(combined) > 40 {
		combined = combined[:40]
	}
	if combined == nil {
		combined = []string{}
	}
	return combined, nil
}

func splitTrimNonEmpty(raw string) []string {
	if raw == "" {
		return []string{}
	}
	parts := strings.Split(raw, "|")
	out := make([]string, 0, len(parts))
	for _, p := range parts {
		if t := strings.TrimSpace(p); t != "" {
			out = append(out, t)
		}
	}
	return out
}

func GetCasnFormasiDetail(eventID, id string) (*FormasiDetailItem, error) {
	dataset, err := GetEventDataset(eventID)
	if err != nil {
		return nil, err
	}
	r, ok := dataset.byID[id]
	if !ok {
		return nil, nil
	}

	persyaratan := make([]CasnPersyaratan, 0, len(r.persyaratanIDs))
	for _, pid := range r.persyaratanIDs {
		if p, ok := dataset.persyaratanMap[pid]; ok {
			persyaratan = append(persyaratan, p)
		}
	}

	rec := MatchRecommendedSkb(r.namaJabatan)
	slug := rec.Slug
	label := rec.Label
	matSlug := rec.MaterialSlug

	instKuota := r.jumlah
	if k, ok := dataset.instansiKuotaByName[r.instansi]; ok {
		instKuota = k
	}

	return &FormasiDetailItem{
		ID:                      r.id,
		EventID:                 r.eventID,
		NamaEvent:               r.namaEvent,
		Instansi:                r.instansi,
		JenisPengadaan:          r.jenisPengadaan,
		JenisFormasi:            r.jenisFormasi,
		JabatanKode:             r.jabatanKode,
		NamaJabatan:             r.namaJabatan,
		GroupPendidikan:         r.groupPendidikan,
		PendidikanList:          splitTrimNonEmpty(r.namaPendidikan),
		LokasiFormasi:           r.lokasiFormasi,
		LokasiParts:             splitTrimNonEmpty(r.lokasiFormasi),
		Jumlah:                  r.jumlah,
		PenghasilanMin:          r.penghasilanMin,
		PenghasilanMax:          r.penghasilanMax,
		UsiaMin:                 r.usiaMin,
		UsiaMax:                 r.usiaMax,
		IsDisabilitas:           r.isDisabilitas,
		IsButuhStr:              r.isButuhStr,
		Jobdesc:                 r.jobdesc,
		Persyaratan:             persyaratan,
		RecommendedSkbSlug:      &slug,
		RecommendedSkbLabel:     &label,
		RecommendedMaterialSlug: &matSlug,
		InstansiPelamar:         BuildInstansiPelamarSnapshot(r.instansi, instKuota, dataset.eventID),
	}, nil
}

func GetCasnMajorOpportunity(jurusanRaw, requestedEventID string) (*CasnMajorOpportunity, error) {
	dataset, err := GetEventDataset(requestedEventID)
	if err != nil {
		return nil, err
	}
	jurusan := strings.TrimSpace(jurusanRaw)
	needle := strings.ToLower(jurusan)

	totalFormasi := 0
	totalKebutuhan := 0
	var highestSalaryMax *int
	salarySum := 0.0
	salaryCnt := 0
	var highestSalarySample *CasnMajorHighestSalarySample

	type instAggRec struct {
		formasiCount int
		kebutuhan    int
	}
	instAgg := make(map[string]*instAggRec)
	instOrder := make([]string, 0)
	matchedRows := make([]*compactFormasiRow, 0)

	if len(needle) >= 2 {
		for i := range dataset.rows {
			r := &dataset.rows[i]
			if !strings.Contains(r.lowPendidikan, needle) {
				continue
			}
			totalFormasi++
			totalKebutuhan += r.jumlah
			matchedRows = append(matchedRows, r)

			if r.penghasilanMax != nil && *r.penghasilanMax > 0 {
				salMax := *r.penghasilanMax
				salarySum += float64(salMax)
				salaryCnt++
				if highestSalaryMax == nil || salMax > *highestSalaryMax {
					v := salMax
					highestSalaryMax = &v
					highestSalarySample = &CasnMajorHighestSalarySample{
						ID:             r.id,
						NamaJabatan:    r.namaJabatan,
						Instansi:       r.instansi,
						LokasiFormasi:  r.lokasiFormasi,
						PenghasilanMin: r.penghasilanMin,
						PenghasilanMax: r.penghasilanMax,
						Jumlah:         r.jumlah,
					}
				}
			}

			if ia, ok := instAgg[r.instansi]; ok {
				ia.formasiCount++
				ia.kebutuhan += r.jumlah
			} else {
				instAgg[r.instansi] = &instAggRec{formasiCount: 1, kebutuhan: r.jumlah}
				instOrder = append(instOrder, r.instansi)
			}
		}
	}

	topInstansi := make([]CasnMajorInstansiItem, 0, len(instOrder))
	for _, name := range instOrder {
		agg := instAgg[name]
		topInstansi = append(topInstansi, CasnMajorInstansiItem{
			Name:         name,
			Abbr:         makeInstansiAbbr(name),
			FormasiCount: agg.formasiCount,
			Kebutuhan:    agg.kebutuhan,
		})
	}
	sort.SliceStable(topInstansi, func(i, j int) bool {
		if topInstansi[i].Kebutuhan != topInstansi[j].Kebutuhan {
			return topInstansi[i].Kebutuhan > topInstansi[j].Kebutuhan
		}
		return topInstansi[i].FormasiCount > topInstansi[j].FormasiCount
	})
	if len(topInstansi) > 6 {
		topInstansi = topInstansi[:6]
	}

	sort.SliceStable(matchedRows, func(i, j int) bool {
		sa := derefInt(matchedRows[i].penghasilanMax)
		sb := derefInt(matchedRows[j].penghasilanMax)
		if sa != sb {
			return sa > sb
		}
		return matchedRows[i].jumlah > matchedRows[j].jumlah
	})
	topN := len(matchedRows)
	if topN > 8 {
		topN = 8
	}
	topFormasi := make([]CasnMajorFormasiItem, topN)
	for i := 0; i < topN; i++ {
		r := matchedRows[i]
		topFormasi[i] = CasnMajorFormasiItem{
			ID:             r.id,
			NamaJabatan:    r.namaJabatan,
			Instansi:       r.instansi,
			LokasiFormasi:  r.lokasiFormasi,
			JenisFormasi:   r.jenisFormasi,
			Jumlah:         r.jumlah,
			PenghasilanMin: r.penghasilanMin,
			PenghasilanMax: r.penghasilanMax,
		}
	}

	var avgSalaryMax *int
	if salaryCnt > 0 {
		v := int(jsRound(salarySum / float64(salaryCnt)))
		avgSalaryMax = &v
	}

	namaEvent := "Seleksi CASN 2026"
	if len(dataset.rows) > 0 && dataset.rows[0].namaEvent != "" {
		namaEvent = dataset.rows[0].namaEvent
	}

	return &CasnMajorOpportunity{
		EventID:             dataset.eventID,
		NamaEvent:           namaEvent,
		Jurusan:             jurusan,
		TotalFormasi:        totalFormasi,
		TotalKebutuhan:      totalKebutuhan,
		InstansiCount:       len(instAgg),
		HighestSalaryMax:    highestSalaryMax,
		AvgSalaryMax:        avgSalaryMax,
		HighestSalarySample: highestSalarySample,
		TopInstansi:         topInstansi,
		TopFormasi:          topFormasi,
	}, nil
}

func GetCasnLowCompetitionOpportunities(jurusanRaw, jenisRaw, skbModeRaw, sortRaw string, limit int, eventID string) (*LowCompetitionResult, error) {
	dataset, err := GetEventDataset(eventID)
	if err != nil {
		return nil, err
	}
	jurusan := strings.TrimSpace(jurusanRaw)
	needle := strings.ToLower(jurusan)
	jenis := strings.ToLower(strings.TrimSpace(jenisRaw))
	if jenis == "" {
		jenis = "semua"
	}
	skbMode := strings.ToLower(strings.TrimSpace(skbModeRaw))
	sortMode := strings.ToLower(strings.TrimSpace(sortRaw))
	if sortMode == "" {
		sortMode = "peluang"
	}
	if limit < 5 {
		limit = 5
	}
	if limit > 30 {
		limit = 30
	}

	facetByInst := make(map[string]InstansiFacet, len(dataset.facets.Instansi))
	for _, f := range dataset.facets.Instansi {
		facetByInst[f.Name] = f
	}

	matched := make([]LowCompetitionFormasiItem, 0, 256)
	totalKebutuhan := 0
	trackedInstansiMatched := 0

	for i := range dataset.rows {
		r := &dataset.rows[i]
		if len(needle) >= 2 && !strings.Contains(r.lowPendidikan, needle) && !strings.Contains(r.lowJabatan, needle) {
			continue
		}
		if skbMode != "" && !matchesSkbMode(r.lowInstansi, skbMode) {
			continue
		}
		if jenis != "semua" {
			switch jenis {
			case "disabilitas":
				if !r.isDisabilitas && !strings.Contains(r.lowJenisFormasi, "disabilitas") {
					continue
				}
			case "cumlaude":
				if !strings.Contains(r.lowJenisFormasi, "cumlaude") && !strings.Contains(r.lowJenisFormasi, "lulusan terbaik") {
					continue
				}
			case "papua":
				if !strings.Contains(r.lowJenisFormasi, "papua") {
					continue
				}
			case "umum":
				if !strings.Contains(r.lowJenisFormasi, "umum") {
					continue
				}
			}
		}

		var pelamar, submit *int
		var ppk, spk *float64
		if f, ok := facetByInst[r.instansi]; ok {
			pelamar = f.Pelamar
			submit = f.Submit
			ppk = f.PelamarPerKuota
			spk = f.SubmitPerKuota
		}

		if ppk != nil {
			trackedInstansiMatched++
		}
		totalKebutuhan += r.jumlah

		tier := "Belum Rilis BKN"
		if ppk != nil {
			switch {
			case *ppk <= 10:
				tier = "Sangat Longgar"
			case *ppk <= 25:
				tier = "Longgar"
			case *ppk <= 60:
				tier = "Menengah"
			default:
				tier = "Ketat"
			}
		}

		matched = append(matched, LowCompetitionFormasiItem{
			ID:              r.id,
			Instansi:        r.instansi,
			NamaJabatan:     r.namaJabatan,
			LokasiFormasi:   r.lokasiFormasi,
			JenisFormasi:    r.jenisFormasi,
			NamaPendidikan:  r.namaPendidikan,
			Jumlah:          r.jumlah,
			PenghasilanMin:  r.penghasilanMin,
			PenghasilanMax:  r.penghasilanMax,
			IsDisabilitas:   r.isDisabilitas,
			InstansiPelamar: pelamar,
			InstansiSubmit:  submit,
			PelamarPerKuota: ppk,
			SubmitPerKuota:  spk,
			Tier:            tier,
		})
	}

	switch sortMode {
	case "kuota":
		sort.SliceStable(matched, func(i, j int) bool {
			if matched[i].Jumlah != matched[j].Jumlah {
				return matched[i].Jumlah > matched[j].Jumlah
			}
			ra := 99999.0
			if matched[i].PelamarPerKuota != nil {
				ra = *matched[i].PelamarPerKuota
			}
			rb := 99999.0
			if matched[j].PelamarPerKuota != nil {
				rb = *matched[j].PelamarPerKuota
			}
			return ra < rb
		})
	case "gaji":
		sort.SliceStable(matched, func(i, j int) bool {
			sa := derefInt(matched[i].PenghasilanMax)
			sb := derefInt(matched[j].PenghasilanMax)
			if sa != sb {
				return sa > sb
			}
			return matched[i].Jumlah > matched[j].Jumlah
		})
	default:
		sort.SliceStable(matched, func(i, j int) bool {
			ra := math.MaxFloat64
			if matched[i].PelamarPerKuota != nil {
				ra = *matched[i].PelamarPerKuota
			}
			rb := math.MaxFloat64
			if matched[j].PelamarPerKuota != nil {
				rb = *matched[j].PelamarPerKuota
			}
			if ra != rb {
				return ra < rb
			}
			if matched[i].Jumlah != matched[j].Jumlah {
				return matched[i].Jumlah > matched[j].Jumlah
			}
			return derefInt(matched[i].PenghasilanMax) > derefInt(matched[j].PenghasilanMax)
		})
	}

	outItems := matched
	if len(outItems) > limit {
		outItems = outItems[:limit]
	}

	namaEvent := "Seleksi CASN 2026"
	if len(dataset.rows) > 0 && dataset.rows[0].namaEvent != "" {
		namaEvent = dataset.rows[0].namaEvent
	}

	return &LowCompetitionResult{
		EventID:                dataset.eventID,
		NamaEvent:              namaEvent,
		Jurusan:                jurusan,
		Jenis:                  jenis,
		Sort:                   sortMode,
		AsOf:                   BknPelamar2026Totals.ShortAsOf,
		TotalMatched:           len(matched),
		TotalKebutuhan:         totalKebutuhan,
		TrackedInstansiMatched: trackedInstansiMatched,
		Items:                  outItems,
	}, nil
}
