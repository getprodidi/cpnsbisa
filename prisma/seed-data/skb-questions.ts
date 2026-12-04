import { QuestionSeed } from "./skd-questions";

export const skbPrakomQuestions: QuestionSeed[] = [
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Basis Data (Normalisasi)",
    content:
      "Sebuah tabel relasional sudah memenuhi bentuk normal kedua (2NF). Syarat tambahan agar tabel tersebut memenuhi bentuk normal ketiga (3NF) adalah...",
    explanation:
      "Bentuk normal ketiga (3NF) mensyaratkan tabel sudah 2NF dan tidak memiliki ketergantungan transitif (transitive dependency), yaitu atribut bukan kunci tidak boleh bergantung pada atribut bukan kunci lainnya.",
    options: [
      { label: "A", content: "Setiap kolom hanya menyimpan satu nilai atomik", scoreWeight: 0 },
      { label: "B", content: "Tidak ada ketergantungan transitif antar atribut bukan kunci", scoreWeight: 5 },
      { label: "C", content: "Semua kolom harus bertipe integer atau varchar", scoreWeight: 0 },
      { label: "D", content: "Tabel memiliki minimal dua foreign key", scoreWeight: 0 },
      { label: "E", content: "Menghapus seluruh indeks sekunder pada tabel", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: SQL",
    content:
      "Dalam query SQL yang menggunakan GROUP BY, klausa yang tepat untuk menyaring kelompok hasil fungsi agregasi seperti COUNT(*) > 5 adalah...",
    explanation:
      "Klausa WHERE menyaring baris sebelum pengelompokan dan tidak dapat memakai fungsi agregasi secara langsung. Klausa HAVING digunakan untuk menyaring hasil pengelompokan setelah GROUP BY.",
    options: [
      { label: "A", content: "WHERE", scoreWeight: 0 },
      { label: "B", content: "ORDER BY", scoreWeight: 0 },
      { label: "C", content: "HAVING", scoreWeight: 5 },
      { label: "D", content: "DISTINCT", scoreWeight: 0 },
      { label: "E", content: "LIMIT", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Jaringan Komputer (OSI Layer)",
    content:
      "Pada model referensi OSI 7 lapis, perangkat router yang bertugas menentukan jalur paket berdasarkan alamat IP beroperasi utama pada lapisan...",
    explanation:
      "Router bekerja pada Network Layer (Layer 3) untuk melakukan pengalamatan logis (IP) dan routing paket antarjaringan. Switch umumnya pada Data Link Layer (Layer 2).",
    options: [
      { label: "A", content: "Physical Layer (Layer 1)", scoreWeight: 0 },
      { label: "B", content: "Data Link Layer (Layer 2)", scoreWeight: 0 },
      { label: "C", content: "Network Layer (Layer 3)", scoreWeight: 5 },
      { label: "D", content: "Transport Layer (Layer 4)", scoreWeight: 0 },
      { label: "E", content: "Session Layer (Layer 5)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Keamanan Informasi",
    content:
      "Cara mitigasi paling efektif di sisi kode aplikasi untuk mencegah serangan SQL Injection adalah...",
    explanation:
      "Parameterized queries atau prepared statements memisahkan struktur perintah SQL dari data input pengguna sehingga input tidak pernah dieksekusi sebagai kode SQL.",
    options: [
      { label: "A", content: "Menggabungkan string input langsung dengan query SQL", scoreWeight: 0 },
      { label: "B", content: "Menggunakan Prepared Statements / Parameterized Queries", scoreWeight: 5 },
      { label: "C", content: "Menyembunyikan nama kolom di kode HTML frontend", scoreWeight: 0 },
      { label: "D", content: "Menonaktifkan HTTPS pada server web", scoreWeight: 0 },
      { label: "E", content: "Menyimpan seluruh kata sandi dalam bentuk teks biasa", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Algoritma & Struktur Data",
    content:
      "Kompleksitas waktu rata-rata dan terburuk dari algoritma pencarian biner (Binary Search) pada larik terurut berukuran n elemen adalah...",
    explanation:
      "Binary Search membagi ruang pencarian menjadi dua bagian sama besar di setiap langkah perbandingan, sehingga kompleksitas waktunya adalah O(log n).",
    options: [
      { label: "A", content: "O(1)", scoreWeight: 0 },
      { label: "B", content: "O(log n)", scoreWeight: 5 },
      { label: "C", content: "O(n)", scoreWeight: 0 },
      { label: "D", content: "O(n log n)", scoreWeight: 0 },
      { label: "E", content: "O(n^2)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Protokol Jaringan",
    content:
      "Perbedaan utama antara protokol TCP dan UDP pada Transport Layer adalah...",
    explanation:
      "TCP bersifat connection-oriented dengan mekanisme three-way handshake, acknowledgment, dan pengiriman ulang paket hilang (reliable). UDP bersifat connectionless tanpa jaminan urutan sehingga latensinya lebih rendah.",
    options: [
      { label: "A", content: "TCP bersifat connection-oriented dan menjamin keandalan pengiriman, sedangkan UDP connectionless", scoreWeight: 5 },
      { label: "B", content: "UDP menggunakan three-way handshake, sedangkan TCP tidak", scoreWeight: 0 },
      { label: "C", content: "TCP bekerja di Physical Layer, sedangkan UDP di Application Layer", scoreWeight: 0 },
      { label: "D", content: "UDP hanya digunakan untuk transfer file perbankan terenkripsi", scoreWeight: 0 },
      { label: "E", content: "TCP tidak menggunakan nomor port untuk mengidentifikasi aplikasi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Regulasi SPBE",
    content:
      "Peraturan Presiden yang menjadi dasar penyelenggaraan Sistem Pemerintahan Berbasis Elektronik (SPBE) di Indonesia adalah...",
    explanation:
      "Penyelenggaraan SPBE untuk mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, dan akuntabel diatur dalam Peraturan Presiden Nomor 95 Tahun 2018.",
    options: [
      { label: "A", content: "Perpres Nomor 95 Tahun 2018", scoreWeight: 5 },
      { label: "B", content: "Perpres Nomor 16 Tahun 2018", scoreWeight: 0 },
      { label: "C", content: "Perpres Nomor 39 Tahun 2019", scoreWeight: 0 },
      { label: "D", content: "PP Nomor 71 Tahun 2010", scoreWeight: 0 },
      { label: "E", content: "UU Nomor 17 Tahun 2003", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Keamanan Siber (CIA Triad)",
    content:
      "Penerapan tanda tangan digital dan fungsi hash SHA-256 pada dokumen elektronik pemerintah terutama bertujuan menjamin aspek keamanan informasi...",
    explanation:
      "Fungsi hash dan tanda tangan digital memverifikasi bahwa dokumen tidak mengalami perubahan tidak sah selama pengiriman atau penyimpanan, yang merupakan aspek Integrity (keutuhan data).",
    options: [
      { label: "A", content: "Availability", scoreWeight: 0 },
      { label: "B", content: "Integrity", scoreWeight: 5 },
      { label: "C", content: "Scalability", scoreWeight: 0 },
      { label: "D", content: "Redundancy", scoreWeight: 0 },
      { label: "E", content: "Virtualization", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Pengujian Perangkat Lunak",
    content:
      "Pengujian perangkat lunak yang berfokus pada kesesuaian input dan output berdasarkan spesifikasi fungsional tanpa melihat struktur kode sumber internal disebut...",
    explanation:
      "Black-box testing menguji fungsionalitas aplikasi dari sudut pandang pengguna/spesifikasi tanpa memeriksa kode internal, sedangkan white-box testing memeriksa jalur logika kode internal.",
    options: [
      { label: "A", content: "White-box testing", scoreWeight: 0 },
      { label: "B", content: "Black-box testing", scoreWeight: 5 },
      { label: "C", content: "Code coverage profiling", scoreWeight: 0 },
      { label: "D", content: "Static code analysis", scoreWeight: 0 },
      { label: "E", content: "Mutation compilation", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Basis Data (ACID)",
    content:
      "Dalam sifat transaksi basis data ACID, properti Atomicity menjamin bahwa...",
    explanation:
      "Atomicity (all-or-nothing) memastikan seluruh operasi dalam satu transaksi berhasil dieksekusi sepenuhnya; jika ada satu langkah gagal, seluruh transaksi di-rollback ke keadaan semula.",
    options: [
      { label: "A", content: "Seluruh operasi dalam satu transaksi berhasil semua atau dibatalkan semua (rollback)", scoreWeight: 5 },
      { label: "B", content: "Data tetap tersimpan meski terjadi mati listrik setelah commit", scoreWeight: 0 },
      { label: "C", content: "Transaksi yang berjalan bersamaan tidak saling mengganggu", scoreWeight: 0 },
      { label: "D", content: "Ukuran tabel otomatis dikompresi setiap akhir hari", scoreWeight: 0 },
      { label: "E", content: "Setiap tabel wajib memiliki maksimal 10 kolom", scoreWeight: 0 },
    ],
  },
];

export const skbAnalisKebijakanQuestions: QuestionSeed[] = [
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Hierarki Peraturan (UU 12/2011)",
    content:
      "Berdasarkan Pasal 7 ayat (1) UU Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan, urutan peraturan tepat di bawah Undang-Undang/Perppu adalah...",
    explanation:
      "Hierarki UU 12/2011: (1) UUD 1945, (2) Tap MPR, (3) UU/Perppu, (4) Peraturan Pemerintah (PP), (5) Peraturan Presiden (Perpres), (6) Perda Provinsi, (7) Perda Kabupaten/Kota.",
    options: [
      { label: "A", content: "Ketetapan MPR", scoreWeight: 0 },
      { label: "B", content: "Peraturan Pemerintah (PP)", scoreWeight: 5 },
      { label: "C", content: "Peraturan Presiden (Perpres)", scoreWeight: 0 },
      { label: "D", content: "Peraturan Menteri", scoreWeight: 0 },
      { label: "E", content: "Peraturan Daerah Provinsi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Siklus Kebijakan William Dunn",
    content:
      "Tahap dalam siklus kebijakan publik menurut William Dunn di mana masalah publik yang mendesak dipilih untuk masuk ke daftar prioritas pembahasan pemerintah disebut...",
    explanation:
      "Agenda Setting (penyusunan agenda) adalah tahap awal ketika isu publik terseleksi untuk mendapatkan perhatian dan tindakan resmi dari pembuat kebijakan.",
    options: [
      { label: "A", content: "Penyusunan Agenda (Agenda Setting)", scoreWeight: 5 },
      { label: "B", content: "Adopsi Kebijakan", scoreWeight: 0 },
      { label: "C", content: "Implementasi Kebijakan", scoreWeight: 0 },
      { label: "D", content: "Evaluasi Dampak", scoreWeight: 0 },
      { label: "E", content: "Terminasi Kebijakan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Policy Brief",
    content:
      "Karakteristik utama dokumen Policy Brief (Risalah Kebijakan) dibandingkan makalah akademik panjang adalah...",
    explanation:
      "Policy brief dirancang ringkas (2-4 halaman), memakai bahasa lugas non-teknis bagi pengambil keputusan, berbasis bukti, dan fokus menyajikan alternatif serta rekomendasi kebijakan yang aplikatif.",
    options: [
      { label: "A", content: "Memuat minimal 50 halaman tinjauan pustaka teoritis", scoreWeight: 0 },
      { label: "B", content: "Ringkas, lugas, berbasis bukti, dan menyajikan rekomendasi konkret bagi pengambil keputusan", scoreWeight: 5 },
      { label: "C", content: "Hanya ditujukan bagi peneliti universitas dan tidak memuat rekomendasi", scoreWeight: 0 },
      { label: "D", content: "Bersifat mengikat secara hukum setara dengan Peraturan Presiden", scoreWeight: 0 },
      { label: "E", content: "Menghindari penggunaan data statistik atau tabel ringkas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Regulatory Impact Assessment",
    content:
      "Metode sistematis untuk menilai manfaat, biaya, serta dampak sosial-ekonomi dari suatu rancangan regulasi sebelum ditetapkan disebut...",
    explanation:
      "Regulatory Impact Assessment (RIA) adalah metode analisis terstruktur guna memastikan rancangan peraturan memberikan manfaat lebih besar daripada beban biayanya.",
    options: [
      { label: "A", content: "Regulatory Impact Assessment (RIA)", scoreWeight: 5 },
      { label: "B", content: "Judicial Review", scoreWeight: 0 },
      { label: "C", content: "Audit Kepatuhan Kas", scoreWeight: 0 },
      { label: "D", content: "Sensus Penduduk Nasional", scoreWeight: 0 },
      { label: "E", content: "Analisis Jabatan Struktural", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Administrasi Pemerintahan (UU 30/2014)",
    content:
      "Dalam UU Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan, keputusan dan/atau tindakan pejabat pemerintahan untuk mengatasi persoalan konkret yang belum diatur secara jelas dalam peraturan perundang-undangan disebut...",
    explanation:
      "Pasal 1 angka 9 UU No. 30 Tahun 2014 mendefinisikan Diskresi sebagai keputusan dan/atau tindakan yang ditetapkan pejabat pemerintahan untuk mengatasi persoalan konkret dalam hal peraturan memberikan pilihan, tidak mengatur, tidak lengkap, atau terjadi stagnasi pemerintahan.",
    options: [
      { label: "A", content: "Otonomi Khusus", scoreWeight: 0 },
      { label: "B", content: "Diskresi", scoreWeight: 5 },
      { label: "C", content: "Dekonsentrasi", scoreWeight: 0 },
      { label: "D", content: "Amnesti", scoreWeight: 0 },
      { label: "E", content: "Yurisprudensi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Kriteria Evaluasi Kebijakan",
    content:
      "Dalam kriteria evaluasi kebijakan William Dunn, penilaian mengenai seberapa besar usaha atau biaya yang diperlukan untuk mencapai tingkat hasil tertentu disebut kriteria...",
    explanation:
      "Efisiensi (efficiency) mengukur hubungan antara sumber daya/biaya yang dikeluarkan dengan hasil yang dicapai. Efektivitas mengukur apakah hasil yang diinginkan tercapai.",
    options: [
      { label: "A", content: "Efektivitas", scoreWeight: 0 },
      { label: "B", content: "Efisiensi", scoreWeight: 5 },
      { label: "C", content: "Pemerataan (Equity)", scoreWeight: 0 },
      { label: "D", content: "Responsivitas", scoreWeight: 0 },
      { label: "E", content: "Legalitas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Asas Hukum",
    content:
      "Asas hukum 'Lex specialis derogat legi generali' memiliki arti bahwa...",
    explanation:
      "Lex specialis derogat legi generali berarti peraturan perundang-undangan yang bersifat khusus mengesampingkan peraturan yang bersifat umum pada tingkatan yang sama.",
    options: [
      { label: "A", content: "Peraturan yang lebih baru mengesampingkan peraturan yang lebih lama", scoreWeight: 0 },
      { label: "B", content: "Peraturan yang lebih tinggi mengesampingkan peraturan yang lebih rendah", scoreWeight: 0 },
      { label: "C", content: "Peraturan yang bersifat khusus mengesampingkan peraturan yang bersifat umum", scoreWeight: 5 },
      { label: "D", content: "Peraturan tidak boleh berlaku surut", scoreWeight: 0 },
      { label: "E", content: "Setiap orang dianggap mengetahui hukum yang telah diundangkan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Keterbukaan Informasi (UU 14/2008)",
    content:
      "Berdasarkan UU Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik, informasi mengenai profil badan publik, ringkasan program, dan laporan keuangan termasuk kategori informasi yang...",
    explanation:
      "Pasal 9 UU KIP menetapkan bahwa profil badan publik, ringkasan kegiatan, kinerja, dan laporan keuangan adalah informasi yang wajib disediakan dan diumumkan secara berkala.",
    options: [
      { label: "A", content: "Dikecualikan secara permanen", scoreWeight: 0 },
      { label: "B", content: "Wajib disediakan dan diumumkan secara berkala", scoreWeight: 5 },
      { label: "C", content: "Hanya diberikan melalui putusan pengadilan", scoreWeight: 0 },
      { label: "D", content: "Bersifat rahasia negara tingkat tinggi", scoreWeight: 0 },
      { label: "E", content: "Hanya tersedia bagi anggota DPR", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Analisis Pemangku Kepentingan",
    content:
      "Dalam Stakeholder Analysis (matriks pengaruh vs kepentingan), kelompok pemangku kepentingan yang memiliki pengaruh tinggi (high power) dan kepentingan tinggi (high interest) harus dikelola dengan strategi...",
    explanation:
      "Pada matriks Mendelow (Power-Interest Grid), kuadran High Power & High Interest adalah 'Manage Closely' (kelola secara intensif dan libatkan aktif dalam perumusan kebijakan).",
    options: [
      { label: "A", content: "Monitor saja dengan usaha minimal", scoreWeight: 0 },
      { label: "B", content: "Dikelola secara intensif dan dilibatkan aktif (Manage Closely)", scoreWeight: 5 },
      { label: "C", content: "Diabaikan agar tidak memperlambat jadwal", scoreWeight: 0 },
      { label: "D", content: "Hanya diberi surat pemberitahuan setelah kebijakan selesai", scoreWeight: 0 },
      { label: "E", content: "Dialihkan seluruhnya kepada pihak swasta", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Pelayanan Publik (UU 25/2009)",
    content:
      "Menurut UU Nomor 25 Tahun 2009 tentang Pelayanan Publik, standar pelayanan yang wajib disusun penyelenggara mencakup komponen yang terkait proses penyampaian pelayanan (service delivery) seperti...",
    explanation:
      "Komponen service delivery pada UU 25/2009 mencakup persyaratan, sistem/mekanisme/prosedur, jangka waktu penyelesaian, biaya/tarif, produk pelayanan, serta penanganan pengaduan, saran, dan masukan.",
    options: [
      { label: "A", content: "Persyaratan, prosedur, jangka waktu penyelesaian, biaya/tarif, dan penanganan pengaduan", scoreWeight: 5 },
      { label: "B", content: "Daftar riwayat hidup seluruh pegawai beserta gaji pokoknya", scoreWeight: 0 },
      { label: "C", content: "Struktur kepemilikan saham vendor penyedia perangkat kantor", scoreWeight: 0 },
      { label: "D", content: "Dokumen rahasia penyidikan aparat penegak hukum", scoreWeight: 0 },
      { label: "E", content: "Agenda rapat internal partai politik di daerah", scoreWeight: 0 },
    ],
  },
];

export const skbPerawatQuestions: QuestionSeed[] = [
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Etika Keperawatan",
    content:
      "Seorang perawat menjelaskan tujuan, manfaat, dan risiko tindakan keperawatan dengan bahasa yang mudah dipahami, lalu menghormati keputusan pasien sadar yang menolak tindakan tersebut setelah memahami risikonya. Prinsip etik yang diterapkan adalah...",
    explanation:
      "Autonomy (otonomi) adalah penghormatan terhadap hak pasien yang kompeten untuk menentukan keputusan atas tubuh dan perawatan dirinya sendiri.",
    options: [
      { label: "A", content: "Autonomy", scoreWeight: 5 },
      { label: "B", content: "Justice", scoreWeight: 0 },
      { label: "C", content: "Veracity", scoreWeight: 0 },
      { label: "D", content: "Fidelity", scoreWeight: 0 },
      { label: "E", content: "Confidentiality", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Triase Gawat Darurat (START)",
    content:
      "Dalam kondisi bencana massal menggunakan triase START, seorang korban mengalami perdarahan arteri masif di paha, frekuensi napas 34 kali/menit, dan pengisian kapiler > 2 detik. Kategori warna triase yang tepat adalah...",
    explanation:
      "Frekuensi napas > 30 kali/menit, perfusi buruk (CRT > 2 detik), dan perdarahan masif mengancam nyawa segera namun masih dapat ditolong, sehingga masuk kategori Merah (Immediate / Prioritas 1).",
    options: [
      { label: "A", content: "Hijau", scoreWeight: 0 },
      { label: "B", content: "Kuning", scoreWeight: 0 },
      { label: "C", content: "Merah", scoreWeight: 5 },
      { label: "D", content: "Hitam", scoreWeight: 0 },
      { label: "E", content: "Putih", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Pengkajian Neurologis (GCS)",
    content:
      "Hasil pemeriksaan GCS seorang pasien cedera kepala: mata membuka saat diberi rangsang nyeri (E2), mengeluarkan suara mengerang tanpa kata jelas (V2), dan ekstremitas menarik menjauhi rangsang nyeri (M4). Total skor GCS pasien adalah...",
    explanation:
      "Penjumlahan langsung komponen GCS: E2 + V2 + M4 = 8. Skor GCS <= 8 menandakan cedera kepala berat yang memerlukan pengawasan ketat jalan napas.",
    options: [
      { label: "A", content: "6", scoreWeight: 0 },
      { label: "B", content: "7", scoreWeight: 0 },
      { label: "C", content: "8", scoreWeight: 5 },
      { label: "D", content: "9", scoreWeight: 0 },
      { label: "E", content: "10", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Keselamatan Pasien (WHO)",
    content:
      "Dalam 5 Momen Cuci Tangan (Five Moments for Hand Hygiene) WHO, tindakan kebersihan tangan yang wajib dilakukan tepat sebelum pemasangan kateter urine atau akses intravena adalah...",
    explanation:
      "Momen ke-2 WHO Five Moments adalah 'Sebelum melakukan tindakan aseptik' guna mencegah masuknya mikroorganisme patogen ke area steril tubuh pasien.",
    options: [
      { label: "A", content: "Sesudah menyentuh lingkungan sekitar pasien", scoreWeight: 0 },
      { label: "B", content: "Sebelum melakukan tindakan aseptik", scoreWeight: 5 },
      { label: "C", content: "Hanya saat tangan terlihat kotor secara kasatmata", scoreWeight: 0 },
      { label: "D", content: "Setelah selesai pergantian shift jaga saja", scoreWeight: 0 },
      { label: "E", content: "Sebelum menulis catatan perkembangan di meja perawat", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Proses Asuhan Keperawatan",
    content:
      "Urutan lima tahap proses keperawatan yang baku dan berkesinambungan adalah...",
    explanation:
      "Proses keperawatan terdiri dari 5 tahap berurutan: Pengkajian (Assessment), Diagnosis Keperawatan, Perencanaan (Intervensi), Implementasi, dan Evaluasi.",
    options: [
      { label: "A", content: "Pengkajian, Diagnosis, Perencanaan, Implementasi, Evaluasi", scoreWeight: 5 },
      { label: "B", content: "Diagnosis, Pengkajian, Implementasi, Perencanaan, Evaluasi", scoreWeight: 0 },
      { label: "C", content: "Perencanaan, Pengkajian, Diagnosis, Evaluasi, Implementasi", scoreWeight: 0 },
      { label: "D", content: "Pengkajian, Implementasi, Diagnosis, Perencanaan, Evaluasi", scoreWeight: 0 },
      { label: "E", content: "Evaluasi, Pengkajian, Perencanaan, Diagnosis, Implementasi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Pemberian Obat (Prinsip Benar)",
    content:
      "Sebelum memberikan obat injeksi kepada pasien rawat inap, cara identifikasi pasien yang benar sesuai Standar Nasional Akreditasi Rumah Sakit (SNARS/STARKES) adalah...",
    explanation:
      "Identifikasi pasien wajib menggunakan minimal dua identitas pasien yang valid (misal nama lengkap dan tanggal lahir atau nomor rekam medis), dan TIDAK boleh menggunakan nomor kamar atau tempat tidur.",
    options: [
      { label: "A", content: "Cukup mencocokkan nomor kamar dan nomor tempat tidur pasien", scoreWeight: 0 },
      { label: "B", content: "Memastikan minimal dua identitas pasien seperti nama lengkap dan tanggal lahir/nomor rekam medis", scoreWeight: 5 },
      { label: "C", content: "Menanyakan nama panggilan kepada pengunjung yang duduk di sebelah pasien", scoreWeight: 0 },
      { label: "D", content: "Melihat warna pakaian yang dikenakan pasien", scoreWeight: 0 },
      { label: "E", content: "Langsung menyuntikkan obat apabila pasien sedang tidur agar tidak mengganggu", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Kegawatdaruratan (BHD)",
    content:
      "Pada Bantuan Hidup Dasar (BHD/CPR) pasien dewasa oleh satu penolong sesuai pedoman AHA, rasio kompresi dada terhadap ventilasi buatan adalah...",
    explanation:
      "Pedoman AHA menetapkan rasio kompresi : ventilasi dewasa sebesar 30 : 2 dengan kecepatan kompresi 100-120 kali/menit dan kedalaman 5-6 cm.",
    options: [
      { label: "A", content: "15 : 2", scoreWeight: 0 },
      { label: "B", content: "30 : 2", scoreWeight: 5 },
      { label: "C", content: "15 : 1", scoreWeight: 0 },
      { label: "D", content: "5 : 1", scoreWeight: 0 },
      { label: "E", content: "20 : 4", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Keperawatan Medikal Bedah",
    content:
      "Posisi tempat tidur yang paling dianjurkan untuk membantu mengurangi sesak napas (dispnea) pada pasien gagal jantung atau PPOK sadar adalah...",
    explanation:
      "Posisi Semi-Fowler (30-45 derajat) atau High-Fowler (60-90 derajat) memanfaatkan gravitasi untuk menurunkan diafragma sehingga ekspansi paru lebih maksimal.",
    options: [
      { label: "A", content: "Trendelenburg", scoreWeight: 0 },
      { label: "B", content: "Semi-Fowler atau High-Fowler", scoreWeight: 5 },
      { label: "C", content: "Litotomi", scoreWeight: 0 },
      { label: "D", content: "Supinasi datar tanpa bantal", scoreWeight: 0 },
      { label: "E", content: "Pronasi penuh", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Pengendalian Infeksi",
    content:
      "Pembuangan jarum suntik bekas pakai di ruang tindakan keperawatan harus dilakukan dengan cara...",
    explanation:
      "Untuk mencegah cedera tertusuk jarum (needle stick injury) dan penularan patogen darah, jarum suntik tidak boleh ditutup ulang (no recapping) dan langsung dibuang ke wadah tahan tusuk (safety box).",
    options: [
      { label: "A", content: "Menutup ulang jarum dengan kedua tangan lalu dibuang ke plastik hitam", scoreWeight: 0 },
      { label: "B", content: "Langsung dibuang ke safety box tahan tusuk tanpa menutup ulang jarum (no recapping)", scoreWeight: 5 },
      { label: "C", content: "Membengkokkan jarum terlebih dahulu lalu diletakkan di bak instrumen", scoreWeight: 0 },
      { label: "D", content: "Merendam jarum di air sabun selama 10 menit sebelum dibuang ke tempat sampah umum", scoreWeight: 0 },
      { label: "E", content: "Memisahkan jarum dengan tangan kosong ke dalam kantong kuning tipis", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Etika Kerahasiaan",
    content:
      "Seorang teman lama menanyakan diagnosis medis pasien yang sedang dirawat di bangsal tempat Anda bertugas melalui pesan singkat. Sikap perawat yang sesuai prinsip Confidentiality adalah...",
    explanation:
      "Confidentiality mewajibkan perawat menjaga kerahasiaan informasi kesehatan pasien dan tidak menyampaikannya kepada pihak yang tidak berwenang tanpa persetujuan pasien atau ketentuan hukum.",
    options: [
      { label: "A", content: "Menjelaskan diagnosis singkat asal teman berjanji tidak menyebarkannya", scoreWeight: 0 },
      { label: "B", content: "Menolak secara sopan karena informasi medis pasien bersifat rahasia dan dilindungi kode etik", scoreWeight: 5 },
      { label: "C", content: "Mengirimkan foto hasil laboratorium pasien tanpa mencantumkan nama", scoreWeight: 0 },
      { label: "D", content: "Meminta teman datang ke ruang jaga untuk membaca rekam medis langsung", scoreWeight: 0 },
      { label: "E", content: "Menyebutkan jenis obat yang diberikan tanpa menyebut nama penyakitnya", scoreWeight: 0 },
    ],
  },
];

export const skbAuditorQuestions: QuestionSeed[] = [
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: SAP (PP No. 71 Tahun 2010)",
    content:
      "Berdasarkan PP Nomor 71 Tahun 2010 tentang Standar Akuntansi Pemerintahan (SAP), basis akuntansi yang diwajibkan bagi pemerintah pusat dan daerah di Indonesia adalah...",
    explanation:
      "PP No. 71 Tahun 2010 menetapkan penerapan SAP Berbasis Akrual untuk pengakuan pendapatan-LO, beban, aset, utang, dan ekuitas (sementara LRA tetap disusun menggunakan basis kas sesuai APBN/APBD).",
    options: [
      { label: "A", content: "Basis Kas Murni", scoreWeight: 0 },
      { label: "B", content: "Basis Akrual", scoreWeight: 5 },
      { label: "C", content: "Basis Anggaran Non-Moneter", scoreWeight: 0 },
      { label: "D", content: "Basis Likuidasi", scoreWeight: 0 },
      { label: "E", content: "Basis Nilai Pasar Historis", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: SPIP (PP No. 60 Tahun 2008)",
    content:
      "Manakah berikut ini yang BUKAN termasuk lima unsur Sistem Pengendalian Intern Pemerintah (SPIP) menurut PP Nomor 60 Tahun 2008?",
    explanation:
      "Lima unsur SPIP adalah: Lingkungan Pengendalian, Penilaian Risiko, Kegiatan Pengendalian, Informasi dan Komunikasi, serta Pemantauan Pengendalian Intern. Penetapan Tarif Pajak bukan unsur SPIP.",
    options: [
      { label: "A", content: "Lingkungan Pengendalian", scoreWeight: 0 },
      { label: "B", content: "Penilaian Risiko", scoreWeight: 0 },
      { label: "C", content: "Kegiatan Pengendalian", scoreWeight: 0 },
      { label: "D", content: "Penetapan Tarif Pajak Daerah", scoreWeight: 5 },
      { label: "E", content: "Pemantauan Pengendalian Intern", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Opini Audit BPK (UU 15/2004)",
    content:
      "Apabila auditor BPK mengalami pembatasan lingkup pemeriksaan yang sangat signifikan sehingga tidak dapat memperoleh bukti audit yang cukup dan tepat untuk menyatakan pendapat, maka opini yang diberikan adalah...",
    explanation:
      "Sesuai UU No. 15 Tahun 2004, ketidakmampuan auditor memperoleh bukti audit yang cukup dan tepat akibat pembatasan lingkup yang material dan pervasif menghasilkan opini Tidak Menyatakan Pendapat (TMP / Disclaimer).",
    options: [
      { label: "A", content: "Wajar Tanpa Pengecualian (WTP)", scoreWeight: 0 },
      { label: "B", content: "Wajar Dengan Pengecualian (WDP)", scoreWeight: 0 },
      { label: "C", content: "Tidak Wajar (TW / Adverse)", scoreWeight: 0 },
      { label: "D", content: "Tidak Menyatakan Pendapat (TMP / Disclaimer)", scoreWeight: 5 },
      { label: "E", content: "Wajar Bersyarat Parsial", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Keuangan Negara (UU 17/2003)",
    content:
      "Menurut UU Nomor 17 Tahun 2003 tentang Keuangan Negara, pejabat yang bertindak sebagai Bendahara Umum Negara (BUN) adalah...",
    explanation:
      "Presiden selaku Kepala Pemerintahan menguasakan pengelolaan fiskal dan fungsi Bendahara Umum Negara kepada Menteri Keuangan.",
    options: [
      { label: "A", content: "Ketua Badan Pemeriksa Keuangan", scoreWeight: 0 },
      { label: "B", content: "Gubernur Bank Indonesia", scoreWeight: 0 },
      { label: "C", content: "Menteri Keuangan", scoreWeight: 5 },
      { label: "D", content: "Menteri Perencanaan Pembangunan Nasional", scoreWeight: 0 },
      { label: "E", content: "Kepala BPKP", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Komponen Laporan Keuangan",
    content:
      "Laporan keuangan pemerintah yang menyajikan ikhtisar sumber, alokasi, dan pemakaian sumber daya keuangan yang dikelola pemerintah pusat/daerah dibandingkan dengan anggarannya dalam satu periode disebut...",
    explanation:
      "Laporan Realisasi Anggaran (LRA) membandingkan realisasi pendapatan-LRA, belanja, transfer, surplus/defisit, dan pembiayaan terhadap anggarannya.",
    options: [
      { label: "A", content: "Neraca", scoreWeight: 0 },
      { label: "B", content: "Laporan Realisasi Anggaran (LRA)", scoreWeight: 5 },
      { label: "C", content: "Laporan Arus Kas", scoreWeight: 0 },
      { label: "D", content: "Laporan Perubahan Ekuitas", scoreWeight: 0 },
      { label: "E", content: "Catatan atas Laporan Keuangan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Audit Kinerja (3E)",
    content:
      "Audit kinerja atas pengelolaan keuangan negara menilai tiga aspek utama yang dikenal dengan prinsip 3E, yaitu...",
    explanation:
      "Pasal 4 ayat (3) UU No. 15 Tahun 2004 menegaskan pemeriksaan kinerja mencakup aspek Ekonomi, Efisiensi, dan Efektivitas (3E).",
    options: [
      { label: "A", content: "Ekonomi, Efisiensi, dan Efektivitas", scoreWeight: 5 },
      { label: "B", content: "Ekuitas, Estimasi, dan Evaluasi", scoreWeight: 0 },
      { label: "C", content: "Etika, Eksekusi, dan Ekspansi", scoreWeight: 0 },
      { label: "D", content: "Ekonomi, Elastisitas, dan Ekspektasi", scoreWeight: 0 },
      { label: "E", content: "Efisiensi, Entitas, dan Ekuivalensi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Peran APIP",
    content:
      "Aparat Pengawasan Intern Pemerintah (APIP) yang melakukan pengawasan intern terhadap akuntabilitas keuangan negara/daerah di tingkat kementerian/lembaga adalah...",
    explanation:
      "Inspektorat Jenderal (atau nama lain yang secara fungsional melaksanakan pengawasan intern) merupakan APIP pada tingkat kementerian/lembaga, sedangkan BPK adalah pemeriksa eksternal.",
    options: [
      { label: "A", content: "Badan Pemeriksa Keuangan (BPK)", scoreWeight: 0 },
      { label: "B", content: "Inspektorat Jenderal", scoreWeight: 5 },
      { label: "C", content: "Komisi XI DPR RI", scoreWeight: 0 },
      { label: "D", content: "Mahkamah Agung", scoreWeight: 0 },
      { label: "E", content: "Kantor Pelayanan Pajak", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Independensi Auditor",
    content:
      "Jika seorang auditor ditugaskan memeriksa unit kerja tempat saudara kandungnya menjabat sebagai Pejabat Pembuat Komitmen (PPK), tindakan profesional yang wajib dilakukan auditor adalah...",
    explanation:
      "Hubungan keluarga dekat dengan auditi menimbulkan ancaman benturan kepentingan terhadap independensi dalam penampilan maupun kenyataan; auditor wajib mengungkapkannya kepada pimpinan dan mengundurkan diri dari penugasan tersebut.",
    options: [
      { label: "A", content: "Tetap menerima penugasan asal berusaha bersikap tegas", scoreWeight: 0 },
      { label: "B", content: "Mengungkapkan potensi benturan kepentingan kepada pimpinan dan meminta penggantian penugasan", scoreWeight: 5 },
      { label: "C", content: "Menyelesaikan audit lebih cepat tanpa memberitahu anggota tim lain", scoreWeight: 0 },
      { label: "D", content: "Menyerahkan seluruh pengujian substantif kepada auditi", scoreWeight: 0 },
      { label: "E", content: "Hanya mengaudit dokumen tahun sebelumnya saja", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Bukti Audit",
    content:
      "Di antara jenis bukti audit berikut, bukti yang umumnya memiliki tingkat keandalan (reliability) paling tinggi adalah...",
    explanation:
      "Bukti eksternal independen yang diperoleh langsung oleh auditor (seperti konfirmasi saldo langsung dari bank kepada auditor) jauh lebih andal dibanding pernyataan lisan atau dokumen internal semata.",
    options: [
      { label: "A", content: "Pernyataan lisan dari bendahara pengeluaran", scoreWeight: 0 },
      { label: "B", content: "Konfirmasi tertulis langsung dari bank eksternal kepada auditor", scoreWeight: 5 },
      { label: "C", content: "Fotokopi kuitansi tanpa tanda tangan dan stempel", scoreWeight: 0 },
      { label: "D", content: "Catatan memo tidak resmi di buku harian staf", scoreWeight: 0 },
      { label: "E", content: "Estimasi persediaan tanpa penghitungan fisik", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Klasifikasi Belanja Negara",
    content:
      "Pengeluaran anggaran pemerintah untuk memperoleh aset tetap berupa pembangunan gedung pelayanan baru yang memiliki masa manfaat lebih dari 12 bulan diklasifikasikan sebagai...",
    explanation:
      "Belanja Modal adalah pengeluaran anggaran untuk perolehan aset tetap dan aset lainnya yang memberi manfaat lebih dari satu periode akuntansi (lebih dari 12 bulan).",
    options: [
      { label: "A", content: "Belanja Pegawai", scoreWeight: 0 },
      { label: "B", content: "Belanja Barang Habis Pakai", scoreWeight: 0 },
      { label: "C", content: "Belanja Modal", scoreWeight: 5 },
      { label: "D", content: "Belanja Subsidi", scoreWeight: 0 },
      { label: "E", content: "Belanja Hibah", scoreWeight: 0 },
    ],
  },
];
