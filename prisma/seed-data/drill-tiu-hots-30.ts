import { QuestionSeed } from "./skd-questions";

export const tiuHots30Questions: QuestionSeed[] = [
  // ================= 1. PENALARAN ANALITIS (8 SOAL) =================
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis (Meja Bundar)",
    content:
      "Lima peserta seleksi (Andi, Bela, Citra, Doni, dan Eka) duduk mengelilingi meja bundar dengan 5 kursi berjarak sama:\n- Andi duduk tepat di sebelah kanan Bela.\n- Citra tidak duduk bersebelahan dengan Bela.\n- Eka duduk tepat di antara Citra dan Doni.\nSiapakah yang duduk tepat di sebelah kiri Bela?",
    explanation:
      "Urutan melingkar (searah kanan dari Bela): Bela -> Andi -> (Citra/Doni). Karena Citra tidak bersebelahan dengan Bela dan Eka berada tepat di antara Citra dan Doni, maka dari kanan ke kiri melingkar: Bela - Andi - Citra - Eka - Doni - (kembali ke Bela). Cek syarat: kanan Bela = Andi (benar), Citra tidak di sebelah Bela (benar), Eka antara Citra dan Doni (benar). Jadi di sebelah kiri Bela adalah Doni.",
    options: [
      { label: "A", content: "Andi", scoreWeight: 0 },
      { label: "B", content: "Citra", scoreWeight: 0 },
      { label: "C", content: "Doni", scoreWeight: 5 },
      { label: "D", content: "Eka", scoreWeight: 0 },
      { label: "E", content: "Citra atau Eka", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis (Jadwal Presentasi)",
    content:
      "Enam tim (P, Q, R, S, T, U) presentasi berurutan dari urutan ke-1 sampai ke-6 dengan ketentuan:\n- Tim P tampil sebelum Tim R, tetapi setelah Tim S.\n- Tim Q tampil tepat setelah Tim R.\n- Tim T tampil pada urutan ke-1.\n- Tim U tampil pada urutan paling akhir.\nTim manakah yang tampil pada urutan ke-4?",
    explanation:
      "Urutan 1 = T, urutan 6 = U. Tersisa posisi 2, 3, 4, 5 untuk S, P, R, Q. Syarat: S sebelum P, P sebelum R, dan Q tepat setelah R -> urutan wajib S(2) - P(3) - R(4) - Q(5). Maka urutan ke-4 adalah Tim R.",
    options: [
      { label: "A", content: "Tim P", scoreWeight: 0 },
      { label: "B", content: "Tim Q", scoreWeight: 0 },
      { label: "C", content: "Tim R", scoreWeight: 5 },
      { label: "D", content: "Tim S", scoreWeight: 0 },
      { label: "E", content: "Tim U", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis (Peringkat Nilai)",
    content:
      "Dalam simulasi CAT SKD, lima peserta memperoleh skor berbeda:\n- Skor Hana lebih tinggi daripada Fajar, tetapi lebih rendah daripada Gita.\n- Skor Indra lebih rendah daripada Fajar.\n- Skor Joko lebih tinggi daripada Hana, tetapi tidak lebih tinggi daripada Gita.\nUrutan skor dari yang TERTINGGI ke terendah adalah...",
    explanation:
      "Gita > Hana > Fajar > Indra. Joko > Hana dan Joko < Gita (karena semua skor berbeda). Jadi urutan pasti: Gita, Joko, Hana, Fajar, Indra.",
    options: [
      { label: "A", content: "Gita, Hana, Joko, Fajar, Indra", scoreWeight: 0 },
      { label: "B", content: "Joko, Gita, Hana, Fajar, Indra", scoreWeight: 0 },
      { label: "C", content: "Gita, Joko, Hana, Fajar, Indra", scoreWeight: 5 },
      { label: "D", content: "Gita, Joko, Fajar, Hana, Indra", scoreWeight: 0 },
      { label: "E", content: "Hana, Gita, Joko, Fajar, Indra", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis (Pembagian Tugas)",
    content:
      "Tiga pegawai (Raka, Sinta, Tono) ditugaskan ke tiga kota berbeda (Medan, Makassar, Manado) dengan ketentuan:\n- Raka tidak bertugas di Medan maupun Manado.\n- Sinta tidak bertugas di Manado.\nKota penugasan masing-masing secara berurutan (Raka, Sinta, Tono) adalah...",
    explanation:
      "Raka bukan Medan dan bukan Manado -> Raka pasti di Makassar. Sinta bukan Manado (dan Makassar sudah diambil Raka) -> Sinta pasti di Medan. Tersisa Tono di Manado.",
    options: [
      { label: "A", content: "Makassar, Medan, Manado", scoreWeight: 5 },
      { label: "B", content: "Makassar, Manado, Medan", scoreWeight: 0 },
      { label: "C", content: "Medan, Makassar, Manado", scoreWeight: 0 },
      { label: "D", content: "Manado, Medan, Makassar", scoreWeight: 0 },
      { label: "E", content: "Medan, Manado, Makassar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis (Lantai Gedung)",
    content:
      "Sebuah gedung dinas memiliki 5 lantai (lantai 1 paling bawah hingga lantai 5 paling atas) yang ditempati unit Keuangan, Humas, TI, Hukum, dan Arsip (satu unit per lantai):\n- Unit Arsip berada di lantai paling bawah.\n- Unit TI berada tepat di atas unit Keuangan.\n- Unit Hukum berada dua lantai di atas unit Keuangan.\n- Unit Humas tidak berada di lantai teratas.\nUnit manakah yang berada di lantai 3?",
    explanation:
      "Lantai 1 = Arsip. Misalkan Keuangan = lantai k, maka TI = k+1 dan Hukum = k+2. Agar muat di lantai 2..5, k bisa 2 atau 3. Jika k=2 -> Keuangan(2), TI(3), Hukum(4), tersisa Humas di lantai 5 (melanggar syarat Humas tidak di lantai teratas). Maka wajib k=3 -> Humas(2), Keuangan(3), TI(4), Hukum(5). Jadi di lantai 3 adalah Unit Keuangan.",
    options: [
      { label: "A", content: "Unit Humas", scoreWeight: 0 },
      { label: "B", content: "Unit Keuangan", scoreWeight: 5 },
      { label: "C", content: "Unit TI", scoreWeight: 0 },
      { label: "D", content: "Unit Hukum", scoreWeight: 0 },
      { label: "E", content: "Unit Arsip", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis (Syarat Pemilihan Tim)",
    content:
      "Akan dipilih 3 orang dari 5 kandidat (A, B, C, D, E) untuk tim audit dengan syarat:\n- Jika A dipilih, maka B juga harus dipilih.\n- C dan D tidak boleh dipilih bersamaan.\n- E hanya boleh dipilih jika C dipilih.\nJika D PASTI dipilih, siapakah dua anggota lainnya yang WAJIB dipilih?",
    explanation:
      "Karena D dipilih, maka C tidak boleh dipilih. Karena C tidak dipilih, maka E juga tidak boleh dipilih (syarat E butuh C). Dari 5 kandidat (A, B, C, D, E), C dan E gugur, sehingga tersisa D bersama A dan B (memenuhi syarat A -> B). Jadi A dan B wajib dipilih.",
    options: [
      { label: "A", content: "A dan B", scoreWeight: 5 },
      { label: "B", content: "A dan C", scoreWeight: 0 },
      { label: "C", content: "B dan E", scoreWeight: 0 },
      { label: "D", content: "C dan E", scoreWeight: 0 },
      { label: "E", content: "A dan E", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis (Jadwal Piket Hari)",
    content:
      "Empat staf (K, L, M, N) piket dari Senin sampai Kamis (satu orang per hari):\n- K piket sehari sebelum M.\n- N tidak piket pada hari Senin atau Selasa.\n- L piket pada hari yang lebih awal daripada K.\nSiapakah yang piket pada hari Rabu?",
    explanation:
      "Syarat N hanya bisa Rabu atau Kamis. Urutan L < K < M dengan K tepat sebelum M. Jika N = Kamis, maka L=Senin, K=Selasa, M=Rabu (memenuhi semua syarat). Jika N = Rabu, maka K-M berurutan tidak bisa masuk di sisa Senin, Selasa, Kamis tanpa memisahkan K-M atau membuat L sesudah K. Jadi urutan tunggal: Senin=L, Selasa=K, Rabu=M, Kamis=N. Piket Rabu adalah M.",
    options: [
      { label: "A", content: "K", scoreWeight: 0 },
      { label: "B", content: "L", scoreWeight: 0 },
      { label: "C", content: "M", scoreWeight: 5 },
      { label: "D", content: "N", scoreWeight: 0 },
      { label: "E", content: "K atau L", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis (Jarak Antar Stasiun)",
    content:
      "Lima stasiun (A, B, C, D, E) terletak berurutan pada satu jalur rel lurus:\n- Jarak A ke B adalah 4 km.\n- C terletak tepat di tengah antara A dan E.\n- Jarak B ke C adalah 6 km.\n- D terletak 3 km setelah C menuju E.\nBerapakah jarak dari stasiun D ke stasiun E?",
    explanation:
      "Posisi dari A=0: B=4 km, C = 4 + 6 = 10 km. Karena C tepat di tengah A dan E, maka E = 2 x 10 = 20 km. D = 10 + 3 = 13 km. Jadi jarak D ke E = 20 - 13 = 7 km.",
    options: [
      { label: "A", content: "5 km", scoreWeight: 0 },
      { label: "B", content: "6 km", scoreWeight: 0 },
      { label: "C", content: "7 km", scoreWeight: 5 },
      { label: "D", content: "8 km", scoreWeight: 0 },
      { label: "E", content: "10 km", scoreWeight: 0 },
    ],
  },

  // ================= 2. SILOGISME & LOGIKA PROPOSISIONAL (7 SOAL) =================
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Berantai + Modus Tollens",
    content:
      "Premis 1: Jika peserta lolos ambang batas SKD dan masuk peringkat 3 kali formasi, maka ia berhak mengikuti SKB.\nPremis 2: Jika peserta berhak mengikuti SKB, maka ia wajib mencetak kartu ujian SKB.\nPremis 3: Dimas tidak wajib mencetak kartu ujian SKB.\nSimpulan yang paling tepat adalah...",
    explanation:
      "Rantai implikasi: (Lolos PG dan Top 3x) -> Berhak SKB -> Wajib cetak kartu SKB. Karena Dimas tidak wajib mencetak kartu SKB (negasi konsekuen), dengan Modus Tollens ia tidak berhak mengikuti SKB, sehingga ia tidak lolos ambang batas SKD ATAU tidak masuk peringkat 3 kali formasi (Hukum De Morgan).",
    options: [
      { label: "A", content: "Dimas lolos ambang batas SKD tetapi lupa mencetak kartu", scoreWeight: 0 },
      { label: "B", content: "Dimas tidak lolos ambang batas SKD atau tidak masuk peringkat 3 kali formasi", scoreWeight: 5 },
      { label: "C", content: "Dimas pasti gagal di ketiga subtes SKD", scoreWeight: 0 },
      { label: "D", content: "Dimas berhak mengikuti SKB tanpa kartu ujian", scoreWeight: 0 },
      { label: "E", content: "Dimas masuk peringkat 3 kali formasi namun mengundurkan diri", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Kuantor Eksistensial",
    content:
      "Premis 1: Semua arsiparis di kantor ini menguasai aplikasi SRIKANDI.\nPremis 2: Sebagian pegawai yang menguasai aplikasi SRIKANDI ditempatkan di unit tata usaha.\nSimpulan yang paling valid secara logika adalah...",
    explanation:
      "Himpunan arsiparis berada di dalam himpunan penguasai SRIKANDI, tetapi sebagian penguasai SRIKANDI di tata usaha bisa saja bukan arsiparis. Yang pasti valid dari Premis 1 dan 2 hanyalah: tidak ada kesimpulan pasti bahwa sebagian arsiparis di tata usaha, namun sebagian yang ditempatkan di unit tata usaha menguasai SRIKANDI (konversi langsung Premis 2).",
    options: [
      { label: "A", content: "Semua pegawai tata usaha adalah arsiparis", scoreWeight: 0 },
      { label: "B", content: "Sebagian arsiparis pasti ditempatkan di unit tata usaha", scoreWeight: 0 },
      { label: "C", content: "Sebagian pegawai di unit tata usaha menguasai aplikasi SRIKANDI", scoreWeight: 5 },
      { label: "D", content: "Tidak ada arsiparis yang ditempatkan di unit tata usaha", scoreWeight: 0 },
      { label: "E", content: "Semua yang menguasai aplikasi SRIKANDI adalah arsiparis", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Negasi Pernyataan Implikasi",
    content:
      "Ingkaran (negasi) yang tepat dari pernyataan 'Jika berkas pelamar lengkap, maka pelamar dinyatakan Memenuhi Syarat (MS)' adalah...",
    explanation:
      "Negasi dari implikasi (P -> Q) adalah (P dan bukan Q). Jadi ingkarannya adalah: 'Berkas pelamar lengkap dan pelamar tidak dinyatakan Memenuhi Syarat (MS)'.",
    options: [
      { label: "A", content: "Jika berkas pelamar tidak lengkap, maka pelamar tidak dinyatakan MS", scoreWeight: 0 },
      { label: "B", content: "Jika pelamar tidak dinyatakan MS, maka berkas pelamar tidak lengkap", scoreWeight: 0 },
      { label: "C", content: "Berkas pelamar lengkap dan pelamar tidak dinyatakan Memenuhi Syarat (MS)", scoreWeight: 5 },
      { label: "D", content: "Berkas pelamar tidak lengkap atau pelamar dinyatakan MS", scoreWeight: 0 },
      { label: "E", content: "Berkas pelamar tidak lengkap dan pelamar dinyatakan MS", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Ekuivalensi Kontraposisi",
    content:
      "Pernyataan yang ekuivalen (senilai) secara logika dengan 'Jika anggaran cair tepat waktu, maka proyek jembatan selesai tahun ini' adalah...",
    explanation:
      "Suatu implikasi (P -> Q) selalu ekuivalen dengan kontraposisinya (~Q -> ~P): 'Jika proyek jembatan tidak selesai tahun ini, maka anggaran tidak cair tepat waktu'.",
    options: [
      { label: "A", content: "Jika proyek jembatan selesai tahun ini, maka anggaran cair tepat waktu", scoreWeight: 0 },
      { label: "B", content: "Jika anggaran tidak cair tepat waktu, maka proyek jembatan tidak selesai tahun ini", scoreWeight: 0 },
      { label: "C", content: "Jika proyek jembatan tidak selesai tahun ini, maka anggaran tidak cair tepat waktu", scoreWeight: 5 },
      { label: "D", content: "Anggaran cair tepat waktu dan proyek jembatan selesai tahun ini", scoreWeight: 0 },
      { label: "E", content: "Anggaran tidak cair tepat waktu dan proyek jembatan selesai tahun ini", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Disjungtif",
    content:
      "Premis 1: Rapat evaluasi dilaksanakan secara luring di aula atau secara daring melalui Zoom.\nPremis 2: Jika aula sedang direnovasi, maka rapat tidak dapat dilaksanakan secara luring di aula.\nPremis 3: Hari ini aula sedang direnovasi.\nSimpulan yang sah adalah...",
    explanation:
      "Dari Premis 2 dan 3: rapat tidak dilaksanakan secara luring di aula. Dengan silogisme disjungtif pada Premis 1 (P atau Q, bukan P -> Q), maka rapat evaluasi dilaksanakan secara daring melalui Zoom.",
    options: [
      { label: "A", content: "Rapat evaluasi dibatalkan sampai renovasi selesai", scoreWeight: 0 },
      { label: "B", content: "Rapat evaluasi dilaksanakan secara daring melalui Zoom", scoreWeight: 5 },
      { label: "C", content: "Rapat evaluasi tetap dilaksanakan luring di ruang lain", scoreWeight: 0 },
      { label: "D", content: "Renovasi aula ditunda demi rapat evaluasi", scoreWeight: 0 },
      { label: "E", content: "Sebagian peserta hadir luring dan sebagian daring", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Kuantor Negatif",
    content:
      "Premis 1: Tidak ada ASN yang diperbolehkan menjadi pengurus partai politik.\nPremis 2: Beberapa alumni kampus X adalah pengurus partai politik.\nSimpulan yang paling tepat adalah...",
    explanation:
      "Karena himpunan ASN dan pengurus parpol saling lepas, maka beberapa alumni kampus X yang menjadi pengurus parpol pasti bukan ASN.",
    options: [
      { label: "A", content: "Semua alumni kampus X bukan ASN", scoreWeight: 0 },
      { label: "B", content: "Beberapa alumni kampus X bukan ASN", scoreWeight: 5 },
      { label: "C", content: "Semua pengurus partai politik adalah alumni kampus X", scoreWeight: 0 },
      { label: "D", content: "Beberapa ASN adalah alumni kampus X", scoreWeight: 0 },
      { label: "E", content: "Tidak ada alumni kampus X yang menjadi ASN", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Negasi Kuantor Universal",
    content:
      "Ingkaran dari pernyataan 'Semua peserta tryout membawa kartu identitas dan pensil kayu' adalah...",
    explanation:
      "Negasi dari 'Semua X adalah (P dan Q)' adalah 'Ada (beberapa) X yang bukan P atau bukan Q'. Jadi: 'Ada peserta tryout yang tidak membawa kartu identitas atau tidak membawa pensil kayu'.",
    options: [
      { label: "A", content: "Semua peserta tryout tidak membawa kartu identitas dan pensil kayu", scoreWeight: 0 },
      { label: "B", content: "Tidak ada peserta tryout yang membawa kartu identitas", scoreWeight: 0 },
      { label: "C", content: "Ada peserta tryout yang tidak membawa kartu identitas atau tidak membawa pensil kayu", scoreWeight: 5 },
      { label: "D", content: "Ada peserta tryout yang membawa kartu identitas dan tidak membawa pensil kayu", scoreWeight: 0 },
      { label: "E", content: "Semua peserta tryout membawa pensil kayu tetapi tidak membawa kartu identitas", scoreWeight: 0 },
    ],
  },

  // ================= 3. ANALOGI VERBAL & KALIMAT SETARA (5 SOAL) =================
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi Kalimat Setara",
    content:
      "Hubungan makna dalam kalimat 'Petani menggunakan cangkul untuk mengolah sawah' setara dengan kalimat...",
    explanation:
      "Polanya: [Profesi] menggunakan [alat kerja] untuk [pekerjaan pada objek utama]. Padanan paling tepat: 'Nelayan menggunakan jaring untuk menangkap ikan di laut'.",
    options: [
      { label: "A", content: "Dokter membaca buku untuk menambah wawasan medis", scoreWeight: 0 },
      { label: "B", content: "Nelayan menggunakan jaring untuk menangkap ikan di laut", scoreWeight: 5 },
      { label: "C", content: "Siswa membeli seragam di koperasi sekolah", scoreWeight: 0 },
      { label: "D", content: "Hakim memimpin sidang yang dihadiri jaksa dan pengacara", scoreWeight: 0 },
      { label: "E", content: "Sopir memarkir bus di terminal setelah perjalanan jauh", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi Ilmu & Objek Kajian",
    content:
      "KARTOGRAFI : PETA = DEMOGRAFI : ...",
    explanation:
      "Kartografi adalah ilmu dan seni pembuatan peta. Demografi adalah ilmu yang mempelajari dinamika kependudukan (penduduk).",
    options: [
      { label: "A", content: "Gempa bumi", scoreWeight: 0 },
      { label: "B", content: "Penduduk", scoreWeight: 5 },
      { label: "C", content: "Serangga", scoreWeight: 0 },
      { label: "D", content: "Batuan purba", scoreWeight: 0 },
      { label: "E", content: "Cuaca", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi Intensitas",
    content:
      "GERIMIS : BADAI = SEJUK : ...",
    explanation:
      "Hubungan gradasi intensitas (ringan -> sangat kuat/ekstrem): gerimis menjadi badai, sejuk menjadi beku.",
    options: [
      { label: "A", content: "Hangat", scoreWeight: 0 },
      { label: "B", content: "Lembap", scoreWeight: 0 },
      { label: "C", content: "Beku", scoreWeight: 5 },
      { label: "D", content: "Kering", scoreWeight: 0 },
      { label: "E", content: "Terik", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi Bahan & Produk",
    content:
      "LATEKS : BAN = KEDELAI : ...",
    explanation:
      "Lateks (getah karet) adalah bahan baku utama pembuat ban. Kedelai adalah bahan baku utama pembuat tempe.",
    options: [
      { label: "A", content: "Tepung terigu", scoreWeight: 0 },
      { label: "B", content: "Tempe", scoreWeight: 5 },
      { label: "C", content: "Gula pasir", scoreWeight: 0 },
      { label: "D", content: "Minyak sawit", scoreWeight: 0 },
      { label: "E", content: "Mentega", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi Alat Ukur",
    content:
      "SEISMOGRAF : GEMPA BUMI = BAROMETER : ...",
    explanation:
      "Seismograf adalah alat untuk mencatat getaran gempa bumi; barometer adalah alat untuk mengukur tekanan udara (higrometer mengukur kelembapan udara, anemometer kecepatan angin).",
    options: [
      { label: "A", content: "Kecepatan angin", scoreWeight: 0 },
      { label: "B", content: "Tekanan udara", scoreWeight: 5 },
      { label: "C", content: "Curah hujan", scoreWeight: 0 },
      { label: "D", content: "Kelembapan tanah", scoreWeight: 0 },
      { label: "E", content: "Intensitas cahaya", scoreWeight: 0 },
    ],
  },

  // ================= 4. DERET & BERHITUNG CEPAT (5 SOAL) =================
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Larik Ganda",
    content:
      "Tentukan dua bilangan berikutnya dari deret berikut:\n4, 15, 8, 12, 16, 9, ..., ...",
    explanation:
      "Larik ganjil (pola x2): 4, 8, 16 -> 32. Larik genap (pola -3): 15, 12, 9 -> 6. Jadi dua bilangan berikutnya adalah 32 dan 6.",
    options: [
      { label: "A", content: "24 dan 6", scoreWeight: 0 },
      { label: "B", content: "32 dan 6", scoreWeight: 5 },
      { label: "C", content: "32 dan 3", scoreWeight: 0 },
      { label: "D", content: "20 dan 6", scoreWeight: 0 },
      { label: "E", content: "30 dan 5", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Bertingkat",
    content:
      "Tentukan bilangan yang tepat menggantikan tanda tanya:\n2, 5, 10, 17, 26, 37, ?",
    explanation:
      "Selisih antar suku membentuk bilangan ganjil naik: +3, +5, +7, +9, +11, maka selanjutnya +13. 37 + 13 = 50. (Atau rumus n^2 + 1: 7^2 + 1 = 50).",
    options: [
      { label: "A", content: "48", scoreWeight: 0 },
      { label: "B", content: "49", scoreWeight: 0 },
      { label: "C", content: "50", scoreWeight: 5 },
      { label: "D", content: "51", scoreWeight: 0 },
      { label: "E", content: "52", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Huruf & Pola Lompat",
    content:
      "Huruf yang tepat untuk melengkapi deret berikut adalah:\nC, F, J, O, ?",
    explanation:
      "Konversi urutan abjad: C(3), F(6), J(10), O(15). Selisih naik +3, +4, +5, maka selanjutnya +6: 15 + 6 = 21 yaitu huruf U.",
    options: [
      { label: "A", content: "S", scoreWeight: 0 },
      { label: "B", content: "T", scoreWeight: 0 },
      { label: "C", content: "U", scoreWeight: 5 },
      { label: "D", content: "V", scoreWeight: 0 },
      { label: "E", content: "W", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Berhitung Cepat Aljabar",
    content:
      "Nilai dari (67^2 - 33^2) / (67 - 33) adalah...",
    explanation:
      "Gunakan identitas selisih kuadrat a^2 - b^2 = (a - b)(a + b). Maka (67^2 - 33^2) / (67 - 33) = 67 + 33 = 100.",
    options: [
      { label: "A", content: "34", scoreWeight: 0 },
      { label: "B", content: "68", scoreWeight: 0 },
      { label: "C", content: "100", scoreWeight: 5 },
      { label: "D", content: "134", scoreWeight: 0 },
      { label: "E", content: "3.400", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Pecahan & Persen Cepat",
    content:
      "Hasil dari 37,5% x 160 + 25% x 80 adalah...",
    explanation:
      "Ingat pecahan istimewa: 37,5% = 3/8 dan 25% = 1/4. Maka (3/8 x 160) + (1/4 x 80) = 60 + 20 = 80.",
    options: [
      { label: "A", content: "70", scoreWeight: 0 },
      { label: "B", content: "75", scoreWeight: 0 },
      { label: "C", content: "80", scoreWeight: 5 },
      { label: "D", content: "85", scoreWeight: 0 },
      { label: "E", content: "90", scoreWeight: 0 },
    ],
  },

  // ================= 5. SOAL CERITA KUANTITATIF HOTS (5 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Soal Cerita Perbandingan Berbalik Nilai",
    content:
      "Sebuah proyek digitalisasi arsip direncanakan selesai dalam 20 hari oleh 12 pekerja. Setelah dikerjakan 5 hari, pekerjaan terhenti selama 3 hari karena pemeliharaan server. Agar proyek tetap selesai tepat waktu, tambahan pekerja yang dibutuhkan adalah...",
    explanation:
      "Sisa beban kerja = (20 - 5) hari x 12 pekerja = 15 x 12 = 180 pekerja-hari. Sisa waktu tersedia = 20 - 5 - 3 = 12 hari. Total pekerja dibutuhkan = 180 / 12 = 15 pekerja. Tambahan pekerja = 15 - 12 = 3 orang.",
    options: [
      { label: "A", content: "2 orang", scoreWeight: 0 },
      { label: "B", content: "3 orang", scoreWeight: 5 },
      { label: "C", content: "4 orang", scoreWeight: 0 },
      { label: "D", content: "5 orang", scoreWeight: 0 },
      { label: "E", content: "6 orang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Soal Cerita Diskon Bertingkat",
    content:
      "Harga sebuah buku modul CPNS adalah Rp100.000. Toko memberikan diskon 20%, lalu bagi anggota baru diberikan tambahan diskon 10% dari harga setelah diskon pertama. Berapa harga akhir yang harus dibayar?",
    explanation:
      "Setelah diskon 20%: Rp100.000 x 80% = Rp80.000. Setelah tambahan diskon 10% dari Rp80.000: Rp80.000 - Rp8.000 = Rp72.000. (Bukan langsung 30%).",
    options: [
      { label: "A", content: "Rp70.000", scoreWeight: 0 },
      { label: "B", content: "Rp72.000", scoreWeight: 5 },
      { label: "C", content: "Rp74.000", scoreWeight: 0 },
      { label: "D", content: "Rp75.000", scoreWeight: 0 },
      { label: "E", content: "Rp78.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Soal Cerita Kecepatan Berpapasan",
    content:
      "Jarak Kota A dan Kota B adalah 180 km. Pukul 08.00 WIB, Mobil X berangkat dari A menuju B dengan kecepatan 50 km/jam. Pada waktu yang sama, Mobil Y berangkat dari B menuju A dengan kecepatan 40 km/jam melalui jalan yang sama. Pukul berapakah keduanya berpapasan?",
    explanation:
      "Waktu berpapasan = Jarak / (v1 + v2) = 180 / (50 + 40) = 180 / 90 = 2 jam. Jadi keduanya berpapasan pada pukul 08.00 + 2 jam = 10.00 WIB.",
    options: [
      { label: "A", content: "09.30 WIB", scoreWeight: 0 },
      { label: "B", content: "10.00 WIB", scoreWeight: 5 },
      { label: "C", content: "10.30 WIB", scoreWeight: 0 },
      { label: "D", content: "11.00 WIB", scoreWeight: 0 },
      { label: "E", content: "11.30 WIB", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Soal Cerita Rata-rata Gabungan",
    content:
      "Rata-rata skor SKD dari 9 peserta adalah 410. Setelah nilai 1 peserta susulan digabungkan, rata-rata skor keseluruhan meningkat menjadi 415. Berapakah skor peserta susulan tersebut?",
    explanation:
      "Jumlah awal = 9 x 410 = 3.690. Jumlah baru (10 orang) = 10 x 415 = 4.150. Skor peserta susulan = 4.150 - 3.690 = 460.",
    options: [
      { label: "A", content: "445", scoreWeight: 0 },
      { label: "B", content: "450", scoreWeight: 0 },
      { label: "C", content: "455", scoreWeight: 0 },
      { label: "D", content: "460", scoreWeight: 5 },
      { label: "E", content: "465", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Soal Cerita Peluang & Kombinatorika",
    content:
      "Di sebuah kotak terdapat 4 bola merah dan 6 bola biru. Jika diambil 1 bola secara acak, berapakah peluang terambilnya bola berwarna merah?",
    explanation:
      "Total bola = 4 + 6 = 10. Peluang bola merah = 4 / 10 = 2/5 = 0,4 (atau 40%).",
    options: [
      { label: "A", content: "1/5", scoreWeight: 0 },
      { label: "B", content: "2/5", scoreWeight: 5 },
      { label: "C", content: "1/2", scoreWeight: 0 },
      { label: "D", content: "3/5", scoreWeight: 0 },
      { label: "E", content: "2/3", scoreWeight: 0 },
    ],
  },
];
