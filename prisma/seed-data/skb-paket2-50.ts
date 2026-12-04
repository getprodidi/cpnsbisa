import { QuestionSeed } from "./skd-questions";

// ================= 1. SKB PRANATA KOMPUTER PAKET 2 (10 SOAL) =================
export const skbPrakomPaket2: QuestionSeed[] = [
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: REST API & HTTP Status Code",
    content:
      "Dalam arsitektur RESTful API, kode status HTTP yang paling tepat dikembalikan server ketika klien berhasil membuat sumber daya baru melalui metode POST adalah...",
    explanation:
      "HTTP 201 Created menandakan permintaan berhasil dan sumber daya baru telah dibuat. 200 OK untuk respons sukses umum, 204 No Content tanpa body, 400 Bad Request kesalahan klien, dan 409 Conflict bentrok data.",
    options: [
      { label: "A", content: "200 OK", scoreWeight: 0 },
      { label: "B", content: "201 Created", scoreWeight: 5 },
      { label: "C", content: "204 No Content", scoreWeight: 0 },
      { label: "D", content: "304 Not Modified", scoreWeight: 0 },
      { label: "E", content: "409 Conflict", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Basis Data (ACID Transaction)",
    content:
      "Pada transaksi basis data relasional (ACID), sifat yang menjamin seluruh rangkaian perintah dalam satu transaksi dijalankan sampai tuntas sepenuhnya atau dibatalkan seluruhnya (rollback) bila terjadi kegagalan adalah...",
    explanation:
      "Atomicity (atomisitas) memastikan transaksi bersifat all-or-nothing. Consistency menjaga validitas aturan data, Isolation memisahkan transaksi konkuren, dan Durability menjamin data yang sudah commit tetap tersimpan permanen.",
    options: [
      { label: "A", content: "Atomicity", scoreWeight: 5 },
      { label: "B", content: "Consistency", scoreWeight: 0 },
      { label: "C", content: "Isolation", scoreWeight: 0 },
      { label: "D", content: "Durability", scoreWeight: 0 },
      { label: "E", content: "Availability", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Keamanan Aplikasi (XSS)",
    content:
      "Jenis kerentanan keamanan web di mana penyerang menyisipkan skrip berbahaya ke halaman web yang kemudian dijalankan pada browser pengguna lain disebut...",
    explanation:
      "Cross-Site Scripting (XSS) terjadi ketika input tidak disanitasi/di-encode dengan benar sehingga browser mengeksekusi skrip jahat milik penyerang di konteks situs tepercaya.",
    options: [
      { label: "A", content: "DDoS Amplification", scoreWeight: 0 },
      { label: "B", content: "Cross-Site Scripting (XSS)", scoreWeight: 5 },
      { label: "C", content: "ARP Spoofing", scoreWeight: 0 },
      { label: "D", content: "Buffer Underflow", scoreWeight: 0 },
      { label: "E", content: "DNS Poisoning", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Jaringan & Subnetting CIDR",
    content:
      "Pada jaringan IPv4 dengan prefiks CIDR /26 (subnet mask 255.255.255.192), berapakah jumlah alamat host valid yang dapat digunakan perangkat?",
    explanation:
      "Prefiks /26 menyisakan 32 - 26 = 6 bit host. Total alamat = 2^6 = 64. Dikurangi 1 alamat network dan 1 alamat broadcast, sehingga host valid = 64 - 2 = 62.",
    options: [
      { label: "A", content: "30 host", scoreWeight: 0 },
      { label: "B", content: "62 host", scoreWeight: 5 },
      { label: "C", content: "64 host", scoreWeight: 0 },
      { label: "D", content: "126 host", scoreWeight: 0 },
      { label: "E", content: "254 host", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: SPBE Perpres 95/2018",
    content:
      "Peraturan Presiden Nomor 95 Tahun 2018 menjadi landasan utama penyelenggaraan pemerintahan berbasis elektronik terpadu di Indonesia yang dikenal dengan istilah...",
    explanation:
      "Perpres 95 Tahun 2018 mengatur Sistem Pemerintahan Berbasis Elektronik (SPBE) untuk mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, dan akuntabel.",
    options: [
      { label: "A", content: "Sistem Pemerintahan Berbasis Elektronik (SPBE)", scoreWeight: 5 },
      { label: "B", content: "Sistem Informasi Desa Nasional", scoreWeight: 0 },
      { label: "C", content: "Sistem Perdagangan Elektronik Swasta", scoreWeight: 0 },
      { label: "D", content: "Sistem Jaringan Telekomunikasi Komersial", scoreWeight: 0 },
      { label: "E", content: "Sistem Penyiaran Digital Nasional", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Kontainerisasi & DevOps",
    content:
      "Perbedaan utama antara container (seperti Docker) dan Virtual Machine (VM) tradisional adalah...",
    explanation:
      "Container berbagi kernel sistem operasi host sehingga jauh lebih ringan dan cepat dijalankan, sedangkan setiap VM membawa sistem operasi tamu (guest OS) sendiri di atas hypervisor.",
    options: [
      { label: "A", content: "Container memerlukan sistem operasi tamu penuh di setiap instance, sedangkan VM tidak", scoreWeight: 0 },
      { label: "B", content: "Container berbagi kernel OS host sehingga lebih ringan dibandingkan VM yang menjalankan guest OS terpisah", scoreWeight: 5 },
      { label: "C", content: "Container hanya dapat berjalan pada sistem operasi Windows Server", scoreWeight: 0 },
      { label: "D", content: "VM tidak dapat menjalankan lebih dari satu aplikasi dalam satu server fisik", scoreWeight: 0 },
      { label: "E", content: "Container tidak mendukung isolasi proses maupun jaringan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Kriptografi & Penyimpanan Password",
    content:
      "Metode yang paling aman untuk menyimpan kata sandi pengguna di dalam basis data aplikasi modern adalah...",
    explanation:
      "Password harus disimpan menggunakan fungsi hash kriptografis satu arah yang lambat dan memakai salt unik per pengguna (seperti Argon2id, bcrypt, atau scrypt), bukan plaintext atau MD5/SHA-1 tanpa salt.",
    options: [
      { label: "A", content: "Menyimpan dalam bentuk teks biasa agar mudah dicocokkan saat lupa sandi", scoreWeight: 0 },
      { label: "B", content: "Menggunakan encoding Base64 standar", scoreWeight: 0 },
      { label: "C", content: "Menggunakan algoritma hashing lambat dengan salt unik seperti Argon2 atau bcrypt", scoreWeight: 5 },
      { label: "D", content: "Menggunakan hash MD5 murni tanpa salt", scoreWeight: 0 },
      { label: "E", content: "Menyimpan langsung di dalam berkas JavaScript sisi klien", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Indeks Basis Data",
    content:
      "Dampak utama dari menambahkan indeks B-Tree pada kolom yang sering dipakai di klausa WHERE tabel berukuran jutaan baris adalah...",
    explanation:
      "Indeks B-Tree mempercepat pencarian (SELECT/WHERE/JOIN) secara signifikan (O(log n)), tetapi menambah sedikit overhead ruang penyimpanan dan waktu saat operasi tulis (INSERT/UPDATE/DELETE) karena indeks ikut diperbarui.",
    options: [
      { label: "A", content: "Mempercepat query pencarian (SELECT), dengan sedikit tambahan biaya saat INSERT/UPDATE/DELETE", scoreWeight: 5 },
      { label: "B", content: "Menghapus kebutuhan primary key pada seluruh tabel", scoreWeight: 0 },
      { label: "C", content: "Mempercepat INSERT dan menghemat 90% kapasitas disk", scoreWeight: 0 },
      { label: "D", content: "Mengubah tabel relasional menjadi basis data graf", scoreWeight: 0 },
      { label: "E", content: "Membuat kolom tidak dapat lagi diurutkan dengan ORDER BY", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: Struktur Data Antrean & Tumpukan",
    content:
      "Struktur data yang menerapkan prinsip LIFO (Last In, First Out) dan umum dipakai pada mekanisme pemanggilan fungsi (call stack) serta fitur Undo adalah...",
    explanation:
      "Stack (tumpukan) bekerja dengan prinsip LIFO (elemen terakhir masuk menjadi yang pertama keluar), sedangkan Queue (antrean) menggunakan prinsip FIFO (First In, First Out).",
    options: [
      { label: "A", content: "Queue", scoreWeight: 0 },
      { label: "B", content: "Stack", scoreWeight: 5 },
      { label: "C", content: "Linked List", scoreWeight: 0 },
      { label: "D", content: "Hash Table", scoreWeight: 0 },
      { label: "E", content: "Priority Queue", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-prakom",
    sourceNote: "Kisi-kisi SKB Pranata Komputer: UU PDP No. 27 Tahun 2022",
    content:
      "Berdasarkan UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), apabila terjadi kegagalan pelindungan data pribadi (kebocoran data), Pengendali Data Pribadi wajib menyampaikan pemberitahuan tertulis paling lambat...",
    explanation:
      "Pasal 46 ayat (1) UU Nomor 27 Tahun 2022 mewajibkan Pengendali Data Pribadi menyampaikan pemberitahuan tertulis paling lambat 3 x 24 jam (72 jam) kepada Subjek Data Pribadi dan lembaga terkait.",
    options: [
      { label: "A", content: "1 x 24 jam", scoreWeight: 0 },
      { label: "B", content: "3 x 24 jam", scoreWeight: 5 },
      { label: "C", content: "7 x 24 jam", scoreWeight: 0 },
      { label: "D", content: "14 hari kerja", scoreWeight: 0 },
      { label: "E", content: "30 hari kalender", scoreWeight: 0 },
    ],
  },
];

// ================= 2. SKB GURU & PEDAGOGIK PAKET 2 (10 SOAL) =================
export const skbGuruPaket2: QuestionSeed[] = [
  {
    topicSlug: "skb-guru",
    sourceNote: "Kisi-kisi SKB Guru: Pembelajaran Berdiferensiasi",
    content:
      "Seorang guru menyajikan materi perubahan iklim menggunakan bacaan artikel, infografis, dan video pendek sesuai variasi kesiapan serta minat murid, lalu membebaskan murid memilih bentuk produk akhir (poster, esai, atau presentasi). Strategi ini merupakan penerapan...",
    explanation:
      "Pembelajaran berdiferensiasi (Carol Ann Tomlinson) menyesuaikan konten, proses, dan/atau produk berdasarkan kesiapan belajar, minat, dan profil belajar peserta didik.",
    options: [
      { label: "A", content: "Pembelajaran berdiferensiasi (konten dan produk)", scoreWeight: 5 },
      { label: "B", content: "Pembelajaran seragam berbasis ceramah tunggal", scoreWeight: 0 },
      { label: "C", content: "Pembelajaran drill hafalan mekanis", scoreWeight: 0 },
      { label: "D", content: "Asesmen sumatif terstandar nasional", scoreWeight: 0 },
      { label: "E", content: "Remedial klasikal wajib", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-guru",
    sourceNote: "Kisi-kisi SKB Guru: Asesmen Diagnostik Awal",
    content:
      "Tujuan utama guru melaksanakan asesmen awal pembelajaran (asesmen diagnostik) sebelum memasuki topik baru pada Kurikulum Merdeka adalah...",
    explanation:
      "Asesmen diagnostik memetakan kemampuan prasyarat, kesiapan belajar, serta hambatan awal murid agar guru dapat merancang pembelajaran sesuai tahap capaian (Teaching at the Right Level), bukan untuk mengisi nilai rapor.",
    options: [
      { label: "A", content: "Menentukan peringkat juara kelas pada rapor akhir semester", scoreWeight: 0 },
      { label: "B", content: "Memetakan kesiapan belajar dan penguasaan prasyarat murid untuk menyesuaikan strategi mengajar", scoreWeight: 5 },
      { label: "C", content: "Memberikan hukuman bagi murid yang belum membaca buku di rumah", scoreWeight: 0 },
      { label: "D", content: "Menggantikan seluruh asesmen sumatif akhir bab", scoreWeight: 0 },
      { label: "E", content: "Memilih murid yang tidak boleh mengikuti pembelajaran di kelas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-guru",
    sourceNote: "Kisi-kisi SKB Guru: Zona Perkembangan Proksimal (Vygotsky)",
    content:
      "Dalam teori belajar sosiokultural Lev Vygotsky, bantuan sementara yang diberikan guru atau teman sebaya yang lebih mampu secara bertahap lalu dikurangi seiring murid makin mandiri disebut...",
    explanation:
      "Scaffolding adalah dukungan sementara dalam Zone of Proximal Development (ZPD) yang secara perlahan dilepaskan saat peserta didik mampu menyelesaikan tugas secara mandiri.",
    options: [
      { label: "A", content: "Conditioning", scoreWeight: 0 },
      { label: "B", content: "Scaffolding", scoreWeight: 5 },
      { label: "C", content: "Assimilation", scoreWeight: 0 },
      { label: "D", content: "Reinforcement negatif", scoreWeight: 0 },
      { label: "E", content: "Memorization", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-guru",
    sourceNote: "Kisi-kisi SKB Guru: Taksonomi Bloom Revisi (HOTS)",
    content:
      "Level kognitif pada Taksonomi Bloom revisi Anderson dan Krathwohl yang masuk kategori keterampilan berpikir tingkat tinggi (HOTS) mencakup tingkatan...",
    explanation:
      "Taksonomi Bloom revisi terdiri dari C1 (Mengingat), C2 (Memahami), C3 (Menerapkan) sebagai LOTS, serta C4 (Menganalisis), C5 (Mengevaluasi), dan C6 (Mencipta) sebagai HOTS.",
    options: [
      { label: "A", content: "Mengingat (C1), Memahami (C2), dan Menerapkan (C3)", scoreWeight: 0 },
      { label: "B", content: "Menganalisis (C4), Mengevaluasi (C5), dan Mencipta (C6)", scoreWeight: 5 },
      { label: "C", content: "Mengingat (C1) dan Mencipta (C6) saja", scoreWeight: 0 },
      { label: "D", content: "Memahami (C2) dan Menerapkan (C3) saja", scoreWeight: 0 },
      { label: "E", content: "Meniru (P1) dan Membiasakan (P2)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-guru",
    sourceNote: "Kisi-kisi SKB Guru: Model Pembelajaran PBL vs PjBL",
    content:
      "Perbedaan mendasar antara Project-Based Learning (PjBL) dan Problem-Based Learning (PBL) yang paling tepat adalah...",
    explanation:
      "PjBL berujung pada penciptaan produk/karya nyata yang terencana dalam rentang waktu tertentu berdasarkan pertanyaan mendasar, sedangkan PBL berfokus pada investigasi dan pemecahan masalah autentik untuk membangun pemahaman konsep.",
    options: [
      { label: "A", content: "PjBL berorientasi menghasilkan produk/karya nyata terencana, sedangkan PBL berfokus pada proses penyelidikan pemecahan masalah autentik", scoreWeight: 5 },
      { label: "B", content: "PBL hanya boleh dipakai pada mata pelajaran olahraga", scoreWeight: 0 },
      { label: "C", content: "PjBL tidak melibatkan kerja kelompok maupun refleksi murid", scoreWeight: 0 },
      { label: "D", content: "PBL melarang murid mencari sumber belajar di luar buku teks", scoreWeight: 0 },
      { label: "E", content: "Keduanya tidak membutuhkan peran fasilitasi dari guru", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-guru",
    sourceNote: "Kisi-kisi SKB Guru: Kerangka TPACK",
    content:
      "Dalam pengembangan kompetensi guru abad ke-21, kerangka TPACK menekankan integrasi seimbang antara tiga ranah pengetahuan utama, yaitu...",
    explanation:
      "TPACK merupakan singkatan dari Technological, Pedagogical, and Content Knowledge: integrasi penguasaan materi ajar (Content), strategi mengajar (Pedagogy), dan pemanfaatan teknologi tepat guna (Technology).",
    options: [
      { label: "A", content: "Teknologi, Pedagogi, dan Konten Materi", scoreWeight: 5 },
      { label: "B", content: "Tata Usaha, Pembiayaan, dan Akreditasi", scoreWeight: 0 },
      { label: "C", content: "Teori, Praktik Lapangan, dan Administrasi", scoreWeight: 0 },
      { label: "D", content: "Tes Tertulis, Penilaian Sikap, dan Kehadiran", scoreWeight: 0 },
      { label: "E", content: "Teknologi, Anggaran, dan Kebijakan Sekolah", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-guru",
    sourceNote: "Kisi-kisi SKB Guru: Kriteria Ketercapaian Tujuan Pembelajaran (KKTP)",
    content:
      "Dalam Kurikulum Merdeka, pendekatan yang dianjurkan untuk menentukan Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) guna menggantikan angka KKM tunggal yang kaku meliputi...",
    explanation:
      "KKTP dapat disusun menggunakan 3 pendekatan fleksibel: deskripsi kriteria, rubrik penilaian, atau interval nilai yang disertai tindak lanjut pembelajaran.",
    options: [
      { label: "A", content: "Menetapkan satu angka mati 75 untuk semua mata pelajaran di seluruh Indonesia", scoreWeight: 0 },
      { label: "B", content: "Menggunakan deskripsi kriteria, rubrik penilaian, atau interval nilai berbasis capaian", scoreWeight: 5 },
      { label: "C", content: "Menghapus seluruh umpan balik kualitatif pada tugas murid", scoreWeight: 0 },
      { label: "D", content: "Menentukan kelulusan hanya dari nilai kehadiran harian", scoreWeight: 0 },
      { label: "E", content: "Menyamakan seluruh soal ujian tanpa memperhatikan tujuan pembelajaran", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-guru",
    sourceNote: "Kisi-kisi SKB Guru: Penelitian Tindakan Kelas (PTK)",
    content:
      "Urutan tahapan dalam satu siklus Penelitian Tindakan Kelas (PTK) menurut model Kemmis dan McTaggart adalah...",
    explanation:
      "Setiap siklus PTK terdiri atas empat tahapan berkesinambungan: Perencanaan (Plan), Pelaksanaan Tindakan (Act), Pengamatan (Observe), dan Refleksi (Reflect).",
    options: [
      { label: "A", content: "Refleksi -> Perencanaan -> Tindakan -> Pengamatan", scoreWeight: 0 },
      { label: "B", content: "Perencanaan -> Pelaksanaan Tindakan -> Pengamatan -> Refleksi", scoreWeight: 5 },
      { label: "C", content: "Pengamatan -> Hipotesis -> Eksperimen Kontrol -> Publikasi", scoreWeight: 0 },
      { label: "D", content: "Tindakan -> Refleksi -> Pengamatan -> Perencanaan", scoreWeight: 0 },
      { label: "E", content: "Evaluasi -> Ujian Akhir -> Pengamatan -> Perencanaan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-guru",
    sourceNote: "Kisi-kisi SKB Guru: Disiplin Positif & Pencegahan Perundungan",
    content:
      "Seorang murid berulang kali terlambat mengumpulkan tugas dan tampak murung saat belajar kelompok. Pendekatan disiplin positif (restitusi) yang paling tepat dilakukan guru adalah...",
    explanation:
      "Segitiga restitusi dalam disiplin positif menstabilkan identitas murid, memvalidasi kebutuhan/penyebab perilakunya, serta mengajak murid bersama-sama menyepakati solusi perbaikan tanpa mempermalukan.",
    options: [
      { label: "A", content: "Menghukumnya berdiri di depan kelas sambil membacakan nilainya di hadapan teman-teman", scoreWeight: 0 },
      { label: "B", content: "Mengajaknya berdialog secara personal dengan empati untuk menggali kendala yang dihadapi dan menyepakati langkah perbaikan bersama", scoreWeight: 5 },
      { label: "C", content: "Langsung memberikan nilai nol permanen tanpa menanyakan penyebabnya", scoreWeight: 0 },
      { label: "D", content: "Mengeluarkannya dari kelompok dan melarangnya mengikuti pelajaran", scoreWeight: 0 },
      { label: "E", content: "Membiarkannya terus tidak mengumpulkan tugas tanpa tindak lanjut", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-guru",
    sourceNote: "Kisi-kisi SKB Guru: Penguatan Literasi & Numerasi",
    content:
      "Contoh integrasi numerasi yang autentik dalam mata pelajaran non-Matematika seperti IPS atau IPA adalah...",
    explanation:
      "Numerasi bukan hanya milik pelajaran Matematika; guru IPS/IPA menguatkan numerasi dengan melatih murid membaca grafik pertumbuhan penduduk, menafsirkan skala peta, atau menganalisis tabel data hasil percobaan.",
    options: [
      { label: "A", content: "Meminta murid menghafal tabel perkalian 1 sampai 100 sebelum pelajaran IPS", scoreWeight: 0 },
      { label: "B", content: "Melatih murid membaca grafik pertumbuhan penduduk, membandingkan persentase, dan menarik kesimpulan berbasis data", scoreWeight: 5 },
      { label: "C", content: "Menyerahkan seluruh pembahasan angka hanya kepada guru Matematika", scoreWeight: 0 },
      { label: "D", content: "Menghilangkan seluruh tabel dan grafik dari buku bacaan agar lebih mudah dibaca", scoreWeight: 0 },
      { label: "E", content: "Menilai tulisan murid hanya dari jumlah halaman karangan", scoreWeight: 0 },
    ],
  },
];

// ================= 3. SKB PERAWAT PAKET 2 (10 SOAL) =================
export const skbPerawatPaket2: QuestionSeed[] = [
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Standar 3S PPNI (SDKI, SLKI, SIKI)",
    content:
      "Dalam rangkaian asuhan keperawatan berbasis 3S yang diterbitkan PPNI, urutan penggunaan standar mulai dari penegakan diagnosis, penetapan luaran, hingga rencana tindakan adalah...",
    explanation:
      "SDKI (Standar Diagnosis Keperawatan Indonesia) menetapkan diagnosis, SLKI (Standar Luaran Keperawatan Indonesia) menetapkan tujuan/kriteria hasil, dan SIKI (Standar Intervensi Keperawatan Indonesia) menetapkan tindakan keperawatan.",
    options: [
      { label: "A", content: "SIKI -> SLKI -> SDKI", scoreWeight: 0 },
      { label: "B", content: "SDKI -> SLKI -> SIKI", scoreWeight: 5 },
      { label: "C", content: "SLKI -> SDKI -> SIKI", scoreWeight: 0 },
      { label: "D", content: "SDKI -> SIKI -> SLKI", scoreWeight: 0 },
      { label: "E", content: "SIKI -> SDKI -> SLKI", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Resusitasi Jantung Paru (BHD Dewasa AHA)",
    content:
      "Sesuai pedoman Bantuan Hidup Dasar (BHD) AHA pada pasien dewasa dengan henti jantung oleh satu penolong, rasio kompresi dada terhadap ventilasi yang direkomendasikan adalah...",
    explanation:
      "Pedoman AHA menetapkan rasio 30 kompresi dada berbanding 2 napas bantuan (30:2), dengan kecepatan 100 sampai 120 kali/menit dan kedalaman 5 sampai 6 cm (minimal 5 cm) serta recoil dada penuh.",
    options: [
      { label: "A", content: "15 kompresi : 2 ventilasi", scoreWeight: 0 },
      { label: "B", content: "30 kompresi : 2 ventilasi", scoreWeight: 5 },
      { label: "C", content: "15 kompresi : 1 ventilasi", scoreWeight: 0 },
      { label: "D", content: "5 kompresi : 1 ventilasi", scoreWeight: 0 },
      { label: "E", content: "60 kompresi : 2 ventilasi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Perhitungan Tetesan Infus",
    content:
      "Seorang pasien dewasa mendapat terapi cairan RL 500 mL yang harus habis dalam waktu 5 jam menggunakan set infus makro dengan faktor tetes 20 tetes/mL. Kecepatan tetesan infus yang harus diatur perawat adalah...",
    explanation:
      "Rumus tetesan/menit = (Volume x Faktor tetes) / (Waktu jam x 60) = (500 x 20) / (5 x 60) = 10.000 / 300 = 33,33 -> dibulatkan 33 tetes/menit.",
    options: [
      { label: "A", content: "20 tetes/menit", scoreWeight: 0 },
      { label: "B", content: "25 tetes/menit", scoreWeight: 0 },
      { label: "C", content: "33 tetes/menit", scoreWeight: 5 },
      { label: "D", content: "42 tetes/menit", scoreWeight: 0 },
      { label: "E", content: "50 tetes/menit", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Keselamatan Pasien (6 SKP & Identifikasi)",
    content:
      "Sesuai Sasaran Keselamatan Pasien (SKP 1) Kementerian Kesehatan, sebelum memberikan obat injeksi kepada pasien rawat inap, perawat wajib melakukan identifikasi pasien menggunakan minimal dua identitas aktif, yaitu...",
    explanation:
      "Identifikasi pasien wajib memakai minimal 2 identitas seperti Nama Lengkap dan Tanggal Lahir (atau Nomor Rekam Medis) secara aktif dengan mencocokkan gelang pasien. Nomor kamar atau nomor tempat tidur DILARANG digunakan sebagai identitas.",
    options: [
      { label: "A", content: "Nomor kamar dan nomor tempat tidur pasien", scoreWeight: 0 },
      { label: "B", content: "Nama lengkap dan tanggal lahir (atau nomor rekam medis) sambil mengecek gelang identitas", scoreWeight: 5 },
      { label: "C", content: "Jenis diagnosis penyakit dan nama dokter penanggung jawab", scoreWeight: 0 },
      { label: "D", content: "Warna pakaian dan nama keluarga penunggu", scoreWeight: 0 },
      { label: "E", content: "Nomor urut pendaftaran harian saja", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: 5 Momen Cuci Tangan WHO (PPI)",
    content:
      "Manakah yang BUKAN termasuk dalam '5 Momen Kebersihan Tangan' (Five Moments for Hand Hygiene) menurut WHO?",
    explanation:
      "5 Momen WHO: (1) Sebelum menyentuh pasien, (2) Sebelum tindakan aseptik, (3) Setelah terpapar cairan tubuh pasien, (4) Setelah menyentuh pasien, dan (5) Setelah menyentuh lingkungan sekitar pasien. Memasuki halaman parkir rumah sakit bukan bagian dari 5 momen klinis tersebut.",
    options: [
      { label: "A", content: "Sebelum menyentuh pasien", scoreWeight: 0 },
      { label: "B", content: "Sebelum melakukan prosedur bersih atau aseptik", scoreWeight: 0 },
      { label: "C", content: "Setelah terpapar risiko cairan tubuh pasien", scoreWeight: 0 },
      { label: "D", content: "Setelah menyentuh lingkungan sekitar pasien", scoreWeight: 0 },
      { label: "E", content: "Hanya saat tangan terlihat kotor oleh darah atau debu saja", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Penilaian GCS (Glasgow Coma Scale)",
    content:
      "Pada pengkajian kesadaran pasien trauma kepala: mata membuka saat diberi rangsang nyeri (E2), jawaban verbal berupa kata-kata tidak nyambung (V3), dan respons motorik fleksi abnormal/dekortikasi (M3). Total skor GCS pasien tersebut adalah...",
    explanation:
      "Total skor GCS = E + V + M = 2 + 3 + 3 = 8 (termasuk kategori cedera kepala berat / koma ringan yang memerlukan kewaspadaan jalan napas).",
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
    sourceNote: "Kisi-kisi SKB Perawat: Komunikasi Efektif SBAR",
    content:
      "Saat melaporkan kondisi pasien yang mendadak mengalami penurunan saturasi oksigen kepada dokter jaga melalui telepon menggunakan teknik SBAR, huruf 'B' (Background) berisi informasi mengenai...",
    explanation:
      "SBAR: Situation (keluhan/masalah terkini), Background (riwayat klinis relevan, diagnosis masuk, obat/tindakan sebelumnya), Assessment (hasil pengkajian/TTV terkini), Recommendation (usulan tindakan/konfirmasi terapi).",
    options: [
      { label: "A", content: "Usulan tindakan medis atau terapi yang diharapkan dari dokter", scoreWeight: 0 },
      { label: "B", content: "Riwayat penyakit relevan, diagnosis masuk, alergi, dan terapi yang sudah diberikan", scoreWeight: 5 },
      { label: "C", content: "Nama perawat dan nomor ekstensi ruang rawat", scoreWeight: 0 },
      { label: "D", content: "Rincian biaya administrasi rawat inap pasien", scoreWeight: 0 },
      { label: "E", content: "Jadwal shift jaga perawat hari berikutnya", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Pencegahan Luka Tekan (Dekubitus)",
    content:
      "Intervensi keperawatan mandiri yang paling utama untuk mencegah terjadinya luka tekan (ulkus dekubitus) pada pasien tirah baring total adalah...",
    explanation:
      "Alih baring (repositioning) setiap 2 jam mengurangi tekanan berkepanjangan pada tonjolan tulang, dikombinasikan dengan menjaga kulit tetap bersih/kering, nutrisi adekuat, dan penggunaan kasur dekubitus.",
    options: [
      { label: "A", content: "Melakukan alih baring (perubahan posisi) secara terjadwal setiap 2 jam", scoreWeight: 5 },
      { label: "B", content: "Memijat kuat area kulit yang memerah pada tonjolan tulang", scoreWeight: 0 },
      { label: "C", content: "Membiarkan pasien dalam posisi telentang terus-menerus agar tidak lelah", scoreWeight: 0 },
      { label: "D", content: "Mengurangi asupan cairan dan protein pasien", scoreWeight: 0 },
      { label: "E", content: "Menggunakan sprei berlapis tebal yang berlipat di bawah punggung", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Prinsip Etik Keperawatan",
    content:
      "Seorang pasien dewasa yang sadar penuh menolak pemasangan selang makan (NGT) setelah mendapat penjelasan lengkap mengenai manfaat dan risikonya. Perawat menghormati keputusan pasien dan mendokumentasikan penolakan tersebut. Prinsip etik yang diterapkan adalah...",
    explanation:
      "Autonomy (otonomi) adalah penghormatan terhadap hak pasien yang kompeten untuk mengambil keputusan sendiri atas tindakan medis terhadap tubuhnya setelah menerima informed consent.",
    options: [
      { label: "A", content: "Non-maleficence", scoreWeight: 0 },
      { label: "B", content: "Autonomy", scoreWeight: 5 },
      { label: "C", content: "Fidelity", scoreWeight: 0 },
      { label: "D", content: "Justice", scoreWeight: 0 },
      { label: "E", content: "Veracity", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-perawat",
    sourceNote: "Kisi-kisi SKB Perawat: Luas Luka Bakar (Rule of Nines)",
    content:
      "Seorang pria dewasa mengalami luka bakar derajat II mengenai seluruh lengan kanan (depan-belakang) dan seluruh dada serta perut bagian depan (trunkus anterior). Menurut metode Rule of Nines Wallace, estimasi luas luka bakar pasien adalah...",
    explanation:
      "Menurut Rule of Nines dewasa: seluruh lengan kanan = 9%, seluruh dada dan perut depan (anterior trunk) = 18%. Total luas luka bakar = 9% + 18% = 27%.",
    options: [
      { label: "A", content: "18%", scoreWeight: 0 },
      { label: "B", content: "22,5%", scoreWeight: 0 },
      { label: "C", content: "27%", scoreWeight: 5 },
      { label: "D", content: "36%", scoreWeight: 0 },
      { label: "E", content: "45%", scoreWeight: 0 },
    ],
  },
];

// ================= 4. SKB AUDITOR & KEUANGAN PAKET 2 (10 SOAL) =================
export const skbAuditorPaket2: QuestionSeed[] = [
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: 7 Komponen Laporan Keuangan Pemerintah (PP 71/2010)",
    content:
      "Berdasarkan Standar Akuntansi Pemerintahan (SAP) berbasis akrual pada PP Nomor 71 Tahun 2010, komponen laporan keuangan yang menyajikan ikhtisar sumber, alokasi, dan pemakaian sumber daya anggaran (basis kas) dibandingkan dengan anggarannya adalah...",
    explanation:
      "Laporan Realisasi Anggaran (LRA) disusun berbasis kas untuk membandingkan realisasi pendapatan, belanja, transfer, dan pembiayaan terhadap anggarannya. Sedangkan Laporan Operasional (LO) berbasis akrual.",
    options: [
      { label: "A", content: "Laporan Realisasi Anggaran (LRA)", scoreWeight: 5 },
      { label: "B", content: "Laporan Operasional (LO)", scoreWeight: 0 },
      { label: "C", content: "Laporan Perubahan Ekuitas (LPE)", scoreWeight: 0 },
      { label: "D", content: "Neraca", scoreWeight: 0 },
      { label: "E", content: "Catatan atas Laporan Keuangan (CaLK)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Pengadaan Barang/Jasa (Perpres 16/2018 jo. 12/2021)",
    content:
      "Dalam pengadaan barang/pekerjaan konstruksi/jasa lainnya menurut Perpres Nomor 16 Tahun 2018 beserta perubahannya, batas maksimal nilai paket yang dapat dilakukan melalui metode Pengadaan Langsung adalah...",
    explanation:
      "Pengadaan Langsung berlaku untuk Barang/Pekerjaan Konstruksi/Jasa Lainnya bernilai paling banyak Rp200.000.000, sedangkan untuk Jasa Konsultansi paling banyak Rp100.000.000.",
    options: [
      { label: "A", content: "Paling banyak Rp50.000.000", scoreWeight: 0 },
      { label: "B", content: "Paling banyak Rp100.000.000", scoreWeight: 0 },
      { label: "C", content: "Paling banyak Rp200.000.000", scoreWeight: 5 },
      { label: "D", content: "Paling banyak Rp500.000.000", scoreWeight: 0 },
      { label: "E", content: "Paling banyak Rp1.000.000.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Unsur SPIP (PP 60/2008)",
    content:
      "Sistem Pengendalian Intern Pemerintah (SPIP) menurut PP Nomor 60 Tahun 2008 terdiri atas lima unsur. Unsur yang menjadi fondasi perilaku etis, integritas, dan struktur organisasi pimpinan adalah...",
    explanation:
      "Lima unsur SPIP: (1) Lingkungan Pengendalian (fondasi budaya/integritas/struktur), (2) Penilaian Risiko, (3) Kegiatan Pengendalian, (4) Informasi dan Komunikasi, dan (5) Pemantauan Pengendalian Intern.",
    options: [
      { label: "A", content: "Lingkungan Pengendalian", scoreWeight: 5 },
      { label: "B", content: "Penilaian Risiko", scoreWeight: 0 },
      { label: "C", content: "Kegiatan Pengendalian", scoreWeight: 0 },
      { label: "D", content: "Informasi dan Komunikasi", scoreWeight: 0 },
      { label: "E", content: "Pemantauan Pengendalian Intern", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Model Risiko Audit",
    content:
      "Dalam teori audit, risiko bahwa prosedur pengujian substantif yang dijalankan auditor gagal mendeteksi salah saji material yang sebenarnya ada pada laporan keuangan disebut...",
    explanation:
      "Audit Risk = Inherent Risk (risiko bawaan) x Control Risk (risiko pengendalian) x Detection Risk (risiko deteksi). Detection Risk adalah satu-satunya komponen yang dapat dikendalikan langsung oleh auditor melalui perencanaan pengujian.",
    options: [
      { label: "A", content: "Risiko Bawaan (Inherent Risk)", scoreWeight: 0 },
      { label: "B", content: "Risiko Pengendalian (Control Risk)", scoreWeight: 0 },
      { label: "C", content: "Risiko Deteksi (Detection Risk)", scoreWeight: 5 },
      { label: "D", content: "Risiko Pasar (Market Risk)", scoreWeight: 0 },
      { label: "E", content: "Risiko Likuiditas (Liquidity Risk)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Opini BPK atas Laporan Keuangan",
    content:
      "Apabila auditor BPK menemukan pembatasan lingkup pemeriksaan yang sangat luas dan pervasif sehingga auditor tidak memperoleh bukti pemeriksaan yang cukup dan tepat untuk mendasari opini, maka opini yang diterbitkan adalah...",
    explanation:
      "Disclaimer of Opinion (Tidak Menyatakan Pendapat / TMP) diberikan jika auditor tidak dapat memperoleh bukti yang cukup dan tepat akibat pembatasan lingkup yang material dan pervasif.",
    options: [
      { label: "A", content: "Wajar Tanpa Pengecualian (WTP)", scoreWeight: 0 },
      { label: "B", content: "Wajar Dengan Pengecualian (WDP)", scoreWeight: 0 },
      { label: "C", content: "Tidak Wajar (TW)", scoreWeight: 0 },
      { label: "D", content: "Tidak Menyatakan Pendapat (TMP / Disclaimer)", scoreWeight: 5 },
      { label: "E", content: "Wajar Dengan Paragraf Penjelas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Audit Kinerja 3E",
    content:
      "Dalam audit kinerja sektor publik berbasis 3E (Ekonomi, Efisiensi, Efektivitas), pengujian apakah suatu program pemerintah telah mencapai target hasil (outcome) yang direncanakan termasuk penilaian aspek...",
    explanation:
      "Ekonomi = perolehan input dengan biaya hemat dan kualitas sesuai; Efisiensi = perbandingan output terhadap input; Efektivitas = tingkat pencapaian tujuan/hasil (outcome) yang ditetapkan.",
    options: [
      { label: "A", content: "Ekonomi", scoreWeight: 0 },
      { label: "B", content: "Efisiensi", scoreWeight: 0 },
      { label: "C", content: "Efektivitas", scoreWeight: 5 },
      { label: "D", content: "Ekuitas", scoreWeight: 0 },
      { label: "E", content: "Kepatuhan formal", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Hierarki Keandalan Bukti Audit",
    content:
      "Di antara jenis bukti audit berikut, manakah yang secara umum memiliki tingkat keandalan (reliability) PALING TINGGI?",
    explanation:
      "Bukti yang diperoleh langsung oleh auditor melalui inspeksi fisik atau konfirmasi tertulis langsung dari pihak ketiga independen (misalnya konfirmasi saldo bank) lebih andal dibanding pernyataan lisan atau dokumen internal auditee.",
    options: [
      { label: "A", content: "Keterangan lisan dari staf pelaksana auditee tanpa dokumen pendukung", scoreWeight: 0 },
      { label: "B", content: "Fotokopi faktur internal yang disiapkan tanpa otorisasi", scoreWeight: 0 },
      { label: "C", content: "Konfirmasi tertulis langsung dari pihak ketiga independen (seperti bank) ke auditor", scoreWeight: 5 },
      { label: "D", content: "Catatan rapat informal yang tidak ditandatangani", scoreWeight: 0 },
      { label: "E", content: "Perkiraan lisan kepala gudang terkait jumlah persediaan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Pengelolaan Keuangan Negara (UU 17/2003)",
    content:
      "Berdasarkan UU Nomor 17 Tahun 2003 tentang Keuangan Negara, pejabat yang bertindak selaku Chief Financial Officer (CFO) Pemerintah Republik Indonesia adalah...",
    explanation:
      "Presiden menguasakan pengelolaan fiskal kepada Menteri Keuangan selaku Bendahara Umum Negara (CFO), dan pengelolaan operasional anggaran kementerian kepada Menteri/Pimpinan Lembaga selaku Pengguna Anggaran (COO).",
    options: [
      { label: "A", content: "Ketua Badan Pemeriksa Keuangan", scoreWeight: 0 },
      { label: "B", content: "Menteri Keuangan", scoreWeight: 5 },
      { label: "C", content: "Gubernur Bank Indonesia", scoreWeight: 0 },
      { label: "D", content: "Kepala BPKP", scoreWeight: 0 },
      { label: "E", content: "Ketua Komisi XI DPR RI", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Klasifikasi Belanja Negara",
    content:
      "Pengeluaran anggaran untuk memperoleh aset tetap seperti pembangunan gedung puskesmas atau pembelian alat kesehatan yang memenuhi kriteria kapitalisasi dan memberi manfaat lebih dari 12 bulan dicatat sebagai...",
    explanation:
      "Pengeluaran perolehan aset tetap yang memiliki masa manfaat lebih dari 12 bulan dan memenuhi nilai kapitalisasi diklasifikasikan sebagai Belanja Modal (53xxxx).",
    options: [
      { label: "A", content: "Belanja Pegawai", scoreWeight: 0 },
      { label: "B", content: "Belanja Barang dan Jasa", scoreWeight: 0 },
      { label: "C", content: "Belanja Modal", scoreWeight: 5 },
      { label: "D", content: "Belanja Bantuan Sosial", scoreWeight: 0 },
      { label: "E", content: "Belanja Hibah", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-auditor",
    sourceNote: "Kisi-kisi SKB Auditor: Peran APIP (Three Lines Model)",
    content:
      "Dalam tata kelola pengawasan intern pemerintah, aparat seperti Inspektorat Jenderal/Inspektorat Daerah dan BPKP berperan memberikan assurance dan konsultansi independen pada lini pertahanan ke-...",
    explanation:
      "Pada Three Lines Model: Lini 1 = manajemen operasional pelaksana, Lini 2 = unit manajemen risiko & kepatuhan, Lini 3 = Audit Internal (APIP: Inspektorat/BPKP) yang independen, sedangkan BPK adalah auditor eksternal.",
    options: [
      { label: "A", content: "Lini Pertama (First Line)", scoreWeight: 0 },
      { label: "B", content: "Lini Kedua (Second Line)", scoreWeight: 0 },
      { label: "C", content: "Lini Ketiga (Third Line)", scoreWeight: 5 },
      { label: "D", content: "Auditor Eksternal di luar pemerintah", scoreWeight: 0 },
      { label: "E", content: "Lembaga Legislatif Pengesah APBN", scoreWeight: 0 },
    ],
  },
];

// ================= 5. SKB ANALIS KEBIJAKAN PAKET 2 (10 SOAL) =================
export const skbAnalisKebijakanPaket2: QuestionSeed[] = [
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Siklus Kebijakan Publik (William Dunn)",
    content:
      "Dalam siklus kebijakan publik menurut William Dunn, tahap ketika suatu isu masyarakat berhasil menarik perhatian pembuat keputusan dan masuk ke dalam prioritas pembahasan resmi pemerintah disebut...",
    explanation:
      "Penyusunan Agenda (Agenda Setting) adalah tahap awal penentuan masalah publik mana yang layak masuk agenda resmi pemerintah sebelum masuk ke formulasi, adopsi, implementasi, dan evaluasi.",
    options: [
      { label: "A", content: "Agenda Setting (Penyusunan Agenda)", scoreWeight: 5 },
      { label: "B", content: "Policy Adoption (Adopsi Kebijakan)", scoreWeight: 0 },
      { label: "C", content: "Policy Implementation (Implementasi)", scoreWeight: 0 },
      { label: "D", content: "Policy Termination (Penghentian)", scoreWeight: 0 },
      { label: "E", content: "Ex-Post Evaluation (Evaluasi Akhir)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Regulatory Impact Assessment (RIA)",
    content:
      "Metode sistematis untuk menilai potensi manfaat, biaya, serta dampak ekonomi-sosial dari suatu rancangan peraturan SEBELUM peraturan tersebut ditetapkan (ex-ante) disebut...",
    explanation:
      "Regulatory Impact Assessment (RIA) merupakan kerangka evaluasi ex-ante guna memastikan regulasi yang diterbitkan benar-benar perlu, proporsional, dan manfaatnya melampaui beban biaya kepatuhan.",
    options: [
      { label: "A", content: "Regulatory Impact Assessment (RIA)", scoreWeight: 5 },
      { label: "B", content: "Audit Forensik Keuangan", scoreWeight: 0 },
      { label: "C", content: "Survei Kepuasan Internal", scoreWeight: 0 },
      { label: "D", content: "Penyusutan Arsip Dinamis", scoreWeight: 0 },
      { label: "E", content: "Judicial Review", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Pemetaan Pemangku Kepentingan",
    content:
      "Pada matriks Power-Interest Grid untuk pemetaan pemangku kepentingan (stakeholder mapping), kelompok yang memiliki kekuasaan tinggi (High Power) sekaligus kepentingan tinggi (High Interest) terhadap kebijakan harus dikelola dengan strategi...",
    explanation:
      "Kuadran High Power - High Interest adalah Key Players yang harus dikelola secara intensif (Manage Closely) dengan pelibatan aktif sejak perumusan hingga implementasi.",
    options: [
      { label: "A", content: "Monitor saja dengan usaha minimal", scoreWeight: 0 },
      { label: "B", content: "Manage Closely (dikelola dan dilibatkan secara intensif)", scoreWeight: 5 },
      { label: "C", content: "Keep Informed tanpa perlu konsultasi", scoreWeight: 0 },
      { label: "D", content: "Diabaikan agar tidak memperlambat keputusan", scoreWeight: 0 },
      { label: "E", content: "Keep Satisfied tanpa memberi informasi rutin", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Policy Brief vs Policy Paper",
    content:
      "Ciri khas utama dari sebuah Policy Brief (Risalah Kebijakan) dibandingkan Policy Paper (Kertas Kebijakan) yang panjang adalah...",
    explanation:
      "Policy Brief ditulis ringkas (umumnya 2 sampai 4 halaman), berorientasi tindakan cepat bagi pengambil keputusan sibuk, berisi inti masalah, perbandingan opsi, dan rekomendasi konkret berbasis bukti.",
    options: [
      { label: "A", content: "Berisi ratusan halaman kajian teoritis mendalam khusus akademisi", scoreWeight: 0 },
      { label: "B", content: "Ringkas (sekitar 2 sampai 4 halaman), lugas, dan langsung menyajikan rekomendasi kebijakan aplikatif bagi pengambil keputusan", scoreWeight: 5 },
      { label: "C", content: "Tidak memerlukan data maupun bukti empiris", scoreWeight: 0 },
      { label: "D", content: "Hanya memuat riwayat sejarah tanpa opsi rekomendasi", scoreWeight: 0 },
      { label: "E", content: "Bersifat mengikat secara hukum seperti Undang-Undang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Analisis Biaya-Manfaat (CBA)",
    content:
      "Dalam Cost-Benefit Analysis (CBA) untuk menilai kelayakan beberapa alternatif proyek kebijakan publik, suatu alternatif dinyatakan layak secara ekonomi apabila rasio Benefit-Cost Ratio (BCR) bernilai...",
    explanation:
      "BCR = Present Value Manfaat / Present Value Biaya. Proyek layak secara ekonomi bila BCR > 1 (manfaat melebihi biaya, atau Net Present Value > 0).",
    options: [
      { label: "A", content: "Kurang dari 0 (BCR < 0)", scoreWeight: 0 },
      { label: "B", content: "Di antara 0 dan 0,5", scoreWeight: 0 },
      { label: "C", content: "Tepat sama dengan 0", scoreWeight: 0 },
      { label: "D", content: "Lebih besar dari 1 (BCR > 1)", scoreWeight: 5 },
      { label: "E", content: "Kurang dari 1 (BCR < 1)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Partisipasi Bermakna (UU 13/2022)",
    content:
      "Sesuai Putusan MK dan UU Nomor 13 Tahun 2022 (Perubahan Kedua UU 12/2011), pemenuhan partisipasi masyarakat yang bermakna (meaningful participation) dalam pembentukan peraturan mencakup tiga hak utama, yaitu...",
    explanation:
      "Meaningful participation meliputi 3 prasyarat: (1) hak untuk didengarkan pendapatnya (right to be heard), (2) hak untuk dipertimbangkan pendapatnya (right to be considered), dan (3) hak untuk mendapatkan penjelasan atau jawaban (right to be explained).",
    options: [
      { label: "A", content: "Hak didengarkan, hak dipertimbangkan, dan hak mendapatkan penjelasan atas pendapat yang diberikan", scoreWeight: 5 },
      { label: "B", content: "Hak memilih, hak dipilih, dan hak membentuk partai", scoreWeight: 0 },
      { label: "C", content: "Hak membubarkan sidang, hak memveto UU, dan hak mengatur anggaran", scoreWeight: 0 },
      { label: "D", content: "Hak menulis naskah tanpa sosialisasi publik", scoreWeight: 0 },
      { label: "E", content: "Hak menerima honorarium konsultasi publik", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Logframe (Input-Output-Outcome-Impact)",
    content:
      "Pada kerangka kerja logis (Logical Framework) program pelatihan vokasi bagi pencari kerja, meningkatnya persentase lulusan pelatihan yang berhasil memperoleh pekerjaan layak dalam 6 bulan termasuk indikator tingkat...",
    explanation:
      "Input = anggaran/instruktur; Output = jumlah peserta dilatih/sertifikat terbit; Outcome = perubahan langsung pada penerima manfaat (lulusan terserap kerja); Impact = dampak jangka panjang (penurunan angka pengangguran & kemiskinan daerah).",
    options: [
      { label: "A", content: "Input", scoreWeight: 0 },
      { label: "B", content: "Aktivitas", scoreWeight: 0 },
      { label: "C", content: "Output", scoreWeight: 0 },
      { label: "D", content: "Outcome", scoreWeight: 5 },
      { label: "E", content: "Prosedur administrasi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Analisis Pohon Masalah (Problem Tree)",
    content:
      "Dalam teknik analisis Pohon Masalah (Problem Tree), bagian 'akar pohon' digunakan untuk memetakan...",
    explanation:
      "Pada Problem Tree: Batang = Masalah Utama (Core Problem), Akar = Akar Penyebab (Root Causes), dan Cabang/Daun = Akibat/Dampak (Effects).",
    options: [
      { label: "A", content: "Akar penyebab masalah utama (root causes)", scoreWeight: 5 },
      { label: "B", content: "Dampak jangka panjang yang dirasakan masyarakat", scoreWeight: 0 },
      { label: "C", content: "Daftar anggaran yang diusulkan tiap unit", scoreWeight: 0 },
      { label: "D", content: "Nama pejabat penanggung jawab program", scoreWeight: 0 },
      { label: "E", content: "Hasil survei kepuasan pasca-implementasi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Regulatory Sandbox",
    content:
      "Ruang uji coba regulasi yang aman dan terbatas ruang lingkup maupun waktunya bagi inovasi layanan baru (seperti fintech atau healthtech) agar pemerintah dapat mengamati risiko sebelum menerbitkan regulasi permanen disebut...",
    explanation:
      "Regulatory Sandbox memungkinkan inovasi diuji dalam lingkungan terkendali bersama regulator sehingga kebijakan yang dirumuskan adaptif sekaligus melindungi konsumen.",
    options: [
      { label: "A", content: "Deregulasi total tanpa pengawasan", scoreWeight: 0 },
      { label: "B", content: "Regulatory Sandbox", scoreWeight: 5 },
      { label: "C", content: "Moratorium perizinan permanen", scoreWeight: 0 },
      { label: "D", content: "Sentralisasi monopoli", scoreWeight: 0 },
      { label: "E", content: "Disposisi administratif", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "skb-analis-kebijakan",
    sourceNote: "Kisi-kisi SKB Analis Kebijakan: Teori Implementasi Edward III",
    content:
      "Menurut George C. Edward III, empat variabel kunci yang menentukan keberhasilan atau kegagalan implementasi kebijakan publik adalah...",
    explanation:
      "Model implementasi George C. Edward III mencakup 4 faktor saling terkait: Komunikasi (Communication), Sumber Daya (Resources), Disposisi/Sikap Pelaksana (Disposition), dan Struktur Birokrasi (Bureaucratic Structure).",
    options: [
      { label: "A", content: "Komunikasi, Sumber Daya, Disposisi Pelaksana, dan Struktur Birokrasi", scoreWeight: 5 },
      { label: "B", content: "Harga, Produk, Tempat, dan Promosi", scoreWeight: 0 },
      { label: "C", content: "Kekuatan, Kelemahan, Peluang, dan Ancaman", scoreWeight: 0 },
      { label: "D", content: "Politik, Ekonomi, Sosial, dan Teknologi", scoreWeight: 0 },
      { label: "E", content: "Perencanaan, Penganggaran, Lelang, dan Audit", scoreWeight: 0 },
    ],
  },
];
