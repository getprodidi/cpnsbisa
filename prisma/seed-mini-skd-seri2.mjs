// Idempotent seed runner for Mini Tryout SKD CPNS 2026 Seri 2 (30 Soal Cepat, 30 Menit)
// Designed for mobile-first activation (8 TWK + 10 TIU + 12 TKP, KepmenPANRB 674/2026 aligned).
// Usage: node prisma/seed-mini-skd-seri2.mjs

import fs from "fs";
import { PrismaClient } from "@prisma/client";

if (!process.env.DATABASE_URL && fs.existsSync(".env")) {
  for (const line of fs.readFileSync(".env", "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

const prisma = new PrismaClient();

const PACKAGE_META = {
  slug: "tryout-skd-cpns-ringkas-seri-2",
  title: "Mini Tryout SKD CPNS 2026 Seri 2 (30 Soal Cepat)",
  description:
    "Simulasi CAT SKD ringkas 30 soal (8 TWK, 10 TIU, 12 TKP) berdurasi 30 menit sesuai kisi-kisi KepmenPANRB 674/2026. Cocok untuk pemanasan harian di HP sebelum masuk paket penuh 110 soal.",
  durationMinutes: 30,
  passingGradeJson: JSON.stringify({ TWK: 20, TIU: 25, TKP: 45 }),
};

const QUESTIONS = [
  // ===================== 8 TWK (order 1..8) =====================
  {
    orderNumber: 1,
    topicSlug: "twk-integritas",
    content:
      "Seorang panitia pengadaan barang di dinas kabupaten menerima tawaran paket liburan keluarga dari salah satu penyedia yang kalah tender tahun lalu, dengan dalih 'silaturahmi pribadi di luar proyek'. Berdasarkan UU Tipikor dan kode etik ASN, sikap berintegritas yang tepat adalah...",
    options: [
      { label: "A", content: "Menerima karena penyedia tersebut sudah kalah tender sehingga tidak ada konflik kepentingan", scoreWeight: 0 },
      { label: "B", content: "Menolak tegas sejak awal karena berpotensi menjadi gratifikasi yang berhubungan dengan jabatan dan melaporkan bila pemberian tetap dikirimkan ke KPK/UPG", scoreWeight: 5 },
      { label: "C", content: "Menerima atas nama istri agar tidak tercatat langsung atas nama pegawai ASN", scoreWeight: 0 },
      { label: "D", content: "Menerima sebagian fasilitas transportasi saja agar tidak menyinggung perasaan rekanan", scoreWeight: 0 },
      { label: "E", content: "Meminta izin lisan kepada sesama panitia lalu tetap berangkat bersama keluarga", scoreWeight: 0 },
    ],
    explanation:
      "Pasal 12B UU Tipikor menganggap setiap gratifikasi kepada penyelenggara negara berhubungan dengan jabatan dan berlawanan dengan kewajiban. Sikap berintegritas adalah menolak sejak awal dan melaporkan ke UPG/KPK dalam 30 hari kerja jika tetap diterima.",
    sourceNote: "UU No. 20 Tahun 2001 (Tipikor) Pasal 12B & Kode Etik ASN",
  },
  {
    orderNumber: 2,
    topicSlug: "twk-pilar-negara",
    content:
      "Dalam ketatanegaraan Indonesia pasca-amandemen UUD NRI 1945, apabila DPR dan Presiden tidak mencapai persetujuan bersama atas Rancangan APBN yang diajukan Presiden, maka langkah konstitusional yang ditempuh pemerintah adalah...",
    options: [
      { label: "A", content: "Presiden menerbitkan Perppu untuk mengesahkan RAPBN baru secara sepihak", scoreWeight: 0 },
      { label: "B", content: "Pemerintah menjalankan APBN tahun yang lalu sesuai Pasal 23 ayat (3) UUD NRI 1945", scoreWeight: 5 },
      { label: "C", content: "Mahkamah Konstitusi mengambil alih pembahasan RAPBN sementara", scoreWeight: 0 },
      { label: "D", content: "MPR menggelar sidang istimewa untuk membubarkan komisi anggaran DPR", scoreWeight: 0 },
      { label: "E", content: "Seluruh belanja negara dibekukan sampai pemilu legislatif berikutnya", scoreWeight: 0 },
    ],
    explanation:
      "Pasal 23 ayat (3) UUD NRI 1945 secara tegas mengatur bahwa apabila DPR tidak menyetujui rancangan anggaran pendapatan dan belanja negara yang diusulkan Presiden, Pemerintah menjalankan APBN tahun yang lalu.",
    sourceNote: "UUD NRI 1945 Pasal 23 ayat (3)",
  },
  {
    orderNumber: 3,
    topicSlug: "twk-nasionalisme",
    content:
      "Program hilirisasi mineral dan kewajiban Tingkat Komponen Dalam Negeri (TKDN) pada pengadaan pemerintah merupakan wujud nasionalisme ekonomi modern karena...",
    options: [
      { label: "A", content: "Menutup sepenuhnya hubungan perdagangan internasional dengan seluruh negara mitra", scoreWeight: 0 },
      { label: "B", content: "Meningkatkan nilai tambah sumber daya alam di dalam negeri, menyerap tenaga kerja lokal, dan memperkuat kemandirian industri nasional", scoreWeight: 5 },
      { label: "C", content: "Menghapus kewajiban standar mutu produk lokal agar selalu menang tender", scoreWeight: 0 },
      { label: "D", content: "Membatasi partisipasi UMKM daerah dalam katalog elektronik nasional", scoreWeight: 0 },
      { label: "E", content: "Mewajibkan seluruh bahan mentah diekspor langsung demi devisa cepat", scoreWeight: 0 },
    ],
    explanation:
      "Nasionalisme ekonomi sesuai Pasal 33 UUD 1945 diwujudkan melalui penguatan nilai tambah dalam negeri (hilirisasi) dan keberpihakan pada produk dalam negeri (TKDN) untuk kemandirian dan kesejahteraan rakyat.",
    sourceNote: "UUD NRI 1945 Pasal 33 & Penguatan Produk Dalam Negeri",
  },
  {
    orderNumber: 4,
    topicSlug: "twk-bela-negara",
    content:
      "Di era ruang siber, seorang ASN yang rutin memverifikasi keaslian informasi sebelum membagikannya di grup warga serta menjaga kerahasiaan data kependudukan di unit kerjanya pada hakikatnya sedang mengamalkan nilai bela negara berupa...",
    options: [
      { label: "A", content: "Wajib militer bersenjata pada komponen cadangan", scoreWeight: 0 },
      { label: "B", content: "Kemampuan awal bela negara non-fisik demi melindungi kedaulatan informasi dan ketertiban sosial", scoreWeight: 5 },
      { label: "C", content: "Penolakan total terhadap penggunaan layanan digital pemerintahan", scoreWeight: 0 },
      { label: "D", content: "Pengambilalihan wewenang penyidikan tindak pidana siber dari aparat penegak hukum", scoreWeight: 0 },
      { label: "E", content: "Netralitas pasif tanpa kewajiban melindungi data publik", scoreWeight: 0 },
    ],
    explanation:
      "Bela negara non-fisik bagi ASN di era digital diwujudkan melalui literasi digital anti-hoaks, keamanan informasi, dan perlindungan data pribadi masyarakat sebagai bagian dari ketahanan nasional.",
    sourceNote: "UU No. 23 Tahun 2019 (PSDN) & Nilai Dasar Bela Negara",
  },
  {
    orderNumber: 5,
    topicSlug: "twk-pilar-negara",
    content:
      "Kewenangan untuk menguji Undang-Undang terhadap UUD NRI 1945 serta memutus perselisihan tentang hasil pemilihan umum secara konstitusional berada pada lembaga...",
    options: [
      { label: "A", content: "Mahkamah Agung", scoreWeight: 0 },
      { label: "B", content: "Komisi Yudisial", scoreWeight: 0 },
      { label: "C", content: "Mahkamah Konstitusi", scoreWeight: 5 },
      { label: "D", content: "Dewan Perwakilan Daerah", scoreWeight: 0 },
      { label: "E", content: "Badan Pemeriksa Keuangan", scoreWeight: 0 },
    ],
    explanation:
      "Berdasarkan Pasal 24C ayat (1) UUD NRI 1945, Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji UU terhadap UUD dan memutus perselisihan hasil pemilu.",
    sourceNote: "UUD NRI 1945 Pasal 24C ayat (1)",
  },
  {
    orderNumber: 6,
    topicSlug: "twk-bahasa-negara",
    content:
      "Manakah kalimat di bawah ini yang penulisan ejaan dan kata bakunya PALING TEPAT sesuai EYD Edisi V?",
    options: [
      { label: "A", content: "Para peserta diminta mengupload berkas ijazah sebelum pukul 23.59 WIB.", scoreWeight: 0 },
      { label: "B", content: "Panitia telah memverifikasi dokumen administrasi sesuai jadual yang diumumkan.", scoreWeight: 0 },
      { label: "C", content: "Analisis kualitas pelayanan publik perlu dilakukan secara objektif dan berkesinambungan.", scoreWeight: 5 },
      { label: "D", content: "Setiap pelamar wajib merubah format foto menjadi ukuran yang disyaratkan.", scoreWeight: 0 },
      { label: "E", content: "Ketrampilan manajemen waktu sangat mempengaruhi hasil ujian CAT BKN.", scoreWeight: 0 },
    ],
    explanation:
      "Kata baku yang tepat adalah 'analisis', 'kualitas', dan 'objektif' (opsi C). Opsi lain tidak baku: 'mengupload' (seharusnya mengunggah), 'jadual' (jadwal), 'merubah' (mengubah), 'ketrampilan/mempengaruhi' (keterampilan/memengaruhi).",
    sourceNote: "EYD Edisi V & KBBI VI",
  },
  {
    orderNumber: 7,
    topicSlug: "twk-bahasa-negara",
    content:
      "Cermati paragraf berikut: 'Digitalisasi layanan perizinan terbukti memangkas waktu tunggu dari tujuh hari menjadi kurang dari satu jam. Namun, di beberapa kecamatan terpencil, jaringan internet yang belum stabil masih membuat warga harus datang langsung ke kantor dinas. Oleh karena itu, skema layanan hibrida daring dan loket keliling tetap diperlukan.' Gagasan utama paragraf tersebut adalah...",
    options: [
      { label: "A", content: "Digitalisasi perizinan tidak bermanfaat sama sekali bagi masyarakat", scoreWeight: 0 },
      { label: "B", content: "Seluruh kantor dinas daerah wajib ditutup setelah sistem daring aktif", scoreWeight: 0 },
      { label: "C", content: "Layanan hibrida daring dan loket keliling tetap diperlukan karena kesenjangan jaringan di wilayah terpencil", scoreWeight: 5 },
      { label: "D", content: "Waktu tunggu tujuh hari lebih disukai warga kecamatan terpencil", scoreWeight: 0 },
      { label: "E", content: "Pembangunan menara internet merupakan tugas tunggal dinas perizinan", scoreWeight: 0 },
    ],
    explanation:
      "Paragraf bertipe induktif (simpulan berada di kalimat terakhir yang ditandai konjungsi 'Oleh karena itu'): skema layanan hibrida tetap diperlukan untuk menjembatani kendala jaringan di daerah terpencil.",
    sourceNote: "Kisi-kisi TWK Bahasa Indonesia: Penalaran Ide Pokok",
  },
  {
    orderNumber: 8,
    topicSlug: "twk-integritas",
    content:
      "Prinsip 'keadilan sosial' dalam Sila Kelima Pancasila yang paling relevan diterapkan oleh pejabat pembuat kebijakan subsidi publik adalah...",
    options: [
      { label: "A", content: "Membagi nominal bantuan sama rata kepada miliarder dan warga prasejahtera tanpa verifikasi", scoreWeight: 0 },
      { label: "B", content: "Menyalurkan subsidi secara tepat sasaran berbasis data terpadu agar kelompok rentan memperoleh akses layanan dasar yang layak", scoreWeight: 5 },
      { label: "C", content: "Memprioritaskan wilayah perkotaan saja karena biaya distribusinya lebih murah", scoreWeight: 0 },
      { label: "D", content: "Menyerahkan penentuan penerima bantuan sepenuhnya kepada tim sukses politik", scoreWeight: 0 },
      { label: "E", content: "Menghapus transparansi daftar penerima bantuan demi menghindari kritik publik", scoreWeight: 0 },
    ],
    explanation:
      "Keadilan sosial bukan berarti pemerataan buta, melainkan proporsionalitas dan keberpihakan berbasis data akurat agar hak dasar masyarakat rentan terpenuhi secara adil.",
    sourceNote: "Pengamalan Sila Kelima Pancasila & Tata Kelola Publik",
  },

  // ===================== 10 TIU (order 9..18) =====================
  {
    orderNumber: 9,
    topicSlug: "tiu-silogisme",
    content:
      "Semua peserta yang lulus SKD dengan peringkat 3 kali formasi berhak mengikuti SKB. Sebagian pendaftar instansi X tidak berhak mengikuti SKB. Simpulan yang PASTI BENAR adalah...",
    options: [
      { label: "A", content: "Semua pendaftar instansi X tidak lulus SKD", scoreWeight: 0 },
      { label: "B", content: "Sebagian pendaftar instansi X tidak lulus SKD dengan peringkat 3 kali formasi", scoreWeight: 5 },
      { label: "C", content: "Semua pendaftar instansi X berhak mengikuti SKB", scoreWeight: 0 },
      { label: "D", content: "Sebagian pendaftar instansi X pasti lulus menjadi PNS", scoreWeight: 0 },
      { label: "E", content: "Tidak ada pendaftar instansi X yang memenuhi nilai ambang batas", scoreWeight: 0 },
    ],
    explanation:
      "Modus tollens pada premis partikular: Jika A -> B, dan sebagian X adalah ~B, maka pasti sebagian X adalah ~A (tidak lulus SKD dengan peringkat 3 kali formasi).",
    sourceNote: "TIU Verbal: Silogisme KepmenPANRB 674/2026",
  },
  {
    orderNumber: 10,
    topicSlug: "tiu-analitis",
    content:
      "Lima peserta (Raka, Sinta, Tio, Umar, Vina) duduk berderet dari kursi 1 hingga 5. Sinta duduk tepat di sebelah kiri Tio. Umar duduk di kursi ujung kanan (kursi 5). Vina tidak duduk bersebelahan dengan Umar maupun Raka. Jika Raka duduk di kursi 4, siapakah yang duduk di kursi 1?",
    options: [
      { label: "A", content: "Raka", scoreWeight: 0 },
      { label: "B", content: "Sinta", scoreWeight: 0 },
      { label: "C", content: "Tio", scoreWeight: 0 },
      { label: "D", content: "Umar", scoreWeight: 0 },
      { label: "E", content: "Vina", scoreWeight: 5 },
    ],
    explanation:
      "Kursi 5 = Umar, Kursi 4 = Raka. Sisa kursi 1, 2, 3 diisi Vina, Sinta, Tio dengan syarat Sinta tepat di kiri Tio (pasangan Sinta-Tio berurutan) dan Vina tidak di sebelah Raka (kursi 3 dilarang untuk Vina). Maka Vina wajib di kursi 1, Sinta kursi 2, Tio kursi 3 (urutan: Vina, Sinta, Tio, Raka, Umar).",
    sourceNote: "TIU Verbal: Penalaran Analitis Posisi",
  },
  {
    orderNumber: 11,
    topicSlug: "tiu-penalaran-induktif",
    content:
      "Kalimat 'Kenaikan harga bahan bakar memicu kenaikan ongkos logistik di pasar tradisional' memiliki kesamaan pola hubungan kalimat dengan...",
    options: [
      { label: "A", content: "Pedagang membuka kios buah sejak pukul lima pagi.", scoreWeight: 0 },
      { label: "B", content: "Pemadaman listrik berkepanjangan menyebabkan gangguan produksi di kawasan industri.", scoreWeight: 5 },
      { label: "C", content: "Sopir truk memeriksa tekanan ban sebelum berangkat ke pelabuhan.", scoreWeight: 0 },
      { label: "D", content: "Pemerintah membangun jalan tol baru antarprovinsi tahun ini.", scoreWeight: 0 },
      { label: "E", content: "Pembeli menawar harga sayur di lapak pinggir jalan.", scoreWeight: 0 },
    ],
    explanation:
      "Pola hubungan identik 3 kotak: [Gangguan/kenaikan faktor input] memicu/menyebabkan [dampak ekonomi negatif] di [lokasi aktivitas ekonomi]. Opsi B tepat 100%.",
    sourceNote: "TIU Verbal: Analogi Kalimat BKN",
  },
  {
    orderNumber: 12,
    topicSlug: "tiu-deret-berhitung",
    content:
      "Tentukan dua angka berikutnya pada deret: 4, 7, 13, 22, 34, ..., ...",
    options: [
      { label: "A", content: "46 dan 61", scoreWeight: 0 },
      { label: "B", content: "49 dan 67", scoreWeight: 5 },
      { label: "C", content: "48 dan 64", scoreWeight: 0 },
      { label: "D", content: "50 dan 68", scoreWeight: 0 },
      { label: "E", content: "47 dan 63", scoreWeight: 0 },
    ],
    explanation:
      "Selisih antar suku bertingkat +3: +3, +6, +9, +12, maka selanjutnya +15 dan +18. 34 + 15 = 49, dan 49 + 18 = 67.",
    sourceNote: "TIU Numerik: Deret Bertingkat",
  },
  {
    orderNumber: 13,
    topicSlug: "tiu-deret-berhitung",
    content:
      "Nilai dari (37,5% x 160) + (2/5 x 125) - 18 adalah...",
    options: [
      { label: "A", content: "82", scoreWeight: 0 },
      { label: "B", content: "92", scoreWeight: 5 },
      { label: "C", content: "96", scoreWeight: 0 },
      { label: "D", content: "102", scoreWeight: 0 },
      { label: "E", content: "110", scoreWeight: 0 },
    ],
    explanation:
      "37,5% = 3/8, sehingga (3/8) x 160 = 60. Lalu (2/5) x 125 = 50. Total: 60 + 50 - 18 = 92.",
    sourceNote: "TIU Numerik: Pecahan Istimewa Cepat",
  },
  {
    orderNumber: 14,
    topicSlug: "tiu-kecukupan-data",
    content:
      "Diketahui x adalah bilangan bulat positif dengan 2 < x < 5. Jika P = 3x - 2 dan Q = x^2 - 1, maka hubungan kuantitatif antara P dan Q adalah...",
    options: [
      { label: "A", content: "P > Q", scoreWeight: 0 },
      { label: "B", content: "P < Q", scoreWeight: 5 },
      { label: "C", content: "P = Q", scoreWeight: 0 },
      { label: "D", content: "2P = Q", scoreWeight: 0 },
      { label: "E", content: "Informasi tidak cukup untuk menentukan hubungan P dan Q", scoreWeight: 0 },
    ],
    explanation:
      "Bilangan bulat positif dengan 2 < x < 5 hanyalah x = 3 dan x = 4. Untuk x = 3: P = 7, Q = 8 (P < Q). Untuk x = 4: P = 10, Q = 15 (P < Q). Pada semua nilai x yang mungkin, selalu berlaku P < Q.",
    sourceNote: "TIU Numerik: Perbandingan Kuantitatif",
  },
  {
    orderNumber: 15,
    topicSlug: "tiu-soal-cerita",
    content:
      "Sebuah tim verifikator beranggotakan 6 orang mampu memeriksa 720 berkas pelamar dalam 4 jam. Jika jumlah verifikator ditambah menjadi 9 orang dengan kecepatan kerja yang sama, waktu yang dibutuhkan untuk memeriksa 1.080 berkas adalah...",
    options: [
      { label: "A", content: "3 jam", scoreWeight: 0 },
      { label: "B", content: "4 jam", scoreWeight: 5 },
      { label: "C", content: "4,5 jam", scoreWeight: 0 },
      { label: "D", content: "5 jam", scoreWeight: 0 },
      { label: "E", content: "6 jam", scoreWeight: 0 },
    ],
    explanation:
      "Kecepatan 1 orang = 720 / (6 x 4) = 30 berkas/jam. Dengan 9 orang, kecepatan tim = 9 x 30 = 270 berkas/jam. Waktu untuk 1.080 berkas = 1.080 / 270 = 4 jam.",
    sourceNote: "TIU Numerik: Perbandingan Senilai & Berbalik Nilai",
  },
  {
    orderNumber: 16,
    topicSlug: "tiu-soal-cerita",
    content:
      "Rata-rata skor tryout 15 peserta di kelas A adalah 380. Setelah 5 peserta baru bergabung, rata-rata skor keseluruhan 20 peserta naik menjadi 395. Berapakah rata-rata skor 5 peserta baru tersebut?",
    options: [
      { label: "A", content: "420", scoreWeight: 0 },
      { label: "B", content: "430", scoreWeight: 0 },
      { label: "C", content: "440", scoreWeight: 5 },
      { label: "D", content: "445", scoreWeight: 0 },
      { label: "E", content: "450", scoreWeight: 0 },
    ],
    explanation:
      "Total awal = 15 x 380 = 5.700. Total akhir = 20 x 395 = 7.900. Selisih = 2.200 untuk 5 orang, sehingga rata-rata 5 peserta baru = 2.200 / 5 = 440.",
    sourceNote: "TIU Numerik: Rata-Rata Gabungan",
  },
  {
    orderNumber: 17,
    topicSlug: "tiu-tabel-pernyataan",
    content:
      "Sebuah toko buku memberi diskon 20% untuk buku modul CPNS seharga Rp150.000. Karena membeli pakai voucher anggota, pembeli mendapat tambahan potongan 10% dari harga setelah diskon pertama. Berapa harga akhir yang harus dibayar?",
    options: [
      { label: "A", content: "Rp105.000", scoreWeight: 0 },
      { label: "B", content: "Rp108.000", scoreWeight: 5 },
      { label: "C", content: "Rp110.000", scoreWeight: 0 },
      { label: "D", content: "Rp112.500", scoreWeight: 0 },
      { label: "E", content: "Rp120.000", scoreWeight: 0 },
    ],
    explanation:
      "Diskon bertingkat tidak dijumlah langsung menjadi 30%. Setelah diskon 20%: 0,8 x 150.000 = Rp120.000. Setelah potongan 10% lagi: 0,9 x 120.000 = Rp108.000.",
    sourceNote: "TIU Numerik: Aritmetika Sosial Diskon Bertingkat",
  },
  {
    orderNumber: 18,
    topicSlug: "tiu-penalaran-matriks",
    content:
      "Pada sebuah pola deret huruf menggunakan patokan E-J-O-T-Y: C, F, I, L, O, ..., .... Dua huruf berikutnya adalah...",
    options: [
      { label: "A", content: "Q dan T", scoreWeight: 0 },
      { label: "B", content: "R dan U", scoreWeight: 5 },
      { label: "C", content: "R dan V", scoreWeight: 0 },
      { label: "D", content: "S dan V", scoreWeight: 0 },
      { label: "E", content: "Q dan U", scoreWeight: 0 },
    ],
    explanation:
      "Konversi posisi huruf: C(3), F(6), I(9), L(12), O(15) bertambah +3 terus. Selanjutnya 15 + 3 = 18 (R) dan 18 + 3 = 21 (U).",
    sourceNote: "TIU Verbal/Numerik: Pola Deret Huruf E-J-O-T-Y",
  },

  // ===================== 12 TKP (order 19..30, bobot 1-5) =====================
  {
    orderNumber: 19,
    topicSlug: "tkp-pelayanan-publik",
    content:
      "Lima menit sebelum jam loket pelayanan ditutup, datang seorang lansia dari desa jauh yang berkasnya kurang satu fotokopi KTP sehingga ia kebingungan. Tindakan terbaik Anda sebagai petugas loket adalah...",
    options: [
      { label: "A", content: "Menolak langsung karena jam loket sebentar lagi tutup dan memintanya kembali besok pagi", scoreWeight: 2 },
      { label: "B", content: "Menyuruhnya mencari tempat fotokopi di luar sendiri, lalu jika lewat jam tutup tidak dilayani", scoreWeight: 3 },
      { label: "C", content: "Menjelaskan kekurangan berkas dengan sopan dan memintanya datang lebih pagi keesokan hari", scoreWeight: 4 },
      { label: "D", content: "Memberi kelonggaran menerima berkas tanpa KTP agar cepat selesai dan Anda bisa pulang", scoreWeight: 1 },
      { label: "E", content: "Membantu memfotokopikan KTP-nya di fasilitas kantor atau mengarahkan dengan ramah dan menyelesaikan pelayanannya sesuai prosedur agar ia tidak perlu menempuh perjalanan jauh lagi", scoreWeight: 5 },
    ],
    explanation:
      "Pelayanan publik berempati dan solutif (skor 5) tetap mematuhi syarat prosedur (KTP tetap dilengkapi) namun memberi bantuan nyata bagi kelompok rentan/lansia.",
    sourceNote: "TKP Pelayanan Publik: Kelompok Rentan",
  },
  {
    orderNumber: 20,
    topicSlug: "tkp-pelayanan-publik",
    content:
      "Seorang pemohon layanan marah dengan suara keras di ruang tunggu karena antreannya tertunda akibat gangguan sistem pusat selama 20 menit. Sikap paling tepat yang Anda lakukan adalah...",
    options: [
      { label: "A", content: "Membalas dengan nada tinggi agar pemohon tahu gangguan bukan salah petugas loket", scoreWeight: 1 },
      { label: "B", content: "Mendiamkannya dan berpura-pura sibuk menatap layar monitor", scoreWeight: 3 },
      { label: "C", content: "Menyalahkan kantor pusat di depan seluruh pengantre agar Anda tidak dimarahi", scoreWeight: 4 },
      { label: "D", content: "Meminta maaf dengan tenang, menjelaskan penyebab gangguan secara transparan beserta estimasi penyelesaian, dan menyiapkan pencatatan manual sementara agar antrean tetap tertib", scoreWeight: 5 },
      { label: "E", content: "Meminta petugas keamanan langsung mengusir pemohon keluar ruangan", scoreWeight: 2 },
    ],
    explanation:
      "Menjaga ketenangan, memberi penjelasan transparan, dan menghadirkan solusi mitigasi antrean mencerminkan standar tinggi Pelayanan Publik (skor 5).",
    sourceNote: "TKP Pelayanan Publik: Penanganan Keluhan",
  },
  {
    orderNumber: 21,
    topicSlug: "tkp-jejaring-kerja",
    content:
      "Anda baru dipindahkan ke seksi baru yang anggotanya sebagian besar lebih senior dan terbiasa bekerja dengan cara lama. Untuk membangun kolaborasi efektif sejak minggu pertama, langkah Anda adalah...",
    options: [
      { label: "A", content: "Langsung mengkritik semua cara kerja lama di rapat pertama agar terlihat inovatif", scoreWeight: 4 },
      { label: "B", content: "Menyendiri dan hanya mengerjakan tugas pribadi tanpa banyak berinteraksi", scoreWeight: 2 },
      { label: "C", content: "Mempelajari alur kerja yang berjalan, berdiskusi santun dengan rekan senior, menghargai pengalaman mereka, lalu mengusulkan perbaikan bertahap secara kolaboratif", scoreWeight: 5 },
      { label: "D", content: "Mengikuti cara kerja lama sepenuhnya meski ada kesalahan prosedur fatal", scoreWeight: 3 },
      { label: "E", content: "Melaporkan rekan senior kepada pimpinan agar langsung dimutasi", scoreWeight: 1 },
    ],
    explanation:
      "Jejaring kerja dan kolaborasi menuntut sikap rendah hati, menghargai pengalaman tim, dan membawa perbaikan secara persuasif tanpa menciptakan konflik (skor 5).",
    sourceNote: "TKP Jejaring Kerja: Adaptasi & Kolaborasi Tim",
  },
  {
    orderNumber: 22,
    topicSlug: "tkp-jejaring-kerja",
    content:
      "Dalam proyek lintas unit, data dari unit lain terlambat dikirim dua hari dari jadwal sehingga mengganggu penyusunan laporan akhir tim Anda. Sikap yang paling konstruktif adalah...",
    options: [
      { label: "A", content: "Menghubungi PIC unit terkait secara baik-baik untuk menanyakan kendala, menawarkan bantuan format rekap agar cepat selesai, dan menyepakati jadwal kirim bersama", scoreWeight: 5 },
      { label: "B", content: "Mengirim surat teguran bernada keras dengan tembusan ke seluruh kepala bidang tanpa konfirmasi dulu", scoreWeight: 4 },
      { label: "C", content: "Menunggu pasif sampai mereka ingat mengirimkan datanya sendiri", scoreWeight: 3 },
      { label: "D", content: "Mengarang angka perkiraan sendiri agar laporan Anda cepat selesai", scoreWeight: 1 },
      { label: "E", content: "Menceritakan keburukan unit tersebut di grup chat internal kantor", scoreWeight: 2 },
    ],
    explanation:
      "Komunikasi proaktif, solutif, dan menjaga sinergi antarunit adalah ciri utama skor tertinggi pada Jejaring Kerja (skor 5).",
    sourceNote: "TKP Jejaring Kerja: Sinergi Lintas Unit",
  },
  {
    orderNumber: 23,
    topicSlug: "tkp-sosial-budaya",
    content:
      "Anda ditempatkan di daerah dengan adat istiadat dan bahasa daerah yang sangat berbeda dari daerah asal Anda. Saat rapat koordinasi dengan tokoh masyarakat setempat, sikap terbaik Anda adalah...",
    options: [
      { label: "A", content: "Meminta warga menyesuaikan sepenuhnya dengan kebiasaan daerah asal Anda", scoreWeight: 3 },
      { label: "B", content: "Menghormati tata krama lokal, mempelajari sapaan dasar bahasa setempat, dan menyampaikan program pemerintah dengan bahasa yang inklusif dan ramah budaya", scoreWeight: 5 },
      { label: "C", content: "Menolak hadir di pertemuan desa dan hanya berkomunikasi lewat surat resmi", scoreWeight: 4 },
      { label: "D", content: "Menertawakan logat bicara warga karena terdengar asing di telinga Anda", scoreWeight: 1 },
      { label: "E", content: "Hanya mau bekerja sama dengan perantau yang berasal dari suku yang sama", scoreWeight: 2 },
    ],
    explanation:
      "Kompetensi Sosial Budaya ASN menuntut keterbukaan, empati lintas budaya, dan kemampuan menjadi perekat bangsa di wilayah penempatan mana pun (skor 5).",
    sourceNote: "TKP Sosial Budaya: Perekat Bangsa",
  },
  {
    orderNumber: 24,
    topicSlug: "tkp-sosial-budaya",
    content:
      "Di kantor Anda, jadwal rapat penting bertepatan dengan waktu ibadah hari besar keagamaan salah satu rekan tim. Sebagai koordinator rapat, keputusan Anda adalah...",
    options: [
      { label: "A", content: "Tetap memaksa rekan tersebut hadir demi alasan profesionalisme", scoreWeight: 2 },
      { label: "B", content: "Menjadwal ulang rapat di waktu yang tidak bentrok dengan ibadah, atau bila mendesak memberi izin ibadah penuh serta meminta masukan tertulis sebelumnya", scoreWeight: 5 },
      { label: "C", content: "Mengeluarkan rekan tersebut dari tim proyek karena dianggap merepotkan", scoreWeight: 1 },
      { label: "D", content: "Tetap rapat tanpa memberitahu hasil keputusan kepadanya", scoreWeight: 4 },
      { label: "E", content: "Membatalkan seluruh proyek tanpa berdiskusi dengan atasan", scoreWeight: 3 },
    ],
    explanation:
      "Menghormati kebebasan beribadah sekaligus menjaga kinerja organisasi melalui penjadwalan adaptif adalah wujud toleransi aktif Sosial Budaya (skor 5).",
    sourceNote: "TKP Sosial Budaya: Toleransi Lingkungan Kerja",
  },
  {
    orderNumber: 25,
    topicSlug: "tkp-tik",
    content:
      "Instansi Anda baru meluncurkan aplikasi e-Office baru untuk disposisi surat. Beberapa rekan senior kesulitan menggunakannya dan mengeluh ingin kembali ke surat kertas. Sikap Anda adalah...",
    options: [
      { label: "A", content: "Ikut mengeluh dan tetap memakai surat kertas agar kompak dengan tim", scoreWeight: 2 },
      { label: "B", content: "Mempelajari aplikasi dengan cepat, membuat panduan ringkas bergambar untuk tim, dan meluangkan waktu mendampingi rekan senior mempraktikkannya", scoreWeight: 5 },
      { label: "C", content: "Hanya menggunakannya untuk diri sendiri dan membiarkan rekan lain tertinggal", scoreWeight: 4 },
      { label: "D", content: "Mengejek rekan senior yang lambat belajar teknologi baru", scoreWeight: 1 },
      { label: "E", content: "Menunggu sampai ada sanksi resmi baru mau mencoba aplikasinya", scoreWeight: 3 },
    ],
    explanation:
      "Adaptasi TIK terbaik tidak hanya cepat menguasai sistem baru secara pribadi, tetapi juga proaktif membantu transformasi digital rekan kerja (skor 5).",
    sourceNote: "TKP TIK: Transformasi Digital ASN",
  },
  {
    orderNumber: 26,
    topicSlug: "tkp-tik",
    content:
      "Anda menerima email yang mengatasnamakan 'Tim IT Pusat' meminta Anda segera memasukkan kata sandi akun kepegawaian melalui tautan domain asing yang mencurigakan. Langkah paling tepat adalah...",
    options: [
      { label: "A", content: "Segera mengisi kata sandi karena takut akun kepegawaian terblokir", scoreWeight: 1 },
      { label: "B", content: "Meneruskan tautan tersebut ke grup kantor agar teman lain juga mengeceknya", scoreWeight: 3 },
      { label: "C", content: "Tidak mengklik tautan, memverifikasi langsung melalui kanal resmi tim IT instansi, dan melaporkan indikasi phishing tersebut agar pegawai lain waspada", scoreWeight: 5 },
      { label: "D", content: "Menghapus email tanpa memberi tahu siapa pun meski kemungkinan rekan lain juga menerimanya", scoreWeight: 4 },
      { label: "E", content: "Membalas email dengan mengirim foto kartu pegawai untuk konfirmasi", scoreWeight: 2 },
    ],
    explanation:
      "Kesadaran keamanan siber (anti-phishing) sekaligus melaporkan ancaman ke tim IT resmi melindungi keamanan data instansi secara menyeluruh (skor 5).",
    sourceNote: "TKP TIK: Keamanan Siber & Perlindungan Data",
  },
  {
    orderNumber: 27,
    topicSlug: "tkp-profesionalisme",
    content:
      "Anda baru menyadari adanya kesalahan hitung kecil pada laporan realisasi yang sudah Anda kirim ke atasan 30 menit lalu, padahal atasan belum membacanya. Tindakan profesional yang Anda ambil adalah...",
    options: [
      { label: "A", content: "Diam saja dan berharap atasan tidak menyadari kesalahan kecil tersebut", scoreWeight: 3 },
      { label: "B", content: "Segera mengoreksi data secara akurat, menghubungi atasan secara jujur untuk menarik versi sebelumnya, dan mengirimkan laporan revisi yang telah diperiksa ulang", scoreWeight: 5 },
      { label: "C", content: "Menyalahkan staf administrasi yang mengetik tabel lampiran", scoreWeight: 1 },
      { label: "D", content: "Menunggu sampai rapat evaluasi bulan depan baru memperbaikinya", scoreWeight: 4 },
      { label: "E", content: "Menghapus file laporan di server bersama tanpa memberitahu atasan", scoreWeight: 2 },
    ],
    explanation:
      "Profesionalisme dan akuntabilitas terlihat dari keberanian mengakui kesalahan lebih awal, bertindak cepat memperbaiki, dan menjaga akurasi dokumen negara (skor 5).",
    sourceNote: "TKP Profesionalisme: Akuntabilitas Kerja",
  },
  {
    orderNumber: 28,
    topicSlug: "tkp-profesionalisme",
    content:
      "Menjelang tenggat akhir bulan, atasan memberi tugas mendadak menyusun bahan paparan pimpinan, sementara pekerjaan rutin Anda masih tersisa dua berkas. Sikap terbaik Anda adalah...",
    options: [
      { label: "A", content: "Menolak tugas mendadak dengan alasan bukan jadwal pekerjaan harian Anda", scoreWeight: 2 },
      { label: "B", content: "Menerima tugas dengan tenang, memetakan skala prioritas tenggat, menyelaraskan estimasi waktu dengan atasan, lalu menyelesaikan keduanya secara terukur", scoreWeight: 5 },
      { label: "C", content: "Mengiyakan semua tugas lalu meninggalkannya setengah jadi saat jam pulang", scoreWeight: 3 },
      { label: "D", content: "Mengerjakan tugas mendadak asal-asalan yang penting cepat terkirim", scoreWeight: 4 },
      { label: "E", content: "Mengeluh di media sosial tentang beban kerja kantor yang tidak adil", scoreWeight: 1 },
    ],
    explanation:
      "Manajemen prioritas, komunikasi ekspektasi tenggat yang jelas dengan pimpinan, dan komitmen penyelesaian tuntas merupakan wujud Profesionalisme (skor 5).",
    sourceNote: "TKP Profesionalisme: Manajemen Prioritas",
  },
  {
    orderNumber: 29,
    topicSlug: "tkp-anti-radikalisme",
    content:
      "Dalam sebuah grup percakapan alumni, beredar kiriman pesan yang menghasut kebencian terhadap kelompok agama tertentu serta mengajak menolak konstitusi NKRI. Sikap Anda sebagai ASN adalah...",
    options: [
      { label: "A", content: "Ikut membagikan pesan tersebut ke grup lain sekadar untuk bertanya kebenarannya", scoreWeight: 2 },
      { label: "B", content: "Mendukung narasi tersebut secara diam-diam dengan menekan tombol suka", scoreWeight: 1 },
      { label: "C", content: "Menolak ikut menyebarkan, meluruskan secara santun dan menyejukkan bahwa konten provokatif bertentangan dengan nilai Pancasila/NKRI, serta melaporkan konten kebencian pada fitur platform", scoreWeight: 5 },
      { label: "D", content: "Membalas dengan kata-kata kasar dan ancaman pribadi kepada pengirimnya", scoreWeight: 3 },
      { label: "E", content: "Tidak peduli sama sekali meski pesan mulai memicu perpecahan di grup", scoreWeight: 4 },
    ],
    explanation:
      "ASN wajib bersikap tegas menolak narasi intoleran/anti-NKRI secara santun, menyejukkan, dan tidak reaktif emosional (skor 5).",
    sourceNote: "TKP Anti Radikalisme: Moderasi & Penolakan Provokasi",
  },
  {
    orderNumber: 30,
    topicSlug: "tkp-anti-radikalisme",
    content:
      "Seorang rekan sekantor mulai sering menyebarkan selebaran yang mengajak pegawai tidak mengikuti upacara bendera dan menganggap sistem pemerintahan negara tidak sah. Langkah paling tepat sesuai peran ASN adalah...",
    options: [
      { label: "A", content: "Membiarkannya karena dianggap urusan keyakinan pribadi semata", scoreWeight: 4 },
      { label: "B", content: "Ikut tidak menghadiri upacara bendera agar tidak berdebat dengannya", scoreWeight: 1 },
      { label: "C", content: "Mengajak berdialog secara persuasif dan sejuk tentang sumpah/janji setia ASN pada Pancasila & UUD 1945, serta melaporkan secara objektif kepada atasan/pembina kepegawaian agar dilakukan pembinaan resmi", scoreWeight: 5 },
      { label: "D", content: "Mengucilkannya bersama seluruh kantor dan memviralkan fotonya di media sosial", scoreWeight: 3 },
      { label: "E", content: "Menghancurkan barang pribadinya di meja kerja sebagai bentuk peringatan", scoreWeight: 2 },
    ],
    explanation:
      "Penanganan indikasi radikalisme di lingkungan instansi dilakukan melalui pendekatan dialogis yang bijak sekaligus pelaporan berjenjang ke pimpinan/pembina kepegawaian untuk pembinaan sesuai aturan ASN (skor 5).",
    sourceNote: "TKP Anti Radikalisme: Pencegahan di Lingkungan Kerja ASN",
  },
];

async function main() {
  const topics = await prisma.topic.findMany({
    select: { id: true, slug: true },
  });
  const topicMap = new Map(topics.map((t) => [t.slug, t.id]));

  for (const q of QUESTIONS) {
    if (!topicMap.has(q.topicSlug)) {
      throw new Error(`Topic slug tidak ditemukan di DB: ${q.topicSlug}`);
    }
  }

  const pkg = await prisma.examPackage.upsert({
    where: { slug: PACKAGE_META.slug },
    update: {
      title: PACKAGE_META.title,
      description: PACKAGE_META.description,
      type: "SKD",
      durationMinutes: PACKAGE_META.durationMinutes,
      passingGradeJson: PACKAGE_META.passingGradeJson,
      isPublished: true,
    },
    create: {
      slug: PACKAGE_META.slug,
      title: PACKAGE_META.title,
      description: PACKAGE_META.description,
      type: "SKD",
      durationMinutes: PACKAGE_META.durationMinutes,
      passingGradeJson: PACKAGE_META.passingGradeJson,
      isPublished: true,
    },
  });

  const existingCount = await prisma.question.count({ where: { packageId: pkg.id } });
  let created = 0;
  let updatedOptionWeights = 0;

  if (existingCount === 0) {
    for (const q of QUESTIONS) {
      await prisma.question.create({
        data: {
          packageId: pkg.id,
          topicId: topicMap.get(q.topicSlug),
          orderNumber: q.orderNumber,
          content: q.content,
          explanation: q.explanation,
          sourceNote: q.sourceNote,
          options: {
            create: q.options.map((o) => ({
              label: o.label,
              content: o.content,
              scoreWeight: o.scoreWeight,
            })),
          },
        },
      });
      created += 1;
    }
  } else {
    // Idempotently sync exact 1..5 TKP option weights on existing records while strictly preserving score-5 keys
    const dbQuestions = await prisma.question.findMany({
      where: { packageId: pkg.id },
      include: { options: { orderBy: { label: "asc" } } },
    });
    const byOrder = new Map(dbQuestions.map((dq) => [dq.orderNumber, dq]));
    for (const q of QUESTIONS) {
      const dq = byOrder.get(q.orderNumber);
      if (!dq) continue;
      const targetFive = q.options.find((o) => o.scoreWeight === 5)?.label;
      const existingFive = dq.options.find((o) => o.scoreWeight === 5)?.label;
      if (targetFive !== existingFive) {
        throw new Error(
          `Safety guard tripped on #${q.orderNumber}: existing score-5=${existingFive}, target=${targetFive}`
        );
      }
      for (const targetOpt of q.options) {
        const dbOpt = dq.options.find((o) => o.label === targetOpt.label);
        if (dbOpt && dbOpt.scoreWeight !== targetOpt.scoreWeight) {
          await prisma.option.update({
            where: { id: dbOpt.id },
            data: { scoreWeight: targetOpt.scoreWeight },
          });
          updatedOptionWeights += 1;
        }
      }
    }
  }

  const totalSkdPackages = await prisma.examPackage.count({ where: { type: "SKD", isPublished: true } });
  const totalQuestions = await prisma.question.count();

  console.log(
    JSON.stringify(
      {
        status: "OK",
        package: pkg.slug,
        createdQuestions: created,
        updatedOptionWeights,
        totalSkdPackages,
        totalQuestions,
      },
      null,
      2
    )
  );
}

main()
  .catch((err) => {
    console.error("Seed Mini SKD Seri 2 gagal:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
