import type { QuestionSeed } from "./skd-questions";

/**
 * 35 Soal TIU HOTS Ekstrem SKD CPNS 2026 (KepmenPANRB 674/2026):
 * - Verbal: 4 Silogisme Majemuk, 5 Penalaran Analitis, 4 Penalaran Induktif
 * - Numerik: 4 Berhitung Aljabar/Pecahan, 5 Deret & Matriks Pola, 5 Kecukupan Data, 4 Tabel Pernyataan/Optimal
 * - Figural: 1 Analogi SVG, 1 Serial Kuadran SVG, 2 Penalaran Matriks 3x3 SVG
 * 0 soal Analogi kata lama dan 0 soal Ketidaksamaan klasik.
 */
const KD_OPTS = (correct: "A" | "B" | "C" | "D" | "E") => [
  {
    label: "A" as const,
    content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
    scoreWeight: correct === "A" ? 5 : 0,
  },
  {
    label: "B" as const,
    content: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
    scoreWeight: correct === "B" ? 5 : 0,
  },
  {
    label: "C" as const,
    content: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan saja tidak cukup.",
    scoreWeight: correct === "C" ? 5 : 0,
  },
  {
    label: "D" as const,
    content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
    scoreWeight: correct === "D" ? 5 : 0,
  },
  {
    label: "E" as const,
    content: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
    scoreWeight: correct === "E" ? 5 : 0,
  },
];

