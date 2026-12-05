import type { QuestionSeed } from "./skd-questions";

/**
 * 45 Soal TKP Edisi SKD CPNS 2026 (KepmenPANRB 674/2026):
 * - Pelayanan Publik (7 soal)
 * - Jejaring Kerja (7 soal)
 * - Sosial Budaya (7 soal)
 * - Adaptasi terhadap Perkembangan TIK (9 soal - diperbarui 2026: SPBE, AI birokrasi, UU PDP, deepfake/phishing)
 * - Profesionalisme (7 soal)
 * - Anti Radikalisme (8 soal)
 * Bobot eksak 1, 2, 3, 4, 5 dengan distribusi huruf skor 5 merata & dilema skor 4 vs 5 realistis.
 */
export const skd2026AkbarTkpQuestions: QuestionSeed[] = [
  // ================= 1. PELAYANAN PUBLIK (7 SOAL) =================
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: Mudah",
    content:
      "Saat Anda bertugas di loket pengurusan akta kependudukan, seorang warga lansia datang dari desa jauh membawa berkas yang kurang satu lembar fotokopi kartu keluarga, padahal jam layanan tinggal 20 menit lagi. Sikap Anda yang paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi B) memadukan empati layanan kelompok rentan, solusi konkret cepat (bantu cetak/verifikasi via data digital resmi sesuai SOP) tanpa menyuruh lansia pulang sia-sia.",
    options: [
      { label: "A", content: "Meminta beliau pulang dulu dan kembali besok setelah melengkapi fotokopi agar antrean lancar.", scoreWeight: 2 },
      { label: "B", content: "Menyambut dengan ramah, membantu mengecek dan mencetak salinan data KK melalui sistem kependudukan resmi sesuai prosedur agar berkas tetap bisa diproses hari itu.", scoreWeight: 5 },
      { label: "C", content: "Mengarahkan beliau mencari toko fotokopi terdekat sambil menjelaskan persyaratan berkas dengan sopan.", scoreWeight: 4 },
      { label: "D", content: "Memproses permohonan beliau tanpa melakukan verifikasi data KK demi rasa kasihan.", scoreWeight: 1 },
      { label: "E", content: "Menjelaskan bahwa loket hampir tutup sehingga lebih baik menyerahkan berkas ke warga lain yang sudah lengkap.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: Sedang",
    content:
      "Sistem antrean elektronik di kantor pelayanan terpadu tiba-tiba mengalami gangguan selama 30 menit sehingga ruang tunggu penuh dan beberapa warga mulai bersuara keras memprotes lambannya layanan. Sebagai koordinator loket, tindakan paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi D) transparan meminta maaf, menjelaskan estimasi pemulihan, langsung menyiapkan mekanisme kontingensi verifikasi manual/nomor urut sementara, sekaligus berkoordinasi dengan tim IT.",
    options: [
      { label: "A", content: "Tetap duduk di belakang kaca loket hingga sistem kembali normal agar tidak terpancing emosi warga.", scoreWeight: 1 },
      { label: "B", content: "Meminta petugas keamanan menertibkan warga yang bersuara keras dan menyuruh mereka menunggu tenang.", scoreWeight: 2 },
      { label: "C", content: "Menjelaskan melalui pengeras suara bahwa gangguan berasal dari server pusat sehingga di luar kendali kantor.", scoreWeight: 3 },
      { label: "D", content: "Menyampaikan permohonan maaf secara terbuka, menjelaskan estimasi perbaikan, berkoordinasi dengan tim IT, dan langsung membuka pemeriksaan kelengkapan berkas manual agar begitu sistem pulih proses langsung tuntas.", scoreWeight: 5 },
      { label: "E", content: "Meminta maaf kepada warga dan membagikan nomor kontak pengaduan apabila ingin menanyakan status sistem.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: Sedang",
    content:
      "Seorang pemohon izin usaha datang membawa rekomendasi dari kenalan dekat kepala dinas dan meminta berkasnya langsung diterbitkan hari ini mendahului 15 pemohon lain yang sudah mengantre lebih dulu. Sikap Anda adalah...",
    explanation:
      "Skor 5 (Opsi A) menolak perlakuan istimewa secara tegas namun santun, berpegang pada prinsip kesamaan hak UU 25/2009, dan tetap membantu memeriksa kelengkapan berkas sesuai urutan antrean.",
    options: [
      { label: "A", content: "Menolak permintaan untuk mendahului antrean secara sopan, menjelaskan standar layanan berlaku setara bagi semua warga, lalu tetap membantu memverifikasi berkasnya sesuai urutan.", scoreWeight: 5 },
      { label: "B", content: "Memprosesnya setelah seluruh antrean selesai namun menjanjikan prioritas pertama keesokan pagi di luar sistem.", scoreWeight: 3 },
      { label: "C", content: "Langsung mendahulukannya demi menjaga hubungan baik dengan pimpinan.", scoreWeight: 1 },
      { label: "D", content: "Menolak berkasnya dengan nada tegas dan mengingatkannya agar tidak membawa nama pejabat lagi.", scoreWeight: 4 },
      { label: "E", content: "Meminta pemohon menunggu konfirmasi tertulis kepala dinas sebelum menerima berkasnya.", scoreWeight: 2 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: Sedang",
    content:
      "Seorang penyandang disabilitas tunarungu datang sendiri ke loket pelayanan untuk mengurus surat keterangan domisili, sementara tidak ada petugas yang fasih bahasa isyarat saat itu. Langkah paling solutif yang Anda lakukan adalah...",
    explanation:
      "Skor 5 (Opsi C) langsung mengupayakan komunikasi inklusif yang jelas (tulisan/aplikasi teks/visual alur), memberi prioritas layanan sesuai UU Pelayanan Publik, sekaligus mengusulkan pelatihan dasar bahasa isyarat bagi petugas.",
    options: [
      { label: "A", content: "Memintanya datang kembali lain hari dengan membawa pendamping keluarga.", scoreWeight: 1 },
      { label: "B", content: "Menyerahkan brosur persyaratan umum lalu memintanya membaca sendiri di ruang tunggu.", scoreWeight: 2 },
      { label: "C", content: "Melayani di jalur prioritas dengan berkomunikasi sabar menggunakan media tulisan atau aplikasi teks layar hingga tuntas, lalu mengusulkan penyediaan panduan visual dan pelatihan bahasa isyarat dasar untuk loket.", scoreWeight: 5 },
      { label: "D", content: "Melayaninya dengan menulis instruksi singkat di kertas hingga permohonannya selesai diproses.", scoreWeight: 4 },
      { label: "E", content: "Meminta bantuan pengunjung lain di ruang tunggu untuk menerjemahkan maksudnya.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: Sulit",
    content:
      "Melalui kolom ulasan peta digital publik, seorang warga menulis keluhan keras dengan informasi yang sebagian keliru karena ia mengira layanan gratis di kantor Anda memungut biaya resmi. Sebagai pengelola layanan informasi publik, respons paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi E) menanggapi secara profesional, tidak defensif, meluruskan fakta tarif Rp0 secara transparan beserta bukti dasar hukumnya, membuka kanal klarifikasi/pengaduan jika ada oknum pungli, dan mengevaluasi papan informasi loket.",
    options: [
      { label: "A", content: "Menghapus atau melaporkan ulasan tersebut sebagai pencemaran nama baik agar rating kantor tetap tinggi.", scoreWeight: 1 },
      { label: "B", content: "Mengabaikannya karena informasi yang ditulis warga tersebut tidak akurat.", scoreWeight: 2 },
      { label: "C", content: "Membalas ulasan dengan menegaskan bahwa seluruh layanan gratis dan meminta warga membaca papan pengumuman lebih teliti.", scoreWeight: 3 },
      { label: "D", content: "Membalas ulasan secara sopan dengan melampirkan daftar layanan resmi bebas biaya.", scoreWeight: 4 },
      { label: "E", content: "Membalas secara santun dan transparan dengan memaparkan dasar hukum layanan gratis, menyediakan kanal pengaduan resmi jika ia menemui indikasi pungutan liar, serta memperjelas papan informasi di ruang tunggu.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: Sulit",
    content:
      "Anda mengetahui prosedur pengurusan suatu surat di instansi Anda mengharuskan warga meminta tanda tangan di tiga gedung terpisah padahal datanya sudah terhubung di sistem internal. Sikap yang paling mencerminkan orientasi pelayanan prima adalah...",
    explanation:
      "Skor 5 (Opsi B) tidak pasif menerima birokrasi berbelit: tetap melayani sesuai SOP berlaku sembari menyusun usulan tertulis penyederhanaan alur (tanda tangan elektronik/satu pintu) berbasis data antrean kepada pimpinan.",
    options: [
      { label: "A", content: "Tetap menjalankan prosedur lama seperti biasa karena sudah berlaku sejak bertahun-tahun lalu.", scoreWeight: 2 },
      { label: "B", content: "Tetap memandu warga dengan ramah sesuai SOP yang berlaku saat ini sambil menyusun usulan tertulis penyederhanaan alur terintegrasi berbasis tanda tangan elektronik kepada pimpinan.", scoreWeight: 5 },
      { label: "C", content: "Langsung memangkas dua tahap tanda tangan sendiri tanpa persetujuan pimpinan agar warga cepat selesai.", scoreWeight: 1 },
      { label: "D", content: "Membantu warga mengantarkan berkas ke gedung lain secara pribadi bila sedang senggang.", scoreWeight: 4 },
      { label: "E", content: "Menyampaikan keluhan warga secara lisan kepada rekan kerja saat istirahat siang.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: HOTS (Sangat Sulit)",
    content:
      "Lima menit sebelum jam operasional loket berakhir, dua situasi muncul bersamaan: seorang ibu dari kecamatan terjauh yang sudah mengantre sejak siang membutuhkan pencetakan surat rujukan medis darurat, sementara rekan satu loket Anda harus segera pulang karena anaknya demam tinggi. Keputusan paling tepat sebagai petugas yang bertanggung jawab adalah...",
    explanation:
      "Skor 5 (Opsi D) menyelesaikan kepentingan darurat warga secara tuntas dan berempati tanpa melanggar prosedur maupun menelantarkan rekan kerja (mempersilakan rekan pulang sesuai izin, menuntaskan rujukan medis, dan mencatat berita acara layanan tambahan kepada atasan).",
    options: [
      { label: "A", content: "Menutup loket tepat waktu sesuai jam dinas agar adil terhadap aturan jam kerja pegawai.", scoreWeight: 2 },
      { label: "B", content: "Meminta rekan tetap bertahan sampai selesai karena tanggung jawab loket adalah berdua.", scoreWeight: 1 },
      { label: "C", content: "Meminta sang ibu datang pertama kali esok pagi dengan memberi nomor antrean prioritas.", scoreWeight: 3 },
      { label: "D", content: "Mempersilakan rekan segera pulang mengurus anaknya dengan melapor singkat ke atasan, lalu saya mengambil alih menuntaskan pencetakan surat rujukan medis sang ibu sesuai prosedur hingga selesai.", scoreWeight: 5 },
      { label: "E", content: "Memproses surat rujukan medis sang ibu sambil meminta rekan menunda kepulangannya sebentar hingga berkas diverifikasi.", scoreWeight: 4 },
    ],
  },

  // ================= 2. JEJARING KERJA (7 SOAL) =================
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: Mudah",
    content:
      "Seorang CPNS baru baru saja ditempatkan di bidang Anda dan tampak kebingungan memahami alur koordinasi surat masuk antarbidang. Sikap Anda adalah...",
    explanation:
      "Skor 5 (Opsi C) proaktif menyambut, membimbing alur kerja secara terstruktur, dan membuka ruang bertanya agar rekan baru cepat mandiri dan tim menjadi solid.",
    options: [
      { label: "A", content: "Membiarkannya belajar sendiri dari kesalahan agar cepat terbiasa dengan ritme kantor.", scoreWeight: 1 },
      { label: "B", content: "Menunggunya bertanya terlebih dahulu baru menjelaskan seperlunya.", scoreWeight: 3 },
      { label: "C", content: "Menyambut dengan hangat, memandu alur koordinasi beserta contoh SOP secara singkat dan terstruktur, serta membuka ruang diskusi jika ada kendala.", scoreWeight: 5 },
      { label: "D", content: "Memberikan tautan folder dokumen SOP lalu memintanya membaca seluruhnya sendiri.", scoreWeight: 4 },
      { label: "E", content: "Mengambil alih sementara seluruh tugas surat masuknya agar tidak terjadi kesalahan.", scoreWeight: 2 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: Sedang",
    content:
      "Dalam rapat lintas bidang untuk menyusun kalender kegiatan tahunan, usulan jadwal bidang Anda ditolak oleh bidang lain karena bentrok dengan agenda prioritas mereka. Reaksi paling konstruktif dari Anda adalah...",
    explanation:
      "Skor 5 (Opsi A) menjaga sinergi lintas unit: mendengarkan alasan objektif bidang lain, memetakan skala prioritas bersama, dan mencari titik temu (win-win solution) demi target instansi.",
    options: [
      { label: "A", content: "Mendengarkan pertimbangan bidang lain secara terbuka, memetakan jadwal prioritas bersama, dan merumuskan kompromi tanggal yang saling mendukung target instansi.", scoreWeight: 5 },
      { label: "B", content: "Tetap mempertahankan usulan jadwal bidang sendiri karena sudah disusun lebih awal.", scoreWeight: 1 },
      { label: "C", content: "Langsung mengalah total dan memindahkan seluruh jadwal bidang Anda ke akhir tahun tanpa diskusi.", scoreWeight: 3 },
      { label: "D", content: "Menunda pembahasan rapat dan meminta pimpinan tertinggi memutuskan sepihak.", scoreWeight: 4 },
      { label: "E", content: "Menyetujui di dalam rapat namun tetap menjalankan jadwal bidang sendiri di lapangan.", scoreWeight: 2 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: Sedang",
    content:
      "Unit kerja lain meminta berbagi template analisis data yang pernah Anda kembangkan selama seminggu penuh untuk membantu laporan triwulan mereka. Sikap Anda adalah...",
    explanation:
      "Skor 5 (Opsi E) menunjukkan kolaborasi tanpa ego sektoral (anti-silo): membagikan template disertai panduan singkat penggunaan agar memberi nilai tambah organisasi secara luas.",
    options: [
      { label: "A", content: "Menolaknya karena template tersebut merupakan hasil kerja keras pribadi Anda.", scoreWeight: 1 },
      { label: "B", content: "Memberikan versi lama yang belum diperbarui agar unit Anda tetap unggul.", scoreWeight: 2 },
      { label: "C", content: "Mengirimkan berkasnya jika mereka bersedia mencantumkan nama Anda sebagai penyusun utama laporan mereka.", scoreWeight: 3 },
      { label: "D", content: "Langsung mengirimkan berkas template tersebut melalui surel dinas.", scoreWeight: 4 },
      { label: "E", content: "Membagikan template terbaru melalui repositori bersama instansi disertai panduan singkat cara pakainya agar bisa langsung membantu kinerja unit lain.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: Sedang",
    content:
      "Anda ditunjuk menjadi penghubung kerja sama pelatihan antara dinas Anda dan perguruan tinggi setempat, namun jadwal komunikasi dengan pihak kampus beberapa kali meleset karena perbedaan birokrasi. Langkah terbaik Anda adalah...",
    explanation:
      "Skor 5 (Opsi B) membangun mekanisme komunikasi dua arah yang disepakati bersama (narahubung tunggal, jadwal rutin, dan linimasa tertulis) untuk merawat kemitraan eksternal jangka panjang.",
    options: [
      { label: "A", content: "Mengusulkan pembatalan kerja sama karena pihak kampus dianggap kurang responsif.", scoreWeight: 1 },
      { label: "B", content: "Menginisiasi pertemuan singkat untuk menyepakati narahubung tetap, saluran komunikasi responsif, dan linimasa kerja sama tertulis yang realistis bagi kedua pihak.", scoreWeight: 5 },
      { label: "C", content: "Menunggu pihak kampus menghubungi terlebih dahulu ketika mereka sudah siap.", scoreWeight: 2 },
      { label: "D", content: "Mengirim surat pengingat resmi berulang kali setiap dua hari sekali.", scoreWeight: 4 },
      { label: "E", content: "Melaporkan kelambatan pihak kampus ke pimpinan agar pimpinan yang menegur mereka.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: Sulit",
    content:
      "Dua anggota senior dalam tim proyek lintas unit yang Anda pimpin terlibat ketegangan pribadi sehingga saling menahan informasi data yang dibutuhkan tim. Sebagai ketua tim, langkah paling efektif yang Anda ambil adalah...",
    explanation:
      "Skor 5 (Opsi D) memediasi secara objektif & adil, membangun ruang kolaborasi bersama yang transparan (repositori data terbuka tim), dan mengembalikan fokus pada target bersama tanpa memihak.",
    options: [
      { label: "A", content: "Memihak anggota yang lebih senior agar struktur hierarki tetap terjaga.", scoreWeight: 1 },
      { label: "B", content: "Membiarkan keduanya menyelesaikan masalah sendiri selama tenggat proyek masih jauh.", scoreWeight: 2 },
      { label: "C", content: "Meminta pimpinan mengganti salah satu anggota tim agar tidak menghambat pekerjaan.", scoreWeight: 3 },
      { label: "D", content: "Memfasilitasi dialog objektif dengan keduanya untuk meluruskan miskomunikasi, lalu menetapkan papan kerja dan repositori data bersama agar akses informasi seluruh tim transparan.", scoreWeight: 5 },
      { label: "E", content: "Menjadi perantara tunggal yang meneruskan pesan di antara keduanya agar mereka tidak perlu berbicara langsung.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: Sulit",
    content:
      "Di sela-sela tenggat penyusunan laporan Anda yang sangat padat, seorang rekan dari seksi sebelah meminta bantuan memeriksa rumus perhitungan datanya yang bermasalah. Sikap kolaboratif paling bijak adalah...",
    explanation:
      "Skor 5 (Opsi C) tetap suportif tanpa mengorbankan tanggung jawab utama: mengomunikasikan kondisi prioritas secara ramah, menjadwalkan waktu singkat bantu mengecek setelah bagian mendesak selesai atau menunjuk referensi cepat.",
    options: [
      { label: "A", content: "Menolak mentah-mentah karena tugas sendiri jauh lebih penting daripada tugas seksi lain.", scoreWeight: 1 },
      { label: "B", content: "Langsung meninggalkan laporan sendiri yang mendesak untuk mengerjakan seluruh datanya sampai tuntas.", scoreWeight: 2 },
      { label: "C", content: "Menjelaskan dengan ramah bahwa saya sedang menyelesaikan tenggat mendesak, lalu menyepakati waktu singkat 15 menit setelahnya untuk membantu mengecek rumusnya bersama.", scoreWeight: 5 },
      { label: "D", content: "Menyarankannya mencari tutorial rumus tersebut di internet terlebih dahulu.", scoreWeight: 3 },
      { label: "E", content: "Memintanya mengirimkan berkasnya dan berjanji akan melihatnya nanti jika ada waktu luang.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: HOTS (Sangat Sulit)",
    content:
      "Seorang mitra kerja dari instansi eksternal yang selama ini sangat membantu kelancaran program unit Anda meminta bocoran draf kriteria penilaian seleksi mitra tahun depan sebelum diumumkan resmi. Sikap yang paling tepat memadukan jejaring kerja dan integritas adalah...",
    explanation:
      "Skor 5 (Opsi B) menegaskan batas etika jejaring kerja: menolak memberikan informasi rahasia secara santun namun tegas, menjaga hubungan profesional lewat kejelasan jadwal pengumuman publik yang adil bagi semua mitra.",
    options: [
      { label: "A", content: "Memberikan gambaran garis besarnya saja secara lisan demi menjaga kemitraan strategis.", scoreWeight: 2 },
      { label: "B", content: "Menolak dengan santun dan profesional, menjelaskan bahwa draf penilaian bersifat rahasia demi keadilan seluruh mitra, serta memastikan ia akan menerima informasi resmi tepat waktu saat diumumkan publik.", scoreWeight: 5 },
      { label: "C", content: "Langsung memutus seluruh komunikasi kerja sama dengan mitra tersebut mulai hari itu juga.", scoreWeight: 3 },
      { label: "D", content: "Mengirimkan draf tersebut karena yakin mitra itu memiliki rekam jejak kinerja terbaik.", scoreWeight: 1 },
      { label: "E", content: "Tidak membalas pesannya dan berpura-pura tidak membaca permintaan tersebut.", scoreWeight: 4 },
    ],
  },

  // ================= 3. SOSIAL BUDAYA (7 SOAL) =================
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: Mudah",
    content:
      "Anda baru dipindahtugaskan sebagai ASN di sebuah kabupaten yang mayoritas penduduknya menggunakan bahasa daerah dan tata krama adat yang belum Anda kuasai. Langkah adaptasi awal terbaik adalah...",
    explanation:
      "Skor 5 (Opsi A) proaktif mempelajari adat, etika setempat, dan kosakata dasar bahasa daerah sambil tetap berkomunikasi sopan dalam Bahasa Indonesia yang mudah dipahami warga.",
    options: [
      { label: "A", content: "Aktif mempelajari adat istiadat dan ungkapan sopan santun setempat dari rekan lokal sembari tetap menggunakan Bahasa Indonesia yang ramah dalam layanan.", scoreWeight: 5 },
      { label: "B", content: "Hanya bergaul dengan rekan perantau dari daerah asal agar merasa lebih nyaman.", scoreWeight: 1 },
      { label: "C", content: "Meminta seluruh warga yang datang ke kantor wajib berbicara Bahasa Indonesia baku sejak hari pertama.", scoreWeight: 2 },
      { label: "D", content: "Menjalankan tugas rutin di kantor saja tanpa perlu berinteraksi dengan kegiatan sosial warga sekitar.", scoreWeight: 3 },
      { label: "E", content: "Mengikuti kebiasaan warga hanya saat ada acara resmi pimpinan daerah.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: Sedang",
    content:
      "Dalam rapat persiapan acara gathering instansi, sebagian pegawai mengusulkan menu makanan tertentu yang ternyata tidak dapat dikonsumsi oleh rekan dari latar belakang keyakinan lain. Sebagai panitia, keputusan paling inklusif adalah...",
    explanation:
      "Skor 5 (Opsi D) merancang menu inklusif yang aman dan dihormati seluruh peserta lintas keyakinan dengan penandaan jelas, sehingga semua pegawai merasa dihargai.",
    options: [
      { label: "A", content: "Mengikuti suara mayoritas peserta agar persiapan panitia lebih praktis.", scoreWeight: 2 },
      { label: "B", content: "Meminta rekan yang memiliki pantangan membawa bekal makan sendiri dari rumah.", scoreWeight: 1 },
      { label: "C", content: "Menghapus sesi makan bersama dari rangkaian acara gathering.", scoreWeight: 3 },
      { label: "D", content: "Menyusun variasi menu yang aman dikonsumsi semua kalangan disertai label informasi jelas sehingga seluruh pegawai dapat menikmati acara dengan nyaman.", scoreWeight: 5 },
      { label: "E", content: "Menyediakan menu mayoritas dan mengganti anggaran makan bagi rekan lain dengan uang tunai.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: Sedang",
    content:
      "Seorang rekan kerja sering melontarkan candaan yang menstereotipkan logat bicara pegawai dari daerah tertentu saat makan siang bersama. Meskipun ia mengaku hanya bercanda, pegawai tersebut tampak tidak nyaman. Sikap Anda adalah...",
    explanation:
      "Skor 5 (Opsi C) peka terhadap inklusivitas: menegur secara empatik dan elegan (tidak mempermalukan di depan umum bila bisa diajak bicara pribadi), serta menciptakan suasana yang menghargai keragaman budaya.",
    options: [
      { label: "A", content: "Ikut tertawa ringan agar suasana makan siang tidak menjadi canggung.", scoreWeight: 1 },
      { label: "B", content: "Diam saja karena menganggap hal itu sekadar candaan biasa antarteman kantor.", scoreWeight: 2 },
      { label: "C", content: "Mengalihkan pembicaraan secara halus saat itu, lalu berbicara pribadi secara santun dengan rekan tersebut bahwa candaan stereotip suku dapat melukai perasaan dan mengganggu keharmonisan tim.", scoreWeight: 5 },
      { label: "D", content: "Langsung menegurnya dengan nada tinggi di hadapan seluruh pegawai agar jera.", scoreWeight: 3 },
      { label: "E", content: "Menghibur pegawai yang tersinggung setelah makan siang tanpa mengingatkan pelaku candaan.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: Sedang",
    content:
      "Program sosialisasi kesehatan yang Anda pimpin di sebuah desa adat kurang mendapat antusiasme warga karena jadwalnya bertepatan dengan tradisi gotong royong panen setempat. Langkah paling bijak yang Anda lakukan adalah...",
    explanation:
      "Skor 5 (Opsi E) menunjukkan kepekaan sosial budaya: berdialog dengan tokoh adat, menyesuaikan jadwal tanpa membenturkan tradisi warga, bahkan mengintegrasikan sosialisasi ke momentum kebersamaan desa.",
    options: [
      { label: "A", content: "Tetap melaksanakan sosialisasi sesuai jadwal kantor walaupun hanya dihadiri sedikit warga.", scoreWeight: 2 },
      { label: "B", content: "Melaporkan warga desa tidak kooperatif terhadap program pemerintah.", scoreWeight: 1 },
      { label: "C", content: "Menunda program tanpa batas waktu sampai musim panen selesai seluruhnya.", scoreWeight: 3 },
      { label: "D", content: "Membagikan selebaran kertas ke rumah warga sebagai pengganti pertemuan tatap muka.", scoreWeight: 4 },
      { label: "E", content: "Berdialog dengan tokoh adat setempat untuk menyelaraskan jadwal sosialisasi agar menghormati tradisi panen dan tetap mencapai sasaran edukasi kesehatan warga.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: Sulit",
    content:
      "Di kantor Anda, perbedaan gaya kerja antara pegawai generasi senior yang menyukai koordinasi tatap muka formal dan pegawai generasi muda yang serba cepat lewat pesan singkat kerap memicu salah paham. Sebagai anggota tim, peran perekat yang paling efektif adalah...",
    explanation:
      "Skor 5 (Opsi B) menjembatani perbedaan antargenerasi secara inklusif dengan menyepakati etika komunikasi bersama yang menggabungkan ketertiban formal dan kecepatan digital.",
    options: [
      { label: "A", content: "Mewajibkan pegawai senior mengikuti cara kerja generasi muda karena zaman sudah berubah.", scoreWeight: 2 },
      { label: "B", content: "Mengusulkan kesepakatan tata komunikasi tim yang memadukan koordinasi cepat lewat kanal digital untuk hal teknis dan diskusi tatap muka berkala untuk keputusan penting.", scoreWeight: 5 },
      { label: "C", content: "Memisahkan penugasan proyek antara pegawai senior dan pegawai muda agar tidak saling bentrok.", scoreWeight: 1 },
      { label: "D", content: "Menyesuaikan cara bicara saya saja dengan masing-masing pihak tanpa mengusulkan perbaikan tim.", scoreWeight: 4 },
      { label: "E", content: "Menyarankan agar semua komunikasi kembali dilakukan melalui surat tertulis saja.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: Sulit",
    content:
      "Dua kelompok warga dari latar belakang tradisi berbeda di wilayah kerja Anda berselisih paham mengenai penggunaan lapangan desa untuk kegiatan kebudayaan pada akhir pekan yang sama. Sebagai perwakilan pemerintah kecamatan yang hadir memediasi, sikap terbaik Anda adalah...",
    explanation:
      "Skor 5 (Opsi A) netral, dialogis, dan merangkul kedua pihak untuk mencari solusi kolaboratif (pembagian jam/ruang atau festival kebudayaan bersama) yang memperkuat kohesi sosial.",
    options: [
      { label: "A", content: "Bersikap netral, mendengarkan aspirasi kedua kelompok secara setara, dan memfasilitasi kesepakatan bersama berupa pembagian sesi waktu atau kolaborasi pentas budaya lintas komunitas.", scoreWeight: 5 },
      { label: "B", content: "Memberikan izin penuh kepada kelompok yang lebih dulu mendaftar tanpa membuka dialog.", scoreWeight: 3 },
      { label: "C", content: "Melarang kedua kelompok memakai lapangan desa agar tidak terjadi keributan.", scoreWeight: 2 },
      { label: "D", content: "Menyerahkan keputusan sepenuhnya kepada kelompok yang memiliki jumlah massa lebih banyak.", scoreWeight: 1 },
      { label: "E", content: "Mengundi hak penggunaan lapangan di depan kedua tokoh masyarakat tanpa membahas alternatif kolaborasi.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: HOTS (Sangat Sulit)",
    content:
      "Sebuah kearifan lokal di daerah penempatan Anda selama ini terbukti menjaga kelestarian mata air desa, tetapi pada satu praktik tertentu terdapat tradisi pembakaran lahan terbatas yang berpotensi melanggar aturan lingkungan hidup saat musim kemarau ekstrem. Pendekatan sosial budaya yang paling bijak adalah...",
    explanation:
      "Skor 5 (Opsi D) tidak membenturkan hukum dan adat secara represif, melainkan menghargai nilai pelestarian adat yang positif sambil berdialog bersama tetua adat dan pakar lingkungan untuk mengadopsi metode olah lahan ramah lingkungan tanpa bakar.",
    options: [
      { label: "A", content: "Membiarkan seluruh praktik adat berjalan apa adanya termasuk pembakaran lahan demi menghormati tradisi.", scoreWeight: 1 },
      { label: "B", content: "Melarang total seluruh rangkaian tradisi adat desa dengan menurunkan aparat penegak hukum.", scoreWeight: 2 },
      { label: "C", content: "Menyampaikan surat edaran larangan membakar lahan kepada kepala desa sesuai aturan pusat.", scoreWeight: 3 },
      { label: "D", content: "Mengapresiasi kearifan lokal penjagaan mata air bersama tokoh adat, lalu berdialog mencari adaptasi metode pembukaan lahan tanpa bakar yang selaras dengan keselamatan lingkungan dan nilai budaya setempat.", scoreWeight: 5 },
      { label: "E", content: "Memberikan sosialisasi bahaya kebakaran hutan kepada generasi muda desa saja.", scoreWeight: 4 },
    ],
  },

  // ================= 4. ADAPTASI TERHADAP PERKEMBANGAN TIK (9 SOAL - BARU 2026) =================
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Adaptasi TIK • Level: Mudah",
    content:
      "Instansi Anda mulai menggantikan sistem pengarsipan kertas dengan portal terpadu SPBE/INA Digital mulai bulan depan. Sebagian rekan merasa khawatir sistem baru akan memperlambat pekerjaan pada masa transisi. Sikap Anda adalah...",
    explanation:
      "Skor 5 (Opsi C) proaktif belajar mandiri hingga mahir sekaligus menjadi penggerak (agent of change) dengan membuat ringkasan panduan dan mendampingi rekan kerja beradaptasi.",
    options: [
      { label: "A", content: "Tetap memakai arsip kertas selama pimpinan belum memberikan sanksi tegas.", scoreWeight: 1 },
      { label: "B", content: "Menunggu rekan lain mencoba lebih dulu sampai tidak ada lagi kendala teknis.", scoreWeight: 2 },
      { label: "C", content: "Segera mempelajari panduan sistem baru, mempraktikkannya dalam tugas harian, serta membuat ringkasan langkah cepat untuk membantu rekan satu tim beradaptasi.", scoreWeight: 5 },
      { label: "D", content: "Mengikuti pelatihan resmi dari instansi dan langsung menerapkannya untuk pekerjaan pribadi saya.", scoreWeight: 4 },
      { label: "E", content: "Menggunakan sistem baru hanya untuk berkas terbaru dan membiarkan berkas lama tidak dipindai.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Adaptasi TIK • Level: Sedang",
    content:
      "Untuk mempercepat penyusunan ringkasan risalah rapat publik yang bersifat terbuka, seorang rekan menyarankan penggunaan asisten kecerdasan buatan (AI generatif). Sikap adaptif sekaligus bertanggung jawab yang paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi B) merangkul inovasi AI secara cerdas dan aman: memanfaatkan untuk materi non-rahasia, memastikan tidak ada data pribadi/rahasia negara yang diunggah, serta tetap menyunting & memverifikasi akurasi faktual secara manual.",
    options: [
      { label: "A", content: "Mengunggah seluruh rekaman dan dokumen rahasia rapat ke situs AI publik lalu langsung mencetak hasilnya tanpa dibaca ulang.", scoreWeight: 1 },
      { label: "B", content: "Memanfaatkannya hanya untuk bahan terbuka non-rahasia sesuai kebijakan instansi, memastikan tidak ada data pribadi/sensitif yang diunggah, dan selalu memverifikasi ketepatan fakta hasil draf secara mandiri.", scoreWeight: 5 },
      { label: "C", content: "Menolak seluruh penggunaan teknologi AI di kantor karena dianggap berisiko mengurangi keterampilan menulis.", scoreWeight: 2 },
      { label: "D", content: "Menggunakan AI hanya untuk memperbaiki tata bahasa draf yang sudah saya ketik sendiri.", scoreWeight: 4 },
      { label: "E", content: "Membiarkan rekan lain mencobanya terlebih dahulu selama beberapa bulan sebelum ikut memakai.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Adaptasi TIK • Level: Sedang",
    content:
      "Anda menerima pesan WhatsApp dari nomor tidak dikenal yang menggunakan foto profil dan rekaman suara mirip atasan Anda (indikasi deepfake/penipuan), meminta Anda segera mengirimkan file daftar gaji dan NIK seluruh pegawai di luar jam kerja. Tindakan paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi E) sigap menghadapi ancaman rekayasa sosial/deepfake modern: tidak mengirim data pribadi (UU PDP), memverifikasi langsung via kanal/nomor resmi atasan, dan melaporkan modus penipuan ke tim IT & grup internal agar rekan lain waspada.",
    options: [
      { label: "A", content: "Segera mengirimkan data tersebut karena suaranya sangat mirip atasan dan terlihat mendesak.", scoreWeight: 1 },
      { label: "B", content: "Mengirimkan sebagian nama pegawai saja tanpa NIK untuk berjaga-jaga.", scoreWeight: 2 },
      { label: "C", content: "Langsung memblokir nomor tersebut tanpa memberi tahu atasan maupun rekan kerja lain.", scoreWeight: 3 },
      { label: "D", content: "Memastikan kebenarannya dengan menelepon nomor resmi atasan terlebih dahulu sebelum memblokir nomor mencurigakan itu.", scoreWeight: 4 },
      { label: "E", content: "Menolak mengirim data sensitif, mengonfirmasi langsung ke nomor resmi atasan, lalu melaporkan indikasi penipuan impersonasi tersebut ke tim keamanan siber dan mengingatkan rekan kerja.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Adaptasi TIK • Level: Sedang",
    content:
      "Saat rekan kerja senior kesulitan mengoperasikan aplikasi pelaporan keuangan berbasis cloud yang baru diluncurkan, ia meminta Anda saja yang memasukkan seluruh datanya setiap pekan. Respons paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi A) memberdayakan rekan agar mandiri beradaptasi (mengajari langkah demi langkah + memberi panduan singkat), bukan memanjakan dengan mengambil alih permanen maupun menolak dingin.",
    options: [
      { label: "A", content: "Meluangkan waktu mendampingi beliau langkah demi langkah secara sabar dan membuatkan catatan alur sederhana agar beliau dapat mengoperasikan aplikasi secara mandiri pada pekan berikutnya.", scoreWeight: 5 },
      { label: "B", content: "Mengambil alih seluruh tugas penginputan data beliau setiap pekan demi rasa hormat kepada senior.", scoreWeight: 2 },
      { label: "C", content: "Menolak langsung dan menyarankannya belajar sendiri dari video tutorial daring.", scoreWeight: 1 },
      { label: "D", content: "Membantu memasukkan data pekan ini saja lalu menyarankan beliau ikut pelatihan ulang bulan depan.", scoreWeight: 4 },
      { label: "E", content: "Melaporkan ke atasan bahwa rekan senior tersebut belum mampu memakai sistem baru.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Adaptasi TIK • Level: Sulit",
    content:
      "Unit kerja Anda rutin menghabiskan 3 hari setiap akhir bulan untuk merekap ratusan file spreadsheet dari 20 kecamatan secara manual sehingga sering muncul salah ketik angka. Sebagai ASN yang melek teknologi, inisiatif adaptasi TIK terbaik Anda adalah...",
    explanation:
      "Skor 5 (Opsi D) merancang solusi otomasi praktis dan terstandar (formulir validasi/template otomatis), mengujinya bersama tim, dan mengusulkannya ke pimpinan agar seluruh unit menghemat waktu dan akurasi meningkat.",
    options: [
      { label: "A", content: "Tetap merekap secara manual tetapi menambah jam lembur agar kesalahan ketik berkurang.", scoreWeight: 2 },
      { label: "B", content: "Meminta tambahan tiga pegawai baru khusus untuk membantu menyalin angka.", scoreWeight: 1 },
      { label: "C", content: "Menggunakan skrip otomasi hanya untuk bagian tugas saya sendiri agar selesai lebih cepat dari rekan lain.", scoreWeight: 3 },
      { label: "D", content: "Merancang formulir input tervalidasi dan rumus rekap otomatis yang mudah dipakai, menguji akurasinya, lalu mengusulkannya kepada pimpinan untuk diterapkan bersama seluruh kecamatan.", scoreWeight: 5 },
      { label: "E", content: "Menyarankan secara lisan saat rapat bahwa instansi sebaiknya membeli aplikasi mahal dari pihak ketiga.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Adaptasi TIK • Level: Sulit",
    content:
      "Ketika bekerja dari luar kantor untuk tugas dinas, Anda perlu mengakses dasbor internal instansi namun jaringan Wi-Fi gratis di kafe tempat Anda menunggu tidak terenkripsi. Langkah keamanan informasi yang paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi C) disiplin menerapkan higiene keamanan siber ASN: menghindari Wi-Fi publik terbuka untuk akses sistem dinas, memakai jaringan seluler pribadi/tethering terproteksi + VPN resmi instansi + autentikasi dua faktor (2FA).",
    options: [
      { label: "A", content: "Langsung masuk ke dasbor dinas lewat Wi-Fi kafe tersebut karena tugas sedang mendesak.", scoreWeight: 1 },
      { label: "B", content: "Menunda seluruh pekerjaan dinas sampai kembali ke kantor keesokan harinya meski tenggat hari ini.", scoreWeight: 3 },
      { label: "C", content: "Menggunakan tethering jaringan seluler pribadi yang aman dipadukan dengan VPN resmi instansi dan autentikasi dua faktor (2FA) saat mengakses dasbor dinas.", scoreWeight: 5 },
      { label: "D", content: "Menggunakan Wi-Fi kafe tetapi hanya mengunduh berkas tanpa mengetik kata sandi ulang.", scoreWeight: 2 },
      { label: "E", content: "Meminta rekan di kantor membukakan dasbor lalu mengirimkan tangkapan layarnya lewat pesan singkat.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Adaptasi TIK • Level: Sulit",
    content:
      "Saat melakukan pengecekan rutin portal layanan publik instansi, Anda tidak sengaja menemukan celah bahwa tautan dokumen PDF pengumuman memuat lampiran data nomor telepon pribadi pemohon yang seharusnya disamarkan. Tindakan cepat Anda adalah...",
    explanation:
      "Skor 5 (Opsi B) sigap melindungi data pribadi warga sesuai UU PDP: segera melaporkan temuan ke admin portal/tim IT dan pimpinan untuk penarikan & penyamaran data segera, tanpa menyebarkan celah tersebut ke pihak luar.",
    options: [
      { label: "A", content: "Membiarkannya karena unggahan dokumen bukan merupakan tanggung jawab bidang Anda.", scoreWeight: 1 },
      { label: "B", content: "Segera melaporkan temuan tersebut secara tertutup kepada pengelola portal, tim keamanan informasi, dan pimpinan agar lampiran segera ditarik dan data pribadi pemohon disamarkan sesuai UU PDP.", scoreWeight: 5 },
      { label: "C", content: "Mengunggah tangkapan layar celah tersebut ke media sosial agar admin portal segera memperbaikinya.", scoreWeight: 2 },
      { label: "D", content: "Menunggu rapat evaluasi bulanan minggu depan untuk menyampaikan masukan tersebut.", scoreWeight: 3 },
      { label: "E", content: "Memberi tahu rekan sesama staf lewat grup chat tanpa menghubungi admin portal langsung.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Adaptasi TIK • Level: HOTS (Sangat Sulit)",
    content:
      "Instansi Anda berencana mengadopsi dasbor analitik otomatis untuk memantau kinerja harian, tetapi beberapa pegawai menolak karena takut data mereka disalahgunakan untuk mencari-cari kesalahan. Sebagai anggota tim transformasi digital, pendekatan terbaik untuk mendorong adaptasi teknologi tersebut adalah...",
    explanation:
      "Skor 5 (Opsi E) memadukan adaptasi teknologi dengan komunikasi empatik & tata kelola transparan: melibatkan pegawai dalam sosialisasi terbuka, menunjukkan manfaat dasbor untuk memangkas laporan berulang, serta menjelaskan kebijakan privasi & hak akses data secara jelas.",
    options: [
      { label: "A", content: "Tetap meluncurkan dasbor tanpa sosialisasi dan memberi sanksi bagi pegawai yang tidak mengisi data.", scoreWeight: 1 },
      { label: "B", content: "Membatalkan proyek dasbor digital agar tidak menimbulkan kegaduhan internal.", scoreWeight: 2 },
      { label: "C", content: "Menerapkan dasbor hanya bagi pegawai muda yang bersedia mendukung sistem baru.", scoreWeight: 3 },
      { label: "D", content: "Mengirimkan surat edaran teknis dari pimpinan bahwa seluruh pegawai wajib mematuhi sistem baru.", scoreWeight: 4 },
      { label: "E", content: "Mengadakan sesi dialog dan demo transparan yang menunjukkan bagaimana dasbor justru meringankan laporan manual mereka, disertai penjelasan tegas aturan privasi dan batasan akses data.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Adaptasi TIK • Level: HOTS (Sangat Sulit)",
    content:
      "Anda menggunakan perangkat bantu otomatis untuk mengecek konsistensi ribuan baris data penerima bantuan, dan sistem menandai 120 data sebagai 'tidak valid' yang jika langsung dihapus dapat menggugurkan hak warga miskin. Langkah profesional paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi A) memahami batas teknologi (human-in-the-loop): tidak langsung percaya buta pada otomasi maupun membuang sistemnya, melainkan mengaudit sampel & pola anomali 120 data tersebut sebelum mengambil keputusan final sehingga akurasi teknologi berjalan seiring keadilan sosial.",
    options: [
      { label: "A", content: "Menjadikan daftar 120 data itu sebagai prioritas verifikasi silang manual untuk memeriksa apakah terjadi kesalahan format input atau memang tidak memenuhi syarat sebelum mengambil keputusan penghapusan.", scoreWeight: 5 },
      { label: "B", content: "Langsung menghapus seluruh 120 data tersebut karena sistem otomatis pasti lebih objektif daripada manusia.", scoreWeight: 1 },
      { label: "C", content: "Meloloskan seluruh 120 data tanpa pemeriksaan lanjutan agar tidak ada warga yang dirugikan.", scoreWeight: 2 },
      { label: "D", content: "Menghentikan pemakaian perangkat otomatis dan mengulang pengecekan ribuan data dari awal secara manual.", scoreWeight: 3 },
      { label: "E", content: "Menyerahkan daftar 120 data itu begitu saja kepada atasan tanpa analisis penyebab error.", scoreWeight: 4 },
    ],
  },

  // ================= 5. PROFESIONALISME (7 SOAL) =================
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: Mudah",
    content:
      "Menjelang akhir pekan, atasan memberikan tugas penyusunan bahan paparan mendadak yang harus selesai pukul 16.00 hari ini, padahal Anda sudah menyusun rencana pribadi sore itu. Sikap profesional Anda adalah...",
    explanation:
      "Skor 5 (Opsi D) mengutamakan tanggung jawab dinas pada jam kerja, menyusun skala prioritas cepat agar paparan tuntas berkualitas tepat pukul 16.00, lalu menyesuaikan agenda pribadi setelah jam kerja.",
    options: [
      { label: "A", content: "Menolak tugas tersebut karena diberikan terlalu mendadak menjelang akhir pekan.", scoreWeight: 1 },
      { label: "B", content: "Mengerjakannya asal jadi saja agar tetap bisa pulang lebih awal.", scoreWeight: 2 },
      { label: "C", content: "Meminta rekan kerja lain mengerjakannya sambil berjanji mentraktir makan siang.", scoreWeight: 3 },
      { label: "D", content: "Menerima tugas dengan sikap positif, segera mengatur prioritas kerja agar bahan paparan selesai akurat tepat pukul 16.00, dan menyesuaikan agenda pribadi setelah tugas tuntas.", scoreWeight: 5 },
      { label: "E", content: "Menanyakan apakah bahan paparan tersebut bisa diserahkan pada hari Senin pagi saja.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: Sedang",
    content:
      "Saat memeriksa ulang laporan bulanan yang sudah Anda kirim ke atasan kemarin sore, Anda baru menyadari terdapat kesalahan input satu angka yang mengubah total persentase capaian sebesar 3%. Tindakan paling profesional adalah...",
    explanation:
      "Skor 5 (Opsi B) berani mengakui kesalahan secara jujur tanpa menyalahkan pihak lain, segera menyiapkan versi revisi yang sudah diverifikasi ulang, serta membuat daftar cek agar tidak terulang.",
    options: [
      { label: "A", content: "Diam saja berharap atasan tidak menyadari selisih kecil sebesar 3% tersebut.", scoreWeight: 1 },
      { label: "B", content: "Segera melaporkan kesalahan tersebut secara jujur kepada atasan disertai berkas revisi yang telah diperbaiki serta mengevaluasi alur pengecekan agar tidak terulang.", scoreWeight: 5 },
      { label: "C", content: "Mengubah angkanya diam-diam pada salinan arsip tanpa memberi tahu atasan.", scoreWeight: 2 },
      { label: "D", content: "Menunggu rapat evaluasi pekan depan untuk meralat angka tersebut secara lisan.", scoreWeight: 4 },
      { label: "E", content: "Menyampaikan bahwa kesalahan berasal dari data mentah kiriman unit lain.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: Sedang",
    content:
      "Menjelang pemilihan kepala daerah, seorang teman lama Anda mencalonkan diri dan meminta Anda ikut menyukai serta membagikan poster kampanyenya melalui akun media sosial pribadi Anda. Sikap Anda sebagai ASN adalah...",
    explanation:
      "Skor 5 (Opsi C) teguh menjaga asas netralitas ASN (UU 20/2023): menolak secara santun (termasuk tidak memberi like/share/komentar dukungan), menjelaskan kewajiban netralitas ASN, dan tetap menjaga silaturahmi pribadi secara profesional.",
    options: [
      { label: "A", content: "Membagikan posternya lewat fitur cerita (story) yang hilang dalam 24 jam agar tidak meninggalkan jejak.", scoreWeight: 2 },
      { label: "B", content: "Ikut menyukai dan membagikan poster tersebut memakai akun kedua tanpa nama asli.", scoreWeight: 1 },
      { label: "C", content: "Menolak permintaan tersebut secara ramah, menjelaskan kewajiban netralitas ASN dalam politik praktis termasuk di media sosial, sambil tetap menjaga hubungan pertemanan dengan baik.", scoreWeight: 5 },
      { label: "D", content: "Hanya menyukai unggahannya tanpa membagikan agar tetap menghargai teman lama.", scoreWeight: 3 },
      { label: "E", content: "Mengabaikan pesannya dan langsung menghapus pertemanannya di seluruh media sosial.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: Sedang",
    content:
      "Anda memiliki tiga tugas dengan tenggat hampir bersamaan: (1) laporan insiden keamanan layanan yang harus masuk hari ini pukul 14.00, (2) draf materi rapat rutin pekan depan, dan (3) perapian arsip tahun lalu. Langkah manajemen prioritas paling profesional adalah...",
    explanation:
      "Skor 5 (Opsi A) menerapkan matriks urgensi-kepentingan secara presisi: tuntaskan tugas paling mendesak & berdampak tinggi dulu (laporan insiden), susun jadwal jelas untuk tugas 2 dan 3, serta komunikasikan progres ke atasan.",
    options: [
      { label: "A", content: "Memprioritaskan penuntasan laporan insiden dengan cermat sebelum pukul 14.00, lalu menjadwalkan penyusunan draf rapat dan perapian arsip secara berurutan sesuai tenggat.", scoreWeight: 5 },
      { label: "B", content: "Mengerjakan perapian arsip terlebih dahulu karena paling ringan sehingga jumlah tugas cepat berkurang.", scoreWeight: 2 },
      { label: "C", content: "Mengerjakan ketiga tugas secara bergantian tiap 20 menit agar semua terlihat berjalan.", scoreWeight: 3 },
      { label: "D", content: "Menyelesaikan laporan insiden hari ini lalu menyerahkan dua tugas lainnya kepada rekan kerja.", scoreWeight: 4 },
      { label: "E", content: "Meminta perpanjangan tenggat untuk ketiga tugas sekaligus agar tidak terburu-buru.", scoreWeight: 1 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: Sulit",
    content:
      "Anda mengetahui kendaraan operasional dinas yang menjadi tanggung jawab pengelolaan seksi Anda sering dipinjam salah satu rekan untuk keperluan wisata keluarga di akhir pekan. Sikap profesional Anda adalah...",
    explanation:
      "Skor 5 (Opsi E) menjaga amanah aset negara secara tegas dan beretika: mengingatkan rekan secara santun mengenai larangan pemakaian aset dinas untuk kepentingan pribadi, menertibkan buku log pemakaian resmi, dan melapor ke atasan bila tetap dilanggar.",
    options: [
      { label: "A", content: "Membiarkannya asalkan ia mengisi bahan bakar sendiri dan mengembalikan mobil dalam keadaan bersih.", scoreWeight: 2 },
      { label: "B", content: "Ikut meminjam mobil dinas di akhir pekan berikutnya agar adil.", scoreWeight: 1 },
      { label: "C", content: "Langsung menyindirnya di grup pesan singkat kantor agar ia merasa malu.", scoreWeight: 3 },
      { label: "D", content: "Mencatat setiap pemakaian di buku log tanpa berani menegur yang bersangkutan.", scoreWeight: 4 },
      { label: "E", content: "Mengingatkan rekan tersebut secara santun namun tegas bahwa aset dinas hanya untuk kepentingan kedinasan, menertibkan prosedur peminjaman berkala, dan melapor kepada atasan jika pelanggaran berulang.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: Sulit",
    content:
      "Tengah hari saat Anda memimpin finalisasi laporan tender yang harus diserahkan sore itu, Anda mendapat kabar darurat bahwa orang tua Anda baru saja masuk IGD rumah sakit. Sikap paling tepat dan bertanggung jawab adalah...",
    explanation:
      "Skor 5 (Opsi C) menyeimbangkan tanggung jawab kemanusiaan darurat dan profesionalisme akuntabel: segera melapor jujur ke atasan untuk izin darurat, melakukan serah terima singkat posisi dokumen/progres ke rekan tim agar tenggat organisasi tetap aman.",
    options: [
      { label: "A", content: "Langsung meninggalkan kantor begitu saja tanpa memberi tahu atasan maupun menyerahkan berkas kerja.", scoreWeight: 1 },
      { label: "B", content: "Tetap di kantor sampai malam dan mengabaikan kondisi darurat orang tua di IGD.", scoreWeight: 2 },
      { label: "C", content: "Segera melapor kepada atasan untuk memohon izin darurat, menyerahkan status progres dan berkas finalisasi secara tertib kepada rekan pengganti agar target tetap aman, lalu segera menuju rumah sakit.", scoreWeight: 5 },
      { label: "D", content: "Mengirim pesan singkat ke grup tim bahwa saya izin pulang mendadak tanpa menjelaskan progres berkas.", scoreWeight: 3 },
      { label: "E", content: "Menunda keberangkatan ke rumah sakit selama dua jam sambil memaksakan penyelesaian sendiri meski fokus terganggu.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: HOTS (Sangat Sulit)",
    content:
      "Hasil evaluasi kinerja Anda tahun ini sedikit lebih rendah dari perkiraan karena beberapa indikator penunjang belum terdokumentasi rapi, padahal Anda merasa sudah bekerja sangat keras di lapangan. Reaksi paling profesional dalam sesi umpan balik dengan atasan adalah...",
    explanation:
      "Skor 5 (Opsi B) menunjukkan kedewasaan profesional (growth mindset): menerima masukan objektif dengan kepala dingin, mengklarifikasi bukti kerja secara santun berbasis data, dan menyusun perbaikan sistem dokumentasi kinerja tahun depan.",
    options: [
      { label: "A", content: "Memprotes penilaian atasan dengan emosional dan membandingkan beban kerja Anda dengan rekan lain.", scoreWeight: 1 },
      { label: "B", content: "Menerima catatan evaluasi secara terbuka, menyampaikan bukti capaian lapangan secara santun untuk klarifikasi objektif, dan berkomitmen memperbaiki kerapian dokumentasi kinerja di periode berikutnya.", scoreWeight: 5 },
      { label: "C", content: "Menurunkan semangat kerja tahun depan karena merasa usaha keras di lapangan tidak dihargai.", scoreWeight: 2 },
      { label: "D", content: "Diam saja menerima nilai tersebut tanpa menanyakan bagian indikator mana yang perlu diperbaiki.", scoreWeight: 3 },
      { label: "E", content: "Menyetujui nilai tersebut tetapi meminta dipindahkan ke bagian lain yang lebih sedikit dokumentasinya.", scoreWeight: 4 },
    ],
  },

  // ================= 6. ANTI RADIKALISME (8 SOAL) =================
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: Mudah",
    content:
      "Di grup percakapan pegawai lintas unit, seseorang meneruskan potongan video provokatif bernuansa SARA yang mengajak warga memboikot kelompok tertentu karena isu yang belum jelas kebenarannya. Langkah paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi D) menerapkan formula C-D-L (Cek Fakta - Dialog Sejuk - Ingatkan Etika): tidak menyebarkan ulang, memverifikasi fakta resmi, meluruskan dengan bahasa sejuk, dan mengingatkan aturan etika grup dinas.",
    options: [
      { label: "A", content: "Meneruskannya ke grup keluarga agar mereka ikut waspada terhadap isu tersebut.", scoreWeight: 1 },
      { label: "B", content: "Langsung keluar dari grup tanpa memberikan tanggapan apa pun.", scoreWeight: 2 },
      { label: "C", content: "Membalas dengan komentar marah dan menuduh pengirim sebagai penyebar kebencian.", scoreWeight: 3 },
      { label: "D", content: "Tidak meneruskan video tersebut, mengecek fakta melalui sumber resmi, lalu menyampaikan klarifikasi sejuk serta mengingatkan agar grup kerja bebas dari konten provokatif SARA.", scoreWeight: 5 },
      { label: "E", content: "Membiarkannya saja dan menunggu admin grup menghapus pesan tersebut.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: Mudah",
    content:
      "Salah satu indikator moderasi beragama yang menjadi benteng pencegahan radikalisme bagi ASN adalah bersikap akomodatif terhadap budaya lokal. Makna penerapannya yang tepat adalah...",
    explanation:
      "Skor 5 (Opsi B) memahami keseimbangan moderasi: ramah dan menghormati tradisi lokal yang mempererat persaudaraan selama tidak bertentangan dengan hukum, ajaran pokok agama, dan nilai Pancasila.",
    options: [
      { label: "A", content: "Menolak seluruh tradisi daerah karena dianggap tidak sesuai dengan perkembangan zaman.", scoreWeight: 1 },
      { label: "B", content: "Menghargai dan hidup rukun bersama tradisi lokal masyarakat yang bernilai persatuan sepanjang tidak bertentangan dengan hukum dan ajaran pokok agama.", scoreWeight: 5 },
      { label: "C", content: "Mengharuskan semua daerah mengadopsi satu tradisi lokal terbesar saja.", scoreWeight: 2 },
      { label: "D", content: "Mengikuti tradisi lokal hanya jika berpotensi mendatangkan keuntungan finansial.", scoreWeight: 3 },
      { label: "E", content: "Menghormati tradisi lokal di ruang publik namun menghindari interaksi dengan warga setempat.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: Sedang",
    content:
      "Seorang rekan sekantor mengajak Anda menghadiri kajian tertutup di luar jam kerja yang secara terang-terangan menyebut sistem negara Pancasila harus diganti dengan sistem lain dan meminta Anda merahasiakannya dari atasan. Sikap Anda adalah...",
    explanation:
      "Skor 5 (Opsi A) teguh pada Empat Konsensus Negara, menolak dengan tegas namun santun, mengajak berdialog tentang sumpah setia ASN, serta melaporkan indikasi serius secara berjenjang ke pimpinan/unit pembinaan.",
    options: [
      { label: "A", content: "Menolak ajakan tersebut secara tegas dan santun, mengingatkan komitmen sumpah ASN terhadap Pancasila dan NKRI, serta melaporkan indikasi paparan paham anti-Pancasila secara berjenjang kepada pimpinan/unit pembinaan.", scoreWeight: 5 },
      { label: "B", content: "Menolak secara halus lalu memilih diam saja karena tidak ingin ikut campur urusan pribadi rekan.", scoreWeight: 3 },
      { label: "C", content: "Ikut datang sekali saja karena penasaran ingin tahu isi materinya.", scoreWeight: 1 },
      { label: "D", content: "Menolak tegas dan menyebarkan identitas rekan tersebut di media sosial agar masyarakat tahu.", scoreWeight: 2 },
      { label: "E", content: "Menolak ajakan dengan tegas dan mengajaknya berdiskusi terbuka tentang nilai kebangsaan tanpa melapor ke pimpinan.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: Sedang",
    content:
      "Anda melihat seorang pegawai baru mulai menutup diri dari rekan yang berbeda agama, menolak mengikuti upacara bendera dengan alasan ideologis, dan beberapa kali melabeli rekan lain secara merendahkan. Sebagai rekan senior di unit tersebut, tindakan konstruktif Anda adalah...",
    explanation:
      "Skor 5 (Opsi E) melakukan pendekatan persuasif-inklusif sekaligus koordinasi pembinaan berjenjang (tanpa mengucilkan yang justru bisa mendorongnya makin ekstrem).",
    options: [
      { label: "A", content: "Mengajak rekan lain mengucilkannya dari seluruh aktivitas kantor agar ia segera pindah unit.", scoreWeight: 1 },
      { label: "B", content: "Membiarkannya saja selama pekerjaan teknisnya di meja kerja selesai tepat waktu.", scoreWeight: 2 },
      { label: "C", content: "Menegurnya keras di depan seluruh pegawai saat apel pagi berlangsung.", scoreWeight: 3 },
      { label: "D", content: "Mengajaknya berdialog hangat secara pribadi tentang semangat kebersamaan di kantor.", scoreWeight: 4 },
      { label: "E", content: "Mendekatinya secara persuasif dan inklusif untuk berdialog mengenai komitmen kebangsaan ASN, sambil berkoordinasi secara objektif dengan pimpinan/kepegawaian untuk pembinaan wawasan kebangsaan.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: Sulit",
    content:
      "Di lingkungan tempat tinggal Anda, muncul selebaran anonim yang memprovokasi warga agar melakukan aksi kekerasan terhadap pembangunan fasilitas ibadah kelompok minoritas yang sebenarnya telah mengantongi izin resmi pemerintah daerah. Sikap paling tepat Anda sebagai warga sekaligus ASN adalah...",
    explanation:
      "Skor 5 (Opsi C) menjunjung tinggi anti-kekerasan, hukum, dan keselamatan publik: tidak ikut terpancing, segera berkoordinasi dengan pengurus RT/RW, FKUB, dan aparat berwenang (Polri) untuk pencegahan dini serta dialog damai.",
    options: [
      { label: "A", content: "Mengabaikan selebaran tersebut karena bukan urusan pekerjaan kantor.", scoreWeight: 2 },
      { label: "B", content: "Menghadapi sendiri kelompok penyebar selebaran dengan emosi agar mereka mundur.", scoreWeight: 1 },
      { label: "C", content: "Melaporkan keberadaan selebaran provokatif tersebut kepada pengurus lingkungan, FKUB, dan aparat kepolisian setempat, serta turut menenangkan warga agar penyelesaian berjalan damai sesuai hukum.", scoreWeight: 5 },
      { label: "D", content: "Memotret selebaran itu lalu mengunggahnya ke media sosial pribadi dengan keterangan panjang.", scoreWeight: 3 },
      { label: "E", content: "Menjelaskan kepada beberapa tetangga dekat bahwa fasilitas tersebut sudah memiliki izin resmi.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: Sulit",
    content:
      "Ketika Anda mengelola akun media sosial resmi instansi, beberapa akun anonim membanjiri kolom komentar dengan narasi kebencian, ajakan membangkang terhadap negara, serta tautan menuju saluran ekstremis. Tindakan pengelolaan ruang digital paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi B) proaktif menjaga keamanan ruang digital publik sesuai SOP: mendokumentasikan bukti, memoderasi/menyembunyikan komentar bermuatan ekstremisme/tautan berbahaya, dan melaporkannya ke pimpinan/instansi berwenang (Komdigi/Polri/BNPT).",
    options: [
      { label: "A", content: "Membiarkan komentar tersebut sebagai bentuk kebebasan berpendapat di ruang publik.", scoreWeight: 1 },
      { label: "B", content: "Mendokumentasikan bukti digital, menyembunyikan atau menghapus komentar berisi hasutan ekstremisme dan tautan berbahaya sesuai SOP moderasi, lalu melaporkannya melalui pimpinan kepada otoritas berwenang.", scoreWeight: 5 },
      { label: "C", content: "Berdebat panjang dengan akun-akun anonim tersebut menggunakan akun resmi instansi.", scoreWeight: 2 },
      { label: "D", content: "Menutup permanen seluruh kolom komentar akun instansi untuk semua konten pelayanan publik.", scoreWeight: 3 },
      { label: "E", content: "Langsung menghapus komentar tersebut tanpa mendokumentasikan maupun melaporkannya ke atasan.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: HOTS (Sangat Sulit)",
    content:
      "Sebagai panitia seleksi narasumber kegiatan pembinaan rohani di instansi, Anda menemukan rekam jejak digital salah satu calon narasumber yang pernah menyampaikan ceramah bermuatan intoleransi dan penolakan terhadap dasar negara, padahal ia diusulkan oleh tokoh internal yang cukup disegani. Keputusan paling tepat Anda adalah...",
    explanation:
      "Skor 5 (Opsi D) berani, objektif berbasis bukti, dan tetap beretika: menyajikan hasil rekam jejak faktual kepada tim panitia dan pimpinan, merekomendasikan penggantian dengan narasumber moderat yang berkomitmen kebangsaan, dan menjelaskannya secara santun kepada pengusul.",
    options: [
      { label: "A", content: "Tetap meloloskannya karena diusulkan tokoh senior dan berharap materinya kali ini tidak menyinggung negara.", scoreWeight: 1 },
      { label: "B", content: "Membatalkan seluruh kegiatan pembinaan rohani agar aman dari kontroversi.", scoreWeight: 2 },
      { label: "C", content: "Mencoret namanya diam-diam tanpa memberi penjelasan maupun bukti kepada panitia lain.", scoreWeight: 3 },
      { label: "D", content: "Menyajikan hasil verifikasi rekam jejak objektif dalam rapat panitia dan pimpinan, mengusulkan narasumber pengganti yang berwawasan moderat dan setia pada Pancasila, serta mengomunikasikannya secara santun kepada pengusul.", scoreWeight: 5 },
      { label: "E", content: "Tetap mengundangnya dengan syarat menandatangani surat pernyataan tidak membahas topik politik.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: HOTS (Sangat Sulit)",
    content:
      "Anda diminta pimpinan menyusun usulan program jangka panjang untuk mencegah paparan paham radikal di kalangan ASN muda yang baru bergabung di instansi Anda. Rancangan program paling komprehensif dan berdampak berkelanjutan adalah...",
    explanation:
      "Skor 5 (Opsi A) memadukan pendekatan preventif, partisipatif, dan struktural: ruang dialog moderasi terbuka, penguatan literasi digital kritis (anti-hoaks/ekstremisme), kolaborasi lintas latar belakang dalam kerja nyata, serta mekanisme deteksi dini yang ramah pembinaan.",
    options: [
      { label: "A", content: "Merancang program terpadu berisi ruang dialog moderasi kebangsaan yang partisipatif, pelatihan literasi digital kritis menangkal propaganda ekstremis, proyek kolaborasi lintas latar belakang, dan kanal konsultasi/deteksi dini yang pembinaannya humanis.", scoreWeight: 5 },
      { label: "B", content: "Mewajibkan seluruh ASN muda menyerahkan kata sandi akun media sosial pribadinya kepada bagian kepegawaian.", scoreWeight: 1 },
      { label: "C", content: "Mengadakan seminar wawasan kebangsaan satu arah satu kali setahun saat hari kemerdekaan saja.", scoreWeight: 3 },
      { label: "D", content: "Membagikan buku pedoman Empat Konsensus Negara dalam bentuk PDF kepada seluruh pegawai baru.", scoreWeight: 4 },
      { label: "E", content: "Melarang seluruh kegiatan diskusi keagamaan dan komunitas hobi di lingkungan kantor.", scoreWeight: 2 },
    ],
  },
];
