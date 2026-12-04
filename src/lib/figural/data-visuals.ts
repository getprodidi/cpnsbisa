import { QuestionVisualEntry } from "./types";

/**
 * Visual specs for:
 * 1. Quantitative Comparison tables (X | Y and P | Q) across all TIU packages
 * 2. Geometry 2D/3D & Venn diagrams in TIU Numerik
 * 3. All 20 TIU Interpretasi Data charts (Bar, Line, Pie) & Data Tables
 * 4. Automatic Number/Letter Series Tile detector for TIU Deret
 */
export const TIU_DATA_AND_NUMERIC_VISUALS: QuestionVisualEntry[] = [
  // ================= 1. TABEL PERBANDINGAN KUANTITATIF (X vs Y & P vs Q) =================
  {
    match: "diketahui x = 25% dari 64 dan y = 1/3 dari 54",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan yang benar antara X dan Y adalah...",
    diagram: { type: "compareTable", leftLabel: "X", leftValue: "25% dari 64", rightLabel: "Y", rightValue: "1/3 dari 54" },
  },
  {
    match: "jika p = 2/5 + 3/10 dan q = 0,7",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan yang tepat antara P dan Q adalah...",
    diagram: { type: "compareTable", leftLabel: "P", leftValue: "2/5 + 3/10", rightLabel: "Q", rightValue: "0,7" },
  },
  {
    match: "jika p = 3/4 dari 80 dan q = 40% dari 150",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan antara P dan Q adalah...",
    diagram: { type: "compareTable", leftLabel: "P", leftValue: "3/4 dari 80", rightLabel: "Q", rightValue: "40% dari 150" },
  },
  {
    match: "diketahui x = 5/8 + 0,25 dan y = 90% - 1/10",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan yang tepat antara X dan Y adalah...",
    diagram: { type: "compareTable", leftLabel: "X", leftValue: "5/8 + 0,25", rightLabel: "Y", rightValue: "90% - 1/10" },
  },
  {
    match: "diketahui a adalah bilangan real tidak nol, dengan x = a^2 dan y = 2a",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan yang tepat antara X dan Y adalah...",
    diagram: { type: "compareTable", note: "Diketahui: a adalah bilangan real tidak nol (a ≠ 0)", leftLabel: "X", leftValue: "a^2", rightLabel: "Y", rightValue: "2a" },
  },
  {
    match: "diketahui x = 1/6 + 1/3 dan y = 50%",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan yang tepat antara X dan Y adalah...",
    diagram: { type: "compareTable", leftLabel: "X", leftValue: "1/6 + 1/3", rightLabel: "Y", rightValue: "50%" },
  },
  {
    match: "jika a > 0, x = 3a + 5, dan y = 3a + 2",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan antara X dan Y adalah...",
    diagram: { type: "compareTable", note: "Diketahui: a > 0", leftLabel: "X", leftValue: "3a + 5", rightLabel: "Y", rightValue: "3a + 2" },
  },
  {
    match: "diketahui x = (-3)^2 dan y = (-2)^3",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan antara X dan Y adalah...",
    diagram: { type: "compareTable", leftLabel: "X", leftValue: "(-3)^2", rightLabel: "Y", rightValue: "(-2)^3" },
  },
  {
    match: "diketahui 0 < x < 1. jika p = x^2 dan q = x",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan antara P dan Q adalah...",
    diagram: { type: "compareTable", note: "Diketahui: 0 < x < 1", leftLabel: "P", leftValue: "x^2", rightLabel: "Q", rightValue: "x" },
  },
  {
    match: "diketahui x = 12,5% dari 120 dan y = 1/5 dari 75",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan antara X dan Y adalah...",
    diagram: { type: "compareTable", leftLabel: "X", leftValue: "12,5% dari 120", rightLabel: "Y", rightValue: "1/5 dari 75" },
  },
  {
    match: "jika x = 2/3 dan y = 5/8",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan antara X dan Y adalah...",
    diagram: { type: "compareTable", leftLabel: "X", leftValue: "2/3", rightLabel: "Y", rightValue: "5/8" },
  },
  {
    match: "jika x adalah rata-rata dari {10, 14, 18} dan y adalah median",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan antara X dan Y adalah...",
    diagram: { type: "compareTable", leftLabel: "X", leftValue: "Rata-rata {10, 14, 18}", rightLabel: "Y", rightValue: "Median {9, 13, 15, 20, 22}" },
  },
  {
    match: "jika x = 3 jam 20 menit dan y = 210 menit",
    cleanPrompt: "Perhatikan tabel dua kuantitas berikut. Hubungan antara X dan Y adalah...",
    diagram: { type: "compareTable", leftLabel: "X", leftValue: "3 jam 20 menit", rightLabel: "Y", rightValue: "210 menit" },
  },

  // ================= 2. GEOMETRI & DIAGRAM VENN TIU NUMERIK (6 SOAL) =================
  {
    match: "jika x adalah luas persegi dengan sisi 8 cm, dan y adalah luas persegi panjang berukuran 10 cm x 7 cm",
    diagram: { type: "geometry2d", variant: "squareVsRect", labels: { xSide: "s = 8 cm", yW: "p = 10 cm", yH: "l = 7 cm" } },
  },
  {
    match: "dari 40 pegawai di suatu kantor, 24 orang gemar minum kopi, 20 orang gemar minum teh",
    diagram: {
      type: "geometry2d",
      variant: "venn2",
      labels: { total: "Total = 40", left: "Kopi", leftVal: "24", right: "Teh", rightVal: "20", outside: "Tidak keduanya = 5" },
    },
  },
  {
    match: "sebuah ruang rapat berbentuk persegi panjang memiliki panjang 12 meter dan lebar 8 meter",
    diagram: { type: "geometry2d", variant: "rect", labels: { w: "p = 12 m", h: "l = 8 m", center: "Ruang Rapat" } },
  },
  {
    match: "sebuah kotak arsip berbentuk balok berukuran panjang 40 cm, lebar 30 cm, dan tinggi 25 cm",
    diagram: { type: "geometry2d", variant: "cuboidDim", labels: { p: "40 cm", l: "30 cm", t: "25 cm" } },
  },
  {
    match: "sebuah taman kecil berbentuk segitiga siku-siku memiliki alas 14 meter dan tinggi 10 meter",
    diagram: { type: "geometry2d", variant: "rightTri", labels: { b: "alas = 14 m", h: "t = 10 m" } },
  },
  {
    match: "sebuah meja bundar memiliki jari-jari 70 cm",
    diagram: { type: "geometry2d", variant: "circle", labels: { r: "r = 70 cm" } },
  },

  // ================= 3. 20 SOAL TIU INTERPRETASI DATA (GRAFIK & TABEL) =================
  // --- 5 Grafik Batang ---
  {
    match: "jumlah pendaftar layanan publik pada dinas kependudukan selama 5 bulan pertama",
    cleanPrompt: "Perhatikan grafik batang jumlah pendaftar layanan publik Dinas Kependudukan selama 5 bulan pertama berikut. Berapakah rata-rata jumlah berkas per bulan selama periode tersebut?",
    diagram: {
      type: "barChart",
      title: "Pendaftar Layanan Publik Dinas Kependudukan",
      unit: "berkas",
      categories: ["Jan", "Feb", "Mar", "Apr", "Mei"],
      series: [{ name: "Berkas", values: [120, 150, 180, 140, 210] }],
    },
  },
  {
    match: "grafik batang jumlah peserta pelatihan digital asn tahun 2021 sampai 2025",
    cleanPrompt: "Berdasarkan grafik batang jumlah peserta pelatihan digital ASN tahun 2021 sampai 2025 berikut, selisih kenaikan jumlah peserta TERBESAR dibandingkan tahun sebelumnya terjadi pada tahun...",
    diagram: {
      type: "barChart",
      title: "Peserta Pelatihan Digital ASN (2021-2025)",
      unit: "orang",
      categories: ["2021", "2022", "2023", "2024", "2025"],
      series: [{ name: "Peserta", color: "#10B981", values: [80, 100, 125, 150, 180] }],
    },
  },
  {
    match: "grafik batang ganda berikut menampilkan target dan realisasi anggaran (dalam miliar rupiah)",
    cleanPrompt: "Perhatikan grafik batang ganda Target dan Realisasi anggaran pada 4 bidang instansi berikut. Bidang manakah yang memiliki persentase serapan anggaran TERTINGGI?",
    diagram: {
      type: "barChart",
      title: "Target vs Realisasi Anggaran Instansi",
      unit: "Rp miliar",
      categories: ["Bidang A", "Bidang B", "Bidang C", "Bidang D"],
      series: [
        { name: "Target", color: "#94A3B8", values: [40, 50, 60, 40] },
        { name: "Realisasi", color: "#1D5CE5", values: [36, 48, 51, 38] },
      ],
    },
  },
  {
    match: "grafik batang ganda jumlah pelamar cpns pria dan wanita pada 4 unit kerja",
    cleanPrompt: "Perhatikan grafik batang ganda jumlah pelamar CPNS Pria dan Wanita pada 4 unit kerja berikut. Berapakah selisih total pelamar Wanita dan total pelamar Pria dari keempat unit kerja tersebut?",
    diagram: {
      type: "barChart",
      title: "Jumlah Pelamar CPNS per Unit Kerja",
      unit: "orang",
      categories: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      series: [
        { name: "Pria", color: "#1D5CE5", values: [120, 140, 110, 130] },
        { name: "Wanita", color: "#F59E0B", values: [150, 160, 180, 110] },
      ],
    },
  },
  {
    match: "jumlah pengaduan masyarakat yang masuk di 4 triwulan (tw1: 90",
    cleanPrompt: "Perhatikan grafik batang jumlah pengaduan masyarakat di 4 triwulan berikut. Berapakah perbandingan (rasio) jumlah pengaduan semester I (TW1 + TW2) terhadap semester II (TW3 + TW4)?",
    diagram: {
      type: "barChart",
      title: "Pengaduan Masyarakat per Triwulan",
      unit: "laporan",
      categories: ["TW 1", "TW 2", "TW 3", "TW 4"],
      series: [{ name: "Pengaduan", color: "#EF4444", values: [90, 120, 150, 60] }],
    },
  },

  // --- 5 Grafik Garis ---
  {
    match: "indeks kepuasan masyarakat (ikm) suatu puskesmas dari tahun 2021 hingga 2025",
    cleanPrompt: "Perhatikan grafik garis Indeks Kepuasan Masyarakat (IKM) puskesmas tahun 2021 hingga 2025 berikut. Berapakah persentase peningkatan IKM dari tahun 2021 ke tahun 2025?",
    diagram: {
      type: "lineChart",
      title: "Indeks Kepuasan Masyarakat (IKM) 2021-2025",
      unit: "poin",
      categories: ["2021", "2022", "2023", "2024", "2025"],
      series: [{ name: "IKM", color: "#1D5CE5", values: [75, 78, 84, 82, 90] }],
      yMin: 70,
      yMax: 95,
    },
  },
  {
    match: "jumlah antrean tatap muka harian (dalam ratusan orang) sejak sistem layanan online",
    cleanPrompt: "Berdasarkan grafik garis jumlah antrean tatap muka harian berikut, penurunan jumlah antrean terbesar antar-hari berturut-turut terjadi pada peralihan...",
    diagram: {
      type: "lineChart",
      title: "Antrean Tatap Muka Harian Pasca Layanan Online",
      unit: "ratusan orang",
      categories: ["Sen", "Sel", "Rab", "Kam", "Jum"],
      series: [{ name: "Antrean", color: "#DC2626", values: [64, 58, 46, 42, 35] }],
      yMin: 30,
      yMax: 70,
    },
  },
  {
    match: "nilai ekspor dan impor komoditas pangan (dalam juta usd) tahun 2021 sampai 2025",
    cleanPrompt: "Perhatikan grafik garis ganda nilai Ekspor dan Impor komoditas pangan tahun 2021 sampai 2025 berikut. Pada berapa tahun terjadi SURPLUS (Ekspor > Impor)?",
    diagram: {
      type: "lineChart",
      title: "Ekspor vs Impor Komoditas Pangan (2021-2025)",
      unit: "juta USD",
      categories: ["2021", "2022", "2023", "2024", "2025"],
      series: [
        { name: "Ekspor", color: "#10B981", values: [40, 48, 52, 50, 62] },
        { name: "Impor", color: "#DC2626", values: [45, 44, 46, 54, 52] },
      ],
      yMin: 35,
      yMax: 68,
    },
  },
  {
    match: "skor rata-rata tryout skd peserta kelas a dan kelas b selama 5 pekan",
    cleanPrompt: "Perhatikan grafik garis skor rata-rata Tryout SKD peserta Kelas A dan Kelas B selama 5 pekan berikut. Pada pekan ke berapa selisih skor keduanya PALING LEBAR?",
    diagram: {
      type: "lineChart",
      title: "Rata-rata Skor Tryout SKD Mingguan",
      unit: "skor",
      categories: ["Pekan 1", "Pekan 2", "Pekan 3", "Pekan 4", "Pekan 5"],
      series: [
        { name: "Kelas A", color: "#1D5CE5", values: [340, 360, 385, 405, 420] },
        { name: "Kelas B", color: "#F59E0B", values: [330, 355, 360, 390, 410] },
      ],
      yMin: 320,
      yMax: 440,
    },
  },
  {
    match: "pertumbuhan pengunjung perpustakaan daerah dari 2021 hingga 2024",
    cleanPrompt: "Perhatikan grafik garis pertumbuhan pengunjung perpustakaan daerah tahun 2021 hingga 2024 berikut. Jika laju kenaikan konstan per tahun dipertahankan, perkiraan jumlah pengunjung pada tahun 2026 adalah...",
    diagram: {
      type: "lineChart",
      title: "Pengunjung Perpustakaan Daerah",
      unit: "ribu orang",
      categories: ["2021", "2022", "2023", "2024"],
      series: [{ name: "Pengunjung", color: "#1D5CE5", values: [20, 26, 32, 38] }],
      yMin: 15,
      yMax: 45,
    },
  },

  // --- 5 Diagram Lingkaran (Pie Chart) ---
  {
    match: "alokasi total anggaran dinas sebesar rp800 juta",
    cleanPrompt: "Perhatikan diagram lingkaran alokasi anggaran dinas berikut. Berapakah selisih anggaran Infrastruktur dan Operasional?",
    diagram: {
      type: "pieChart",
      title: "Alokasi Anggaran Dinas",
      totalLabel: "Total Anggaran: Rp800 juta",
      slices: [
        { label: "Belanja Pegawai", value: 35 },
        { label: "Infrastruktur", value: 30 },
        { label: "Layanan Publik", value: 20 },
        { label: "Operasional", value: 15 },
      ],
    },
  },
  {
    match: "komposisi latar belakang pendidikan 100% pelamar formasi tertentu",
    cleanPrompt: "Perhatikan diagram lingkaran komposisi latar belakang pendidikan pelamar berikut. Jika jumlah pelamar S1 Hukum adalah 160 orang, berapakah jumlah pelamar S1 Teknik?",
    diagram: {
      type: "pieChart",
      title: "Komposisi Pendidikan Pelamar",
      totalLabel: "Diketahui: S1 Hukum = 160 orang",
      slices: [
        { label: "S1 Teknik", value: 40 },
        { label: "S1 Ekonomi", value: 25 },
        { label: "S1 Hukum", value: 20 },
        { label: "Lainnya", value: 15 },
      ],
    },
  },
  {
    match: "survei moda transportasi 360 pegawai menuju kantor",
    cleanPrompt: "Perhatikan diagram lingkaran hasil survei moda transportasi 360 pegawai berikut (dalam sudut derajat). Berapakah jumlah pegawai yang menggunakan Bus Trans?",
    diagram: {
      type: "pieChart",
      title: "Moda Transportasi Pegawai (Total 360 Orang)",
      totalLabel: "1 lingkaran penuh = 360°",
      slices: [
        { label: "KRL", value: 144, display: "144°" },
        { label: "Bus Trans", value: 108, display: "108°" },
        { label: "Sepeda Motor", value: 72, display: "72°" },
        { label: "Lainnya", value: 36, display: "36°" },
      ],
    },
  },
  {
    match: "distribusi 600 peserta ujian cat berdasarkan sesi",
    cleanPrompt: "Perhatikan diagram lingkaran distribusi 600 peserta ujian CAT berdasarkan sesi berikut. Berapa orang peserta yang mengikuti ujian pada Sesi 4?",
    diagram: {
      type: "pieChart",
      title: "Distribusi Peserta CAT per Sesi",
      totalLabel: "Total Peserta: 600 orang",
      slices: [
        { label: "Sesi 1", value: 30 },
        { label: "Sesi 2", value: 25 },
        { label: "Sesi 3", value: 25 },
        { label: "Sesi 4", value: 20, display: "?%" },
      ],
    },
  },
  {
    match: "sebaran 500 arsip digital kantor (kepegawaian 36%",
    cleanPrompt: "Perhatikan diagram lingkaran sebaran 500 arsip digital kantor berikut. Berapa persen lebih banyak gabungan arsip Kepegawaian & Keuangan dibandingkan gabungan arsip Hukum & Umum?",
    diagram: {
      type: "pieChart",
      title: "Sebaran Arsip Digital Kantor",
      totalLabel: "Total Arsip: 500 berkas",
      slices: [
        { label: "Kepegawaian", value: 36 },
        { label: "Keuangan", value: 28 },
        { label: "Umum", value: 20 },
        { label: "Hukum", value: 16 },
      ],
    },
  },

  // --- 5 Tabel Data Resmi ---
  {
    match: "perhatikan tabel kuota dan jumlah pelamar 4 formasi cpns berikut",
    diagram: {
      type: "dataTable",
      title: "Data Kuota & Pelamar Formasi CPNS",
      headers: ["Formasi Jabatan", "Kuota", "Jumlah Pelamar"],
      rows: [
        ["Pranata Komputer", "15", "450"],
        ["Analis Kebijakan", "10", "360"],
        ["Auditor", "20", "600"],
        ["Arsiparis", "8", "240"],
      ],
    },
  },
  {
    match: "perhatikan tabel hasil skd 5 peserta berikut dengan nilai ambang batas resmi",
    diagram: {
      type: "dataTable",
      title: "Hasil Tryout SKD Peserta (NAB: TWK 65, TIU 80, TKP 166)",
      headers: ["Peserta", "TWK", "TIU", "TKP"],
      rows: [
        ["Andi", "70", "95", "175"],
        ["Budi", "60", "110", "185"],
        ["Citra", "85", "75", "190"],
        ["Dini", "75", "100", "170"],
        ["Eka", "80", "90", "160"],
      ],
    },
  },
  {
    match: "tabel berikut memuat jumlah pegawai dan total dokumen yang diselesaikan per minggu",
    diagram: {
      type: "dataTable",
      title: "Kinerja Mingguan Loket Pelayanan",
      headers: ["Loket", "Pegawai", "Dokumen Selesai"],
      rows: [
        ["Loket 1", "6", "360"],
        ["Loket 2", "7", "490"],
        ["Loket 3", "5", "320"],
        ["Loket 4", "8", "520"],
      ],
    },
  },
  {
    match: "berdasarkan tabel jumlah peserta ujian dan jumlah yang lulus seleksi administrasi di 4 wilayah",
    diagram: {
      type: "dataTable",
      title: "Kelulusan Seleksi Administrasi per Wilayah",
      headers: ["Wilayah", "Peserta", "Lulus Administrasi"],
      rows: [
        ["Wilayah Barat", "400", "320"],
        ["Wilayah Tengah", "500", "380"],
        ["Wilayah Timur", "600", "480"],
        ["Wilayah Selatan", "500", "420"],
      ],
    },
  },
  {
    match: "perhatikan tabel pengadaan perlengkapan ruang rapat kantor berikut",
    diagram: {
      type: "dataTable",
      title: "Rincian Pengadaan Ruang Rapat",
      headers: ["Barang", "Jumlah", "Harga Satuan"],
      rows: [
        ["Kursi Rapat", "20 unit", "Rp350.000"],
        ["Meja Rapat", "4 unit", "Rp1.250.000"],
        ["Proyektor", "2 unit", "Rp4.500.000"],
        ["Papan Tulis", "2 unit", "Rp500.000"],
      ],
    },
  },
];

