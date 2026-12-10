package casn

import "strings"

// skbModeByInstansiLower mirrors src/lib/bkn-skb-matrix-2026.ts for server-side
// filtering across all 28,683 CASN Nasional 2026 formasi rows.
// Values: "full_cat" | "tambahan_non_gugur" | "tambahan_gugur"
var skbModeByInstansiLower = map[string]string{
	// Full CAT BKN 100% (5 instansi)
	"kementerian hukum":                                                                                        "full_cat",
	"badan gizi nasional":                                                                                      "full_cat",
	"badan pusat statistik":                                                                                    "full_cat",
	"kementerian koperasi":                                                                                     "full_cat",
	"kementerian kependudukan dan pembangunan keluarga/badan kependudukan dan keluarga berencana nasional":     "full_cat",

	// SKB Tambahan Tidak Menggugurkan (5 instansi)
	"kementerian kesehatan":                     "tambahan_non_gugur",
	"kementerian agama":                         "tambahan_non_gugur",
	"kementerian hak asasi manusia":             "tambahan_non_gugur",
	"kementerian pendidikan dasar dan menengah": "tambahan_non_gugur",
	"kementerian pertanian":                     "tambahan_non_gugur",

	// SKB Tambahan Ada Tahap Menggugurkan (13 instansi)
	"kementerian keuangan":                                 "tambahan_gugur",
	"badan pemeriksa keuangan":                             "tambahan_gugur",
	"badan pengawasan keuangan dan pembangunan":            "tambahan_gugur",
	"mahkamah agung ri":                                    "tambahan_gugur",
	"kementerian imigrasi dan pemasyarakatan":              "tambahan_gugur",
	"kejaksaan republik indonesia":                         "tambahan_gugur",
	"badan siber dan sandi negara":                         "tambahan_gugur",
	"badan intelijen negara":                               "tambahan_gugur",
	"kepolisian negara":                                    "tambahan_gugur",
	"kementerian luar negeri":                              "tambahan_gugur",
	"kementerian pendidikan tinggi, sains, dan teknologi":  "tambahan_gugur",
	"kementerian kehutanan":                                "tambahan_gugur",
	"kementerian kelautan dan perikanan":                   "tambahan_gugur",
}

func matchesSkbMode(lowInstansi, skbMode string) bool {
	if skbMode == "" {
		return true
	}
	mode, ok := skbModeByInstansiLower[strings.TrimSpace(lowInstansi)]
	if !ok {
		return false
	}
	if skbMode == "non_gugur" {
		return mode == "full_cat" || mode == "tambahan_non_gugur"
	}
	return mode == skbMode
}
