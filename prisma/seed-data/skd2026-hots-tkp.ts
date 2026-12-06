import type { QuestionSeed } from "./skd-questions";

/**
 * 45 Soal TKP HOTS Ekstrem SKD CPNS 2026 (KepmenPANRB 674/2026):
 * - Pelayanan Publik (7 soal)
 * - Jejaring Kerja (7 soal)
 * - Sosial Budaya (7 soal)
 * - Adaptasi terhadap Perkembangan TIK (9 soal)
 * - Profesionalisme (7 soal)
 * - Anti Radikalisme (8 soal)
 * Seluruh opsi bernada profesional; pembeda skor 5 vs 4 terletak pada solusi sistemik, kepatuhan hukum, dan keseimbangan etis.
 */
export const skd2026HotsTkpQuestions: QuestionSeed[] = [
  // ================= 1. PELAYANAN PUBLIK (7 SOAL) =================
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: HOTS Ekstrem",
    content:
      "Saat bertugas di loket verifikasi bantuan sosial darurat, Anda mendapati seorang ibu tunggal membawa surat keterangan domisili yang format stempelnya belum mengikuti blangko terbaru dari kelurahan, padahal batas akhir pengajuan hari itu tinggal 30 menit dan rumah beliau berjarak dua jam perjalanan. Di sisi lain, sistem audit mewajibkan keabsahan verifikasi kelurahan. Sikap paling tepat Anda adalah...",
    explanation:
      "Skor 5 (Opsi C) menggabungkan empati pelayanan maksimal dengan kepatuhan audit: langsung menghubungi operator resmi kelurahan untuk konfirmasi/pengiriman surat elektronik tersertifikasi agar hak warga tetap terpenuhi tanpa melanggar syarat verifikasi. Opsi D (skor 4) ramah namun tetap membuat warga gagal hari itu.",
    options: [
      { label: "A", content: "Langsung meloloskan berkas tersebut tanpa konfirmasi kelurahan demi alasan kemanusiaan karena kesalahan berasal dari pihak kelurahan.", scoreWeight: 1 },
      { label: "B", content: "Menolak berkas secara tegas sesuai daftar periksa SOP dan meminta pemohon mengajukan kembali pada gelombang bulan berikutnya.", scoreWeight: 2 },
      { label: "C", content: "Membantu menghubungi petugas kelurahan melalui saluran resmi kantor untuk meminta penerbitan salinan digital berstempel terbaru yang sah secara audit, sehingga berkas ibu tersebut tetap dapat diproses sebelum tenggat.", scoreWeight: 5 },
      { label: "D", content: "Menjelaskan kekurangan blangko dengan sangat empatik lalu memberi catatan tertulis agar petugas kelurahan segera memperbaikinya besok pagi.", scoreWeight: 4 },
      { label: "E", content: "Menerima berkas sementara di luar sistem lalu menjanjikan akan memasukkannya jika kuota anggaran masih tersisa minggu depan.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: HOTS Ekstrem",
    content:
      "Dua minggu setelah portal perizinan baru diluncurkan, jumlah pengajuan daring meningkat tajam namun 38% berkas ditolak otomatis oleh sistem akibat warga keliru memahami istilah teknis pada formulir. Atasan menganggap hal itu wajar sebagai proses adaptasi warga. Sebagai penanggung jawab operasional layanan, langkah terbaik Anda adalah...",
    explanation:
      "Skor 5 (Opsi A) menyelesaikan akar masalah secara sistemik dan berbasis data: memetakan titik kesalahan terbanyak, mengusulkan penyederhanaan bahasa formulir plus panduan contoh isian visual, serta membuka pendampingan sementara. Opsi E (skor 4) hanya menambal lewat FAQ tanpa menyederhanakan formulir sumber masalah.",
    options: [
      { label: "A", content: "Menganalisis kolom formulir dengan tingkat penolakan tertinggi, mengusulkan revisi redaksi ke bahasa sehari-hari beserta contoh pengisian langsung di portal, dan menyiapkan layanan pendampingan sementara.", scoreWeight: 5 },
      { label: "B", content: "Menunggu satu bulan lagi sesuai arahan atasan sambil memantau apakah warga mulai terbiasa dengan istilah teknis tersebut.", scoreWeight: 2 },
      { label: "C", content: "Menonaktifkan validasi otomatis sistem agar seluruh permohonan masuk terlebih dahulu tanpa penolakan.", scoreWeight: 1 },
      { label: "D", content: "Mengirimkan pemberitahuan otomatis berisi pasal regulasi yang dilanggar kepada setiap pemohon yang berkasnya ditolak.", scoreWeight: 3 },
      { label: "E", content: "Menambahkan halaman tanya jawab (FAQ) di situs web instansi agar pemohon dapat membaca definisi istilah teknis sebelum mengisi.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: HOTS Ekstrem",
    content:
      "Seorang warga merekam proses pelayanan Anda di loket menggunakan ponsel sambil berbicara keras menuduh kantor lamban, padahal keterlambatan terjadi karena pemohon tersebut belum melampirkan surat rekomendasi wajib dari dinas teknis lain. Pengunjung lain di ruang tunggu mulai ikut merekam. Sikap paling tepat Anda adalah...",
    explanation:
      "Skor 5 (Opsi D) menjaga ketenangan profesional, tidak terpancing emosional atau melarang perekaman secara represif, menjelaskan secara transparan syarat yang kurang beserta alur percepatan resmi, dan mengajak ke meja konsultasi agar antrean lain tidak terganggu. Opsi B (skor 4) tenang tetapi kurang proaktif menawarkan solusi alur.",
    options: [
      { label: "A", content: "Meminta petugas keamanan segera menyita ponsel warga tersebut karena merekam tanpa izin di ruang pelayanan.", scoreWeight: 1 },
      { label: "B", content: "Tetap tenang dan menunjukkan daftar persyaratan resmi di papan informasi agar warga lain melihat bahwa kesalahan bukan di pihak loket.", scoreWeight: 4 },
      { label: "C", content: "Menghentikan pelayanan sementara di loket tersebut hingga warga berhenti merekam dan meredakan emosinya.", scoreWeight: 2 },
      { label: "D", content: "Tetap ramah dan tenang, menjelaskan secara jernih syarat rekomendasi yang belum lengkap beserta cara tercepat mengurusnya, serta mengundang beliau berdiskusi di meja konsultasi agar antrean warga lain tetap lancar.", scoreWeight: 5 },
      { label: "E", content: "Menyerahkan penjelasan sepenuhnya kepada supervisor jaga lalu melanjutkan memanggil nomor antrean berikutnya.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: HOTS Ekstrem",
    content:
      "Di kantor pelayanan terpadu, Anda menemukan seorang rekan senior kerap membantu mempercepat penerbitan dokumen warga yang datang melalui 'jalur titipan' kenalan pribadinya tanpa menerima imbalan uang, dengan alasan sekadar menolong teman. Dampak yang terjadi adalah waktu tunggu pemohon reguler bertambah 45 menit. Langkah Anda adalah...",
    explanation:
      "Skor 5 (Opsi B) tegas membela prinsip keadilan akses publik (tanpa imbalan pun, memotong antrean tetap maladministrasi & diskriminasi layanan): berdialog santun berbasis data keterlambatan antrean reguler dan mengusulkan sistem antrean terintegrasi yang menutup celah bypass manual. Opsi E (skor 4) berbicara personal tetapi belum menutup celah sistemik.",
    options: [
      { label: "A", content: "Membiarkannya karena tidak ada unsur suap atau pungutan uang sehingga bukan termasuk pelanggaran berat.", scoreWeight: 1 },
      { label: "B", content: "Mengajak rekan tersebut berdiskusi secara santun dengan menunjukkan dampak keterlambatan bagi warga reguler, lalu bersama pimpinan menertibkan alur verifikasi berbasis antrean sistem agar seluruh pemohon diperlakukan setara.", scoreWeight: 5 },
      { label: "C", content: "Ikut membantu mempercepat berkas warga reguler dengan lembur agar keterlambatan akibat jalur titipan tidak terasa.", scoreWeight: 3 },
      { label: "D", content: "Menegurnya secara terbuka di depan ruang tunggu agar pemohon lain mengetahui bahwa praktik tersebut dilarang.", scoreWeight: 2 },
      { label: "E", content: "Menyampaikan secara pribadi kepada rekan senior tersebut bahwa praktik mendahulukan kenalan sebaiknya dikurangi saat antrean sedang padat.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: HOTS Ekstrem",
    content:
      "Unit Anda mendapat target efisiensi anggaran sehingga jam operasional mobil layanan keliling ke desa terpencil diusulkan dipotong separuh. Padahal, dari survei lapangan Anda mengetahui 70% warga desa tersebut tidak memiliki transportasi umum ke pusat kabupaten. Sikap paling proaktif dan berorientasi layanan adalah...",
    explanation:
      "Skor 5 (Opsi E) menjaga akses kelompok rentan secara cerdas di tengah keterbatasan anggaran lewat data dan kolaborasi lokal (penjadwalan klaster efektif + sinergi perangkat desa untuk praverifikasi berkas) sehingga biaya turun tanpa mengorbankan jangkauan warga. Opsi C (skor 4) berusaha melobi anggaran tetapi kurang menghadirkan inovasi efisiensi.",
    options: [
      { label: "A", content: "Menyetujui pemotongan jadwal sepenuhnya lalu meminta warga desa mengurus dokumen secara daring melalui ponsel masing-masing.", scoreWeight: 1 },
      { label: "B", content: "Menolak seluruh kebijakan efisiensi anggaran dan tetap memberangkatkan mobil keliling seperti biasa hingga anggaran habis di tengah tahun.", scoreWeight: 2 },
      { label: "C", content: "Mengajukan surat keberatan resmi disertai data ketiadaan transportasi umum agar anggaran mobil keliling dipertahankan utuh.", scoreWeight: 4 },
      { label: "D", content: "Memfokuskan layanan keliling hanya pada desa dengan jumlah penduduk terbesar agar target jumlah berkas tetap tercapai.", scoreWeight: 3 },
      { label: "E", content: "Menyusun skema rute klaster terpadu bersama perangkat desa untuk praverifikasi berkas sebelum jadwal kunjungan, sehingga efisiensi bahan bakar tercapai tanpa mengurangi akses layanan warga terpencil.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: HOTS Ekstrem",
    content:
      "Anda mendapati kesalahan redaksi pada surat keputusan layanan yang sudah terlanjur dikirim ke seorang warga dan berpotensi menghambat pencairan hak manfaatnya di bank mitra. Kesalahan itu dilakukan oleh petugas shift sebelumnya yang sedang cuti. Tindakan terbaik Anda adalah...",
    explanation:
      "Skor 5 (Opsi A) mengambil tanggung jawab institusional tanpa saling menyalahkan, langsung menerbitkan ralat resmi sesuai prosedur, menginformasikan warga secara proaktif sekaligus berkoordinasi dengan bank mitra agar pencairan tidak tertunda. Opsi D (skor 4) memperbaiki dokumen tetapi masih menunggu warga datang kembali.",
    options: [
      { label: "A", content: "Segera memproses penerbitan surat ralat resmi sesuai prosedur, menghubungi warga secara proaktif untuk penyampaian dokumen perbaikan, dan mengonfirmasi ke bank mitra agar hak warga tidak tertunda.", scoreWeight: 5 },
      { label: "B", content: "Menunggu petugas shift sebelumnya kembali dari cuti agar ia sendiri yang bertanggung jawab meralat kesalahannya.", scoreWeight: 1 },
      { label: "C", content: "Menunggu sampai warga melaporkan kendala dari bank terlebih dahulu karena kemungkinan pihak bank tidak menyadari kesalahan redaksi tersebut.", scoreWeight: 2 },
      { label: "D", content: "Menyiapkan surat ralat di meja layanan dan mengirimkan pesan singkat agar warga segera datang mengambilnya kembali.", scoreWeight: 4 },
      { label: "E", content: "Mencatat kesalahan tersebut dalam buku evaluasi shift untuk dibahas pada rapat koordinasi pekan depan.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-pelayanan-publik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Pelayanan Publik • Level: HOTS Ekstrem",
    content:
      "Saat survei Indeks Kepuasan Masyarakat (IKM) berjalan, seorang rekan menyarankan agar tautan kuesioner hanya dibagikan kepada warga yang urusannya cepat selesai dan tampak tersenyum, supaya nilai IKM unit melampaui target 90. Tanggapan Anda adalah...",
    explanation:
      "Skor 5 (Opsi C) menolak manipulasi sampel survei secara tegas, menjaga objektivitas IKM bagi semua pemohon (termasuk yang mengalami kendala), serta memanfaatkan kritik warga sebagai dasar perbaikan nyata mutu layanan. Opsi B (skor 4) menolak namun kurang aktif memanfaatkan umpan balik negatif sebagai perbaikan.",
    options: [
      { label: "A", content: "Menyetujui usulan tersebut pada minggu terakhir survei saja agar kinerja unit tidak terkena teguran pimpinan.", scoreWeight: 1 },
      { label: "B", content: "Menolak usulan tersebut dan tetap membagikan tautan survei secara acak kepada seluruh pengunjung yang selesai dilayani.", scoreWeight: 4 },
      { label: "C", content: "Menolak seleksi responden secara tegas, memastikan seluruh warga termasuk yang berkasnya terkendala memperoleh akses survei secara adil, dan menjadikan masukan kritis sebagai bahan evaluasi perbaikan layanan.", scoreWeight: 5 },
      { label: "D", content: "Membiarkan rekan tersebut melakukannya di loketnya sementara saya tetap membagikan survei secara terbuka di loket saya.", scoreWeight: 2 },
      { label: "E", content: "Menempatkan kode QR survei di sudut ruang tunggu tanpa mengarahkan warga agar tidak terkesan memengaruhi hasil.", scoreWeight: 3 },
    ],
  },

  // ================= 2. JEJARING KERJA (7 SOAL) =================
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: HOTS Ekstrem",
    content:
      "Proyek integrasi data stunting lintas dinas macet tiga minggu karena Dinas Kesehatan dan Dinas Sosial saling menunggu penyerahan data awal akibat kekhawatiran privasi dan ego sektoral. Anda ditunjuk sebagai penghubung teknis dari Bappeda. Langkah paling strategis membangun jejaring kerja efektif adalah...",
    explanation:
      "Skor 5 (Opsi D) mengurai kebuntuan secara substantif dengan menyusun kerangka berbagi data bersama (perjanjian pertukaran data aman & pembagian peran jelas) lalu memfasilitasi pertemuan teknis langsung agar kedua dinas merasa terlindungi dan setara. Opsi B (skor 4) mengadakan rapat tetapi belum membawa solusi atas kekhawatiran privasi.",
    options: [
      { label: "A", content: "Melaporkan kedua dinas tersebut kepada kepala daerah agar diberikan teguran tertulis karena menghambat target Bappeda.", scoreWeight: 2 },
      { label: "B", content: "Mengundang kedua dinas dalam rapat koordinasi formal dan meminta masing-masing menyampaikan komitmen jadwal serah terima data.", scoreWeight: 4 },
      { label: "C", content: "Menyusun laporan integrasi menggunakan data sekunder tahun sebelumnya saja agar target laporan Bappeda tetap selesai tepat waktu.", scoreWeight: 1 },
      { label: "D", content: "Merancang draf protokol pertukaran data terbatas yang memenuhi perlindungan privasi, lalu memfasilitasi pertemuan teknis kedua dinas untuk menyepakati peran, keamanan data, dan manfaat bersama.", scoreWeight: 5 },
      { label: "E", content: "Menghubungi staf teknis masing-masing dinas secara informal agar bersedia mengirimkan file data sementara di luar surat resmi.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: HOTS Ekstrem",
    content:
      "Dalam tim penyusun kebijakan lintas unit, seorang anggota dari divisi hukum menyampaikan kritik sangat tajam terhadap rancangan alur digital yang Anda susun selama dua minggu karena dianggap berisiko melanggar aturan kearsipan. Nada bicaranya cukup kaku di hadapan peserta rapat. Sikap kolaboratif paling matang adalah...",
    explanation:
      "Skor 5 (Opsi B) memisahkan kritik substantif dari ego personal: mengapresiasi masukan hukum sebagai pengaman kebijakan, menggali pasal spesifik yang perlu disesuaikan, dan mengajak kolaborasi langsung merevisi rancangan agar kuat secara teknis sekaligus patuh regulasi. Opsi A (skor 4) terbuka tetapi belum langsung membangun kerja bareng revisi.",
    options: [
      { label: "A", content: "Mendengarkan seluruh kritik tanpa menyela lalu mencatatnya untuk dipelajari sendiri setelah rapat berakhir.", scoreWeight: 4 },
      { label: "B", content: "Mengapresiasi masukan kritis tersebut karena menyelamatkan rancangan dari risiko hukum, menanyakan detail pasal yang harus disesuaikan, dan mengajak diskusi teknis bersama untuk menyempurnakan alur.", scoreWeight: 5 },
      { label: "C", content: "Mempertahankan rancangan awal dengan menekankan bahwa inovasi digital tidak seharusnya terhambat tafsir aturan lama.", scoreWeight: 1 },
      { label: "D", content: "Menyerahkan penyusunan ulang alur sepenuhnya kepada divisi hukum agar tidak terjadi perbedaan pandangan lagi.", scoreWeight: 2 },
      { label: "E", content: "Meminta pimpinan rapat menengahi dan menunda pembahasan hingga divisi hukum menyerahkan surat telaah tertulis.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: HOTS Ekstrem",
    content:
      "Instansi Anda bermitra dengan perguruan tinggi negeri dan organisasi masyarakat sipil dalam program literasi desa. Di tengah jalan, kedua mitra berselisih mengenai metode evaluasi: kampus menuntut survei akademik panjang, sedangkan komunitas lokal menginginkan forum warga sederhana. Sebagai koordinator program, sikap Anda adalah...",
    explanation:
      "Skor 5 (Opsi E) memadukan kekuatan kedua mitra menjadi metode hibrida (survei ringkas terukur + diskusi warga partisipatif) sehingga validitas ilmiah kampus dan keterlibatan masyarakat sipil sama-sama tercapai. Opsi C (skor 4) memilih jalan tengah via voting tetapi belum merancang sintesis yang saling melengkapi.",
    options: [
      { label: "A", content: "Memilih metode perguruan tinggi sepenuhnya karena dasar akademiknya lebih mudah dipertanggungjawabkan dalam laporan audit.", scoreWeight: 3 },
      { label: "B", content: "Menghentikan kemitraan dengan pihak yang tidak bersedia mengikuti format standar evaluasi instansi.", scoreWeight: 1 },
      { label: "C", content: "Meminta kedua mitra melakukan pemungutan suara dan mengikuti opsi yang didukung mayoritas panitia.", scoreWeight: 4 },
      { label: "D", content: "Membiarkan masing-masing mitra menjalankan evaluasinya secara terpisah tanpa perlu disatukan dalam laporan akhir.", scoreWeight: 2 },
      { label: "E", content: "Memfasilitasi penyusunan metode evaluasi gabungan yang memadukan indikator ringkas terukur bagi akurasi akademik dan forum dialog warga yang mudah diikuti masyarakat desa.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: HOTS Ekstrem",
    content:
      "Anda baru saja dipindahkan ke unit kerja baru yang anggota timnya sudah sangat solid namun cenderung tertutup terhadap metode kerja baru. Pada pekan pertama, usulan Anda mengenai pencatatan dokumen berbasis folder bersama kurang mendapat respons dalam rapat. Langkah paling efektif membangun kepercayaan dan jejaring internal adalah...",
    explanation:
      "Skor 5 (Opsi A) membangun kepercayaan dulu lewat mendengarkan praktik kerja eksisting, ikut menuntaskan pekerjaan prioritas tim, lalu membuktikan manfaat metode baru secara bertahap tanpa terkesan menggurui. Opsi D (skor 4) baik dalam komunikasi tetapi belum mendemonstrasikan nilai nyata di alur kerja mereka.",
    options: [
      { label: "A", content: "Mempelajari alur kerja yang sudah berjalan dengan rendah hati, berkontribusi aktif pada target tim saat ini, lalu mendemonstrasikan secara konkret bagaimana folder bersama mempermudah tugas yang paling sering memakan waktu mereka.", scoreWeight: 5 },
      { label: "B", content: "Meminta kepala unit menerbitkan instruksi wajib agar seluruh anggota tim segera beralih ke metode folder bersama.", scoreWeight: 2 },
      { label: "C", content: "Bekerja secara mandiri dengan sistem saya sendiri sambil berharap rekan lain kelak ikut menirunya.", scoreWeight: 3 },
      { label: "D", content: "Mengajak seluruh anggota tim makan siang bersama lalu kembali memaparkan keunggulan metode pencatatan baru secara lebih detail.", scoreWeight: 4 },
      { label: "E", content: "Mengurungkan seluruh ide perbaikan dan cukup mengikuti pola lama sepenuhnya agar diterima oleh rekan senior.", scoreWeight: 1 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: HOTS Ekstrem",
    content:
      "Seorang rekan dari kementerian mitra yang pernah sangat membantu proyek Anda tahun lalu menghubungi secara pribadi dan menanyakan bocoran poin evaluasi kinerja unitnya sebelum pengumuman resmi diterbitkan pekan depan. Bagaimana Anda menjaga jejaring kerja sekaligus etika profesi?",
    explanation:
      "Skor 5 (Opsi C) menjaga hubungan baik tanpa mengorbankan kerahasiaan jabatan: menolak halus dan tegas atas permintaan data belum rilis, lalu menawarkan dukungan yang sah berupa sesi pendampingan interpretasi indikator begitu hasil resmi diumumkan. Opsi B (skor 4) menolak tegas tetapi kurang mempertahankan kolaborasi konstruktif.",
    options: [
      { label: "A", content: "Memberikan gambaran garis besar nilainya secara lisan tanpa mengirimkan dokumen tertulis agar hubungan kemitraan tetap terjaga.", scoreWeight: 1 },
      { label: "B", content: "Menolak permintaan tersebut secara singkat dengan menjelaskan bahwa dokumen evaluasi bersifat rahasia hingga tanggal pengumuman.", scoreWeight: 4 },
      { label: "C", content: "Menolak dengan santun dan transparan sesuai aturan kerahasiaan data sebelum rilis resmi, sekaligus menawarkan kesiapan berdiskusi membahas tindak lanjut perbaikan segera setelah hasil diumumkan.", scoreWeight: 5 },
      { label: "D", content: "Tidak membalas pesannya hingga pengumuman resmi diterbitkan pekan depan agar tidak menimbulkan suasana canggung.", scoreWeight: 2 },
      { label: "E", content: "Mengarahkannya untuk menghubungi langsung ketua tim penilai apabila memang membutuhkan informasi lebih awal.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: HOTS Ekstrem",
    content:
      "Salah satu anggota tim lintas bagian mengalami musibah keluarga mendadak dua hari sebelum tenggat penyerahan laporan gabungan, sementara porsi datanya masih baru rampung 60%. Anggota lain mengeluh beban kerja mereka sendiri sudah penuh. Sebagai anggota tim, sikap terbaik Anda adalah...",
    explanation:
      "Skor 5 (Opsi D) menunjukkan empati nyata sekaligus manajemen kolaborasi terstruktur: berkoordinasi dengan koordinator untuk memetakan sisa 40% pekerjaan dan membagi porsinya secara proporsional dengan kesediaan ikut mengambil bagian prioritas agar laporan selesai tepat waktu. Opsi A (skor 4) sangat sukarela tetapi mengambil semua sendirian berisiko menurunkan kualitas dan kurang melibatkan sinergi tim.",
    options: [
      { label: "A", content: "Langsung mengambil alih seluruh sisa 40% pekerjaan sendirian dan mengerjakannya lembur agar rekan lain tidak terbebani.", scoreWeight: 4 },
      { label: "B", content: "Mengusulkan penundaan tenggat laporan kepada pimpinan sampai rekan yang terkena musibah kembali bekerja.", scoreWeight: 2 },
      { label: "C", content: "Menyerahkan laporan apa adanya dengan catatan bahwa 40% bagian tersebut belum selesai karena kendala personal anggota.", scoreWeight: 1 },
      { label: "D", content: "Menyampaikan empati kepada rekan yang berduka, lalu berkoordinasi dengan ketua tim untuk memecah sisa 40% tugas secara proporsional dan menyatakan siap mengawal bagian yang paling krusial bersama tim.", scoreWeight: 5 },
      { label: "E", content: "Meminta rekan yang terkena musibah tetap mengirimkan rangkuman datanya dari rumah agar tim tinggal menyalinnya.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-jejaring-kerja",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Jejaring Kerja • Level: HOTS Ekstrem",
    content:
      "Dalam rapat evaluasi proyek bersama, atasan memuji secara khusus inovasi dasbor pelaporan yang sebenarnya Anda bangun bersama dua rekan dari unit IT yang tidak diundang dalam rapat tersebut. Sikap Anda yang paling menjaga kekuatan jejaring kerja jangka panjang adalah...",
    explanation:
      "Skor 5 (Opsi B) mempraktikkan apresiasi kolaboratif secara terbuka: langsung menyebut kontribusi nyata kedua rekan unit IT di forum rapat, mengusulkan pelibatan mereka pada tahap pengembangan berikutnya, dan menyampaikan apresiasi secara langsung kepada mereka. Opsi E (skor 4) mengakui kontribusi namun kurang mendorong pelibatan berkelanjutan.",
    options: [
      { label: "A", content: "Menerima pujian tersebut dengan ramah lalu mengirimkan ucapan terima kasih pribadi kepada rekan unit IT melalui pesan singkat.", scoreWeight: 3 },
      { label: "B", content: "Mengucapkan terima kasih sambil menyampaikan secara terbuka di rapat bahwa keberhasilan dasbor tersebut adalah hasil kolaborasi bersama dua rekan unit IT, serta mengusulkan pelibatan mereka pada tahap lanjutan.", scoreWeight: 5 },
      { label: "C", content: "Menolak pujian atasan dan menyatakan bahwa seluruh keberhasilan sepenuhnya merupakan kerja unit IT.", scoreWeight: 2 },
      { label: "D", content: "Fokus memaparkan rencana pengembangan berikutnya tanpa menyinggung pembagian peran agar rapat berjalan ringkas.", scoreWeight: 1 },
      { label: "E", content: "Menyebutkan secara singkat di akhir rapat bahwa unit IT juga turut membantu teknis pembuatan dasbor tersebut.", scoreWeight: 4 },
    ],
  },

  // ================= 3. SOSIAL BUDAYA (7 SOAL) =================
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: HOTS Ekstrem",
    content:
      "Anda ditugaskan memimpin sosialisasi program kesehatan reproduksi dan imunisasi di sebuah wilayah adat yang masyarakatnya sangat menghormati tetua kampung serta masih ragu terhadap petugas luar karena pengalaman komunikasi yang kurang santun di masa lalu. Pendekatan sosial budaya paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi C) menerapkan kepekaan budaya (cultural humility) sekaligus akurasi program: menemui tetua adat terlebih dahulu dengan tata krama setempat, mendengarkan kekhawatiran warga, dan menyusun penyampaian materi kesehatan bersama tokoh lokal dalam bahasa yang akrab tanpa memaksakan pendekatan sepihak. Opsi B (skor 4) sopan tetapi belum melibatkan tokoh adat dalam desain komunikasi.",
    options: [
      { label: "A", content: "Langsung menggelar penyuluhan terbuka di balai desa dengan menampilkan data statistik medis nasional agar warga percaya secara ilmiah.", scoreWeight: 2 },
      { label: "B", content: "Meminta izin formal terlebih dahulu kepada kepala desa sebelum membagikan pamflet imunisasi dari rumah ke rumah.", scoreWeight: 4 },
      { label: "C", content: "Bersilaturahmi lebih dulu kepada tetua adat dan tokoh setempat dengan menghormati tata krama lokal, mendengarkan kekhawatiran warga, lalu merancang dialog kesehatan bersama mereka dalam bahasa yang mudah dipahami.", scoreWeight: 5 },
      { label: "D", content: "Mewajibkan keikutsertaan imunisasi sebagai syarat administratif pengurusan bantuan sosial agar target cakupan cepat tercapai.", scoreWeight: 1 },
      { label: "E", content: "Menyerahkan seluruh materi penyuluhan kepada bidan desa setempat saja agar tidak terjadi kesalahpahaman budaya.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: HOTS Ekstrem",
    content:
      "Di ruang kerja yang terdiri dari pegawai lintas daerah dan keyakinan, seorang rekan sering melontarkan candaan berbasis stereotip asal daerah terhadap seorang CPNS baru. Rekan-rekan lain ikut tertawa karena menganggapnya sekadar keakraban, namun Anda melihat CPNS baru tersebut tampak tidak nyaman dan mulai menarik diri. Sikap Anda adalah...",
    explanation:
      "Skor 5 (Opsi A) melindungi inklusivitas psikologis tanpa mempermalukan siapa pun: mendampingi CPNS baru, lalu berbicara secara pribadi dan empatik dengan rekan yang melontarkan candaan bahwa stereotip etnis bisa melukai dan merusak kekompakan tim, sekaligus meneladankan interaksi saling menghargai. Opsi E (skor 4) meredakan suasana sesaat tetapi tidak menyentuh akar kebiasaan stereotip.",
    options: [
      { label: "A", content: "Menunjukkan dukungan kepada CPNS baru agar merasa diterima, lalu mengajak rekan tersebut berbicara empat mata secara santun bahwa candaan stereotip daerah dapat melukai perasaan dan mengganggu kenyamanan tim.", scoreWeight: 5 },
      { label: "B", content: "Membiarkannya karena candaan antardaerah merupakan hal biasa di kantor dan CPNS baru perlu belajar beradaptasi.", scoreWeight: 1 },
      { label: "C", content: "Menegur rekan tersebut dengan nada keras di depan seluruh ruangan agar tidak ada lagi yang berani bercanda serupa.", scoreWeight: 2 },
      { label: "D", content: "Menyarankan CPNS baru untuk membalas dengan candaan serupa agar suasana terasa cair dan setara.", scoreWeight: 3 },
      { label: "E", content: "Mengalihkan topik pembicaraan setiap kali candaan stereotip daerah mulai muncul di ruang kerja.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: HOTS Ekstrem",
    content:
      "Menjelang hari besar keagamaan salah satu agama minoritas di kantor, jadwal rapat evaluasi tahunan yang sangat krusial ternyata ditetapkan tepat pada hari libur fakultatif perayaan tersebut karena mayoritas panitia tidak menyadarinya. Sebagai salah satu koordinator acara, tindakan Anda adalah...",
    explanation:
      "Skor 5 (Opsi D) proaktif menjaga kesetaraan hak beribadah lintas agama: segera mengusulkan penjadwalan ulang yang tidak berbenturan dengan hari raya rekan beragama minoritas (atau bila tenggat nasional tak tergoyahkan, menyediakan skema partisipasi alternatif/wakil tanpa mengurangi hak cuti ibadahnya). Opsi B (skor 4) memberi izin namun tetap membiarkan rekan tersebut kehilangan hak ikut rapat strategis padahal jadwal masih mungkin disesuaikan.",
    options: [
      { label: "A", content: "Tetap mempertahankan jadwal karena keputusan sudah ditetapkan mayoritas panitia dan ruang rapat sudah dipesan.", scoreWeight: 1 },
      { label: "B", content: "Memperbolehkan rekan yang merayakan untuk tidak hadir rapat tanpa sanksi, lalu mengirimkan notulen rapat keesokan harinya.", scoreWeight: 4 },
      { label: "C", content: "Menunggu apakah rekan yang bersangkutan mengajukan keberatan resmi sebelum mempertimbangkan perubahan jadwal.", scoreWeight: 2 },
      { label: "D", content: "Segera berkoordinasi dengan pimpinan dan panitia untuk menggeser tanggal rapat agar tidak berbenturan dengan hari besar keagamaan rekan tersebut, sehingga seluruh pegawai dapat beribadah tenang sekaligus hadir penuh.", scoreWeight: 5 },
      { label: "E", content: "Menawarkan rekan tersebut mengikuti rapat secara daring singkat di sela-sela waktu perayaan keluarganya.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: HOTS Ekstrem",
    content:
      "Sebagai pendatang baru yang ditugaskan di kantor cabang luar pulau, Anda melihat kebiasaan masyarakat setempat memulai diskusi musyawarah dengan bincang santai dan minum kopi selama 20 menit sebelum masuk agenda inti, berbeda dengan budaya kerja cepat yang biasa Anda jalani di kota asal. Sikap adaptif paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi B) menghargai kearifan lokal sebagai jembatan kepercayaan sekaligus tetap menjaga efektivitas agenda: berpartisipasi hangat dalam interaksi pembuka sambil mengelola alokasi waktu agar substansi layanan tetap tercapai tepat waktu. Opsi C (skor 4) menghargai budaya tetapi kurang menata manajemen waktu agenda inti.",
    options: [
      { label: "A", content: "Meminta forum langsung masuk ke agenda utama sejak menit pertama demi menghemat waktu dan mengubah kebiasaan lama.", scoreWeight: 1 },
      { label: "B", content: "Menghargai dan mengikuti tradisi silaturahmi pembuka dengan hangat untuk membangun kepercayaan warga, sambil merancang alokasi waktu agenda inti agar tujuan layanan tetap tercapai efektif.", scoreWeight: 5 },
      { label: "C", content: "Mengikuti sepenuhnya seluruh ritme bincang santai warga meskipun sebagian poin agenda resmi terpaksa ditunda ke minggu depan.", scoreWeight: 4 },
      { label: "D", content: "Datang 20 menit lebih lambat dari undangan agar langsung bertepatan dengan dimulainya pembahasan materi pokok.", scoreWeight: 2 },
      { label: "E", content: "Menghadiri pembukaan secara singkat lalu meminta staf lokal memimpin sisa percakapan awal sebelum saya memaparkan materi.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: HOTS Ekstrem",
    content:
      "Dalam penyelenggaraan festival kuliner UMKM binaan dinas, terjadi perdebatan di panitia antara kelompok yang ingin seluruh stan menggunakan label halal seragam dan kelompok pedagang tradisional non-halal yang juga merupakan binaan sah dinas. Solusi inklusif paling bijak sebagai koordinator adalah...",
    explanation:
      "Skor 5 (Opsi E) melindungi hak seluruh pelaku UMKM binaan sekaligus kenyamanan konsumen lintas keyakinan melalui transparansi informasi dan penataan zona yang jelas, tertib, serta saling menghormati. Opsi A (skor 4) memberi label namun kurang menata zonasi nyaman yang mencegah kesalahpahaman di lapangan.",
    options: [
      { label: "A", content: "Memperbolehkan semua pedagang berjualan di lokasi acak selama masing-masing menempelkan tulisan keterangan bahan pada daftar menu.", scoreWeight: 4 },
      { label: "B", content: "Melarang pedagang kuliner non-halal ikut serta dalam festival agar seluruh pengunjung merasa seragam tanpa perlu penandaan.", scoreWeight: 1 },
      { label: "C", content: "Menghapus seluruh penandaan halal maupun non-halal karena festival ini merupakan acara umum pemerintah daerah.", scoreWeight: 2 },
      { label: "D", content: "Mengadakan dua acara terpisah di bulan berbeda meskipun anggaran kegiatan dinas menjadi membengkak.", scoreWeight: 3 },
      { label: "E", content: "Menata zonasi stan yang jelas dan transparan disertai penandaan informasi halal dan non-halal secara tertib sehingga seluruh pelaku UMKM binaan terfasilitasi adil dan setiap pengunjung merasa aman serta dihormati.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: HOTS Ekstrem",
    content:
      "Sebuah desa mengalami ketegangan antara penduduk asli dan warga pendatang terkait pembagian jadwal penggunaan balai desa untuk kegiatan kesenian tradisional dan kegiatan olahraga pemuda. Anda sebagai fasilitator kecamatan diminta membantu menengahi. Langkah Anda adalah...",
    explanation:
      "Skor 5 (Opsi C) mengedepankan dialog setara, transparansi jadwal bersama, dan kegiatan kolaboratif lintas kelompok agar fasilitas publik menjadi ruang pemersatu (bukan sumber friksi). Opsi D (skor 4) membagi jadwal adil tetapi kurang membangun jembatan interaksi positif antarkelompok.",
    options: [
      { label: "A", content: "Memprioritaskan penduduk asli sepenuhnya karena mereka telah lebih lama tinggal dan merawat balai desa tersebut.", scoreWeight: 1 },
      { label: "B", content: "Menutup sementara pemakaian balai desa untuk kedua kelompok sampai ketegangan mereda dengan sendirinya.", scoreWeight: 2 },
      { label: "C", content: "Mengundang perwakilan kedua kelompok bermusyawarah menyusun jadwal pemakaian transparan secara adil sekaligus mendorong agenda kegiatan bersama lintas warga di balai desa.", scoreWeight: 5 },
      { label: "D", content: "Menetapkan pembagian hari genap untuk kesenian dan hari ganjil untuk olahraga melalui surat edaran kecamatan.", scoreWeight: 4 },
      { label: "E", content: "Menyerahkan keputusan sepenuhnya kepada pemungutan suara terbuka berdasarkan jumlah massa yang hadir.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-sosial-budaya",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Sosial Budaya • Level: HOTS Ekstrem",
    content:
      "Saat rapat tim lintas generasi di kantor, pegawai senior merasa gaya komunikasi pegawai muda terlalu singkat di grup pesan tanpa salam pembuka, sementara pegawai muda menganggap prosedur komunikasi formal memperlambat respons kerja darurat. Sebagai mediator tim, langkah paling harmonis adalah...",
    explanation:
      "Skor 5 (Opsi A) menjembatani kesenjangan budaya generasi dengan kesepakatan etika komunikasi bersama yang menghormati kesantunan sekaligus menjaga kecepatan operasional saat darurat. Opsi E (skor 4) menasihati satu pihak tetapi kurang menciptakan norma bersama dua arah.",
    options: [
      { label: "A", content: "Memfasilitasi penyusunan kesepakatan etika komunikasi tim yang memadukan sapaan santun pada pesan rutin dan format ringkas-jelas untuk situasi mendesak sehingga kedua generasi saling memahami.", scoreWeight: 5 },
      { label: "B", content: "Meminta pegawai muda sepenuhnya mengikuti format surat formal di grup pesan agar tidak menyinggung pegawai senior.", scoreWeight: 3 },
      { label: "C", content: "Memisahkan grup pesan khusus pegawai senior dan pegawai muda agar gaya komunikasi tidak saling bertabrakan.", scoreWeight: 1 },
      { label: "D", content: "Meminta pegawai senior mengabaikan tata krama sapaan karena kecepatan kerja digital lebih utama daripada formalitas.", scoreWeight: 2 },
      { label: "E", content: "Mengingatkan pegawai muda secara pribadi untuk selalu menyertakan salam lengkap setiap kali menghubungi pegawai senior.", scoreWeight: 4 },
    ],
  },

  // ================= 4. ADAPTASI TERHADAP PERKEMBANGAN TIK (9 SOAL) =================
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP TIK (Tata Kelola AI & UU PDP) • Level: HOTS Ekstrem",
    content:
      "Untuk mengejar tenggat laporan analisis penerima bantuan sosial, seorang rekan mengajak Anda menyalin langsung tabel mentah berisi NIK, nama lengkap, alamat, dan riwayat penyakit warga ke layanan AI generatif publik gratis agar cepat diringkas. Sikap paling tepat sesuai etika adaptasi TIK dan UU Pelindungan Data Pribadi (UU No. 27/2022) adalah...",
    explanation:
      "Skor 5 (Opsi D) adaptif terhadap AI secara bertanggung jawab (tidak anti-teknologi namun patuh UU PDP): menolak mengunggah data pribadi mentah (PII/data spesifik kesehatan) ke AI publik, lalu menganonimkan/mengagregasi data terlebih dahulu atau memakai skrip pengolahan lokal/platform resmi instansi. Opsi B (skor 4) menolak dengan benar tetapi tidak memberi alternatif kerja cepat yang aman.",
    options: [
      { label: "A", content: "Menyetujuinya asalkan riwayat percakapan di layanan AI publik langsung dihapus setelah ringkasan selesai disalin.", scoreWeight: 1 },
      { label: "B", content: "Menolak penggunaan layanan AI tersebut dan mengerjakan seluruh ringkasan data secara manual satu per satu di lembar kerja.", scoreWeight: 4 },
      { label: "C", content: "Tetap mengunggah data tersebut setelah menghapus kolom nama warga namun membiarkan NIK dan alamat tetap tercantum.", scoreWeight: 2 },
      { label: "D", content: "Menolak mengunggah data pribadi warga ke AI publik karena melanggar UU PDP, lalu mengusulkan pengolahan agregat secara lokal atau hanya menggunakan data anonim tanpa identitas jika memanfaatkan alat bantu resmi yang diizinkan.", scoreWeight: 5 },
      { label: "E", content: "Menyerahkan proses pengunggahan kepada rekan tersebut saja agar tanggung jawab risiko kebocoran data tidak berada di saya.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP TIK (Deepfake & Keamanan Siber) • Level: HOTS Ekstrem",
    content:
      "Anda menerima pesan suara dan panggilan video singkat berkualitas agak buram dari nomor baru yang sangat mirip suara serta wajah pimpinan unit Anda, memerintahkan pengiriman segera file basis data kepegawaian beserta kode OTP sistem ke alamat surel eksternal untuk rapat mendadak di luar kota. Tindakan paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi B) waspada terhadap rekayasa sosial berbasis AI deepfake/voice cloning: tidak pernah mengirim data sensitif atau OTP, langsung memverifikasi lewat saluran resmi terverifikasi (nomor resmi lama/sekretaris/aplikasi dinas), dan melaporkan indikasi penipuan ke tim CSIRT/keamanan informasi instansi agar rekan lain tidak menjadi korban. Opsi C (skor 4) menolak mengirim tetapi tidak melapor untuk melindungi rekan lain.",
    options: [
      { label: "A", content: "Segera mengirimkan file basis data terlebih dahulu tanpa kode OTP agar pimpinan tidak kecewa jika rapat benar-benar mendesak.", scoreWeight: 1 },
      { label: "B", content: "Menolak mengirimkan data maupun kode OTP, segera memverifikasi keabsahan perintah melalui nomor resmi pimpinan atau sekretariat, dan melaporkan indikasi serangan deepfake/phishing tersebut ke tim keamanan informasi instansi.", scoreWeight: 5 },
      { label: "C", content: "Mengabaikan panggilan tersebut dan memblokir nomornya tanpa memberitahu siapa pun karena sudah pasti penipuan.", scoreWeight: 4 },
      { label: "D", content: "Meminta penelepon menyebutkan NIP dan tanggal lahir pimpinan terlebih dahulu sebelum mengirimkan file kepegawaian.", scoreWeight: 2 },
      { label: "E", content: "Mengirimkan tangkapan layar nomor tersebut ke grup obrolan pegawai sambil menanyakan apakah pimpinan benar sedang berganti nomor.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP TIK (Inklusi Digital Pegawai Senior) • Level: HOTS Ekstrem",
    content:
      "Instansi Anda baru menerapkan aplikasi tata naskah dinas elektronik (SRIKANDI) dengan tanda tangan elektronik penuh. Beberapa pegawai senior di bidang Anda tampak kewalahan hingga pekerjaan surat-menyurat menumpuk dan mereka mulai mengeluh sistem baru hanya menyulitkan. Langkah paling konstruktif Anda adalah...",
    explanation:
      "Skor 5 (Opsi E) menggabungkan penguasaan TIK dengan empati pendampingan berkelanjutan: membuat panduan ringkas bergambar langkah demi langkah dan meluangkan waktu mendampingi praktik langsung hingga pegawai senior mandiri (bukan mengambil alih akun/password mereka!). Opsi A (skor 4) membantu langsung namun kurang membangun kemandirian lewat panduan terstruktur.",
    options: [
      { label: "A", content: "Menawarkan bantuan setiap kali pegawai senior mengalami kesulitan agar surat-surat mendesak dapat segera diproses.", scoreWeight: 4 },
      { label: "B", content: "Meminta akun dan kata sandi mereka sementara agar saya dapat membantu menginput seluruh surat yang menumpuk lebih cepat.", scoreWeight: 1 },
      { label: "C", content: "Melaporkan pegawai senior tersebut kepada bagian kepegawaian karena dianggap menolak transformasi digital instansi.", scoreWeight: 2 },
      { label: "D", content: "Mengirimkan tautan buku manual resmi setebal 120 halaman di grup unit agar mereka dapat membacanya di rumah.", scoreWeight: 3 },
      { label: "E", content: "Menyusun panduan ringkas visual satu halaman untuk alur harian SRIKANDI dan mengadakan sesi pendampingan praktik bertahap bersama pegawai senior tanpa menggunakan akun mereka hingga mereka percaya diri bekerja mandiri.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP TIK (Shadow IT vs SPBE) • Level: HOTS Ekstrem",
    content:
      "Rekan kerja Anda yang mahir pemrograman membuat aplikasi web pribadi di server sewaan pribadinya untuk mempercepat rekap kehadiran dan pengajuan cuti pegawai unit, karena aplikasi resmi SPBE instansi dirasa lambat. Banyak rekan menyukainya. Sikap paling tepat dalam tata kelola TIK pemerintahan adalah...",
    explanation:
      "Skor 5 (Opsi C) menghargai inisiatif inovasi sekaligus menegakkan arsitektur keamanan SPBE (mencegah Shadow IT dan kebocoran data di server pribadi): mengapresiasi ide fitur cepatnya, mengingatkan risiko keamanan/kepatuhan data di server tak resmi, dan mengusulkan agar fitur atau masukan tersebut diintegrasikan melalui tim TIK resmi instansi. Opsi D (skor 4) menolak tegas tetapi mematikan semangat inovasi rekan.",
    options: [
      { label: "A", content: "Langsung memakai aplikasi pribadi tersebut untuk seluruh unit selama servernya cepat dan gratis bagi kantor.", scoreWeight: 1 },
      { label: "B", content: "Menggunakannya hanya untuk catatan pribadi saya sendiri tanpa merekomendasikannya kepada pegawai lain.", scoreWeight: 2 },
      { label: "C", content: "Mengapresiasi kreativitas rekan tersebut sambil menjelaskan risiko keamanan data pada server pribadi di luar SPBE, lalu mengajaknya mengajukan prototipe fitur tersebut kepada unit TIK resmi agar dikembangkan dan diaudit secara aman.", scoreWeight: 5 },
      { label: "D", content: "Menolak menggunakan aplikasi tersebut dan mengingatkan rekan agar hanya memakai aplikasi resmi meskipun prosesnya lebih lambat.", scoreWeight: 4 },
      { label: "E", content: "Meminta rekan tersebut menambahkan kata sandi rumit di server pribadinya agar aplikasi tetap aman digunakan bersama.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP TIK (Otomasi & Validasi Data) • Level: HOTS Ekstrem",
    content:
      "Setiap akhir bulan, unit Anda menghabiskan empat hari kerja penuh hanya untuk menggabungkan 30 file laporan Excel kecamatan secara manual, yang sering memicu kesalahan salin-tempel angka. Anda mengetahui cara membuat template otomatis dengan validasi rumus dan Power Query. Langkah terbaik Anda adalah...",
    explanation:
      "Skor 5 (Opsi A) merancang inovasi otomasi yang terstandar, menguji akurasinya bersama tim (termasuk menyusun petunjuk pakai agar tidak bergantung pada satu orang saja), lalu mengajukannya ke pimpinan untuk diadopsi permanen. Opsi B (skor 4) bagus untuk pekerjaan pribadi tetapi tidak mentransfer efisiensi ke seluruh unit.",
    options: [
      { label: "A", content: "Merancang template terstandar dengan validasi input otomatis dan alur penggabungan Power Query, menguji keakuratannya bersama tim, lalu mendokumentasikan cara pakainya agar seluruh staf dapat menggunakannya berkelanjutan.", scoreWeight: 5 },
      { label: "B", content: "Membuat skrip otomasi tersebut di komputer pribadi saya saja agar tugas rekap bagian saya cepat selesai tanpa mengubah kebiasaan staf lain.", scoreWeight: 4 },
      { label: "C", content: "Langsung mengubah seluruh format laporan kecamatan bulan ini secara sepihak tanpa uji coba terlebih dahulu.", scoreWeight: 2 },
      { label: "D", content: "Tetap menggabungkan manual dengan membagi tugas kepada lebih banyak pegawai agar kesalahan dapat saling dicek.", scoreWeight: 3 },
      { label: "E", content: "Menunggu pengadaan sistem aplikasi baru dari pusat tahun depan agar tidak perlu repot memperbaiki format Excel saat ini.", scoreWeight: 1 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP TIK (Halusinasi AI dalam Naskah Kebijakan) • Level: HOTS Ekstrem",
    content:
      "Saat memeriksa draf naskah akademik kebijakan yang disusun seorang staf menggunakan bantuan alat AI, Anda menemukan dua nomor peraturan menteri yang dikutip terdengar sangat meyakinkan namun ternyata fiktif (halusinasi AI) setelah Anda cek di JDIH. Tenggat pengumpulan ke pimpinan tinggal dua jam lagi. Tindakan Anda adalah...",
    explanation:
      "Skor 5 (Opsi D) menjaga integritas keakuratan referensi hukum secara total sambil tetap memanfaatkan TIK secara bijak: langsung memverifikasi dan mengganti seluruh sitasi dengan dasar hukum sah dari JDIH sebelum diserahkan, serta menetapkan standar verifikasi fakta wajib untuk setiap penggunaan AI di unit. Opsi C (skor 4) memperbaiki naskah namun belum membangun kebiasaan verifikasi agar tidak terulang.",
    options: [
      { label: "A", content: "Menghapus dua nomor peraturan tersebut tanpa menggantinya dengan referensi sah agar naskah tetap bisa dikumpulkan sebelum tenggat.", scoreWeight: 2 },
      { label: "B", content: "Tetap menyerahkan draf tersebut karena subtansi analisisnya sudah bagus dan kemungkinan pimpinan tidak memeriksa nomor peraturannya.", scoreWeight: 1 },
      { label: "C", content: "Segera mengganti kedua kutipan fiktif tersebut dengan peraturan sah dari JDIH sebelum menyerahkan draf ke pimpinan.", scoreWeight: 4 },
      { label: "D", content: "Melakukan verifikasi menyeluruh seluruh sitasi draf terhadap JDIH dan memperbaikinya sebelum diserahkan, lalu memberikan umpan balik kepada staf agar setiap keluaran AI wajib melalui cek sumber resmi.", scoreWeight: 5 },
      { label: "E", content: "Melarang total penggunaan alat bantu AI apa pun di lingkungan unit mulai hari itu juga.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP TIK (Keamanan Akun SSO & Phishing) • Level: HOTS Ekstrem",
    content:
      "Anda menerima surel berlogo instansi yang menginformasikan bahwa kata sandi akun Single Sign-On (SSO) kepegawaian akan kedaluwarsa dalam 2 jam dan meminta Anda mengklik tautan verifikasi. Ketika Anda periksa, alamat domain pengirim berbeda satu huruf dari domain resmi `.go.id`. Langkah paling tepat Anda adalah...",
    explanation:
      "Skor 5 (Opsi B) tidak mengklik tautan, langsung melaporkan surel phishing (typosquatting domain) ke tim keamanan TIK/CSIRT agar domain diblokir, dan membantu menyebarkan peringatan resmi ke rekan kerja supaya tidak ada akun SSO yang diretas. Opsi E (skor 4) melindungi diri sendiri tetapi tidak mencegah rekan lain menjadi korban.",
    options: [
      { label: "A", content: "Mengklik tautannya sekadar untuk melihat apakah tampilan halaman loginnya benar-benar mirip portal resmi.", scoreWeight: 2 },
      { label: "B", content: "Tidak mengklik tautan tersebut, segera meneruskan bukti surel phishing kepada tim keamanan TIK untuk pemblokiran domain, dan mengingatkan rekan kerja melalui saluran resmi agar waspada.", scoreWeight: 5 },
      { label: "C", content: "Membalas surel pengirim tersebut untuk menanyakan kebenaran surat tugas pembaruan kata sandi.", scoreWeight: 3 },
      { label: "D", content: "Langsung mengganti kata sandi SSO melalui tautan di surel tersebut lalu melaporkannya ke atasan jika terjadi kejanggalan.", scoreWeight: 1 },
      { label: "E", content: "Langsung menghapus surel tersebut dan menandainya sebagai spam di kotak masuk pribadi saya.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP TIK (Interoperabilitas Data) • Level: HOTS Ekstrem",
    content:
      "Saat melakukan migrasi arsip fisik ke sistem digital, Anda menemukan format penamaan file dan metadata antar-subbagian tidak seragam sehingga pencarian dokumen lintas unit sangat sulit dilakukan. Sebagai anggota tim transformasi digital, langkah paling efektif adalah...",
    explanation:
      "Skor 5 (Opsi C) membangun tata kelola data jangka panjang: menyusun standar konvensi penamaan file & taksonomi metadata bersama perwakilan tiap subbagian, membuat contoh praktis, dan menerapkan migrasi bertahap yang terukur. Opsi A (skor 4) merapikan arsip unit sendiri namun masalah lintas unit tetap ada.",
    options: [
      { label: "A", content: "Menyeragamkan penamaan seluruh file di subbagian saya terlebih dahulu agar setidaknya pencarian di unit saya cepat.", scoreWeight: 4 },
      { label: "B", content: "Membiarkan penamaan masing-masing subbagian karena setiap unit memiliki kebiasaan kerja yang berbeda.", scoreWeight: 1 },
      { label: "C", content: "Menginisiasi penyusunan pedoman penamaan file dan metadata standar bersama perwakilan subbagian, menyediakan templat sederhana, serta mengawal penerapannya secara bertahap.", scoreWeight: 5 },
      { label: "D", content: "Mengusulkan pembelian perangkat lunak pencarian berbasis AI berharga mahal agar tidak perlu menyeragamkan penamaan file.", scoreWeight: 3 },
      { label: "E", content: "Mengganti nama seluruh file subbagian lain secara langsung di server bersama tanpa pemberitahuan agar cepat seragam.", scoreWeight: 2 },
    ],
  },
  {
    topicSlug: "tkp-tik",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP TIK (Pelayanan Publik Digital Inklusif) • Level: HOTS Ekstrem",
    content:
      "Kantor Anda akan meluncurkan chatbot layanan pengaduan 24 jam. Pada uji coba internal, chatbot mampu menjawab 85% pertanyaan umum dengan cepat, namun kerap memberi jawaban berulang dan membingungkan untuk kasus pengaduan kompleks. Saran pengembangan terbaik Anda sebelum peluncuran publik adalah...",
    explanation:
      "Skor 5 (Opsi E) menerapkan desain layanan digital human-in-the-loop: meluncurkan chatbot untuk pertanyaan standar namun wajib menyediakan jalur eskalasi mulus (handover) ke petugas manusia serta batas deteksi ketidakpastian agar warga dengan kasus kompleks tidak terjebak loop bot. Opsi B (skor 4) memperkaya basis pengetahuan tetapi tetap gagal mengantisipasi kasus unik di luar skrip.",
    options: [
      { label: "A", content: "Tetap meluncurkan chatbot penuh tanpa jalur petugas karena tingkat keberhasilan 85% sudah cukup tinggi.", scoreWeight: 2 },
      { label: "B", content: "Menambah ratusan variasi kalimat tanya jawab baru di basis data chatbot sebelum diluncurkan tanpa mengubah alur layanan.", scoreWeight: 4 },
      { label: "C", content: "Membatalkan seluruh proyek chatbot dan kembali sepenuhnya ke layanan telepon manual pada jam kerja.", scoreWeight: 1 },
      { label: "D", content: "Mencantumkan peringatan kecil di bagian bawah bahwa jawaban chatbot bersifat perkiraan sehingga warga diharapkan mengecek ulang sendiri.", scoreWeight: 3 },
      { label: "E", content: "Menambahkan mekanisme eskalasi otomatis dari chatbot ke tiket petugas manusia apabila sistem mendeteksi kasus kompleks atau pertanyaan berulang, disertai evaluasi rutin percakapan gagal.", scoreWeight: 5 },
    ],
  },

  // ================= 5. PROFESIONALISME (7 SOAL) =================
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: HOTS Ekstrem",
    content:
      "Pada hari Jumat sore pukul 16.00, Anda mendadak menerima dua penugasan penting sekaligus: (1) revisi bahan paparan pimpinan untuk rapat DPR Senin pukul 08.00, dan (2) permintaan klarifikasi data audit dari inspektorat yang tenggatnya Jumat pukul 23.59. Di saat bersamaan, Anda sudah merencanakan acara keluarga malam ini. Keputusan paling profesional adalah...",
    explanation:
      "Skor 5 (Opsi C) menggabungkan pemetaan prioritas berbasis tenggat nyata, komunikasi transparan dengan atasan terkait pembagian beban, penuntasan data audit malam ini sesuai tenggat, serta penjadwalan terukur bahan paparan Senin tanpa mengorbankan akurasi. Opsi A (skor 4) bertanggung jawab tetapi kurang berkoordinasi soal dukungan tim untuk dua tenggat ketat sekaligus.",
    options: [
      { label: "A", content: "Membatalkan acara keluarga lalu mengerjakan sendiri kedua tugas tersebut secara berurutan hingga larut malam.", scoreWeight: 4 },
      { label: "B", content: "Mengerjakan bahan paparan DPR terlebih dahulu karena menyangkut pimpinan tertinggi, lalu meminta perpanjangan waktu audit pada Senin pagi.", scoreWeight: 2 },
      { label: "C", content: "Segera memetakan prioritas berdasarkan tenggat kritis, menuntaskan klarifikasi data audit hari ini dengan akurat, mengoordinasikan pembagian bahan paparan DPR bersama atasan/tim untuk finalisasi akhir pekan terukur, serta mengabari keluarga secara baik.", scoreWeight: 5 },
      { label: "D", content: "Menghadiri acara keluarga terlebih dahulu lalu mengirim data audit seadanya sebelum tengah malam dan menyempurnakannya besok.", scoreWeight: 1 },
      { label: "E", content: "Menyerahkan tugas klarifikasi data audit kepada rekan staf lain sementara saya fokus menyiapkan bahan paparan DPR.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: HOTS Ekstrem",
    content:
      "Anda menyadari adanya kekeliruan perhitungan proyeksi anggaran sebesar 4% pada laporan kajian yang baru saja Anda kirimkan dan belum sempat dibahas dalam rapat keputusan besok pagi. Belum ada satu pun pihak yang menyadari kesalahan tersebut. Sikap profesional tertinggi adalah...",
    explanation:
      "Skor 5 (Opsi B) menunjukkan akuntabilitas proaktif sebelum kesalahan berdampak pada keputusan: segera memperbaiki hitungan secara cermat, mengirim revisi resmi dengan catatan transparansi bagian yang diperbaiki, serta menjelaskan akar koreksinya secara singkat. Opsi E (skor 4) memperbaiki secara diam-diam tanpa menandai revisi, yang berisiko membuat peserta rapat membaca versi lama.",
    options: [
      { label: "A", content: "Membiarkannya karena selisih 4% masih dalam batas toleransi proyeksi dan kemungkinan tidak akan diperhatikan saat rapat.", scoreWeight: 1 },
      { label: "B", content: "Segera menghitung ulang hingga akurat, mengirimkan dokumen revisi berlabel versi terbaru disertai catatan transparan bagian yang dikoreksi, dan menginformasikan atasan sebelum rapat dimulai.", scoreWeight: 5 },
      { label: "C", content: "Menunggu apakah ada peserta rapat yang mempertanyakan angka tersebut besok, baru menyampaikan angka perbaikannya.", scoreWeight: 2 },
      { label: "D", content: "Meminta penundaan rapat beberapa hari tanpa menyebutkan adanya kesalahan perhitungan pada draf awal.", scoreWeight: 3 },
      { label: "E", content: "Mengganti file di folder bersama dengan versi perbaikan secara diam-diam agar tidak merusak reputasi ketelitian saya.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: HOTS Ekstrem",
    content:
      "Setelah melalui proses seleksi terbuka yang ketat, rekan kerja yang masa kerjanya lebih singkat daripada Anda terpilih memimpin tim proyek strategis tempat Anda juga menjadi anggota. Sebagian rekan lama berbisik mempertanyakan objektivitas keputusan pimpinan. Sikap profesional Anda adalah...",
    explanation:
      "Skor 5 (Opsi D) mencerminkan kedewasaan meritokrasi ASN: menerima keputusan secara objektif, mendukung penuh keberhasilan ketua tim baru demi target organisasi, tidak ikut menyebarkan kasak-kusuk, dan menjadikan pengalaman ini bahan refleksi peningkatan kompetensi diri. Opsi A (skor 4) bekerja profesional namun pasif terhadap gosip yang menggerogoti kekompakan tim.",
    options: [
      { label: "A", content: "Tetap mengerjakan porsi tugas saya sesuai uraian jabatan tanpa ikut campur dalam pembicaraan rekan-rekan lain.", scoreWeight: 4 },
      { label: "B", content: "Menyampaikan keraguan secara halus kepada rekan lain agar ketua tim baru memahami ekspektasi pegawai senior.", scoreWeight: 2 },
      { label: "C", content: "Mengajukan permohonan mutasi keluar dari tim proyek karena merasa masa kerja saya kurang dihargai.", scoreWeight: 1 },
      { label: "D", content: "Mendukung penuh ketua tim terpilih secara profesional, mengajak rekan menjaga fokus pada target proyek bersama, serta mengevaluasi kompetensi yang dapat saya tingkatkan untuk peluang berikutnya.", scoreWeight: 5 },
      { label: "E", content: "Meminta penjelasan rincian nilai seleksi terbuka dari pimpinan sebelum memutuskan tingkat keterlibatan saya dalam proyek.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: HOTS Ekstrem",
    content:
      "Anda diminta pimpinan menggantikan rekan yang mendadak sakit untuk mempresentasikan kajian teknis di forum lintas kementerian dalam waktu 3 jam, padahal topik tersebut bukan bidang spesialisasi utama Anda. Sikap paling profesional adalah...",
    explanation:
      "Skor 5 (Opsi A) sigap mengambil tanggung jawab organisasi secara cerdas dan jujur terhadap batas pengetahuan: segera mempelajari pokok materi dan berkoordinasi singkat dengan tim penyusun untuk memetakan poin kunci, mempresentasikan secara lugas, dan mencatat pertanyaan teknis mendalam yang memerlukan konfirmasi tertulis pasca-forum (bukan mengarang jawaban!). Opsi E (skor 4) berani tampil namun kurang menyiapkan mitigasi pertanyaan teknis mendalam.",
    options: [
      { label: "A", content: "Menyanggupi penugasan, segera mendalami intisari kajian bersama tim penyusun untuk menguasai argumen pokok, memaparkannya secara tenang, dan mencatat jujur pertanyaan teknis sangat detail untuk ditindaklanjuti tertulis seusai forum.", scoreWeight: 5 },
      { label: "B", content: "Menolak penugasan tersebut dengan tegas karena khawatir penyampaian yang kurang sempurna akan menurunkan citra instansi.", scoreWeight: 2 },
      { label: "C", content: "Menyanggupi penugasan dan menjawab seluruh pertanyaan teknis audiens secara improvisasi agar tampak menguasai materi penuh.", scoreWeight: 1 },
      { label: "D", content: "Menghadiri forum hanya untuk membacakan seluruh teks salindia kata demi kata lalu menutup sesi tanpa membuka tanya jawab.", scoreWeight: 3 },
      { label: "E", content: "Menyanggupi penugasan dan mempelajari seluruh berkas kajian sendiri secara cepat selama tiga jam sebelum presentasi.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: HOTS Ekstrem",
    content:
      "Menjelang pemilihan kepala daerah, seorang kerabat dekat yang mencalonkan diri meminta Anda hadir mendampingi di panggung deklarasi pada hari Minggu (di luar jam kerja) dengan mengenakan pakaian bebas tanpa atribut ASN. Sikap profesional sesuai prinsip netralitas ASN adalah...",
    explanation:
      "Skor 5 (Opsi E) menegakkan netralitas ASN secara mutlak (UU ASN No. 20/2023 berlaku di dalam maupun di luar jam kerja, dengan atau tanpa seragam): menolak dengan santun kehadiran di panggung deklarasi politik, menjelaskan kewajiban netralitas ASN, sekaligus tetap menjaga silaturahmi kekeluargaan secara wajar di luar aktivitas politik praktis. Opsi C (skor 4) menolak hadir namun kurang mengedukasi batas hukum netralitas secara baik.",
    options: [
      { label: "A", content: "Hadir sebentar di barisan belakang penonton tanpa naik panggung karena hari Minggu bukan jam kerja dinas.", scoreWeight: 1 },
      { label: "B", content: "Menolak hadir di lokasi namun bersedia membagikan poster deklarasinya di status media sosial pribadi.", scoreWeight: 2 },
      { label: "C", content: "Menolak undangan tersebut secara singkat dengan alasan ada agenda pribadi lain pada hari Minggu.", scoreWeight: 4 },
      { label: "D", content: "Mengajukan cuti di luar tanggungan negara selama dua hari agar dapat menghadiri deklarasi tanpa melanggar aturan.", scoreWeight: 3 },
      { label: "E", content: "Menolak dengan santun dan tegas sambil menjelaskan bahwa aturan netralitas ASN melarang keterlibatan politik praktis termasuk di luar jam kerja, namun tetap menjaga hubungan kekeluargaan secara baik di ranah pribadi.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: HOTS Ekstrem",
    content:
      "Regulasi teknis di bidang tugas Anda baru saja mengalami perubahan mendasar yang memengaruhi cara verifikasi 60% berkas, namun kantor belum menjadwalkan bimbingan teknis formal hingga dua bulan lagi. Sikap profesional paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi C) menunjukkan inisiatif belajar mandiri (continuous learning) dan berbagi pengetahuan: segera mempelajari regulasi baru beserta petunjuk pelaksanaannya, berdiskusi dengan ahli/unit penyusun aturan jika ada tafsir abu-abu, dan membuat ringkasan perbandingan aturan lama vs baru untuk tim agar tidak terjadi kesalahan verifikasi selama dua bulan menunggu bimtek. Opsi B (skor 4) belajar mandiri namun belum membantu mencegah kesalahan satu tim.",
    options: [
      { label: "A", content: "Tetap memakai pedoman lama sampai bimbingan teknis resmi diselenggarakan agar seluruh petugas memiliki pemahaman seragam.", scoreWeight: 1 },
      { label: "B", content: "Mengunduh dan mempelajari sendiri naskah regulasi baru tersebut untuk diterapkan pada berkas yang saya tangani.", scoreWeight: 4 },
      { label: "C", content: "Segera mempelajari perubahan regulasi secara mandiri, mengonfirmasi poin krusial ke unit regulasi, dan menyusun tabel ringkas perbedaan aturan lama vs baru bersama tim sambil menunggu bimtek resmi.", scoreWeight: 5 },
      { label: "D", content: "Menunda persetujuan seluruh berkas yang terdampak aturan baru hingga jadwal bimbingan teknis terlaksana.", scoreWeight: 2 },
      { label: "E", content: "Mengirimkan surat usulan kepada bagian diklat agar jadwal bimbingan teknis dimajukan ke bulan ini.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-profesionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Profesionalisme • Level: HOTS Ekstrem",
    content:
      "Atasan Anda memberikan penilaian kinerja triwulan yang lebih rendah dari ekspektasi Anda pada aspek ketepatan komunikasi tertulis, padahal Anda merasa target kuantitatif pekerjaan Anda melampaui 110%. Respons paling profesional adalah...",
    explanation:
      "Skor 5 (Opsi B) terbuka pada umpan balik (growth mindset): menerima evaluasi dengan tenang, meminta contoh spesifik dokumen yang dinilai perlu perbaikan, dan menyusun rencana perbaikan terukur untuk triwulan berikutnya. Opsi D (skor 4) menerima sopan tetapi kurang menggali indikator konkret untuk perbaikan nyata.",
    options: [
      { label: "A", content: "Mempertanyakan objektivitas penilaian atasan karena capaian kuantitatif 110% seharusnya sudah menutup kekurangan komunikasi tertulis.", scoreWeight: 2 },
      { label: "B", content: "Menerima masukan dengan terbuka, meminta contoh konkret bagian komunikasi tertulis yang perlu dibenahi, lalu menyusun langkah perbaikan terukur dan meminta umpan balik berkala pada triwulan berikutnya.", scoreWeight: 5 },
      { label: "C", content: "Menurunkan porsi pencapaian target kuantitatif agar waktu kerja cukup untuk merapikan penulisan dokumen.", scoreWeight: 1 },
      { label: "D", content: "Menerima hasil penilaian tersebut tanpa banyak bertanya dan berjanji pada diri sendiri untuk menulis laporan lebih teliti.", scoreWeight: 4 },
      { label: "E", content: "Meminta pendapat rekan sejawat terlebih dahulu apakah tulisan saya memang kurang jelas sebelum menindaklanjuti catatan atasan.", scoreWeight: 3 },
    ],
  },

  // ================= 6. ANTI RADIKALISME (8 SOAL) =================
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: HOTS Ekstrem",
    content:
      "Seorang rekan sekantor yang selama ini berkinerja baik mulai rutin membagikan potongan video ceramah di grup percakapan informal unit yang secara halus menyebut Pancasila sebagai produk thaghut dan mengajak ASN menolak hormat kepada bendera Merah Putih. Beberapa rekan memilih diam karena segan. Sikap Anda paling tepat adalah...",
    explanation:
      "Skor 5 (Opsi D) tegas, tenang, dan sesuai jalur pembinaan ASN: tidak ikut memperkeruh dengan perdebatan kasar, menegaskan secara santun komitmen konstitusional ASN terhadap Pancasila dan NKRI di ruang yang tepat, mendokumentasikan bukti objektif, dan melaporkannya melalui saluran pembinaan atasan/inspektorat sesuai SKB 11 Menteri tentang Penanganan Radikalisme ASN. Opsi B (skor 4) mengingatkan pribadi namun gagal memicu pembinaan institusional padahal sudah ada ajakan aktif menolak Pancasila/bendera.",
    options: [
      { label: "A", content: "Memilih keluar dari grup percakapan informal tersebut secara diam-diam agar tidak terlibat polemik ideologis.", scoreWeight: 2 },
      { label: "B", content: "Menghubungi rekan tersebut secara pribadi untuk mengingatkannya agar tidak membagikan konten sensitif di grup kantor.", scoreWeight: 4 },
      { label: "C", content: "Membiarkannya karena unggahan dilakukan di grup informal di luar jam kerja dan kinerja teknisnya masih baik.", scoreWeight: 1 },
      { label: "D", content: "Menegaskan secara tenang komitmen netralitas serta kesetiaan ASN pada Pancasila dan NKRI, menyimpan bukti objektif ajakan tersebut, lalu menyampaikannya melalui jalur pembinaan atasan atau kanal pengawasan resmi instansi.", scoreWeight: 5 },
      { label: "E", content: "Membalas di grup dengan perdebatan panjang dan menyebarkan tangkapan layarnya ke media sosial publik agar mendapat sanksi sosial.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: HOTS Ekstrem",
    content:
      "Anda dipercaya menyeleksi penceramah untuk kegiatan pembinaan mental kerohanian rutin di instansi. Salah satu nama yang diusulkan panitia populer di media sosial, namun penelusuran rekam jejak digital menunjukkan ia pernah beberapa kali menyebarkan narasi kebencian terhadap kelompok agama lain dan mempertanyakan keabsahan bentuk negara kesatuan. Keputusan Anda adalah...",
    explanation:
      "Skor 5 (Opsi A) menerapkan deteksi dini dan pencegahan struktural: menolak usulan berdasarkan bukti rekam jejak objektif, mengusulkan pengganti yang berwawasan moderasi beragama & kebangsaan, serta mendorong adanya daftar periksa rekam jejak moderasi untuk setiap narasumber kegiatan instansi. Opsi E (skor 4) menolak dengan syarat namun mengundang narasumber bermasalah ideologis ke forum resmi negara tetap membuka risiko legitimasi & diseminasi paham radikal.",
    options: [
      { label: "A", content: "Menyampaikan temuan rekam jejak objektif kepada panitia untuk mengganti narasumber dengan tokoh berwawasan moderasi beragama dan kebangsaan, serta mengusulkan standar kurasi narasumber instansi.", scoreWeight: 5 },
      { label: "B", content: "Tetap mengundangnya karena usulan datang dari sebagian besar panitia dan topik acara kali ini hanya tentang etos kerja.", scoreWeight: 1 },
      { label: "C", content: "Menyetujui undangan tersebut sambil menugaskan panitia merekam acara sebagai bukti apabila ia berbicara menyimpang.", scoreWeight: 2 },
      { label: "D", content: "Membatalkan seluruh agenda pembinaan rohani di instansi selamanya agar tidak pernah memicu risiko radikalisme.", scoreWeight: 3 },
      { label: "E", content: "Menyarankan panitia meminta surat pernyataan tertulis kepada penceramah tersebut agar tidak menyinggung isu SARA saat berceramah.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: HOTS Ekstrem",
    content:
      "Di kantor pelayanan, Anda mendengar seorang petugas loket menolak secara halus membantu warga yang berbeda keyakinan dengan mengarahkan warga tersebut ke loket lain sambil bergumam bahwa ia enggan melayani kelompok tersebut secara langsung. Tindakan Anda yang melihat langsung kejadian itu adalah...",
    explanation:
      "Skor 5 (Opsi C) segera mengambil alih pelayanan warga dengan ramah agar hak publik tidak tercederai, sekaligus menindaklanjuti perilaku intoleran tersebut melalui dialog tegas dan pelaporan ke atasan untuk pembinaan disiplin ASN (karena diskriminasi layanan berbasis SARA merupakan pelanggaran berat nilai dasar ASN dan benih radikalisme). Opsi D (skor 4) membantu warga tetapi membiarkan sikap diskriminatif petugas berlalu tanpa pembinaan.",
    options: [
      { label: "A", content: "Membiarkannya karena warga tersebut akhirnya tetap terlayani di loket sebelahnya.", scoreWeight: 1 },
      { label: "B", content: "Memarahi petugas tersebut di hadapan antrean warga agar memberikan efek jera langsung.", scoreWeight: 2 },
      { label: "C", content: "Segera menyambut dan melayani warga tersebut dengan ramah hingga tuntas, lalu mengingatkan petugas yang bersangkutan secara tegas di ruang terpisah serta melaporkan perilaku diskriminatif itu kepada atasan untuk pembinaan.", scoreWeight: 5 },
      { label: "D", content: "Segera mengambil alih pelayanan warga tersebut dengan ramah agar warga tidak merasa tersinggung tanpa perlu memperpanjang urusan dengan rekan.", scoreWeight: 4 },
      { label: "E", content: "Mengusulkan rotasi jadwal loket pekan depan tanpa menyebutkan insiden diskriminasi tersebut agar hubungan antarkaryawan tetap tenang.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: HOTS Ekstrem",
    content:
      "Seorang CPNS muda di tim Anda mulai terlihat menarik diri dari seluruh kegiatan lintas agama kantor, menolak mengikuti upacara Hari Lahir Pancasila dengan alasan tidak sesuai keyakinannya, serta mengajak beberapa staf magang mengikuti pertemuan tertutup di luar kantor setiap malam. Respons paling tepat dan berimbang sebagai mentor/senior adalah...",
    explanation:
      "Skor 5 (Opsi B) memadukan pendekatan persuasif-edukatif dan kewaspadaan dini terukur: mengajak dialog empatik untuk memahami sumber pemikirannya sekaligus meluruskan komitmen sumpah ASN terhadap Pancasila dan NKRI, serta melaporkan temuan indikasi radikalisasi/rekrutmen tertutup kepada atasan/pejabat pembina agar ditangani program deradikalisasi/pembinaan resmi. Opsi E (skor 4) hanya melapor tanpa dialog awal atau mengabaikan risiko ajakan ke staf magang.",
    options: [
      { label: "A", content: "Menghormati pilihannya sebagai hak kebebasan pribadi selama ia masih menyelesaikan tugas administrasi kantor.", scoreWeight: 1 },
      { label: "B", content: "Mengajaknya berdialog secara persuasif dan empatik mengenai sumpah setia ASN pada Pancasila, memastikan staf magang terlindungi dari rekrutmen tertutup yang menyimpang, serta berkoordinasi dengan atasan dan unit pembinaan ASN.", scoreWeight: 5 },
      { label: "C", content: "Langsung menyebarkan peringatan di grup seluruh kantor agar semua pegawai menjauhi CPNS tersebut.", scoreWeight: 2 },
      { label: "D", content: "Hanya menegurnya soal kewajiban presensi upacara bendera tanpa menggali latar belakang penolakannya maupun pertemuan tertutup tersebut.", scoreWeight: 3 },
      { label: "E", content: "Mencatat seluruh gerak-geriknya secara rahasia lalu melaporkannya langsung ke pimpinan tanpa pernah mengajak berkomunikasi.", scoreWeight: 4 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: HOTS Ekstrem",
    content:
      "Pasca-bencana banjir di sebuah kabupaten, beredar pesan berantai provokatif di media sosial yang menuduh penyaluran bantuan pemerintah sengaja mendiskriminasi pemeluk agama tertentu dan menyerukan aksi perusakan posko. Sebagai ASN pengelola komunikasi publik daerah, langkah paling efektif memadamkan potensi radikalisasi konflik adalah...",
    explanation:
      "Skor 5 (Opsi E) memadukan transparansi data faktual cepat, kolaborasi tokoh lintas agama setempat untuk meredam emosi akar rumput, dan koordinasi hukum terhadap penyebar provokasi kekerasan. Opsi A (skor 4) mempublikasikan data namun belum menggandeng tokoh lintas agama sebagai jembatan kepercayaan warga.",
    options: [
      { label: "A", content: "Segera memublikasikan data transparan distribusi bantuan per wilayah dan posko di kanal media sosial resmi pemerintah daerah.", scoreWeight: 4 },
      { label: "B", content: "Mengabaikan pesan berantai tersebut karena fokus utama saat bencana adalah logistik fisik, bukan media sosial.", scoreWeight: 1 },
      { label: "C", content: "Menutup sementara posko yang diisukan bermasalah agar tidak menjadi sasaran amuk massa.", scoreWeight: 2 },
      { label: "D", content: "Mengimbau masyarakat secara umum agar tidak percaya hoaks tanpa merinci data realisasi penyaluran bantuan.", scoreWeight: 3 },
      { label: "E", content: "Segera merilis data distribusi bantuan yang transparan dan terverifikasi, menggandeng tokoh lintas agama serta tokoh masyarakat setempat untuk klarifikasi bersama di lapangan, dan melaporkan provokasi kekerasan ke aparat berwenang.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: HOTS Ekstrem",
    content:
      "Anda mengetahui bahwa kas sosial sukarela pegawai di sebuah bidang ternyata sebagian disalurkan oleh pengurusnya kepada lembaga amal tidak terdaftar yang secara terbuka terafiliasi dengan organisasi terlarang anti-Pancasila. Pengurus berdalih sumbangan itu murni untuk kemanusiaan. Sikap Anda adalah...",
    explanation:
      "Skor 5 (Opsi A) paham bahwa pendanaan melalui kedok amal kepada jaringan ekstremis merupakan risiko serius (pendanaan terorisme/organisasi terlarang): menolak tegas penyaluran ke lembaga terafiliasi jaringan terlarang, mengajak transparansi audit kas ke lembaga kemanusiaan resmi berizin, dan melaporkan temuan keterkaitan organisasi terlarang kepada pimpinan/aparat terkait. Opsi C (skor 4) berhenti menyumbang tetapi membiarkan dana rekan lain terus mengalir ke organisasi terlarang.",
    options: [
      { label: "A", content: "Menolak tegas penyaluran dana ke lembaga terafiliasi organisasi terlarang, mendorong pengalihan seluruh dana sosial ke lembaga resmi berizin dan akuntabel, serta melaporkan indikasi afiliasi terlarang tersebut kepada pimpinan dan pihak berwenang.", scoreWeight: 5 },
      { label: "B", content: "Membiarkannya karena dana tersebut berasal dari iuran sukarela pribadi pegawai, bukan dari APBN/APBD.", scoreWeight: 2 },
      { label: "C", content: "Mengundurkan diri dari kepesertaan kas sosial bidang tersebut tanpa menyinggung persoalan lembaga penerima dana.", scoreWeight: 4 },
      { label: "D", content: "Meminta pengurus menyamarkan nama lembaga penerima pada laporan bulanan kas agar tidak menimbulkan polemik.", scoreWeight: 1 },
      { label: "E", content: "Menyarankan agar porsi dana untuk lembaga tersebut dikurangi separuhnya saja pada bulan berikutnya.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: HOTS Ekstrem",
    content:
      "Dalam forum diskusi kebijakan terbuka, seorang peserta melontarkan kritik sangat keras terhadap efektivitas program pemerintah daerah dalam mengatasi kemiskinan, namun tetap berbasis data dan menghormati mekanisme demokrasi konstitusional. Seorang rekan Anda menuduhnya 'terpapar radikalisme' hanya karena mengkritik keras pemerintah. Sikap Anda yang paling mencerminkan pemahaman anti-radikalisme yang tepat adalah...",
    explanation:
      "Skor 5 (Opsi D) membedakan secara jernih antara kritik demokratis konstitusional (yang justru sehat dalam negara hukum Pancasila) dengan radikalisme ekstrem (penolakan ideologi negara, intoleransi, atau pembenaran kekerasan): meluruskan kekeliruan pelabelan rekan secara tenang dan menanggapi kritik peserta secara substantif berbasis data. Opsi B (skor 4) menanggapi kritik dengan baik tetapi belum meluruskan pelabelan keliru yang bisa merusak iklim demokrasi.",
    options: [
      { label: "A", content: "Mendukung pernyataan rekan dan mencatat identitas pengkritik sebagai pihak anti-pemerintah.", scoreWeight: 1 },
      { label: "B", content: "Mengabaikan komentar rekan dan langsung menjawab kritik peserta forum menggunakan data capaian program daerah.", scoreWeight: 4 },
      { label: "C", content: "Meminta moderator menghentikan sesi tanya jawab agar tidak muncul kritik tajam lagi di forum resmi.", scoreWeight: 2 },
      { label: "D", content: "Meluruskan secara tenang bahwa kritik berbasis data dalam koridor demokrasi konstitusional bukanlah radikalisme, lalu menanggapi substansi masukan peserta secara terbuka dan solutif.", scoreWeight: 5 },
      { label: "E", content: "Menyerahkan penilaian apakah kritik tersebut radikal atau bukan sepenuhnya kepada peserta forum lain.", scoreWeight: 3 },
    ],
  },
  {
    topicSlug: "tkp-anti-radikalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TKP Anti Radikalisme • Level: HOTS Ekstrem",
    content:
      "Algoritma media sosial akhir-akhir ini sering menyajikan konten propaganda bernuansa kebencian identitas dan ajakan membangkang aturan negara ke akun beberapa pegawai muda di unit Anda. Sebagai koordinator kegiatan literasi internal, strategi pencegahan radikalisme paling berkelanjutan adalah...",
    explanation:
      "Skor 5 (Opsi C) membangun daya tangkal (imunitas kognitif) jangka panjang lewat literasi digital kritis, pengenalan cara kerja ruang gema algoritma, penguatan wawasan kebangsaan yang dialogis (bukan doktrinasi kaku), dan keterbukaan ruang diskusi sehat. Opsi E (skor 4) mengedukasi lewat poster namun kurang membangun kemampuan berpikir kritis dan dialog interaktif.",
    options: [
      { label: "A", content: "Memeriksa riwayat tontonan dan ponsel pribadi seluruh pegawai muda setiap awal pekan tanpa pemberitahuan.", scoreWeight: 1 },
      { label: "B", content: "Melarang pegawai mengakses media sosial apa pun meskipun sedang berada di luar jam kerja.", scoreWeight: 2 },
      { label: "C", content: "Mengadakan sesi literasi digital kritis dan diskusi kebangsaan interaktif agar pegawai memahami jebakan ruang gema algoritma, mampu memverifikasi narasi provokatif, serta menumbuhkan budaya dialog inklusif di kantor.", scoreWeight: 5 },
      { label: "D", content: "Menunggu sampai ada pegawai yang terbukti melanggar disiplin baru mengadakan penyuluhan anti-radikalisme.", scoreWeight: 3 },
      { label: "E", content: "Membagikan infografis imbauan bijak bermedia sosial di papan pengumuman dan grup kantor setiap bulan.", scoreWeight: 4 },
    ],
  },
];
