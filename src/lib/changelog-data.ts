export interface ReleaseItem {
  version: string;
  date: string;
  title: string;
  shortTitle: string;
  badge: "Fitur Baru" | "Peningkatan" | "Keamanan";
  summary: string;
  highlights: string[];
  links?: Array<{ label: string; href: string }>;
}

export const CHANGELOG_RELEASES: ReleaseItem[] = [
  {
    version: "v3.6",
    date: "Pembaruan Terbaru (12 Des 2026)",
    title:
      "Rilis v3.6: Direktori & Checklist Anti-TMS 23 Instansi (/instansi), Rapor Radar Kelemahan Sub-Materi di Hasil Tryout, dan Dukungan Kopi Server Sukarela via Tako",
    shortTitle:
      "Direktori & Checklist 23 Instansi, Rapor Radar Kelemahan Tryout, dan Dukungan Server Tako",
    badge: "Fitur Baru",
    summary:
      "Memperkuat persiapan H-9 tutup pendaftaran SSCASN sekaligus evaluasi pasca-tryout: direktori /instansi yang membandingkan lonjakan pelamar 8 Des vs 11 Des dan skema SKB seluruh 23 K/L, checklist berkas anti-TMS khusus instansi yang tersimpan di browser pada tiap halaman /formasi/[slug], Rapor Analisis Kelemahan SKD dengan grafik radar SVG dan tombol 1-klik latih topik paling bocor poin langsung di halaman hasil tryout, serta tombol dukungan kopi server sukarela via Tako dengan komitmen 100% seluruh fitur tetap gratis.",
    highlights: [
      "Direktori Panduan 23 Instansi (/instansi) & Upgrade /formasi/[slug]: tren pelamar 3 hari resmi BKN (8 Des vs 11 Des 2026), rasio pelamar belum submit, filter skema SKB (Full CAT vs Menggugurkan), serta checklist berkas anti-TMS interaktif khusus tiap instansi yang tersimpan otomatis di perangkat.",
      "Rapor Analisis Kelemahan SKD di Halaman Hasil Tryout (/history/[attemptId]/result): grafik Radar SVG penguasaan sub-materi, filter subtes TWK/TIU/TKP, daftar Top 3 Topik Paling Bocor Poin lengkap hitung poin hilang & kecepatan menjawab, tautan modul bacaan prioritas, dan tombol 1-klik Latih 10 Soal Topik Lemah.",
      "Tombol Dukungan Kopi Server Sukarela via Tako (/dukung & Footer/Sidebar): jalur apresiasi sukarela lewat tako.id/prodidi untuk membantu biaya VPS dan operasional, dengan seluruh fitur tryout dan alat bantu tetap 100% gratis tanpa paywall.",
    ],
    links: [
      { label: "Buka Panduan 23 Instansi", href: "/instansi" },
      { label: "Dukung Server via Tako", href: "/dukung" },
    ],
  },
  {
    version: "v3.5",
    date: "12 Des 2026",
    title:
      "Rilis Besar v3.5: Peta 2D Kuadran Emas CPNS 2026 (Gaji vs Persaingan), Ekspansi +19 Paket 2 SKB HOTS & 19 Modul Baru, Update Pelamar BKN 11 Des 2026, serta Hub Passing Grade & Contoh Soal",
    shortTitle:
      "Peta Kuadran Emas 2D, +19 Paket 2 SKB HOTS & 19 Modul Baru, Passing Grade & Contoh Soal",
    badge: "Fitur Baru",
    summary:
      "Rilis besar v3.5 menghadirkan alat visualisasi strategi memilih instansi sekaligus memperluas bank soal SKB secara menyeluruh: Peta 2D Kuadran Emas CPNS 2026 (/kuadran-emas) untuk memetakan 23 instansi nasional berdasarkan rasio pelamar vs gaji dengan filter jurusan dan skema SKB, tambahan 19 Paket 2 SKB HOTS (+190 soal) dan 19 modul materi mendalam sehingga seluruh 24 formasi SKB kini memiliki 2 paket lengkap (total 48 paket SKB, 68 modul kisi-kisi, dan 4.140 soal terverifikasi), pembaruan snapshot pelamar resmi BKN 11 Des 2026, serta hub interaktif /passing-grade dan /contoh-soal tanpa login.",
    highlights: [
      "Peta 2D Kuadran Emas CPNS 2026 (/kuadran-emas): bandingkan seluruh 23 instansi nasional pada sumbu rasio pelamar per kuota (skala logaritmik 1:2 s.d. 1:100) melawan rata-rata batas atas gaji maupun gaji tertinggi, dilengkapi garis median statistik, 4 zona kuadran (Kuadran Emas, Gaji Sultan, Peluang Realistis, Zona Hardcore), filter jurusan live (SMA/SMK, S-1 Manajemen, Hukum, Akuntansi, Informatika, dll.), filter skema SKB, panel detail instansi sticky, dan tabel 23 instansi yang bisa diurutkan.",
      "Ekspansi Besar SKB Paket 2 HOTS (+190 Soal) & 19 Modul Kisi-Kisi Baru (/tryouts/skb & /kisi-kisi): seluruh 24 formasi SKB kini masing-masing memiliki 2 paket latihan lengkap (total 48 paket SKB, 490 soal SKB, dan 68 modul bacaan terbit) memenuhi seluruh antrean request SKB dari peserta.",
      "Update Snapshot Pelamar Resmi BKN 11 Des 2026 12.30 WIB & Jembatan Persiapan SKD (/formasi, /statistik-formasi, /formasi-sepi, /peluang-jurusan): pembaruan angka 1.170.816 pelamar di 23 instansi nasional, perluasan menjadi 55 halaman peluang jurusan live BKN (/peluang-jurusan/[slug]), serta strip latihan SKD cepat langsung di seluruh halaman formasi.",
      "Hub Passing Grade CPNS 2026 (/passing-grade) & Contoh Soal Interaktif Tanpa Login (/contoh-soal): tabel resmi ambang batas seluruh 6 jalur kebutuhan lengkap kalkulator cek lulus & zona aman 3x formasi, plus latihan contoh soal berpembahasan untuk TWK, TIU, TKP, dan SKB tanpa perlu daftar terlebih dahulu.",
      "Penyempurnaan Kualitas Bank Soal, Go API & Panel Admin: normalisasi penuh bobot skor 1-5 pada 12 soal TKP Mini Tryout Seri 2 (100% dari 4.140 soal lolos verifikasi bersih), endpoint Go API /api/casn/kuadran berkecepatan tinggi, tab manajemen Request SKB di /admin, dan perbaikan geolokasi IP pengunjung admin.",
    ],
    links: [
      { label: "Buka Peta Kuadran Emas 2D", href: "/kuadran-emas" },
      { label: "Latihan 48 Paket SKB HOTS", href: "/tryouts/skb" },
      { label: "Baca 68 Modul Kisi-Kisi", href: "/kisi-kisi" },
      { label: "Cek Passing Grade & Contoh Soal", href: "/passing-grade" },
    ],
  },
  {
    version: "v3.4",
    date: "11 Des 2026",
    title:
      "Rilis Besar v3.4: Cek Risiko TMS 60 Detik + Kartu PNG, Mode Tampilan Klasik CAT BKN 1:1, Smart Spaced Repetition Soal Salah (H+1/H+3/H+7), SKB #24 Pranata Lab Pendidikan, Lencana Pejuang & Pengingat Email",
    shortTitle:
      "Cek Risiko TMS 60 Detik, Mode CAT BKN 1:1, Smart SRS Soal Salah, SKB #24 PLP & Lencana Pejuang",
    badge: "Fitur Baru",
    summary:
      "Rilis besar v3.4 melengkapi alur pra-submit menjelang penutupan pendaftaran CPNS 2026 (21 Desember 2026) sekaligus mempersiapkan gelombang latihan CAT SKD menuju Februari 2027: audit 10 titik rawan TMS dalam 60 detik (/cek-tms) plus unduh Kartu Status PNG, jembatan alat anti-TMS & simulasi 3 soal HOTS tanpa login di halaman Formasi, paket SKB #24 Pranata Laboratorium Pendidikan (Kemdiktisaintek), sistem 8 Lencana Pejuang + pengingat email opt-in, Mode Tampilan Klasik CAT BKN 1:1 di ruang ujian, serta penjadwalan ulang otomatis Smart Spaced Repetition (H+1/H+3/H+7) di /drill/wrong.",
    highlights: [
      "Cek Risiko TMS 60 Detik / Audit Pra-Submit SSCASN (/cek-tms): periksa 10 titik paling rawan TMS (kesesuaian prodi ijazah, akreditasi tanggal kelulusan, IPK, usia, e-Meterai & TTD, redaksi surat 2026, format PDF, foto/KTP, syarat khusus, dan skema SKB) untuk mendapatkan skor kesiapan 0-100%, daftar merah perbaikan dengan tautan alat 1-klik, dan ekspor Kartu Status Siap Submit PNG (Story 9:16 & Feed/WA 4:5) 100% lokal di browser.",
      "Jembatan Konversi Formasi & Cuplikan 3 Soal HOTS Tanpa Login (/formasi, /statistik-formasi, /peluang-jurusan, /): strip alat wajib pra-submit 21 Des, tombol 1-ketuk Urut Paling Sepi & tautan Radar Top 20 Sepi di /formasi, serta mini simulasi 3 soal HOTS 2026 (TWK, TIU Figural SVG, TKP) yang bisa langsung dicoba tanpa login.",
      "Formasi SKB #24: Pranata Laboratorium Pendidikan Ahli Pertama (Kemdiktisaintek) lengkap dengan 15 soal HOTS & modul kisi-kisi ke-49 (PermenPANRB 7/2019, kategori peralatan 1-3, K3 & GHS/SDS 16 seksi, BSL 1-4, ISO/IEC 17025:2017, kalibrasi-verifikasi, dan limbah B3 PP 22/2021) memenuhi request peserta di /tryouts/skb.",
      "Sistem 8 Lencana Pejuang & Pengingat Email Mingguan Opt-In (/dashboard & /profile): lencana pencapaian otomatis berbasis progres nyata (Akun Aman, Target Terkunci, Langkah Pertama, Tembus PG, Penakluk HOTS 2026, Pejuang Konsisten, Kuasai Kisi-Kisi, Petarung Arena) serta pengaturan pengingat email jadwal & Tryout Akbar yang bisa diaktifkan atau dimatikan 1-klik kapan saja.",
      "Mode Tampilan Klasik CAT BKN 1:1 (/exam/[attemptId]) & Smart Spaced Repetition (/drill/wrong): beralih 1-klik antara tampilan modern CPNSbisa! dan tampilan biru-putih klasik CAT BKN (grid Hijau Dijawab, Merah Kosong, Kuning Ragu, Simpan & Lanjutkan), ditambah algoritma pengulangan berjarak otomatis H+1, H+3, dan H+7 untuk soal salah sampai dikuasai 2x benar beruntun.",
    ],
    links: [
      { label: "Coba Cek Risiko TMS 60 Detik", href: "/cek-tms" },
      { label: "Cari Formasi Paling Sepi", href: "/formasi" },
      { label: "Latihan SKB Pranata Lab Pendidikan", href: "/tryouts/skb" },
      { label: "Buka Smart SRS Soal Salah", href: "/drill/wrong" },
    ],
  },
  {
    version: "v3.3",
    date: "11 Des 2026",
    title:
      "Rilis v3.3: Tryout Akbar SKD CPNS 2026 Edisi HOTS Ekstrem Seri 3 (Ultra Kompleks - Full 110 Soal), 12 Visual Matriks/Tabel/Grafik Baru & Penguatan Keamanan Full-Stack",
    shortTitle:
      "Tryout Akbar SKD 2026 HOTS Ekstrem Seri 3 (110 Soal Ultra Kompleks) & 12 Visual SVG/Tabel Baru",
    badge: "Fitur Baru",
    summary:
      "Rilis v3.3 menghadirkan paket latihan SKD dengan tingkat kesulitan paling menantang di CPNSbisa!: Tryout Akbar SKD CPNS 2026 Edisi HOTS Ekstrem Seri 3 (Ultra Kompleks - Full 110 Soal) berstandar KepmenPANRB Nomor 674 Tahun 2026 lengkap dengan 12 visual baru (Matriks Figural 3x3 SVG, XOR garis/strip, grafik batang, dan tabel optimasi multi-kendala), pengumuman live baru, serta pengerasan keamanan autentikasi, rate-limit, dan integritas tryout.",
    highlights: [
      "30 Soal TWK Ultra Kompleks: studi kasus berlapis konflik norma konstitusi (MK, MA, Perppu, UU 13/2022), konflik kepentingan & gratifikasi terselubung, ancaman nirmiliter hibrida (siber, disinformasi, TPPU), kedaulatan maritim/digital, dan sintaksis + EYD V tingkat lanjut.",
      "35 Soal TIU Ultra Kompleks + 12 Visual Baru: silogisme majemuk De Morgan, penalaran induktif bias seleksi & base-rate fallacy, analitis 6-7 variabel multi-kendala, deret & matriks bilangan berlapis, Kecukupan Data A-E, tabel optimasi & grafik batang, serta 5 soal Figural & Matriks 3x3 SVG (termasuk XOR garis & strip) tanpa analogi kata lama.",
      "45 Soal TKP Dilema Etis Abu-Abu ASN BerAKHLAK: seluruh 5 opsi disusun realistis dan sopan dengan gradasi skor 1-5 yang tajam mencakup krisis layanan publik, ego sektoral lintas instansi, tata kelola AI & UU PDP 2022, konflik tenggat profesional, dan deteksi dini radikalisme halus.",
      "Pengerasan Keamanan & Integritas Tryout: perlindungan linking Google OAuth, rate-limit terisolasi, pencegahan kebocoran soal kuis harian/tryout aktif, serta pengetatan Content-Security-Policy (CSP).",
    ],
    links: [
      { label: "Kerjakan HOTS Ekstrem Seri 3", href: "/tryouts/skd" },
      { label: "Cek Peta Kisi-Kisi SKD 2026", href: "/kisi-kisi" },
      { label: "Latihan Matriks Figural 3x3", href: "/latihan-matriks" },
    ],
  },
  {
    version: "v3.2",
    date: "10 Des 2026",
    title:
      "Rilis v3.2: Generator Sanggah Administrasi TMS 2026, Sinkronisasi Akun Formasi & Checklist Antar Perangkat, Mini Tryout SKD 30 Soal Seri 2, Misi Hari 1 & Footer Editorial Obsidian Pine",
    shortTitle:
      "Generator Sanggah TMS 2026, Sinkron Akun Formasi/Checklist, Mini Tryout SKD 30 Soal & Footer Baru",
    badge: "Fitur Baru",
    summary:
      "Rilis v3.2 melengkapi persiapan menuju penutupan pendaftaran (21 Des 2026), Masa Sanggah (9-11 Jan 2027), hingga pemanasan SKD CAT: alat cek kelayakan & generator kalimat sanggah TMS 2026 (/sanggah-administrasi), sinkronisasi lintas perangkat untuk Formasi Tersimpan & Checklist Berkas ke akun login (/api/user/sync), URL filter yang bisa disalin & dibagikan di /formasi, Mini Tryout SKD 30 Soal Seri 2 + kartu Misi Hari 1 di Dashboard, serta desain ulang Footer Editorial Obsidian Pine di seluruh 27 halaman publik.",
    highlights: [
      "Cek Kelayakan & Generator Kalimat Sanggah Administrasi TMS 2026 (/sanggah-administrasi): uji cepat 7 kategori alasan TMS dari verifikator (akreditasi, jurusan, IPK, meterai, surat, dokumen khusus, vs kesalahan pelamar) dan susun kalimat sanggah baku sopan 3 gaya nada lengkap dengan penghitung karakter (100% lokal di browser).",
      "Sinkronisasi Akun Lintas Perangkat (/api/user/sync): Formasi Tersimpan di /formasi dan progres centang Checklist di /checklist kini otomatis bergabung & tersinkron ke akun login (HP dan laptop tidak lagi terpisah di browser lokal).",
      "URL Filter Otomatis & Tombol Salin Link Pencarian (/formasi): setiap pilihan instansi, jurusan, jabatan, lokasi, dan urutan langsung tersimpan di URL sehingga mudah dibagikan ke teman atau grup WA/X.",
      "Aktivasi Member Baru & Mini Tryout SKD CPNS 2026 Seri 2 (30 Soal Cepat): kartu Misi Hari 1 di /dashboard untuk mulai dari Kuis 5 soal, Diagnostik 15 soal, atau Mini Tryout 30 soal Seri 2 baru (8 TWK, 10 TIU, 12 TKP, 30 menit) sesuai KepmenPANRB 674/2026.",
      "Footer Editorial Obsidian Pine di 100% Halaman Publik: desain penutup gelap berkarakter dengan 3 kolom navigasi CPNS 2026, disclaimer transparan, dan ruang aman dari tombol mengambang di desktop maupun mobile.",
    ],
    links: [
      { label: "Buka Generator Sanggah TMS", href: "/sanggah-administrasi" },
      { label: "Coba Mini Tryout SKD 30 Soal", href: "/tryouts/skd" },
      { label: "Cari & Bagikan Link Formasi", href: "/formasi" },
      { label: "Checklist Berkas Tersinkron", href: "/checklist" },
    ],
  },
  {
    version: "v3.1",
    date: "10 Des 2026",
    title:
      "Rilis v3.1: SKB Penyuluh Hukum (Kemenkum), Checklist Penyederhanaan Berkas CPNS 2026, Pemulihan Lupa Sandi, Filter Jurusan 1-Ketuk & Jembatan Persiapan SKD",
    shortTitle:
      "SKB Penyuluh Hukum Kemenkum, Checklist Berkas 2026 Terbaru, Lupa Sandi & Filter Jurusan 1-Ketuk",
    badge: "Fitur Baru",
    summary:
      "Rilis v3.1 merespons langsung masukan pengguna dan pola pemakaian terbanyak: penambahan formasi SKB #23 Penyuluh Hukum Ahli Pertama (Kemenkum) lengkap dengan 15 soal HOTS & modul kisi-kisi BPHN/KUHP Baru, pembaruan Checklist Berkas sesuai penyederhanaan resmi BKN 2026, alur pemulihan Lupa Kata Sandi di /login, chip filter jurusan 1-ketuk ramah HP di /formasi, tombol aksi langsung Surat Lamaran & Kartu Target dari detail formasi, serta jembatan Tes Diagnostik SKD 10 Menit menuju CAT Februari 2027.",
    highlights: [
      "Formasi SKB #23: Penyuluh Hukum Ahli Pertama (Kementerian Hukum) lengkap dengan 15 soal HOTS & modul rangkuman ke-48 mencakup BPHN, Kadarkum/Desa Sadar Hukum, UU 16/2011 Bantuan Hukum, Paralegal, UU 13/2022, KUHP Baru (UU 1/2023), dan Diversi SPPA (memenuhi permintaan peserta di /skb-requests).",
      "Checklist Berkas Diperbarui Sesuai Penyederhanaan CPNS 2026 (/checklist): memisahkan dokumen wajib nasional 2026 (Transkrip, KTP, Swafoto, Surat Lamaran/Pernyataan + Meterai Rp10.000) dari syarat opsional instansi (pasfoto tidak lagi wajib nasional, batas pindah 5 tahun sesuai regulasi terbaru).",
      "Pemulihan Akun & Lupa Kata Sandi Mandiri (/login): pengguna akun Gmail dapat langsung masuk instan 1-klik lewat Google tanpa reset, sedangkan pengguna email non-Gmail dapat mengirim permintaan reset kata sandi langsung dari formulir /login.",
      "Filter Jurusan 1-Ketuk & Aksi Langsung dari Formasi (/formasi & /statistik-formasi): tambah 9 chip jurusan populer ramah mobile (SLTA, SMK, S-1 Hukum, Manajemen, Akuntansi, Informatika, Komunikasi, Ners, Dokter) serta tombol langsung Buat Surat Lamaran, Kartu Target PNG, Cek e-Meterai, dan Uji Skor SKD di setiap detail formasi.",
      "Jembatan Persiapan SKD Februari 2027 & Peningkatan Kualitas UI/Keamanan: tambah ajakan Tes Diagnostik SKD 10 Menit di 48 halaman instansi/jurusan, naikkan kartu ulasan pasca-tryout ke bagian atas halaman hasil, pengerasan keamanan OAuth & cache RSC Nginx, serta pembersihan penuh audit antislop & warning build.",
    ],
    links: [
      { label: "Latihan SKB Penyuluh Hukum", href: "/tryouts/skb" },
      { label: "Cek Checklist Berkas 2026", href: "/checklist" },
      { label: "Filter Formasi 1-Ketuk", href: "/formasi" },
      { label: "Tes Diagnostik SKD 10 Menit", href: "/diagnostik" },
    ],
  },
  {
    version: "v3.0",
    date: "9 Des 2026",
    title:
      "Rilis Besar v3.0: Simulasi Posisi e-Meterai & Cek PDF Mendalam, Kartu Target CPNS 2026 (PNG 9:16), Login Google 1-Klik + Onboarding Instansi, Template Surat Resmi Instansi & 48 Halaman Panduan SEO",
    shortTitle:
      "Simulasi e-Meterai Anti-TMS, Kartu Target PNG 9:16, Login Google 1-Klik & 48 Halaman Instansi/Jurusan",
    badge: "Fitur Baru",
    summary:
      "Rilis besar v3.0 memperkuat seluruh alur persiapan pendaftaran dan CAT CPNS 2026: simulasi interaktif posisi e-Meterai vs meterai tempel & inspeksi PDF mendalam (enkripsi, jumlah halaman, sertifikat digital) di /alat-berkas, generator Kartu Target & Peluang CPNS 2026 siap unduh PNG 9:16 dan 4:5 (/kartu-target), masuk/daftar 1-klik pakai akun Google OAuth 2.0 + onboarding target instansi opsional, upgrade template resmi instansi di /generator-surat (23/23 logo instansi), 48 halaman panduan Instansi & Jurusan dengan kartu OpenGraph dinamis, serta pembaruan identitas logo CPNSbisa! dan optimasi kecepatan server.",
    highlights: [
      "Simulasi Posisi e-Meterai & TTD Anti-TMS + Inspeksi PDF Mendalam (/alat-berkas?tab=emeterai): uji tata letak kotak e-Meterai (dilarang menyentuh QR Code) vs Meterai Tempel Fisik (wajib mengenai sebagian meterai & kertas) langsung di kertas A4 atau scan surat lokal, lengkap dengan deteksi jarak milimeter, cek PDF terkunci password (/Encrypt), estimasi halaman, dan deteksi sertifikat digital (/Sig) agar tidak dikompres ulang.",
      "Kartu Target & Peluang CPNS 2026 Siap Share PNG (/kartu-target): buat kartu ala boarding pass resmi beresolusi tinggi ukuran Story 9:16 (1080x1920) dan Feed/X 4:5 (1080x1350) dengan 3 edisi desain (Kartu Kandidat, Midnight Gold, & Kertas Spidol), lengkap dengan emblem berwarna resmi instansi, grafik ring skor SKD KepmenPANRB 674/2026, serta akses 1-klik langsung dari Dashboard member.",
      "Masuk & Daftar 1-Klik dengan Google OAuth 2.0 + Onboarding Instansi Incaran (/onboarding): pendaftaran dan login lebih cepat serta aman memakai akun Google (PKCE), dilengkapi alur opsional pemilihan instansi & formasi incaran dengan autocomplete BKN, normalisasi otomatis nama instansi, dan kartu Instansi Incaranmu di Dashboard.",
      "Template Surat Resmi Instansi 2026 & 23/23 Logo Instansi (/generator-surat): dukungan redaksi resmi BPK RI (9 poin), Kejaksaan RI Jaksa (7 poin), dan Kemendikdasmen (Lampiran III), PDF A4 bersih tanpa kotak meterai tercetak, direktori portal 23 instansi, serta kelengkapan 23/23 logo resmi termasuk Kemdiktisaintek.",
      "48 Halaman Panduan Instansi & Jurusan CPNS 2026 + Rebranding & Performa Server: 23 halaman khusus /formasi/[slug] dan 25 halaman /peluang-jurusan/[slug] lengkap dengan kartu OpenGraph dinamis & rich snippets, identitas logo & ikon PWA CPNSbisa! terbaru, halaman Kebijakan Privasi & Syarat Ketentuan, penguatan keamanan API/rate-limit, serta percepatan muat halaman lewat Nginx HTTP/2 dan cache SSR.",
    ],
    links: [
      { label: "Coba Simulasi e-Meterai & Cek PDF", href: "/alat-berkas?tab=emeterai" },
      { label: "Buat Kartu Target PNG 9:16", href: "/kartu-target" },
      { label: "Buka Generator Surat Resmi 2026", href: "/generator-surat" },
      { label: "Jelajahi 23 Instansi CPNS 2026", href: "/formasi" },
    ],
  },
  {
    version: "v2.9",
    date: "Rilis Sebelumnya",
    title: "Rilis v2.9: Seri Video Bedah TIU 12 Episode (Cloudflare R2), Simulator Matriks 3x3 Tanpa Batas, Radar Formasi Sepi, Generator Surat SSCASN, Simulasi Ranking 40/60 & Heatmap Waktu CAT",
    shortTitle: "Seri Video Bedah TIU 12 Eps, Matriks 3x3, Radar Formasi Sepi & Generator Surat",
    badge: "Fitur Baru",
    summary:
      "Rilis v2.9 menghadirkan 6 alat baru berdaya guna tinggi untuk pejuang CPNS 2026: halaman seri video vertikal Bedah TIU Bareng Mimin 12 episode lengkap dengan mini kuis interaktif, simulator prosedural Matriks Figural 3x3 tanpa batas, radar otomatis formasi paling sepi peminat per jurusan, generator surat lamaran & 5 poin SSCASN 100% lokal di browser, simulator integrasi ranking 40% SKD + 60% SKB + batas 3x formasi, serta Heatmap Manajemen Waktu per nomor soal di hasil simulasi CAT.",
    highlights: [
      "Seri Video Bedah TIU Bareng Mimin 12 Episode (/bedah-tiu): pemutar vertikal 9:16 cepat via Cloudflare R2 lengkap dengan kontrol kecepatan (1x/1.25x/1.5x), kotak Awas Jebakan Klasik BKN, catatan rumus cepat 3 langkah, uji paham 1 soal asli interaktif per episode, pelacakan progres tonton lokal, dan deep-link langsung per episode (?ep=1 s.d. ?ep=12).",
      "Simulator Matriks Figural 3x3 Tanpa Batas (/latihan-matriks): generator soal visual SVG prosedural dengan 6 keluarga pola resmi KepmenPANRB 674/2026 (Rotasi Bertahap, Distribusi Latin, Aritmetika Elemen, XOR Garis, Pergeseran Grid 3x3, dan HOTS Kombinasi 2 Aturan), lengkap dengan sorotan kotak kunci per langkah pembahasan, pintasan keyboard A-E, dan mode timer 45 detik.",
      "Radar Formasi Paling Sepi & Peluang Tertinggi (/formasi-sepi): mengurutkan otomatis Top 20 formasi berpeluang paling longgar per jurusan dari 21.429 formasi BKN dan data pelamar resmi, filter jenis kebutuhan (Umum, Cum Laude, Disabilitas, Papua, Diaspora), serta tombol langsung ke Bandingkan Formasi dan Generator Surat.",
      "Generator Surat Lamaran & Pernyataan 5 Poin SSCASN (/generator-surat): berjalan 100% lokal di browser tanpa mengirim data pribadi ke server, menyediakan 3 template resmi (Surat Lamaran CPNS 2026, Pernyataan 5 Poin BKN, Tidak Pindah 10 Tahun), pratinjau kertas A4 live, ekspor PDF siap cetak & Word (.doc), serta pre-fill otomatis dari Radar Formasi Sepi.",
      "Simulator Ranking 40% SKD + 60% SKB & Rasio 3x Kuota (/simulasi-ranking): menghitung skor SKB minimal untuk menyalip pesaing dengan 6 kategori kebutuhan resmi, preset bobot CAT/Non-CAT, bonus +10% KDKMP/KNMP, afirmasi Sertifikat Pendidik (SKB 100), dan referensi pelamar BKN 2026.",
      "Heatmap Manajemen Waktu CAT per Nomor (/exam/[id] & /history/[id]/result) + Kartu Pratinjau Share Dinamis: merekam durasi pengerjaan per nomor (termasuk soal dilewati), menampilkan peta warna kecepatan per subtes, Top 5 soal penguras waktu dengan tautan langsung ke nomor soal di pembahasan (?q=N), kartu OpenGraph khusus per fitur saat dibagikan ke WA/Telegram, serta perapihan chat tamu tanpa error 401.",
    ],
    links: [
      { label: "Tonton 12 Episode Bedah TIU", href: "/bedah-tiu" },
      { label: "Coba Simulator Matriks 3x3", href: "/latihan-matriks" },
      { label: "Cek Radar Formasi Sepi", href: "/formasi-sepi" },
      { label: "Buat Surat Lamaran & 5 Poin", href: "/generator-surat" },
      { label: "Simulasi Ranking SKD + SKB", href: "/simulasi-ranking" },
    ],
  },
  {
    version: "v2.8",
    date: "Rilis Sebelumnya",
    title: "Rilis Besar v2.8: Salinan Resmi KepmenPANRB 674/2026 (Lampiran I & II), Tryout Akbar HOTS Ekstrem (110 Soal), +7 Fitur Baru & Akomodasi CAT Netra",
    shortTitle: "Salinan Resmi KepmenPANRB 674/2026, Tryout HOTS Ekstrem & +7 Fitur Baru",
    badge: "Fitur Baru",
    summary:
      "Rilis besar v2.8 menyelaraskan seluruh ekosistem CPNSbisa! dengan naskah salinan resmi 24 halaman KepmenPANRB Nomor 674 Tahun 2026 (jdih.menpan.go.id), menghadirkan paket Tryout Akbar SKD 2026 Edisi HOTS Ekstrem (110 soal), meluncurkan 7 fitur baru persiapan CPNS 2026 (Sprint TIU, Tes Diagnostik, Bandingkan Formasi, Simulator Gaji PNS, Rencana Belajar, Ruang Belajar Bareng, & Upgrade Alat Berkas), dukungan durasi akomodasi disabilitas sensorik netra 130/120 menit, serta normalisasi penuh bobot TKP 1-5 pada seluruh 3.070 soal.",
    highlights: [
      "Penyelarasan Penuh Salinan Resmi KepmenPANRB 674/2026 (Lampiran I & II, ditetapkan 20 November 2026): nomenklatur resmi Empat Konsensus Kebangsaan & Tes Intelegensia Umum (TIU), peta kisi-kisi akurat (Perbandingan Kuantitatif 2-3 data & Soal Cerita tetap resmi bersama Penalaran Induktif & Penalaran Matriks), tabel lengkap Ambang Batas 6 Kategori (Umum 65/80/166, Cum Laude & Diaspora 311/TIU 85, Disabilitas & Putra/Putri Papua 286/TIU 60, Olahragawan Berprestasi Kemenpora), ketentuan pakai nilai SKD 2024, ketentuan SKB 80/100 soal, serta tautan langsung PDF JDIH PANRB di /kisi-kisi.",
      "Upgrade Kalkulator SKD+SKB & Halaman Hasil Tryout (/calculator & /history/[id]/result): selector interaktif 6 kategori penetapan kebutuhan Lampiran II, simulasi otomatis status ambang batas lintas kategori di hasil tryout SKD, serta opsi tambahan nilai +10% maks SKB bagi pelamar SDM KDKMP/KNMP dengan TPK >= 120.",
      "Akomodasi Durasi CAT Disabilitas Sensorik Netra (/tryouts/skd, /tryout-akbar, /tryouts/skb): opsi resmi durasi 130 menit (SKD) dan 120 menit (SKB 90 mnt) pada Mode Standar sesuai Bagian F.2.b dan G.3.b KepmenPANRB 674/2026.",
      "Paket Baru Tryout Akbar SKD CPNS 2026: Edisi HOTS Ekstrem (Full 110 Soal) + Normalisasi 136 Soal TKP Arsip: 30 TWK penalaran konstitusi/integritas/bahasa, 35 TIU HOTS lengkap 11 visual SVG & tabel data baru, 45 TKP dilema etis kompleks (AI/UU PDP/SPBE/anti-radikalisme), serta verifikasi 100% bersih pada seluruh 3.070 soal & 47 materi.",
      "7 Fitur Baru Persiapan CPNS 2026 + Upgrade Landing 1920x1080 & Audit Keamanan: Sprint TIU 60 Detik (/sprint-tiu), Tes Diagnostik Cepat (/diagnostik), Bandingkan Formasi (/banding-formasi), Simulator Gaji & Tukin PNS (/gaji-pns), Rencana Belajar Adaptif (/rencana-belajar), Ruang Belajar Bareng (/ruang-belajar), upgrade Alat Berkas SSCASN (/alat-berkas), penyempurnaan tata letak Full HD 1920x1080, serta penguatan keamanan API & rate limit.",
    ],
    links: [
      { label: "Baca Peta & Ambang Batas 674/2026", href: "/kisi-kisi" },
      { label: "Coba Tryout HOTS Ekstrem 110 Soal", href: "/tryouts/skd" },
      { label: "Buka Kalkulator 6 Kategori", href: "/calculator" },
      { label: "Coba Sprint TIU & Diagnostik", href: "/sprint-tiu" },
    ],
  },
  {
    version: "v2.7",
    date: "Rilis Sebelumnya",
    title: "Upgrade Kurikulum SKD CPNS 2026 (KepmenPANRB 674/2026): +210 Soal Baru (Mudah s.d. HOTS), Peta Kisi-Kisi 2024 vs 2026, 4 Modul Baru & 18 Trik TIU",
    shortTitle: "Kurikulum Resmi SKD 2026 (KepmenPANRB 674/2026) & +210 Soal Baru",
    badge: "Fitur Baru",
    summary:
      "Rilis besar v2.7 menyelaraskan seluruh ekosistem CPNSbisa! dengan kisi-kisi resmi terbaru SKD CPNS 2026 berdasarkan KepmenPANRB Nomor 674 Tahun 2026. Tersedia 210 soal baru orisinal bertingkat dari level Mudah hingga HOTS Ekstrem, tabel perbandingan kisi-kisi 2024 vs 2026 di /kisi-kisi, 4 modul rangkuman baru, 6 trik cepat TIU baru (total 18 rumus), 10 flashcard baru, 47 visual SVG Matriks 3x3 & tabel data crisp, serta pembaruan otak Mimin AI.",
    highlights: [
      "Tryout Akbar SKD CPNS 2026 Edisi KepmenPANRB 674/2026 (Full 110 Soal / 100 Menit): simulasi penuh 100% kurikulum baru tanpa soal lama Analogi/Ketidaksamaan, mencakup TWK Empat Konsensus Kebangsaan & Bahasa Indonesia (30 soal), TIU kurikulum 2026 (35 soal), dan TKP Adaptasi Perkembangan TIK modern termasuk AI & keamanan data (45 soal).",
      "Mini Drill TIU Kisi-Kisi Baru 2026 (100 Soal Progresif: Mudah, Sedang, Sulit, hingga HOTS Ekstrem): khusus melatih 8 materi baru TIU 2026 yaitu Silogisme 3 Premis & Narasi, Memperkuat/Memperlemah Argumen, Penalaran Induktif, Perkalian & Pembagian Setara, Matriks Deret & Pola Bilangan Tabel, Kecukupan Data (Aljabar, Bilangan, Soal Cerita), Tabel Pernyataan (Kombinasi & Optimal), serta Figural Penalaran Matriks 3x3 SVG.",
      "Peta Perubahan Kisi-Kisi SKD 2024 vs 2026 (/kisi-kisi) + 4 Modul Rangkuman Baru: filter interaktif per subtes (TWK, TKP, TIU) dan tombol khusus materi yang berubah, ditambah 4 modul lengkap untuk Penalaran Induktif, Kecukupan Data, Tabel Pernyataan Optimal, dan Penalaran Matriks 3x3.",
      "18 Trik Cepat TIU (/trik-tiu), +10 Flashcard 2026 (/flashcards) & Upgrade Mimin AI (/ai-tutor): tambahan 6 rumus cepat 2026 dengan uji soal interaktif langsung di tiap kartu, 47 diagram SVG Matriks 3x3 & tabel data responsif, serta perapihan presisi UI mobile di seluruh halaman.",
    ],
    links: [
      { label: "Lihat Peta Kisi-Kisi 2024 vs 2026", href: "/kisi-kisi" },
      { label: "Kerjakan Tryout Akbar & Mini Drill 2026", href: "/tryouts/skd" },
      { label: "Buka 18 Trik Cepat TIU 2026", href: "/trik-tiu" },
    ],
  },
  {
    version: "v2.6",
    date: "Rilis Sebelumnya",
    title: "Cheat Sheet & 12 Trik Cepat TIU Interaktif (/trik-tiu) serta Analisis Skor vs Target Cutoff 3x Formasi di Hasil Tryout SKD",
    shortTitle: "Cheat Sheet 12 Trik Cepat TIU & Analisis Cutoff Target SKD",
    badge: "Fitur Baru",
    summary:
      "Rilis v2.6 menambahkan halaman Cheat Sheet & 12 Trik Cepat TIU (/trik-tiu) dengan latihan interaktif 1 soal per kartu yang bisa diakses gratis tanpa login, serta kartu Analisis Target Instansi & Estimasi Cutoff 3x Formasi langsung di halaman Hasil Tryout SKD lengkap dengan pre-fill otomatis ke Kalkulator SKD+SKB.",
    highlights: [
      "Cheat Sheet & 12 Trik Cepat TIU (/trik-tiu): rangkuman 12 rumus cepat terverifikasi (berhitung pecahan per-8, perbandingan senilai/berbalik nilai, berpapasan vs menyusul, E-J-O-T-Y deret huruf, silogisme & penalaran analitis, sampai figural spasial dengan diagram WebP asli), dilengkapi 3 tabel hafalan instan, latihan 1 soal interaktif per trik, dan tombol 1-klik Drill 10 Soal Topik Ini.",
      "Analisis Target Instansi & Estimasi Cutoff 3x Formasi di Hasil Tryout SKD (/history/[attemptId]/result): membandingkan skor SKD kamu terhadap Passing Grade (311) dan 3 tingkat persaingan simulasi (Sedang 370, Ketat 405, Favorit 435), menampilkan progres dari skor terbaik sebelumnya, subtes prioritas tercepat untuk dikejar, serta tombol pre-fill langsung ke Kalkulator SKD+SKB.",
      "Pre-fill otomatis Kalkulator Integrasi (/calculator?twk=...&tiu=...&tkp=...): membawa skor TWK, TIU, dan TKP langsung dari hasil tryout SKD ke simulasi 40% SKD + 60% SKB dan aturan 3x formasi.",
      "Perapihan UI Mobile Dashboard, Tryout, dan Footer Media Sosial: tombol mulai tryout lebih tegas di layar HP 360px-414px dan tautan Discord, TikTok, serta Threads di footer mobile kini rapi sejajar tanpa terpotong tombol mengambang.",
    ],
    links: [
      { label: "Buka 12 Trik Cepat TIU", href: "/trik-tiu" },
      { label: "Coba Tryout SKD & Cek Analisis Target", href: "/tryouts/skd" },
      { label: "Buka Kalkulator SKD+SKB", href: "/calculator" },
    ],
  },
  {
    version: "v2.5",
    date: "Rilis Sebelumnya",
    title: "Mabar Duel 1v1 Tryout Cepat + Kartu Hasil PNG, Kuesioner Review Tryout & Perapihan UI Mobile",
    shortTitle: "Mabar Duel 1v1 (Share Link + Kartu PNG) & Review Pasca-Tryout",
    badge: "Fitur Baru",
    summary:
      "Rilis v2.5 menghadirkan arena Mabar / Duel 1v1 Tryout Cepat (/duel) lengkap dengan undangan link & kode room, progres lawan secara live, ekspor Kartu Skor Duel PNG (4:5 WA/Feed & 9:16 Story), fitur Kuesioner Review pasca-tryout + testimoni terverifikasi di beranda, serta perapihan UI mobile antislop.",
    highlights: [
      "Mabar / Duel 1v1 Tryout Cepat (/duel & /duel/[code]): buat room 5, 10, atau 15 soal (Campuran SKD, TWK, TIU, TKP, atau SKB) berdurasi 3-10 menit, bagikan link room via WhatsApp/Discord, adu cepat dengan bar progres lawan secara live, plus dukungan Rematch instan & pembahasan soal bersama.",
      "Kartu Hasil Duel PNG Siap Kirim (4:5 WA/Feed & 9:16 Story): generate kartu perbandingan skor 1v1 (Skor Kamu vs Lawan, akurasi, waktu pengerjaan, dan jejak jawaban per nomor) langsung di browser lalu bagikan atau unduh sebagai gambar PNG.",
      "Kuesioner Review Pasca-Tryout & Testimoni Terverifikasi (/history/[attemptId]/result & /admin): peserta bisa memberi rating dan ulasan singkat setelah tryout untuk dikurasi admin dan tampil di Landing Page.",
      "Perapihan UI Mobile & Alur Undangan: strip countdown jadwal lebih ringkas di layar 390px-768px dan dukungan redirect ?next= di /login serta /register saat teman membuka link undangan room duel.",
    ],
    links: [
      { label: "Main Duel 1v1 Lawan Teman", href: "/duel" },
      { label: "Ikut Tryout Akbar Mingguan", href: "/tryout-akbar" },
      { label: "Gabung Discord Komunitas", href: "https://discord.gg/eQbHjGKwhn" },
    ],
  },
  {
    version: "v2.4",
    date: "Rilis Sebelumnya",
    title: "Sertifikat Kelulusan PDF A4 + QR Verifikasi, Export PDF Pembahasan, Undo & Review CAT, Rekomendasi Modul, serta Audit Keamanan v8",
    shortTitle: "Sertifikat Kelulusan PDF + QR, Export Pembahasan PDF & Undo CAT",
    badge: "Fitur Baru",
    summary:
      "Rilis besar v2.4 menghadirkan Sertifikat Kelulusan Tryout PDF A4 resmi dengan QR verifikasi publik bagi peserta yang lulus Passing Grade, fitur Export PDF Hasil & Buku Pembahasan lengkap, sistem Undo/Kosongkan dan Review Jawaban sebelum kumpulkan di ruang ujian CAT, Rekomendasi Modul Bacaan otomatis berdasarkan topik terlemah, pencarian & filter lengkap di Pembahasan serta Materi, FAQ di Landing Page, dan perapihan UI Result, Tryout Akbar, serta header CAT mobile.",
    highlights: [
      "Sertifikat Kelulusan Digital PDF A4 Landscape + QR Verifikasi Publik (/sertifikat/[attemptId] & /sertifikat/verifikasi/[attemptId]): otomatis terbit bagi peserta yang lulus seluruh Nilai Ambang Batas (Passing Grade), siap cetak dengan bingkai formal, skor per subtes, stempel digital, QR verifikasi keaslian dari server, plus daftar Sertifikat Kelulusan Saya di /progress dan panel Sertifikat Terbit di /admin.",
      "Export PDF Hasil Ujian & Buku Pembahasan (/api/history/[attemptId]/review-pdf): unduh catatan belajar A4 Portrait multi-halaman berisi ringkasan skor, tabel subtes, seluruh soal, penanda kunci & jawaban kamu, serta pembahasan lengkap. Tersedia pilihan PDF Lengkap maupun khusus PDF Soal Salah.",
      "Sistem Undo / Kosongkan Pilihan & Review Jawaban Sebelum Submit di ruang ujian CAT (/exam/[attemptId]): kembalikan perubahan jawaban terakhir hingga 30 langkah (tombol Undo / Ctrl+Z / U), kosongkan pilihan (Backspace), dan periksa daftar soal Kosong/Ragu/Terjawab lewat modal Review interaktif yang bisa langsung diklik loncat sebelum mengumpulkan.",
      "Rekomendasi Modul Bacaan Prioritas di /progress: memperluas TopicRadarChart dengan 4 rekomendasi modul materi yang perlu dibaca duluan berdasarkan skor topik terendah, lengkap dengan estimasi waktu baca dan tombol 1-klik Baca Modul & Latih 10 Soal.",
      "Filter & Pencarian Lengkap di Pembahasan Soal (/history/[attemptId]/review) dan Materi (/materials): cari soal berdasarkan kata kunci teks/pembahasan, filter Subtes, Topik, Status (Salah/Belum Maksimal, Benar, Kosong, Bookmark), serta filter Topik, Status Baca, dan Urutkan di daftar Materi.",
      "Perapihan UI & Keamanan: header CAT mobile 390px bebas tabrakan, tata letak baru halaman Result & Tryout Akbar, bagian FAQ + tautan header di Landing Page, Chat Komunitas khusus member login, hardening API rate-limit & fetch jadwal BKN, serta perbaikan Audit Keamanan v8.",
    ],
    links: [
      { label: "Lihat Sertifikat & Progres Saya", href: "/progress#sertifikat" },
      { label: "Ikut Tryout Akbar Mingguan", href: "/tryout-akbar" },
      { label: "Buka Materi & Filter Kisi-kisi", href: "/materials" },
      { label: "Gabung Discord Komunitas", href: "https://discord.gg/eQbHjGKwhn" },
    ],
  },
  {
    version: "v2.3",
    date: "Rilis Sebelumnya",
    title: "Ekspansi Bank Soal 2.320+ Soal (+5 Tryout Full SKD & 30 Figural Visual Asli), Drop Harian +100 Soal/Hari & Audit v5",
    shortTitle: "Bank Soal 2.320+ Soal, 30 Figural Visual & Drop Harian 07.00 WIB",
    badge: "Fitur Baru",
    summary:
      "Bank soal CPNSbisa! melonjak lebih dari 2x lipat menjadi 2.320 soal (40 paket) dengan tambahan 5 Tryout SKD Full 110 Soal, 30 soal TIU Figural & Spasial bergambar asli WebP, 6 Bank Latihan Arsip 2026, program rilis otomatis +100 soal baru tiap 07.00 WIB, tab filter subtes di /tryouts/skd, serta penguatan integritas & kecepatan Audit v5.",
    highlights: [
      "Ekspansi besar +1.180 soal baru terverifikasi & terklasifikasi ke 17 topik resmi SKD (total sekarang 2.320 soal dalam 40 paket): 5 paket Tryout Akbar SKD Full 110 Soal baru (Paket 4 s.d. Paket 8, komposisi 30 TWK + 35 TIU + 45 TKP bobot asli 5-4-3-2-1) serta 6 paket Bank Latihan Arsip 2026 (TWK, TIU, TKP Set A & B).",
      "Paket baru Bank Soal TIU Figural & Spasial Visual Asli (30 soal): diagram jaring-jaring kubus 3D, seri pola vektor, ketidaksamaan, dan persamaan gambar beresolusi tinggi tanpa watermark, ditambah auto-visualisasi tabel perbandingan kuantitatif (X/Y, P/Q) dan deret angka/huruf.",
      "Program Drop Bank Soal Harian Otomatis tiap 07.00 WIB: +100 soal baru dirilis bertahap setiap pagi (Senin sampai Sabtu rotasi TWK, TIU, TKP; khusus Minggu rilis paket Tryout Akbar SKD Full 110 Soal) langsung dengan pengumuman otomatis di Discord #pengumuman-cpnsbisa.",
      "Tab Filter Subtes baru di /tryouts/skd (Semua, Tryout Full SKD, TWK, TIU, TKP, Figural Visual) dengan urutan paket terbaru di paling atas agar navigasi puluhan paket tetap rapi.",
      "Audit Keamanan & Performa v5: proteksi soal Mode Ketat BKN agar soal baru dimuat setelah verifikasi kamera & fullscreen selesai, auto-cancel sesi persiapan saat klik Kembali tanpa memotong kuota 3x/minggu, rate-limit submit/cancel, percepatan halaman /formasi hampir 3x lebih cepat (Stale-While-Revalidate), serta pembaruan sitemap & robots SEO.",
    ],
    links: [
      { label: "Buka Tryout & Bank Soal SKD", href: "/tryouts/skd" },
      { label: "Coba 30 Soal Figural Visual", href: "/tryouts/skd?tab=figural" },
      { label: "Ikut Tryout Akbar Mingguan", href: "/tryout-akbar" },
      { label: "Gabung Discord Update 07.00 WIB", href: "https://discord.gg/eQbHjGKwhn" },
    ],
  },
  {
    version: "v2.2",
    date: "Rilis Sebelumnya",
    title: "Mode Ujian Ketat BKN (On-Cam Lokal, Anti Pindah Tab 3x, Kertas Buram Digital) & Klasemen Terverifikasi",
    shortTitle: "Mode Ujian Ketat BKN (On-Cam Lokal) & Kertas Buram",
    badge: "Fitur Baru",
    summary:
      "Hadirkan sensasi ruang ujian CAT BKN sesungguhnya lewat Mode Ujian Ketat BKN (opsional, maks 3x/minggu): ruang persiapan 3 langkah, kamera pengawas 100% lokal di browser, deteksi pindah tab/fullscreen/kamera tertutup (3 pelanggaran auto-submit), Kertas Buram Digital TIU, Laporan Integritas, stempel Terverifikasi di Kartu Skor 9:16, serta 2 Tab Leaderboard.",
    highlights: [
      "Mode Ujian Ketat BKN (maks 3 percobaan/minggu untuk masing-masing paket SKD, reset Senin 00.00 WIB) tersedia di seluruh Tryout SKD Terpadu & Tryout Akbar Nasional, berdampingan dengan Mode Standar tanpa batas.",
      "Ruang Persiapan 3 Langkah sebelum mulai: cek kamera aktif (100% lokal di browser, tidak direkam/dikirim ke server), aktivasi layar penuh (Fullscreen), dan Pakta Integritas Digital.",
      "Pengawasan otomatis selama sesi (sistem 3 nyawa): deteksi pindah tab browser, keluar Fullscreen, kamera mati atau gelap/blank/warna polos selama lebih dari 1 menit, blokir copy-paste/klik kanan/DevTools, serta peringatan timer merah 10 menit terakhir.",
      "Kertas Buram Digital (tombol Kertas Buram) di ruang ujian CAT untuk corat-coret hitungan TIU/Silogisme tanpa harus keluar layar.",
      "Laporan Integritas Ujian + Stempel TERVERIFIKASI MODE KETAT pada Kartu Skor 9:16 (IG Story / TikTok) dan 2 Tab Filter di Leaderboard (/leaderboard & /tryout-akbar): Semua Peserta vs Khusus Mode Ketat.",
      "Perapihan UX Sidebar Member (4 grup menu terstruktur), Dashboard Member (urutan salam & Akses Cepat 2026), dan Quick-Jump Bar di Dashboard Admin.",
    ],
    links: [
      { label: "Coba Mode Ketat di Tryout Akbar", href: "/tryout-akbar" },
      { label: "Buka Tryout SKD", href: "/tryouts/skd" },
      { label: "Lihat Leaderboard Mode Ketat", href: "/leaderboard?mode=strict" },
    ],
  },
  {
    version: "v2.1",
    date: "Rilis Sebelumnya",
    title: "Server Discord Resmi CPNSbisa! Community 2026 & CPNSBisaBOT 24/7 + Audit Keamanan v4",
    shortTitle: "Discord Resmi CPNSbisa! & Bot Soal Interaktif 24/7",
    badge: "Fitur Baru",
    summary:
      "Resmi meluncurkan Server Discord Komunitas Pejuang CPNSbisa! 2026 lengkap dengan CPNSBisaBOT aktif 24/7 (5 Slash Command interaktif, soal pemanasan otomatis tiap 07.00 WIB, auto-role, dan auto-mod anti-joki/spam), tombol akses Discord di seluruh website, serta penguatan keamanan Audit v4.",
    highlights: [
      "Server Discord Resmi CPNSbisa! Community 2026 (discord.gg/eQbHjGKwhn): 6 kategori & 18 channel terstruktur (Info & Pengumuman, Lounge Pejuang, Bahas Soal TWK/TIU Figural/TKP/SKB, Berkas Anti-TMS, Request Fitur, dan 3 Voice Room Belajar Bareng).",
      "CPNSBisaBOT aktif 24/7 dengan 5 Slash Commands langsung di Discord: /soal (soal CAT interaktif dengan tombol A-E & pembahasan privat), /cari-formasi (cari 21.429 formasi + gaji), /pg (Passing Grade BKN), /jadwal (tahapan 2026), dan /tools.",
      "Jadwal otomatis komunitas: Soal Pemanasan CAT interaktif dikirim otomatis tiap pagi pukul 07.00 WIB dan reminder Tryout Akbar Nasional tiap Senin & Sabtu, plus sinkronisasi otomatis pengumuman Admin web ke Discord.",
      "Keamanan komunitas berlapis: Auto-Role Peserta CPNS 2026 otomatis untuk member baru, Auto-Mod ganda anti-joki/judol/link phishing, serta tombol Gabung Discord di Landing Page, Footer, Sidebar Member, dan Widget Chat.",
      "Audit Keamanan & SEO v4: hardening anti-spam & rate-limit di Board Request SKB, penghapusan eksposur ID user di summary chat, pemblokiran bot scanner Next-Action, penambahan /alat-berkas & /tryout-akbar ke Sitemap SEO, dan guard memori 20 MB di Alat Berkas.",
    ],
    links: [
      { label: "Gabung Discord Gratis", href: "https://discord.gg/eQbHjGKwhn" },
      { label: "Buka Alat Berkas SSCASN", href: "/alat-berkas" },
      { label: "Ikut Tryout Akbar", href: "/tryout-akbar" },
    ],
  },
  {
    version: "v2.0",
    date: "Rilis Sebelumnya",
    title: "Alat Kompres Berkas SSCASN, Tryout Akbar Mingguan, Radar Kelemahan, Request SKB & Simulasi 3× Formasi",
    shortTitle: "Alat Berkas SSCASN, Tryout Akbar, Radar Topik & AI 50/Hari",
    badge: "Fitur Baru",
    summary:
      "Rilis besar v2.0 menghadirkan 5 fitur baru paling dibutuhkan pejuang CPNS 2026: kompres pasfoto & cek PDF SSCASN lokal di browser, Tryout Akbar Nasional Mingguan + Kartu Skor 9:16 untuk Story/TikTok, Radar Kelemahan Topik + Streak Harian, Board Request & Upvote Soal SKB, Simulasi Peluang Lolos SKD ke SKB (aturan 3x formasi), notifikasi Chat Komunitas ON/OFF, serta kuota AI Tutor naik jadi 50/hari.",
    highlights: [
      "Alat Cek & Kompres Berkas SSCASN (/alat-berkas): crop pasfoto 3x4 dan 4x6 otomatis ke bawah 200 KB, kompres scan KTP, dan validasi ukuran & header file PDF Ijazah/Transkrip. 100% diproses lokal di browser tanpa unggah ke server.",
      "Tryout Akbar Nasional Mingguan (/tryout-akbar) + Kartu Skor 9:16: ikut tryout SKD serentak tiap minggu dengan leaderboard edisi nasional & countdown tutup sesi, serta unduh Kartu Skor 9:16 siap share ke IG Story / TikTok.",
      "Radar Kelemahan Topik + Streak Belajar Harian di /progress: grafik radar SVG interaktif untuk memetakan penguasaan topik kisi-kisi, daftar Top 3 Topik Terlemah dengan tombol 1-klik Latih 10 Soal, serta pelacakan streak belajar harian.",
      "Board Request & Upvote Soal SKB di /tryouts/skb: member kini bisa mengajukan formasi SKB baru dan melakukan upvote agar tim CPNSbisa memprioritaskan paket soal yang paling banyak dicari.",
      "Simulasi Peluang Lolos SKD ke SKB (Aturan 3x Formasi PermenPANRB) di /calculator: hitung rasio persaingan, slot Top 3x formasi, estimasi skor cutoff aman, dan indeks peluang lolos SKB dari skor SKD kamu.",
      "Notifikasi pesan baru Chat Komunitas dengan tombol ON/OFF (badge unread, popup preview, & suara ringan) serta kenaikan kuota Mimin AI Tutor member dari 15 menjadi 50 pertanyaan/hari.",
    ],
    links: [
      { label: "Buka Alat Berkas SSCASN", href: "/alat-berkas" },
      { label: "Ikut Tryout Akbar", href: "/tryout-akbar" },
      { label: "Lihat Radar Kelemahan", href: "/progress" },
      { label: "Request Soal SKB", href: "/tryouts/skb#request-skb" },
      { label: "Simulasi 3x Formasi", href: "/calculator" },
    ],
  },
  {
    version: "v1.9",
    date: "Rilis Sebelumnya",
    title: "Visualisasi 192 Soal TIU ala CAT BKN, 100 Soal Figural, Interpretasi Data & Chat Komunitas",
    shortTitle: "Visual CAT TIU, 100 Soal Figural & Chat Komunitas",
    badge: "Fitur Baru",
    summary:
      "Upgrade besar pengalaman latihan CAT dengan gambar vektor SVG untuk 192 soal TIU (Figural, Grafik, Tabel, Geometri, Deret), bank soal tembus 1.140 soal, Floating Chat Komunitas 3 channel, perapihan UX dashboard member, serta audit keamanan lanjutan.",
    highlights: [
      "Visualisasi SVG bergaya CAT BKN untuk 192 soal TIU: seluruh 110 soal TIU Figural & Spasial tampil dengan diagram tajam + kotak opsi visual A sampai E, 14 tabel perbandingan kuantitatif X/Y & P/Q, 6 sketsa geometri & Diagram Venn, serta 42 kartu deret angka/huruf.",
      "Ekspansi bank soal tembus 1.140 soal: Mini Drill TIU Figural naik menjadi 100 soal penuh, ditambah paket baru Mini Drill TIU Interpretasi Data (20 soal Grafik Batang, Grafik Garis, Diagram Lingkaran & Tabel Data).",
      "Floating Chat Komunitas (Lounge Pejuang CPNS 2026) di pojok kanan bawah dengan 3 channel (#umum, #bahas-soal, #formasi-berkas), notifikasi pesan baru (popup, badge & suara ringan yang bisa di-ON/OFF), fitur balas pesan, badge target instansi, anti-spam otomatis, dan moderasi Admin.",
      "Kuota chat Mimin AI Tutor untuk member dinaikkan menjadi 50 pertanyaan/hari (reset otomatis 00.00 WIB) agar lebih leluasa tanya soal dan pembahasan.",
      "Penyederhanaan UX member & landing page: pemisahan bagian Tryout SKD Terpadu vs Mini Drill, filter dropdown ringkas (SKB, Custom Drill, Leaderboard), akses 5 alat CASN 2026 langsung di dalam dashboard member, serta Peluang Jurusan di Navbar dan Grid Fitur.",
      "Audit keamanan v2: proteksi CSRF lintas origin, penguncian kunci jawaban & AI Tutor selama ujian berlangsung, serta perbaikan performa backup AI Tutor.",
    ],
    links: [
      { label: "Coba 100 Soal TIU Figural", href: "/tryouts/skd" },
      { label: "Cek Peluang Jurusan", href: "/peluang-jurusan" },
      { label: "Latihan Custom", href: "/drill/custom" },
    ],
  },
  {
    version: "v1.8",
    date: "Rilis AI Tutor & Countdown",
    title: "Mimin AI Tutor CPNS, 23 Logo Resmi Instansi, Live Countdown BKN & Keamanan",
    shortTitle: "AI Tutor CPNS, 23 Logo Instansi & Live Countdown",
    badge: "Fitur Baru",
    summary:
      "Menghadirkan asisten belajar Mimin AI Tutor khusus member (chat bebas, hint bertahap saat drill, dan tanya soal di pembahasan), 23 logo resmi instansi 2026, top bar live countdown BKN, serta pencatatan kecepatan jawab riil.",
    highlights: [
      "Halaman khusus member /ai-tutor: tanya konsep TWK, TIU, TKP, SKB, rumus cepat, hingga tips anti-TMS langsung ke Mimin AI (kuota 15 pertanyaan/hari per member, reset 00.00 WIB).",
      "Hint AI Bertahap di /drill/custom (1. Konsep/Rumus tanpa bocorkan jawaban, 2. Langkah Awal, 3. Cara Lengkap) serta tombol Tanya AI Soal Ini di Pembahasan Tryout dan Kuis Harian.",
      "23 logo resmi berwarna instansi CASN Nasional 2026 kini tampil di /formasi, /peluang-jurusan, /statistik-formasi, dan /jadwal, ditambah top bar Live Countdown jadwal BKN di landing page.",
      "Pencatatan durasi jawab riil per soal saat CAT agar Analisis Kecepatan Jawab di /progress terisi otomatis, plus penguatan rate-limit & anti-race condition hasil audit keamanan.",
    ],
    links: [
      { label: "Coba AI Tutor CPNS", href: "/ai-tutor" },
      { label: "Latihan Custom + Hint AI", href: "/drill/custom" },
      { label: "Lihat Formasi Berlogo", href: "/formasi" },
    ],
  },
  {
    version: "v1.7",
    date: "Rilis Peluang & Jadwal",
    title: "Cek Peluang Jurusan, Analisis Kecepatan Jawab, Jadwal 2026 & Contact Us",
    shortTitle: "Peluang Jurusan, Analisis Tempo & Jadwal 2026",
    badge: "Fitur Baru",
    summary:
      "Menambahkan alat cek peluang formasi berdasarkan jurusan kuliah, analisis tempo menjawab soal dengan 1-klik latihan kelemahan, halaman jadwal & countdown CPNS 2026, serta pop-up Contact Us.",
    highlights: [
      "Halaman publik /peluang-jurusan: pilih jurusan pendidikanmu untuk langsung melihat total formasi, kuota, estimasi gaji tertinggi, instansi terbanyak, dan tombol bagikan.",
      "Analisis Kecepatan Jawab & Diagnosis Kelemahan di /progress dibandingkan standar BKN (54 detik/soal) lengkap dengan tombol 1-klik Latih Kelemahanku langsung ke Custom Drill.",
      "Halaman publik /jadwal terhubung langsung ke API resmi Rekrutmen BKN untuk menampilkan lini masa dan hitung mundur live penutupan pendaftaran serta H-menuju SKD bagi 22 instansi.",
      "Section Panduan Video & Tutorial di landing page serta tombol floating pop-up Contact Us untuk saran dan laporan kendala.",
    ],
    links: [
      { label: "Cek Peluang Jurusan", href: "/peluang-jurusan" },
      { label: "Lihat Jadwal 2026", href: "/jadwal" },
      { label: "Cek Analisis Tempo", href: "/progress" },
    ],
  },
  {
    version: "v1.6",
    date: "Rilis Bank Soal HOTS",
    title: "Ekspansi 190 Soal Baru Beragam (Tembus 1.050 Soal): TIU Figural, HOTS & SKB Paket 2",
    shortTitle: "190 Soal Baru Beragam (Total 1.050 Soal)",
    badge: "Fitur Baru",
    summary:
      "Menambah 9 paket latihan baru dengan total 190 soal orisinal untuk memperkaya topik yang sebelumnya masih tipis seperti TIU Figural, Bahasa Negara EYD V, Pilar Negara, Anti Radikalisme, dan SKB lanjutan.",
    highlights: [
      "Mini Drill TIU Figural & Spasial (30 soal baru): rotasi sudut, pencerminan, lipatan kertas, jaring-jaring kubus, dadu, matriks 3x3, dan ketidaksamaan pola.",
      "Mini Drill TIU HOTS Campuran (30 soal baru): penalaran analitis meja bundar dan jadwal bersyarat, modus tollens, analogi kalimat, deret larik ganda, dan soal cerita kuantitatif.",
      "Mini Drill TWK HOTS (40 soal baru): EYD V, kalimat efektif, ide pokok paragraf, kewenangan lembaga negara pasca-amandemen, UU Tipikor, UU ASN 2023, dan bela negara siber.",
      "Mini Drill TKP HOTS (40 soal baru): Anti Radikalisme, etika AI dan UU PDP, inklusivitas disabilitas dan daerah 3T, komplain viral, kolaborasi lintas instansi, dan netralitas ASN.",
      "5 Paket SKB Lanjutan Paket 2 (50 soal baru) untuk Pranata Komputer, Guru & Pedagogik, Perawat, Auditor & Keuangan, serta Analis Kebijakan.",
    ],
    links: [
      { label: "Coba Tryout & Mini Drill SKD", href: "/tryouts/skd" },
      { label: "Latihan SKB Paket 2", href: "/tryouts/skb" },
      { label: "Racik di Latihan Custom", href: "/drill/custom" },
    ],
  },
  {
    version: "v1.5",
    date: "Rilis Fitur Formasi & Drill",
    title: "Bandingkan Formasi, Statistik Top Gaji, Checklist Berkas & Latihan Custom",
    shortTitle: "Bandingkan Formasi, Top Gaji & Checklist Berkas",
    badge: "Fitur Baru",
    summary:
      "Menambahkan rangkaian alat bantu untuk memilih formasi secara lebih terukur, menyiapkan berkas administrasi anti-TMS, dan melatih topik lemah secara spesifik.",
    highlights: [
      "Fitur Bandingkan Side-by-Side (maksimal 3 formasi) di halaman /formasi dengan penanda otomatis Gaji Tertinggi dan Kuota Terbanyak.",
      "Halaman publik /statistik-formasi menampilkan Top 15 formasi estimasi gaji tertinggi, ranking instansi kuota terbanyak, dan 15 jurusan paling banyak dicari.",
      "Checklist Berkas Administrasi CPNS (/checklist) tanpa login yang bisa langsung mengimpor syarat dokumen resmi dari formasi pilihan.",
      "Custom Drill Builder (/drill/custom) untuk memilih subtes, topik spesifik, jumlah soal (5 sampai 30), serta timer opsional.",
      "Tombol Tantang Teman untuk membagikan skor Kuis Harian, Tryout, dan Latihan Custom ke WhatsApp, Threads, dan X.",
    ],
    links: [
      { label: "Buka Statistik & Top Gaji", href: "/statistik-formasi" },
      { label: "Coba Checklist Berkas", href: "/checklist" },
      { label: "Bandingkan Formasi", href: "/formasi" },
    ],
  },
  {
    version: "v1.4",
    date: "Rilis CASN 2026",
    title: "Pencarian 21.429+ Formasi CASN 2026 Publik & Penguatan Keamanan",
    shortTitle: "Pencarian 21.429+ Formasi CASN 2026",
    badge: "Fitur Baru",
    summary:
      "Menghadirkan penjelajah formasi CASN 2026 yang cepat dibuka di HP serta audit keamanan menyeluruh untuk melindungi sesi dan data peserta.",
    highlights: [
      "Halaman publik /formasi terhubung ke API terbuka BKN untuk 3 seleksi aktif (Nasional 2026, Sekolah Rakyat, dan Guru Agama Sekolah Rakyat) dengan cache server-side dan deduplikasi teks persyaratan.",
      "Filter cepat 22 instansi, autocomplete 3.094 jurusan pendidikan, lokasi penempatan, jenis formasi, estimasi penghasilan, dan fitur simpan incaran di browser.",
      "Leaderboard difokuskan khusus pada 4 paket Tryout SKD Terpadu / Tryout Akbar agar perbandingan peringkat nasional lebih rapi.",
      "Penguatan keamanan: proteksi atomik anti double-submit ujian, pencabutan sesi JWT otomatis saat reset password, rate-limit endpoint pencarian, dan cache imutabel ikon PWA.",
    ],
    links: [
      { label: "Cari Formasi 2026", href: "/formasi" },
      { label: "Lihat Leaderboard SKD", href: "/leaderboard" },
    ],
  },
  {
    version: "v1.3",
    date: "Rilis Retensi & PWA",
    title: "Kuis Harian 5 Soal, 52 Flashcard, Kalkulator SKD+SKB & Instalasi Aplikasi",
    shortTitle: "Kuis Harian, 52 Flashcard & PWA",
    badge: "Fitur Baru",
    summary:
      "Mempermudah pejuang CPNS yang sibuk kerja atau kuliah untuk tetap konsisten belajar setiap hari langsung dari layar utama HP maupun desktop.",
    highlights: [
      "Kuis Harian 5 soal (2 TWK, 2 TIU, 1 TKP) dengan pencatatan Streak Harian dan peringkat Top 10 harian.",
      "52 Flashcard hafalan cepat untuk pasal UUD 1945, EYD V, rumus TIU, dan konsep TKP.",
      "Kalkulator integrasi nilai akhir SKD (40%) + SKB (60%) untuk menyimulasikan target skor penyalip pesaing.",
      "Dukungan PWA (Progressive Web App) sehingga CPNSbisa! dapat dipasang langsung ke layar utama Android, iPhone, dan desktop.",
    ],
    links: [
      { label: "Coba Kuis Harian", href: "/daily" },
      { label: "Buka Kalkulator SKD+SKB", href: "/calculator" },
    ],
  },
  {
    version: "v1.2",
    date: "Rilis Bank Soal & Kisi-kisi",
    title: "31 Modul Kisi-kisi Publik, Mode CAT Fullscreen & Kartu Skor PNG",
    shortTitle: "31 Modul Kisi-kisi Publik & CAT Fullscreen",
    badge: "Peningkatan",
    summary:
      "Memperluas bank soal terverifikasi dan membuka seluruh rangkuman materi kisi-kisi agar bisa diakses bebas tanpa login.",
    highlights: [
      "31 modul kisi-kisi lengkap TWK, TIU, TKP, dan 10 formasi SKB (/kisi-kisi) bisa dibaca publik tanpa akun.",
      "Mode CAT Fullscreen dengan penghitung pindah tab agar simulasi ujian terasa lebih mendekati ujian resmi.",
      "Smart Wrong-Question Drill (/drill/wrong) untuk mengulang otomatis soal yang sebelumnya masih salah.",
      "Ekspor Kartu Skor PNG langsung dari halaman hasil tryout untuk dokumentasi progres belajar.",
    ],
    links: [
      { label: "Baca 31 Modul Kisi-kisi", href: "/kisi-kisi" },
    ],
  },
  {
    version: "v1.0",
    date: "Peluncuran Awal",
    title: "Peluncuran CPNSbisa! Platform Latihan CAT CPNS Gratis",
    shortTitle: "Peluncuran Perdana CPNSbisa!",
    badge: "Fitur Baru",
    summary:
      "Rilis perdana simulasi CAT CPNS gratis dengan sistem penilaian standar BKN, pembahasan soal, forum diskusi per soal, dan Leaderboard Attempt #1.",
    highlights: [
      "18 paket latihan awal (termasuk Tryout Akbar 110 soal, Mini Drill 100 soal, dan 10 paket SKB formasi).",
      "Penilaian otomatis ambang batas SKD (TWK 65, TIU 80, TKP 166) dan tie-breaker peringkat sesuai aturan BKN.",
      "Mode terang dan gelap penuh serta navigasi responsif untuk perangkat mobile.",
    ],
    links: [
      { label: "Daftar Gratis Sekarang", href: "/register" },
    ],
  },
];
