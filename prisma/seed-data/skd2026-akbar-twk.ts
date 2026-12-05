import type { QuestionSeed } from "./skd-questions";

/**
 * 30 Soal TWK Edisi SKD CPNS 2026 (KepmenPANRB 674/2026):
 * - Nasionalisme (6 soal)
 * - Integritas (6 soal)
 * - Bela Negara (6 soal)
 * - Empat Konsensus Negara (6 soal, menggantikan Pilar Negara)
 * - Bahasa Indonesia (6 soal, menggantikan Bahasa Negara)
 * Progresif: Mudah -> Sedang -> Sulit -> HOTS (Sangat Sulit).
 */
export const skd2026AkbarTwkQuestions: QuestionSeed[] = [
  // ================= 1. NASIONALISME (6 SOAL) =================
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: Mudah",
    content:
      "Ikrar Sumpah Pemuda pada 28 Oktober 1928 menjadi tonggak penting kebangkitan nasionalisme Indonesia karena untuk pertama kalinya organisasi kepemudaan lintas daerah menyepakati...",
    explanation:
      "Kongres Pemuda II tahun 1928 melebur sentimen kedaerahan (Jong Java, Jong Sumatranen Bond, Jong Celebes, dll.) menjadi satu identitas kebangsaan: satu tanah air, satu bangsa, dan menjunjung bahasa persatuan Bahasa Indonesia (Opsi B).",
    options: [
      { label: "A", content: "Pembentukan kabinet pemerintahan sementara di Batavia", scoreWeight: 0 },
      { label: "B", content: "Persatuan tanah air, bangsa, dan bahasa Indonesia melampaui batas kedaerahan", scoreWeight: 5 },
      { label: "C", content: "Penggunaan sistem parlementer sebagai bentuk pemerintahan Indonesia", scoreWeight: 0 },
      { label: "D", content: "Pembubaran seluruh organisasi sosial budaya berbasis daerah", scoreWeight: 0 },
      { label: "E", content: "Penolakan kerja sama ekonomi dengan seluruh negara asing", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: Sedang",
    content:
      "Dalam pengadaan seragam dinas dan perangkat kerja kantor, seorang pejabat pembuat komitmen memprioritaskan produk dalam negeri yang memenuhi ketentuan Tingkat Komponen Dalam Negeri (TKDN) dengan mutu setara produk impor. Kebijakan tersebut mencerminkan wujud nasionalisme ekonomi modern karena...",
    explanation:
      "Penggunaan produk dalam negeri berbasis TKDN (sejalan dengan semangat P3DN dan kemandirian bangsa) menjaga mutu layanan sekaligus menggerakkan industri nasional, UMKM, dan penyerapan tenaga kerja domestik (Opsi D).",
    options: [
      { label: "A", content: "Menutup total pasar Indonesia dari seluruh perdagangan internasional", scoreWeight: 0 },
      { label: "B", content: "Mengabaikan kualitas produk selama berasal dari produsen lokal", scoreWeight: 0 },
      { label: "C", content: "Memperkuat sikap chauvinisme dengan merendahkan mutu produk luar negeri", scoreWeight: 0 },
      { label: "D", content: "Mendorong kemandirian industri nasional dan perputaran ekonomi domestik secara akuntabel", scoreWeight: 5 },
      { label: "E", content: "Menghapus mekanisme lelang terbuka dalam pengadaan barang pemerintah", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: Sedang",
    content:
      "Perbedaan mendasar antara nasionalisme yang sehat (patriotisme Pancasila) dan chauvinisme adalah...",
    explanation:
      "Nasionalisme Pancasila mencintai bangsa sendiri sambil tetap menghormati kedaulatan dan martabat bangsa lain (Sila ke-2 dan ke-3), sedangkan chauvinisme mengagungkan bangsa sendiri secara berlebihan hingga merendahkan bangsa lain (Opsi A).",
    options: [
      { label: "A", content: "Nasionalisme menghormati kesetaraan antarbangsa, sedangkan chauvinisme merendahkan bangsa lain", scoreWeight: 5 },
      { label: "B", content: "Nasionalisme hanya berlaku saat perang, sedangkan chauvinisme berlaku saat damai", scoreWeight: 0 },
      { label: "C", content: "Chauvinisme menekankan kerja sama regional, sedangkan nasionalisme menolak diplomasi", scoreWeight: 0 },
      { label: "D", content: "Nasionalisme menuntut keseragaman suku, sedangkan chauvinisme menghargai keberagaman", scoreWeight: 0 },
      { label: "E", content: "Chauvinisme adalah bentuk paling ideal dari semangat bela negara ASN", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: Sulit",
    content:
      "Seorang ASN yang ditugaskan di wilayah perbatasan negara menemukan bahwa masyarakat sekitar lebih sering menggunakan mata uang negara tetangga karena akses layanan perbankan nasional dan distribusi barang pokok masih terbatas. Langkah struktural paling tepat yang mencerminkan semangat nasionalisme konstruktif adalah...",
    explanation:
      "Nasionalisme konstruktif menyelesaikan akar persoalan (akses rupiah & distribusi barang) lewat sinergi lintas lembaga (BI, perbankan nasional, pemerintah daerah), bukan sekadar menghukum warga atau bersikap apatis (Opsi C).",
    options: [
      { label: "A", content: "Menjatuhkan sanksi denda berat kepada warga setempat tanpa memperbaiki distribusi barang", scoreWeight: 0 },
      { label: "B", content: "Membiarkan transaksi mata uang asing karena dianggap lumrah di perbatasan", scoreWeight: 0 },
      { label: "C", content: "Berkoordinasi dengan pemerintah daerah, Bank Indonesia, dan BUMN untuk memperluas layanan kas rupiah serta rantai pasok barang pokok terjangkau", scoreWeight: 5 },
      { label: "D", content: "Menutup seluruh pos lintas batas negara secara permanen agar warga tidak bertransaksi", scoreWeight: 0 },
      { label: "E", content: "Mengimbau warga lewat media sosial tanpa menindaklanjuti kendala logistik di lapangan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: Sulit",
    content:
      "Dalam sejarah pergerakan nasional, Indische Partij yang didirikan Tiga Serangkai (Douwes Dekker, Tjipto Mangoenkoesoemo, dan Suwardi Suryaningrat) pada 1912 memiliki keistimewaan penting terhadap konsepsi nasionalisme Indonesia, yaitu...",
    explanation:
      "Indische Partij adalah organisasi politik pertama yang secara tegas memperjuangkan kemerdekaan Hindia (Indonesia) berbasis nasionalisme inklusif lintas ras/golongan (semua yang menjadikan Hindia sebagai tanah airnya), bukan eksklusif satu suku (Opsi E).",
    options: [
      { label: "A", content: "Organisasi dagang pertama yang khusus menghimpun pedagang batik pribumi di Surakarta", scoreWeight: 0 },
      { label: "B", content: "Organisasi kebudayaan pertama yang membatasi keanggotaan hanya bagi priyayi Jawa", scoreWeight: 0 },
      { label: "C", content: "Organisasi yang mempelopori kerja sama kooperatif melalui Volksraad bentukan Belanda", scoreWeight: 0 },
      { label: "D", content: "Organisasi militer pertama yang membentuk laskar bersenjata bawah tanah", scoreWeight: 0 },
      { label: "E", content: "Organisasi politik pertama yang secara terbuka menuntut kemerdekaan dengan gagasan nasionalisme inklusif lintas golongan", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: HOTS (Sangat Sulit)",
    content:
      "Di era algoritma media sosial, konten provokatif yang mengadu domba warga antarprovinsi atas nama pembelaan daerah asal viral menjelang pemilihan kepala daerah. Sebagai ASN yang memegang fungsi perekat dan pemersatu bangsa, bentuk intervensi profesional yang paling tepat secara konstitusional dan etis adalah...",
    explanation:
      "ASN wajib menjaga netralitas politik praktis sekaligus aktif sebagai perekat bangsa (UU 20/2023): tidak memihak paslon, menangkal disinformasi berbasis fakta resmi, dan merangkul tokoh lintas kelompok untuk merawat harmoni nasional (Opsi B).",
    options: [
      { label: "A", content: "Ikut membela daerah asal di kolom komentar agar harga diri budaya lokal terjaga", scoreWeight: 0 },
      { label: "B", content: "Menjaga netralitas penuh dari politik praktis, melaporkan konten hasutan SARA lewat kanal resmi, dan mendorong literasi publik yang merawat persatuan lintas daerah", scoreWeight: 5 },
      { label: "C", content: "Menonaktifkan seluruh akun media sosial instansi sampai pemilu selesai agar terhindar dari risiko", scoreWeight: 0 },
      { label: "D", content: "Mendukung salah satu calon yang memiliki visi persatuan paling kuat melalui unggahan pribadi", scoreWeight: 0 },
      { label: "E", content: "Menyebarkan ulang tangkapan layar ujaran kebencian tersebut agar masyarakat mengetahui pelakunya", scoreWeight: 0 },
    ],
  },

  // ================= 2. INTEGRITAS (6 SOAL) =================
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: Mudah",
    content:
      "Menurut sembilan nilai antikorupsi KPK (Ju-Pe-Man-Di-Tang-Ke-Se-Be-Ad), sikap seorang bendahara yang menyusun laporan pertanggungjawaban perjalanan dinas sesuai bukti pengeluaran riil tanpa melebih-lebihkan nominal kwitansi mencerminkan nilai utama...",
    explanation:
      "Melaporkan pengeluaran persis sesuai kenyataan tanpa mark-up adalah wujud nyata nilai Kejujuran (Jujur) dan akuntabilitas dalam pengelolaan keuangan negara (Opsi A).",
    options: [
      { label: "A", content: "Jujur", scoreWeight: 5 },
      { label: "B", content: "Sederhana", scoreWeight: 0 },
      { label: "C", content: "Mandiri", scoreWeight: 0 },
      { label: "D", content: "Peduli", scoreWeight: 0 },
      { label: "E", content: "Berani", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: Sedang",
    content:
      "Seorang pejabat pengadaan menerima bingkisan parsel bernilai Rp12.000.000 yang dikirim ke rumahnya oleh peserta tender saat ia sedang dinas luar kota. Berdasarkan UU Pemberantasan Tindak Pidana Korupsi (Pasal 12B dan 12C), tindakan yang tepat agar ia terbebas dari ancaman pidana gratifikasi adalah...",
    explanation:
      "Gratifikasi yang berhubungan dengan jabatan wajib dilaporkan kepada KPK paling lambat 30 hari kerja sejak diterima (atau ke UPG instansi <= 10 hari kerja). Karena nilainya >= Rp10 juta, beban pembuktian terbalik ada pada penerima apabila tidak dilaporkan (Opsi C).",
    options: [
      { label: "A", content: "Membagikan seluruh isi parsel kepada tetangga agar tidak dinikmati sendiri", scoreWeight: 0 },
      { label: "B", content: "Menyimpannya di kantor sebagai inventaris ruangan tanpa perlu melapor", scoreWeight: 0 },
      { label: "C", content: "Melaporkan penerimaan gratifikasi tersebut kepada KPK paling lambat 30 hari kerja sejak diterima atau melalui UPG instansi", scoreWeight: 5 },
      { label: "D", content: "Mengembalikannya setelah pengumuman pemenang tender agar tidak menyinggung rekanan", scoreWeight: 0 },
      { label: "E", content: "Mencatatnya di buku harian pribadi sebagai bukti bahwa ia tidak memintanya", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: Sedang",
    content:
      "Sebelum dilantik menjadi Kapolri, Jenderal Hoegeng Iman Santoso meminta istrinya menutup toko bunga milik keluarga mereka. Teladan integritas spesifik yang dicontohkan dari tindakan tersebut adalah...",
    explanation:
      "Hoegeng menutup toko bunga istrinya untuk mencegah potensi konflik kepentingan (conflict of interest) agar pengusaha atau pihak berperkara tidak membeli bunga secara terselubung sebagai bentuk suap/gratifikasi (Opsi D).",
    options: [
      { label: "A", content: "Larangan bagi keluarga pejabat negara untuk memiliki pekerjaan mandiri", scoreWeight: 0 },
      { label: "B", content: "Kepatuhan terhadap aturan jam kerja di lingkungan kepolisian", scoreWeight: 0 },
      { label: "C", content: "Kesediaan mengundurkan diri dari jabatan publik sebelum masa tugas berakhir", scoreWeight: 0 },
      { label: "D", content: "Pencegahan dini konflik kepentingan dan celah gratifikasi terselubung melalui usaha keluarga", scoreWeight: 5 },
      { label: "E", content: "Efisiensi anggaran operasional rumah dinas pejabat negara", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: Sulit",
    content:
      "Dalam proses seleksi penerima bantuan sosial, Anda mengetahui bahwa saudara kandung Anda yang sebenarnya sudah mampu secara ekonomi masuk dalam daftar usulan penerima dari tingkat RT. Sikap integritas yang paling tepat sesuai kode etik ASN adalah...",
    explanation:
      "Integritas menuntut objektivitas dan keberanian menegakkan kriteria kebenaran meski menyangkut keluarga sendiri: menyatakan potensi konflik kepentingan dan melakukan verifikasi faktual sesuai kriteria resmi sehingga bantuan tepat sasaran (Opsi E).",
    options: [
      { label: "A", content: "Meloloskannya karena pengusulan berasal dari RT bukan dari Anda sendiri", scoreWeight: 0 },
      { label: "B", content: "Diam saja dan menyerahkan keputusannya kepada rekan tim lain tanpa memberi tahu hubungan keluarga", scoreWeight: 0 },
      { label: "C", content: "Menerima dana bantuannya lalu menyumbangkannya diam-diam ke warga miskin lain", scoreWeight: 0 },
      { label: "D", content: "Meminta saudara tersebut mengundurkan diri namun tetap meloloskan warga mampu lain agar tidak dicurigai", scoreWeight: 0 },
      { label: "E", content: "Mengungkapkan potensi konflik kepentingan kepada tim verifikasi dan memastikan seleksi dijalankan ketat berdasarkan data kelayakan objektif", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: Sulit",
    content:
      "Seorang petugas pelayanan perizinan memperlambat penerbitan izin usaha seorang pemohon yang seluruh dokumennya sudah lengkap, lalu menyiratkan bahwa proses dapat dipercepat dalam satu hari apabila pemohon memberikan 'uang operasional tambahan'. Dalam klasifikasi delik tindak pidana korupsi, perbuatan tersebut paling tepat dikategorikan sebagai...",
    explanation:
      "Adanya penyalahgunaan kewenangan jabatan dengan memaksa atau mempersulit pemohon agar menyerahkan sejumlah uang guna mendapatkan hak layanannya merupakan unsur khas Pemerasan dalam Jabatan (Pasal 12 huruf e UU Tipikor), berbeda dengan suap yang lahir dari kesepakatan aktif kedua pihak (Opsi B).",
    options: [
      { label: "A", content: "Gratifikasi pasif", scoreWeight: 0 },
      { label: "B", content: "Pemerasan dalam jabatan", scoreWeight: 5 },
      { label: "C", content: "Benturan kepentingan dalam pengadaan", scoreWeight: 0 },
      { label: "D", content: "Perbuatan curang pemborong", scoreWeight: 0 },
      { label: "E", content: "Penggelapan aset inventaris negara", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: HOTS (Sangat Sulit)",
    content:
      "Atasan langsung Anda memerintahkan secara lisan untuk menaikkan angka capaian realisasi program pada laporan tahunan sebesar 12% agar unit kerja memperoleh predikat kinerja 'Sangat Baik' dan seluruh pegawai mendapat tambahan insentif akhir tahun. Sikap berintegritas paling strategis dan terukur yang wajib Anda ambil adalah...",
    explanation:
      "Kepatuhan ASN kepada atasan hanya berlaku untuk perintah yang sah menurut hukum. Memanipulasi data kinerja melanggar nilai Akuntabel dan integritas. Solusi HOTS paling tepat: menolak manipulasi secara santun dengan data riil, menawarkan perbaikan rencana aksi untuk periode berikutnya, serta menggunakan mekanisme pelaporan internal (whistleblowing/inspektorat) bila paksaan tetap dilakukan (Opsi C).",
    options: [
      { label: "A", content: "Mengikuti perintah atasan demi kekompakan tim dan kesejahteraan bersama seluruh pegawai", scoreWeight: 0 },
      { label: "B", content: "Langsung mengunggah rekaman percakapan atasan ke media sosial agar mendapat dukungan publik", scoreWeight: 0 },
      { label: "C", content: "Menolak secara santun dan tegas untuk memanipulasi angka, menyajikan laporan akurat beserta rencana perbaikan kinerja nyata, serta melapor melalui saluran pengawasan internal jika tetap dipaksa", scoreWeight: 5 },
      { label: "D", content: "Menyetujui kenaikan 5% saja sebagai jalan tengah agar atasan tidak marah dan selisihnya tidak mencolok", scoreWeight: 0 },
      { label: "E", content: "Meminta dipindahkan ke unit lain tanpa menyampaikan keberatan maupun memperbaiki laporan", scoreWeight: 0 },
    ],
  },

  // ================= 3. BELA NEGARA (6 SOAL) =================
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: Mudah",
    content:
      "Dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) yang diatur Pasal 30 ayat (2) UUD NRI Tahun 1945, kedudukan Tentara Nasional Indonesia dan Kepolisian Negara Republik Indonesia adalah sebagai...",
    explanation:
      "Pasal 30 ayat (2) UUD 1945 menegaskan bahwa usaha pertahanan dan keamanan negara dilaksanakan melalui Sishankamrata oleh TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung (Opsi A).",
    options: [
      { label: "A", content: "Kekuatan utama, sedangkan rakyat sebagai kekuatan pendukung", scoreWeight: 5 },
      { label: "B", content: "Komponen cadangan, sedangkan rakyat sebagai komponen utama", scoreWeight: 0 },
      { label: "C", content: "Satu-satunya pihak yang bertanggung jawab atas pertahanan negara", scoreWeight: 0 },
      { label: "D", content: "Kekuatan pendukung bagi pemerintah daerah dalam keamanan sipil", scoreWeight: 0 },
      { label: "E", content: "Lembaga eksekutif yang mengelola anggaran pertahanan nasional", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: Sedang",
    content:
      "Menurut UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, salah satu nilai dasar Bela Negara adalah 'Kemampuan Awal Bela Negara'. Penerapan nyata nilai tersebut bagi ASN sipil dalam kehidupan sehari-hari adalah...",
    explanation:
      "Kemampuan awal bela negara mencakup kesiapan jasmani dan rohani, menjaga kesehatan fisik/mental, memiliki kecerdasan emosional/intelektual, serta menguasai keahlian profesi (termasuk literasi siber) untuk mengabdi kepada negara (Opsi D).",
    options: [
      { label: "A", content: "Memiliki senjata api pribadi untuk berjaga-jaga di rumah", scoreWeight: 0 },
      { label: "B", content: "Wajib mengikuti pendidikan militer penuh selama dua tahun sebelum diangkat", scoreWeight: 0 },
      { label: "C", content: "Menghafal seluruh nama pahlawan tanpa perlu meningkatkan kompetensi kerja", scoreWeight: 0 },
      { label: "D", content: "Menjaga kebugaran jasmani-rohani, mengasah kompetensi profesional, dan disiplin dalam etika kerja serta keamanan informasi", scoreWeight: 5 },
      { label: "E", content: "Menolak seluruh penugasan di luar wilayah tempat tinggal asal", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: Sedang",
    content:
      "Serangan ransomware yang melumpuhkan pusat data layanan publik nasional serta pencurian data kependudukan warga termasuk bentuk ancaman terhadap kedaulatan negara pada kategori...",
    explanation:
      "Ancaman siber terhadap infrastruktur informasi vital pemerintahan merupakan ancaman nonmiliter berdimensi teknologi/informasi yang dapat mengganggu stabilitas layanan publik dan keamanan nasional (Opsi B).",
    options: [
      { label: "A", content: "Ancaman militer konvensional berupa agresi bersenjata", scoreWeight: 0 },
      { label: "B", content: "Ancaman nonmiliter berdimensi teknologi dan keamanan informasi", scoreWeight: 5 },
      { label: "C", content: "Gangguan teknis biasa yang tidak berkaitan dengan ketahanan nasional", scoreWeight: 0 },
      { label: "D", content: "Konflik sosial budaya antarwilayah administratif", scoreWeight: 0 },
      { label: "E", content: "Pelanggaran perbatasan wilayah udara negara", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: Sulit",
    content:
      "Deklarasi Djuanda tanggal 13 Desember 1957 merupakan tonggak fundamental Wawasan Nusantara yang memperkukuh kedaulatan wilayah NKRI karena menyatakan bahwa...",
    explanation:
      "Deklarasi Djuanda menolak batas laut 3 mil peninggalan kolonial (TZMKO 1939) dan menegaskan prinsip Negara Kepulauan: laut di antara pulau-pulau Indonesia bukan pemisah, melainkan penghubung yang merupakan bagian utuh wilayah kedaulatan NKRI (diakui secara internasional dalam UNCLOS 1982) (Opsi C).",
    options: [
      { label: "A", content: "Batas laut teritorial Indonesia ditetapkan tetap 3 mil dari garis pantai tiap pulau", scoreWeight: 0 },
      { label: "B", content: "Seluruh kapal dagang asing dilarang melintasi perairan Nusantara dalam kondisi apa pun", scoreWeight: 0 },
      { label: "C", content: "Segala perairan di sekitar, di antara, dan yang menghubungkan pulau-pulau Indonesia merupakan bagian wajar dari wilayah daratan NKRI", scoreWeight: 5 },
      { label: "D", content: "Wilayah Indonesia dibagi menjadi tiga zona waktu administratif berdasarkan garis bujur", scoreWeight: 0 },
      { label: "E", content: "Pengelolaan sumber daya kelautan diserahkan sepenuhnya kepada pemerintah kabupaten pesisir", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: Sulit",
    content:
      "Perbedaan prinsip antara keikutsertaan warga negara dalam Komponen Cadangan (Komcad) menurut UU No. 23 Tahun 2019 dengan sistem wajib militer di beberapa negara lain adalah...",
    explanation:
      "Komcad di Indonesia bersifat SUKARELA bagi warga negara yang memenuhi syarat dan lolos seleksi, berstatus sipil dalam keadaan normal, serta hanya dimobilisasi oleh Presiden dengan persetujuan DPR saat keadaan darurat/perang (Opsi E).",
    options: [
      { label: "A", content: "Komcad bersifat wajib bagi seluruh warga berusia 18 hingga 35 tahun tanpa pengecualian", scoreWeight: 0 },
      { label: "B", content: "Anggota Komcad langsung beralih status permanen menjadi prajurit TNI aktif seumur hidup", scoreWeight: 0 },
      { label: "C", content: "Komcad hanya dapat dibentuk oleh pemerintah provinsi di wilayah perbatasan", scoreWeight: 0 },
      { label: "D", content: "Anggota Komcad dapat dimobilisasi kapan saja oleh kepala daerah tanpa persetujuan pusat", scoreWeight: 0 },
      { label: "E", content: "Komcad bersifat sukarela, tetap berstatus warga sipil saat tidak dimobilisasi, dan hanya diaktifkan oleh Presiden dengan persetujuan DPR saat darurat", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: HOTS (Sangat Sulit)",
    content:
      "Seorang Pranata Komputer ASN di kementerian menerima surel berlogo instansi mitra yang meminta salinan basis data NIK penerima subsidi pangan melalui tautan eksternal untuk 'sinkronisasi mendesak sebelum pukul 17.00'. Ia menyadari domain pengirim sedikit berbeda satu huruf dari domain resmi pemerintah. Tindakan bela negara berbasis profesi paling tepat adalah...",
    explanation:
      "Ini adalah skenario spear-phishing yang mengancam kedaulatan data warga negara (UU PDP & keamanan nasional). Wujud bela negara sesuai profesi ASN IT: menolak mengirim data, tidak mengklik tautan, memverifikasi lewat saluran resmi mitra, dan segera melaporkan insiden phishing ke tim CSIRT/keamanan informasi instansi agar rekan lain terlindungi (Opsi A).",
    options: [
      { label: "A", content: "Tidak mengklik tautan dan tidak mengirim data, memverifikasi keabsahan ke kontak resmi instansi mitra, serta segera melapor ke tim keamanan siber/CSIRT instansi", scoreWeight: 5 },
      { label: "B", content: "Mengirimkan sebagian kecil data terlebih dahulu agar tidak menghambat koordinasi lintas instansi", scoreWeight: 0 },
      { label: "C", content: "Menghapus surel diam-diam tanpa melapor ke tim IT agar tidak menimbulkan kepanikan", scoreWeight: 0 },
      { label: "D", content: "Membalas surel tersebut untuk menanyakan identitas asli pengirim sambil melampirkan contoh struktur tabel", scoreWeight: 0 },
      { label: "E", content: "Mengklik tautan memakai ponsel pribadi agar laptop dinas tetap aman", scoreWeight: 0 },
    ],
  },

  // ================= 4. EMPAT KONSENSUS NEGARA (6 SOAL - BARU 2026) =================
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: Mudah",
    content:
      "Empat Konsensus Negara (Pancasila, UUD NRI Tahun 1945, NKRI, dan Bhinneka Tunggal Ika) memiliki fungsi masing-masing dalam ketatanegaraan Indonesia. Kedudukan Pancasila sebagai 'sumber dari segala sumber hukum negara' ditegaskan secara eksplisit dalam...",
    explanation:
      "Pasal 2 UU Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan menegaskan bahwa Pancasila merupakan sumber segala sumber hukum negara, sehingga tidak boleh ada regulasi di bawahnya yang bertentangan dengan nilai Pancasila (Opsi C).",
    options: [
      { label: "A", content: "Pasal 1 ayat (1) UUD NRI Tahun 1945", scoreWeight: 0 },
      { label: "B", content: "Pasal 37 ayat (5) UUD NRI Tahun 1945", scoreWeight: 0 },
      { label: "C", content: "Pasal 2 UU Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan", scoreWeight: 5 },
      { label: "D", content: "Pasal 20A UUD NRI Tahun 1945", scoreWeight: 0 },
      { label: "E", content: "Pasal 36A UUD NRI Tahun 1945", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: Sedang",
    content:
      "Sebuah Peraturan Daerah (Perda) di Kabupaten X dinilai bertentangan dengan Undang-Undang tentang Penyelenggaraan Pelayanan Publik. Berdasarkan sistem ketatanegaraan UUD NRI Tahun 1945 pasca amandemen, lembaga yudikatif yang berwenang melakukan uji materiil (judicial review) terhadap Perda tersebut terhadap Undang-Undang adalah...",
    explanation:
      "Bedakan tegas kewenangan yudikatif: Mahkamah Agung (Pasal 24A ayat 1 UUD 1945) berwenang menguji peraturan perundang-undangan DI BAWAH undang-undang (PP, Perpres, Perda) terhadap undang-undang; sedangkan Mahkamah Konstitusi (Pasal 24C) menguji undang-undang terhadap UUD 1945 (Opsi B).",
    options: [
      { label: "A", content: "Mahkamah Konstitusi (MK)", scoreWeight: 0 },
      { label: "B", content: "Mahkamah Agung (MA)", scoreWeight: 5 },
      { label: "C", content: "Komisi Yudisial (KY)", scoreWeight: 0 },
      { label: "D", content: "Dewan Perwakilan Daerah (DPD)", scoreWeight: 0 },
      { label: "E", content: "Majelis Permusyawaratan Rakyat (MPR)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: Sedang",
    content:
      "Seorang petugas loket rumah sakit daerah tetap mendahulukan antrean pasien lanjut usia dan ibu hamil di jalur prioritas sesuai ketentuan layanan, serta menolak permintaan kerabat pejabat yang datang belakangan untuk menyerobot antrean biasa. Tindakan petugas tersebut merupakan implementasi nyata Pancasila khususnya...",
    explanation:
      "Memberikan perlakuan adil sesuai hak proporsional (termasuk hak kelompok rentan berdasarkan aturan) dan menolak perlakuan istimewa/nepotisme demi keseimbangan hak publik mencerminkan Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) (Opsi E).",
    options: [
      { label: "A", content: "Sila ke-1 karena dilandasi ketakwaan pribadi", scoreWeight: 0 },
      { label: "B", content: "Sila ke-3 karena menumbuhkan cinta tanah air di rumah sakit", scoreWeight: 0 },
      { label: "C", content: "Sila ke-4 karena diputuskan melalui musyawarah seluruh pasien", scoreWeight: 0 },
      { label: "D", content: "Sila ke-1 dan ke-4 secara eksklusif", scoreWeight: 0 },
      { label: "E", content: "Sila ke-5 karena menegakkan keadilan hak layanan publik tanpa nepotisme", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: Sulit",
    content:
      "Dalam konsensus Negara Kesatuan Republik Indonesia (NKRI) berdasarkan UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, pemerintah daerah memiliki otonomi luas untuk mengatur urusan konkuren. Namun, terdapat enam urusan pemerintahan absolut yang mutlak tetap menjadi kewenangan Pemerintah Pusat, yaitu...",
    explanation:
      "Hafalkan jembatan keledai 6 urusan absolut Pemerintah Pusat (Pasal 10 UU 23/2014): Pol-Han-Kam-Yus-Mon-Ag (Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter dan fiskal nasional, serta Agama). Pendidikan dan kesehatan adalah urusan konkuren wajib pelayanan dasar (Opsi D).",
    options: [
      { label: "A", content: "Pertahanan, keamanan, pendidikan dasar, kesehatan, agama, dan moneter", scoreWeight: 0 },
      { label: "B", content: "Politik luar negeri, pertahanan, tata ruang daerah, yustisi, agama, dan fiskal", scoreWeight: 0 },
      { label: "C", content: "Keamanan, yustisi, pekerjaan umum, perhubungan, moneter, dan agama", scoreWeight: 0 },
      { label: "D", content: "Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama", scoreWeight: 5 },
      { label: "E", content: "Pertahanan, keamanan, kependudukan, pariwisata, agama, dan moneter", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: Sulit",
    content:
      "Dalam implementasi konsensus Bhinneka Tunggal Ika di ruang kerja birokrasi, dikenal prinsip 'konvergen, bukan divergen' serta 'tidak sektarian'. Makna operasional kedua prinsip tersebut dalam pengambilan keputusan kebijakan publik adalah...",
    explanation:
      "Bhinneka Tunggal Ika bersifat konvergen (mengarahkan keberagaman menuju titik temu persatuan & kemaslahatan bersama) dan non-sektarian (tidak merasa kelompoknya paling berhak atas kebijakan negara) (Opsi A).",
    options: [
      { label: "A", content: "Perbedaan latar belakang masyarakat diarahkan pada titik temu kepentingan bersama tanpa mengistimewakan satu kelompok tertentu secara eksklusif", scoreWeight: 5 },
      { label: "B", content: "Seluruh tradisi lokal diseragamkan menjadi satu budaya tunggal agar tidak muncul perbedaan pandangan", scoreWeight: 0 },
      { label: "C", content: "Setiap kelompok suku dan agama diberi peraturan daerah yang terpisah agar tidak saling bersinggungan", scoreWeight: 0 },
      { label: "D", content: "Kebijakan publik cukup mengakomodasi aspirasi kelompok mayoritas terbesar di suatu wilayah", scoreWeight: 0 },
      { label: "E", content: "Perbedaan pendapat dalam rapat dinas harus ditiadakan demi menjaga kesatuan komando", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: HOTS (Sangat Sulit)",
    content:
      "Sebuah kelompok mengusulkan amandemen kelima UUD NRI Tahun 1945 untuk mengubah Indonesia dari negara kesatuan menjadi negara serikat (federal) dengan alasan pemerataan fiskal daerah, serta mengusulkan penambahan klausul yang membolehkan Presiden membubarkan DPR bila terjadi kebuntuan anggaran. Berdasarkan konstruksi konstitusional UUD NRI Tahun 1945, penilaian yang paling tepat atas kedua usulan tersebut adalah...",
    explanation:
      "Cek dua pasal pengunci UUD 1945: (1) Pasal 37 ayat (5) secara eksplisit mengunci bahwa 'Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan' (usul federal inkonstitusional!). (2) Pasal 7C menegaskan 'Presiden tidak dapat membekukan dan/atau membubarkan DPR' sebagai pilar checks and balances sistem presidensial (Opsi C).",
    options: [
      { label: "A", content: "Kedua usulan sah diajukan sepanjang didukung minimal 1/3 anggota MPR", scoreWeight: 0 },
      { label: "B", content: "Usulan negara federal sah karena menyangkut otonomi, sedangkan pembubaran DPR bertentangan dengan Pasal 7C", scoreWeight: 0 },
      { label: "C", content: "Usulan perubahan bentuk NKRI dilarang mutlak oleh Pasal 37 ayat (5), sedangkan pembubaran DPR bertentangan dengan prinsip checks and balances sistem presidensial pada Pasal 7C", scoreWeight: 5 },
      { label: "D", content: "Usulan pembubaran DPR diperbolehkan bila mendapat persetujuan Mahkamah Konstitusi", scoreWeight: 0 },
      { label: "E", content: "Kedua usulan dapat disahkan langsung melalui Peraturan Pemerintah Pengganti Undang-Undang (Perppu)", scoreWeight: 0 },
    ],
  },

  // ================= 5. BAHASA INDONESIA (6 SOAL - BARU 2026) =================
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: Mudah",
    content:
      "Manakah kelompok kata berikut yang SELURUHNYA merupakan bentuk baku sesuai KBBI dan EYD Edisi V?",
    explanation:
      "Cek kata baku KBBI: 'apotek' (bukan apotik), 'diagnosis' (bukan diagnosa), 'risiko' (bukan resiko), 'hierarki' (bukan hirarki), 'praktik' (bukan praktek). Hanya Opsi B yang 100% baku seluruhnya!",
    options: [
      { label: "A", content: "apotik, diagnosis, risiko, hierarki, praktik", scoreWeight: 0 },
      { label: "B", content: "apotek, diagnosis, risiko, hierarki, praktik", scoreWeight: 5 },
      { label: "C", content: "apotek, diagnosa, resiko, hirarki, praktek", scoreWeight: 0 },
      { label: "D", content: "apotek, diagnosis, resiko, hierarki, praktik", scoreWeight: 0 },
      { label: "E", content: "apotek, diagnosis, risiko, hirarki, praktik", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: Sedang",
    content:
      "Perhatikan kalimat tidak efektif dalam draf surat edaran berikut:\n'Bagi seluruh peserta seleksi CPNS yang telah lulus administrasi diharapkan agar supaya segera mencetak kartu ujian.'\n\nPerbaikan kalimat agar menjadi kalimat efektif yang tepat adalah...",
    explanation:
      "Dua kesalahan pada kalimat soal: (1) pemakaian preposisi 'Bagi' di awal menghilangkan Subjek kalimat; (2) pleonasme/mubazir pada 'agar supaya'. Perbaikan paling efektif dan baku adalah Opsi D.",
    options: [
      { label: "A", content: "Bagi seluruh peserta seleksi CPNS yang lulus administrasi segera mencetak kartu ujian.", scoreWeight: 0 },
      { label: "B", content: "Seluruh peserta seleksi CPNS yang telah lulus administrasi diharapkan agar supaya mencetak kartu ujian.", scoreWeight: 0 },
      { label: "C", content: "Kepada seluruh peserta seleksi CPNS yang telah lulus administrasi diharapkan segera mencetak kartu ujian.", scoreWeight: 0 },
      { label: "D", content: "Seluruh peserta seleksi CPNS yang telah lulus administrasi diharapkan segera mencetak kartu ujian.", scoreWeight: 5 },
      { label: "E", content: "Untuk semua para peserta seleksi CPNS yang lulus administrasi diharap mencetak kartu ujian.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: Sedang",
    content:
      "Berdasarkan kaidah penulisan huruf kapital dalam EYD Edisi V, manakah kalimat berikut yang penulisannya PALING TEPAT?",
    explanation:
      "Aturan EYD V: (1) Nama geografi sebagai nama jenis makanan/produk TIDAK kapital ('jeruk bali', 'gula jawa'); (2) Jabatan diikuti nama orang/instansi KAPITAL ('Gubernur Jawa Barat'), tetapi berdiri sendiri TIDAK kapital ('seorang gubernur'); (3) Nama sungai diikuti nama diri KAPITAL ('Sungai Musi'). Opsi A tepat 100% (B salah 'Jeruk Bali', C salah 'Gubernur' tanpa nama, D salah 'sungai Musi', E salah 'Gula Jawa').",
    options: [
      { label: "A", content: "Dalam kunjungan kerja di Palembang, Gubernur Sumatera Selatan meninjau jembatan di atas Sungai Musi sambil membeli pempek dan gula jawa.", scoreWeight: 5 },
      { label: "B", content: "Dalam kunjungan kerja di Palembang, Gubernur Sumatera Selatan membeli Jeruk Bali di dekat Sungai Musi.", scoreWeight: 0 },
      { label: "C", content: "Ia bercita-cita menjadi seorang Gubernur yang amanah dan peduli pada kelestarian sungai.", scoreWeight: 0 },
      { label: "D", content: "Festival perahu hias tahun ini diselenggarakan di sepanjang sungai Musi.", scoreWeight: 0 },
      { label: "E", content: "Koperasi desa memasarkan Gula Jawa organik ke berbagai provinsi di Indonesia.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: Sulit",
    content:
      "Manakah kalimat berikut yang menerapkan kesejajaran bentuk (paralelisme) dan ketepatan konjungsi antarkalimat/intrakalimat secara benar?",
    explanation:
      "Cek paralelisme & konjungsi: Opsi C konsisten menggunakan verba aktif 'me-' (merencanakan, melaksanakan, dan mengevaluasi) serta menggunakan konjungsi intrakalimat 'sedangkan' di tengah kalimat (didahului koma). Opsi A salah karena 'evaluasi' (nomina) tidak sejajar dengan 'merencanakan/melaksanakan'; B salah menaruh 'Sedangkan' di awal kalimat; D salah memakai 'Namun' tanpa koma; E salah memakai 'demi untuk' (pleonasme).",
    options: [
      { label: "A", content: "Tim proyek bertugas merencanakan anggaran, melaksanakan pengadaan, dan evaluasi hasil kerja.", scoreWeight: 0 },
      { label: "B", content: "Tim A menangani audit keuangan. Sedangkan tim B menangani verifikasi aset.", scoreWeight: 0 },
      { label: "C", content: "Tim proyek bertugas merencanakan anggaran, melaksanakan kegiatan, dan mengevaluasi capaian, sedangkan tim inspektorat melakukan pengawasan.", scoreWeight: 5 },
      { label: "D", content: "Laporan telah selesai disusun. Namun kepala bidang belum menandatanganinya.", scoreWeight: 0 },
      { label: "E", content: "Pelatihan ini diselenggarakan demi untuk meningkatkan kompetensi serta kemandirian pegawai.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: Sulit",
    content:
      "Perhatikan penulisan partikel 'pun' dan kata depan/imbuhan 'di' pada kalimat-kalimat berikut. Manakah kalimat yang 100% sesuai kaidah EYD Edisi V?",
    explanation:
      "Aturan EYD V: (1) 'pun' serangkai pada 12 kata penghubung padu (walaupun, meskipun, adapun, bagaimanapun, dll.), tetapi DIPISAH bila bermakna 'juga/meskipun' (apa pun, siapa pun, sekali pun); (2) 'di' dipisah untuk tempat ('di atas', 'di kantor'), digabung untuk verba pasif ('diubah', 'dikerjakan'). Hanya Opsi E yang tepat semua ('Meskipun', 'apa pun', 'di kantor', 'diubah').",
    options: [
      { label: "A", content: "Walaupun sibuk, apapun tugas yang diberikan dikantor harus di kerjakan tuntas.", scoreWeight: 0 },
      { label: "B", content: "Meski pun hujan deras, siapa pun tidak boleh memindahkan arsip diatas meja.", scoreWeight: 0 },
      { label: "C", content: "Ada pun jadwal rapat telah di ubah sesuai arahan pimpinan di pusat.", scoreWeight: 0 },
      { label: "D", content: "Siapapun yang bertugas di lapangan wajib menjaga perangkat agar tidak di salahgunakan.", scoreWeight: 0 },
      { label: "E", content: "Meskipun jadwalnya padat, apa pun perubahan prosedur di kantor harus segera diubah pada buku pedoman.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: HOTS (Sangat Sulit)",
    content:
      "Bacalah paragraf berikut dengan saksama:\n'Digitalisasi layanan publik di Indonesia sering kali dipersepsikan sebatas pembuatan aplikasi baru di setiap kementerian dan pemerintah daerah. Akibatnya, masyarakat justru terbebani karena harus mengunduh puluhan aplikasi terpisah dengan akun yang berbeda-beda untuk mengurus layanan dasar. Padahal, inti arsitektur Sistem Pemerintahan Berbasis Elektronik (SPBE) yang efektif adalah keterpaduan data di balik layar (interoperabilitas) sehingga warga cukup mengakses satu pintu layanan tanpa perlu berulang kali mengunggah dokumen yang sama.'\n\nGagasan utama paragraf tersebut adalah...",
    explanation:
      "Paragraf berpola pertentangan yang menempatkan inti gagasan pada kalimat penegas akhir (paragraf induktif, ditandai kata 'Padahal, inti ...'): esensi digitalisasi layanan publik (SPBE) bukanlah banyaknya aplikasi terpisah, melainkan keterpaduan data/interoperabilitas dalam satu pintu layanan yang memudahkan warga (Opsi B).",
    options: [
      { label: "A", content: "Setiap kementerian dan pemerintah daerah wajib membuat aplikasi baru agar layanan cepat.", scoreWeight: 0 },
      { label: "B", content: "Esensi digitalisasi SPBE yang efektif adalah keterpaduan data dalam satu pintu layanan, bukan sekadar memperbanyak aplikasi terpisah.", scoreWeight: 5 },
      { label: "C", content: "Masyarakat Indonesia belum terbiasa mengunduh aplikasi layanan pemerintah di ponsel pintar.", scoreWeight: 0 },
      { label: "D", content: "Pembuatan akun ganda pada aplikasi pemerintah merupakan syarat wajib keamanan data.", scoreWeight: 0 },
      { label: "E", content: "Dokumen fisik masyarakat tidak lagi diperlukan dalam seluruh urusan pemerintahan.", scoreWeight: 0 },
    ],
  },
];
