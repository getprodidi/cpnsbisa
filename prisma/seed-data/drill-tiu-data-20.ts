import { QuestionSeed } from "./skd-questions";

export const tiuInterpretasiData20Questions: QuestionSeed[] = [
  // ================= 1. GRAFIK BATANG (5 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Grafik Batang (Rata-rata)",
    content:
      "Perhatikan grafik batang jumlah pendaftar layanan publik pada Dinas Kependudukan selama 5 bulan pertama (Jan 120, Feb 150, Mar 180, Apr 140, Mei 210 berkas). Berapakah rata-rata jumlah berkas per bulan selama periode tersebut?",
    explanation:
      "Total berkas = 120 + 150 + 180 + 140 + 210 = 800 berkas. Rata-rata per bulan = 800 / 5 = 160 berkas.",
    options: [
      { label: "A", content: "150 berkas", scoreWeight: 0 },
      { label: "B", content: "155 berkas", scoreWeight: 0 },
      { label: "C", content: "160 berkas", scoreWeight: 5 },
      { label: "D", content: "165 berkas", scoreWeight: 0 },
      { label: "E", content: "170 berkas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Grafik Batang (Kenaikan Terbesar)",
    content:
      "Berdasarkan grafik batang jumlah peserta pelatihan digital ASN tahun 2021 sampai 2025 (2021: 80, 2022: 100, 2023: 125, 2024: 150, 2025: 180 orang), selisih kenaikan jumlah peserta TERBESAR dibandingkan tahun sebelumnya terjadi pada tahun...",
    explanation:
      "Kenaikan jumlah peserta per tahun: 2022 = 100 - 80 = +20 orang; 2023 = 125 - 100 = +25 orang; 2024 = 150 - 125 = +25 orang; 2025 = 180 - 150 = +30 orang. Jadi kenaikan jumlah peserta terbesar terjadi pada tahun 2025 (+30 orang).",
    options: [
      { label: "A", content: "Tahun 2022 (+20 orang)", scoreWeight: 0 },
      { label: "B", content: "Tahun 2023 (+25 orang)", scoreWeight: 0 },
      { label: "C", content: "Tahun 2024 (+25 orang)", scoreWeight: 0 },
      { label: "D", content: "Tahun 2025 (+30 orang)", scoreWeight: 5 },
      { label: "E", content: "Tahun 2021 (data awal)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Grafik Batang Ganda (Target vs Realisasi)",
    content:
      "Grafik batang ganda berikut menampilkan Target dan Realisasi anggaran (dalam miliar rupiah) pada 4 bidang instansi (Bidang A: Target 40, Realisasi 36; Bidang B: Target 50, Realisasi 48; Bidang C: Target 60, Realisasi 51; Bidang D: Target 40, Realisasi 38). Bidang manakah yang memiliki persentase serapan anggaran TERTINGGI?",
    explanation:
      "Serapan Bidang A = 36/40 = 90%. Bidang B = 48/50 = 96%. Bidang C = 51/60 = 85%. Bidang D = 38/40 = 95%. Jadi persentase serapan tertinggi adalah Bidang B (96%).",
    options: [
      { label: "A", content: "Bidang A (90%)", scoreWeight: 0 },
      { label: "B", content: "Bidang B (96%)", scoreWeight: 5 },
      { label: "C", content: "Bidang C (85%)", scoreWeight: 0 },
      { label: "D", content: "Bidang D (95%)", scoreWeight: 0 },
      { label: "E", content: "Bidang A dan D sama tinggi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Grafik Batang Ganda (Total & Selisih)",
    content:
      "Perhatikan grafik batang ganda jumlah pelamar CPNS Pria dan Wanita pada 4 unit kerja (Unit 1: Pria 120, Wanita 150; Unit 2: Pria 140, Wanita 160; Unit 3: Pria 110, Wanita 180; Unit 4: Pria 130, Wanita 110). Berapakah selisih total pelamar Wanita dan total pelamar Pria dari keempat unit kerja tersebut?",
    explanation:
      "Total Pria = 120 + 140 + 110 + 130 = 500 orang. Total Wanita = 150 + 160 + 180 + 110 = 600 orang. Selisih = 600 - 500 = 100 orang.",
    options: [
      { label: "A", content: "60 orang", scoreWeight: 0 },
      { label: "B", content: "80 orang", scoreWeight: 0 },
      { label: "C", content: "100 orang", scoreWeight: 5 },
      { label: "D", content: "120 orang", scoreWeight: 0 },
      { label: "E", content: "140 orang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Grafik Batang (Rasio)",
    content:
      "Grafik batang berikut menunjukkan jumlah pengaduan masyarakat yang masuk di 4 triwulan (TW1: 90, TW2: 120, TW3: 150, TW4: 60 pengaduan). Berapakah perbandingan (rasio) jumlah pengaduan semester I (TW1 + TW2) terhadap semester II (TW3 + TW4)?",
    explanation:
      "Semester I = 90 + 120 = 210. Semester II = 150 + 60 = 210. Rasio Semester I : Semester II = 210 : 210 = 1 : 1.",
    options: [
      { label: "A", content: "1 : 1", scoreWeight: 5 },
      { label: "B", content: "2 : 1", scoreWeight: 0 },
      { label: "C", content: "3 : 2", scoreWeight: 0 },
      { label: "D", content: "4 : 3", scoreWeight: 0 },
      { label: "E", content: "5 : 4", scoreWeight: 0 },
    ],
  },

  // ================= 2. GRAFIK GARIS (5 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Grafik Garis (Kenaikan Persentase)",
    content:
      "Grafik garis berikut memperlihatkan Indeks Kepuasan Masyarakat (IKM) suatu puskesmas dari tahun 2021 hingga 2025 (2021: 75, 2022: 78, 2023: 84, 2024: 82, 2025: 90). Berapakah persentase peningkatan IKM dari tahun 2021 ke tahun 2025?",
    explanation:
      "Peningkatan = 90 - 75 = 15 poin. Persentase peningkatan terhadap tahun 2021 = (15 / 75) x 100% = 20%.",
    options: [
      { label: "A", content: "15%", scoreWeight: 0 },
      { label: "B", content: "18%", scoreWeight: 0 },
      { label: "C", content: "20%", scoreWeight: 5 },
      { label: "D", content: "22%", scoreWeight: 0 },
      { label: "E", content: "25%", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Grafik Garis (Penurunan Terbesar)",
    content:
      "Berdasarkan grafik garis jumlah antrean tatap muka harian (dalam ratusan orang) sejak sistem layanan online diluncurkan (Sen: 64, Sel: 58, Rab: 46, Kam: 42, Jum: 35), penurunan jumlah antrean terbesar antar-hari berturut-turut terjadi pada peralihan...",
    explanation:
      "Penurunan Sen->Sel = 64 - 58 = 6; Sel->Rab = 58 - 46 = 12; Rab->Kam = 46 - 42 = 4; Kam->Jum = 42 - 35 = 7. Penurunan terbesar terjadi dari Selasa ke Rabu (turun 12 ratus = 1.200 orang).",
    options: [
      { label: "A", content: "Senin ke Selasa", scoreWeight: 0 },
      { label: "B", content: "Selasa ke Rabu", scoreWeight: 5 },
      { label: "C", content: "Rabu ke Kamis", scoreWeight: 0 },
      { label: "D", content: "Kamis ke Jumat", scoreWeight: 0 },
      { label: "E", content: "Senin ke Jumat merata setiap hari", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Grafik Garis Ganda (Ekspor vs Impor)",
    content:
      "Grafik garis ganda berikut menunjukkan nilai Ekspor dan Impor komoditas pangan (dalam juta USD) tahun 2021 sampai 2025 (Ekspor: 40, 48, 52, 50, 62; Impor: 45, 44, 46, 54, 52). Pada berapa tahun terjadi SURPLUS (nilai Ekspor lebih besar dari Impor)?",
    explanation:
      "2021: 40 < 45 (defisit). 2022: 48 > 44 (surplus). 2023: 52 > 46 (surplus). 2024: 50 < 54 (defisit). 2025: 62 > 52 (surplus). Total terjadi surplus pada 3 tahun (2022, 2023, dan 2025).",
    options: [
      { label: "A", content: "1 tahun", scoreWeight: 0 },
      { label: "B", content: "2 tahun", scoreWeight: 0 },
      { label: "C", content: "3 tahun", scoreWeight: 5 },
      { label: "D", content: "4 tahun", scoreWeight: 0 },
      { label: "E", content: "5 tahun", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Grafik Garis Ganda (Selisih Terlebar)",
    content:
      "Grafik garis ganda menunjukkan skor rata-rata Tryout SKD peserta Kelas A dan Kelas B selama 5 pekan (Kelas A: 340, 360, 385, 405, 420; Kelas B: 330, 355, 360, 390, 410). Pada pekan ke berapa selisih skor antara Kelas A dan Kelas B PALING LEBAR?",
    explanation:
      "Selisih tiap pekan: Pekan 1 = 10, Pekan 2 = 5, Pekan 3 = 385 - 360 = 25, Pekan 4 = 15, Pekan 5 = 10. Selisih paling lebar terjadi pada Pekan 3 (25 poin).",
    options: [
      { label: "A", content: "Pekan 1", scoreWeight: 0 },
      { label: "B", content: "Pekan 2", scoreWeight: 0 },
      { label: "C", content: "Pekan 3", scoreWeight: 5 },
      { label: "D", content: "Pekan 4", scoreWeight: 0 },
      { label: "E", content: "Pekan 5", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Grafik Garis (Proyeksi Tren Linear)",
    content:
      "Perhatikan grafik garis pertumbuhan pengunjung perpustakaan daerah dari 2021 hingga 2024 (2021: 20, 2022: 26, 2023: 32, 2024: 38 ribu pengunjung). Jika laju kenaikan konstan per tahun dipertahankan, perkiraan jumlah pengunjung pada tahun 2026 adalah...",
    explanation:
      "Pertumbuhan konstan +6 ribu/tahun (20 -> 26 -> 32 -> 38). Maka 2025 = 44 ribu, dan 2026 = 50 ribu pengunjung.",
    options: [
      { label: "A", content: "44 ribu pengunjung", scoreWeight: 0 },
      { label: "B", content: "46 ribu pengunjung", scoreWeight: 0 },
      { label: "C", content: "48 ribu pengunjung", scoreWeight: 0 },
      { label: "D", content: "50 ribu pengunjung", scoreWeight: 5 },
      { label: "E", content: "56 ribu pengunjung", scoreWeight: 0 },
    ],
  },

  // ================= 3. DIAGRAM LINGKARAN / PIE CHART (5 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Diagram Lingkaran (Alokasi Anggaran)",
    content:
      "Diagram lingkaran berikut menunjukkan alokasi total anggaran dinas sebesar Rp800 juta (Belanja Pegawai 35%, Infrastruktur 30%, Layanan Publik 20%, Operasional 15%). Berapakah selisih anggaran Infrastruktur dan Operasional?",
    explanation:
      "Selisih persentase = 30% - 15% = 15%. Nilai rupiah = 15% x Rp800 juta = Rp120 juta.",
    options: [
      { label: "A", content: "Rp80 juta", scoreWeight: 0 },
      { label: "B", content: "Rp100 juta", scoreWeight: 0 },
      { label: "C", content: "Rp120 juta", scoreWeight: 5 },
      { label: "D", content: "Rp140 juta", scoreWeight: 0 },
      { label: "E", content: "Rp160 juta", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Diagram Lingkaran (Mencari Total)",
    content:
      "Diagram lingkaran berikut menampilkan komposisi latar belakang pendidikan 100% pelamar formasi tertentu (S1 Teknik 40%, S1 Ekonomi 25%, S1 Hukum 20%, Lainnya 15%). Jika jumlah pelamar S1 Hukum adalah 160 orang, berapakah jumlah pelamar S1 Teknik?",
    explanation:
      "20% = 160 orang -> total pelamar = 160 / 0,20 = 800 orang. Pelamar S1 Teknik = 40% x 800 = 320 orang (atau langsung 2 kali S1 Hukum = 2 x 160 = 320 orang).",
    options: [
      { label: "A", content: "240 orang", scoreWeight: 0 },
      { label: "B", content: "280 orang", scoreWeight: 0 },
      { label: "C", content: "300 orang", scoreWeight: 0 },
      { label: "D", content: "320 orang", scoreWeight: 5 },
      { label: "E", content: "400 orang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Diagram Lingkaran (Sudut Pusat Derajat)",
    content:
      "Pada diagram lingkaran hasil survei moda transportasi 360 pegawai menuju kantor (KRL 144°, Bus Trans 108°, Sepeda Motor 72°, Lainnya 36°), berapakah jumlah pegawai yang menggunakan Bus Trans?",
    explanation:
      "Satu lingkaran penuh = 360 derajat. Karena total pegawai juga 360 orang, maka 1 derajat = 1 orang. Jadi pengguna Bus Trans (108 derajat) = (108 / 360) x 360 = 108 pegawai.",
    options: [
      { label: "A", content: "72 pegawai", scoreWeight: 0 },
      { label: "B", content: "90 pegawai", scoreWeight: 0 },
      { label: "C", content: "108 pegawai", scoreWeight: 5 },
      { label: "D", content: "120 pegawai", scoreWeight: 0 },
      { label: "E", content: "144 pegawai", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Diagram Lingkaran (Nilai Sisa)",
    content:
      "Diagram lingkaran berikut menggambarkan distribusi 600 peserta ujian CAT berdasarkan sesi (Sesi 1: 30%, Sesi 2: 25%, Sesi 3: 25%, Sesi 4: sisanya). Berapa orang peserta yang mengikuti ujian pada Sesi 4?",
    explanation:
      "Persentase Sesi 4 = 100% - (30% + 25% + 25%) = 20%. Jumlah peserta Sesi 4 = 20% x 600 = 120 orang.",
    options: [
      { label: "A", content: "90 orang", scoreWeight: 0 },
      { label: "B", content: "100 orang", scoreWeight: 0 },
      { label: "C", content: "110 orang", scoreWeight: 0 },
      { label: "D", content: "120 orang", scoreWeight: 5 },
      { label: "E", content: "150 orang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Diagram Lingkaran (Perbandingan Gabungan)",
    content:
      "Diagram lingkaran menampilkan sebaran 500 arsip digital kantor (Kepegawaian 36%, Keuangan 28%, Hukum 16%, Umum 20%). Berapa persen lebih banyak jumlah arsip Kepegawaian dan Keuangan digabungkan dibandingkan gabungan arsip Hukum dan Umum?",
    explanation:
      "Kepegawaian + Keuangan = 36% + 28% = 64%. Hukum + Umum = 16% + 20% = 36%. Selisih persentase poinnya = 64% - 36% = 28% (setara 140 arsip).",
    options: [
      { label: "A", content: "24% (120 arsip)", scoreWeight: 0 },
      { label: "B", content: "28% (140 arsip)", scoreWeight: 5 },
      { label: "C", content: "30% (150 arsip)", scoreWeight: 0 },
      { label: "D", content: "32% (160 arsip)", scoreWeight: 0 },
      { label: "E", content: "36% (180 arsip)", scoreWeight: 0 },
    ],
  },

  // ================= 4. TABEL DATA RESMI (5 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Tabel Data (Rasio Keketatan Formasi)",
    content:
      "Perhatikan tabel kuota dan jumlah pelamar 4 formasi CPNS berikut. Formasi manakah yang memiliki rasio keketatan (jumlah pelamar per 1 kursi kuota) PALING KETAT?",
    explanation:
      "Pranata Komputer: 450/15 = 30 pelamar/kursi. Analis Kebijakan: 360/10 = 36 pelamar/kursi. Auditor: 600/20 = 30 pelamar/kursi. Arsiparis: 240/8 = 30 pelamar/kursi. Paling ketat adalah Analis Kebijakan (1 : 36).",
    options: [
      { label: "A", content: "Pranata Komputer (1 : 30)", scoreWeight: 0 },
      { label: "B", content: "Analis Kebijakan (1 : 36)", scoreWeight: 5 },
      { label: "C", content: "Auditor (1 : 30)", scoreWeight: 0 },
      { label: "D", content: "Arsiparis (1 : 30)", scoreWeight: 0 },
      { label: "E", content: "Semua formasi keketatannya sama", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Tabel Data (Nilai Ambang Batas SKD)",
    content:
      "Perhatikan tabel hasil SKD 5 peserta berikut dengan Nilai Ambang Batas resmi (TWK >= 65, TIU >= 80, TKP >= 166). Berapa peserta yang dinyatakan LOLOS Passing Grade sekaligus memperoleh skor tertinggi di antara yang lolos?",
    explanation:
      "Cek syarat lulus semua subtes: Andi (70, 95, 175 -> Lolos, Total 340); Budi (60, 110, 185 -> Gugur TWK); Citra (85, 75, 190 -> Gugur TIU); Dini (75, 100, 170 -> Lolos, Total 345); Eka (80, 90, 160 -> Gugur TKP). Hanya 2 peserta lolos (Andi 340 & Dini 345), dan yang tertinggi adalah Dini (345).",
    options: [
      { label: "A", content: "2 peserta lolos, tertinggi Andi (340)", scoreWeight: 0 },
      { label: "B", content: "2 peserta lolos, tertinggi Dini (345)", scoreWeight: 5 },
      { label: "C", content: "3 peserta lolos, tertinggi Budi (355)", scoreWeight: 0 },
      { label: "D", content: "3 peserta lolos, tertinggi Citra (350)", scoreWeight: 0 },
      { label: "E", content: "4 peserta lolos, tertinggi Eka (330)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Tabel Data (Produktivitas per Pegawai)",
    content:
      "Tabel berikut memuat jumlah pegawai dan total dokumen yang diselesaikan per minggu di 4 loket pelayanan. Loket manakah yang memiliki produktivitas rata-rata (dokumen per pegawai) PALING TINGGI?",
    explanation:
      "Loket 1: 360/6 = 60 dok/pegawai. Loket 2: 490/7 = 70 dok/pegawai. Loket 3: 320/5 = 64 dok/pegawai. Loket 4: 520/8 = 65 dok/pegawai. Tertinggi adalah Loket 2 (70 dokumen/pegawai).",
    options: [
      { label: "A", content: "Loket 1 (60 dokumen/pegawai)", scoreWeight: 0 },
      { label: "B", content: "Loket 2 (70 dokumen/pegawai)", scoreWeight: 5 },
      { label: "C", content: "Loket 3 (64 dokumen/pegawai)", scoreWeight: 0 },
      { label: "D", content: "Loket 4 (65 dokumen/pegawai)", scoreWeight: 0 },
      { label: "E", content: "Loket 2 dan Loket 4 sama tinggi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Tabel Data (Persentase Kelulusan)",
    content:
      "Berdasarkan tabel jumlah peserta ujian dan jumlah yang lulus seleksi administrasi di 4 wilayah berikut, berapakah persentase kelulusan GABUNGAN dari seluruh 4 wilayah?",
    explanation:
      "Total peserta = 400 + 500 + 600 + 500 = 2.000 orang. Total lulus = 320 + 380 + 480 + 420 = 1.600 orang. Persentase kelulusan gabungan = (1.600 / 2.000) x 100% = 80%.",
    options: [
      { label: "A", content: "75%", scoreWeight: 0 },
      { label: "B", content: "78%", scoreWeight: 0 },
      { label: "C", content: "80%", scoreWeight: 5 },
      { label: "D", content: "82%", scoreWeight: 0 },
      { label: "E", content: "85%", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Interpretasi Tabel Data (Harga & Total Pengadaan)",
    content:
      "Perhatikan tabel pengadaan perlengkapan ruang rapat kantor berikut. Berapakah total seluruh biaya pengadaan barang dalam tabel tersebut?",
    explanation:
      "Kursi: 20 x Rp350.000 = Rp7.000.000. Meja: 4 x Rp1.250.000 = Rp5.000.000. Proyektor: 2 x Rp4.500.000 = Rp9.000.000. Papan Tulis: 2 x Rp500.000 = Rp1.000.000. Total = 7 + 5 + 9 + 1 = Rp22.000.000.",
    options: [
      { label: "A", content: "Rp20.000.000", scoreWeight: 0 },
      { label: "B", content: "Rp21.000.000", scoreWeight: 0 },
      { label: "C", content: "Rp22.000.000", scoreWeight: 5 },
      { label: "D", content: "Rp23.000.000", scoreWeight: 0 },
      { label: "E", content: "Rp24.000.000", scoreWeight: 0 },
    ],
  },
];
