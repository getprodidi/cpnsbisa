export interface OptionSeed {
  label: "A" | "B" | "C" | "D" | "E";
  content: string;
  scoreWeight: number;
}

export interface QuestionSeed {
  topicSlug: string;
  content: string;
  explanation: string;
  sourceNote: string;
  options: OptionSeed[];
}

export const skdPaket1Questions: QuestionSeed[] = [
  // ================= TWK (10 SOAL) =================
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (UUD 1945)",
    content:
      "Ketentuan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara secara eksplisit tercantum dalam UUD NRI Tahun 1945 pada...",
    explanation:
      "Pasal 27 ayat (3) UUD NRI Tahun 1945 menyatakan secara tegas: 'Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.' Pengecoh paling umum adalah Pasal 30 ayat (1) yang mengatur usaha pertahanan dan keamanan negara.",
    options: [
      { label: "A", content: "Pasal 27 ayat (1)", scoreWeight: 0 },
      { label: "B", content: "Pasal 27 ayat (3)", scoreWeight: 5 },
      { label: "C", content: "Pasal 30 ayat (1)", scoreWeight: 0 },
      { label: "D", content: "Pasal 30 ayat (2)", scoreWeight: 0 },
      { label: "E", content: "Pasal 31 ayat (1)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Amandemen UUD 1945)",
    content:
      "Dalam empat kali perubahan UUD NRI Tahun 1945 oleh MPR (1999 sampai 2002), salah satu kesepakatan dasar yang disepakati seluruh fraksi adalah...",
    explanation:
      "Lima kesepakatan dasar MPR dalam amandemen UUD 1945 adalah: tidak mengubah Pembukaan UUD 1945, tetap mempertahankan NKRI, mempertegas sistem presidensial, memasukkan materi normatif Penjelasan ke dalam pasal, dan melakukan perubahan secara adendum.",
    options: [
      { label: "A", content: "Mengubah sistem pemerintahan presidensial menjadi parlementer", scoreWeight: 0 },
      { label: "B", content: "Menghapus naskah asli UUD 1945 dan menggantinya secara menyeluruh", scoreWeight: 0 },
      { label: "C", content: "Tidak mengubah Pembukaan UUD NRI Tahun 1945 dan tetap mempertahankan NKRI", scoreWeight: 5 },
      { label: "D", content: "Mengubah bentuk negara kesatuan menjadi negara serikat", scoreWeight: 0 },
      { label: "E", content: "Mempertahankan kedudukan MPR sebagai lembaga tertinggi negara di atas UUD", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi TWK BKN: Nasionalisme (Sejarah Pergerakan)",
    content:
      "Organisasi pergerakan nasional modern pertama di Indonesia yang berdiri pada 20 Mei 1908 atas gagasan dr. Wahidin Sudirohusodo dan diketuai dr. Soetomo adalah...",
    explanation:
      "Budi Utomo didirikan pada 20 Mei 1908 oleh para mahasiswa STOVIA yang dipimpin dr. Soetomo atas dorongan dr. Wahidin Sudirohusodo. Tanggal berdirinya diperingati sebagai Hari Kebangkitan Nasional.",
    options: [
      { label: "A", content: "Sarekat Dagang Islam", scoreWeight: 0 },
      { label: "B", content: "Indische Partij", scoreWeight: 0 },
      { label: "C", content: "Budi Utomo", scoreWeight: 5 },
      { label: "D", content: "Perhimpunan Indonesia", scoreWeight: 0 },
      { label: "E", content: "Partai Nasional Indonesia", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi TWK BKN: Nasionalisme (Sumpah Pemuda)",
    content:
      "Makna utama ikrar ketiga Sumpah Pemuda tanggal 28 Oktober 1928 yang berbunyi 'Kami putra dan putri Indonesia menjunjung bahasa persatuan, bahasa Indonesia' adalah...",
    explanation:
      "Pemilihan frasa 'menjunjung bahasa persatuan' (bukan 'mengaku berbahasa satu') menunjukkan penghargaan terhadap keberagaman bahasa daerah di nusantara sekaligus menempatkan bahasa Indonesia sebagai pemersatu antarbangsa daerah.",
    options: [
      { label: "A", content: "Menghapus penggunaan seluruh bahasa daerah di wilayah Indonesia", scoreWeight: 0 },
      { label: "B", content: "Menjadikan bahasa Indonesia sebagai pemersatu tanpa menghilangkan eksistensi bahasa daerah", scoreWeight: 5 },
      { label: "C", content: "Mewajibkan penggunaan bahasa Melayu klasik dalam pemerintahan kolonial", scoreWeight: 0 },
      { label: "D", content: "Melarang pelajar Indonesia mempelajari bahasa asing di sekolah", scoreWeight: 0 },
      { label: "E", content: "Menetapkan bahasa Indonesia sebagai satu-satunya bahasa resmi di Asia Tenggara", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi TWK BKN: Integritas ASN (UU Tipikor)",
    content:
      "Seorang panitia pengadaan barang di instansi pemerintah menolak hadiah berupa voucher menginap dari salah satu peserta tender agar keputusan pemenang tetap objektif. Tindakan tersebut merupakan penerapan nilai integritas...",
    explanation:
      "Menolak gratifikasi yang berhubungan dengan jabatan dan berlawanan dengan kewajiban merupakan perwujudan nilai jujur, adil, dan anti-korupsi untuk mencegah konflik kepentingan sesuai UU No. 20 Tahun 2001.",
    options: [
      { label: "A", content: "Kesederhanaan dalam gaya hidup", scoreWeight: 0 },
      { label: "B", content: "Kemandirian dalam menyelesaikan pekerjaan", scoreWeight: 0 },
      { label: "C", content: "Kejujuran, keadilan, dan pencegahan konflik kepentingan", scoreWeight: 5 },
      { label: "D", content: "Kepedulian sosial terhadap masyarakat sekitar", scoreWeight: 0 },
      { label: "E", content: "Kerja keras dalam mengejar target serapan anggaran", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi TWK BKN: Integritas & Netralitas ASN (UU No. 20/2023)",
    content:
      "Berdasarkan UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara, asas netralitas mewajibkan setiap pegawai ASN untuk...",
    explanation:
      "Asas netralitas dalam UU ASN menegaskan bahwa setiap pegawai ASN tidak berpihak dari segala bentuk pengaruh manapun dan tidak memihak kepada kepentingan lain di luar kepentingan bangsa dan negara.",
    options: [
      { label: "A", content: "Tidak menggunakan hak pilih pada saat pemungutan suara pemilu", scoreWeight: 0 },
      { label: "B", content: "Tidak berpihak dari segala bentuk pengaruh dan kepentingan politik praktis", scoreWeight: 5 },
      { label: "C", content: "Menolak seluruh penugasan di daerah pemilihan saat tahun politik", scoreWeight: 0 },
      { label: "D", content: "Menjadi anggota pasif partai politik tanpa menduduki jabatan struktural", scoreWeight: 0 },
      { label: "E", content: "Membatasi layanan publik hanya untuk warga non-partai", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bela Negara (UU No. 23/2019)",
    content:
      "Sebagai seorang ASN di era informasi digital, langkah yang paling tepat mencerminkan keikutsertaan bela negara menghadapi ancaman nonmiliter berupa disinformasi (hoaks) yang memecah belah masyarakat adalah...",
    explanation:
      "Ancaman nonmiliter seperti hoaks dan provokasi SARA dihadapi melalui literasi digital, verifikasi fakta sebelum menyebarkan informasi, dan penyampaian informasi resmi yang menyejukkan untuk menjaga keutuhan bangsa.",
    options: [
      { label: "A", content: "Menghapus seluruh akun media sosial agar tidak terpapar informasi apa pun", scoreWeight: 0 },
      { label: "B", content: "Meneruskan pesan berantai yang terlihat penting agar masyarakat cepat waspada", scoreWeight: 0 },
      { label: "C", content: "Memverifikasi kebenaran informasi dan mengedukasi lingkungan sekitar dengan sumber resmi", scoreWeight: 5 },
      { label: "D", content: "Membalas komentar provokatif dengan perdebatan keras di media sosial", scoreWeight: 0 },
      { label: "E", content: "Membiarkan hoaks beredar karena penanganannya hanya tugas kepolisian", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Pengamalan Pancasila)",
    content:
      "Pemerintah daerah menyelenggarakan musyawarah perencanaan pembangunan (Musrenbang) yang melibatkan tokoh masyarakat, akademisi, dan warga desa untuk menentukan prioritas anggaran infrastruktur. Praktik tersebut mencerminkan pengamalan Pancasila terutama sila...",
    explanation:
      "Pengambilan keputusan bersama melalui musyawarah mufakat yang mengutamakan kepentingan umum merupakan wujud langsung Sila ke-4: Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan.",
    options: [
      { label: "A", content: "Sila Pertama", scoreWeight: 0 },
      { label: "B", content: "Sila Kedua", scoreWeight: 0 },
      { label: "C", content: "Sila Ketiga", scoreWeight: 0 },
      { label: "D", content: "Sila Keempat", scoreWeight: 5 },
      { label: "E", content: "Sila Kelima", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (EYD V & KBBI)",
    content:
      "Manakah kelompok kata berikut yang seluruhnya ditulis secara BAKU sesuai KBBI dan EYD Edisi V?",
    explanation:
      "Bentuk baku menurut KBBI: praktik (bukan praktek), risiko (bukan resiko), analisis (bukan analisa), dan sistem (bukan sistim). Pada opsi lain terdapat bentuk tidak baku seperti apotik, ijasah, aktifitas, dan nasehat.",
    options: [
      { label: "A", content: "praktek, risiko, analisa, sistem", scoreWeight: 0 },
      { label: "B", content: "praktik, resiko, analisis, sistim", scoreWeight: 0 },
      { label: "C", content: "praktik, risiko, analisis, sistem", scoreWeight: 5 },
      { label: "D", content: "apotik, ijasah, nasihat, teknik", scoreWeight: 0 },
      { label: "E", content: "aktifitas, antri, nasehat, ijazah", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Kalimat Efektif)",
    content: "Manakah kalimat berikut yang merupakan kalimat efektif?",
    explanation:
      "Opsi D memiliki subjek yang jelas ('Peserta seleksi CPNS'), predikat aktif ('wajib membawa'), dan bebas dari pemborosan kata. Opsi A dan B kehilangan subjek karena preposisi 'Bagi'/'Dalam', opsi C pleonasme ('para hadirin sekalian'), dan opsi E tidak hemat ('agar supaya').",
    options: [
      { label: "A", content: "Bagi peserta seleksi CPNS wajib membawa kartu ujian asli.", scoreWeight: 0 },
      { label: "B", content: "Dalam rapat koordinasi kemarin membahas rencana evaluasi layanan.", scoreWeight: 0 },
      { label: "C", content: "Para hadirin sekalian dimohon berdiri sejenak.", scoreWeight: 0 },
      { label: "D", content: "Peserta seleksi CPNS wajib membawa kartu ujian asli dan KTP.", scoreWeight: 5 },
      { label: "E", content: "Latihan rutin diperlukan agar supaya nilai SKD meningkat.", scoreWeight: 0 },
    ],
  },

  // ================= TIU (10 SOAL) =================
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi",
    content: "KOMPONIS : SIMFONI = SUTRADARA : ...",
    explanation:
      "Hubungan kata adalah 'profesi pencipta : karya yang dihasilkan'. Komponis menciptakan simfoni, sebagaimana sutradara menghasilkan karya berupa film.",
    options: [
      { label: "A", content: "Panggung", scoreWeight: 0 },
      { label: "B", content: "Film", scoreWeight: 5 },
      { label: "C", content: "Kamera", scoreWeight: 0 },
      { label: "D", content: "Bioskop", scoreWeight: 0 },
      { label: "E", content: "Penonton", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme Kuantor",
    content:
      "Semua ASN wajib menjunjung tinggi netralitas pemilu. Sebagian warga Kecamatan Melati adalah ASN. Kesimpulan yang paling tepat adalah...",
    explanation:
      "Premis 1: Semua A adalah B. Premis 2: Sebagian C adalah A. Berdasarkan kaidah silogisme kategoris, kesimpulan yang sah adalah 'Sebagian C adalah B', yaitu sebagian warga Kecamatan Melati wajib menjunjung tinggi netralitas pemilu.",
    options: [
      { label: "A", content: "Semua warga Kecamatan Melati adalah ASN.", scoreWeight: 0 },
      { label: "B", content: "Semua warga Kecamatan Melati wajib menjunjung tinggi netralitas pemilu.", scoreWeight: 0 },
      { label: "C", content: "Sebagian warga Kecamatan Melati wajib menjunjung tinggi netralitas pemilu.", scoreWeight: 5 },
      { label: "D", content: "Tidak ada warga Kecamatan Melati yang merupakan ASN.", scoreWeight: 0 },
      { label: "E", content: "Sebagian ASN tidak wajib menjunjung tinggi netralitas pemilu.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Modus Tollens & De Morgan)",
    content:
      "Jika peserta memenuhi nilai ambang batas TWK, TIU, dan TKP, maka peserta lulus SKD. Raka tidak lulus SKD. Kesimpulan yang sah adalah...",
    explanation:
      "Dengan Modus Tollens, jika (A dan B dan C) -> Lulus, dan Tidak Lulus terjadi, maka negasinya ~(A dan B dan C). Menurut Hukum De Morgan, negasi konjungsi adalah disjungsi: Raka tidak memenuhi nilai ambang batas TWK, TIU, ATAU TKP (minimal salah satu tidak terpenuhi).",
    options: [
      { label: "A", content: "Raka tidak memenuhi nilai ambang batas ketiga subtes sekaligus.", scoreWeight: 0 },
      { label: "B", content: "Raka tidak memenuhi nilai ambang batas TWK, TIU, atau TKP.", scoreWeight: 5 },
      { label: "C", content: "Raka hanya gagal pada subtes TIU saja.", scoreWeight: 0 },
      { label: "D", content: "Raka tidak mengikuti ujian SKD sampai selesai.", scoreWeight: 0 },
      { label: "E", content: "Raka memenuhi nilai ambang batas TWK dan TIU, tetapi lulus SKB.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Urutan",
    content:
      "Lima peserta (Ani, Budi, Citra, Dedi, dan Eka) mengikuti simulasi SKD. Skor Ani lebih tinggi dari Budi, tetapi lebih rendah dari Citra. Skor Dedi lebih tinggi dari Eka, tetapi lebih rendah dari Budi. Peserta yang menempati peringkat kedua tertinggi adalah...",
    explanation:
      "Dari premis pertama: Citra > Ani > Budi. Dari premis kedua: Budi > Dedi > Eka. Digabungkan menjadi urutan tunggal: Citra (1) > Ani (2) > Budi (3) > Dedi (4) > Eka (5). Maka peringkat kedua tertinggi adalah Ani.",
    options: [
      { label: "A", content: "Citra", scoreWeight: 0 },
      { label: "B", content: "Ani", scoreWeight: 5 },
      { label: "C", content: "Budi", scoreWeight: 0 },
      { label: "D", content: "Dedi", scoreWeight: 0 },
      { label: "E", content: "Eka", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Tingkat Dua",
    content: "Tentukan bilangan selanjutnya pada deret berikut: 4, 7, 12, 19, 28, ...",
    explanation:
      "Pola selisih antar suku berurutan bertambah 2 setiap langkah: 7-4 = +3, 12-7 = +5, 19-12 = +7, 28-19 = +9. Maka selisih berikutnya adalah +11, sehingga 28 + 11 = 39.",
    options: [
      { label: "A", content: "35", scoreWeight: 0 },
      { label: "B", content: "37", scoreWeight: 0 },
      { label: "C", content: "39", scoreWeight: 5 },
      { label: "D", content: "41", scoreWeight: 0 },
      { label: "E", content: "43", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Dua Larik",
    content: "Tentukan bilangan selanjutnya pada deret berikut: 2, 5, 4, 10, 8, 15, 16, ...",
    explanation:
      "Deret ini terdiri dari dua larik berselang-seling. Larik ganjil (suku 1, 3, 5, 7): 2, 4, 8, 16 (pola x2). Larik genap (suku 2, 4, 6, 8): 5, 10, 15, ... (pola +5). Maka suku ke-8 adalah 15 + 5 = 20.",
    options: [
      { label: "A", content: "18", scoreWeight: 0 },
      { label: "B", content: "20", scoreWeight: 5 },
      { label: "C", content: "24", scoreWeight: 0 },
      { label: "D", content: "25", scoreWeight: 0 },
      { label: "E", content: "32", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Berhitung Pecahan Istimewa",
    content: "Hasil dari 37,5% x 480 + 1/4 x 120 adalah...",
    explanation:
      "Gunakan konversi pecahan istimewa: 37,5% = 3/8. Maka (3/8 x 480) = 3 x 60 = 180. Lalu (1/4 x 120) = 30. Jadi totalnya 180 + 30 = 210.",
    options: [
      { label: "A", content: "190", scoreWeight: 0 },
      { label: "B", content: "200", scoreWeight: 0 },
      { label: "C", content: "210", scoreWeight: 5 },
      { label: "D", content: "220", scoreWeight: 0 },
      { label: "E", content: "240", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Berbalik Nilai",
    content:
      "Suatu proyek renovasi ruang pelayanan direncanakan selesai dalam 24 hari oleh 15 pekerja. Jika proyek tersebut harus selesai dalam 18 hari, berapa jumlah TAMBAHAN pekerja yang dibutuhkan?",
    explanation:
      "Ini perbandingan berbalik nilai (hari berkurang, pekerja bertambah). Total beban kerja = 24 x 15 = 360 orang-hari. Untuk 18 hari dibutuhkan 360 / 18 = 20 pekerja. Karena ditanyakan TAMBAHAN pekerja: 20 - 15 = 5 orang.",
    options: [
      { label: "A", content: "3 orang", scoreWeight: 0 },
      { label: "B", content: "5 orang", scoreWeight: 5 },
      { label: "C", content: "6 orang", scoreWeight: 0 },
      { label: "D", content: "10 orang", scoreWeight: 0 },
      { label: "E", content: "20 orang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Soal Cerita Jarak Kecepatan Waktu",
    content:
      "Kota A dan Kota B berjarak 270 km. Mobil P berangkat dari A menuju B pukul 08.00 dengan kecepatan rata-rata 50 km/jam. Pada waktu yang sama, Mobil Q berangkat dari B menuju A dengan kecepatan rata-rata 40 km/jam. Pada pukul berapa kedua mobil berpapasan?",
    explanation:
      "Karena berangkat bersamaan dari arah berlawanan, kecepatan gabungannya adalah 50 + 40 = 90 km/jam. Waktu berpapasan = 270 km / 90 km/jam = 3 jam. Jadi keduanya berpapasan pukul 08.00 + 3 jam = 11.00.",
    options: [
      { label: "A", content: "10.00", scoreWeight: 0 },
      { label: "B", content: "10.30", scoreWeight: 0 },
      { label: "C", content: "11.00", scoreWeight: 5 },
      { label: "D", content: "11.30", scoreWeight: 0 },
      { label: "E", content: "12.00", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Diketahui X = 25% dari 64 dan Y = 1/3 dari 54. Hubungan yang benar antara X dan Y adalah...",
    explanation:
      "Hitung masing-masing nilai: X = 1/4 x 64 = 16. Y = 1/3 x 54 = 18. Karena 16 lebih kecil dari 18, hubungan yang tepat adalah X < Y.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 0 },
      { label: "B", content: "X < Y", scoreWeight: 5 },
      { label: "C", content: "X = Y", scoreWeight: 0 },
      { label: "D", content: "2X = Y", scoreWeight: 0 },
      { label: "E", content: "Hubungan X dan Y tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },

  // ================= TKP (10 SOAL: BOBOT 1..5) =================
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi TKP BKN: Pelayanan Publik",
    content:
      "Sepuluh menit sebelum jam loket tutup, seorang warga lanjut usia datang dari kecamatan jauh untuk mengurus dokumen kependudukan, namun satu lembar fotokopi persyaratannya tertinggal. Sikap Anda sebagai petugas loket adalah...",
    explanation:
      "Opsi B (5) menunjukkan empati tinggi dan solusi konkret membantu masyarakat tanpa melanggar kelengkapan SOP. Opsi C (4) tetap membantu namun merepotkan lansia keluar mencari fotokopi. Opsi D (2) melanggar SOP. Opsi A (1) kaku dan minim empati.",
    options: [
      { label: "A", content: "Memintanya pulang dan kembali lagi besok pagi sesuai jam operasional loket.", scoreWeight: 1 },
      { label: "B", content: "Menjelaskan kekurangan berkas dengan ramah lalu membantu memfotokopikan di kantor agar layanannya tuntas hari itu.", scoreWeight: 5 },
      { label: "C", content: "Menjelaskan berkas yang kurang dan mengarahkannya ke tempat fotokopi terdekat sambil menunggunya.", scoreWeight: 4 },
      { label: "D", content: "Menerima pengajuan tanpa fotokopi kelengkapan agar lansia tersebut cepat pulang.", scoreWeight: 2 },
      { label: "E", content: "Mengalihkan warga tersebut ke loket rekan lain yang belum menutup komputer.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi TKP BKN: Pelayanan Publik (Penanganan Keluhan)",
    content:
      "Seorang pemohon layanan memprotes dengan nada tinggi di ruang tunggu karena antrean berjalan lambat akibat gangguan jaringan pusat. Tindakan paling tepat yang Anda lakukan adalah...",
    explanation:
      "Opsi C (5) menggabungkan ketenangan, empati, transparansi penyebab kendala, dan informasi estimasi tindak lanjut yang menenangkan seluruh ruang tunggu. Opsi A (1) konfrontatif dan memperkeruh suasana.",
    options: [
      { label: "A", content: "Membalas dengan suara tegas agar pemohon tersebut menghormati petugas.", scoreWeight: 1 },
      { label: "B", content: "Diam saja dan fokus menunggu jaringan pulih kembali.", scoreWeight: 2 },
      { label: "C", content: "Menenangkan pemohon dengan ramah, menjelaskan gangguan sistem secara transparan, dan menyampaikan langkah penanganan sementara.", scoreWeight: 5 },
      { label: "D", content: "Langsung memanggil petugas keamanan untuk membawa pemohon keluar ruangan.", scoreWeight: 3 },
      { label: "E", content: "Meminta maaf singkat lalu menyarankan pemohon mengurus dokumennya minggu depan.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi TKP BKN: Jejaring Kerja",
    content:
      "Anda baru dipindahkan ke bidang kerja baru dan ditunjuk menjadi anggota tim penyusunan laporan lintas instansi, padahal Anda belum mengenal anggota tim lain. Langkah awal yang Anda lakukan adalah...",
    explanation:
      "Opsi D (5) menunjukkan inisiatif tinggi membangun komunikasi kolaboratif sekaligus langsung memetakan peran dan target kerja. Opsi B (4) baik secara sosial namun belum menyentuh penyelarasan tugas.",
    options: [
      { label: "A", content: "Menunggu ketua tim membagikan tugas terlebih dahulu baru mulai berkomunikasi.", scoreWeight: 3 },
      { label: "B", content: "Memperkenalkan diri secara ramah kepada seluruh anggota tim di pertemuan pertama.", scoreWeight: 4 },
      { label: "C", content: "Bekerja sendiri menyelesaikan bagian yang saya pahami agar tidak merepotkan orang lain.", scoreWeight: 1 },
      { label: "D", content: "Proaktif memperkenalkan diri, menyelaraskan pembagian peran, dan membuka kanal komunikasi rutin bersama tim.", scoreWeight: 5 },
      { label: "E", content: "Meminta atasan memindahkan saya kembali ke bidang lama yang sudah akrab.", scoreWeight: 2 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi TKP BKN: Jejaring Kerja (Resolusi Konflik)",
    content:
      "Dua rekan dalam tim kerja Anda berselisih paham mengenai metode pengolahan data sehingga progres pekerjaan terhambat dua hari. Sikap Anda sebagai sesama anggota tim adalah...",
    explanation:
      "Opsi A (5) bersikap netral, solutif, dan mengembalikan fokus diskusi pada tujuan organisasi berbasis data/keunggulan metode. Opsi E (1) pasif dan membiarkan target tim gagal.",
    options: [
      { label: "A", content: "Memfasilitasi diskusi objektif untuk membandingkan kelebihan kedua metode sesuai kebutuhan target laporan.", scoreWeight: 5 },
      { label: "B", content: "Mendukung rekan yang paling senior agar perdebatan cepat berakhir.", scoreWeight: 2 },
      { label: "C", content: "Langsung melaporkan keduanya ke atasan agar diberi sanksi.", scoreWeight: 3 },
      { label: "D", content: "Mengajak keduanya berdamai dan membagi data menjadi dua versi berbeda.", scoreWeight: 4 },
      { label: "E", content: "Tidak ikut campur karena itu urusan pribadi mereka berdua.", scoreWeight: 1 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi TKP BKN: Sosial Budaya",
    content:
      "Anda ditempatkan di kantor cabang daerah yang memiliki adat istiadat dan bahasa daerah berbeda dari daerah asal Anda. Sebagian warga merasa lebih nyaman berdialog dengan bahasa setempat. Sikap Anda adalah...",
    explanation:
      "Opsi E (5) mencerminkan adaptasi aktif, rasa hormat pada budaya lokal, serta tetap menjaga standar pelayanan resmi. Opsi B (4) positif namun masih pasif bergantung pada rekan.",
    options: [
      { label: "A", content: "Mewajibkan seluruh warga menggunakan bahasa Indonesia baku tanpa kompromi.", scoreWeight: 2 },
      { label: "B", content: "Meminta rekan asli daerah tersebut menerjemahkan setiap kali ada warga datang.", scoreWeight: 4 },
      { label: "C", content: "Mengajukan mutasi ke daerah asal karena terkendala komunikasi.", scoreWeight: 1 },
      { label: "D", content: "Berusaha menebak maksud warga sambil tetap tersenyum ramah.", scoreWeight: 3 },
      { label: "E", content: "Aktif mempelajari kosakata dasar dan tata krama setempat sambil berkolaborasi dengan rekan lokal agar pelayanan berjalan hangat.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi TKP BKN: Teknologi Informasi dan Komunikasi",
    content:
      "Instansi Anda meluncurkan aplikasi persuratan elektronik baru untuk menggantikan disposisi kertas, tetapi beberapa pegawai senior kesulitan mengoperasikannya sehingga surat masuk menumpuk. Sikap Anda adalah...",
    explanation:
      "Opsi D (5) menunjukkan penguasaan TIK disertai kepedulian kolaboratif membuat solusi praktis (panduan + pendampingan langsung). Opsi C (4) baik tetapi butuh waktu lama menunggu pelatihan resmi.",
    options: [
      { label: "A", content: "Fokus mengerjakan tugas sendiri karena setiap pegawai bertanggung jawab atas kemampuannya.", scoreWeight: 1 },
      { label: "B", content: "Mengusulkan kembali ke sistem kertas sampai semua pegawai siap.", scoreWeight: 2 },
      { label: "C", content: "Menyarankan bagian SDM menjadwalkan pelatihan resmi bulan depan.", scoreWeight: 4 },
      { label: "D", content: "Menyusun panduan ringkas bergambar dan meluangkan waktu mendampingi rekan senior mempraktikkan alur aplikasi.", scoreWeight: 5 },
      { label: "E", content: "Membantu hanya jika ada rekan senior yang meminta tolong secara langsung.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi TKP BKN: TIK (Keamanan Informasi)",
    content:
      "Anda menerima email yang mengaku dari bagian kepegawaian meminta Anda mengklik tautan eksternal dan memasukkan kata sandi akun kepegawaian untuk pemutakhiran data mendadak. Tindakan Anda adalah...",
    explanation:
      "Opsi B (5) mencegah insiden phishing secara menyeluruh: tidak mengklik tautan, memverifikasi lewat kanal resmi, dan melapor ke tim IT agar pegawai lain terlindungi.",
    options: [
      { label: "A", content: "Segera mengisi data di tautan tersebut agar tidak terkena sanksi administrasi.", scoreWeight: 1 },
      { label: "B", content: "Tidak mengklik tautan, memverifikasi ke bagian kepegawaian melalui kontak resmi, dan melaporkan indikasi phishing ke tim IT.", scoreWeight: 5 },
      { label: "C", content: "Menghapus email tersebut tanpa memberi tahu siapa pun.", scoreWeight: 4 },
      { label: "D", content: "Meneruskan email tersebut ke grup kantor untuk menanyakan apakah ada yang sudah mengisi.", scoreWeight: 2 },
      { label: "E", content: "Mengklik tautannya dulu untuk melihat tampilannya sebelum memutuskan mengisi data.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi TKP BKN: Profesionalisme",
    content:
      "Menjelang batas akhir penyerahan laporan kinerja triwulan, Anda menyadari terdapat kekeliruan input angka pada data yang sudah Anda kirim ke atasan satu jam sebelumnya. Langkah yang Anda ambil adalah...",
    explanation:
      "Opsi C (5) menunjukkan akuntabilitas dan tanggung jawab penuh: segera mengakui kekeliruan, datang dengan data revisi yang sudah diperbaiki, dan mencegah kesalahan masuk ke keputusan pimpinan.",
    options: [
      { label: "A", content: "Membiarkannya dengan harapan atasan tidak menyadari selisih angka kecil tersebut.", scoreWeight: 1 },
      { label: "B", content: "Menunggu atasan menegur terlebih dahulu baru menjelaskan alasannya.", scoreWeight: 2 },
      { label: "C", content: "Segera melapor kepada atasan mengenai kekeliruan tersebut sekaligus menyerahkan dokumen perbaikan yang sudah diverifikasi ulang.", scoreWeight: 5 },
      { label: "D", content: "Meminta maaf kepada atasan lalu menjanjikan perbaikan pada laporan triwulan berikutnya.", scoreWeight: 3 },
      { label: "E", content: "Mengirim ulang file revisi secara diam-diam tanpa menjelaskan bagian yang diubah.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi TKP BKN: Anti Radikalisme",
    content:
      "Di grup percakapan informal antarpegawai, seorang rekan menyebarkan artikel provokatif yang menyudutkan kelompok agama tertentu dan mengajak menolak aturan seragam resmi instansi. Sikap Anda adalah...",
    explanation:
      "Opsi E (5) tegas, beradab, menjaga kerukunan ruang kerja, mengingatkan kode etik ASN secara konstruktif, dan siap menempuh jalur pembinaan atasan jika berulang.",
    options: [
      { label: "A", content: "Ikut berkomentar keras agar rekan tersebut malu di depan anggota grup lain.", scoreWeight: 2 },
      { label: "B", content: "Keluar dari grup percakapan tanpa memberi tanggapan apa pun.", scoreWeight: 3 },
      { label: "C", content: "Menyukai unggahan tersebut untuk menjaga perasaan rekan kerja.", scoreWeight: 1 },
      { label: "D", content: "Mengabaikannya karena grup tersebut bersifat informal di luar jam dinas.", scoreWeight: 4 },
      { label: "E", content: "Mengingatkan dengan santun agar grup tetap menjaga toleransi serta kode etik ASN, dan melaporkan ke atasan bila ajakan intoleran terus berlanjut.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi TKP BKN: Anti Radikalisme",
    content:
      "Saat bertugas di unit pelayanan, Anda mengetahui ada oknum yang mencoba menempelkan selebaran berisi ajakan menolak dasar negara Pancasila di papan pengumuman kantor. Tindakan Anda adalah...",
    explanation:
      "Opsi B (5) bertindak cepat mengamankan lingkungan instansi secara tertib, mendokumentasikan bukti, dan melaporkan sesuai prosedur keamanan instansi tanpa main hakim sendiri.",
    options: [
      { label: "A", content: "Membiarkannya karena menganggap hal tersebut bagian dari kebebasan berekspresi.", scoreWeight: 1 },
      { label: "B", content: "Segera mengamankan selebaran tersebut, mendokumentasikan kejadian, dan melaporkannya kepada pimpinan serta petugas keamanan instansi.", scoreWeight: 5 },
      { label: "C", content: "Memfoto selebaran lalu menyebarkannya di media sosial pribadi agar viral.", scoreWeight: 2 },
      { label: "D", content: "Mencabut selebaran lalu membuangnya ke tempat sampah tanpa melapor ke pimpinan.", scoreWeight: 4 },
      { label: "E", content: "Menunggu petugas kebersihan melihat dan menurunkannya pada sore hari.", scoreWeight: 3 },
    ],
  },
];

export const tiuDrillQuestions: QuestionSeed[] = [
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi",
    content: "ARSITEK : BANGUNAN = KARTOGRAFER : ...",
    explanation:
      "Arsitek adalah profesi yang merancang bangunan, sedangkan kartografer adalah ahli yang membuat peta.",
    options: [
      { label: "A", content: "Kompas", scoreWeight: 0 },
      { label: "B", content: "Peta", scoreWeight: 5 },
      { label: "C", content: "Gunung", scoreWeight: 0 },
      { label: "D", content: "Satelit", scoreWeight: 0 },
      { label: "E", content: "Bumi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme Negatif",
    content:
      "Semua buku di rak A adalah buku sejarah. Tidak ada buku sejarah yang ditulis oleh Dito. Kesimpulan yang sah adalah...",
    explanation:
      "Jika seluruh isi rak A merupakan himpunan bagian dari buku sejarah, dan tidak ada satu pun buku sejarah yang ditulis Dito, maka pasti tidak ada buku di rak A yang ditulis oleh Dito.",
    options: [
      { label: "A", content: "Sebagian buku di rak A ditulis oleh Dito.", scoreWeight: 0 },
      { label: "B", content: "Dito hanya menulis buku di rak A.", scoreWeight: 0 },
      { label: "C", content: "Tidak ada buku di rak A yang ditulis oleh Dito.", scoreWeight: 5 },
      { label: "D", content: "Semua buku karya Dito adalah buku sejarah.", scoreWeight: 0 },
      { label: "E", content: "Semua buku sejarah berada di rak A.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Posisi Duduk",
    content:
      "Empat peserta rapat (P, Q, R, dan S) duduk menghadap ke tengah pada sebuah meja bundar. P duduk tepat berhadapan dengan R, sedangkan Q duduk di sebelah kanan P. Posisi duduk S adalah...",
    explanation:
      "Pada meja bundar 4 kursi: jika P di selatan maka R di utara (berhadapan). Kanan P adalah timur (Q). Tersisa satu kursi di barat (sebelah kiri P), yang sekaligus tepat berhadapan dengan Q. Jadi S duduk berhadapan dengan Q dan di sebelah kiri P.",
    options: [
      { label: "A", content: "Berhadapan dengan P", scoreWeight: 0 },
      { label: "B", content: "Di sebelah kanan P", scoreWeight: 0 },
      { label: "C", content: "Berhadapan dengan Q dan di sebelah kiri P", scoreWeight: 5 },
      { label: "D", content: "Di antara P dan Q", scoreWeight: 0 },
      { label: "E", content: "Berhadapan dengan R", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Aljabar",
    content: "Nilai dari 85^2 - 15^2 adalah...",
    explanation:
      "Gunakan identitas selisih dua kuadrat: a^2 - b^2 = (a + b)(a - b). Maka (85 + 15)(85 - 15) = 100 x 70 = 7.000.",
    options: [
      { label: "A", content: "4.900", scoreWeight: 0 },
      { label: "B", content: "6.400", scoreWeight: 0 },
      { label: "C", content: "7.000", scoreWeight: 5 },
      { label: "D", content: "7.225", scoreWeight: 0 },
      { label: "E", content: "7.500", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Deret Fibonacci",
    content: "Tentukan bilangan berikutnya pada barisan: 2, 3, 5, 8, 13, 21, ...",
    explanation:
      "Pola Fibonacci: setiap suku merupakan jumlah dari dua suku sebelumnya (2+3=5, 3+5=8, 5+8=13, 8+13=21). Maka suku berikutnya adalah 13 + 21 = 34.",
    options: [
      { label: "A", content: "29", scoreWeight: 0 },
      { label: "B", content: "31", scoreWeight: 0 },
      { label: "C", content: "33", scoreWeight: 0 },
      { label: "D", content: "34", scoreWeight: 5 },
      { label: "E", content: "36", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Deret Huruf",
    content: "Huruf berikutnya pada barisan A, C, F, J, O, ... adalah...",
    explanation:
      "Ubah huruf ke urutan alfabet: A(1), C(3), F(6), J(10), O(15). Selisihnya bertambah teratur: +2, +3, +4, +5. Maka berikutnya +6: 15 + 6 = 21, yaitu huruf U.",
    options: [
      { label: "A", content: "S", scoreWeight: 0 },
      { label: "B", content: "T", scoreWeight: 0 },
      { label: "C", content: "U", scoreWeight: 5 },
      { label: "D", content: "V", scoreWeight: 0 },
      { label: "E", content: "W", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Aritmetika Sosial",
    content:
      "Sebuah koperasi membeli buku modul seharga Rp80.000 per eksemplar dan menjualnya kembali dengan keuntungan 15%. Harga jual buku tersebut adalah...",
    explanation:
      "Besar keuntungan = 15% x Rp80.000 = Rp12.000. Harga jual = Rp80.000 + Rp12.000 = Rp92.000.",
    options: [
      { label: "A", content: "Rp88.000", scoreWeight: 0 },
      { label: "B", content: "Rp90.000", scoreWeight: 0 },
      { label: "C", content: "Rp92.000", scoreWeight: 5 },
      { label: "D", content: "Rp94.000", scoreWeight: 0 },
      { label: "E", content: "Rp95.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Senilai",
    content:
      "Sebuah mesin cetak mampu mencetak 180 lembar dokumen dalam waktu 6 menit. Pada kecepatan yang sama, berapa lembar dokumen yang dapat dicetak dalam 15 menit?",
    explanation:
      "Kecepatan mesin = 180 / 6 = 30 lembar per menit. Dalam 15 menit, hasil cetaknya = 30 x 15 = 450 lembar.",
    options: [
      { label: "A", content: "360 lembar", scoreWeight: 0 },
      { label: "B", content: "420 lembar", scoreWeight: 0 },
      { label: "C", content: "450 lembar", scoreWeight: 5 },
      { label: "D", content: "480 lembar", scoreWeight: 0 },
      { label: "E", content: "540 lembar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Statistika Rata-rata",
    content:
      "Rata-rata skor latihan 4 peserta adalah 75. Setelah 1 peserta baru bergabung, rata-rata skor kelima peserta tersebut menjadi 78. Skor peserta baru tersebut adalah...",
    explanation:
      "Jumlah nilai 4 peserta = 4 x 75 = 300. Jumlah nilai 5 peserta = 5 x 78 = 390. Maka nilai peserta baru = 390 - 300 = 90.",
    options: [
      { label: "A", content: "84", scoreWeight: 0 },
      { label: "B", content: "86", scoreWeight: 0 },
      { label: "C", content: "88", scoreWeight: 0 },
      { label: "D", content: "90", scoreWeight: 5 },
      { label: "E", content: "92", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Jika P = 2/5 + 3/10 dan Q = 0,7, maka hubungan yang tepat antara P dan Q adalah...",
    explanation:
      "Samakan penyebut: 2/5 = 4/10. Maka P = 4/10 + 3/10 = 7/10 = 0,7. Karena Q = 0,7, maka P = Q.",
    options: [
      { label: "A", content: "P > Q", scoreWeight: 0 },
      { label: "B", content: "P < Q", scoreWeight: 0 },
      { label: "C", content: "P = Q", scoreWeight: 5 },
      { label: "D", content: "P = 2Q", scoreWeight: 0 },
      { label: "E", content: "Hubungan P dan Q tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
];
