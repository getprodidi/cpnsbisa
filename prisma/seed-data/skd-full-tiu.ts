import { QuestionSeed } from "./skd-questions";

export const skdFullTiuQuestions: QuestionSeed[] = [
  // ===== ANALOGI (7 SOAL) =====
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi",
    content: "NELAYAN : JARING = PENJAHIT : ...",
    explanation:
      "Hubungan kata adalah 'profesi : alat kerja utama'. Nelayan menggunakan jaring untuk bekerja, sebagaimana penjahit menggunakan jarum.",
    options: [
      { label: "A", content: "Baju", scoreWeight: 0 },
      { label: "B", content: "Jarum", scoreWeight: 5 },
      { label: "C", content: "Kain", scoreWeight: 0 },
      { label: "D", content: "Butik", scoreWeight: 0 },
      { label: "E", content: "Kancing", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi",
    content: "TERMOMETER : SUHU = BAROMETER : ...",
    explanation:
      "Hubungan 'alat ukur : besaran yang diukur'. Termometer mengukur suhu, sedangkan barometer mengukur tekanan udara.",
    options: [
      { label: "A", content: "Kecepatan angin", scoreWeight: 0 },
      { label: "B", content: "Tekanan udara", scoreWeight: 5 },
      { label: "C", content: "Kelembapan", scoreWeight: 0 },
      { label: "D", content: "Curah hujan", scoreWeight: 0 },
      { label: "E", content: "Ketinggian air", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi",
    content: "LAPAR : MAKAN = HAUS : ...",
    explanation:
      "Hubungan 'kondisi kebutuhan : tindakan pemenuhan'. Rasa lapar diatasi dengan makan, sebagaimana rasa haus diatasi dengan minum.",
    options: [
      { label: "A", content: "Gelas", scoreWeight: 0 },
      { label: "B", content: "Minum", scoreWeight: 5 },
      { label: "C", content: "Panas", scoreWeight: 0 },
      { label: "D", content: "Tidur", scoreWeight: 0 },
      { label: "E", content: "Dingin", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi",
    content: "KERTAS : BUKU = BATA : ...",
    explanation:
      "Hubungan 'bahan penyusun : objek yang terbentuk'. Kumpulan kertas menyusun buku, sebagaimana susunan bata membentuk dinding.",
    options: [
      { label: "A", content: "Tanah liat", scoreWeight: 0 },
      { label: "B", content: "Dinding", scoreWeight: 5 },
      { label: "C", content: "Semen", scoreWeight: 0 },
      { label: "D", content: "Tukang", scoreWeight: 0 },
      { label: "E", content: "Atap", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi",
    content: "PENYAIR : PUISI = PEMATUNG : ...",
    explanation:
      "Hubungan 'pencipta : karya'. Penyair menciptakan puisi, sedangkan pematung menciptakan arca/patung.",
    options: [
      { label: "A", content: "Pahat", scoreWeight: 0 },
      { label: "B", content: "Batu", scoreWeight: 0 },
      { label: "C", content: "Arca", scoreWeight: 5 },
      { label: "D", content: "Museum", scoreWeight: 0 },
      { label: "E", content: "Galeri", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi",
    content: "INSOMNIA : TIDUR = ANOREKSIA : ...",
    explanation:
      "Hubungan 'gangguan medis : aktivitas yang terganggu'. Insomnia adalah gangguan sulit tidur, sedangkan anoreksia adalah gangguan kehilangan nafsu makan.",
    options: [
      { label: "A", content: "Berjalan", scoreWeight: 0 },
      { label: "B", content: "Makan", scoreWeight: 5 },
      { label: "C", content: "Berbicara", scoreWeight: 0 },
      { label: "D", content: "Bernapas", scoreWeight: 0 },
      { label: "E", content: "Mendengar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi",
    content: "AKTOR : SKENARIO = MUSISI : ...",
    explanation:
      "Hubungan 'pelaku seni : teks panduan pertunjukan'. Aktor berakting mengikuti skenario, sebagaimana musisi bermain mengikuti partitur.",
    options: [
      { label: "A", content: "Konser", scoreWeight: 0 },
      { label: "B", content: "Gitar", scoreWeight: 0 },
      { label: "C", content: "Partitur", scoreWeight: 5 },
      { label: "D", content: "Studio", scoreWeight: 0 },
      { label: "E", content: "Mikrofon", scoreWeight: 0 },
    ],
  },

  // ===== SILOGISME (7 SOAL) =====
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Hipotetis",
    content:
      "Jika hujan turun deras, maka jalan protokol tergenang. Jika jalan protokol tergenang, maka arus lalu lintas melambat. Kesimpulan yang sah adalah...",
    explanation:
      "Silogisme hipotetis: P -> Q dan Q -> R menghasilkan P -> R. Jadi: Jika hujan turun deras, maka arus lalu lintas melambat.",
    options: [
      { label: "A", content: "Jika arus lalu lintas melambat, pasti hujan turun deras.", scoreWeight: 0 },
      { label: "B", content: "Jika hujan turun deras, maka arus lalu lintas melambat.", scoreWeight: 5 },
      { label: "C", content: "Jika hujan tidak turun deras, maka lalu lintas selalu lancar.", scoreWeight: 0 },
      { label: "D", content: "Jalan protokol selalu tergenang setiap hari.", scoreWeight: 0 },
      { label: "E", content: "Arus lalu lintas tidak dipengaruhi oleh genangan air.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Kuantor",
    content:
      "Semua peserta ujian CAT wajib membawa KTP asli. Sebagian peserta ujian CAT berasal dari luar provinsi. Kesimpulan yang paling tepat adalah...",
    explanation:
      "Semua A adalah B. Sebagian A adalah C. Maka sebagian peserta ujian CAT yang berasal dari luar provinsi wajib membawa KTP asli.",
    options: [
      { label: "A", content: "Semua peserta dari luar provinsi tidak wajib membawa KTP asli.", scoreWeight: 0 },
      { label: "B", content: "Sebagian peserta ujian CAT berasal dari luar provinsi dan wajib membawa KTP asli.", scoreWeight: 5 },
      { label: "C", content: "Semua pemilik KTP asli adalah peserta ujian CAT.", scoreWeight: 0 },
      { label: "D", content: "Hanya peserta dari luar provinsi yang wajib membawa KTP asli.", scoreWeight: 0 },
      { label: "E", content: "Tidak ada peserta lokal yang wajib membawa KTP asli.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Modus Tollens",
    content:
      "Jika suatu dokumen belum ditandatangani kepala dinas, maka surat belum dapat dikirim. Hari ini surat tersebut sudah dikirim. Kesimpulan yang sah adalah...",
    explanation:
      "Modus Tollens: P -> Q, terjadi ~Q (surat sudah dikirim), maka ~P (dokumen tersebut sudah ditandatangani kepala dinas).",
    options: [
      { label: "A", content: "Dokumen tersebut belum ditandatangani kepala dinas.", scoreWeight: 0 },
      { label: "B", content: "Dokumen tersebut sudah ditandatangani kepala dinas.", scoreWeight: 5 },
      { label: "C", content: "Surat dikirim secara ilegal tanpa persetujuan.", scoreWeight: 0 },
      { label: "D", content: "Kepala dinas sedang tidak berada di kantor.", scoreWeight: 0 },
      { label: "E", content: "Tidak dapat ditarik kesimpulan.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Disjungtif",
    content:
      "Pada rapat hari Senin, Budi menyampaikan paparan di ruang A atau menjadi notulis di ruang B. Ternyata Budi tidak menjadi notulis di ruang B. Kesimpulan yang tepat adalah...",
    explanation:
      "Silogisme disjungtif: P v Q, dan ~Q, maka P pasti terjadi. Jadi Budi menyampaikan paparan di ruang A.",
    options: [
      { label: "A", content: "Budi tidak hadir pada rapat hari Senin.", scoreWeight: 0 },
      { label: "B", content: "Budi menyampaikan paparan di ruang A.", scoreWeight: 5 },
      { label: "C", content: "Budi menjadi notulis di ruang A.", scoreWeight: 0 },
      { label: "D", content: "Rapat di ruang B dibatalkan.", scoreWeight: 0 },
      { label: "E", content: "Budi menyampaikan paparan di ruang B.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Kontraposisi",
    content:
      "Pernyataan 'Jika sistem server diperbarui, maka layanan berjalan cepat' secara logika ekuivalen dengan pernyataan...",
    explanation:
      "Kontraposisi dari implikasi (P -> Q) adalah (~Q -> ~P): 'Jika layanan tidak berjalan cepat, maka sistem server tidak diperbarui.'",
    options: [
      { label: "A", content: "Jika layanan berjalan cepat, maka sistem server diperbarui.", scoreWeight: 0 },
      { label: "B", content: "Jika sistem server tidak diperbarui, maka layanan tidak berjalan cepat.", scoreWeight: 0 },
      { label: "C", content: "Jika layanan tidak berjalan cepat, maka sistem server tidak diperbarui.", scoreWeight: 5 },
      { label: "D", content: "Sistem server diperbarui dan layanan tidak berjalan cepat.", scoreWeight: 0 },
      { label: "E", content: "Layanan selalu berjalan cepat tanpa pembaruan server.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Negatif",
    content:
      "Semua pegawai bidang arsip mengikuti diklat kearsipan. Tidak ada peserta diklat kearsipan yang boleh meninggalkan ruangan sebelum sesi selesai. Kesimpulan yang sah adalah...",
    explanation:
      "Semua A adalah B. Tidak ada B yang C. Maka tidak ada A yang C: Tidak ada pegawai bidang arsip yang boleh meninggalkan ruangan sebelum sesi selesai.",
    options: [
      { label: "A", content: "Sebagian pegawai bidang arsip boleh meninggalkan ruangan lebih awal.", scoreWeight: 0 },
      { label: "B", content: "Tidak ada pegawai bidang arsip yang boleh meninggalkan ruangan sebelum sesi selesai.", scoreWeight: 5 },
      { label: "C", content: "Semua peserta diklat kearsipan berasal dari bidang arsip.", scoreWeight: 0 },
      { label: "D", content: "Pegawai bidang lain tidak wajib mengikuti diklat apa pun.", scoreWeight: 0 },
      { label: "E", content: "Diklat kearsipan tidak memiliki aturan kehadiran.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Silogisme Sebagian-Sebagian",
    content:
      "Semua arsip vital disimpan di ruang tahan api. Sebagian dokumen keuangan adalah arsip vital. Kesimpulan yang sah adalah...",
    explanation:
      "Semua A adalah B, dan sebagian C adalah A, sehingga sebagian C adalah B: Sebagian dokumen keuangan disimpan di ruang tahan api.",
    options: [
      { label: "A", content: "Semua dokumen keuangan disimpan di ruang tahan api.", scoreWeight: 0 },
      { label: "B", content: "Sebagian dokumen keuangan disimpan di ruang tahan api.", scoreWeight: 5 },
      { label: "C", content: "Semua isi ruang tahan api adalah dokumen keuangan.", scoreWeight: 0 },
      { label: "D", content: "Tidak ada dokumen keuangan yang merupakan arsip vital.", scoreWeight: 0 },
      { label: "E", content: "Sebagian arsip vital tidak disimpan di ruang tahan api.", scoreWeight: 0 },
    ],
  },

  // ===== PENALARAN ANALITIS (7 SOAL) =====
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Urutan Gedung",
    content:
      "Sebuah gedung perkantoran memiliki 5 lantai (Lantai 1 sampai Lantai 5). Divisi IT berada tepat di atas Divisi Keuangan. Divisi Humas berada di Lantai 1. Divisi SDM berada di bawah Divisi Hukum, sedangkan Divisi Keuangan berada di atas Divisi Hukum. Lantai berapakah Divisi IT berada?",
    explanation:
      "Humas = Lantai 1. Urutan 4 divisi sisanya dari atas ke bawah: IT > Keuangan > Hukum > SDM. Maka SDM = Lantai 2, Hukum = Lantai 3, Keuangan = Lantai 4, dan IT = Lantai 5.",
    options: [
      { label: "A", content: "Lantai 1", scoreWeight: 0 },
      { label: "B", content: "Lantai 2", scoreWeight: 0 },
      { label: "C", content: "Lantai 3", scoreWeight: 0 },
      { label: "D", content: "Lantai 4", scoreWeight: 0 },
      { label: "E", content: "Lantai 5", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Jadwal Piket",
    content:
      "Lima petugas (A, B, C, D, E) dijadwalkan piket dari Senin hingga Jumat, masing-masing 1 hari berbeda. C piket pada hari Rabu. A piket sebelum B, dan E piket tepat satu hari setelah C. Jika D piket pada hari Senin, maka hari apakah B bertugas?",
    explanation:
      "Senin = D, Rabu = C. E tepat setelah C -> Kamis = E. Tersisa Selasa dan Jumat untuk A dan B. Karena A sebelum B, maka A = Selasa dan B = Jumat.",
    options: [
      { label: "A", content: "Senin", scoreWeight: 0 },
      { label: "B", content: "Selasa", scoreWeight: 0 },
      { label: "C", content: "Rabu", scoreWeight: 0 },
      { label: "D", content: "Kamis", scoreWeight: 0 },
      { label: "E", content: "Jumat", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Usia",
    content:
      "Usia Fajar lebih tua dari Gita. Usia Hana lebih muda dari Indri, tetapi lebih tua dari Fajar. Urutan dari yang PALING MUDA hingga yang paling tua adalah...",
    explanation:
      "Indri > Hana > Fajar > Gita. Maka urutan dari paling muda ke paling tua adalah: Gita, Fajar, Hana, Indri.",
    options: [
      { label: "A", content: "Indri, Hana, Fajar, Gita", scoreWeight: 0 },
      { label: "B", content: "Gita, Fajar, Hana, Indri", scoreWeight: 5 },
      { label: "C", content: "Fajar, Gita, Hana, Indri", scoreWeight: 0 },
      { label: "D", content: "Gita, Hana, Fajar, Indri", scoreWeight: 0 },
      { label: "E", content: "Hana, Gita, Fajar, Indri", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Antrean",
    content:
      "Dalam antrean loket yang terdiri dari 6 orang (K, L, M, N, O, P) berurutan dari nomor 1 (terdepan) hingga 6: K berada di depan L dan M. N berada tepat di belakang O. P berada di urutan terakhir (nomor 6). Jika O berada di nomor 1, maka K kemungkinan terbesar paling awal berada di nomor...",
    explanation:
      "Nomor 1 = O. N tepat di belakang O -> Nomor 2 = N. Nomor 6 = P. Tersisa nomor 3, 4, 5 untuk K, L, M. Karena K di depan L dan M, K harus menempati nomor 3.",
    options: [
      { label: "A", content: "Nomor 2", scoreWeight: 0 },
      { label: "B", content: "Nomor 3", scoreWeight: 5 },
      { label: "C", content: "Nomor 4", scoreWeight: 0 },
      { label: "D", content: "Nomor 5", scoreWeight: 0 },
      { label: "E", content: "Nomor 6", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Pemilihan Tim",
    content:
      "Dari 4 kandidat (R, S, T, U), akan dipilih tepat 2 orang untuk tim audit. Syaratnya: jika R dipilih, maka S tidak boleh dipilih; jika T tidak dipilih, maka U harus dipilih. Apabila R terpilih menjadi anggota tim, pasangan yang PASTI mungkin menemaninya adalah...",
    explanation:
      "R dipilih -> S gugur. Tersisa 1 kursi untuk T atau U. Jika T dipilih (R, T), syarat kedua terpenuhi (premis T tidak dipilih bernilai salah). Jika T tidak dipilih, U wajib dipilih (R, U). Maka pasangan R yang sah adalah T atau U (tetapi bukan S).",
    options: [
      { label: "A", content: "S", scoreWeight: 0 },
      { label: "B", content: "T atau U", scoreWeight: 5 },
      { label: "C", content: "S dan T", scoreWeight: 0 },
      { label: "D", content: "Tidak ada yang memenuhi syarat", scoreWeight: 0 },
      { label: "E", content: "S atau U saja", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Arah Mata Angin",
    content:
      "Kantor Pos terletak tepat di sebelah utara Stasiun. Puskesmas terletak di sebelah timur Stasiun, sedangkan Pasar terletak tepat di sebelah selatan Stasiun. Posisi Kantor Pos jika dilihat dari Pasar berada di arah...",
    explanation:
      "Kantor Pos di utara Stasiun dan Pasar di selatan Stasiun membentuk garis lurus vertikal Utara-Selatan. Maka dilihat dari Pasar, Kantor Pos berada tepat di arah Utara.",
    options: [
      { label: "A", content: "Utara", scoreWeight: 5 },
      { label: "B", content: "Selatan", scoreWeight: 0 },
      { label: "C", content: "Timur", scoreWeight: 0 },
      { label: "D", content: "Barat", scoreWeight: 0 },
      { label: "E", content: "Tenggara", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Meja Berhadap-hadapan",
    content:
      "Enam peserta rapat duduk dalam dua baris sejajar yang saling berhadapan (3 orang di baris utara, 3 orang di baris selatan). Andi duduk di tengah baris utara berhadapan dengan Beni. Citra duduk di sebelah kanan Andi (dari sudut pandang Andi yang menghadap selatan). Jika Doni berhadapan dengan Citra, maka posisi Doni dari sudut pandang Beni (yang menghadap utara) berada di sebelah...",
    explanation:
      "Andi di tengah utara menghadap selatan -> kanan Andi adalah sisi Barat (Citra). Doni berhadapan dengan Citra -> Doni di sisi Barat baris selatan. Beni di tengah selatan menghadap utara -> sisi Barat adalah sebelah KIRI Beni.",
    options: [
      { label: "A", content: "Kiri Beni", scoreWeight: 5 },
      { label: "B", content: "Kanan Beni", scoreWeight: 0 },
      { label: "C", content: "Depan Beni", scoreWeight: 0 },
      { label: "D", content: "Belakang Beni", scoreWeight: 0 },
      { label: "E", content: "Sebelah kiri Citra", scoreWeight: 0 },
    ],
  },

  // ===== DERET & BERHITUNG (7 SOAL) =====
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Deret Angka",
    content: "Tentukan bilangan berikutnya pada barisan: 100, 95, 85, 70, 50, ...",
    explanation:
      "Selisih berkurang bertambah 5 setiap langkah: -5, -10, -15, -20. Berikutnya -25, sehingga 50 - 25 = 25.",
    options: [
      { label: "A", content: "20", scoreWeight: 0 },
      { label: "B", content: "25", scoreWeight: 5 },
      { label: "C", content: "30", scoreWeight: 0 },
      { label: "D", content: "35", scoreWeight: 0 },
      { label: "E", content: "15", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Deret Angka Pola Campuran",
    content: "Tentukan bilangan selanjutnya pada deret: 3, 6, 4, 8, 6, 12, 10, ...",
    explanation:
      "Pola berulang bergantian: x2, lalu -2. Cek: 3x2=6, 6-2=4, 4x2=8, 8-2=6, 6x2=12, 12-2=10. Langkah berikutnya x2 -> 10 x 2 = 20.",
    options: [
      { label: "A", content: "14", scoreWeight: 0 },
      { label: "B", content: "16", scoreWeight: 0 },
      { label: "C", content: "18", scoreWeight: 0 },
      { label: "D", content: "20", scoreWeight: 5 },
      { label: "E", content: "22", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Deret Kuadrat",
    content: "Tentukan bilangan berikutnya pada deret: 1, 4, 9, 16, 25, 36, ...",
    explanation:
      "Barisan bilangan kuadrat sempurna: 1^2, 2^2, 3^2, 4^2, 5^2, 6^2. Suku berikutnya adalah 7^2 = 49.",
    options: [
      { label: "A", content: "42", scoreWeight: 0 },
      { label: "B", content: "45", scoreWeight: 0 },
      { label: "C", content: "48", scoreWeight: 0 },
      { label: "D", content: "49", scoreWeight: 5 },
      { label: "E", content: "56", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Pecahan",
    content: "Hasil dari 62,5% x 320 - 12,5% x 160 adalah...",
    explanation:
      "62,5% = 5/8 dan 12,5% = 1/8. Maka (5/8 x 320) = 5 x 40 = 200. Kemudian (1/8 x 160) = 20. Hasil akhirnya 200 - 20 = 180.",
    options: [
      { label: "A", content: "160", scoreWeight: 0 },
      { label: "B", content: "170", scoreWeight: 0 },
      { label: "C", content: "180", scoreWeight: 5 },
      { label: "D", content: "190", scoreWeight: 0 },
      { label: "E", content: "220", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Aljabar",
    content: "Nilai dari (24 x 17) + (24 x 83) adalah...",
    explanation:
      "Gunakan sifat distributif: 24 x (17 + 83) = 24 x 100 = 2.400.",
    options: [
      { label: "A", content: "2.040", scoreWeight: 0 },
      { label: "B", content: "2.240", scoreWeight: 0 },
      { label: "C", content: "2.400", scoreWeight: 5 },
      { label: "D", content: "2.480", scoreWeight: 0 },
      { label: "E", content: "2.600", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Akar & Pangkat",
    content: "Nilai dari akar(144) + akar(225) - akar(81) adalah...",
    explanation:
      "akar(144) = 12, akar(225) = 15, dan akar(81) = 9. Maka 12 + 15 - 9 = 18.",
    options: [
      { label: "A", content: "15", scoreWeight: 0 },
      { label: "B", content: "16", scoreWeight: 0 },
      { label: "C", content: "18", scoreWeight: 5 },
      { label: "D", content: "20", scoreWeight: 0 },
      { label: "E", content: "21", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Deret Huruf Dua Larik",
    content: "Dua huruf selanjutnya dari barisan A, Z, B, Y, C, X, D, ... adalah...",
    explanation:
      "Larik ganjil maju: A, B, C, D, E. Larik genap mundur dari akhir alfabet: Z, Y, X, W. Setelah D (pos 7) adalah pos 8 (W) dan pos 9 (E). Jadi jawabannya W, E.",
    options: [
      { label: "A", content: "W, E", scoreWeight: 5 },
      { label: "B", content: "V, E", scoreWeight: 0 },
      { label: "C", content: "W, F", scoreWeight: 0 },
      { label: "D", content: "E, W", scoreWeight: 0 },
      { label: "E", content: "U, E", scoreWeight: 0 },
    ],
  },

  // ===== PERBANDINGAN & SOAL CERITA (7 SOAL) =====
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Jika P = 3/4 dari 80 dan Q = 40% dari 150, maka hubungan antara P dan Q adalah...",
    explanation:
      "Hitung masing-masing: P = (3/4) x 80 = 60. Q = 0,4 x 150 = 60. Jadi P = Q.",
    options: [
      { label: "A", content: "P > Q", scoreWeight: 0 },
      { label: "B", content: "P < Q", scoreWeight: 0 },
      { label: "C", content: "P = Q", scoreWeight: 5 },
      { label: "D", content: "P = 2Q", scoreWeight: 0 },
      { label: "E", content: "Hubungan tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Usia",
    content:
      "Perbandingan usia Andi dan Rudi saat ini adalah 3 : 5. Jika jumlah usia mereka berdua saat ini 40 tahun, berapakah usia Rudi 4 tahun yang akan datang?",
    explanation:
      "Total rasio = 3 + 5 = 8 bagian = 40 tahun -> 1 bagian = 5 tahun. Usia Rudi saat ini = 5 x 5 = 25 tahun. Empat tahun lagi usia Rudi = 25 + 4 = 29 tahun.",
    options: [
      { label: "A", content: "19 tahun", scoreWeight: 0 },
      { label: "B", content: "25 tahun", scoreWeight: 0 },
      { label: "C", content: "27 tahun", scoreWeight: 0 },
      { label: "D", content: "29 tahun", scoreWeight: 5 },
      { label: "E", content: "31 tahun", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Aritmetika Sosial Diskon Ganda",
    content:
      "Harga sebuah laptop adalah Rp5.000.000. Toko memberikan diskon 20%. Berapakah harga yang harus dibayar pembeli setelah diskon?",
    explanation:
      "Diskon 20% berarti pembeli membayar 80% dari harga awal: 80% x Rp5.000.000 = Rp4.000.000.",
    options: [
      { label: "A", content: "Rp3.800.000", scoreWeight: 0 },
      { label: "B", content: "Rp4.000.000", scoreWeight: 5 },
      { label: "C", content: "Rp4.200.000", scoreWeight: 0 },
      { label: "D", content: "Rp4.500.000", scoreWeight: 0 },
      { label: "E", content: "Rp4.800.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Kecepatan Rata-rata",
    content:
      "Sebuah mobil menempuh jarak 180 km dalam waktu 2 jam 30 menit. Kecepatan rata-rata mobil tersebut adalah...",
    explanation:
      "2 jam 30 menit = 2,5 jam = 5/2 jam. Kecepatan = Jarak / Waktu = 180 / 2,5 = 72 km/jam.",
    options: [
      { label: "A", content: "60 km/jam", scoreWeight: 0 },
      { label: "B", content: "68 km/jam", scoreWeight: 0 },
      { label: "C", content: "72 km/jam", scoreWeight: 5 },
      { label: "D", content: "75 km/jam", scoreWeight: 0 },
      { label: "E", content: "80 km/jam", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Pekerjaan Bersama",
    content:
      "Pekerja A dapat menyelesaikan pendataan arsip dalam 6 jam, sedangkan Pekerja B dapat menyelesaikannya dalam 3 jam. Jika mereka bekerja bersama-sama, pekerjaan tersebut selesai dalam waktu...",
    explanation:
      "Gunakan rumus kerja bersama: 1/t = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2. Maka t = 2 jam.",
    options: [
      { label: "A", content: "1,5 jam", scoreWeight: 0 },
      { label: "B", content: "2 jam", scoreWeight: 5 },
      { label: "C", content: "2,5 jam", scoreWeight: 0 },
      { label: "D", content: "3 jam", scoreWeight: 0 },
      { label: "E", content: "4,5 jam", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Berbalik Nilai Persediaan",
    content:
      "Persediaan beras di asrama cukup untuk 20 orang selama 15 hari. Jika penghuni asrama bertambah 5 orang menjadi 25 orang, berapa hari persediaan beras tersebut akan habis?",
    explanation:
      "Perbandingan berbalik nilai: total porsi = 20 x 15 = 300 orang-hari. Dibagi 25 orang = 300 / 25 = 12 hari.",
    options: [
      { label: "A", content: "10 hari", scoreWeight: 0 },
      { label: "B", content: "12 hari", scoreWeight: 5 },
      { label: "C", content: "13 hari", scoreWeight: 0 },
      { label: "D", content: "14 hari", scoreWeight: 0 },
      { label: "E", content: "18 hari", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Peluang Sederhana",
    content:
      "Dalam sebuah kotak terdapat 4 bola merah, 5 bola biru, dan 6 bola hijau. Jika diambil 1 bola secara acak, peluang terambilnya bola berwarna biru adalah...",
    explanation:
      "Total bola = 4 + 5 + 6 = 15 bola. Jumlah bola biru = 5. Maka peluangnya = 5/15 = 1/3.",
    options: [
      { label: "A", content: "1/5", scoreWeight: 0 },
      { label: "B", content: "1/4", scoreWeight: 0 },
      { label: "C", content: "1/3", scoreWeight: 5 },
      { label: "D", content: "2/5", scoreWeight: 0 },
      { label: "E", content: "1/2", scoreWeight: 0 },
    ],
  },
];
