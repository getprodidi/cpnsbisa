import type { QuestionSeed } from "./skd-questions";

/**
 * 35 Soal TIU Edisi SKD CPNS 2026 (KepmenPANRB 674/2026 - 0 soal Analogi & 0 soal Ketidaksamaan lama):
 * - Verbal: 4 Silogisme (3 Premis & Narasi), 5 Analitis (2 Argumen + 3 Urutan/Jadwal/Rute), 4 Penalaran Induktif
 * - Numerik: 4 Berhitung (Pecahan + Perkalian/Pembagian Setara), 5 Deret (2 Larik/Fibonacci + 3 Matriks/Tabel),
 *            5 Kecukupan Data (A/B/C/D/E), 4 Tabel Pernyataan (2 Kombinasi + 2 Optimal)
 * - Figural: 1 Analogi SVG, 1 Serial SVG, 2 Penalaran Matriks 3x3 SVG
 * Progresif: Mudah -> Sedang -> Sulit -> HOTS (Sangat Sulit).
 */

const KD_OPTS = (correct: "A" | "B" | "C" | "D" | "E") =>
  [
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

export const skd2026AkbarTiuQuestions: QuestionSeed[] = [
  // ================= 1. SILOGISME 3 PREMIS & NARASI (4 SOAL) =================
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis • Level: Mudah",
    content:
      "Perhatikan tiga premis berikut:\nPremis 1: Semua CPNS yang lolos tahap akhir wajib mengikuti Pelatihan Dasar (Latsar).\nPremis 2: Semua peserta Latsar wajib menyusun laporan aktualisasi.\nPremis 3: Nadia adalah CPNS yang lolos tahap akhir.\n\nSimpulan yang sah adalah...",
    explanation:
      "Rantai Modus Ponens: Lolos tahap akhir -> Wajib Latsar -> Wajib laporan aktualisasi. Karena Nadia lolos tahap akhir, maka Nadia wajib mengikuti Latsar dan wajib menyusun laporan aktualisasi (Opsi C).",
    options: [
      { label: "A", content: "Nadia tidak perlu menyusun laporan aktualisasi jika nilai SKB-nya tinggi.", scoreWeight: 0 },
      { label: "B", content: "Sebagian peserta yang menyusun laporan aktualisasi tidak mengikuti Latsar.", scoreWeight: 0 },
      { label: "C", content: "Nadia wajib menyusun laporan aktualisasi.", scoreWeight: 5 },
      { label: "D", content: "Semua penyusun laporan aktualisasi berasal dari instansi Nadia.", scoreWeight: 0 },
      { label: "E", content: "Nadia sudah lulus Latsar sebelum mengikuti tahap akhir.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 2 Premis Narasi • Level: Sedang",
    content:
      "Dalam pedoman layanan kearsipan digital, setiap dokumen kontrak bernilai di atas seratus juta rupiah harus dibubuhi tanda tangan elektronik tersertifikasi BSSN. Berdasarkan hasil penelusuran tim audit pekan ini, sebagian dokumen yang tersimpan di folder Proyek Q adalah dokumen kontrak bernilai di atas seratus juta rupiah.\n\nSimpulan yang pasti benar adalah...",
    explanation:
      "Premis 1 (Semua): Kontrak >100 juta -> wajib TTE tersertifikasi BSSN. Premis 2 (Sebagian): Sebagian dokumen folder Proyek Q adalah kontrak >100 juta. Semua + Sebagian = Sebagian. Maka sebagian dokumen di folder Proyek Q harus dibubuhi TTE tersertifikasi BSSN (Opsi A).",
    options: [
      { label: "A", content: "Sebagian dokumen yang tersimpan di folder Proyek Q harus dibubuhi tanda tangan elektronik tersertifikasi BSSN.", scoreWeight: 5 },
      { label: "B", content: "Semua dokumen di folder Proyek Q bernilai di atas seratus juta rupiah.", scoreWeight: 0 },
      { label: "C", content: "Tidak ada dokumen di luar folder Proyek Q yang memakai tanda tangan elektronik.", scoreWeight: 0 },
      { label: "D", content: "Sebagian kontrak bernilai di atas seratus juta rupiah tidak perlu tanda tangan elektronik.", scoreWeight: 0 },
      { label: "E", content: "Semua dokumen bertanda tangan elektronik tersimpan di folder Proyek Q.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis Narasi • Level: Sulit",
    content:
      "Di sebuah lembaga penelitian, seorang peneliti dapat mengakses ruang server utama hanya jika ia memiliki kartu akses level 3. Setiap pegawai yang memiliki kartu akses level 3 wajib menjalani verifikasi biometrik setiap enam bulan. Pada audit semester ini, diketahui bahwa Farhan tidak menjalani verifikasi biometrik dalam enam bulan terakhir.\n\nSimpulan yang paling sah adalah...",
    explanation:
      "Pemetaan: Akses server (P) -> Kartu level 3 (Q) [karena 'hanya jika']; Kartu level 3 (Q) -> Verifikasi biometrik (R). Rantai: P -> R. Fakta: ~R. Dengan Modus Tollens (~R -> ~Q -> ~P), Farhan tidak memiliki kartu akses level 3 dan tidak dapat mengakses ruang server utama (Opsi E).",
    options: [
      { label: "A", content: "Farhan tetap dapat mengakses ruang server utama selama didampingi atasan.", scoreWeight: 0 },
      { label: "B", content: "Farhan memiliki kartu akses level 3 namun sedang cuti panjang.", scoreWeight: 0 },
      { label: "C", content: "Semua pegawai yang menjalani verifikasi biometrik bekerja di ruang server utama.", scoreWeight: 0 },
      { label: "D", content: "Sebagian pemilik kartu akses level 3 tidak menjalani verifikasi biometrik.", scoreWeight: 0 },
      { label: "E", content: "Farhan tidak memiliki kartu akses level 3 dan tidak dapat mengakses ruang server utama.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis Narasi • Level: HOTS (Sangat Sulit)",
    content:
      "Aturan subsidi transportasi publik menyatakan bahwa apabila penumpang membawa kartu pelajar atau kartu lansia, maka ia mendapat tarif khusus. Setiap penumpang yang mendapat tarif khusus tidak dikenakan biaya transit antarjalur. Pagi ini, Pak Hendra dikenakan biaya transit antarjalur ketika berpindah dari koridor 1 ke koridor 3.\n\nSimpulan yang pasti benar mengenai Pak Hendra adalah...",
    explanation:
      "Pemetaan: (1) (Pelajar P v Lansia L) -> Tarif khusus T; (2) Tarif khusus T -> Tidak kena biaya transit (~B). Fakta: Pak Hendra kena biaya transit (B). Modus Tollens pada (2): B -> ~T. Modus Tollens pada (1): ~T -> ~(P v L) -> (~P dan ~L) [De Morgan]. Jadi Pak Hendra tidak membawa kartu pelajar DAN tidak membawa kartu lansia (Opsi B).",
    options: [
      { label: "A", content: "Pak Hendra tidak membawa kartu pelajar atau tidak membawa kartu lansia.", scoreWeight: 0 },
      { label: "B", content: "Pak Hendra tidak membawa kartu pelajar dan tidak membawa kartu lansia.", scoreWeight: 5 },
      { label: "C", content: "Pak Hendra membawa kartu lansia tetapi lupa memindainya di halte.", scoreWeight: 0 },
      { label: "D", content: "Pak Hendra mendapat tarif khusus hanya pada koridor 1.", scoreWeight: 0 },
      { label: "E", content: "Semua penumpang yang tidak dikenakan biaya transit adalah lansia.", scoreWeight: 0 },
    ],
  },

  // ================= 2. ANALITIS: ARGUMEN + POSISI/JADWAL/RUTE (5 SOAL) =================
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Analitis: Memperlemah Argumen • Level: Sedang",
    content:
      "Dinas Perhubungan menyimpulkan bahwa pemasangan rambu batas kecepatan 40 km/jam di Jalan Merdeka terbukti efektif, karena jumlah kecelakaan di jalan tersebut turun 25% pada bulan pertama setelah rambu dipasang.\n\nManakah pernyataan berikut yang PALING MEMPERLEMAH kesimpulan tersebut?",
    explanation:
      "Cari faktor pengganggu utama pada bulan yang sama: Opsi D menunjukkan bahwa selama bulan pertama tersebut, separuh badan Jalan Merdeka sedang ditutup proyek perbaikan saluran sehingga volume kendaraan yang melintas turun drastis hingga 60%!",
    options: [
      { label: "A", content: "Rambu batas kecepatan dipasang menggunakan tiang baja tahan karat.", scoreWeight: 0 },
      { label: "B", content: "Sebagian besar pengendara menyukai warna rambu yang mudah terlihat pada malam hari.", scoreWeight: 0 },
      { label: "C", content: "Dinas Perhubungan juga berencana memasang rambu serupa di Jalan Sudirman.", scoreWeight: 0 },
      { label: "D", content: "Sepanjang bulan pertama tersebut, dilakukan perbaikan saluran air besar-besaran yang mengalihkan 60% arus kendaraan keluar dari Jalan Merdeka.", scoreWeight: 5 },
      { label: "E", content: "Batas kecepatan 40 km/jam merupakan standar umum kawasan perkotaan padat.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Analitis: Memperkuat Argumen • Level: Sulit",
    content:
      "Sebuah balai pelatihan meyakini bahwa menyisipkan sesi uji coba CAT berdurasi 15 menit pada setiap akhir kelas secara signifikan meningkatkan skor TIU peserta dibandingkan hanya membahas soal secara lisan.\n\nManakah temuan evaluasi yang PALING MEMPERKUAT keyakinan tersebut?",
    explanation:
      "Penguatan kausalitas terkuat datang dari eksperimen/kelompok kontrol setara: Opsi A membandingkan dua kelompok dengan kemampuan awal sama persis dan pengajar sama, di mana kelas dengan mini-CAT 15 menit mengalami lonjakan skor TIU jauh lebih besar (+32 vs +11 poin).",
    options: [
      { label: "A", content: "Pada dua kelas dengan nilai pre-test setara dan pengajar yang sama, kelas dengan mini-CAT 15 menit mencatat kenaikan rata-rata skor TIU sebesar 32 poin, sedangkan kelas pembahasan lisan hanya naik 11 poin.", scoreWeight: 5 },
      { label: "B", content: "Peserta menyukai tampilan timer digital pada aplikasi simulasi CAT.", scoreWeight: 0 },
      { label: "C", content: "Jumlah komputer di laboratorium balai pelatihan baru saja ditambah 20 unit.", scoreWeight: 0 },
      { label: "D", content: "Semua peserta yang ikut bimbingan belajar berkeinginan lolos ambang batas TIU.", scoreWeight: 0 },
      { label: "E", content: "Durasi kelas keseluruhan tidak berubah meskipun ada sesi uji coba CAT.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Analitis: Urutan & Peringkat • Level: Mudah",
    content:
      "Lima pelamar CPNS (A, B, C, D, E) menyelesaikan ujian CAT dengan catatan skor berikut:\n- Skor C lebih tinggi daripada A, tetapi lebih rendah daripada E.\n- Skor B lebih tinggi daripada E.\n- Skor D berada tepat di antara A dan C.\n\nUrutan skor dari yang TERTINGGI hingga TERENDAH adalah...",
    explanation:
      "Susun rantai ketidaksamaan: B > E > C > A. Karena D tepat di antara A dan C, maka C > D > A. Urutan utuh dari tertinggi ke terendah: B - E - C - D - A (Opsi C).",
    options: [
      { label: "A", content: "E - B - C - D - A", scoreWeight: 0 },
      { label: "B", content: "B - E - D - C - A", scoreWeight: 0 },
      { label: "C", content: "B - E - C - D - A", scoreWeight: 5 },
      { label: "D", content: "B - C - E - D - A", scoreWeight: 0 },
      { label: "E", content: "B - E - C - A - D", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Analitis: Jadwal & Distribusi • Level: Sulit",
    content:
      "Lima agenda rapat dinas (Keuangan, Hukum, SDM, TI, dan Humas) dijadwalkan Senin sampai Jumat (1 agenda per hari) dengan syarat:\n1) Rapat TI harus dilaksanakan tepat sehari sebelum rapat Hukum.\n2) Rapat Humas tidak boleh hari Senin ataupun Jumat.\n3) Rapat Keuangan harus dilaksanakan tepat sehari setelah rapat Hukum.\n4) Rapat SDM dilaksanakan pada hari Senin.\n\nPada hari apakah rapat Humas dilaksanakan?",
    explanation:
      "Hari Senin = SDM (syarat 4). Dari syarat (1) dan (3), ketiga rapat [TI, Hukum, Keuangan] harus berjalan tiga hari berurutan. Tersisa hari Selasa sampai Jumat (4 slot). Jika [TI, Hukum, Keuangan] menempati Selasa-Rabu-Kamis, maka Humas terpaksa di hari Jumat (melanggar syarat 2!). Oleh karena itu [TI, Hukum, Keuangan] wajib menempati Rabu-Kamis-Jumat, sehingga rapat Humas PASTI dilaksanakan pada hari Selasa (Opsi B).",
    options: [
      { label: "A", content: "Senin", scoreWeight: 0 },
      { label: "B", content: "Selasa", scoreWeight: 5 },
      { label: "C", content: "Rabu", scoreWeight: 0 },
      { label: "D", content: "Kamis", scoreWeight: 0 },
      { label: "E", content: "Jumat", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Analitis: Rute & Jalur • Level: HOTS (Sangat Sulit)",
    content:
      "Sebuah kurir arsip harus mengunjungi 5 pos (P, Q, R, S, T) melalui jalur satu arah berikut:\n- Dari P hanya bisa langsung ke Q (12 menit) atau R (7 menit).\n- Dari R hanya bisa langsung ke Q (4 menit) atau S (9 menit).\n- Dari Q hanya bisa langsung ke S (6 menit) atau T (14 menit).\n- Dari S hanya bisa langsung ke T (5 menit).\n\nBerapakah waktu tempuh TERCEPAT dari Pos P menuju Pos T?",
    explanation:
      "Hitung seluruh rute valid dari P ke T: (1) P -> Q -> T = 12 + 14 = 26 menit; (2) P -> Q -> S -> T = 12 + 6 + 5 = 23 menit; (3) P -> R -> Q -> T = 7 + 4 + 14 = 25 menit; (4) P -> R -> Q -> S -> T = 7 + 4 + 6 + 5 = 22 menit; (5) P -> R -> S -> T = 7 + 9 + 5 = 21 menit! Rute tercepat adalah P -> R -> S -> T selama 21 menit (Opsi B).",
    options: [
      { label: "A", content: "20 menit", scoreWeight: 0 },
      { label: "B", content: "21 menit", scoreWeight: 5 },
      { label: "C", content: "22 menit", scoreWeight: 0 },
      { label: "D", content: "23 menit", scoreWeight: 0 },
      { label: "E", content: "25 menit", scoreWeight: 0 },
    ],
  },

  // ================= 3. VERBAL: PENALARAN INDUKTIF (4 SOAL) =================
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Mudah",
    content:
      "Pengamatan di tiga dinas kependudukan menunjukkan bahwa setelah layanan pencetakan akta kelahiran dilakukan langsung di rumah sakit bersalin, persentase bayi baru lahir yang langsung memiliki akta dalam 7 hari naik dari 38% menjadi 91% di Kota A, dari 42% menjadi 89% di Kota B, dan dari 35% menjadi 93% di Kota C.\n\nSimpulan induktif yang PALING TEPAT adalah...",
    explanation:
      "Ketiga kasus khusus memperlihatkan lonjakan tajam kepemilikan akta bayi dalam 7 hari setelah layanan didekatkan langsung ke fasilitas persalinan. Generalisasi induktif paling proporsional adalah Opsi D.",
    options: [
      { label: "A", content: "Kantor dinas kependudukan di seluruh Indonesia sebaiknya ditutup permanen.", scoreWeight: 0 },
      { label: "B", content: "Angka kelahiran bayi di Kota A, B, dan C meningkat dua kali lipat.", scoreWeight: 0 },
      { label: "C", content: "Semua rumah sakit swasta di Indonesia sudah mencetak akta kelahiran sendiri.", scoreWeight: 0 },
      { label: "D", content: "Integrasi layanan pencetakan akta kelahiran langsung di fasilitas persalinan cenderung meningkatkan cakupan kepemilikan akta bayi secara drastis.", scoreWeight: 5 },
      { label: "E", content: "Orang tua di Kota C adalah yang paling patuh hukum dibanding kota lain.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Sedang",
    content:
      "Selama lima tahun berturut-turut, puncak konsumsi listrik nasional selalu terjadi pada bulan Oktober menjelang peralihan musim kemarau ke hujan, dengan pertumbuhan beban puncak tahunan konsisten di rentang 5% hingga 6% per tahun.\n\nPrediksi induktif yang PALING RASIONAL untuk perencanaan tahun depan adalah...",
    explanation:
      "Berdasarkan tren 5 tahun berturut-turut, perencana kelistrikan paling logis menyiapkan cadangan kapasitas pembangkit tambahan di kisaran 5%-6% khususnya menghadapi puncak beban bulan Oktober (Opsi A).",
    options: [
      { label: "A", content: "Beban puncak listrik tahun depan berpotensi kembali memuncak pada sekitar bulan Oktober dengan kenaikan di kisaran 5%-6% sehingga diperlukan penyiapan cadangan daya.", scoreWeight: 5 },
      { label: "B", content: "Konsumsi listrik pada bulan Januari hingga September pasti menurun drastis.", scoreWeight: 0 },
      { label: "C", content: "Pemadaman bergilir dijamin pasti terjadi pada bulan Oktober tahun depan.", scoreWeight: 0 },
      { label: "D", content: "Tarif listrik nasional akan dinaikkan tepat sebesar 6% pada bulan Oktober.", scoreWeight: 0 },
      { label: "E", content: "Musim kemarau tahun depan akan berlangsung lebih singkat dari tahun ini.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Sulit",
    content:
      "Evaluasi empat program magang mahasiswa di instansi pemerintah menunjukkan:\n- Program 1 (ada mentor tetap, proyek terukur): 85% lulusan dinilai siap kerja.\n- Program 2 (tanpa mentor tetap, proyek terukur): 48% siap kerja.\n- Program 3 (ada mentor tetap, tugas administratif rutin tanpa proyek): 52% siap kerja.\n- Program 4 (ada mentor tetap, proyek terukur): 88% siap kerja.\n\nGeneralisasi induktif paling akurat dari keempat program tersebut adalah...",
    explanation:
      "Masing-masing komponen secara terpisah (hanya proyek terukur = 48%, hanya mentor tetap = 52%) menghasilkan kesiapan sedang, tetapi ketika KEDUANYA dikombinasikan (Program 1 & 4), kesiapan melonjak ke 85-88% (Opsi E).",
    options: [
      { label: "A", content: "Kehadiran mentor tetap saja sudah menjamin kesiapan kerja di atas 85%.", scoreWeight: 0 },
      { label: "B", content: "Tugas administratif rutin sama sekali tidak boleh diberikan kepada peserta magang.", scoreWeight: 0 },
      { label: "C", content: "Peserta Program 4 memiliki latar belakang kampus yang lebih baik dibanding Program 2.", scoreWeight: 0 },
      { label: "D", content: "Proyek terukur tanpa mentor tetap menghasilkan kesiapan kerja lebih tinggi daripada ada mentor.", scoreWeight: 0 },
      { label: "E", content: "Kesiapan kerja peserta magang paling optimal tercapai apabila pendampingan mentor tetap dipadukan dengan penugasan proyek terukur.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: HOTS (Sangat Sulit)",
    content:
      "Data kesehatan di 15 kecamatan menunjukkan bahwa kecamatan yang memiliki banyak toko alat olahraga juga memiliki rata-rata usia harapan hidup penduduk lebih tinggi. Namun, setelah dikelompokkan berdasarkan tingkat pendapatan rumah tangga per kapita, perbedaan usia harapan hidup antara kecamatan dengan banyak toko alat olahraga dan sedikit toko alat olahraga menghilang.\n\nKesimpulan induktif yang PALING TEPAT dari temuan analisis lanjutan tersebut adalah...",
    explanation:
      "Ketika mengontrol variabel pendapatan rumah tangga membuat hubungan toko olahraga dan usia harapan hidup menghilang, berarti pendapatan rumah tangga (akses gizi/layanan kesehatan) merupakan faktor perancu/penjelas utama, bukan keberadaan toko olahraga secara langsung (Opsi C).",
    options: [
      { label: "A", content: "Membuka toko alat olahraga baru di setiap kecamatan pasti menaikkan usia harapan hidup.", scoreWeight: 0 },
      { label: "B", content: "Olahraga tidak memiliki manfaat kesehatan apa pun bagi penduduk.", scoreWeight: 0 },
      { label: "C", content: "Hubungan awal antara jumlah toko alat olahraga dan usia harapan hidup bersifat korelasi semu yang lebih banyak dijelaskan oleh perbedaan tingkat pendapatan rumah tangga.", scoreWeight: 5 },
      { label: "D", content: "Kecamatan berpendapatan rendah memiliki jumlah toko alat olahraga paling banyak.", scoreWeight: 0 },
      { label: "E", content: "Data awal dari 15 kecamatan tersebut dipastikan keliru dalam pencatatan jumlah toko.", scoreWeight: 0 },
    ],
  },

  // ================= 4. BERHITUNG: PECAHAN + PERKALIAN/PEMBAGIAN SETARA (4 SOAL) =================
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Berhitung Pecahan Sederhana • Level: Mudah",
    content: "Hasil dari operasi hitung 3/4 + 0,625 - 25% adalah...",
    explanation:
      "Konversi cepat ke desimal (atau pecahan per-8): 3/4 = 0,75; 25% = 0,25. Maka 0,75 - 0,25 + 0,625 = 0,5 + 0,625 = 1,125 (Opsi B).",
    options: [
      { label: "A", content: "1,025", scoreWeight: 0 },
      { label: "B", content: "1,125", scoreWeight: 5 },
      { label: "C", content: "1,225", scoreWeight: 0 },
      { label: "D", content: "1,375", scoreWeight: 0 },
      { label: "E", content: "0,875", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Perkalian Setara • Level: Sedang",
    content: "Operasi perkalian 45 x 28 setara nilainya dengan...",
    explanation:
      "Aturan perkalian setara: kalikan 45 dengan 2 menjadi 90, lalu bagi 28 dengan 2 menjadi 14. Cek: 45 x 28 = 1.260 dan 90 x 14 = 1.260 (Opsi D).",
    options: [
      { label: "A", content: "90 x 56", scoreWeight: 0 },
      { label: "B", content: "135 x 14", scoreWeight: 0 },
      { label: "C", content: "22,5 x 14", scoreWeight: 0 },
      { label: "D", content: "90 x 14", scoreWeight: 5 },
      { label: "E", content: "180 x 14", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pembagian Setara • Level: Sulit",
    content: "Operasi pembagian 6,75 : 0,45 memiliki bentuk setara paling sederhana...",
    explanation:
      "Kalikan kedua ruas dengan 20: (6,75 x 20) : (0,45 x 20) = 135 : 9 = 15 (Opsi B).",
    options: [
      { label: "A", content: "675 : 4,5", scoreWeight: 0 },
      { label: "B", content: "135 : 9", scoreWeight: 5 },
      { label: "C", content: "135 : 4,5", scoreWeight: 0 },
      { label: "D", content: "67,5 : 45", scoreWeight: 0 },
      { label: "E", content: "270 : 9", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Perkalian & Pembagian Setara • Level: HOTS (Sangat Sulit)",
    content: "Jika M = (0,625 x 48) : (0,25 x 15), maka nilai M adalah...",
    explanation:
      "Ubah pecahan istimewa: 0,625 = 5/8, maka (5/8) x 48 = 5 x 6 = 30. Penyebut: 0,25 x 15 = (1/4) x 15 = 15/4 = 3,75. Pembagian setara (kali 4 kedua ruas): (30 x 4) : (3,75 x 4) = 120 : 15 = 8 (Opsi E).",
    options: [
      { label: "A", content: "4", scoreWeight: 0 },
      { label: "B", content: "5", scoreWeight: 0 },
      { label: "C", content: "6", scoreWeight: 0 },
      { label: "D", content: "7,5", scoreWeight: 0 },
      { label: "E", content: "8", scoreWeight: 5 },
    ],
  },

  // ================= 5. DERET ANGKA, MATRIKS DERET & POLA TABEL (5 SOAL) =================
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Deret 2 Larik • Level: Mudah",
    content: "Tentukan dua bilangan selanjutnya dari barisan berikut: 5, 40, 9, 36, 13, 32, 17, ..., ...",
    explanation:
      "Pisahkan menjadi 2 larik selang-seling: Larik ganjil (5, 9, 13, 17 -> +4) sehingga suku ke-9 adalah 17 + 4 = 21. Larik genap (40, 36, 32 -> -4) sehingga suku ke-8 adalah 32 - 4 = 28. Jadi dua bilangan selanjutnya berurutan adalah 28 dan 21 (Opsi A).",
    options: [
      { label: "A", content: "28 dan 21", scoreWeight: 5 },
      { label: "B", content: "21 dan 28", scoreWeight: 0 },
      { label: "C", content: "28 dan 20", scoreWeight: 0 },
      { label: "D", content: "30 dan 21", scoreWeight: 0 },
      { label: "E", content: "26 dan 21", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Deret Fibonacci Modifikasi • Level: Sedang",
    content: "Tentukan suku berikutnya dari deret berikut: 2, 3, 6, 10, 17, 28, ...",
    explanation:
      "Pola Fibonacci + 1 (jumlah dua suku sebelumnya ditambah 1): 2+3+1 = 6; 3+6+1 = 10; 6+10+1 = 17; 10+17+1 = 28. Maka suku berikutnya = 17 + 28 + 1 = 46 (sama dengan pola selisih Fibonacci +1, +3, +4, +7, +11, +18 -> 28 + 18 = 46) (Opsi C).",
    options: [
      { label: "A", content: "44", scoreWeight: 0 },
      { label: "B", content: "45", scoreWeight: 0 },
      { label: "C", content: "46", scoreWeight: 5 },
      { label: "D", content: "47", scoreWeight: 0 },
      { label: "E", content: "49", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Deret • Level: Sedang",
    content:
      "[TABEL-AKBAR-01] Perhatikan matriks pola bilangan 3x3 berikut: Baris 1 = [2, 5, 21], Baris 2 = [4, 6, 30], Baris 3 = [7, 4, ?]. Bilangan yang tepat menggantikan tanda tanya (?) adalah...",
    explanation:
      "Pola tiap baris adalah (Kolom 1 + Kolom 2) x 3 = Kolom 3. Baris 1: (2 + 5) x 3 = 21; Baris 2: (4 + 6) x 3 = 30. Maka Baris 3: (7 + 4) x 3 = 11 x 3 = 33 (Opsi D).",
    options: [
      { label: "A", content: "28", scoreWeight: 0 },
      { label: "B", content: "30", scoreWeight: 0 },
      { label: "C", content: "32", scoreWeight: 0 },
      { label: "D", content: "33", scoreWeight: 5 },
      { label: "E", content: "36", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pola Bilangan Tabel • Level: Sulit",
    content:
      "[TABEL-AKBAR-02] Perhatikan tabel pola bilangan berikut: Baris 1 = [3, 5, 7], Baris 2 = [8, 11, 14], Baris 3 = [17, 36, ?]. Nilai pengisi tanda tanya (?) adalah...",
    explanation:
      "Pola vertikal per kolom adalah (Baris 1)^2 + Baris 2 = Baris 3. Kolom 1: 3^2 + 8 = 9 + 8 = 17; Kolom 2: 5^2 + 11 = 25 + 11 = 36. Maka Kolom 3: 7^2 + 14 = 49 + 14 = 63 (Opsi B).",
    options: [
      { label: "A", content: "59", scoreWeight: 0 },
      { label: "B", content: "63", scoreWeight: 5 },
      { label: "C", content: "65", scoreWeight: 0 },
      { label: "D", content: "61", scoreWeight: 0 },
      { label: "E", content: "67", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Deret • Level: HOTS (Sangat Sulit)",
    content:
      "[TABEL-AKBAR-03] Perhatikan matriks pola 3x4 dengan tanda tanya di Kolom 3: Baris 1 = [4, 7, 3, 19], Baris 2 = [6, 5, 4, 29], Baris 3 = [8, 9, ?, 49]. Nilai yang tepat mengisi (?) adalah...",
    explanation:
      "Pola per baris adalah (Kolom 1 x Kolom 3) + Kolom 2 = Kolom 4. Cek Baris 1: (4 x 3) + 7 = 12 + 7 = 19; Baris 2: (6 x 4) + 5 = 24 + 5 = 29. Terapkan pada Baris 3: (8 x ?) + 9 = 49 -> 8 x ? = 40 -> ? = 5 (Opsi E).",
    options: [
      { label: "A", content: "3", scoreWeight: 0 },
      { label: "B", content: "4", scoreWeight: 0 },
      { label: "C", content: "6", scoreWeight: 0 },
      { label: "D", content: "7", scoreWeight: 0 },
      { label: "E", content: "5", scoreWeight: 5 },
    ],
  },

  // ================= 6. KECUKUPAN DATA (5 SOAL - A, B, C, D, E MERATA) =================
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Aljabar • Level: Mudah",
    content:
      "Berapakah nilai k?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) 5k + 4 = 29\n(2) k^2 = 25",
    explanation:
      "Uji (1) saja: 5k = 25 -> k = 5 (tunggal, CUKUP!). Uji (2) saja: k^2 = 25 menghasilkan 2 nilai (5 dan -5) -> TIDAK cukup. Maka (1) SAJA cukup (Opsi A).",
    options: KD_OPTS("A"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Bilangan • Level: Sedang",
    content:
      "Apakah bilangan bulat positif m habis dibagi 4?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) m adalah bilangan genap.\n(2) m = 8p + 12 untuk suatu bilangan bulat positif p.",
    explanation:
      "Uji (1) saja: m bisa 6 (tidak habis dibagi 4) atau 8 (habis dibagi 4) -> TIDAK cukup. Uji (2) saja: m = 8p + 12 = 4(2p + 3), selalu kelipatan 4 -> PASTI YA (CUKUP!). Maka (2) SAJA cukup (Opsi B).",
    options: KD_OPTS("B"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Soal Cerita • Level: Sedang",
    content:
      "Berapakah luas ruang rapat berbentuk persegi panjang ABCD?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Keliling ruang rapat ABCD adalah 36 meter.\n(2) Panjang ruang rapat ABCD adalah dua kali lebarnya.",
    explanation:
      "Uji (1) saja: 2(p + l) = 36 -> p + l = 18 (banyak pasangan p, l -> luas berbeda-beda, tidak cukup). Uji (2) saja: p = 2l tanpa ukuran angka (tidak cukup). Gabungkan (1) & (2): 2l + l = 18 -> l = 6 m, p = 12 m -> Luas = 12 x 6 = 72 m^2 (tunggal!). Cukup bersama-sama (Opsi C).",
    options: KD_OPTS("C"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Aljabar • Level: Sulit",
    content:
      "Jika diketahui x > y, berapakah nilai dari x^2 - y^2?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x + y = 9 dan x - y = 3.\n(2) x + y = 9 dan (x + y)^2 - 4xy = 9.",
    explanation:
      "Ingat identitas x^2 - y^2 = (x + y)(x - y). Uji (1) saja: langsung 9 x 3 = 27 (CUKUP!). Uji (2) saja: (x + y)^2 - 4xy = x^2 - 2xy + y^2 = (x - y)^2 = 9. Karena di soal diketahui x > y, maka x - y > 0 sehingga tunggal x - y = 3! Maka x^2 - y^2 = 9 x 3 = 27 (CUKUP!). Masing-masing pernyataan saja cukup (Opsi D).",
    options: KD_OPTS("D"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Bilangan • Level: HOTS (Sangat Sulit)",
    content:
      "Jika a dan b adalah bilangan bulat tidak nol, apakah a / b > 1?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) a > b\n(2) a > 0",
    explanation:
      "Jebakan pembagi negatif! Uji (1) saja: a = 4, b = 2 (hasil 2 > 1, Ya) vs a = 4, b = -2 (hasil -2 < 1, Tidak) -> tidak cukup. Uji (2) saja: tidak ada info b -> tidak cukup. Gabungkan (1) & (2): a > 0 dan a > b masih membolehkan b bernilai negatif! Contoh: a = 4, b = 2 memberi a/b = 2 > 1 (Ya), sedangkan a = 4, b = -2 juga memenuhi a > b dan a > 0 tetapi memberi a/b = -2 < 1 (Tidak). Jadi keduanya tetap TIDAK cukup (Opsi E).",
    options: KD_OPTS("E"),
  },

  // ================= 7. TABEL PERNYATAAN: KOMBINASI & OPTIMAL (4 SOAL) =================
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Kombinasi • Level: Sedang",
    content:
      "[TABEL-AKBAR-04] Perhatikan tabel hasil SKD empat peserta berikut (Ambang batas umum: TWK 65, TIU 80, TKP 166; tie-breaker BKN: Lulus PG -> Total -> TKP -> TIU -> TWK). Evaluasi keempat pernyataan:\n(1) Tepat tiga peserta lulus seluruh nilai ambang batas SKD.\n(2) Berdasarkan aturan pemeringkatan BKN, peringkat pertama diraih oleh Ciko.\n(3) Peserta dengan skor TKP tertinggi menempati peringkat pertama.\n(4) Rata-rata skor TIU keempat peserta melebihi 105.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Cek PG: Adi (85/110/185 = 380, Lulus), Bela (95/75/195 = 365, GUGUR karena TIU 75 < 80!), Ciko (70/120/190 = 380, Lulus), Dina (90/105/175 = 370, Lulus). Maka (1) BENAR (3 lulus). Ciko dan Adi sama-sama 380, TKP Ciko (190) > Adi (185) -> Ciko peringkat 1 -> (2) BENAR. TKP tertinggi Bela (195) tapi tidak lulus PG -> (3) SALAH. Rata-rata TIU = (110+75+120+105)/4 = 410/4 = 102,5 (< 105) -> (4) SALAH. Jadi (1) dan (2) saja (Opsi A).",
    options: [
      { label: "A", content: "(1) dan (2) saja", scoreWeight: 5 },
      { label: "B", content: "(1) dan (3) saja", scoreWeight: 0 },
      { label: "C", content: "(2) dan (4) saja", scoreWeight: 0 },
      { label: "D", content: "(1), (2), dan (3)", scoreWeight: 0 },
      { label: "E", content: "(1), (2), dan (4)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Optimal • Level: Sulit",
    content:
      "[TABEL-AKBAR-05] Panitia seminar nasional harus mengundang TEPAT 2 narasumber dari tabel berikut dengan batas total durasi <= 6 jam DAN batas total honorarium <= Rp7,0 juta agar total Indeks Kepuasan MAKSIMAL.\n\nKombinasi 2 narasumber paling optimal adalah...",
    explanation:
      "Saring batas keras (durasi <= 6 jam dan biaya <= Rp7,0 jt): N1+N4 = 6 jam tetapi biaya Rp7,3 jt (GUGUR!); N1+N2 = 7 jam (GUGUR!). Yang lolos: N2+N3 = 4+2 = 6 jam, biaya 4,0+2,5 = Rp6,5 jt -> indeks 94+74 = 168 (TERTINGGI!); N3+N4 = 5 jam, Rp6,3 jt -> indeks 164; N1+N3 = 5 jam, Rp6,0 jt -> indeks 160; N3+N5 = 6 jam, Rp5,7 jt -> indeks 158. Jadi N2 dan N3 (Opsi C).",
    options: [
      { label: "A", content: "N1 dan N4 (176 indeks)", scoreWeight: 0 },
      { label: "B", content: "N3 dan N4 (164 indeks)", scoreWeight: 0 },
      { label: "C", content: "N2 dan N3 (168 indeks)", scoreWeight: 5 },
      { label: "D", content: "N1 dan N3 (160 indeks)", scoreWeight: 0 },
      { label: "E", content: "N3 dan N5 (158 indeks)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Kombinasi • Level: Sulit",
    content:
      "[TABEL-AKBAR-06] Perhatikan tabel Omzet dan Biaya Operasional 4 unit usaha BUMDes (dalam juta rupiah) berikut (Laba = Omzet - Biaya; Margin = Laba / Omzet). Evaluasi keempat pernyataan:\n(1) Laba bersih dalam rupiah tertinggi diperoleh Unit Wisata.\n(2) Margin laba tertinggi dicapai oleh Unit Kuliner.\n(3) Margin laba Unit Wisata sama dengan margin laba Unit Jasa.\n(4) Total laba bersih keempat unit melampaui 30% dari total omzet gabungan.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Hitung tiap unit: Tani (Laba 30, Margin 30/120 = 25%); Wisata (Laba 45 tertinggi, Margin 45/150 = 30%); Kuliner (Laba 28, Margin 28/80 = 35% tertinggi); Jasa (Laba 15, Margin 15/50 = 30%). Maka (1), (2), dan (3) BENAR. Total Omzet = 400 jt, Total Laba = 30+45+28+15 = 118 jt. Padahal 30% x 400 = 120 jt (118 < 120, margin gabungan 29,5%) -> (4) SALAH. Jadi (1), (2), dan (3) (Opsi D).",
    options: [
      { label: "A", content: "(1) dan (2) saja", scoreWeight: 0 },
      { label: "B", content: "(1), (2), dan (4)", scoreWeight: 0 },
      { label: "C", content: "(2), (3), dan (4)", scoreWeight: 0 },
      { label: "D", content: "(1), (2), dan (3)", scoreWeight: 5 },
      { label: "E", content: "Semua pernyataan benar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Optimal • Level: HOTS (Sangat Sulit)",
    content:
      "[TABEL-AKBAR-07] Laboratorium lingkungan ingin membeli kombinasi perangkat dari tabel berikut dengan 3 syarat: (a) Total harga <= Rp20 juta, (b) Total daya listrik <= 1.500 watt, dan (c) Wajib memuat minimal 1 perangkat kategori Analisis (A1 atau A2).\n\nKombinasi valid dengan total Skor Uji TERTINGGI adalah...",
    explanation:
      "Uji seluruh kombinasi kuat terhadap ketiga syarat: A1+A3+A5 = Rp21 juta (GUGUR > 20 juta!); A1+A4+A5 = 8+5+7 = Rp20 juta (<=20), daya 600+500+300 = 1.400W (<=1500), ada A1 (Analisis) -> skor 52+35+44 = 131 (TERTINGGI!); bandingkan dengan A1+A3+A4 (Rp19jt, 1500W, skor 125), A1+A2 (Rp19jt, 1300W, skor 120), dan A2+A5 (Rp18jt, 1000W, skor 112). Jadi A1, A4, dan A5 (Opsi B).",
    options: [
      { label: "A", content: "A1, A3, dan A5 (134 skor)", scoreWeight: 0 },
      { label: "B", content: "A1, A4, dan A5 (131 skor)", scoreWeight: 5 },
      { label: "C", content: "A1, A3, dan A4 (125 skor)", scoreWeight: 0 },
      { label: "D", content: "A1 dan A2 (120 skor)", scoreWeight: 0 },
      { label: "E", content: "A2 dan A5 (112 skor)", scoreWeight: 0 },
    ],
  },

  // ================= 8. FIGURAL: ANALOGI + SERIAL + PENALARAN MATRIKS 3x3 (4 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Figural Analogi • Level: Mudah",
    content:
      "[FIGURAL-AKBAR-01] Perhatikan analogi perubahan gambar berikut (Gambar 1 berubah menjadi Gambar 2, terapkan aturan yang sama pada Gambar 3). Gambar yang tepat mengisi tanda tanya (?) adalah...",
    explanation:
      "Aturan transformasi dari Gambar 1 (Segitiga Putih menghadap Atas) ke Gambar 2 (Segitiga Hitam menghadap Bawah) adalah: (1) inversi warna Putih -> Hitam, dan (2) rotasi 180 derajat. Terapkan pada Gambar 3 (Panah Putih menghadap Kanan 90°): berubah warna menjadi Hitam dan berputar 180° menjadi menghadap Kiri (270°) (Opsi C).",
    options: [
      { label: "A", content: "Panah Putih ke Kiri", scoreWeight: 0 },
      { label: "B", content: "Panah Hitam ke Kanan", scoreWeight: 0 },
      { label: "C", content: "Panah Hitam ke Kiri", scoreWeight: 5 },
      { label: "D", content: "Panah Hitam ke Atas", scoreWeight: 0 },
      { label: "E", content: "Panah Hitam ke Bawah", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Figural Serial • Level: Sedang",
    content:
      "[FIGURAL-AKBAR-02] Perhatikan deret empat gambar kuadran berikut yang memuat Lingkaran Hitam dan Bintang Merah. Tentukan gambar kelima yang tepat mengisi tanda tanya (?)...",
    explanation:
      "Lacak tiap elemen terpisah: (1) Lingkaran Hitam bergerak searah jarum jam (CW) 1 kuadran per langkah: Kiri-Atas -> Kanan-Atas -> Kanan-Bawah -> Kiri-Bawah -> kembali ke Kiri-Atas! (2) Bintang Merah bergantian diagonal: Kanan-Bawah -> Kiri-Atas -> Kanan-Bawah -> Kiri-Atas -> kembali ke Kanan-Bawah! Jadi gambar ke-5 adalah Lingkaran Hitam di Kiri-Atas dan Bintang Merah di Kanan-Bawah (Opsi E).",
    options: [
      { label: "A", content: "Hitam Kanan-Atas, Bintang Kanan-Bawah", scoreWeight: 0 },
      { label: "B", content: "Hitam Kiri-Atas, Bintang Kiri-Atas", scoreWeight: 0 },
      { label: "C", content: "Hitam Kiri-Bawah, Bintang Kanan-Bawah", scoreWeight: 0 },
      { label: "D", content: "Hitam Kiri-Atas, Bintang Kanan-Atas", scoreWeight: 0 },
      { label: "E", content: "Hitam Kiri-Atas, Bintang Kanan-Bawah", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: Sulit",
    content:
      "[FIGURAL-AKBAR-03] Perhatikan matriks pengurangan titik 3x3 berikut (Kolom 1 dikurangi Kolom 2 menghasilkan Kolom 3). Gambar pengisi tanda tanya (?) adalah...",
    explanation:
      "Pola per baris adalah jumlah titik Kolom 1 dikurangi jumlah titik Kolom 2 = Kolom 3. Baris 1: 6 - 2 = 4 titik; Baris 2: 5 - 3 = 2 titik. Maka Baris 3: 6 - 1 = 5 titik (Opsi A).",
    options: [
      { label: "A", content: "5 Titik", scoreWeight: 5 },
      { label: "B", content: "4 Titik", scoreWeight: 0 },
      { label: "C", content: "3 Titik", scoreWeight: 0 },
      { label: "D", content: "6 Titik", scoreWeight: 0 },
      { label: "E", content: "2 Titik", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: HOTS (Sangat Sulit)",
    content:
      "[FIGURAL-AKBAR-04] Perhatikan matriks superposisi XOR sisi bingkai 3x3 berikut: sisi yang muncul pada Kolom 1 dan Kolom 2 sekaligus akan HILANG di Kolom 3, sedangkan sisi yang hanya muncul di salah satunya tetap PERTAHANKAN. Gambar pengisi (?) adalah...",
    explanation:
      "Cek aturan XOR sisi per baris: Baris 1 {Atas, Kiri} XOR {Atas, Kanan} = {Kiri, Kanan} (Atas hilang). Baris 2 {Atas, Bawah, Kiri} XOR {Bawah, Kanan} = {Atas, Kiri, Kanan} (Bawah hilang). Baris 3 {Atas, Bawah, Kanan} XOR {Atas, Kiri, Kanan}: sisi Atas dan Kanan sama-sama muncul sehingga hilang, tersisa sisi Bawah dan Kiri (Opsi D).",
    options: [
      { label: "A", content: "Sisi Atas dan Kanan", scoreWeight: 0 },
      { label: "B", content: "Sisi Atas dan Bawah", scoreWeight: 0 },
      { label: "C", content: "Sisi Kiri dan Kanan", scoreWeight: 0 },
      { label: "D", content: "Sisi Bawah dan Kiri", scoreWeight: 5 },
      { label: "E", content: "Empat Sisi Lengkap", scoreWeight: 0 },
    ],
  },
];
