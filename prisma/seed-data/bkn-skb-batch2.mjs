// Curated SKB BKN 2026 Expansion - Batch 2 (4 Formasi, 40 Soal HOTS, 4 Modul Kisi-kisi)
// Covers: Pemasyarakatan, Keimigrasian & HAM, Analis Perkara Peradilan & Jaksa, Radiografer & Penunjang Medis

export const BKN_SKB_BATCH_2 = [
  {
    formasi: {
      name: "Pengaman & Pembina Pemasyarakatan (Kemenimipas)",
      slug: "pemasyarakatan",
      description:
        "Kompetensi teknis UU No. 22 Tahun 2022 tentang Pemasyarakatan, tugas Pengaman Pemasyarakatan, hak & pembinaan warga binaan, Bapas/Litmas, serta SOP pengamanan Lapas/Rutan.",
      iconKey: "shield",
    },
    topic: {
      name: "SKB Pemasyarakatan (Kemenimipas)",
      slug: "skb-pemasyarakatan",
    },
    pkg: {
      title: "Latihan SKB Pengaman & Pembina Pemasyarakatan (Kemenimipas)",
      slug: "skb-pemasyarakatan-paket-1",
      description:
        "10 soal kompetensi teknis pemasyarakatan: UU No. 22/2022, hak warga binaan, syarat remisi/PB, tugas Pengaman Lapas/Rutan, Penelitian Kemasyarakatan (Bapas), dan HAM tahanan.",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Pengaman & Pembina Pemasyarakatan",
      slug: "skb-pemasyarakatan-kisi-kisi",
      summary:
        "Rangkuman UU No. 22 Tahun 2022 tentang Pemasyarakatan, fungsi Lapas/Rutan/LPKA/Bapas, standar pengamanan (geledah, P2U, kontrol blok), hak remisi & integrasi, serta peran Pembimbing Kemasyarakatan.",
      estimatedReadMin: 6,
      orderNumber: 36,
      contentMarkdown: `Rumpun ini mencakup **Pengaman Pemasyarakatan Pemula**, **Pembina Keamanan Pemasyarakatan Ahli Pertama**, **Pembimbing Kemasyarakatan Ahli Pertama**, dan **Asisten Pembimbing Kemasyarakatan Terampil**.

## 1. Landasan Hukum Utama: UU No. 22 Tahun 2022 tentang Pemasyarakatan
Menggantikan UU No. 12 Tahun 1995, UU Pemasyarakatan terbaru menegaskan tujuan **reintegrasi sosial** (bukan balas dendam) serta pemenuhan HAM.
- **Fungsi Pemasyarakatan (Pasal 4):** Pelayanan, Pembinaan, Pembimbingan Kemasyarakatan, Perawatan, Pengamanan, dan Pengamatan.
- **Unit Pelaksana Teknis (UPT):**
  - **Rutan:** tempat tersangka/terdakwa ditahan selama proses penyidikan, penuntutan, dan pemeriksaan pengadilan.
  - **Lapas:** tempat melaksanakan pembinaan narapidana.
  - **LPKA:** Lembaga Pembinaan Khusus Anak (untuk anak binaan).
  - **Bapas:** Balai Pemasyarakatan, bertugas membuat **Penelitian Kemasyarakatan (Litmas)**, pendampingan, pembimbingan, dan pengawasan.

## 2. Hak Bersyarat Narapidana (Pasal 10 UU 22/2022)
Narapidana yang memenuhi syarat berkelakuan baik, aktif mengikuti program pembinaan, dan menunjukkan penurunan tingkat risiko berhak atas:
- **Remisi** (pengurangan masa pidana)
- **Asimilasi**, **Cuti Mengunjungi/Dikunjungi Keluarga**, **Cuti Bersyarat (CB)**, **Cuti Menjelang Bebas (CMB)**, dan **Pembebasan Bersyarat (PB)**.

## 3. Prinsip Dasar Pengamanan Lapas & Rutan
- **P2U (Pengamanan Pintu Utama):** gerbang kendali keluar-masuk orang, barang, dan kendaraan; wajib penggeledahan menyeluruh untuk mencegah **Halinar** (HP, pungli, dan narkoba).
- **Deteksi Dini & Kontrol Keliling (Troling):** mencegah pelarian, perkelahian, dan peredaran barang terlarang.
- **Penggunaan Kekuatan Secara Proporsional:** kekerasan fisik/penyiksaan terhadap tahanan dilarang keras; tindakan pengamanan mengedepankan persuasi, prosedur bertahap, dan penghormatan martabat manusia.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Undang-Undang terbaru yang menggantikan UU No. 12 Tahun 1995 sebagai landasan hukum utama penyelenggaraan Sistem Pemasyarakatan di Indonesia adalah...",
        options: [
          { label: "A", content: "UU No. 22 Tahun 2022 tentang Pemasyarakatan", scoreWeight: 5 },
          { label: "B", content: "UU No. 6 Tahun 2011 tentang Keimigrasian", scoreWeight: 0 },
          { label: "C", content: "UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara", scoreWeight: 0 },
          { label: "D", content: "UU No. 39 Tahun 1999 tentang Hak Asasi Manusia", scoreWeight: 0 },
          { label: "E", content: "UU No. 2 Tahun 2002 tentang Kepolisian", scoreWeight: 0 },
        ],
        explanation:
          "UU No. 22 Tahun 2022 tentang Pemasyarakatan secara resmi mencabut dan menggantikan UU No. 12 Tahun 1995 dengan penguatan paradigma reintegrasi sosial dan sistem peradilan pidana terpadu.",
        sourceNote: "UU No. 22 Tahun 2022 tentang Pemasyarakatan",
      },
      {
        orderNumber: 2,
        content:
          "Unit Pelaksana Teknis Pemasyarakatan yang bertugas khusus membuat Penelitian Kemasyarakatan (Litmas), mendampingi anak yang berkonflik dengan hukum, serta membimbing klien pembebasan bersyarat adalah...",
        options: [
          { label: "A", content: "Rumah Tahanan Negara (Rutan)", scoreWeight: 0 },
          { label: "B", content: "Balai Pemasyarakatan (Bapas)", scoreWeight: 5 },
          { label: "C", content: "Rumah Penyimpanan Benda Sitaan Negara (Rupbasan)", scoreWeight: 0 },
          { label: "D", content: "Lembaga Pemasyarakatan (Lapas)", scoreWeight: 0 },
          { label: "E", content: "Kantor Imigrasi", scoreWeight: 0 },
        ],
        explanation:
          "Bapas melalui Pembimbing Kemasyarakatan (PK) melaksanakan tugas Litmas, pendampingan (termasuk diversi anak), pembimbingan, dan pengawasan klien pemasyarakatan.",
        sourceNote: "UU No. 22 Tahun 2022 & UU SPPA",
      },
      {
        orderNumber: 3,
        content:
          "Saat bertugas di pos Pengamanan Pintu Utama (P2U) Lapas, seorang pengunjung mengaku kerabat dekat pejabat dan menolak barang bawaannya digeledah petugas. Sikap paling tepat sesuai SOP pengamanan pemasyarakatan adalah...",
        options: [
          { label: "A", content: "Meloloskan barang bawaan tanpa pemeriksaan demi menjaga hubungan baik", scoreWeight: 0 },
          { label: "B", content: "Menolak masuk dengan nada tinggi dan mengusir pengunjung di depan antrean", scoreWeight: 0 },
          { label: "C", content: "Tetap menerapkan pemeriksaan barang secara sopan, tegas, dan tanpa diskriminasi sesuai SOP, serta melapor ke komandan jaga bila pengunjung menolak", scoreWeight: 5 },
          { label: "D", content: "Meminta imbalan uang administrasi sebagai jaminan keamanan", scoreWeight: 0 },
          { label: "E", content: "Menyuruh warga binaan lain memeriksa tas pengunjung tersebut", scoreWeight: 0 },
        ],
        explanation:
          "P2U merupakan benteng utama pencegahan masuknya barang terlarang (narkoba, HP, senjata tajam). Pemeriksaan berlaku sama bagi semua pengunjung dengan sikap humanis dan tegas.",
        sourceNote: "SOP Pengamanan Lapas & Rutan Kemenimipas",
      },
      {
        orderNumber: 4,
        content:
          "Dalam UU No. 22 Tahun 2022, pengurangan masa menjalani pidana yang diberikan kepada narapidana yang memenuhi syarat berkelakuan baik, aktif mengikuti pembinaan, dan menunjukkan penurunan risiko disebut...",
        options: [
          { label: "A", content: "Grasi", scoreWeight: 0 },
          { label: "B", content: "Amnesti", scoreWeight: 0 },
          { label: "C", content: "Remisi", scoreWeight: 5 },
          { label: "D", content: "Abolisi", scoreWeight: 0 },
          { label: "E", content: "Rehabilitasi", scoreWeight: 0 },
        ],
        explanation:
          "Remisi adalah pengurangan masa menjalani pidana bagi narapidana/anak binaan yang memenuhi persyaratan administratif dan substantif sesuai UU Pemasyarakatan.",
        sourceNote: "Pasal 10 UU No. 22 Tahun 2022",
      },
      {
        orderNumber: 5,
        content:
          "Perbedaan mendasar antara Rumah Tahanan Negara (Rutan) dan Lembaga Pemasyarakatan (Lapas) adalah...",
        options: [
          { label: "A", content: "Rutan menampung narapidana seumur hidup, sedangkan Lapas hanya untuk denda ringan", scoreWeight: 0 },
          { label: "B", content: "Rutan tempat tersangka/terdakwa ditahan selama proses peradilan belum berkekuatan hukum tetap, sedangkan Lapas tempat pembinaan narapidana yang putusannya telah inkrah", scoreWeight: 5 },
          { label: "C", content: "Rutan dikelola Polri, sedangkan Lapas dikelola Mahkamah Agung", scoreWeight: 0 },
          { label: "D", content: "Rutan khusus warga negara asing, sedangkan Lapas khusus WNI", scoreWeight: 0 },
          { label: "E", content: "Tidak ada perbedaan fungsi hukum antara Rutan dan Lapas", scoreWeight: 0 },
        ],
        explanation:
          "Rutan menyelenggarakan fungsi pelayanan tahanan yang masih dalam proses penyidikan/penuntutan/persidangan; Lapas membina narapidana yang telah mendapat putusan berkekuatan hukum tetap.",
        sourceNote: "UU No. 22 Tahun 2022 tentang Pemasyarakatan",
      },
      {
        orderNumber: 6,
        content:
          "Program strategis pemasyarakatan 'Zero Halinar' di lingkungan Lapas dan Rutan merupakan kependekan dari bebas...",
        options: [
          { label: "A", content: "Hukuman, Aliensi, dan Napi Remaja", scoreWeight: 0 },
          { label: "B", content: "Handphone ilegal, Pungutan liar, dan Narkoba", scoreWeight: 5 },
          { label: "C", content: "Huru-hara, Aksi mogok, dan Larangan besuk", scoreWeight: 0 },
          { label: "D", content: "Hambatan layanan, Limbah, dan Kerusakan bangunan", scoreWeight: 0 },
          { label: "E", content: "Hak khusus, Akses keluar, dan Narapidana asing", scoreWeight: 0 },
        ],
        explanation:
          "Zero Halinar adalah komitmen pemasyarakatan untuk memberantas peredaran Handphone ilegal, Pungutan liar (pungli), dan Narkoba di dalam Lapas/Rutan.",
        sourceNote: "3 Kunci Pemasyarakatan Maju & SOP Pengamanan",
      },
      {
        orderNumber: 7,
        content:
          "Apabila petugas pengamanan menemukan indikasi rencana pelarian di salah satu blok hunian saat kontrol keliling malam, prinsip utama yang diterapkan pertama kali adalah...",
        options: [
          { label: "A", content: "Deteksi dini, pengamanan lokasi dan koordinasi berjenjang ke Kepala Regu Pengamanan (Karupam) serta KPLP", scoreWeight: 5 },
          { label: "B", content: "Menghukum fisik seluruh isi kamar secara sepihak tanpa laporan", scoreWeight: 0 },
          { label: "C", content: "Menunggu sampai pergantian shift pagi agar tidak mengganggu komandan jaga", scoreWeight: 0 },
          { label: "D", content: "Mengumumkan rincian kelemahan tembok blok ke media sosial", scoreWeight: 0 },
          { label: "E", content: "Membiarkan kondisi tersebut untuk menjebak narapidana keesokan harinya", scoreWeight: 0 },
        ],
        explanation:
          "Deteksi dini gangguan kamtib dan pelaporan berjenjang cepat kepada Karupam/KPLP mencegah pelarian maupun kerusuhan secara prosedural tanpa melanggar HAM.",
        sourceNote: "Permenkumham Gangguan Keamanan dan Ketertiban Lapas",
      },
      {
        orderNumber: 8,
        content:
          "Lembaga khusus di bawah sistem pemasyarakatan yang menjalankan pembinaan bagi anak yang berkonflik dengan hukum sesuai prinsip perlindungan anak disebut...",
        options: [
          { label: "A", content: "LPKA (Lembaga Pembinaan Khusus Anak)", scoreWeight: 5 },
          { label: "B", content: "Lapas Super Maximum Security", scoreWeight: 0 },
          { label: "C", content: "Rupbasan", scoreWeight: 0 },
          { label: "D", content: "Rudenim", scoreWeight: 0 },
          { label: "E", content: "Lapas Terbuka Dewasa", scoreWeight: 0 },
        ],
        explanation:
          "LPKA adalah lembaga tempat anak binaan menjalani masa pidana dengan pendekatan pendidikan, keterampilan, dan perlindungan tumbuh kembang anak.",
        sourceNote: "UU No. 11/2012 SPPA & UU No. 22/2022",
      },
      {
        orderNumber: 9,
        content:
          "Hak dasar yang tetap wajib dipenuhi negara bagi setiap tahanan dan narapidana tanpa syarat administratif (non-derogable dalam layanan dasar) meliputi...",
        options: [
          { label: "A", content: "Ibadah sesuai agama, perawatan kesehatan/makanan layak, dan layanan informasi/pengaduan", scoreWeight: 5 },
          { label: "B", content: "Penggunaan ponsel pribadi di dalam sel hunian setiap malam", scoreWeight: 0 },
          { label: "C", content: "Pembebasan bersyarat otomatis tanpa penilaian perilaku", scoreWeight: 0 },
          { label: "D", content: "Bebas memilih blok hunian dan teman sekamar sendiri", scoreWeight: 0 },
          { label: "E", content: "Menerima barang kiriman tanpa melalui pemeriksaan P2U", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 7 dan 9 UU No. 22 Tahun 2022 menjamin hak dasar seperti beribadah, perawatan jasmani/rohani, pelayanan kesehatan & makanan layak, serta menyampaikan pengaduan.",
        sourceNote: "Pasal 7 & 9 UU No. 22 Tahun 2022",
      },
      {
        orderNumber: 10,
        content:
          "Pada penggolongan tingkat risiko Lapas di Indonesia, narapidana teroris ideologis atau bandar narkoba pengendali jaringan berisiko sangat tinggi ditempatkan pada Lapas berklasifikasi...",
        options: [
          { label: "A", content: "Minimum Security", scoreWeight: 0 },
          { label: "B", content: "Medium Security", scoreWeight: 0 },
          { label: "C", content: "Super Maximum Security", scoreWeight: 5 },
          { label: "D", content: "Lapas Terbuka Pertanian", scoreWeight: 0 },
          { label: "E", content: "Rumah Singgah Bapas", scoreWeight: 0 },
        ],
        explanation:
          "Revitalisasi pemasyarakatan mengelompokkan Lapas berdasarkan asesmen risiko: Super Maximum Security (one man one cell), Maximum, Medium, dan Minimum Security.",
        sourceNote: "Permenkumham Revitalisasi Penyelenggaraan Pemasyarakatan",
      },
    ],
  },
  {
    formasi: {
      name: "Pemeriksa Keimigrasian & Analis HAM",
      slug: "keimigrasian-ham",
      description:
        "Kompetensi teknis UU Keimigrasian (TPI, paspor, visa, izin tinggal, pencegahan/penangkalan, Rudenim), pengawasan orang asing, serta instrumen HAM nasional dan internasional.",
      iconKey: "shield",
    },
    topic: {
      name: "SKB Keimigrasian & HAM",
      slug: "skb-keimigrasian-ham",
    },
    pkg: {
      title: "Latihan SKB Pemeriksa Keimigrasian & Analis HAM",
      slug: "skb-keimigrasian-ham-paket-1",
      description:
        "10 soal kompetensi teknis keimigrasian & HAM: UU No. 6/2011 jo. UU No. 63/2024, TPI, visa & izin tinggal (ITK/ITAS/ITAP), deportasi, serta UU No. 39/1999 tentang HAM.",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Pemeriksa Keimigrasian & Analis HAM",
      slug: "skb-keimigrasian-ham-kisi-kisi",
      summary:
        "Rangkuman UU Keimigrasian (UU 6/2011 jo. UU 63/2024), 4 fungsi Keimigrasian (Catur Fungsi), jenis visa dan izin tinggal (ITK, ITAS, ITAP), pencegahan vs penangkalan, serta dasar UU HAM 39/1999.",
      estimatedReadMin: 6,
      orderNumber: 37,
      contentMarkdown: `Rumpun ini mencakup **Pemeriksa Keimigrasian Pemula**, **Analis Keimigrasian Ahli Pertama**, **Analis Hak Asasi Manusia Ahli Pertama**, dan rumpun keimigrasian/diplomatik lainnya.

## 1. Catur Fungsi Keimigrasian (UU No. 6 Tahun 2011 jo. UU No. 63 Tahun 2024)
Keimigrasian menjalankan empat fungsi utama:
1. **Pelayanan Keimigrasian** (paspor, visa, izin tinggal)
2. **Penegakan Hukum** (Tindakan Administratif Keimigrasian / TAK dan pro justitia)
3. **Keamanan Negara** (pemeriksaan TPI, pencegahan, penangkalan, intelijen keimigrasian)
4. **Fasilitator Pembangunan Kesejahteraan Masyarakat** (kemudahan investasi, pariwisata, Golden Visa)

## 2. Istilah Wajib Hafal di Pemeriksaan TPI
- **TPI (Tempat Pemeriksaan Imigrasi):** bandar udara, pelabuhan laut, dan Pos Lintas Batas Negara (PLBN).
- **Pencegahan:** larangan bersifat sementara terhadap orang untuk **keluar** dari wilayah Indonesia.
- **Penangkalan:** larangan terhadap **Orang Asing** untuk **masuk** wilayah Indonesia berdasarkan alasan keimigrasian.
- **Jenis Izin Tinggal:** Izin Tinggal Kunjungan (**ITK**), Izin Tinggal Terbatas (**ITAS**), dan Izin Tinggal Tetap (**ITAP**).
- **Rudenim:** Rumah Detensi Imigrasi (tempat penampungan sementara orang asing yang dikenai TAK sebelum deportasi).
- **Selective Policy:** Indonesia hanya mengizinkan orang asing yang memberi manfaat bagi pembangunan dan tidak membahayakan keamanan/ketertiban umum.

## 3. Dasar Hukum Hak Asasi Manusia (Analis HAM)
- **UU No. 39 Tahun 1999 tentang HAM** dan **UUD 1945 Pasal 28A sampai 28J**.
- **Non-derogable Rights (Pasal 28I ayat 1 UUD 1945):** hak yang tidak dapat dikurangi dalam keadaan apa pun (hak hidup, bebas penyiksaan, kemerdekaan pikiran/hati nurani, beragama, tidak diperbudak, diakui di hadapan hukum, dan tidak dituntut atas dasar hukum yang berlaku surut).
- **Kewajiban Negara dalam HAM:** *to respect* (menghormati), *to protect* (melindungi), dan *to fulfill* (memenuhi).`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Dalam UU Keimigrasian Indonesia, larangan sementara terhadap seseorang untuk KELUAR dari wilayah Indonesia karena alasan hukum tertentu (misalnya penyidikan tindak pidana) disebut...",
        options: [
          { label: "A", content: "Penangkalan", scoreWeight: 0 },
          { label: "B", content: "Pencegahan", scoreWeight: 5 },
          { label: "C", content: "Deportasi", scoreWeight: 0 },
          { label: "D", content: "Ekstradisi", scoreWeight: 0 },
          { label: "E", content: "Detensi", scoreWeight: 0 },
        ],
        explanation:
          "Ingat bedanya: Pencegahan = larangan KELUAR wilayah Indonesia (bisa WNI/WNA). Penangkalan = larangan MASUK wilayah Indonesia (khusus Orang Asing).",
        sourceNote: "UU No. 6 Tahun 2011 jo. UU No. 63 Tahun 2024",
      },
      {
        orderNumber: 2,
        content:
          "Kebijakan dasar keimigrasian Indonesia yang menegaskan bahwa hanya orang asing yang memberikan manfaat serta tidak membahayakan keamanan dan ketertiban umum yang diperbolehkan masuk dan tinggal di Indonesia dikenal sebagai...",
        options: [
          { label: "A", content: "Open Border Policy", scoreWeight: 0 },
          { label: "B", content: "Selective Policy", scoreWeight: 5 },
          { label: "C", content: "Reciprocity Zero Policy", scoreWeight: 0 },
          { label: "D", content: "Asylum Mandatory Policy", scoreWeight: 0 },
          { label: "E", content: "Free Transit Policy", scoreWeight: 0 },
        ],
        explanation:
          "Selective Policy (kebijakan selektif) menjunjung kedaulatan negara dengan menyaring orang asing agar hanya yang bermanfaat dan tidak mengancam keamanan yang masuk ke Indonesia.",
        sourceNote: "Penjelasan Umum UU No. 6 Tahun 2011",
      },
      {
        orderNumber: 3,
        content:
          "Empat fungsi utama Keimigrasian (Catur Fungsi Keimigrasian) meliputi pelayanan keimigrasian, penegakan hukum, keamanan negara, serta...",
        options: [
          { label: "A", content: "Pemungutan pajak penghasilan badan", scoreWeight: 0 },
          { label: "B", content: "Fasilitator pembangunan kesejahteraan masyarakat", scoreWeight: 5 },
          { label: "C", content: "Penyidikan tindak pidana pemilu", scoreWeight: 0 },
          { label: "D", content: "Pengawasan perbankan lintas negara", scoreWeight: 0 },
          { label: "E", content: "Pengelolaan pelabuhan perikanan daerah", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 1 angka 3 UU Keimigrasian menegaskan Catur Fungsi: pelayanan masyarakat, penegakan hukum, keamanan negara, dan fasilitator pembangunan kesejahteraan masyarakat.",
        sourceNote: "UU Keimigrasian Indonesia",
      },
      {
        orderNumber: 4,
        content:
          "Seorang Warga Negara Asing masuk ke Indonesia menggunakan Visa Kunjungan Wisata, namun ditemukan bekerja secara ilegal sebagai manajer operasional villa. Pejabat Imigrasi dapat mengenakan Tindakan Administratif Keimigrasian (TAK) berupa...",
        options: [
          { label: "A", content: "Pemberian Izin Tinggal Tetap (ITAP) secara otomatis", scoreWeight: 0 },
          { label: "B", content: "Pembatalan izin tinggal, pendetensian di Rudenim, pendeportasian, dan pencantuman dalam daftar penangkalan", scoreWeight: 5 },
          { label: "C", content: "Penerbitan paspor RI sementara", scoreWeight: 0 },
          { label: "D", content: "Pengalihan status kewarganegaraan tanpa permohonan", scoreWeight: 0 },
          { label: "E", content: "Pemberian bebas visa tambahan selama 90 hari", scoreWeight: 0 },
        ],
        explanation:
          "Penyalahgunaan izin tinggal merupakan pelanggaran keimigrasian yang dapat dikenai TAK (Pasal 75 UU Keimigrasian) seperti pembatalan izin tinggal, deportasi, dan penangkalan, atau sanksi pidana.",
        sourceNote: "Pasal 75 UU No. 6 Tahun 2011 tentang Keimigrasian",
      },
      {
        orderNumber: 5,
        content:
          "Di konter Tempat Pemeriksaan Imigrasi (TPI) bandara internasional, seorang Pemeriksa Keimigrasian mendeteksi kejanggalan pada halaman biodata paspor penumpang (foto laminasi terkelupas dan chip e-passport tidak terbaca cocok). Langkah prosedural pertama yang tepat adalah...",
        options: [
          { label: "A", content: "Tetap membubuhkan cap tanda masuk agar antrean tidak panjang", scoreWeight: 0 },
          { label: "B", content: "Merobek paspor penumpang di konter pemeriksaan", scoreWeight: 0 },
          { label: "C", content: "Menunda pemberian tanda masuk dan membawa penumpang beserta paspor ke pemeriksaan lanjutan (second line inspection) oleh supervisor/unit forensik dokumen", scoreWeight: 5 },
          { label: "D", content: "Meminta penumpang memotret ulang paspornya lewat ponsel", scoreWeight: 0 },
          { label: "E", content: "Menyerahkan paspor ke petugas maskapai tanpa berita acara", scoreWeight: 0 },
        ],
        explanation:
          "Setiap indikasi pemalsuan/kerusakan mencurigakan pada dokumen perjalanan di first line TPI wajib diteruskan ke pemeriksaan tahap kedua (second line) untuk verifikasi forensik keimigrasian.",
        sourceNote: "SOP Pemeriksaan Keimigrasian di TPI",
      },
      {
        orderNumber: 6,
        content:
          "Jenis izin tinggal yang diberikan kepada Orang Asing pemegang Visa Tinggal Terbatas untuk bekerja, belajar, penyatuan keluarga, atau investasi jangka menengah di Indonesia adalah...",
        options: [
          { label: "A", content: "ITK (Izin Tinggal Kunjungan)", scoreWeight: 0 },
          { label: "B", content: "ITAS (Izin Tinggal Terbatas)", scoreWeight: 5 },
          { label: "C", content: "SPLP (Surat Perjalanan Laksana Paspor)", scoreWeight: 0 },
          { label: "D", content: "Pas Lintas Batas", scoreWeight: 0 },
          { label: "E", content: "Surat Keterangan Kelahiran", scoreWeight: 0 },
        ],
        explanation:
          "ITAS (Izin Tinggal Terbatas) diberikan bagi WNA yang tinggal sementara untuk maksud bekerja, investasi, studi, penelitian, atau penyatuan keluarga.",
        sourceNote: "UU Keimigrasian & PP Pelaksanaan Keimigrasian",
      },
      {
        orderNumber: 7,
        content:
          "Berdasarkan Pasal 28I ayat (1) UUD 1945 dan UU No. 39 Tahun 1999 tentang HAM, manakah yang termasuk 'non-derogable rights' (hak asasi yang tidak dapat dikurangi dalam keadaan apa pun)?",
        options: [
          { label: "A", content: "Hak bebas parkir di jalan protokol", scoreWeight: 0 },
          { label: "B", content: "Hak untuk hidup, hak tidak disiksa, hak beragama, dan hak tidak dituntut atas dasar hukum yang berlaku surut", scoreWeight: 5 },
          { label: "C", content: "Hak mendirikan perusahaan tanpa izin usaha", scoreWeight: 0 },
          { label: "D", content: "Hak bebas bepergian melintasi batas negara tanpa paspor", scoreWeight: 0 },
          { label: "E", content: "Hak kebebasan berkumpul tanpa mematuhi ketertiban umum", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 28I ayat (1) UUD 1945 secara tegas menetapkan 7 hak non-derogable: hak hidup, tidak disiksa, kemerdekaan pikiran dan hati nurani, beragama, tidak diperbudak, diakui sebagai pribadi di hadapan hukum, dan tidak dituntut atas dasar hukum berlaku surut.",
        sourceNote: "Pasal 28I ayat (1) UUD 1945 & UU No. 39/1999",
      },
      {
        orderNumber: 8,
        content:
          "Dalam teori hukum HAM internasional yang diadopsi dalam analisis kebijakan HAM, tiga pilar kewajiban negara terhadap pemenuhan HAM warga negaranya adalah...",
        options: [
          { label: "A", content: "To respect (menghormati), to protect (melindungi), dan to fulfill (memenuhi)", scoreWeight: 5 },
          { label: "B", content: "To punish, to isolate, dan to restrict", scoreWeight: 0 },
          { label: "C", content: "To privatize, to monetize, dan to delegate", scoreWeight: 0 },
          { label: "D", content: "To delay, to negotiate, dan to suspend", scoreWeight: 0 },
          { label: "E", content: "To monitor, to tax, dan to censor", scoreWeight: 0 },
        ],
        explanation:
          "Tiga kewajiban pokok negara atas HAM adalah menghormati (tidak mengintervensi/melanggar), melindungi (mencegah pelanggaran oleh pihak ketiga), dan memenuhi (menyediakan kebijakan/fasilitas pemenuhan hak).",
        sourceNote: "Kisi-kisi SKB Analis HAM & Instrumen PBB",
      },
      {
        orderNumber: 9,
        content:
          "Wadah koordinasi lintas instansi (Imigrasi, Polri, TNI, Kejaksaan, BIN, Pemda) untuk melakukan pengawasan kegiatan dan keberadaan Orang Asing secara terpadu disebut...",
        options: [
          { label: "A", content: "TIMPORA (Tim Pengawasan Orang Asing)", scoreWeight: 5 },
          { label: "B", content: "Forkopimda Khusus Ekspor", scoreWeight: 0 },
          { label: "C", content: "Satgas Pangan Daerah", scoreWeight: 0 },
          { label: "D", content: "Tim Saber Pungli", scoreWeight: 0 },
          { label: "E", content: "Komite Stabilitas Sistem Keuangan", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 69 UU Keimigrasian mengamanatkan pembentukan TIMPORA di tingkat pusat hingga kecamatan untuk pertukaran informasi dan operasi pengawasan orang asing.",
        sourceNote: "Pasal 69 UU No. 6 Tahun 2011",
      },
      {
        orderNumber: 10,
        content:
          "Program pemajuan HAM di Indonesia yang dilaksanakan kementerian, lembaga, dan pemerintah daerah secara periodik setiap lima tahun sebagai pedoman aksi nyata disebut...",
        options: [
          { label: "A", content: "RANHAM (Rencana Aksi Nasional Hak Asasi Manusia)", scoreWeight: 5 },
          { label: "B", content: "RPJPD Infrastruktur", scoreWeight: 0 },
          { label: "C", content: "RKA-KL Belanja Modal", scoreWeight: 0 },
          { label: "D", content: "Prolegnas Prioritas Fiskal", scoreWeight: 0 },
          { label: "E", content: "KUA-PPAS Daerah", scoreWeight: 0 },
        ],
        explanation:
          "RANHAM (diatur melalui Perpres) menjadi dokumen perencanaan nasional bagi pemerintah pusat dan daerah untuk memajukan, melindungi, dan memenuhi HAM, khususnya kelompok rentan.",
        sourceNote: "Perpres tentang RANHAM",
      },
    ],
  },
  {
    formasi: {
      name: "Analis Perkara Peradilan & Jaksa (MA / Kejaksaan)",
      slug: "peradilan-kejaksaan",
      description:
        "Kompetensi teknis hukum acara pidana (KUHAP), hukum acara perdata, KUHP baru (UU 1/2023), kekuasaan kehakiman (MA), serta tugas dan wewenang Kejaksaan RI.",
      iconKey: "shield",
    },
    topic: {
      name: "SKB Peradilan & Kejaksaan",
      slug: "skb-peradilan-kejaksaan",
    },
    pkg: {
      title: "Latihan SKB Analis Perkara Peradilan & Jaksa (MA / Kejaksaan)",
      slug: "skb-peradilan-kejaksaan-paket-1",
      description:
        "10 soal kompetensi teknis peradilan & kejaksaan: 4 lingkungan peradilan MA, KUHAP (praperadilan, alat bukti), hukum acara perdata, UU Kejaksaan, dan KUHP Nasional (UU 1/2023).",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Analis Perkara Peradilan & Jaksa",
      slug: "skb-peradilan-kejaksaan-kisi-kisi",
      summary:
        "Rangkuman 4 lingkungan peradilan di bawah MA, KUHAP (5 alat bukti sah, praperadilan, upaya hukum), hukum acara perdata (kompetensi absolut/relatif), UU Kejaksaan 11/2021, dan KUHP UU 1/2023.",
      estimatedReadMin: 6,
      orderNumber: 38,
      contentMarkdown: `Rumpun ini mencakup **Analis Perkara Peradilan** (calon hakim / aparatur peradilan MA), **Jaksa Ahli Pertama**, **Pengelola Penanganan Perkara**, dan **Dokumentalis Hukum**.

## 1. Kekuasaan Kehakiman & 4 Lingkungan Peradilan (UU No. 48 Tahun 2009)
Di bawah Mahkamah Agung (MA) terdapat 4 lingkungan peradilan:
1. **Peradilan Umum** (pidana umum, perdata, tipikor, niaga, PHI, perikanan)
2. **Peradilan Agama** (perkawinan, waris, wakaf, ekonomi syariah bagi pemeluk Islam)
3. **Peradilan Militer** (tindak pidana yang dilakukan prajurit TNI)
4. **Peradilan Tata Usaha Negara / PTUN** (sengketa KTUN melawan pejabat administrasi)

## 2. Hukum Acara Pidana (KUHAP - UU No. 8 Tahun 1981)
- **5 Alat Bukti Sah (Pasal 184 KUHAP):** (1) Keterangan Saksi, (2) Keterangan Ahli, (3) Surat, (4) Petunjuk, (5) Keterangan Terdakwa.
- **Asas Minimum Pembuktian (Pasal 183):** hakim tidak boleh memidana kecuali dengan **sekurang-kurangnya 2 alat bukti yang sah** + keyakinan hakim.
- **Praperadilan (Pasal 77 jo. Putusan MK 21/2014):** memeriksa sah tidaknya penangkapan, penahanan, penetapan tersangka, penggeledahan, penyitaan, penghentian penyidikan (SP3), dan penghentian penuntutan (SKP2).
- **Upaya Hukum:** Biasa (**Banding** ke PT, **Kasasi** ke MA) dan Luar Biasa (**Peninjauan Kembali / PK** jika ada novum/kekhilafan nyata, dan Kasasi Demi Kepentingan Hukum).

## 3. Tugas & Wewenang Kejaksaan (UU No. 16/2004 jo. UU No. 11/2021)
- Di bidang **Pidana:** melakukan penuntutan (*dominus litis*), melaksanakan penetapan hakim dan putusan pengadilan yang inkrah, serta penyidikan tindak pidana tertentu (korupsi, HAM berat).
- Di bidang **Perdata dan TUN:** bertindak sebagai **Jaksa Pengacara Negara (JPN)** mewakili negara/pemerintah dengan surat kuasa khusus.
- **Restorative Justice (Perja No. 15 Tahun 2020):** penghentian penuntutan berdasarkan keadilan restoratif bila pelaku baru pertama kali, ancaman pidana tidak lebih dari 5 tahun, nilai kerugian tertentu, dan ada perdamaian korban.

## 4. Pembaruan KUHP Nasional (UU No. 1 Tahun 2023)
- Mengenal **pidana pokok** baru termasuk pidana pengawasan dan pidana kerja sosial, mengakui **hukum yang hidup dalam masyarakat**, dan menganut asas legalitas serta *dual-track system* (pidana dan tindakan).`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Menurut Pasal 183 KUHAP, syarat minimum pembuktian bagi hakim untuk dapat menjatuhkan pidana kepada seorang terdakwa adalah...",
        options: [
          { label: "A", content: "Cukup keyakinan hakim saja tanpa perlu alat bukti", scoreWeight: 0 },
          { label: "B", content: "Sekurang-kurangnya dua alat bukti yang sah disertai keyakinan hakim bahwa tindak pidana benar terjadi dan terdakwa bersalah", scoreWeight: 5 },
          { label: "C", content: "Pengakuan terdakwa tunggal sudah cukup meskipun tanpa saksi dan surat", scoreWeight: 0 },
          { label: "D", content: "Minimal lima orang saksi mata di lokasi kejadian", scoreWeight: 0 },
          { label: "E", content: "Cukup berita acara penangkapan dari penyidik", scoreWeight: 0 },
        ],
        explanation:
          "KUHAP menganut sistem pembuktian negatif menurut undang-undang (negatief wettelijk): minimal 2 alat bukti sah (Pasal 184) ditambah keyakinan hakim (Pasal 183).",
        sourceNote: "Pasal 183 & 184 KUHAP",
      },
      {
        orderNumber: 2,
        content:
          "Sengketa gugatan pembatalan Surat Keputusan (SK) Pemberhentian Tidak Dengan Hormat seorang PNS oleh Pejabat Pembina Kepegawaian merupakan kewenangan absolut (kompetensi absolut) dari lingkungan...",
        options: [
          { label: "A", content: "Peradilan Umum", scoreWeight: 0 },
          { label: "B", content: "Peradilan Tata Usaha Negara (PTUN)", scoreWeight: 5 },
          { label: "C", content: "Peradilan Agama", scoreWeight: 0 },
          { label: "D", content: "Peradilan Militer", scoreWeight: 0 },
          { label: "E", content: "Pengadilan Niaga", scoreWeight: 0 },
        ],
        explanation:
          "SK pemberhentian PNS merupakan Keputusan Tata Usaha Negara (KTUN) yang bersifat konkret, individual, dan final, sehingga sengketanya masuk kompetensi absolut PTUN.",
        sourceNote: "UU Peradilan Tata Usaha Negara",
      },
      {
        orderNumber: 3,
        content:
          "Dalam hukum acara pidana, asas 'dominus litis' yang melekat pada lembaga Kejaksaan RI mengandung makna bahwa...",
        options: [
          { label: "A", content: "Kejaksaan merupakan pengendali perkara yang menentukan dapat atau tidaknya suatu perkara dilimpahkan ke pengadilan untuk penuntutan", scoreWeight: 5 },
          { label: "B", content: "Jaksa berwenang memutus vonis penjara tanpa sidang pengadilan", scoreWeight: 0 },
          { label: "C", content: "Jaksa hanya bertugas menjaga keamanan ruang sidang", scoreWeight: 0 },
          { label: "D", content: "Hakim wajib selalu mengikuti seluruh tuntutan pidana jaksa", scoreWeight: 0 },
          { label: "E", content: "Kejaksaan berada di bawah struktur Pengadilan Negeri setempat", scoreWeight: 0 },
        ],
        explanation:
          "Asas dominus litis menegaskan Jaksa sebagai pemegang kendali penuntutan (pengendali perkara) yang menilai kelengkapan berkas (P-21) dan melimpahkan perkara ke pengadilan.",
        sourceNote: "UU No. 16 Tahun 2004 jo. UU No. 11 Tahun 2021 tentang Kejaksaan",
      },
      {
        orderNumber: 4,
        content:
          "Ditemukannya bukti baru yang bersifat menentukan (novum) setelah putusan pidana berkekuatan hukum tetap (inkrah) dapat menjadi dasar bagi terpidana atau ahli warisnya untuk mengajukan upaya hukum luar biasa berupa...",
        options: [
          { label: "A", content: "Banding", scoreWeight: 0 },
          { label: "B", content: "Kasasi biasa", scoreWeight: 0 },
          { label: "C", content: "Peninjauan Kembali (PK)", scoreWeight: 5 },
          { label: "D", content: "Praperadilan", scoreWeight: 0 },
          { label: "E", content: "Verzet (perlawanan putusan verstek)", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 263 KUHAP menetapkan Peninjauan Kembali (PK) sebagai upaya hukum luar biasa terhadap putusan inkrah, antara lain bila terdapat keadaan baru (novum) yang kuat.",
        sourceNote: "Pasal 263 KUHAP",
      },
      {
        orderNumber: 5,
        content:
          "Dalam hukum acara perdata, asas 'actor sequitur forum rei' (Pasal 118 HIR) mengatur tentang kompetensi relatif pengadilan, yaitu gugatan pada prinsipnya diajukan ke Pengadilan Negeri di...",
        options: [
          { label: "A", content: "Tempat tinggal Penggugat", scoreWeight: 0 },
          { label: "B", content: "Tempat tinggal / domisili Tergugat", scoreWeight: 5 },
          { label: "C", content: "Ibu kota negara Jakarta untuk semua perkara", scoreWeight: 0 },
          { label: "D", content: "Kantor pengacara Penggugat", scoreWeight: 0 },
          { label: "E", content: "Lokasi lahir kedua belah pihak", scoreWeight: 0 },
        ],
        explanation:
          "Asas actor sequitur forum rei berarti gugatan perdata diajukan ke Pengadilan Negeri tempat domisili Tergugat (kecuali pengecualian benda tetap/forum rei sitae atau domisili pilihan).",
        sourceNote: "Pasal 118 HIR - Hukum Acara Perdata",
      },
      {
        orderNumber: 6,
        content:
          "Berdasarkan Putusan Mahkamah Konstitusi No. 21/PUU-XII/2014, objek pemeriksaan Praperadilan dalam KUHAP diperluas sehingga turut mencakup pemeriksaan sah atau tidaknya...",
        options: [
          { label: "A", content: "Penetapan tersangka, penggeledahan, dan penyitaan", scoreWeight: 5 },
          { label: "B", content: "Putusan kasasi Mahkamah Agung", scoreWeight: 0 },
          { label: "C", content: "Materi pokok terbukti atau tidaknya kesalahan terdakwa", scoreWeight: 0 },
          { label: "D", content: "Besarnya anggaran operasional pengadilan", scoreWeight: 0 },
          { label: "E", content: "Pengangkatan notaris oleh menteri", scoreWeight: 0 },
        ],
        explanation:
          "Putusan MK No. 21/PUU-XII/2014 memperluas objek Praperadilan (Pasal 77 KUHAP) meliputi sah atau tidaknya penetapan tersangka, penggeledahan, dan penyitaan.",
        sourceNote: "Putusan MK No. 21/PUU-XII/2014 & KUHAP",
      },
      {
        orderNumber: 7,
        content:
          "Dalam perkara perdata, apabila Tergugat telah dipanggil secara sah dan patut namun tidak hadir pada hari sidang yang ditentukan dan tidak menyuruh wakilnya, hakim dapat menjatuhkan putusan tanpa hadirnya Tergugat yang disebut...",
        options: [
          { label: "A", content: "Putusan Sela", scoreWeight: 0 },
          { label: "B", content: "Putusan Verstek", scoreWeight: 5 },
          { label: "C", content: "Putusan Bebas (Vrijspraak)", scoreWeight: 0 },
          { label: "D", content: "Putusan Lepas (Onslag)", scoreWeight: 0 },
          { label: "E", content: "Putusan Perdamaian (Acta van Dading)", scoreWeight: 0 },
        ],
        explanation:
          "Putusan Verstek (Pasal 125 HIR) dijatuhkan saat Tergugat tidak hadir meski dipanggil secara patut. Terhadap verstek, Tergugat dapat mengajukan perlawanan (Verzet).",
        sourceNote: "Pasal 125 HIR - Hukum Acara Perdata",
      },
      {
        orderNumber: 8,
        content:
          "Kewenangan Jaksa Pengacara Negara (JPN) untuk mewakili kementerian, BUMN, atau pemerintah daerah baik di dalam maupun di luar pengadilan dalam perkara perdata dan TUN dijalankan berdasarkan...",
        options: [
          { label: "A", content: "Surat Perintah Penangkapan", scoreWeight: 0 },
          { label: "B", content: "Surat Kuasa Khusus", scoreWeight: 5 },
          { label: "C", content: "Surat Dakwaan Alternatif", scoreWeight: 0 },
          { label: "D", content: "Surat Penghentian Penyidikan (SP3)", scoreWeight: 0 },
          { label: "E", content: "Berita Acara Pemeriksaan Saksi", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 30 ayat (2) UU Kejaksaan menetapkan bahwa di bidang perdata dan tata usaha negara, Kejaksaan dengan kuasa khusus dapat bertindak baik di dalam maupun di luar pengadilan untuk dan atas nama negara atau pemerintah.",
        sourceNote: "Pasal 30 ayat (2) UU Kejaksaan",
      },
      {
        orderNumber: 9,
        content:
          "Menurut UU No. 1 Tahun 2023 tentang Kitab Undang-Undang Hukum Pidana (KUHP Nasional), salah satu jenis pidana pokok baru sebagai alternatif pidana penjara jangka pendek adalah...",
        options: [
          { label: "A", content: "Pidana kerja sosial dan pidana pengawasan", scoreWeight: 5 },
          { label: "B", content: "Pidana pengasingan ke luar negeri", scoreWeight: 0 },
          { label: "C", content: "Pidana penyitaan seluruh harta keluarga", scoreWeight: 0 },
          { label: "D", content: "Pidana cambuk wajib untuk semua perkara perdata", scoreWeight: 0 },
          { label: "E", content: "Penghapusan seluruh pidana denda", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 65 KUHP Nasional (UU No. 1 Tahun 2023) mencantumkan 5 pidana pokok: penjara, tutupan, pengawasan, denda, dan kerja sosial (sebagai alternatif modern mengurangi overcrowding Lapas).",
        sourceNote: "Pasal 65 UU No. 1 Tahun 2023 (KUHP Nasional)",
      },
      {
        orderNumber: 10,
        content:
          "Dalam sistem administrasi perkara elektronik Mahkamah Agung (e-Court), layanan pendaftaran perkara, pembayaran panjar biaya secara elektronik, pemanggilan (e-Summons), dan persidangan elektronik (e-Litigation) bertujuan utama untuk mewujudkan asas peradilan...",
        options: [
          { label: "A", content: "Sederhana, cepat, dan biaya ringan", scoreWeight: 5 },
          { label: "B", content: "Tertutup dan tidak dapat diawasi publik", scoreWeight: 0 },
          { label: "C", content: "Menghapuskan peran hakim dalam memeriksa bukti", scoreWeight: 0 },
          { label: "D", content: "Hanya berlaku bagi warga negara asing", scoreWeight: 0 },
          { label: "E", content: "Menggantikan hukum acara pidana secara menyeluruh", scoreWeight: 0 },
        ],
        explanation:
          "Perma tentang Administrasi Perkara dan Persidangan di Pengadilan Secara Elektronik (e-Court) mendukung asas peradilan sederhana, cepat, dan biaya ringan (Pasal 2 ayat 4 UU Kekuasaan Kehakiman).",
        sourceNote: "Perma e-Court Mahkamah Agung RI",
      },
    ],
  },
  {
    formasi: {
      name: "Radiografer, Apoteker & Tenaga Penunjang Medis",
      slug: "penunjang-medis",
      description:
        "Kompetensi teknis tenaga kesehatan penunjang: proteksi radiasi (ALARA/BAPETEN) bagi Radiografer, pelayanan kefarmasian (Apoteker), gizi klinis, laboratorium medik, dan keselamatan pasien (UU Kesehatan 17/2023).",
      iconKey: "briefcase",
    },
    topic: {
      name: "SKB Radiografer & Penunjang Medis",
      slug: "skb-penunjang-medis",
    },
    pkg: {
      title: "Latihan SKB Radiografer, Apoteker & Tenaga Penunjang Medis",
      slug: "skb-penunjang-medis-paket-1",
      description:
        "10 soal kompetensi teknis penunjang medis: prinsip ALARA & proteksi radiasi, keselamatan pasien RS, UU Kesehatan 17/2023, LASA/High-Alert obat, mutu lab medik, dan rekam medis elektronik.",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Radiografer, Apoteker & Penunjang Medis",
      slug: "skb-penunjang-medis-kisi-kisi",
      summary:
        "Rangkuman proteksi radiasi ALARA & 3 prinsip waktu-jarak-perisai (Radiografer), 6 Sasaran Keselamatan Pasien (SKP), manajemen obat High-Alert/LASA (Apoteker), mutu analitik lab, dan UU Kesehatan 17/2023.",
      estimatedReadMin: 6,
      orderNumber: 39,
      contentMarkdown: `Rumpun ini melayani **Radiografer Terampil/Ahli Pertama** (1.333+ kuota API BKN), **Apoteker & Asisten Apoteker**, **Pranata Laboratorium Kesehatan**, **Nutrisionis**, **Perekam Medis**, **Fisioterapis**, **Teknisi Elektromedis**, **Penata Anestesi**, dan **Psikolog Klinis**.

## 1. Proteksi Radiasi & Radiologi Diagnostik (Radiografer)
- **3 Asas Proteksi Radiasi (BAPETEN):**
  1. **Justifikasi:** manfaat pemeriksaan radiologi harus jauh lebih besar daripada risiko radiasinya.
  2. **Optimisasi (ALARA):** *As Low As Reasonably Achievable* (dosis serendah mungkin yang masih menghasilkan citra diagnostik layak).
  3. **Limitasi Dosis:** dosis pekerja radiasi tidak melampaui Nilai Batas Dosis (NBD, rata-rata 20 mSv/tahun selama 5 tahun).
- **3 Pengendalian Eksternal Radiasi:** perpendek **Waktu** paparan, perbesar **Jarak** (Hukum Kuadrat Terbalik: $I \\propto 1/d^2$), dan gunakan **Perisai** (*shielding* apron timbal Pb).
- **Pemantauan Dosis Pekerja:** TLD (*Thermoluminescent Dosimeter*) atau film badge.

## 2. 6 Sasaran Keselamatan Pasien (SKP - Permenkes No. 11/2017)
1. Ketepatan identifikasi pasien (minimal **2 identitas**: Nama lengkap + Tanggal lahir / No. RM, bukan nomor kamar!).
2. Peningkatan komunikasi efektif (metode **SBAR** & **TBaK**: Tulis, Baca ulang, Konfirmasi).
3. Keamanan obat yang perlu diwaspadai (**High-Alert** & **LASA / NORUM**: *Look Alike Sound Alike*, gunakan *Tall Man Lettering*).
4. Kepastian tepat-lokasi, tepat-prosedur, tepat-pasien operasi (*Sign In, Time Out, Sign Out*).
5. Pengurangan risiko infeksi terkait pelayanan kesehatan (5 momen cuci tangan WHO).
6. Pengurangan risiko pasien jatuh.

## 3. Regulasi Kesehatan Terbaru & Mutu Penunjang
- **UU No. 17 Tahun 2023 tentang Kesehatan:** penyederhanaan STR berlaku **seumur hidup**, penguatan transformasi layanan primer & rujukan, serta rekam medis elektronik (Permenkes No. 24 Tahun 2022).
- **Mutu Laboratorium Medik:** terdiri atas tahap **Pra-analitik** (sumber kesalahan terbesar ~60%, mis. identitas spesimen & antikoagulan), **Analitik** (kalibrasi/PMI), dan **Pasca-analitik** (validasi & pelaporan nilai kritis).`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Dalam proteksi radiasi medis (Radiografer), prinsip optimisasi ALARA (As Low As Reasonably Achievable) berarti...",
        options: [
          { label: "A", content: "Menghilangkan seluruh pemeriksaan sinar-X di rumah sakit", scoreWeight: 0 },
          { label: "B", content: "Mengupayakan dosis radiasi serendah mungkin yang dapat dicapai secara wajar dengan tetap mempertahankan kualitas citra diagnostik", scoreWeight: 5 },
          { label: "C", content: "Menggunakan faktor eksposi kV dan mAs maksimal agar foto selalu sangat kontras", scoreWeight: 0 },
          { label: "D", content: "Memperbolehkan keluarga pasien berdiri di samping tabung sinar-X tanpa apron", scoreWeight: 0 },
          { label: "E", content: "Mengulang pemotretan radiografi berkali-kali sebagai cadangan", scoreWeight: 0 },
        ],
        explanation:
          "ALARA adalah prinsip optimisasi proteksi radiasi untuk menekan paparan radiasi ke pasien dan petugas seminimal mungkin tanpa mengorbankan mutu informasi diagnostik gambar.",
        sourceNote: "Peraturan BAPETEN tentang Keselamatan Radiasi Diagnostik",
      },
      {
        orderNumber: 2,
        content:
          "Tiga faktor dasar pengendalian paparan radiasi eksterna yang wajib diterapkan petugas radiologi setiap hari adalah...",
        options: [
          { label: "A", content: "Suhu ruangan, kelembapan udara, dan pencahayaan lampu", scoreWeight: 0 },
          { label: "B", content: "Waktu (dipersingkat), Jarak (diperjauh), dan Perisai/Shielding (apron Pb/dinding timbal)", scoreWeight: 5 },
          { label: "C", content: "Kecepatan komputer, kapasitas hardisk, dan ukuran layar", scoreWeight: 0 },
          { label: "D", content: "Warna seragam, jenis sepatu, dan posisi meja administrasi", scoreWeight: 0 },
          { label: "E", content: "Jenis obat kontras, berat badan petugas, dan usia gedung", scoreWeight: 0 },
        ],
        explanation:
          "Tiga pilar proteksi radiasi eksternal: memperpendek waktu paparan, memperbesar jarak dari sumber (hukum kuadrat terbalik), dan memasang perisai/shielding berbahan timbal (Pb).",
        sourceNote: "Kisi-kisi SKB Radiografer - Proteksi Radiasi",
      },
      {
        orderNumber: 3,
        content:
          "Sebelum melakukan pemeriksaan radiografi, pengambilan darah laboratorium, atau penyerahan obat, petugas wajib melakukan Sasaran Keselamatan Pasien ke-1 (identifikasi pasien) dengan memeriksa minimal...",
        options: [
          { label: "A", content: "Nomor kamar dan nomor tempat tidur pasien", scoreWeight: 0 },
          { label: "B", content: "Dua identitas aktif yang tidak berubah, seperti nama lengkap dan tanggal lahir (atau Nomor Rekam Medis)", scoreWeight: 5 },
          { label: "C", content: "Warna pakaian dan nama panggilan pasien saja", scoreWeight: 0 },
          { label: "D", content: "Jenis kelamin dan keluhan utama pasien", scoreWeight: 0 },
          { label: "E", content: "Nama dokter pengirim saja tanpa menanyakan pasien", scoreWeight: 0 },
        ],
        explanation:
          "Identifikasi pasien wajib menggunakan minimal 2 identitas (nama lengkap, tanggal lahir, NIK, atau No. RM) dan dilarang keras memakai nomor kamar atau nomor tempat tidur.",
        sourceNote: "Permenkes No. 11 Tahun 2017 tentang Keselamatan Pasien",
      },
      {
        orderNumber: 4,
        content:
          "Dalam pelayanan kefarmasian di rumah sakit, obat yang memiliki kemiripan bentuk kemasan atau kemiripan pengucapan nama (LASA / NORUM) wajib dikelola dengan strategi keamanan berupa...",
        options: [
          { label: "A", content: "Menyimpan kedua obat berdampingan rapat agar mudah dicari", scoreWeight: 0 },
          { label: "B", content: "Memberi jarak penyimpanan (tidak bersebelahan), stiker penanda LASA, dan penulisan Tall Man Lettering", scoreWeight: 5 },
          { label: "C", content: "Menghapus label pabrik dan menggantinya dengan inisial huruf saja", scoreWeight: 0 },
          { label: "D", content: "Menyerahkan obat tanpa verifikasi ganda saat pergantian shift", scoreWeight: 0 },
          { label: "E", content: "Menyimpan obat LASA di ruang tunggu pasien", scoreWeight: 0 },
        ],
        explanation:
          "Obat LASA (Look Alike Sound Alike) dipisahkan letaknya (diselingi obat lain), diberi stiker LASA, dan memakai Tall Man Lettering (mis. ePHEDrine vs epiNEPHrine) guna mencegah medication error.",
        sourceNote: "Standar Pelayanan Kefarmasian RS & SKP 3",
      },
      {
        orderNumber: 5,
        content:
          "Menurut UU No. 17 Tahun 2023 tentang Kesehatan, masa berlaku Surat Tanda Registrasi (STR) bagi tenaga medis dan tenaga kesehatan yang memenuhi ketentuan saat ini ditetapkan berlaku...",
        options: [
          { label: "A", content: "Setiap 1 tahun wajib ujian ulang", scoreWeight: 0 },
          { label: "B", content: "Setiap 3 tahun", scoreWeight: 0 },
          { label: "C", content: "Seumur hidup", scoreWeight: 5 },
          { label: "D", content: "Hanya selama 6 bulan masa orientasi", scoreWeight: 0 },
          { label: "E", content: "Otomatis hangus setiap kali pindah rumah sakit", scoreWeight: 0 },
        ],
        explanation:
          "Salah satu reformasi kunci UU No. 17 Tahun 2023 tentang Kesehatan adalah penetapan STR berlaku seumur hidup, sementara Surat Izin Praktik (SIP) tetap diperpanjang berkala 5 tahun dengan pemenuhan SKP.",
        sourceNote: "UU No. 17 Tahun 2023 tentang Kesehatan",
      },
      {
        orderNumber: 6,
        content:
          "Berdasarkan penelitian mutu laboratorium klinik, proporsi kesalahan terbesar dalam proses pemeriksaan spesimen justru terjadi pada tahap...",
        options: [
          { label: "A", content: "Pra-analitik (persiapan pasien, pengambilan, pelabelan, dan pengiriman spesimen)", scoreWeight: 5 },
          { label: "B", content: "Analitik mesin otomatis sepenuhnya", scoreWeight: 0 },
          { label: "C", content: "Pengarsipan kuitansi kasir", scoreWeight: 0 },
          { label: "D", content: "Pencetakan kop surat rumah sakit", scoreWeight: 0 },
          { label: "E", content: "Pembuangan kemasan kardus reagen", scoreWeight: 0 },
        ],
        explanation:
          "Sekitar 60-70% kesalahan laboratorium berasal dari tahap pra-analitik (salah label tabung, hemolisis, salah antikoagulan, pasien tidak puasa) sehingga kontrol ketat pra-analitik sangat krusial.",
        sourceNote: "Kisi-kisi SKB Pranata Laboratorium Kesehatan",
      },
      {
        orderNumber: 7,
        content:
          "Alat pemantau dosis radiasi personal yang wajib dikenakan pekerja radiasi (Radiografer) selama bertugas dan dievaluasi secara berkala adalah...",
        options: [
          { label: "A", content: "Stetoskop akustik", scoreWeight: 0 },
          { label: "B", content: "TLD (Thermoluminescent Dosimeter) atau OSL badge", scoreWeight: 5 },
          { label: "C", content: "Pulse oximeter jari", scoreWeight: 0 },
          { label: "D", content: "Termometer inframerah", scoreWeight: 0 },
          { label: "E", content: "Sphygmomanometer raksa", scoreWeight: 0 },
        ],
        explanation:
          "TLD / OSL dosimeter personal merekam akumulasi dosis radiasi yang diterima petugas radiologi agar tetap dipastikan di bawah Nilai Batas Dosis (NBD).",
        sourceNote: "Peraturan BAPETEN & Kisi-kisi Radiografer",
      },
      {
        orderNumber: 8,
        content:
          "Apabila seorang Radiografer atau Nutrisionis menerima hasil kritis atau instruksi perubahan tindakan melalui telepon dari dokter spesialis, metode komunikasi efektif yang wajib diterapkan sesuai SKP 2 adalah...",
        options: [
          { label: "A", content: "Mengingat instruksi tanpa mencatatnya terlebih dahulu", scoreWeight: 0 },
          { label: "B", content: "TBaK (Tulis, Baca ulang, dan Konfirmasi kembali) serta menggunakan format SBAR", scoreWeight: 5 },
          { label: "C", content: "Meminta pasien mengulang pesan dokter tersebut", scoreWeight: 0 },
          { label: "D", content: "Menunda pencatatan hingga akhir pekan", scoreWeight: 0 },
          { label: "E", content: "Mengirim ringkasan tanpa mencantumkan nama pasien", scoreWeight: 0 },
        ],
        explanation:
          "Metode TBaK (Tulis, Baca kembali, Konfirmasi) dan SBAR (Situation, Background, Assessment, Recommendation) mencegah kesalahan interpretasi instruksi verbal maupun pelaporan nilai kritis.",
        sourceNote: "SKP 2 Permenkes Keselamatan Pasien",
      },
      {
        orderNumber: 9,
        content:
          "Berdasarkan Permenkes No. 24 Tahun 2022 tentang Rekam Medis, setiap fasilitas pelayanan kesehatan di Indonesia diwajibkan menyelenggarakan Rekam Medis Elektronik (RME) yang terintegrasi dengan platform nasional...",
        options: [
          { label: "A", content: "SATUSEHAT", scoreWeight: 5 },
          { label: "B", content: "SRIKANDI", scoreWeight: 0 },
          { label: "C", content: "SPSE", scoreWeight: 0 },
          { label: "D", content: "SIINAS", scoreWeight: 0 },
          { label: "E", content: "OSS-RBA", scoreWeight: 0 },
        ],
        explanation:
          "Permenkes No. 24 Tahun 2022 mewajibkan fasyankes menyelenggarakan RME dan menghubungkan interoperabilitas datanya ke ekosistem SATUSEHAT Kemenkes RI.",
        sourceNote: "Permenkes No. 24 Tahun 2022 tentang Rekam Medis",
      },
      {
        orderNumber: 10,
        content:
          "Pada radiografi toraks (foto dada) pasien wanita usia subur, tindakan proteksi radiasi wajib yang harus dilakukan Radiografer sebelum eksposi adalah...",
        options: [
          { label: "A", content: "Menanyakan status kemungkinan kehamilan (aturan 10-day rule / skrining kehamilan) dan membatasi luas kolimasi sinar-X tepat pada area klinis", scoreWeight: 5 },
          { label: "B", content: "Melebarkan kolimasi hingga mencakup seluruh rongga panggul", scoreWeight: 0 },
          { label: "C", content: "Melakukan 3 kali eksposi berturut-turut untuk berjaga-jaga", scoreWeight: 0 },
          { label: "D", content: "Meminta pasien berdiri sedekat mungkin dengan tabung sinar-X", scoreWeight: 0 },
          { label: "E", content: "Tidak perlu skrining karena sinar-X tidak memiliki efek biologis pada janin", scoreWeight: 0 },
        ],
        explanation:
          "Janin sangat sensitif terhadap radiasi pengion (efek deterministik & stokastik). Skrining kehamilan, pembatasan kolimasi ketat, dan pelindung gonad bila relevan adalah standar wajib radiografi.",
        sourceNote: "SOP Proteksi Radiasi Pasien - Radiografer",
      },
    ],
  },
];