export const skd2026HotsTiuQuestions: QuestionSeed[] = [
  // ================= 1. SILOGISME MAJEMUK & NEGASI KUANTOR (4 SOAL) =================
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme Majemuk • Level: HOTS Ekstrem",
    content:
      "Cermati tiga ketentuan berikut:\n(1) Suatu usulan revisi DIPA disetujui HANYA JIKA memenuhi batas pagu DAN melampirkan hasil telaah APIP.\n(2) Semua usulan dari unit layanan baru yang bernilai di atas Rp2 miliar tidak melampirkan hasil telaah APIP.\n(3) Usulan Proyek Sigma berasal dari unit layanan baru, bernilai Rp2,5 miliar, dan memenuhi batas pagu.\n\nSimpulan yang PASTI SAH adalah...",
    explanation:
      "Premis 1 ('hanya jika'): Disetujui -> (Pagu DAN APIP). Kontraposisinya dengan De Morgan: (~Pagu ATAU ~APIP) -> ~Disetujui. Premis 2 & 3: Proyek Sigma berasal dari unit layanan baru bernilai Rp2,5 miliar (>2M), sehingga tidak melampirkan telaah APIP (~APIP). Karena ~APIP terpenuhi, maka Proyek Sigma pasti tidak disetujui meskipun memenuhi batas pagu (Opsi D).",
    options: [
      { label: "A", content: "Usulan Proyek Sigma tetap disetujui karena telah memenuhi batas pagu.", scoreWeight: 0 },
      { label: "B", content: "Semua usulan yang melampirkan hasil telaah APIP pasti berasal dari unit layanan lama.", scoreWeight: 0 },
      { label: "C", content: "Usulan Proyek Sigma akan disetujui apabila nilainya diturunkan menjadi Rp2 miliar tanpa telaah APIP.", scoreWeight: 0 },
      { label: "D", content: "Usulan Proyek Sigma tidak disetujui meskipun telah memenuhi batas pagu.", scoreWeight: 5 },
      { label: "E", content: "Sebagian usulan dari unit layanan baru yang bernilai di atas Rp2 miliar tetap disetujui.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme Kuantor 3 Premis • Level: HOTS Ekstrem",
    content:
      "Perhatikan ketiga premis berikut:\nPremis 1: Semua auditor senior menguasai analisis forensik digital.\nPremis 2: Tidak ada pegawai yang menguasai analisis forensik digital yang bertugas di subbagian umum.\nPremis 3: Sebagian peserta diklat kepemimpinan tahun ini adalah auditor senior.\n\nSimpulan logis yang PASTI BENAR adalah...",
    explanation:
      "Dari Premis 1 (AS -> FD) dan Premis 2 (FD -> ~SU), diperoleh rantai universal: semua auditor senior tidak bertugas di subbagian umum (AS -> ~SU). Digabungkan dengan Premis 3 (sebagian peserta diklat adalah AS), maka sebagian peserta diklat kepemimpinan tahun ini menguasai analisis forensik digital dan tidak bertugas di subbagian umum (Opsi B).",
    options: [
      { label: "A", content: "Tidak ada peserta diklat kepemimpinan tahun ini yang bertugas di subbagian umum.", scoreWeight: 0 },
      { label: "B", content: "Sebagian peserta diklat kepemimpinan tahun ini menguasai analisis forensik digital dan tidak bertugas di subbagian umum.", scoreWeight: 5 },
      { label: "C", content: "Semua pegawai yang menguasai analisis forensik digital adalah auditor senior.", scoreWeight: 0 },
      { label: "D", content: "Sebagian pegawai subbagian umum adalah auditor senior yang belum mengikuti diklat.", scoreWeight: 0 },
      { label: "E", content: "Semua peserta diklat kepemimpinan tahun ini adalah auditor senior.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme Disjungtif & Tollens • Level: HOTS Ekstrem",
    content:
      "Pada sistem kendali pusat data berlaku dua aturan:\n(1) Jika beban trafik melampaui 80%, maka server cadangan aktif secara otomatis ATAU administrator membatasi fitur unduhan.\n(2) Jika server cadangan aktif secara otomatis, maka lampu indikator ruang kendali menyala biru.\n\nSiang ini tercatat beban trafik mencapai 92%, sedangkan lampu indikator ruang kendali TIDAK menyala biru. Simpulan yang sah adalah...",
    explanation:
      "P1: T -> (S ATAU B). P2: S -> Biru. Fakta: T (92% > 80%) dan ~Biru. Dari ~Biru dan P2 (Modus Tollens) -> ~S (server cadangan tidak aktif). Dari T dan P1 (Modus Ponens) -> (S ATAU B). Karena ~S, lewat Silogisme Disjungtif pasti B: administrator membatasi fitur unduhan (Opsi E).",
    options: [
      { label: "A", content: "Server cadangan aktif secara otomatis namun lampu indikator mengalami kerusakan.", scoreWeight: 0 },
      { label: "B", content: "Beban trafik sebenarnya belum melampaui 80% karena lampu tidak menyala biru.", scoreWeight: 0 },
      { label: "C", content: "Administrator tidak membatasi fitur unduhan dan server cadangan nonaktif.", scoreWeight: 0 },
      { label: "D", content: "Server cadangan aktif dan administrator juga membatasi fitur unduhan.", scoreWeight: 0 },
      { label: "E", content: "Server cadangan tidak aktif secara otomatis dan administrator membatasi fitur unduhan.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme & Jebakan Kuantor • Level: HOTS Ekstrem",
    content:
      "Diketahui tiga fakta berikut:\n(1) Hanya pelamar yang lulus ambang batas ketiga subtes SKD DAN masuk peringkat 3 kali kuota formasi yang berhak mengikuti SKB.\n(2) Sebagian pelamar yang lulus ambang batas ketiga subtes SKD mendaftar melalui jalur cumlaude.\n(3) Raka lulus ambang batas ketiga subtes SKD, namun menempati peringkat ke-4 pada formasi berkuota 1 orang.\n\nSimpulan yang PALING SAH berdasarkan fakta di atas adalah...",
    explanation:
      "Dari (1): SKB -> (Lulus PG DAN Masuk Top-3x kuota). Untuk kuota 1 orang, batas 3 kali kuota adalah peringkat 1 sampai 3. Karena Raka peringkat 4 (~Top-3), maka Raka pasti tidak berhak mengikuti SKB (~SKB). Selain itu, dari (2) hanya diketahui 'sebagian' yang jalur cumlaude, sehingga status jalur pendaftaran Raka tidak dapat dipastikan (Opsi A).",
    options: [
      { label: "A", content: "Raka tidak berhak mengikuti SKB, dan tidak dapat disimpulkan apakah ia mendaftar melalui jalur cumlaude atau bukan.", scoreWeight: 5 },
      { label: "B", content: "Raka tetap berhak mengikuti SKB apabila ia mendaftar melalui jalur cumlaude.", scoreWeight: 0 },
      { label: "C", content: "Raka pasti bukan pendaftar jalur cumlaude karena tidak masuk peringkat tiga besar.", scoreWeight: 0 },
      { label: "D", content: "Semua pendaftar jalur cumlaude yang lulus ambang batas pasti berhak mengikuti SKB.", scoreWeight: 0 },
      { label: "E", content: "Raka tidak lulus ambang batas salah satu subtes SKD.", scoreWeight: 0 },
    ],
  },

  // ================= 2. PENALARAN ANALITIS MULTI-KENDALA (5 SOAL) =================
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Analitis Argumen • Level: HOTS Ekstrem",
    content:
      "Unit Pelayanan Terpadu Kota X menguji coba pemangkasan jam kerja loket dari 8 jam menjadi 7 jam per hari selama dua bulan. Pada akhir uji coba, rata-rata indeks kepuasan warga naik 12% dan jumlah berkas selesai per hari meningkat 15%. Kepala dinas menyimpulkan bahwa pengurangan durasi kerja terbukti secara langsung memicu lonjakan produktivitas petugas.\n\nInformasi tambahan manakah yang PALING TELAK MEMPERLEMAH simpulan kepala dinas tersebut?",
    explanation:
      "Untuk memperlemah klaim kausal ('X menyebabkan Y'), cari variabel pengganggu alternatif (confounding variable) yang terjadi bersamaan pada periode yang sama dan jauh lebih mungkin menjelaskan kenaikan produktivitas. Aktivasi sistem verifikasi otomatis dan penambahan tiga loket baru pada periode dua bulan yang sama langsung meruntuhkan klaim bahwa pemangkasan jam kerjalah penyebab utamanya (Opsi C).",
    options: [
      { label: "A", content: "Sebagian warga di kecamatan pinggiran belum mengetahui perubahan jam tutup loket layanan.", scoreWeight: 0 },
      { label: "B", content: "Beberapa dinas di provinsi lain masih mempertahankan jam kerja 8 jam per hari.", scoreWeight: 0 },
      { label: "C", content: "Pada awal periode uji coba dua bulan yang sama, Unit Pelayanan Terpadu Kota X baru mengaktifkan sistem verifikasi berkas otomatis dan menambah tiga loket petugas baru.", scoreWeight: 5 },
      { label: "D", content: "Biaya listrik gedung pelayanan turun 6% selama dua bulan masa uji coba berlangsung.", scoreWeight: 0 },
      { label: "E", content: "Petugas loket menyatakan merasa lebih bugar saat pulang kerja satu jam lebih awal.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Analitis Argumen • Level: HOTS Ekstrem",
    content:
      "Data evaluasi internal sebuah lembaga menunjukkan bahwa 88% pegawai yang meraih predikat kinerja 'Sangat Baik' selalu menghadiri apel pagi pukul 07.15 secara rutin. Berdasarkan data itu, seorang pengamat menyimpulkan bahwa mewajibkan seluruh pegawai mengikuti apel pagi pukul 07.15 dengan sanksi potong tunjangan pasti akan meningkatkan jumlah pegawai berpredikat 'Sangat Baik' secara drastis.\n\nKelemahan penalaran paling mendasar dari argumen pengamat tersebut adalah...",
    explanation:
      "Argumen ini terjebak kekeliruan menganggap korelasi / bias seleksi diri (selection bias) sebagai kausalitas satu arah: pegawai yang disiplin dan beretos kerja tinggi memang cenderung rajin hadir apel sekaligus berkinerja sangat baik, bukan berarti memaksa kehadiran fisik apel otomatis menaikkan mutu kinerja substantif (Opsi D).",
    options: [
      { label: "A", content: "Mengabaikan fakta bahwa 12% pegawai berpredikat 'Sangat Baik' bekerja di luar kantor pusat.", scoreWeight: 0 },
      { label: "B", content: "Tidak mencantumkan jumlah total pegawai lembaga dalam satuan ribuan orang.", scoreWeight: 0 },
      { label: "C", content: "Menyamakan sanksi pemotongan tunjangan dengan pemberian penghargaan kinerja.", scoreWeight: 0 },
      { label: "D", content: "Mengasumsikan korelasi sebagai hubungan sebab-akibat langsung, padahal kedisiplinan kerja yang sudah ada dapat menjadi faktor bersama yang mendorong keduanya.", scoreWeight: 5 },
      { label: "E", content: "Menggunakan persentase 88% yang belum mencapai 100% sebagai dasar pengambilan keputusan.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Analitis Meja Bundar • Level: HOTS Ekstrem",
    content:
      "Enam pejabat eselon (A, B, C, D, E, dan F) duduk melingkar pada 6 kursi berjarak sama di sebuah meja bundar (kursi bernomor 1 hingga 6 searah jarum jam, dengan pasangan berhadapan 1-4, 2-5, dan 3-6) dengan ketentuan:\n(1) A duduk tepat di hadapan D.\n(2) B duduk tepat satu kursi searah jarum jam dari A.\n(3) C tidak bersebelahan dengan A maupun B.\n(4) E duduk bersebelahan dengan C.\n\nBerdasarkan seluruh ketentuan tersebut, siapakah yang duduk tepat di hadapan E sekaligus berada tepat di antara B dan D?",
    explanation:
      "Tempatkan A = 1 -> maka D = 4 (hadapan A). Dari (2), B satu kursi searah jarum jam dari A -> B = 2. Kursi tersisa: 3, 5, 6. Dari (3), C tidak boleh di sebelah B (kursi 3) maupun sebelah A (kursi 6), sehingga C pasti di kursi 5! Dari (4), E bersebelahan dengan C(5); tetangga 5 adalah 4(D) dan 6, sehingga E pasti di kursi 6! Kursi terakhir 3 diisi F. Susunan searah jarum jam: 1=A, 2=B, 3=F, 4=D, 5=C, 6=E. Yang berhadapan dengan E(6) dan diapit B(2)-D(4) adalah F (Opsi C).",
    options: [
      { label: "A", content: "A", scoreWeight: 0 },
      { label: "B", content: "C", scoreWeight: 0 },
      { label: "C", content: "F", scoreWeight: 5 },
      { label: "D", content: "B", scoreWeight: 0 },
      { label: "E", content: "D", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Analitis Penjadwalan • Level: HOTS Ekstrem",
    content:
      "Enam agenda audit (P, Q, R, S, T, dan U) dijadwalkan tepat satu agenda per hari dari Senin hingga Sabtu dengan lima syarat berikut:\n(1) Agenda S dilaksanakan pada hari Kamis.\n(2) Agenda R dilaksanakan tepat dua hari sebelum T, dan T tidak dilaksanakan pada hari Sabtu.\n(3) Agenda R tidak dilaksanakan pada hari Senin.\n(4) Agenda Q dilaksanakan tepat satu hari setelah U.\n(5) Agenda P dilaksanakan pada hari Senin atau Sabtu.\n\nPernyataan manakah yang PASTI BENAR mengenai jadwal tersebut?",
    explanation:
      "Hari 1..6 = Senin..Sabtu. Syarat (1): S = 4 (Kamis). Tersisa {1, 2, 3, 5, 6}. Cari pasangan (R, T) dengan T = R + 2, R != 1, T != 6: jika R=2 maka T=4 (bentrok S!); maka satu-satunya pasangan valid adalah R = 3 (Rabu) dan T = 5 (Jumat)! Tersisa {1, 2, 6}. Pasangan berurutan (U, Q) dengan Q = U + 1 hanya mungkin di U = 1 (Senin) dan Q = 2 (Selasa)! Tersisa P = 6 (Sabtu). Urutan tunggal: Senin=U, Selasa=Q, Rabu=R, Kamis=S, Jumat=T, Sabtu=P. Maka Q dilaksanakan tepat satu hari sebelum R (Opsi B).",
    options: [
      { label: "A", content: "Agenda P dilaksanakan pada hari Senin.", scoreWeight: 0 },
      { label: "B", content: "Agenda Q dilaksanakan tepat satu hari sebelum agenda R.", scoreWeight: 5 },
      { label: "C", content: "Agenda T dilaksanakan tepat satu hari sebelum agenda S.", scoreWeight: 0 },
      { label: "D", content: "Agenda U dilaksanakan pada hari Selasa.", scoreWeight: 0 },
      { label: "E", content: "Agenda R dilaksanakan tepat setelah agenda S.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Analitis Pembagian Tim • Level: HOTS Ekstrem",
    content:
      "Enam auditor terdiri atas tiga Senior (A, B, C) dan tiga Junior (X, Y, Z) akan dibagi menjadi Tim Utara (3 orang) dan Tim Selatan (3 orang) dengan aturan:\n(1) Setiap tim wajib memiliki minimal 1 Senior dan minimal 1 Junior.\n(2) A dan B tidak boleh berada dalam tim yang sama.\n(3) Jika C ditempatkan di Tim Utara, maka X wajib di Tim Selatan.\n(4) Y dan Z tidak boleh berada dalam tim yang sama.\n(5) A dan Y tidak boleh berada dalam tim yang sama.\n\nApabila A dan C sama-sama ditempatkan di Tim Utara, susunan lengkap anggota Tim Selatan adalah...",
    explanation:
      "Diketahui A dan C di Tim Utara. Dari (2): B wajib di Tim Selatan. Dari (3): karena C di Utara, X wajib di Tim Selatan. Dari (5): karena A di Utara, Y wajib di Tim Selatan. Tim Selatan kini sudah penuh 3 orang: {B, X, Y} (1 Senior, 2 Junior -> sah). Auditor terakhir Z otomatis masuk Tim Utara menjadi {A, C, Z} (2 Senior, 1 Junior -> sah, dan Y vs Z berbeda tim -> syarat 4 terpenuhi). Jadi Tim Selatan adalah B, X, dan Y (Opsi E).",
    options: [
      { label: "A", content: "B, X, dan Z", scoreWeight: 0 },
      { label: "B", content: "B, Y, dan Z", scoreWeight: 0 },
      { label: "C", content: "A, B, dan X", scoreWeight: 0 },
      { label: "D", content: "C, X, dan Y", scoreWeight: 0 },
      { label: "E", content: "B, X, dan Y", scoreWeight: 5 },
    ],
  },

  // ================= 3. PENALARAN INDUKTIF (4 SOAL) =================
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Kementerian mengevaluasi keberhasilan reformasi layanan perizinan di empat kabupaten percontohan:\n- Kabupaten K: gedung baru megah, anggaran besar, SOP belum terintegrasi, pelatihan petugas minim -> waktu layanan tetap lambat.\n- Kabupaten L: gedung lama, anggaran sedang, SOP terintegrasi digital, pelatihan petugas intensif -> waktu layanan turun 60%.\n- Kabupaten M: gedung baru, anggaran sedang, SOP terintegrasi digital, pelatihan petugas intensif -> waktu layanan turun 65%.\n- Kabupaten N: gedung lama, anggaran besar, SOP belum terintegrasi, pelatihan petugas intensif -> waktu layanan turun hanya 5%.\n\nSimpulan induktif PALING KUAT berdasarkan pola empat kabupaten tersebut adalah...",
    explanation:
      "Dengan metode komparasi eliminatif (Mill's Method of Agreement & Difference): Kabupaten L dan M sama-sama sukses memangkas waktu >= 60% tanpa bergantung pada gedung baru maupun anggaran besar. Sementara N punya pelatihan intensif tapi SOP belum terintegrasi (gagal signifikan). Faktor yang secara konsisten hadir pada semua kasus berhasil adalah kombinasi SOP terintegrasi digital bersama pelatihan petugas intensif (Opsi A).",
    options: [
      { label: "A", content: "Integrasi SOP digital yang dibarengi pelatihan petugas intensif merupakan pendorong paling menentukan percepatan layanan dibanding kemegahan gedung atau besaran anggaran.", scoreWeight: 5 },
      { label: "B", content: "Pelatihan petugas secara intensif seorang diri sudah cukup memangkas waktu layanan di atas 60% tanpa perlu integrasi SOP.", scoreWeight: 0 },
      { label: "C", content: "Pembangunan gedung pelayanan baru justru menghambat percepatan waktu penerbitan izin.", scoreWeight: 0 },
      { label: "D", content: "Anggaran besar selalu berkorelasi negatif dengan kualitas pelayanan perizinan daerah.", scoreWeight: 0 },
      { label: "E", content: "Kabupaten L lebih efisien daripada Kabupaten M karena hanya menggunakan gedung lama.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Sebuah studi longitudinal 3 tahun terhadap 18 instansi pemerintah menemukan pola berikut: pada tahun pertama setelah portal pengaduan anonim dibuka, jumlah laporan dugaan pelanggaran disiplin meningkat rata-rata 210%; pada tahun kedua jumlah laporan stabil tinggi namun proporsi laporan yang terbukti dan ditindaklanjuti naik dari 35% menjadi 72%; dan pada tahun ketiga total kasus pelanggaran berulang turun 48% dibanding tahun pertama.\n\nGeneralisasi induktif yang PALING AKURAT dan tidak melampaui bukti data tersebut adalah...",
    explanation:
      "Lonjakan laporan di tahun pertama lazim terjadi karena kanal baru membuka kasus laten yang sebelumnya tidak terlaporkan (bukan berarti pelanggaran tiba-tiba meroket). Ketika tindak lanjut konsisten (tahun kedua 72%), efek jera muncul di tahun ketiga (kasus berulang turun 48%). Opsi C merangkum pola induktif ini secara akurat tanpa klaim berlebihan.",
    options: [
      { label: "A", content: "Pembukaan portal pengaduan anonim terbukti memicu peningkatan drastis perilaku indisipliner pegawai pada tahun pertama.", scoreWeight: 0 },
      { label: "B", content: "Seluruh bentuk pelanggaran disiplin di instansi pemerintah akan lenyap 100% pada tahun keempat.", scoreWeight: 0 },
      { label: "C", content: "Lonjakan awal laporan pengaduan diikuti konsistensi tindak lanjut cenderung menumbuhkan kepercayaan pelapor sekaligus menekan pelanggaran berulang dalam jangka menengah.", scoreWeight: 5 },
      { label: "D", content: "Portal pengaduan anonim baru efektif apabila seluruh laporan yang masuk langsung terbukti benar tanpa verifikasi.", scoreWeight: 0 },
      { label: "E", content: "Penurunan laporan pada tahun ketiga menandakan pegawai mulai enggan menggunakan portal pengaduan anonim.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Tiga kota menengah (Kota P, Q, dan R) menerapkan sistem retribusi parkir nontunai berbasis QRIS dan pencatatan pelat nomor. Di Kota P dan Q yang melibatkan juru parkir eksisting sebagai mitra bergaji tetap plus insentif transaksi, pendapatan asli daerah naik rata-rata 85% tanpa penolakan lapangan. Di Kota R yang langsung mengganti seluruh juru parkir eksisting tanpa skema transisi, pendapatan hanya naik 12% akibat maraknya lokasi parkir liar baru.\n\nJika Kota S berkarakteristik sosial serupa ingin menerapkan parkir nontunai, prediksi induktif paling beralasan adalah...",
    explanation:
      "Pola empiris dari 3 kota menunjukkan bahwa keberhasilan digitalisasi retribusi lapangan sangat bergantung pada skema transisi dan inklusi juru parkir eksisting (insentif terukur), bukan sekadar pemasangan teknologi QRIS (Opsi D).",
    options: [
      { label: "A", content: "Sistem QRIS tidak cocok diterapkan di kota menengah mana pun karena selalu memicu parkir liar.", scoreWeight: 0 },
      { label: "B", content: "Pendapatan Kota S dijamin naik tepat 85% hanya dengan memasang papan kode QRIS di setiap ruas jalan.", scoreWeight: 0 },
      { label: "C", content: "Kota S sebaiknya meniru kebijakan Kota R agar tidak perlu menganggarkan skema insentif juru parkir.", scoreWeight: 0 },
      { label: "D", content: "Integrasi juru parkir eksisting melalui skema kompensasi transparan berpeluang jauh lebih tinggi meningkatkan penerimaan dan mencegah parkir liar di Kota S.", scoreWeight: 5 },
      { label: "E", content: "Penerapan parkir nontunai hanya berhasil apabila seluruh juru parkir diangkat menjadi pegawai negeri sipil.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Data empat kecamatan menunjukkan dinamika penurunan prevalensi stunting selama 2 tahun:\n- Kec. 1: distribusi PMT lokal (+), sanitasi air bersih (+), pendampingan gizi ibu hamil (+) -> turun 11%.\n- Kec. 2: distribusi PMT lokal (+), sanitasi air bersih (-), pendampingan gizi ibu hamil (+) -> turun 3%.\n- Kec. 3: distribusi PMT lokal (-), sanitasi air bersih (+), pendampingan gizi ibu hamil (+) -> turun 10%.\n- Kec. 4: distribusi PMT lokal (+), sanitasi air bersih (+), pendampingan gizi ibu hamil (-) -> turun 4%.\n\nBerdasarkan pola data empat kecamatan tersebut, pasangan intervensi yang PALING KRUSIAL agar penurunan stunting mencapai dua digit (>= 10%) adalah...",
    explanation:
      "Cek dua kecamatan yang turun >= 10%: Kec. 1 (PMT+, Sanitasi+, Pendampingan+) dan Kec. 3 (PMT-, Sanitasi+, Pendampingan+). Saat Sanitasi absen (Kec. 2) turun hanya 3%; saat Pendampingan absen (Kec. 4) turun hanya 4%; saat PMT absen tapi Sanitasi+Pendampingan hadir (Kec. 3) tetap turun 10%! Jadi pasangan paling krusial adalah sanitasi air bersih dan pendampingan gizi ibu hamil (Opsi B).",
    options: [
      { label: "A", content: "Distribusi PMT lokal dan sanitasi air bersih saja.", scoreWeight: 0 },
      { label: "B", content: "Sanitasi air bersih dan pendampingan gizi ibu hamil secara bersamaan.", scoreWeight: 5 },
      { label: "C", content: "Distribusi PMT lokal dan pendampingan gizi ibu hamil tanpa sanitasi.", scoreWeight: 0 },
      { label: "D", content: "Distribusi PMT lokal seorang diri sudah cukup menurunkan stunting di atas 10%.", scoreWeight: 0 },
      { label: "E", content: "Tidak satu pun variabel di atas yang memengaruhi penurunan stunting.", scoreWeight: 0 },
    ],
  },

  // ================= 4. BERHITUNG CEPAT HOTS (4 SOAL) =================
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Numerik Berhitung Aljabar • Level: HOTS Ekstrem",
    content:
      "Nilai eksak dari operasi hitung berikut adalah...\n\n((87² - 13²) / (37² - 13²)) × 24 = ...",
    explanation:
      "Gunakan identitas selisih kuadrat a² - b² = (a - b)(a + b): Pembilang = (87 - 13)(87 + 13) = 74 × 100 = 7.400. Penyebut = (37 - 13)(37 + 13) = 24 × 50. Maka [(74 × 100) / (24 × 50)] × 24 = (74 × 2) = 148 (angka 24 saling mencoret, 100/50 = 2) (Opsi C).",
    options: [
      { label: "A", content: "124", scoreWeight: 0 },
      { label: "B", content: "136", scoreWeight: 0 },
      { label: "C", content: "148", scoreWeight: 5 },
      { label: "D", content: "152", scoreWeight: 0 },
      { label: "E", content: "164", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Numerik Pecahan Istimewa • Level: HOTS Ekstrem",
    content:
      "Hasil dari 62,5% × 384 - 16 2/3% × 270 + 83 1/3% × 108 adalah...",
    explanation:
      "Ubah ketiga persen ke pecahan istimewa: 62,5% = 5/8 -> (384 / 8) × 5 = 48 × 5 = 240. 16 2/3% = 1/6 -> 270 / 6 = 45. 83 1/3% = 5/6 -> (108 / 6) × 5 = 18 × 5 = 90. Total = 240 - 45 + 90 = 285 (Opsi D).",
    options: [
      { label: "A", content: "255", scoreWeight: 0 },
      { label: "B", content: "270", scoreWeight: 0 },
      { label: "C", content: "275", scoreWeight: 0 },
      { label: "D", content: "285", scoreWeight: 5 },
      { label: "E", content: "295", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Numerik Identitas Kubik • Level: HOTS Ekstrem",
    content:
      "Hasil paling sederhana dari perhitungan berikut adalah...\n\n((43³ + 17³) / (43² - 43 × 17 + 17²)) + ((64² - 36²) / 56) = ...",
    explanation:
      "Gunakan dua identitas aljabar: (1) (a³ + b³) / (a² - ab + b²) = a + b, sehingga suku pertama = 43 + 17 = 60. (2) (64² - 36²) / 56 = [(64 - 36)(64 + 36)] / 56 = (28 × 100) / 56 = 100 / 2 = 50. Jumlah keduanya = 60 + 50 = 110 (Opsi A).",
    options: [
      { label: "A", content: "110", scoreWeight: 5 },
      { label: "B", content: "100", scoreWeight: 0 },
      { label: "C", content: "116", scoreWeight: 0 },
      { label: "D", content: "120", scoreWeight: 0 },
      { label: "E", content: "130", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Numerik Persentase Bertingkat • Level: HOTS Ekstrem",
    content:
      "Harga paket perangkat pengadaan dinaikkan 25% dari harga dasar awal, lalu diberikan diskon negosiasi sebesar 20% sehingga menjadi harga kontrak sementara. Setelah itu, efisiensi lanjutan memangkas harga kontrak sementara tersebut sebesar 12,5% hingga harga final menjadi Rp42.000.000. Berapakah harga dasar awal sebelum dinaikkan?",
    explanation:
      "Hati-hati jebakan: naik 25% lalu turun 20% BUKAN naik 5%, melainkan 1,25 × 0,80 = 1,00 (kembali tepat ke harga dasar H). Lalu dipotong 12,5% (= 1/8), sehingga harga final = (7/8) × H = Rp42.000.000. Maka H = Rp42.000.000 × 8 / 7 = Rp48.000.000 (Opsi E).",
    options: [
      { label: "A", content: "Rp44.000.000", scoreWeight: 0 },
      { label: "B", content: "Rp45.600.000", scoreWeight: 0 },
      { label: "C", content: "Rp46.000.000", scoreWeight: 0 },
      { label: "D", content: "Rp47.250.000", scoreWeight: 0 },
      { label: "E", content: "Rp48.000.000", scoreWeight: 5 },
    ],
  },

  // ================= 5. DERET ANGKA & MATRIKS POLA BILANGAN (5 SOAL) =================
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Deret 2 Larik Tingkat Dua • Level: HOTS Ekstrem",
    content:
      "Tentukan dua bilangan berikutnya yang tepat melanjutkan deret berikut:\n\n4, 100, 7, 96, 13, 88, 22, 76, ..., ...",
    explanation:
      "Pisahkan menjadi dua larik selang-seling bertingkat dua: Larik ganjil = 4, 7, 13, 22, ... dengan selisih +3, +6, +9, maka berikutnya +12 -> 22 + 12 = 34. Larik genap = 100, 96, 88, 76, ... dengan selisih -4, -8, -12, maka berikutnya -16 -> 76 - 16 = 60. Pasangan berikutnya adalah 34 dan 60 (Opsi B).",
    options: [
      { label: "A", content: "31 dan 60", scoreWeight: 0 },
      { label: "B", content: "34 dan 60", scoreWeight: 5 },
      { label: "C", content: "34 dan 64", scoreWeight: 0 },
      { label: "D", content: "35 dan 58", scoreWeight: 0 },
      { label: "E", content: "37 dan 60", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Deret Operasi Alternatif • Level: HOTS Ekstrem",
    content:
      "Bilangan yang tepat menggantikan tanda tanya (?) pada deret berikut adalah...\n\n3, 5, 12, 21, 46, 87, ?",
    explanation:
      "Pola operasi berulang adalah dikali 2 lalu ditambah/dikurang bilangan berurutan secara bergantian tanda: 3×2 - 1 = 5; 5×2 + 2 = 12; 12×2 - 3 = 21; 21×2 + 4 = 46; 46×2 - 5 = 87. Langkah berikutnya: 87×2 + 6 = 174 + 6 = 180 (Opsi D).",
    options: [
      { label: "A", content: "168", scoreWeight: 0 },
      { label: "B", content: "174", scoreWeight: 0 },
      { label: "C", content: "178", scoreWeight: 0 },
      { label: "D", content: "180", scoreWeight: 5 },
      { label: "E", content: "182", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Pola Bilangan 3x3 • Level: HOTS Ekstrem",
    content:
      "[TABEL-HOTS-01] Perhatikan matriks pola bilangan 3x3 berikut. Tentukan bilangan yang tepat menggantikan tanda tanya (?)...",
    explanation:
      "Pola per baris adalah Kolom 3 = (Kolom 1)² - 2 × (Kolom 2). Cek Baris 1: 5² - 2(4) = 25 - 8 = 17. Cek Baris 2: 7² - 2(9) = 49 - 18 = 31. Maka Baris 3: 9² - 2(13) = 81 - 26 = 55 (Opsi C).",
    options: [
      { label: "A", content: "49", scoreWeight: 0 },
      { label: "B", content: "52", scoreWeight: 0 },
      { label: "C", content: "55", scoreWeight: 5 },
      { label: "D", content: "58", scoreWeight: 0 },
      { label: "E", content: "61", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Pola Kolom 3x3 • Level: HOTS Ekstrem",
    content:
      "[TABEL-HOTS-02] Perhatikan tabel pola bilangan antar-baris pada tiap kolom berikut. Nilai yang tepat menggantikan tanda tanya (?) adalah...",
    explanation:
      "Pola per kolom adalah Baris 3 = (Baris 1 + Baris 2) × Baris 1 - Baris 2. Cek Kolom 1: (3 + 5)×3 - 5 = 24 - 5 = 19. Cek Kolom 2: (4 + 6)×4 - 6 = 40 - 6 = 34. Maka Kolom 3: (5 + 7)×5 - 7 = 60 - 7 = 53 (Opsi E).",
    options: [
      { label: "A", content: "47", scoreWeight: 0 },
      { label: "B", content: "49", scoreWeight: 0 },
      { label: "C", content: "51", scoreWeight: 0 },
      { label: "D", content: "52", scoreWeight: 0 },
      { label: "E", content: "53", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Pola 3x4 • Level: HOTS Ekstrem",
    content:
      "[TABEL-HOTS-03] Perhatikan matriks pola 3x4 dengan tanda tanya berada di Kolom 2 (C2) berikut. Nilai yang tepat mengisi tanda tanya (?) adalah...",
    explanation:
      "Pola per baris adalah C4 = (C1 × C2) + C3². Cek Baris 1: (3 × 6) + 4² = 18 + 16 = 34. Cek Baris 2: (5 × 4) + 5² = 20 + 25 = 45. Maka Baris 3: (7 × ?) + 6² = 92 -> 7 × ? + 36 = 92 -> 7 × ? = 56 -> ? = 8 (Opsi A).",
    options: [
      { label: "A", content: "8", scoreWeight: 5 },
      { label: "B", content: "7", scoreWeight: 0 },
      { label: "C", content: "9", scoreWeight: 0 },
      { label: "D", content: "6", scoreWeight: 0 },
      { label: "E", content: "10", scoreWeight: 0 },
    ],
  },

  // ================= 6. KECUKUPAN DATA HOTS (5 SOAL - A/B/C/D/E SEIMBANG) =================
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data • Level: HOTS Ekstrem",
    content:
      "Jika x dan y adalah bilangan real, berapakah nilai tunggal dari x + y?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) x² = 16 dan y = 5\n(2) 3x + 3y = 27",
    explanation:
      "Cek (1): x² = 16 menghasilkan dua kemungkinan x = 4 (x + y = 9) atau x = -4 (x + y = 1). Karena tidak tunggal, (1) saja TIDAK cukup! Cek (2): 3x + 3y = 27 -> bagi kedua ruas dengan 3 -> x + y = 9 (nilai tunggal langsung ditemukan!). Jadi pernyataan (2) SAJA cukup, sedangkan (1) SAJA tidak cukup (Opsi B).",
    options: KD_OPTS("B"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data • Level: HOTS Ekstrem",
    content:
      "Dalam rapat koordinasi nasional, seluruh peserta terdiri dari PNS Pusat dan PNS Daerah. Berapakah jumlah PNS Daerah yang hadir?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) Perbandingan jumlah PNS Pusat terhadap PNS Daerah adalah 3 : 5.\n(2) Jumlah PNS Daerah 24 orang lebih banyak daripada jumlah PNS Pusat.",
    explanation:
      "Cek (1): hanya memberi rasio 3k : 5k tanpa skala -> tidak cukup. Cek (2): hanya memberi selisih D - P = 24 -> tidak cukup. Gabungkan (1) & (2): 5k - 3k = 2k = 24 -> k = 12 -> PNS Daerah = 5 × 12 = 60 orang (tunggal!). Maka dua pernyataan bersama-sama cukup (Opsi C).",
    options: KD_OPTS("C"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data Pertidaksamaan • Level: HOTS Ekstrem",
    content:
      "Untuk dua bilangan real m dan n, apakah m > n?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) m - n > 2\n(2) m² > n²",
    explanation:
      "Cek (1): m - n > 2 pasti berimplikasi m - n > 0 -> m > n (jawaban PASTI YA -> cukup!). Cek (2): m² > n² bisa dipenuhi oleh m = 5, n = 2 (m > n, YA) maupun m = -5, n = 2 (25 > 4 tetapi m < n, TIDAK). Karena bisa YA atau TIDAK, (2) saja TIDAK cukup. Jadi pernyataan (1) SAJA cukup (Opsi A).",
    options: KD_OPTS("A"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data Jebakan Dependen • Level: HOTS Ekstrem",
    content:
      "Pada katalog pengadaan alat tulis kantor, berapakah harga tepat 1 rim kertas HVS?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) Harga 2 rim kertas HVS dan 3 kotak pulpen adalah Rp190.000.\n(2) Harga 6 rim kertas HVS dan 9 kotak pulpen adalah Rp570.000.",
    explanation:
      "Jebakan klasik sistem persamaan dependen: Pernyataan (1) adalah 2h + 3p = 190.000. Pernyataan (2) adalah 6h + 9p = 570.000, yang jika dibagi 3 menghasilkan persamaan IDENTIK 2h + 3p = 190.000! Tidak ada informasi baru untuk mengeliminasi variabel p. Jadi pernyataan (1) dan (2) bersama-sama pun TIDAK cukup (Opsi E).",
    options: KD_OPTS("E"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data Rasio Persen • Level: HOTS Ekstrem",
    content:
      "Suatu pagu anggaran perjalanan dinas dibagi habis kepada Tim Alpha dan Tim Beta (keduanya bernilai positif). Berapa persen bagian Tim Alpha terhadap total pagu gabungan kedua tim?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) Bagian Tim Alpha adalah 3/5 dari bagian Tim Beta.\n(2) Jika Tim Beta menyerahkan 1/5 dari bagiannya kepada Tim Alpha, bagian kedua tim menjadi sama besar.",
    explanation:
      "Cek (1): A = (3/5)B -> rasio A : B = 3 : 5 -> persentase A = 3 / (3 + 5) = 3/8 = 37,5% (CUKUP!). Cek (2): B - (1/5)B = A + (1/5)B -> (4/5)B - (1/5)B = A -> A = (3/5)B -> persentase A = 37,5% (CUKUP!). Jadi pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup (Opsi D).",
    options: KD_OPTS("D"),
  },

  // ================= 7. TABEL PERNYATAAN & OPTIMAL MULTI-KENDALA (4 SOAL) =================
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan Kombinasi • Level: HOTS Ekstrem",
    content:
      "[TABEL-HOTS-04] Perhatikan tabel realisasi penerimaan layanan empat dinas daerah (dalam miliar rupiah) tahun 2025 dan 2026 berikut, lalu evaluasi keempat pernyataan ini:\n(1) Pertumbuhan persentase tertinggi dicapai oleh Dinas C.\n(2) Kenaikan nominal (dalam miliar rupiah) terbesar dicapai oleh Dinas B.\n(3) Pertumbuhan total gabungan keempat dinas sama persis dengan pertumbuhan persentase Dinas B.\n(4) Kontribusi Dinas D terhadap total realisasi 2026 melampaui 38%.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Hitung tiap dinas: A naik +20 (+25%); B naik +24 (+20%); C naik +15 (+30%); D naik +21 (+14%). Total 2025 = 400M, Total 2026 = 480M -> pertumbuhan gabungan = +80/400 = +20%. Cek pernyataan: (1) C = 30% tertinggi -> BENAR; (2) B = +24M terbesar -> BENAR; (3) gabungan 20% = B 20% -> BENAR; (4) D di 2026 = 171 / 480 = 35,625% (< 38%) -> SALAH. Jadi (1), (2), dan (3) benar (Opsi B).",
    options: [
      { label: "A", content: "(1) dan (2) saja", scoreWeight: 0 },
      { label: "B", content: "(1), (2), dan (3) saja", scoreWeight: 5 },
      { label: "C", content: "(1), (3), dan (4) saja", scoreWeight: 0 },
      { label: "D", content: "(2), (3), dan (4) saja", scoreWeight: 0 },
      { label: "E", content: "Semua pernyataan benar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan Optimal • Level: HOTS Ekstrem",
    content:
      "[TABEL-HOTS-05] Dinas Komunikasi dan Informatika akan memilih TEPAT 3 paket proyek dari tabel berikut dengan 4 kendala ketat: (a) Total anggaran <= Rp120 juta, (b) Total durasi <= 18 hari kerja, (c) Paket K1 dan K2 TIDAK boleh dipilih bersamaan, dan (d) Wajib memuat minimal 1 paket kategori Keamanan (K4 atau K5).\n\nKombinasi 3 paket valid dengan total Skor Dampak TERTINGGI adalah...",
    explanation:
      "Uji kandidat skor tinggi terhadap seluruh 4 kendala: K1+K3+K4 (dampak 163) -> anggaran 50+35+40 = Rp125 jt (GUGUR > 120 jt!); K1+K4+K5 (dampak 159) -> anggaran Rp120 jt tapi durasi 7+7+5 = 19 hari (GUGUR > 18 hari!); K2+K3+K4 -> anggaran 45+35+40 = Rp120 jt (<=120), durasi 6+5+7 = 18 hari (<=18), memuat K4 (Keamanan), tidak menggabungkan K1 & K2 -> total dampak 58+46+55 = 159 (VALID & TERTINGGI!), mengungguli K2+K4+K5 (155) dan K1+K3+K5 (150) (Opsi C).",
    options: [
      { label: "A", content: "K1, K3, dan K4 (Dampak 163)", scoreWeight: 0 },
      { label: "B", content: "K1, K4, dan K5 (Dampak 159)", scoreWeight: 0 },
      { label: "C", content: "K2, K3, dan K4 (Dampak 159)", scoreWeight: 5 },
      { label: "D", content: "K2, K4, dan K5 (Dampak 155)", scoreWeight: 0 },
      { label: "E", content: "K1, K3, dan K5 (Dampak 150)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Integrasi SKD-SKB • Level: HOTS Ekstrem",
    content:
      "[TABEL-HOTS-06] Tabel berikut menyajikan hasil akhir empat pelamar CPNS dengan rumus resmi PermenPANRB: Nilai Akhir = (SKD / 550) x 40 + (SKB / 100) x 60. Evaluasi keempat pernyataan:\n(1) Nilai akhir tertinggi diraih oleh Ilham.\n(2) Selisih nilai akhir Gilang dan Hana adalah 0,2 poin.\n(3) Meskipun skor SKD Hana paling rendah, nilai akhirnya melampaui nilai akhir Farah.\n(4) Peserta dengan skor SKD tertinggi otomatis menempati peringkat pertama.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Hitung eksak (setiap 55 poin SKD = 4 poin integrasi): Farah = (440/550)×40 + 80×0,6 = 32,0 + 48,0 = 80,0. Gilang = (495/550)×40 + 75×0,6 = 36,0 + 45,0 = 81,0. Hana = (385/550)×40 + 88×0,6 = 28,0 + 52,8 = 80,8. Ilham = (440/550)×40 + 82×0,6 = 32,0 + 49,2 = 81,2. Maka: (1) Ilham 81,2 tertinggi -> BENAR; (2) |81,0 - 80,8| = 0,2 -> BENAR; (3) Hana 80,8 > Farah 80,0 -> BENAR; (4) Gilang (SKD 495) peringkat 2 di bawah Ilham -> SALAH (Opsi D).",
    options: [
      { label: "A", content: "(1) dan (3) saja", scoreWeight: 0 },
      { label: "B", content: "(2) dan (4) saja", scoreWeight: 0 },
      { label: "C", content: "(1), (2), dan (4) saja", scoreWeight: 0 },
      { label: "D", content: "(1), (2), dan (3) saja", scoreWeight: 5 },
      { label: "E", content: "Semua pernyataan benar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Optimalisasi Biaya • Level: HOTS Ekstrem",
    content:
      "[TABEL-HOTS-07] Tim logistik bencana harus mengangkut minimal 26 ton bantuan menggunakan maksimal 3 unit armada berbeda (tiap tipe tersedia 1 unit). Aturan tambahan: Truk A dan Truk B TIDAK boleh dipakai bersamaan, dan setiap unit yang dipakai dikenakan biaya tol serta sopir tambahan Rp0,5 juta per unit.\n\nKombinasi armada valid dengan TOTAL BIAYA PALING RENDAH adalah...",
    explanation:
      "Kombinasi 2 unit maksimal tanpa A&B adalah A+C = 24 ton (< 26 ton, gagal), sehingga wajib 3 unit (tambahan tol+sopir = 3 × Rp0,5 jt = Rp1,5 jt). Uji kombinasi 3 unit: C+D+E = 24 ton (GUGUR < 26 ton); B+D+E = 12+8+6 = 26 ton (memenuhi >= 26 ton!), biaya = 4,8+3,3+2,6 + 1,5 = Rp12,2 juta (TERMURAH!); bandingkan B+C+E (28 ton, Rp13,3 jt), A+D+E (28 ton, Rp13,6 jt), dan B+C+D (30 ton, Rp14,0 jt). Jadi Truk B, D, dan E (Opsi A).",
    options: [
      { label: "A", content: "Truk B, Truk D, dan Truk E (Rp12,2 juta)", scoreWeight: 5 },
      { label: "B", content: "Truk C, Truk D, dan Truk E (Rp11,8 juta)", scoreWeight: 0 },
      { label: "C", content: "Truk B, Truk C, dan Truk E (Rp13,3 juta)", scoreWeight: 0 },
      { label: "D", content: "Truk A, Truk D, dan Truk E (Rp13,6 juta)", scoreWeight: 0 },
      { label: "E", content: "Truk A, Truk B (Rp12,0 juta)", scoreWeight: 0 },
    ],
  },

  // ================= 8. FIGURAL HOTS EKSTREM SVG (4 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Figural Analogi 2-Atribut • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-HOTS-01] Perhatikan analogi transformasi dua atribut (arah dan warna) berikut: Gambar 1 berubah menjadi Gambar 2. Terapkan aturan persis sama pada Gambar 3 untuk menentukan gambar pengisi tanda tanya (?)...",
    explanation:
      "Aturan dari Gambar 1 (Panah Hitam ke Atas 0°) ke Gambar 2 (Panah Putih ke Kanan-Bawah 135°): (1) rotasi searah jarum jam +135°, dan (2) inversi warna Hitam <-> Putih. Terapkan pada Gambar 3 (Panah Putih ke Kiri 270°): 270° + 135° = 405° = 45° (Kanan-Atas) dan warna berubah menjadi Hitam -> Panah Hitam ke Kanan-Atas (Opsi A).",
    options: [
      { label: "A", content: "Panah Hitam ke Kanan-Atas", scoreWeight: 5 },
      { label: "B", content: "Panah Putih ke Kanan-Atas", scoreWeight: 0 },
      { label: "C", content: "Panah Hitam ke Kanan-Bawah", scoreWeight: 0 },
      { label: "D", content: "Panah Hitam ke Kiri-Atas", scoreWeight: 0 },
      { label: "E", content: "Panah Hitam ke Atas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Figural Serial Kuadran Berlawanan • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-HOTS-02] Perhatikan deret empat kotak kuadran berikut yang memuat Lingkaran Hitam dan Bintang Merah bergerak dengan arah berlawanan. Tentukan gambar kelima yang tepat mengisi tanda tanya (?)...",
    explanation:
      "Lacak tiap objek: (1) Lingkaran Hitam bergerak +1 kuadran searah jarum jam (CW): Kiri-Atas -> Kanan-Atas -> Kanan-Bawah -> Kiri-Bawah -> kembali ke Kiri-Atas. (2) Bintang Merah bergerak +1 kuadran berlawanan jarum jam (CCW): Kanan-Atas -> Kiri-Atas -> Kiri-Bawah -> Kanan-Bawah -> kembali ke Kanan-Atas. Maka gambar ke-5 adalah Hitam Kiri-Atas dan Bintang Kanan-Atas (Opsi C).",
    options: [
      { label: "A", content: "Hitam Kiri-Atas, Bintang Kiri-Bawah", scoreWeight: 0 },
      { label: "B", content: "Hitam Kanan-Atas, Bintang Kiri-Atas", scoreWeight: 0 },
      { label: "C", content: "Hitam Kiri-Atas, Bintang Kanan-Atas", scoreWeight: 5 },
      { label: "D", content: "Hitam Kiri-Atas, Bintang Kanan-Bawah", scoreWeight: 0 },
      { label: "E", content: "Hitam Kiri-Bawah, Bintang Kanan-Atas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 Berlapis • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-HOTS-03] Perhatikan matriks figural 3x3 berlapis (rotasi arah segitiga sekaligus distribusi warna Latin square) berikut. Gambar yang paling tepat mengisi tanda tanya (?) adalah...",
    explanation:
      "Analisis dua atribut terpisah: (1) Rotasi: tiap pindah satu kolom ke kanan (dan tiap turun satu baris) segitiga berputar +90° searah jarum jam. Baris 3: Bawah (180°) -> Kiri (270°) -> Atas (0°). (2) Warna Latin square: setiap baris dan kolom memuat tepat satu Putih, Abu-abu, dan Hitam. Baris 3 sudah memiliki Abu-abu dan Hitam, sehingga tersisa Putih! Maka jawabannya Segitiga Putih ke Atas (Opsi E).",
    options: [
      { label: "A", content: "Segitiga Hitam ke Atas", scoreWeight: 0 },
      { label: "B", content: "Segitiga Abu-abu ke Atas", scoreWeight: 0 },
      { label: "C", content: "Segitiga Putih ke Kanan", scoreWeight: 0 },
      { label: "D", content: "Segitiga Putih ke Bawah", scoreWeight: 0 },
      { label: "E", content: "Segitiga Putih ke Atas", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 NOR Sisi • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-HOTS-04] Perhatikan matriks sisi bingkai 3x3 berikut. Aturan operasi antar Kolom 1 dan Kolom 2 untuk menghasilkan Kolom 3 bersifat konsisten di setiap baris (amati sisi bingkai yang tidak muncul pada kedua kolom awal). Gambar pengisi tanda tanya (?) adalah...",
    explanation:
      "Aturan barisnya adalah komplemen gabungan (NOR): dari 4 sisi bingkai {Atas, Bawah, Kiri, Kanan}, sisi yang MUNCUL di Kolom 3 adalah sisi yang TIDAK muncul di Kolom 1 maupun Kolom 2. Cek Baris 1: {Atas, Kiri} U {Atas, Bawah} = {Atas, Bawah, Kiri} -> tersisa {Kanan}. Cek Baris 2: {Kiri} U {Bawah} = {Kiri, Bawah} -> tersisa {Atas, Kanan}. Maka Baris 3: {Atas, Kanan} U {Kanan} = {Atas, Kanan} -> tersisa {Bawah, Kiri} (Opsi B).",
    options: [
      { label: "A", content: "Sisi Atas dan Kanan", scoreWeight: 0 },
      { label: "B", content: "Sisi Bawah dan Kiri", scoreWeight: 5 },
      { label: "C", content: "Sisi Kanan Saja", scoreWeight: 0 },
      { label: "D", content: "Sisi Atas Saja", scoreWeight: 0 },
      { label: "E", content: "Sisi Bawah dan Kanan", scoreWeight: 0 },
    ],
  },
];