/**
 * Automatically detects clean TIU number/letter series questions and renders
 * crisp CAT BKN horizontal tiles [ 4 ] -> [ 7 ] -> [ 12 ] -> [ ? ].
 */
export function detectSeriesTilesVisual(content: string): QuestionVisualEntry | null {
  if (content.length > 600) return null;
  if (!/deret|barisan|pola bilangan|pola huruf|melanjutkan|angka selanjutnya|bilangan selanjutnya|suku berikutnya|angka berikutnya/i.test(content)) {
    return null;
  }
  const m = content.match(
    /((?:-?\d+(?:[.,/]\d+)?|[A-Z])(?:\s*,\s*(?:-?\d+(?:[.,/]\d+)?|[A-Z])){3,}(?:\s*,\s*(?:\.\.\.|\?))*)/
  );
  if (!m) return null;

  const rawTokens = m[1]
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (rawTokens.length < 4 || rawTokens.length > 12) return null;

  const last = rawTokens[rawTokens.length - 1];
  const items = last === "..." || last === "?" ? rawTokens : [...rawTokens, "?"];

  return {
    match: m[1],
    diagram: { type: "seriesTiles", items },
  };
}

/**
 * Automatically renders a crisp two-column Quantitative Comparison table (X | Y or P | Q)
 * whenever a TIU question compares two explicitly defined quantities.
 */
export function detectCompareTableVisual(content: string): QuestionVisualEntry | null {
  if (content.length > 520) return null;
  if (!/hubungan|perbandingan|manakah|pernyataan/i.test(content)) return null;

  const pairs: Array<[string, string]> = [
    ["X", "Y"],
    ["P", "Q"],
    ["A", "B"],
  ];
  for (const [L, R] of pairs) {
    const re = new RegExp(
      `\\b${L}\\s*=\\s*([^.;,\\n]{1,42}?)\\s*(?:dan|sedangkan|,)\\s*${R}\\s*=\\s*([^.;,\\n?]{1,42})`,
      "i"
    );
    const m = content.match(re);
    if (m) {
      const leftVal = m[1].trim();
      const rightVal = m[2].trim();
      if (leftVal.length >= 1 && rightVal.length >= 1 && /\d/.test(leftVal + rightVal)) {
        return {
          match: m[0],
          diagram: {
            type: "compareTable",
            leftLabel: L,
            leftValue: leftVal,
            rightLabel: R,
            rightValue: rightVal,
          },
        };
      }
    }
  }
  return null;
}
