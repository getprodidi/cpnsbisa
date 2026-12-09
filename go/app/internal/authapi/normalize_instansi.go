package authapi

import (
	"regexp"
	"strings"
)

var reInstansiClean = regexp.MustCompile(`[.,/()\-_]+`)
var reMultiSpace = regexp.MustCompile(`\s+`)

var instansiAliases = map[string]string{
	"kemenkeu":                                       "Kementerian Keuangan",
	"kementrian keuangan":                            "Kementerian Keuangan",
	"kementerian keuangan":                           "Kementerian Keuangan",
	"kementerian keuangan ri":                        "Kementerian Keuangan",
	"kemenkum":                                       "Kementerian Hukum",
	"kementrian hukum":                               "Kementerian Hukum",
	"kementerian hukum":                              "Kementerian Hukum",
	"kemenkumham":                                    "Kementerian Hukum",
	"kemenham":                                       "Kementerian Hak Asasi Manusia",
	"kementrian ham":                                 "Kementerian Hak Asasi Manusia",
	"kementrian hak asasi manusia":                   "Kementerian Hak Asasi Manusia",
	"kementerian hak asasi manusia":                  "Kementerian Hak Asasi Manusia",
	"kemenimipas":                                    "Kementerian Imigrasi dan Pemasyarakatan",
	"kementrian imigrasi":                            "Kementerian Imigrasi dan Pemasyarakatan",
	"kementrian imigrasi dan pemasyarakatan":         "Kementerian Imigrasi dan Pemasyarakatan",
	"kementerian imigrasi dan pemasyarakatan":        "Kementerian Imigrasi dan Pemasyarakatan",
	"kemenhut":                                       "Kementerian Kehutanan",
	"kementrian kehutanan":                           "Kementerian Kehutanan",
	"kementerian kehutanan":                          "Kementerian Kehutanan",
	"kementan":                                       "Kementerian Pertanian",
	"kementrian pertanian":                           "Kementerian Pertanian",
	"kementerian pertanian":                          "Kementerian Pertanian",
	"kemenkes":                                       "Kementerian Kesehatan",
	"kementrian kesehatan":                           "Kementerian Kesehatan",
	"kementerian kesehatan":                          "Kementerian Kesehatan",
	"kemenag":                                        "Kementerian Agama",
	"kementrian agama":                               "Kementerian Agama",
	"kementerian agama":                              "Kementerian Agama",
	"kemendikdasmen":                                 "Kementerian Pendidikan Dasar dan Menengah",
	"kementrian pendidikan dasar dan menengah":       "Kementerian Pendidikan Dasar dan Menengah",
	"kementerian pendidikan dasar dan menengah":      "Kementerian Pendidikan Dasar dan Menengah",
	"kemdiktisaintek":                                "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
	"kemendiktisaintek":                              "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
	"kementerian pendidikan tinggi sains dan teknologi": "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
	"kkp":                                            "Kementerian Kelautan dan Perikanan",
	"kementrian kelautan dan perikanan":              "Kementerian Kelautan dan Perikanan",
	"kementerian kelautan dan perikanan":             "Kementerian Kelautan dan Perikanan",
	"kemenkop":                                       "Kementerian Koperasi",
	"kementrian koperasi":                            "Kementerian Koperasi",
	"kementerian koperasi":                           "Kementerian Koperasi",
	"kemlu":                                          "Kementerian Luar Negeri",
	"kemenlu":                                        "Kementerian Luar Negeri",
	"kementerian luar negeri":                        "Kementerian Luar Negeri",
	"bkkbn":                                          "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
	"kemendukbangga":                                 "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
	"bgn":                                            "Badan Gizi Nasional",
	"badan gizi nasional":                            "Badan Gizi Nasional",
	"bps":                                            "Badan Pusat Statistik",
	"bps ri":                                         "Badan Pusat Statistik",
	"badan pusat statistik":                          "Badan Pusat Statistik",
	"bpk":                                            "Badan Pemeriksa Keuangan",
	"bpk ri":                                         "Badan Pemeriksa Keuangan",
	"badan pemeriksa keuangan":                       "Badan Pemeriksa Keuangan",
	"bpkp":                                           "Badan Pengawasan Keuangan dan Pembangunan",
	"badan pengawasan keuangan dan pembangunan":      "Badan Pengawasan Keuangan dan Pembangunan",
	"bin":                                            "Badan Intelijen Negara",
	"badan intelijen negara":                         "Badan Intelijen Negara",
	"bssn":                                           "Badan Siber dan Sandi Negara",
	"badan siber dan sandi negara":                   "Badan Siber dan Sandi Negara",
	"kejaksaan":                                      "Kejaksaan Republik Indonesia",
	"kejaksaan ri":                                   "Kejaksaan Republik Indonesia",
	"kejagung":                                       "Kejaksaan Republik Indonesia",
	"kejaksaan republik indonesia":                   "Kejaksaan Republik Indonesia",
	"ma":                                             "Mahkamah Agung RI",
	"mahkamah agung":                                 "Mahkamah Agung RI",
	"mahkamah agung ri":                              "Mahkamah Agung RI",
	"mahkamah agung republik indonesia":              "Mahkamah Agung RI",
	"polri":                                          "Kepolisian Negara",
	"kepolisian negara":                              "Kepolisian Negara",
	"kepolisian negara ri":                           "Kepolisian Negara",
	"kepolisian negara republik indonesia":           "Kepolisian Negara",
}

func normalizeTargetInstansi(raw string) string {
	trimmed := strings.TrimSpace(reMultiSpace.ReplaceAllString(raw, " "))
	if trimmed == "" {
		return ""
	}
	lower := strings.ToLower(trimmed)
	if canon, ok := instansiAliases[lower]; ok {
		return canon
	}
	cleaned := strings.ReplaceAll(lower, "kementrian", "kementerian")
	cleaned = strings.TrimSpace(reMultiSpace.ReplaceAllString(reInstansiClean.ReplaceAllString(cleaned, " "), " "))
	if canon, ok := instansiAliases[cleaned]; ok {
		return canon
	}
	return trimmed
}
