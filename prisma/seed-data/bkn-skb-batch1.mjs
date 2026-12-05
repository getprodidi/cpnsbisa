// Curated SKB BKN 2026 Expansion - Batch 1 (4 Formasi, 40 Soal HOTS, 4 Modul Kisi-kisi)
// Covers: Polisi Kehutanan & Manggala Agni, Statistisi (BPS), Dosen & Pendidik Tinggi, Penata Layanan Operasional & Administrasi

export const BKN_SKB_BATCH_1 = [
  {
    formasi: {
      name: "Polisi Kehutanan, Manggala Agni & Kehutanan",
      slug: "polisi-kehutanan",
      description:
        "Kompetensi teknis perlindungan hutan, UU Kehutanan & P3H, pengendalian karhutla (Manggala Agni), konservasi ekosistem, serta penyuluhan kehutanan.",
      iconKey: "shield",
    },
    topic: {
      name: "SKB Kehutanan & Polisi Kehutanan",
      slug: "skb-polisi-kehutanan",
    },
    pkg: {
      title: "Latihan SKB Polisi Kehutanan, Manggala Agni & Kehutanan",
      slug: "skb-polisi-kehutanan-paket-1",
      description:
        "10 soal kompetensi teknis kehutanan: UU 41/1999, UU 18/2013 (P3H), status kawasan hutan, pengendalian kebakaran hutan (Manggala Agni), KSDAE, dan kewenangan Polhut.",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Polisi Kehutanan, Manggala Agni & Kehutanan",
      slug: "skb-polisi-kehutanan-kisi-kisi",
      summary:
        "Rangkuman regulasi inti kehutanan (UU 41/1999, UU 18/2013 P3H, UU 32/2024 KSDAE), klasifikasi fungsi hutan, kewenangan Polhut & PPNS, serta taktik pengendalian karhutla Manggala Agni.",
      estimatedReadMin: 6,
      orderNumber: 32,
      contentMarkdown: `Formasi rumpun kehutanan (Polisi Kehutanan Pemula/Terampil/Ahli Pertama, Manggala Agni, Pengendali Ekosistem Hutan, dan Penyuluh Kehutanan) merupakan alokasi kuota terbesar pada seleksi CASN 2026.

## 1. Regulasi Inti yang Wajib Dikuasai
- **UU No. 41 Tahun 1999 tentang Kehutanan** (beserta penyesuaiannya dalam UU Cipta Kerja): mengatur status hutan (Hutan Negara dan Hutan Hak) serta fungsi pokok hutan.
- **UU No. 18 Tahun 2013 tentang Pencegahan dan Pemberantasan Perusakan Hutan (P3H):** fokus pada tindak pidana pembalakan liar (*illegal logging*) dan penggunaan kawasan hutan secara tidak sah secara terorganisasi.
- **UU No. 5 Tahun 1990 jo. UU No. 32 Tahun 2024 tentang KSDAE:** konservasi sumber daya alam hayati dan ekosistemnya, mencakup Kawasan Suaka Alam (Cagar Alam, Suaka Margasatwa) dan Kawasan Pelestarian Alam (Taman Nasional, Tahura, Taman Wisata Alam).
- **PP No. 45 Tahun 2004 jo. PP No. 23 Tahun 2021:** penyelenggaraan perlindungan hutan dan tata kelola kawasan kehutanan.

## 2. Fungsi Pokok Hutan & Kawasan Konservasi
| Fungsi Pokok | Tujuan Utama | Contoh Kawasan |
| :--- | :--- | :--- |
| **Hutan Konservasi** | Pengawetan keanekaragaman tumbuhan, satwa, dan ekosistem | Cagar Alam (CA), Suaka Margasatwa (SM), Taman Nasional (TN), TWA, Tahura |
| **Hutan Lindung** | Mengatur tata air, mencegah banjir, erosi, intrusi air laut | Kawasan resapan hulu DAS, lereng curam |
| **Hutan Produksi** | Memproduksi hasil hutan kayu maupun bukan kayu (HHBK) | Hutan Produksi Tetap (HP), Terbatas (HPT), Dapat Dikonversi (HPK) |

## 3. Kewenangan Polisi Kehutanan (Polhut)
1. Melaksanakan patroli/perondaan pengamanan kawasan hutan dan peredaran hasil hutan (SVLK / dokumen angkut).
2. Memeriksa surat atau dokumen angkutan hasil hutan di dalam kawasan maupun di jalur peredaran.
3. Menangkap tersangka dalam hal **tertangkap tangan** di dalam kawasan hutan, lalu wajib segera menyerahkan kepada **PPNS Kehutanan atau Penyidik Polri** (Polhut non-PPNS tidak berwenang melakukan penyidikan penuh).

## 4. Taktik Pengendalian Karhutla (Manggala Agni)
- **Segitiga Api:** Bahan bakar (*fuel*), oksigen (*oxygen*), dan panas (*heat*). Memutus salah satu sisi menghentikan pembakaran.
- **Pemadaman Langsung (*Direct Attack*):** menyemprot air atau memukul tepi api secara langsung pada intensitas api rendah sampai sedang.
- **Pemadaman Tidak Langsung (*Indirect Attack*):** membuat sekat bakar (*firebreak*) atau membakar balik (*backburning*) pada kebakaran mahkota atau gambut yang sangat panas.
- **Mop-up:** pendinginan dan pengecekan bara api tersisa (terutama pada lahan gambut) hingga tuntas agar tidak menyala ulang.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Menurut UU No. 41 Tahun 1999 tentang Kehutanan, pembagian hutan berdasarkan fungsi pokoknya terdiri atas tiga kategori utama, yaitu...",
        options: [
          { label: "A", content: "Hutan Negara, Hutan Adat, dan Hutan Hak", scoreWeight: 0 },
          { label: "B", content: "Hutan Konservasi, Hutan Lindung, dan Hutan Produksi", scoreWeight: 5 },
          { label: "C", content: "Hutan Primer, Hutan Sekunder, dan Hutan Tanaman", scoreWeight: 0 },
          { label: "D", content: "Cagar Alam, Suaka Margasatwa, dan Taman Nasional", scoreWeight: 0 },
          { label: "E", content: "Hutan Tropis, Hutan Bakau, dan Hutan Gambut", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 6 ayat (2) UU No. 41 Tahun 1999 menetapkan tiga fungsi pokok hutan: Hutan Konservasi, Hutan Lindung, dan Hutan Produksi. Hutan Negara dan Hutan Hak adalah pembagian berdasarkan statusnya.",
        sourceNote: "UU No. 41 Tahun 1999 tentang Kehutanan",
      },
      {
        orderNumber: 2,
        content:
          "Saat melaksanakan patroli di dalam kawasan Taman Nasional, seorang Polisi Kehutanan (bukan PPNS) mendapati pelaku sedang menebang kayu ilegal secara tertangkap tangan. Tindakan hukum paling tepat sesuai kewenangan Polhut adalah...",
        options: [
          { label: "A", content: "Menjatuhkan denda administratif di tempat dan membebaskan pelaku", scoreWeight: 0 },
          { label: "B", content: "Membuat berita acara penyidikan lengkap dan melimpahkan langsung ke pengadilan", scoreWeight: 0 },
          { label: "C", content: "Mengamankan pelaku beserta barang bukti lalu segera menyerahkannya kepada PPNS Kehutanan atau Penyidik Polri", scoreWeight: 5 },
          { label: "D", content: "Menahan pelaku di pos patroli selama 14 hari untuk pemeriksaan lanjutan", scoreWeight: 0 },
          { label: "E", content: "Membiarkan pelaku pergi selama alat gergaji mesinnya berhasil disita", scoreWeight: 0 },
        ],
        explanation:
          "Berdasarkan PP Perlindungan Hutan, Polhut berwenang menangkap tersangka dalam hal tertangkap tangan dan mengamankan barang bukti, kemudian wajib segera menyerahkannya kepada Penyidik (PPNS Kehutanan atau Polri).",
        sourceNote: "PP No. 45 Tahun 2004 & PermenLHK tentang Polhut",
      },
      {
        orderNumber: 3,
        content:
          "Kawasan Pelestarian Alam yang memiliki ekosistem asli dan dikelola dengan sistem zonasi (zona inti, zona rimba, zona pemanfaatan) untuk tujuan penelitian, ilmu pengetahuan, pendidikan, serta pariwisata disebut...",
        options: [
          { label: "A", content: "Cagar Alam", scoreWeight: 0 },
          { label: "B", content: "Suaka Margasatwa", scoreWeight: 0 },
          { label: "C", content: "Taman Nasional", scoreWeight: 5 },
          { label: "D", content: "Hutan Produksi Terbatas", scoreWeight: 0 },
          { label: "E", content: "Taman Buru", scoreWeight: 0 },
        ],
        explanation:
          "Taman Nasional adalah Kawasan Pelestarian Alam yang mempunyai ekosistem asli dan dikelola dengan sistem zonasi. Cagar Alam dan Suaka Margasatwa termasuk Kawasan Suaka Alam (bukan wisata umum).",
        sourceNote: "UU KSDAE (UU No. 5/1990 jo. UU No. 32/2024)",
      },
      {
        orderNumber: 4,
        content:
          "Dalam operasi pemadaman kebakaran hutan oleh regu Manggala Agni, tahap penyisiran dan pendinginan bara api yang tersisa di tunggul kayu atau lapisan gambut setelah api utama padam disebut tahap...",
        options: [
          { label: "A", content: "Size-up", scoreWeight: 0 },
          { label: "B", content: "Backburning", scoreWeight: 0 },
          { label: "C", content: "Mop-up", scoreWeight: 5 },
          { label: "D", content: "Patroli terpadu", scoreWeight: 0 },
          { label: "E", content: "Hotspot verification", scoreWeight: 0 },
        ],
        explanation:
          "Mop-up adalah fase pemadaman tuntas terhadap sisa bara dan titik panas di dalam perimeter terbakar (khususnya gambut) agar api tidak kembali menyala tertiup angin.",
        sourceNote: "PermenLHK Pengendalian Kebakaran Hutan dan Lahan",
      },
      {
        orderNumber: 5,
        content:
          "Taktik pemadaman tidak langsung (indirect attack) dengan cara membuat sekat bakar buatan di depan arah rambatan api paling tepat dipilih oleh Manggala Agni apabila...",
        options: [
          { label: "A", content: "Tinggi nyala api di bawah 0,5 meter dan sumber air melimpah", scoreWeight: 0 },
          { label: "B", content: "Intensitas panas api sangat tinggi, menyebar cepat di tajuk pohon, sehingga regu tidak aman mendekati tepi api", scoreWeight: 5 },
          { label: "C", content: "Kebakaran baru terjadi pada serasah tipis seluas 10 meter persegi", scoreWeight: 0 },
          { label: "D", content: "Hujan deras sedang turun di seluruh lokasi kejadian", scoreWeight: 0 },
          { label: "E", content: "Angin berhenti bertiup dan bara api sudah dingin", scoreWeight: 0 },
        ],
        explanation:
          "Indirect attack (pembuatan sekat bakar/ilaran api) diterapkan saat panas radiasi terlalu tinggi atau rambatan api terlalu cepat untuk didekati secara langsung, guna memutus unsur bahan bakar dalam segitiga api.",
        sourceNote: "SOP Pengendalian Karhutla Manggala Agni",
      },
      {
        orderNumber: 6,
        content:
          "Undang-Undang No. 18 Tahun 2013 secara khusus dibentuk untuk memperkuat penegakan hukum terhadap...",
        options: [
          { label: "A", content: "Pengelolaan sampah rumah tangga di perkotaan", scoreWeight: 0 },
          { label: "B", content: "Pencegahan dan Pemberantasan Perusakan Hutan (P3H) yang terorganisasi", scoreWeight: 5 },
          { label: "C", content: "Sertifikasi ekspor produk perikanan laut dalam", scoreWeight: 0 },
          { label: "D", content: "Tata ruang zonasi kawasan industri pertambangan laut", scoreWeight: 0 },
          { label: "E", content: "Pendaftaran hak milik tanah pertanian masyarakat", scoreWeight: 0 },
        ],
        explanation:
          "UU No. 18 Tahun 2013 (UU P3H) dirancang khusus untuk memberantas pembalakan liar dan penggunaan kawasan hutan secara tidak sah yang dilakukan secara terorganisasi dengan sanksi pidana berat.",
        sourceNote: "UU No. 18 Tahun 2013 tentang P3H",
      },
      {
        orderNumber: 7,
        content:
          "Dalam sistem penatausahaan hasil hutan Indonesia, dokumen resmi untuk menjamin legalitas asal kayu yang diperdagangkan maupun diekspor dikenal dengan sistem...",
        options: [
          { label: "A", content: "SVLK (Sistem Verifikasi Legalitas dan Kelestarian)", scoreWeight: 5 },
          { label: "B", content: "SPBE (Sistem Pemerintahan Berbasis Elektronik)", scoreWeight: 0 },
          { label: "C", content: "SAKIP (Sistem Akuntabilitas Kinerja Instansi Pemerintah)", scoreWeight: 0 },
          { label: "D", content: "SIINAS (Sistem Informasi Industri Nasional)", scoreWeight: 0 },
          { label: "E", content: "OSS (Online Single Submission)", scoreWeight: 0 },
        ],
        explanation:
          "SVLK (Sistem Verifikasi Legalitas dan Kelestarian) memastikan produk kayu dan hasil hutan berasal dari sumber sah serta dikelola secara lestari.",
        sourceNote: "PermenLHK Penatausahaan Hasil Hutan & SVLK",
      },
      {
        orderNumber: 8,
        content:
          "Kebakaran lahan gambut jauh lebih sulit dipadamkan dibanding kebakaran permukaan tanah mineral karena...",
        options: [
          { label: "A", content: "Lahan gambut tidak memiliki unsur bahan bakar organik", scoreWeight: 0 },
          { label: "B", content: "Api merambat di bawah permukaan (ground fire) secara membara tanpa nyala besar sehingga menghasilkan asap pekat dan mudah menyala kembali", scoreWeight: 5 },
          { label: "C", content: "Air tidak dapat diserap oleh tanah gambut sama sekali saat dibasahi", scoreWeight: 0 },
          { label: "D", content: "Api gambut hanya terjadi pada malam hari ketika suhu rendah", scoreWeight: 0 },
          { label: "E", content: "Lahan gambut selalu berada di puncak gunung berbatu", scoreWeight: 0 },
        ],
        explanation:
          "Gambut tersusun dari bahan organik tebal. Saat kering, api membakar secara smoldering (membara) di bawah permukaan tanah sehingga butuh pembasahan intensif (injeksi air/sekat kanal) hingga lapisan bawah.",
        sourceNote: "Pedoman Teknis Karhutla Gambut KLHK",
      },
      {
        orderNumber: 9,
        content:
          "Dalam pemberdayaan masyarakat sekitar hutan melalui skema Perhutanan Sosial, skema hutan negara yang pengelolaan utamanya dimanfaatkan oleh lembaga desa untuk kesejahteraan desa disebut...",
        options: [
          { label: "A", content: "Hutan Desa (HD)", scoreWeight: 5 },
          { label: "B", content: "Hutan Tanaman Rakyat (HTR)", scoreWeight: 0 },
          { label: "C", content: "Hutan Hak Pribadi", scoreWeight: 0 },
          { label: "D", content: "Cagar Biosfer", scoreWeight: 0 },
          { label: "E", content: "Hutan Wisata Komersial", scoreWeight: 0 },
        ],
        explanation:
          "Lima skema Perhutanan Sosial meliputi Hutan Desa (HD, dikelola lembaga desa), Hutan Kemasyarakatan (HKm), Hutan Tanaman Rakyat (HTR), Kemitraan Kehutanan, dan Hutan Adat.",
        sourceNote: "PP No. 23 Tahun 2021 tentang Penyelenggaraan Kehutanan",
      },
      {
        orderNumber: 10,
        content:
          "Seorang Pengendali Ekosistem Hutan (PEH) diminta melakukan inventarisasi keanekaragaman satwa liar dilindungi di hutan hujan tropis. Untuk satwa nokturnal pemalu yang sulit ditemui secara langsung, metode pemantauan non-invasif paling efektif adalah...",
        options: [
          { label: "A", content: "Penangkapan massal menggunakan jerat kawat baja", scoreWeight: 0 },
          { label: "B", content: "Pemasangan kamera jebak (camera trap) pada jalur lintasan satwa", scoreWeight: 5 },
          { label: "C", content: "Pembakaran semak belukar agar satwa keluar dari persembunyian", scoreWeight: 0 },
          { label: "D", content: "Penghitungan cepat dari pinggir jalan raya beraspal", scoreWeight: 0 },
          { label: "E", content: "Wawancara tunggal tanpa verifikasi lapangan", scoreWeight: 0 },
        ],
        explanation:
          "Camera trap (kamera jebak dengan sensor gerak/inframerah) merupakan metode non-invasif standar konservasi untuk memantau satwa liar langka dan nokturnal tanpa mengganggu perilaku alaminya.",
        sourceNote: "Kisi-kisi SKB Pengendali Ekosistem Hutan",
      },
    ],
  },
  {
    formasi: {
      name: "Statistisi & Asisten Statistisi (BPS)",
      slug: "statistisi",
      description:
        "Kompetensi teknis statistika terapan, UU Statistik & Satu Data Indonesia, teknik sampling, uji hipotesis, regresi, serta indikator makro BPS (inflasi, kemiskinan, IPM, PDRB).",
      iconKey: "chart",
    },
    topic: {
      name: "SKB Statistisi & BPS",
      slug: "skb-statistisi",
    },
    pkg: {
      title: "Latihan SKB Statistisi Ahli Pertama & Asisten Statistisi (BPS)",
      slug: "skb-statistisi-paket-1",
      description:
        "10 soal kompetensi teknis statistika dan BPS: UU No. 16/1997, Satu Data Indonesia, metode sampling, ukuran pemusatan/penyebaran, uji hipotesis, dan indikator strategis BPS.",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Statistisi & Asisten Statistisi (BPS)",
      slug: "skb-statistisi-kisi-kisi",
      summary:
        "Rangkuman regulasi perstatistikan nasional (UU 16/1997, Perpres 39/2019 SDI), metode sampling probabilitas, uji hipotesis & galat tipe I/II, serta definisi indikator resmi BPS (IHK, IPM, TPT, Gini).",
      estimatedReadMin: 6,
      orderNumber: 33,
      contentMarkdown: `Jabatan **Statistisi Ahli Pertama** dan **Asisten Statistisi Terampil** menguji dua pilar utama: teori statistika/metodologi survei serta kelembagaan & indikator strategis Badan Pusat Statistik (BPS).

## 1. Regulasi Inti Perstatistikan
- **UU No. 16 Tahun 1997 tentang Statistik:** membagi statistik menjadi 3 jenis:
  1. **Statistik Dasar:** diselenggarakan oleh BPS untuk keperluan luas (Sensus Penduduk, Sensus Pertanian, Sensus Ekonomi, Susenas, Sakernas).
  2. **Statistik Sektoral:** diselenggarakan instansi pemerintah sesuai tugas pokoknya (wajib mendapat rekomendasi BPS).
  3. **Statistik Khusus:** diselenggarakan masyarakat/swasta/perguruan tinggi.
- **Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia (SDI):** menetapkan peran BPS sebagai **Pembina Data Statistik**, memastikan standar data, metadata, interoperabilitas, dan kode referensi.

## 2. Teknik Sampling & Metodologi Survei
- **Probability Sampling** (setiap unit punya peluang terpilih > 0 dan diketahui): *Simple Random*, *Systematic*, *Stratified* (populasi heterogen dibagi strata homogen), *Cluster* (populasi tersebar luas dibagi kelompok heterogen), *Multistage*.
- **Sampling Error vs Non-Sampling Error:** *sampling error* muncul karena mengambil sebagian populasi (mengecil jika ukuran sampel diperbesar); *non-sampling error* berasal dari kesalahan kuesioner, salah catat pencacah, atau *non-response* (tidak hilang hanya dengan memperbesar sampel).

## 3. Statistika Inferensia (Langganan Keluar)
- **Galat Tipe I ($\\alpha$):** menolak $H_0$ padahal $H_0$ benar (*false positive*).
- **Galat Tipe II ($\\beta$):** gagal menolak $H_0$ padahal $H_0$ salah (*false negative*). Kuasa uji (*power*) = $1 - \\beta$.
- **p-value:** jika $p\\text{-value} < \\alpha$, maka tolak $H_0$.
- **Skala Pengukuran:** Nominal (kategori setara), Ordinal (peringkat), Interval (jarak sama tanpa nol mutlak, mis. Celsius), Rasio (punya nol mutlak, mis. pendapatan, tinggi badan).

## 4. Indikator Strategis Resmi BPS
- **IPM (Indeks Pembangunan Manusia):** 3 dimensi: Umur panjang dan hidup sehat (UHH), Pengetahuan (HLS & RLS), Standar hidup layak (Pengeluaran riil per kapita).
- **Inflasi (IHK):** perubahan Indeks Harga Konsumen memakai formula modifikasi **Laspeyres**.
- **Rasio Gini (0 sampai 1):** mengukur ketimpangan pengeluaran; makin mendekati 1 makin timpang.
- **TPT (Tingkat Pengangguran Terbuka):** persentase jumlah pengangguran terhadap **Angkatan Kerja** (bukan terhadap seluruh penduduk usia kerja).`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Menurut UU No. 16 Tahun 1997 tentang Statistik, kegiatan statistik yang pemanfaatannya ditujukan untuk keperluan luas (pemerintah maupun masyarakat), bersifat lintas sektoral, dan diselenggarakan oleh BPS disebut...",
        options: [
          { label: "A", content: "Statistik Sektoral", scoreWeight: 0 },
          { label: "B", content: "Statistik Khusus", scoreWeight: 0 },
          { label: "C", content: "Statistik Dasar", scoreWeight: 5 },
          { label: "D", content: "Statistik Induktif", scoreWeight: 0 },
          { label: "E", content: "Statistik Administratif", scoreWeight: 0 },
        ],
        explanation:
          "UU No. 16 Tahun 1997 membagi statistik menurut tujuan pemanfaatannya menjadi Statistik Dasar (oleh BPS), Statistik Sektoral (oleh instansi pemerintah), dan Statistik Khusus (oleh masyarakat/swasta).",
        sourceNote: "UU No. 16 Tahun 1997 tentang Statistik",
      },
      {
        orderNumber: 2,
        content:
          "Dalam sebuah survei pendapatan rumah tangga, distribusi data sangat menceng ke kanan (positively skewed) karena terdapat beberapa rumah tangga berpendapatan ekstrem sangat tinggi. Ukuran pemusatan yang paling representatif menggambarkan pendapatan tipikal adalah...",
        options: [
          { label: "A", content: "Rata-rata hitung (mean)", scoreWeight: 0 },
          { label: "B", content: "Median", scoreWeight: 5 },
          { label: "C", content: "Rentang (range)", scoreWeight: 0 },
          { label: "D", content: "Varians", scoreWeight: 0 },
          { label: "E", content: "Rata-rata harmonis", scoreWeight: 0 },
        ],
        explanation:
          "Median bersifat kekar (robust) terhadap nilai pencilan (outlier) ekstrem, sedangkan mean akan tertarik ke arah ekor distribusi yang menceng.",
        sourceNote: "Kisi-kisi SKB Statistisi - Statistika Deskriptif",
      },
      {
        orderNumber: 3,
        content:
          "Pada pengujian hipotesis statistik dengan taraf signifikansi alpha = 0,05, seorang peneliti menolak hipotesis nol (H0) padahal sesungguhnya H0 benar di populasi. Kesalahan yang dilakukan peneliti tersebut disebut...",
        options: [
          { label: "A", content: "Galat Tipe I (Type I Error)", scoreWeight: 5 },
          { label: "B", content: "Galat Tipe II (Type II Error)", scoreWeight: 0 },
          { label: "C", content: "Sampling bias", scoreWeight: 0 },
          { label: "D", content: "Multikolinearitas", scoreWeight: 0 },
          { label: "E", content: "Heteroskedastisitas", scoreWeight: 0 },
        ],
        explanation:
          "Menolak H0 yang benar adalah Galat Tipe I dengan peluang maksimum sebesar alpha. Gagal menolak H0 yang salah adalah Galat Tipe II (beta).",
        sourceNote: "Kisi-kisi SKB Statistisi - Inferensia",
      },
      {
        orderNumber: 4,
        content:
          "Penyebut (denominator) yang digunakan BPS dalam menghitung Tingkat Pengangguran Terbuka (TPT) berdasarkan data Sakernas adalah...",
        options: [
          { label: "A", content: "Total seluruh penduduk Indonesia", scoreWeight: 0 },
          { label: "B", content: "Jumlah penduduk usia 15 tahun ke atas (penduduk usia kerja)", scoreWeight: 0 },
          { label: "C", content: "Jumlah Angkatan Kerja (penduduk bekerja ditambah pengangguran)", scoreWeight: 5 },
          { label: "D", content: "Jumlah penduduk bukan angkatan kerja", scoreWeight: 0 },
          { label: "E", content: "Jumlah tenaga kerja sektor formal", scoreWeight: 0 },
        ],
        explanation:
          "Rumus TPT = (Jumlah Pengangguran Terbuka / Jumlah Angkatan Kerja) x 100%. Penduduk usia kerja yang bersekolah penuh atau mengurus rumah tangga masuk Bukan Angkatan Kerja sehingga tidak masuk penyebut TPT.",
        sourceNote: "Konsep & Definisi Sakernas BPS",
      },
      {
        orderNumber: 5,
        content:
          "Tiga dimensi dasar pembentuk Indeks Pembangunan Manusia (IPM) yang dirilis BPS setiap tahun adalah...",
        options: [
          { label: "A", content: "Pertumbuhan PDB, tingkat inflasi, dan nilai tukar", scoreWeight: 0 },
          { label: "B", content: "Umur panjang dan hidup sehat, pengetahuan, serta standar hidup layak", scoreWeight: 5 },
          { label: "C", content: "Rasio Gini, tingkat kemiskinan, dan jumlah sekolah", scoreWeight: 0 },
          { label: "D", content: "Kepadatan penduduk, angka kelahiran, dan migrasi", scoreWeight: 0 },
          { label: "E", content: "Upah minimum, tingkat investasi, dan ekspor neto", scoreWeight: 0 },
        ],
        explanation:
          "IPM BPS terdiri dari 3 dimensi: Kesehatan (Umur Harapan Hidup), Pendidikan (Harapan Lama Sekolah & Rata-rata Lama Sekolah), dan Standar Hidup Layak (Pengeluaran riil per kapita disesuaikan).",
        sourceNote: "Metodologi IPM BPS",
      },
      {
        orderNumber: 6,
        content:
          "Sebuah populasi usaha terdiri atas usaha mikro, kecil, menengah, dan besar yang karakteristik omzetnya sangat berbeda antar kelompok, namun cukup seragam di dalam tiap kelompok. Metode penarikan sampel paling efisien untuk memperkecil varians estimasi adalah...",
        options: [
          { label: "A", content: "Stratified Random Sampling (sampel acak berlapis)", scoreWeight: 5 },
          { label: "B", content: "Convenience Sampling", scoreWeight: 0 },
          { label: "C", content: "Snowball Sampling", scoreWeight: 0 },
          { label: "D", content: "Cluster Sampling satu tahap tanpa stratifikasi", scoreWeight: 0 },
          { label: "E", content: "Purposive Sampling", scoreWeight: 0 },
        ],
        explanation:
          "Stratified Random Sampling efektif saat populasi heterogen dapat dibagi menjadi strata yang homogen di dalam dan heterogen antar strata, sehingga presisi estimasi meningkat tajam.",
        sourceNote: "Kisi-kisi SKB Statistisi - Metodologi Survei",
      },
      {
        orderNumber: 7,
        content:
          "Dalam regresi linear berganda metode Ordinary Least Squares (OLS), nilai koefisien determinasi R-squared sebesar 0,76 berarti...",
        options: [
          { label: "A", content: "76% perubahan variabel bebas disebabkan oleh variabel tak bebas", scoreWeight: 0 },
          { label: "B", content: "76% keragaman (variansi) variabel dependen dapat dijelaskan oleh variabel-variabel independen dalam model", scoreWeight: 5 },
          { label: "C", content: "Model memiliki tingkat kesalahan prediksi sebesar 76%", scoreWeight: 0 },
          { label: "D", content: "Korelasi antar variabel bebas mencapai 0,76 sehingga pasti multikolinear", scoreWeight: 0 },
          { label: "E", content: "Sebanyak 76% data sampel merupakan nilai pencilan", scoreWeight: 0 },
        ],
        explanation:
          "Koefisien determinasi (R^2) mengukur proporsi variasi total variabel terikat (Y) yang mampu diterangkan oleh model regresi terhadap variabel bebas (X); sisanya 24% dijelaskan faktor lain di luar model.",
        sourceNote: "Kisi-kisi SKB Statistisi - Analisis Regresi",
      },
      {
        orderNumber: 8,
        content:
          "Dalam tata kelola Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia, peran utama BPS di tingkat pusat adalah sebagai...",
        options: [
          { label: "A", content: "Pembina Data Geospasial", scoreWeight: 0 },
          { label: "B", content: "Pembina Data Statistik", scoreWeight: 5 },
          { label: "C", content: "Pembina Data Keuangan Negara", scoreWeight: 0 },
          { label: "D", content: "Walidata seluruh kementerian teknis", scoreWeight: 0 },
          { label: "E", content: "Auditor tunggal sistem informasi daerah", scoreWeight: 0 },
        ],
        explanation:
          "Dalam Satu Data Indonesia, Pembina Data tingkat pusat terdiri atas BPS (data statistik), BIG (data geospasial), dan Kemenkeu (data keuangan negara).",
        sourceNote: "Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia",
      },
      {
        orderNumber: 9,
        content:
          "Kesalahan akibat responden sengaja menyembunyikan pendapatan sebenarnya atau pencacah salah memasukkan kode komoditas pada kuesioner termasuk kategori...",
        options: [
          { label: "A", content: "Sampling error yang hilang jika sampel diperbesar", scoreWeight: 0 },
          { label: "B", content: "Non-sampling error (galat bukan penarikan sampel)", scoreWeight: 5 },
          { label: "C", content: "Standard error of the mean", scoreWeight: 0 },
          { label: "D", content: "Margin of error acak", scoreWeight: 0 },
          { label: "E", content: "Derajat kebebasan (degrees of freedom)", scoreWeight: 0 },
        ],
        explanation:
          "Non-sampling error mencakup kesalahan cakupan, non-respons, pengukuran, dan pengolahan data. Kesalahan ini dapat terjadi bahkan pada sensus penuh dan tidak teratasi hanya dengan menambah ukuran sampel.",
        sourceNote: "Metodologi Survei & Kualitas Data BPS",
      },
      {
        orderNumber: 10,
        content:
          "Variabel 'tingkat pendidikan terakhir (SD, SMP, SMA, S1, S2)' dan 'suhu dalam derajat Celsius' secara berturut-turut menggunakan skala pengukuran...",
        options: [
          { label: "A", content: "Nominal dan Rasio", scoreWeight: 0 },
          { label: "B", content: "Ordinal dan Interval", scoreWeight: 5 },
          { label: "C", content: "Ordinal dan Rasio", scoreWeight: 0 },
          { label: "D", content: "Interval dan Rasio", scoreWeight: 0 },
          { label: "E", content: "Nominal dan Interval", scoreWeight: 0 },
        ],
        explanation:
          "Tingkat pendidikan memiliki urutan tingkatan (Ordinal), sedangkan suhu Celsius memiliki jarak satuan sama tetapi titik 0 derajat bukan nol mutlak (Interval).",
        sourceNote: "Kisi-kisi SKB Statistisi - Skala Data",
      },
    ],
  },
  {
    formasi: {
      name: "Dosen, Widyaiswara & Pendidik Tinggi",
      slug: "dosen-pendidikan-tinggi",
      description:
        "Kompetensi teknis pendidikan tinggi: Tridharma Perguruan Tinggi, etika akademik, metodologi penelitian, literasi ilmiah, kurikulum OBE, serta tata kelola Dikti.",
      iconKey: "book",
    },
    topic: {
      name: "SKB Dosen & Pendidikan Tinggi",
      slug: "skb-dosen-dikti",
    },
    pkg: {
      title: "Latihan SKB Dosen (Asisten Ahli / Lektor) & Pendidik Tinggi",
      slug: "skb-dosen-pendidikan-tinggi-paket-1",
      description:
        "10 soal SKB Dosen & Pendidik Tinggi sesuai PermenPANRB Kemendiktisaintek: Etika & Tridharma PT, Dimensi Penalaran/Metodologi Riset, Literasi Bahasa/Ilmiah, dan Kurikulum OBE.",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Dosen & Pendidik Tinggi (Kemendiktisaintek)",
      slug: "skb-dosen-pendidikan-tinggi-kisi-kisi",
      summary:
        "Panduan lengkap komponen SKB CAT Dosen (Etika & Tridharma PT, Dimensi Psikologi/Pedagogik, Metodologi Penelitian & Publikasi, Kurikulum OBE, serta Permendikbudristek 53/2023).",
      estimatedReadMin: 6,
      orderNumber: 34,
      contentMarkdown: `Berdasarkan kisi-kisi resmi Kemendiktisaintek / Kemendikbudristek, SKB CAT Dosen dan rumpun pendidikan tinggi (Asisten Ahli, Lektor, Widyaiswara, Pengembang Teknologi Pembelajaran) mencakup empat pilar inti.

## 1. Etika & Tridharma Perguruan Tinggi
- **UU No. 12 Tahun 2012 tentang Pendidikan Tinggi** dan **UU No. 14 Tahun 2005 tentang Guru dan Dosen:** Tridharma PT meliputi **Pendidikan dan Pengajaran**, **Penelitian**, serta **Pengabdian kepada Masyarakat**.
- **Pelanggaran Integritas Akademik (Permendikbudristek No. 39 Tahun 2021):**
  - **Fabrikasi:** mengarang/membuat data penelitian fiktif.
  - **Falsifikasi:** memanipulasi, mengubah, atau menghilangkan data secara curang.
  - **Plagiasi:** mengambil karya/gagasan orang lain tanpa sitasi yang sah.
  - **Kepengarangan Tidak Sah (*Ghost/Gift Authorship*):** mencantumkan nama tanpa kontribusi ilmiah.

## 2. Standar Nasional Pendidikan Tinggi (Permendikbudristek No. 53 Tahun 2023)
- Memperkuat pendekatan **Outcome-Based Education (OBE)** yang bertumpu pada Capaian Pembelajaran Lulusan (CPL).
- Tugas akhir program sarjana/sarjana terapan tidak lagi wajib berbentuk skripsi tunggal, melainkan dapat berupa **prototipe, proyek, atau bentuk sejenis lainnya** sesuai keputusan prodi.
- Sistem Penjaminan Mutu Internal (SPMI) mengikuti siklus **PPEPP**: Penetapan, Pelaksanaan, Evaluasi, Pengendalian, dan Peningkatan.

## 3. Desain Pembelajaran & Evaluasi Pendidikan Tinggi
- **Taksonomi Bloom Revisi (Anderson & Krathwohl):** C1 Mengingat, C2 Memahami, C3 Menerapkan, C4 Menganalisis, C5 Mengevaluasi, C6 Mencipta.
- **Constructive Alignment (John Biggs):** keselarasan utuh antara CPL (Capaian Pembelajaran), metode pembelajaran (*case method* / *team-based project*), dan instrumen asesmen.
- **RPS (Rencana Pembelajaran Semester):** dokumen perencanaan pembelajaran per mata kuliah selama 1 semester.

## 4. Metodologi Penelitian & Publikasi Ilmiah
- **Validitas Internal:** sejauh mana perubahan variabel dependen benar-benar disebabkan oleh perlakuan (bukan variabel pengganggu).
- **Validitas Eksternal:** sejauh mana temuan penelitian dapat digeneralisasikan ke populasi/konteks lain.
- **Peer Review (Double-Blind):** penelaah dan penulis sama-sama tidak mengetahui identitas satu sama lain guna menjaga objektivitas ilmiah.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Seorang dosen mencantumkan data hasil uji laboratorium yang tidak pernah dilakukan agar artikelnya cepat terbit di jurnal bereputasi. Dalam Permendikbudristek tentang Integritas Akademik, pelanggaran tersebut dikategorikan sebagai...",
        options: [
          { label: "A", content: "Plagiasi", scoreWeight: 0 },
          { label: "B", content: "Fabrikasi data", scoreWeight: 5 },
          { label: "C", content: "Autoplagiasi", scoreWeight: 0 },
          { label: "D", content: "Konflik kepentingan", scoreWeight: 0 },
          { label: "E", content: "Salah sitasi teknis", scoreWeight: 0 },
        ],
        explanation:
          "Fabrikasi adalah membuat data, hasil penelitian, atau catatan fiktif yang tidak pernah ada. Falsifikasi adalah memanipulasi/mengubah data yang sudah ada secara tidak jujur.",
        sourceNote: "Permendikbudristek No. 39 Tahun 2021 tentang Integritas Akademik",
      },
      {
        orderNumber: 2,
        content:
          "Siklus Sistem Penjaminan Mutu Internal (SPMI) di perguruan tinggi Indonesia dijalankan secara berkelanjutan melalui lima tahapan yang disingkat...",
        options: [
          { label: "A", content: "PDCA (Plan, Do, Check, Act)", scoreWeight: 0 },
          { label: "B", content: "PPEPP (Penetapan, Pelaksanaan, Evaluasi, Pengendalian, Peningkatan)", scoreWeight: 5 },
          { label: "C", content: "POAC (Planning, Organizing, Actuating, Controlling)", scoreWeight: 0 },
          { label: "D", content: "ADDIE (Analysis, Design, Development, Implementation, Evaluation)", scoreWeight: 0 },
          { label: "E", content: "SMART (Specific, Measurable, Achievable, Relevant, Time-bound)", scoreWeight: 0 },
        ],
        explanation:
          "Berdasarkan UU Dikti dan Permendikbudristek No. 53 Tahun 2023, siklus SPMI perguruan tinggi Indonesia adalah PPEPP: Penetapan, Pelaksanaan, Evaluasi, Pengendalian, dan Peningkatan standar.",
        sourceNote: "Permendikbudristek No. 53 Tahun 2023 tentang Penjaminan Mutu Dikti",
      },
      {
        orderNumber: 3,
        content:
          "Prinsip 'Constructive Alignment' dalam penyusunan Rencana Pembelajaran Semester (RPS) berbasis Outcome-Based Education (OBE) menuntut keselarasan erat antara tiga komponen utama, yaitu...",
        options: [
          { label: "A", content: "Jumlah SKS, luas ruang kelas, dan daftar absensi mahasiswa", scoreWeight: 0 },
          { label: "B", content: "Capaian Pembelajaran (CPMK/CPL), aktivitas/metode pembelajaran, dan bentuk asesmen", scoreWeight: 5 },
          { label: "C", content: "Gaji dosen, biaya UKT, dan peringkat akreditasi", scoreWeight: 0 },
          { label: "D", content: "Buku teks wajib, panjang slide presentasi, dan durasi ujian tulis", scoreWeight: 0 },
          { label: "E", content: "Latar belakang sekolah mahasiswa, nilai IPK, dan lama studi", scoreWeight: 0 },
        ],
        explanation:
          "Constructive Alignment (John Biggs) memastikan apa yang ditargetkan (CPL/CPMK), bagaimana mahasiswa belajar (metode aktif), dan bagaimana mereka dinilai (asesmen/rubrik) saling selaras.",
        sourceNote: "Panduan Penyusunan Kurikulum PT Berbasis OBE",
      },
      {
        orderNumber: 4,
        content:
          "Dalam sebuah penelitian eksperimen pendidikan, peneliti menguji apakah metode Team-Based Project sungguh menyebabkan peningkatan kemampuan analisis mahasiswa (bukan karena faktor guru berbeda atau ujian bocor). Aspek metodologi yang sedang dijaga peneliti tersebut adalah...",
        options: [
          { label: "A", content: "Validitas internal", scoreWeight: 5 },
          { label: "B", content: "Validitas muka (face validity)", scoreWeight: 0 },
          { label: "C", content: "Reliabilitas antar-penilai", scoreWeight: 0 },
          { label: "D", content: "Normalitas residual", scoreWeight: 0 },
          { label: "E", content: "Efisiensi biaya riset", scoreWeight: 0 },
        ],
        explanation:
          "Validitas internal menunjukkan derajat keyakinan bahwa hubungan sebab-akibat benar berasal dari perlakuan eksperimen dan bebas dari variabel pengganggu (confounding variables).",
        sourceNote: "Kisi-kisi SKB Dosen - Metodologi Penelitian",
      },
      {
        orderNumber: 5,
        content:
          "Seorang ketua tim riset mencantumkan nama pejabat kampus sebagai penulis kedua pada naskah jurnal ilmiah semata-mata untuk menghormati jabatan, padahal pejabat tersebut tidak ikut merancang, meneliti, maupun menulis naskah. Praktik ini melanggar etika publikasi berupa...",
        options: [
          { label: "A", content: "Open access publishing", scoreWeight: 0 },
          { label: "B", content: "Gift / honorary authorship (kepengarangan tidak sah)", scoreWeight: 5 },
          { label: "C", content: "Double-blind peer review", scoreWeight: 0 },
          { label: "D", content: "Preprint archiving", scoreWeight: 0 },
          { label: "E", content: "Replication study", scoreWeight: 0 },
        ],
        explanation:
          "Menurut pedoman COPE dan Permendikbudristek Integritas Akademik, pencantuman penulis tanpa kontribusi substansial (gift/honorary authorship) adalah pelanggaran etika kepengarangan.",
        sourceNote: "Permendikbudristek Integritas Akademik & Etika COPE",
      },
      {
        orderNumber: 6,
        content:
          "Menurut Permendikbudristek No. 53 Tahun 2023 tentang Penjaminan Mutu Pendidikan Tinggi, bentuk tugas akhir untuk program sarjana/sarjana terapan...",
        options: [
          { label: "A", content: "Wajib berbentuk skripsi cetak minimal 100 halaman di semua program studi", scoreWeight: 0 },
          { label: "B", content: "Dihapus total dan diganti hanya dengan ujian pilihan ganda", scoreWeight: 0 },
          { label: "C", content: "Dapat berbentuk skripsi, prototipe, proyek, atau bentuk tugas akhir sejenis lainnya sesuai ketentuan prodi", scoreWeight: 5 },
          { label: "D", content: "Hanya boleh berupa artikel terindeks Scopus Q1", scoreWeight: 0 },
          { label: "E", content: "Hanya diwajibkan bagi mahasiswa yang meraih IPK di bawah 3,00", scoreWeight: 0 },
        ],
        explanation:
          "Permendikbudristek No. 53 Tahun 2023 memberi fleksibilitas kepada program studi untuk menetapkan tugas akhir sarjana berupa skripsi, prototipe, proyek, atau bentuk lain yang relevan dengan kompetensi bidang.",
        sourceNote: "Permendikbudristek No. 53 Tahun 2023",
      },
      {
        orderNumber: 7,
        content:
          "Dalam Taksonomi Bloom Revisi, tugas kuliah yang meminta mahasiswa 'merancang purwarupa sistem irigasi otomatis berbasis sensor kelembapan untuk lahan kering' berada pada tingkat kognitif...",
        options: [
          { label: "A", content: "C1 - Mengingat", scoreWeight: 0 },
          { label: "B", content: "C2 - Memahami", scoreWeight: 0 },
          { label: "C", content: "C3 - Menerapkan", scoreWeight: 0 },
          { label: "D", content: "C4 - Menganalisis", scoreWeight: 0 },
          { label: "E", content: "C6 - Mencipta", scoreWeight: 5 },
        ],
        explanation:
          "Kata kerja operasional 'merancang purwarupa' menuntut sintesis elemen baru menjadi produk orisinal, yang merupakan level tertinggi C6 (Mencipta / Create).",
        sourceNote: "Kisi-kisi SKB Dosen & Pengembang Teknologi Pembelajaran",
      },
      {
        orderNumber: 8,
        content:
          "Keunggulan utama mekanisme 'double-blind peer review' pada jurnal ilmiah bereputasi dibandingkan review terbuka adalah...",
        options: [
          { label: "A", content: "Artikel terbit tanpa perlu koreksi substansi", scoreWeight: 0 },
          { label: "B", content: "Mengurangi bias reputasi/institusi karena penulis dan penelaah sama-sama tidak mengetahui identitas satu sama lain", scoreWeight: 5 },
          { label: "C", content: "Memperbolehkan penulis memilih sendiri penelaah dari rekan sekantor", scoreWeight: 0 },
          { label: "D", content: "Menghapus kebutuhan pemeriksaan kemiripan naskah", scoreWeight: 0 },
          { label: "E", content: "Menjamin setiap naskah pasti diterima pada pengajuan pertama", scoreWeight: 0 },
        ],
        explanation:
          "Pada double-blind peer review, anonimitas kedua belah pihak meminimalkan bias subjektif berdasarkan nama besar, asal universitas, atau relasi pribadi.",
        sourceNote: "Etika Publikasi Ilmiah Dikti",
      },
      {
        orderNumber: 9,
        content:
          "Seorang Widyaiswara merancang pelatihan ASN menggunakan model desain instruksional ADDIE. Urutan lima tahapan model ADDIE yang benar adalah...",
        options: [
          { label: "A", content: "Analysis, Design, Development, Implementation, Evaluation", scoreWeight: 5 },
          { label: "B", content: "Assessment, Delivery, Documentation, Integration, Execution", scoreWeight: 0 },
          { label: "C", content: "Analysis, Delivery, Design, Evaluation, Improvement", scoreWeight: 0 },
          { label: "D", content: "Action, Development, Design, Implementation, Evaluation", scoreWeight: 0 },
          { label: "E", content: "Analysis, Documentation, Development, Inspection, Execution", scoreWeight: 0 },
        ],
        explanation:
          "Model ADDIE terdiri dari Analysis (analisis kebutuhan), Design (perancangan), Development (pengembangan bahan ajar), Implementation (pelaksanaan), dan Evaluation (evaluasi).",
        sourceNote: "Kisi-kisi SKB Widyaiswara & PTP",
      },
      {
        orderNumber: 10,
        content:
          "Dalam pelaksanaan Tridharma Perguruan Tinggi, kegiatan dosen melatih UMKM desa mengolah limbah kopi menjadi briket bernilai ekonomi berdasarkan hasil riset laboratorium kampus merupakan wujud integrasi antara...",
        options: [
          { label: "A", content: "Administrasi kepegawaian dan akreditasi sarana", scoreWeight: 0 },
          { label: "B", content: "Penelitian dan Pengabdian kepada Masyarakat (hilirisasi riset)", scoreWeight: 5 },
          { label: "C", content: "Pelayanan keprotokolan dan kehumasan kampus", scoreWeight: 0 },
          { label: "D", content: "Audit keuangan internal dan pengadaan barang", scoreWeight: 0 },
          { label: "E", content: "Seleksi mahasiswa baru dan bursa kerja", scoreWeight: 0 },
        ],
        explanation:
          "Menerapkan hasil riset kampus untuk memecahkan masalah nyata masyarakat desa merupakan sinergi dharma Penelitian dan Pengabdian kepada Masyarakat (PkM).",
        sourceNote: "UU No. 12 Tahun 2012 tentang Pendidikan Tinggi",
      },
    ],
  },
  {
    formasi: {
      name: "Penata Layanan Operasional & Administrasi Perkantoran",
      slug: "penata-layanan-administrasi",
      description:
        "Kompetensi teknis pelayanan publik, tata naskah dinas, pengelolaan data & informasi, pengadaan barang/jasa dasar, pendampingan layanan operasional (Wali Asuh/Asrama), dan SOP perkantoran.",
      iconKey: "briefcase",
    },
    topic: {
      name: "SKB Layanan Operasional & Administrasi",
      slug: "skb-layanan-operasional",
    },
    pkg: {
      title: "Latihan SKB Penata Layanan Operasional, Pengolah Data & Administrasi",
      slug: "skb-penata-layanan-administrasi-paket-1",
      description:
        "10 soal SKB rumpun Layanan Operasional, Pengolah Data & Informasi, Pengadministrasi Perkantoran, Wali Asuh/Asrama, dan Pengelolaan BMN/PBJ dasar.",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Penata Layanan Operasional & Administrasi Perkantoran",
      slug: "skb-penata-layanan-administrasi-kisi-kisi",
      summary:
        "Rangkuman standar pelayanan publik (UU 25/2009), tata naskah dinas & kearsipan dasar, pengelolaan data/SOP operasional, perlindungan anak untuk Wali Asuh/Asrama, serta dasar PBJ & BMN.",
      estimatedReadMin: 6,
      orderNumber: 35,
      contentMarkdown: `Rumpun ini mencakup jabatan dengan kuota sangat besar di API BKN 2026: **Penata Layanan Operasional (termasuk Wali Asuh / Wali Asrama Sekolah Rakyat)**, **Pengolah Data dan Informasi**, **Pengadministrasi Perkantoran**, **Operator Layanan Operasional**, **Penata Keprotokolan**, dan **Penata Laksana Barang**.

## 1. Standar Pelayanan Publik (UU No. 25 Tahun 2009)
Setiap unit penyelenggara layanan wajib menyusun **Standar Pelayanan** yang memuat 14 komponen, dikelompokkan menjadi:
- **Komponen Penyampaian Layanan (*Service Delivery*):** persyaratan, sistem/mekanisme/prosedur, jangka waktu penyelesaian, biaya/tarif, produk pelayanan, dan penanganan pengaduan/saran.
- **Komponen Pengelolaan Internal (*Manufacturing*):** dasar hukum, sarana prasarana, kompetensi pelaksana, pengawasan internal, jumlah pelaksana, jaminan pelayanan, jaminan keamanan, dan evaluasi kinerja pelaksana.

## 2. Tata Naskah Dinas & Administrasi Perkantoran (PermenPANRB / ANRI)
- **Naskah Dinas Arahan:** Peraturan, Pedoman, Petunjuk Pelaksanaan, Instruksi, SOP.
- **Naskah Dinas Korespondensi:** Nota Dinas (internal satuan kerja), Memo, Surat Dinas (keluar instansi), Surat Undangan.
- **Disposisi:** petunjuk tertulis pimpinan mengenai tindak lanjut suatu surat masuk.
- **Asas Pengelolaan Data & Informasi:** akurasi, kelengkapan, mutakhir, keamanan/privasi (UU No. 27 Tahun 2022 tentang PDP), dan mudah ditelusuri.

## 3. Prinsip Layanan Pengasuhan (Wali Asuh & Wali Asrama)
- Mengacu pada prinsip **kepentingan terbaik bagi anak (*best interest of the child*)**, nondiskriminasi, lingkungan aman bebas perundungan (*bullying*), komunikasi empatik, serta koordinasi cepat dengan guru BK/tenaga kesehatan/orang tua saat terjadi kedaruratan.

## 4. Dasar Pengelolaan Barang Milik Negara (BMN) & PBJ
- **Siklus BMN (PP No. 27/2014 jo. PP No. 28/2020):** Perencanaan kebutuhan, Pengadaan, Penggunaan, Pemanfaatan, Pengamanan & Pemeliharaan, Penilaian, Pemindahtanganan, Pemusnahan, Penghapusan, Penatausahaan, serta Pembinaan/Pengawasan.
- **Prinsip PBJ (Perpres No. 16/2018 jo. Perpres No. 12/2021):** Efisien, Efektif, Transparan, Terbuka, Bersaing, Adil, dan Akuntabel.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Menurut UU No. 25 Tahun 2009 tentang Pelayanan Publik, komponen Standar Pelayanan yang berkaitan langsung dengan pengguna layanan (service delivery) meliputi...",
        options: [
          { label: "A", content: "Dasar hukum, pengawasan internal, dan jumlah pelaksana", scoreWeight: 0 },
          { label: "B", content: "Persyaratan, prosedur, jangka waktu, biaya/tarif, produk layanan, dan penanganan pengaduan", scoreWeight: 5 },
          { label: "C", content: "Struktur eselon, tunjangan kinerja, dan sistem mutasi pegawai", scoreWeight: 0 },
          { label: "D", content: "Anggaran pemeliharaan gedung dan pengadaan kendaraan dinas", scoreWeight: 0 },
          { label: "E", content: "Rencana strategis lima tahunan dan daftar inventaris barang", scoreWeight: 0 },
        ],
        explanation:
          "Service delivery adalah 6 komponen Standar Pelayanan yang wajib dipublikasikan dan langsung bersentuhan dengan masyarakat: persyaratan, mekanisme/prosedur, waktu, biaya, produk, dan pengaduan.",
        sourceNote: "UU No. 25 Tahun 2009 & PermenPANRB No. 15 Tahun 2014",
      },
      {
        orderNumber: 2,
        content:
          "Dalam tata naskah dinas perkantoran pemerintah, bentuk komunikasi tertulis resmi antar pejabat di dalam satu lingkungan unit/instansi yang bersifat internal disebut...",
        options: [
          { label: "A", content: "Nota Dinas", scoreWeight: 5 },
          { label: "B", content: "Surat Kuasa Khusus", scoreWeight: 0 },
          { label: "C", content: "Berita Acara Serah Terima Eksternal", scoreWeight: 0 },
          { label: "D", content: "Peraturan Menteri", scoreWeight: 0 },
          { label: "E", content: "Piagam Penghargaan", scoreWeight: 0 },
        ],
        explanation:
          "Nota Dinas adalah naskah dinas korespondensi internal yang dibuat oleh pejabat dalam melaksanakan tugas guna menyampaikan laporan, pemberitahuan, pernyataan, permintaan, atau penyampaian kepada pejabat lain dalam satu instansi.",
        sourceNote: "Peraturan ANRI No. 5 Tahun 2021 tentang Tata Naskah Dinas",
      },
      {
        orderNumber: 3,
        content:
          "Seorang Pengolah Data dan Informasi menemukan adanya 45 baris duplikasi NIK dan kesalahan format tanggal pada rekap penerima bantuan sebelum diserahkan ke pimpinan. Langkah profesional yang harus dilakukan terlebih dahulu adalah...",
        options: [
          { label: "A", content: "Langsung mengirim data mentah tersebut agar target waktu tercapai", scoreWeight: 0 },
          { label: "B", content: "Menghapus acak separuh baris agar jumlahnya tampak ringkas", scoreWeight: 0 },
          { label: "C", content: "Melakukan pembersihan dan validasi data (data cleansing), mendokumentasikan anomali, lalu memverifikasi ulang ke sumber data", scoreWeight: 5 },
          { label: "D", content: "Mengubah angka NIK yang ganda secara manual agar terlihat unik", scoreWeight: 0 },
          { label: "E", content: "Mengunggah berkas mentah ke grup media sosial publik untuk dikoreksi", scoreWeight: 0 },
        ],
        explanation:
          "Pengolah data wajib menjamin kualitas data (valid, akurat, bebas duplikasi) melalui proses data cleansing dan verifikasi ke sumber resmi tanpa memanipulasi data ataupun membocorkan data pribadi (UU PDP).",
        sourceNote: "Kisi-kisi SKB Pengolah Data dan Informasi & UU No. 27/2022 PDP",
      },
      {
        orderNumber: 4,
        content:
          "Sebagai Penata Layanan Operasional (Wali Asuh / Wali Asrama), kamu melihat seorang siswa asrama menyendiri dan memar di lengannya setelah diisukan mengalami perundungan oleh teman sekamar. Langkah penanganan paling tepat sesuai SOP layanan pengasuhan adalah...",
        options: [
          { label: "A", content: "Membiarkan masalah tersebut agar siswa belajar menyelesaikannya sendiri", scoreWeight: 0 },
          { label: "B", content: "Memarahi seluruh penghuni asrama di depan umum tanpa mendengarkan kronologi", scoreWeight: 0 },
          { label: "C", content: "Memastikan keamanan dan pemeriksaan medis siswa, mendengarkan dengan empati secara privat, mencatat fakta, lalu berkoordinasi dengan tim BK dan pimpinan asrama", scoreWeight: 5 },
          { label: "D", content: "Meminta siswa tersebut pindah kamar diam-diam tanpa melapor ke pihak sekolah", scoreWeight: 0 },
          { label: "E", content: "Merekam pengakuan siswa lalu membagikannya ke grup orang tua", scoreWeight: 0 },
        ],
        explanation:
          "Prinsip utama layanan pengasuhan anak adalah keselamatan korban, pemeriksaan kesehatan bila ada luka fisik, pendampingan empatik yang menjaga kerahasiaan anak, dan tindak lanjut terkoordinasi bersama BK/pimpinan.",
        sourceNote: "SOP Layanan Pengasuhan & Perlindungan Anak",
      },
      {
        orderNumber: 5,
        content:
          "Catatan atau petunjuk singkat tertulis dari pimpinan kepada bawahan mengenai tindak lanjut yang harus dilakukan terhadap suatu surat masuk disebut...",
        options: [
          { label: "A", content: "Tembusan", scoreWeight: 0 },
          { label: "B", content: "Disposisi", scoreWeight: 5 },
          { label: "C", content: "Lampiran", scoreWeight: 0 },
          { label: "D", content: "Konsiderans", scoreWeight: 0 },
          { label: "E", content: "Notula", scoreWeight: 0 },
        ],
        explanation:
          "Disposisi adalah arahan/petunjuk tertulis pimpinan pada lembar disposisi (fisik maupun aplikasi SRIKANDI) mengenai siapa yang menindaklanjuti surat masuk dan tindakan apa yang diminta.",
        sourceNote: "Pedoman Tata Naskah Dinas & Administrasi Perkantoran",
      },
      {
        orderNumber: 6,
        content:
          "Dalam pengelolaan Barang Milik Negara (BMN), tindakan membebaskan Pengguna Barang atau Kuasa Pengguna Barang dari tanggung jawab administrasi dan fisik atas barang yang berada dalam penguasaannya (misalnya karena rusak berat dan sudah dimusnahkan/dipindahtangankan) disebut...",
        options: [
          { label: "A", content: "Pemanfaatan BMN", scoreWeight: 0 },
          { label: "B", content: "Penghapusan BMN", scoreWeight: 5 },
          { label: "C", content: "Pengamanan BMN", scoreWeight: 0 },
          { label: "D", content: "Penilaian BMN", scoreWeight: 0 },
          { label: "E", content: "Perencanaan BMN", scoreWeight: 0 },
        ],
        explanation:
          "Penghapusan BMN adalah tindakan menghapus BMN dari daftar barang dengan menerbitkan keputusan dari pejabat berwenang untuk membebaskan pengelola/pengguna dari tanggung jawab administrasi dan fisik.",
        sourceNote: "PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 tentang BMN",
      },
      {
        orderNumber: 7,
        content:
          "Pada tata keprotokolan acara kenegaraan dan acara resmi pemerintah (UU No. 9 Tahun 2010), pengaturan urutan tempat duduk pejabat berdasarkan kedudukan jabatan disebut...",
        options: [
          { label: "A", content: "Tata Tempat (Preseance)", scoreWeight: 5 },
          { label: "B", content: "Tata Busana", scoreWeight: 0 },
          { label: "C", content: "Tata Warkat", scoreWeight: 0 },
          { label: "D", content: "Tata Persuratan", scoreWeight: 0 },
          { label: "E", content: "Tata Laksana Arsip", scoreWeight: 0 },
        ],
        explanation:
          "UU No. 9 Tahun 2010 tentang Keprotokolan mengatur tiga hal pokok: Tata Tempat (urutan kedudukan/duduk), Tata Upacara, dan Tata Penghormatan.",
        sourceNote: "UU No. 9 Tahun 2010 tentang Keprotokolan",
      },
      {
        orderNumber: 8,
        content:
          "Prinsip utama dalam Pengadaan Barang/Jasa Pemerintah menurut Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 yang mengharuskan seluruh informasi persyaratan dan proses pengadaan bersifat jelas dan dapat diketahui masyarakat luas adalah...",
        options: [
          { label: "A", content: "Tertutup", scoreWeight: 0 },
          { label: "B", content: "Transparan", scoreWeight: 5 },
          { label: "C", content: "Monopolistik", scoreWeight: 0 },
          { label: "D", content: "Subjektif", scoreWeight: 0 },
          { label: "E", content: "Rahasia mutlak", scoreWeight: 0 },
        ],
        explanation:
          "Prinsip PBJ meliputi efisien, efektif, transparan, terbuka, bersaing, adil, dan akuntabel. Transparan berarti semua ketentuan, syarat teknis, dan hasil penetapan penyedia jelas serta dapat diketahui secara luas.",
        sourceNote: "Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021",
      },
      {
        orderNumber: 9,
        content:
          "Penggunaan Standar Operasional Prosedur (SOP) Administrasi Pemerintahan yang baku pada suatu unit pelayanan terutama bertujuan untuk...",
        options: [
          { label: "A", content: "Memperpanjang rantai birokrasi agar proses makin sulit", scoreWeight: 0 },
          { label: "B", content: "Menjamin kepastian alur kerja, konsistensi mutu layanan, serta kejelasan tanggung jawab antar pelaksana", scoreWeight: 5 },
          { label: "C", content: "Menggantikan seluruh regulasi undang-undang dengan aturan lisan", scoreWeight: 0 },
          { label: "D", content: "Menghindari evaluasi kinerja berkala dari pengawas internal", scoreWeight: 0 },
          { label: "E", content: "Membatasi akses masyarakat terhadap informasi waktu layanan", scoreWeight: 0 },
        ],
        explanation:
          "SOP Administrasi Pemerintahan (PermenPANRB No. 35 Tahun 2012) menjadi pedoman operasional baku agar layanan berjalan konsisten, efisien, terukur waktunya, dan akuntabel.",
        sourceNote: "PermenPANRB No. 35 Tahun 2012 tentang SOP AP",
      },
      {
        orderNumber: 10,
        content:
          "Aplikasi nasional yang ditetapkan pemerintah sebagai sistem informasi kearsipan dinamis terintegrasi untuk tata naskah dinas elektronik antar instansi pusat dan daerah adalah...",
        options: [
          { label: "A", content: "SRIKANDI", scoreWeight: 5 },
          { label: "B", content: "SAKTI", scoreWeight: 0 },
          { label: "C", content: "SIASN", scoreWeight: 0 },
          { label: "D", content: "SPSE", scoreWeight: 0 },
          { label: "E", content: "OSS-RBA", scoreWeight: 0 },
        ],
        explanation:
          "SRIKANDI (Sistem Informasi Kearsipan Dinamis Terintegrasi) adalah aplikasi umum SPBE untuk pengelolaan naskah dinas dan kearsipan elektronik instansi pemerintah.",
        sourceNote: "Perpres SPBE & Kisi-kisi Administrasi Perkantoran",
      },
    ],
  },
];
