export interface InstansiSeoEntry {
  slug: string;
  canonicalName: string;
  shortName: string;
  category: "Kementerian" | "Lembaga" | "Penegak Hukum";
  highlight: string;
}

export interface JurusanSeoEntry {
  slug: string;
  query: string;
  displayName: string;
  category:
    | "SMA/SMK"
    | "Ekonomi & Bisnis"
    | "Hukum & Sosial"
    | "IT & Sains"
    | "Teknik & Arsitektur"
    | "Pendidikan & Bahasa"
    | "Kesehatan"
    | "Pertanian & Hayati";
  tip: string;
}

export const INSTANSI_SEO_LIST: readonly InstansiSeoEntry[] = [
  {
    slug: "kementerian-kehutanan",
    canonicalName: "Kementerian Kehutanan",
    shortName: "Kemenhut",
    category: "Kementerian",
    highlight: "Salah satu instansi dengan kuota terbesar dan peminat terbanyak pada seleksi CPNS 2026.",
  },
  {
    slug: "kementerian-imigrasi-dan-pemasyarakatan",
    canonicalName: "Kementerian Imigrasi dan Pemasyarakatan",
    shortName: "Kemenimipas",
    category: "Kementerian",
    highlight: "Membuka banyak posisi strategis termasuk formasi penjaga tahanan, imigrasi, dan analis teknis.",
  },
  {
    slug: "kementerian-hukum",
    canonicalName: "Kementerian Hukum",
    shortName: "Kemenkum",
    category: "Kementerian",
    highlight: "Favorit lulusan Hukum, Administrasi, dan SLTA dengan penempatan di pusat maupun kantor wilayah.",
  },
  {
    slug: "kementerian-hak-asasi-manusia",
    canonicalName: "Kementerian Hak Asasi Manusia",
    shortName: "Kemenham",
    category: "Kementerian",
    highlight: "Kementerian baru pecahan Kemenkumham yang membuka peluang segar bagi lulusan sosial, hukum, dan umum.",
  },
  {
    slug: "kementerian-kesehatan",
    canonicalName: "Kementerian Kesehatan",
    shortName: "Kemenkes",
    category: "Kementerian",
    highlight: "Membuka ribuan formasi tenaga kesehatan (Dokter, Perawat, Farmasi, Gizi, Radiografer) hingga analis kebijakan.",
  },
  {
    slug: "kemdiktisaintek",
    canonicalName: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    shortName: "Kemdiktisaintek",
    category: "Kementerian",
    highlight: "Membuka ribuan formasi dosen PTN, pranata laboratorium, dan tenaga kependidikan di seluruh Indonesia.",
  },
  {
    slug: "kementerian-agama",
    canonicalName: "Kementerian Agama",
    shortName: "Kemenag",
    category: "Kementerian",
    highlight: "Peluang luas bagi lulusan pendidikan, penyuluh agama, penghulu, analis, dan dosen PTKIN.",
  },
  {
    slug: "kemendikdasmen",
    canonicalName: "Kementerian Pendidikan Dasar dan Menengah",
    shortName: "Kemendikdasmen",
    category: "Kementerian",
    highlight: "Membuka formasi teknis pendidikan, pengembang teknologi pembelajaran, dan analis kebijakan pendidikan.",
  },
  {
    slug: "kementerian-pertanian",
    canonicalName: "Kementerian Pertanian",
    shortName: "Kementan",
    category: "Kementerian",
    highlight: "Menyerap ribuan lulusan Pertanian, Peternakan, Biologi, Agribisnis, dan SMK bidang pertanian.",
  },
  {
    slug: "kementerian-kelautan-dan-perikanan",
    canonicalName: "Kementerian Kelautan dan Perikanan",
    shortName: "KKP",
    category: "Kementerian",
    highlight: "Terbuka untuk lulusan Perikanan, Kelautan, Biologi, Hukum, Ekonomi, dan lulusan SMA/SMK maritim.",
  },
  {
    slug: "kementerian-keuangan",
    canonicalName: "Kementerian Keuangan",
    shortName: "Kemenkeu",
    category: "Kementerian",
    highlight: "Instansi pusat paling bergengsi dengan tunjangan kinerja tinggi dan seleksi kompetensi yang ketat.",
  },
  {
    slug: "kementerian-koperasi",
    canonicalName: "Kementerian Koperasi",
    shortName: "Kemenkop",
    category: "Kementerian",
    highlight: "Membuka formasi pengawas koperasi, analis keuangan, manajemen, hukum, dan pranata komputer.",
  },
  {
    slug: "kementerian-luar-negeri",
    canonicalName: "Kementerian Luar Negeri",
    shortName: "Kemlu",
    category: "Kementerian",
    highlight: "Formasi diplomat, penata kanselerai, dan pranata informasi diplomatik dengan rasio pelamar terseleksi.",
  },
  {
    slug: "bkkbn",
    canonicalName:
      "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
    shortName: "Kemendukbangga / BKKBN",
    category: "Kementerian",
    highlight: "Fokus pada penata kependudukan, penyuluh KB, statistisi, dan tenaga perencanaan keluarga.",
  },
  {
    slug: "badan-gizi-nasional",
    canonicalName: "Badan Gizi Nasional",
    shortName: "BGN",
    category: "Lembaga",
    highlight: "Lembaga strategis baru dengan ratusan formasi penelaah teknis, akuntansi, gizi, dan pengelola operasional.",
  },
  {
    slug: "badan-pusat-statistik",
    canonicalName: "Badan Pusat Statistik",
    shortName: "BPS",
    category: "Lembaga",
    highlight: "Ideal bagi lulusan Statistika, Matematika, Ekonomi, Ilmu Komputer, dan Sistem Informasi.",
  },
  {
    slug: "badan-pemeriksa-keuangan",
    canonicalName: "Badan Pemeriksa Keuangan",
    shortName: "BPK",
    category: "Lembaga",
    highlight: "Menawarkan salah satu rentang penghasilan CPNS tertinggi di Indonesia hingga Rp19 juta/bulan.",
  },
  {
    slug: "bpkp",
    canonicalName: "Badan Pengawasan Keuangan dan Pembangunan",
    shortName: "BPKP",
    category: "Lembaga",
    highlight: "Terkenal dengan formasi Auditor Ahli Pertama untuk lulusan Akuntansi, Manajemen, Hukum, dan TI.",
  },
  {
    slug: "badan-intelijen-negara",
    canonicalName: "Badan Intelijen Negara",
    shortName: "BIN",
    category: "Lembaga",
    highlight: "Menawarkan formasi agen, analis intelijen, dan teknis khusus dengan tingkat persaingan unik.",
  },
  {
    slug: "bssn",
    canonicalName: "Badan Siber dan Sandi Negara",
    shortName: "BSSN",
    category: "Lembaga",
    highlight: "Fokus pada keamanan siber, sandiman, dan manggala informatika untuk talenta teknologi nasional.",
  },
  {
    slug: "kejaksaan-ri",
    canonicalName: "Kejaksaan Republik Indonesia",
    shortName: "Kejaksaan RI",
    category: "Penegak Hukum",
    highlight: "Instansi penegak hukum dengan formasi Jaksa, Pengelola Penanganan Perkara, dan Penjaga Tahanan.",
  },
  {
    slug: "mahkamah-agung",
    canonicalName: "Mahkamah Agung RI",
    shortName: "Mahkamah Agung",
    category: "Penegak Hukum",
    highlight: "Membuka posisi Analis Perkara Peradilan, Dokumentalis Hukum, dan tenaga teknis pengadilan.",
  },
  {
    slug: "polri",
    canonicalName: "Kepolisian Negara",
    shortName: "Polri (CPNS)",
    category: "Penegak Hukum",
    highlight: "Formasi PNS sipil di lingkungan Kepolisian Negara RI mencakup tenaga kesehatan, TI, dan administrasi.",
  },
] as const;

export const JURUSAN_SEO_LIST: readonly JurusanSeoEntry[] = [
  {
    slug: "sma-sederajat",
    query: "SMA",
    displayName: "SMA / Sederajat",
    category: "SMA/SMK",
    tip: "Pastikan cek syarat tinggi badan, usia maksimal, dan domisili KTP karena formasi SLTA sering memiliki syarat khusus per wilayah.",
  },
  {
    slug: "smk-sederajat",
    query: "SMK",
    displayName: "SMK / Sederajat",
    category: "SMA/SMK",
    tip: "SMK Kehutanan, Pertanian, dan teknis lapangan menyumbang puluhan ribu kuota CPNS 2026 dengan persaingan jauh lebih merata.",
  },
  {
    slug: "s1-manajemen",
    query: "S-1 MANAJEMEN",
    displayName: "S-1 Manajemen",
    category: "Ekonomi & Bisnis",
    tip: "Salah satu jurusan paling fleksibel di CPNS 2026: bandingkan rasio pelamar antar instansi agar tidak menumpuk di satu kementerian.",
  },
  {
    slug: "s1-hukum",
    query: "S-1 HUKUM",
    displayName: "S-1 Hukum",
    category: "Hukum & Sosial",
    tip: "Tersebar luas di Kemenkum, Kemenham, Kejaksaan, MA, hingga BPK; cek apakah formasi mensyaratkan akreditasi prodi atau sertifikat tambahan.",
  },
  {
    slug: "s1-ekonomi",
    query: "S-1 EKONOMI",
    displayName: "S-1 Ekonomi",
    category: "Ekonomi & Bisnis",
    tip: "Banyak membuka posisi Analis Kebijakan, Perencana, dan Auditor dengan rentang gaji kompetitif hingga Rp19 juta di lembaga pemeriksa.",
  },
  {
    slug: "s1-akuntansi",
    query: "S-1 AKUNTANSI",
    displayName: "S-1 Akuntansi",
    category: "Ekonomi & Bisnis",
    tip: "Target utama untuk posisi Pemeriksa BPK, Auditor BPKP, dan Analis Pengelolaan Keuangan APBN di hampir seluruh kementerian.",
  },
  {
    slug: "s1-sistem-informasi",
    query: "S-1 SISTEM INFORMASI",
    displayName: "S-1 Sistem Informasi",
    category: "IT & Sains",
    tip: "Terbuka di 20 instansi CPNS 2026 untuk jabatan Pranata Komputer dan Manggala Informatika dengan pilihan penempatan pusat maupun daerah.",
  },
  {
    slug: "s1-teknik-informatika",
    query: "S-1 TEKNIK INFORMATIKA",
    displayName: "S-1 Teknik Informatika",
    category: "IT & Sains",
    tip: "Cocok untuk formasi Pranata Komputer, Analis Data, dan Keamanan Siber; siapkan latihan SKB Pranata Komputer sejak awal.",
  },
  {
    slug: "s1-ilmu-komunikasi",
    query: "S-1 ILMU KOMUNIKASI",
    displayName: "S-1 Ilmu Komunikasi",
    category: "Hukum & Sosial",
    tip: "Peluang besar di jabatan Pranata Hubungan Masyarakat dan Penelaah Teknis Kebijakan dengan kuota ribuan kursi di 16 instansi.",
  },
  {
    slug: "s1-administrasi-publik",
    query: "S-1 ADMINISTRASI PUBLIK",
    displayName: "S-1 Administrasi Publik",
    category: "Hukum & Sosial",
    tip: "Sangat dibutuhkan pada posisi Analis SDM Aparatur, Analis Kebijakan, dan Perencana di kementerian maupun lembaga pusat.",
  },
  {
    slug: "s1-ilmu-pemerintahan",
    query: "S-1 ILMU PEMERINTAHAN",
    displayName: "S-1 Ilmu Pemerintahan",
    category: "Hukum & Sosial",
    tip: "Terbuka di 18 instansi nasional; cek kecocokan nomenklatur ijazah (Ilmu Pemerintahan vs Administrasi Negara) sebelum mendaftar.",
  },
  {
    slug: "s1-statistika",
    query: "S-1 STATISTIKA",
    displayName: "S-1 Statistika",
    category: "IT & Sains",
    tip: "Selain BPS, banyak kementerian membutuhkan Statistisi Ahli Pertama dan Analis Data dengan kuota besar dan pesaing lebih terseleksi.",
  },
  {
    slug: "s1-psikologi",
    query: "S-1 PSIKOLOGI",
    displayName: "S-1 Psikologi",
    category: "Hukum & Sosial",
    tip: "Dicari untuk formasi Asesor SDM Aparatur, Konselor, dan Analis SDM di 17 instansi pusat dengan gaji hingga Rp18 juta.",
  },
  {
    slug: "s1-hubungan-internasional",
    query: "S-1 HUBUNGAN INTERNASIONAL",
    displayName: "S-1 Hubungan Internasional",
    category: "Hukum & Sosial",
    tip: "Selain Kemlu (Diplomat), banyak posisi Analis Kerja Sama dan Humas di 16 instansi; siapkan sertifikat bahasa Inggris (TOEFL/IELTS).",
  },
  {
    slug: "s1-teknik-sipil",
    query: "S-1 TEKNIK SIPIL",
    displayName: "S-1 Teknik Sipil",
    category: "IT & Sains",
    tip: "Terbuka di 16 instansi termasuk posisi pengawas infrastruktur, penata kelola bangunan, hingga pemeriksa teknis di BPK.",
  },
  {
    slug: "s1-pertanian",
    query: "S-1 PERTANIAN",
    displayName: "S-1 Pertanian",
    category: "Pertanian & Hayati",
    tip: "Kuota sangat besar pada CPNS 2026 khususnya untuk penyuluh pertanian, analis ketahanan pangan, dan pengendali organisme pengganggu.",
  },
  {
    slug: "s1-kehutanan",
    query: "S-1 KEHUTANAN",
    displayName: "S-1 Kehutanan",
    category: "Pertanian & Hayati",
    tip: "Menjadi tulang punggung kuota besar Kementerian Kehutanan 2026 (Polisi Kehutanan, Penyuluh, dan Pengendali Ekosistem Hutan).",
  },
  {
    slug: "s1-biologi",
    query: "S-1 BIOLOGI",
    displayName: "S-1 Biologi",
    category: "Pertanian & Hayati",
    tip: "Peluang sangat luas lintas kementerian (Kehutanan, Pertanian, KKP, Kemenkes, hingga dosen Kemdiktisaintek).",
  },
  {
    slug: "s1-peternakan",
    query: "S-1 PETERNAKAN",
    displayName: "S-1 Peternakan",
    category: "Pertanian & Hayati",
    tip: "Ribuan kursi terbuka untuk Pengawas Bibit Ternak, Medik/Paramedik, dan penyuluh di instansi pangan dan pertanian.",
  },
  {
    slug: "s1-perikanan",
    query: "S-1 PERIKANAN",
    displayName: "S-1 Perikanan",
    category: "Pertanian & Hayati",
    tip: "Banyak tersedia di KKP dan instansi terkait untuk jabatan Pengelola Produksi Perikanan, Penyuluh, dan Pengawas Perikanan.",
  },
  {
    slug: "profesi-dokter",
    query: "PROFESI DOKTER",
    displayName: "Profesi Dokter",
    category: "Kesehatan",
    tip: "Salah satu formasi terbanyak di Kemenkes, Polri, dan Kemdiktisaintek; pastikan STR seumur hidup/aktif sesuai syarat jabatan.",
  },
  {
    slug: "profesi-dokter-gigi",
    query: "PROFESI DOKTER GIGI",
    displayName: "Profesi Dokter Gigi",
    category: "Kesehatan",
    tip: "Lebih dari 4.000 formasi terbuka di 7 instansi nasional dengan peluang kelulusan tinggi di penempatan luar Jawa.",
  },
  {
    slug: "profesi-ners",
    query: "PROFESI NERS",
    displayName: "Profesi Ners (Perawat)",
    category: "Kesehatan",
    tip: "Siapkan STR aktif dan latihan SKB Kesehatan/Keperawatan untuk memaksimalkan bobot nilai SKB 60%.",
  },
  {
    slug: "d3-keperawatan",
    query: "D-III KEPERAWATAN",
    displayName: "D-III Keperawatan",
    category: "Kesehatan",
    tip: "Terbuka di 10 instansi termasuk Kemenkes, Polri, Kemenimipas, dan Kejaksaan untuk jabatan Perawat Terampil.",
  },
  {
    slug: "d3-akuntansi",
    query: "D-III AKUNTANSI",
    displayName: "D-III Akuntansi",
    category: "Ekonomi & Bisnis",
    tip: "Peluang menarik untuk jabatan Verifikator Keuangan dan Pengolah Data di 12 instansi dengan gaji hingga Rp17 juta.",
  },
  {
    slug: "s1-sosiologi",
    query: "S-1 SOSIOLOGI",
    displayName: "S-1 Sosiologi",
    category: "Hukum & Sosial",
    tip: "Ribuan kursi terbuka untuk jabatan Penyuluh Sosial, Analis Pemberdayaan Masyarakat, dan Penelaah Kebijakan di 10 instansi.",
  },
  {
    slug: "s1-perencanaan-wilayah",
    query: "S-1 PERENCANAAN WILAYAH",
    displayName: "S-1 Perencanaan Wilayah & Kota",
    category: "Teknik & Arsitektur",
    tip: "Dibutuhkan luas untuk Penata Ruang, Perencana Ahli Pertama, dan Pengendali Ekosistem di berbagai kementerian pusat.",
  },
  {
    slug: "s1-geografi",
    query: "S-1 GEOGRAFI",
    displayName: "S-1 Geografi",
    category: "IT & Sains",
    tip: "Peluang besar untuk Surveyor Pemetaan, Analis Spasial/GIS, dan Pengendali Ekosistem Hutan dengan ribuan kuota nasional.",
  },
  {
    slug: "s1-pendidikan",
    query: "S-1 PENDIDIKAN",
    displayName: "S-1 Pendidikan",
    category: "Pendidikan & Bahasa",
    tip: "Terbuka di 11 instansi pusat (Kemendikdasmen, Kemdiktisaintek, Kemenag, hingga penyuluh dan widyaiswara); cek kesesuaian prodi pada ijazah.",
  },
  {
    slug: "s1-matematika",
    query: "S-1 MATEMATIKA",
    displayName: "S-1 Matematika",
    category: "IT & Sains",
    tip: "Sangat kompetitif di BPS, kementerian teknis, dan formasi Statistisi/Analis Data dengan keunggulan alami pada subtes TIU numerik.",
  },
  {
    slug: "s1-teknik-lingkungan",
    query: "S-1 TEKNIK LINGKUNGAN",
    displayName: "S-1 Teknik Lingkungan",
    category: "Teknik & Arsitektur",
    tip: "Terbuka di 11 instansi termasuk Kementerian Kehutanan dan BPK dengan rentang penghasilan tertinggi mencapai Rp19 juta/bulan.",
  },
  {
    slug: "s1-teknik-industri",
    query: "S-1 TEKNIK INDUSTRI",
    displayName: "S-1 Teknik Industri",
    category: "Teknik & Arsitektur",
    tip: "Fleksibel untuk formasi Perencana, Analis Kebijakan, hingga Pemeriksa Ahli Pertama di BPK; cek rasio pelamar per penempatan.",
  },
  {
    slug: "s1-ekonomi-pembangunan",
    query: "S-1 EKONOMI PEMBANGUNAN",
    displayName: "S-1 Ekonomi Pembangunan",
    category: "Ekonomi & Bisnis",
    tip: "Tersebar di 15 instansi nasional untuk jabatan Perencana, Analis Anggaran, dan Pemeriksa Keuangan dengan gaji hingga Rp19 juta.",
  },
  {
    slug: "s1-ilmu-komputer",
    query: "S-1 ILMU KOMPUTER",
    displayName: "S-1 Ilmu Komputer",
    category: "IT & Sains",
    tip: "Salah satu jurusan paling dicari di 18 instansi untuk jabatan Pranata Komputer, Manggala Informatika, dan Analis Data.",
  },
  {
    slug: "s1-ilmu-politik",
    query: "S-1 ILMU POLITIK",
    displayName: "S-1 Ilmu Politik",
    category: "Hukum & Sosial",
    tip: "Terbuka di 14 instansi pusat untuk jabatan Analis Kebijakan, Analis Intelijen, dan Humas dengan peluang gaji hingga Rp18 juta.",
  },
  {
    slug: "s1-administrasi-negara",
    query: "S-1 ADMINISTRASI NEGARA",
    displayName: "S-1 Administrasi Negara",
    category: "Hukum & Sosial",
    tip: "Pastikan kesesuaian nomenklatur ijazah (Administrasi Negara vs Administrasi Publik) pada syarat khusus masing-masing instansi.",
  },
  {
    slug: "s1-dkv",
    query: "S-1 DESAIN KOMUNIKASI VISUAL",
    displayName: "S-1 Desain Komunikasi Visual (DKV)",
    category: "IT & Sains",
    tip: "Banyak dicari untuk jabatan Pranata Humas, Pengembang Teknologi Pembelajaran, dan pengelola publikasi di 13 instansi.",
  },
  {
    slug: "s1-administrasi-bisnis",
    query: "S-1 ADMINISTRASI BISNIS",
    displayName: "S-1 Administrasi Bisnis",
    category: "Ekonomi & Bisnis",
    tip: "Cocok untuk formasi Analis Koperasi, Penelaah Teknis Kebijakan, dan Analis SDM di 12 instansi pusat.",
  },
  {
    slug: "s1-agribisnis",
    query: "S-1 AGRIBISNIS",
    displayName: "S-1 Agribisnis",
    category: "Pertanian & Hayati",
    tip: "Peluang besar di Kementan, Kemenhut, dan BGN untuk jabatan Penyuluh Pertanian, Analis Ketahanan Pangan, dan Pengawas Mutu.",
  },
  {
    slug: "d3-administrasi-perkantoran",
    query: "D-III ADMINISTRASI PERKANTORAN",
    displayName: "D-III Administrasi Perkantoran",
    category: "Ekonomi & Bisnis",
    tip: "Terbuka di 11 instansi untuk posisi Arsiparis Terampil dan Pengolah Data Perkantoran dengan persaingan lebih terukur.",
  },
  {
    slug: "s1-sastra-inggris",
    query: "S-1 SASTRA INGGRIS",
    displayName: "S-1 Sastra Inggris",
    category: "Pendidikan & Bahasa",
    tip: "Banyak dicari untuk posisi Penerjemah, Diplomat/Kerja Sama Luar Negeri, Pranata Humas, dan tenaga pengajar di 10 instansi.",
  },
  {
    slug: "d3-manajemen-informatika",
    query: "D-III MANAJEMEN INFORMATIKA",
    displayName: "D-III Manajemen Informatika",
    category: "IT & Sains",
    tip: "Target utama jabatan Pranata Komputer Terampil dan Pengelola Sistem Informasi di 12 kementerian/lembaga pusat.",
  },
  {
    slug: "s1-kimia",
    query: "S-1 KIMIA",
    displayName: "S-1 Kimia",
    category: "IT & Sains",
    tip: "Dibutuhkan untuk Pranata Laboratorium Pendidikan, Pengawas Mutu Hasil Pertanian/Perikanan, dan analis laboratorium di 10 instansi.",
  },
  {
    slug: "s1-kedokteran-hewan",
    query: "S-1 KEDOKTERAN HEWAN",
    displayName: "S-1 / Profesi Kedokteran Hewan",
    category: "Pertanian & Hayati",
    tip: "Peluang sangat spesifik untuk jabatan Medik Veteriner dan Karantina Hewan dengan rasio persaingan relatif rendah.",
  },
  {
    slug: "s1-teknik-elektro",
    query: "S-1 TEKNIK ELEKTRO",
    displayName: "S-1 Teknik Elektro",
    category: "Teknik & Arsitektur",
    tip: "Tersebar di 12 instansi pusat untuk jabatan Sandiman, Teknisi Sarana Prasarana, dan Pranata Laboratorium.",
  },
  {
    slug: "s1-agroteknologi",
    query: "S-1 AGROTEKNOLOGI",
    displayName: "S-1 Agroteknologi",
    category: "Pertanian & Hayati",
    tip: "Fokus pada jabatan Pengendali Organisme Pengganggu Tumbuhan (POPT), Pengawas Benih Tanaman, dan Penyuluh Pertanian.",
  },
  {
    slug: "s1-teknik-mesin",
    query: "S-1 TEKNIK MESIN",
    displayName: "S-1 Teknik Mesin",
    category: "Teknik & Arsitektur",
    tip: "Terbuka di 9 instansi pusat untuk formasi Pengawas Alat dan Mesin, Pranata Laboratorium, dan jabatan fungsional teknis.",
  },
  {
    slug: "s1-arsitektur",
    query: "S-1 ARSITEKTUR",
    displayName: "S-1 Arsitektur",
    category: "Teknik & Arsitektur",
    tip: "Cocok untuk formasi Penata Kelola Bangunan Gedung, Perencana Infrastruktur, dan dosen/tenaga teknis di 9 instansi.",
  },
  {
    slug: "s1-geologi",
    query: "S-1 GEOLOGI",
    displayName: "S-1 Geologi",
    category: "IT & Sains",
    tip: "Formasi teknis spesialis dengan kompetitor terbatas; cek penempatan regional dan syarat kesehatan lapangan.",
  },
  {
    slug: "s1-kesehatan-masyarakat",
    query: "S-1 KESEHATAN MASYARAKAT",
    displayName: "S-1 Kesehatan Masyarakat",
    category: "Kesehatan",
    tip: "Dibutuhkan untuk Epidemiolog Kesehatan, Tenaga Promosi Kesehatan, dan Administrator Kesehatan di 7 instansi nasional.",
  },
  {
    slug: "s1-farmasi",
    query: "S-1 FARMASI",
    displayName: "S-1 Farmasi",
    category: "Kesehatan",
    tip: "Terbuka di 8 instansi termasuk Kemenkes, Polri, dan BGN; perhatikan bedanya syarat S-1 Farmasi dan Profesi Apoteker.",
  },
  {
    slug: "s1-gizi",
    query: "S-1 GIZI",
    displayName: "S-1 Gizi",
    category: "Kesehatan",
    tip: "Peluang melonjak pada 2026 berkat pembukaan Badan Gizi Nasional (BGN) dan Kemenkes untuk Nutrisionis dan pengawas gizi.",
  },
  {
    slug: "profesi-apoteker",
    query: "APOTEKER",
    displayName: "Profesi Apoteker",
    category: "Kesehatan",
    tip: "Jabatan Apoteker Ahli Pertama tersedia di 8 instansi dengan gaji hingga Rp12,7 juta; wajib menyiapkan STR aktif.",
  },
  {
    slug: "d3-farmasi",
    query: "D-III FARMASI",
    displayName: "D-III Farmasi",
    category: "Kesehatan",
    tip: "Banyak membuka jabatan Asisten Apoteker Terampil di Kemenkes, Polri, dan Kemenimipas; pastikan STRTTK masih berlaku.",
  },
  {
    slug: "d3-rekam-medis",
    query: "D-III REKAM MEDIS",
    displayName: "D-III Rekam Medis",
    category: "Kesehatan",
    tip: "Jabatan Perekam Medis Terampil tersedia di rumah sakit vertikal Kemenkes dan Polri dengan persaingan lebih fokus.",
  },
] as const;

const INSTANSI_BY_SLUG = new Map<string, InstansiSeoEntry>(
  INSTANSI_SEO_LIST.map((item) => [item.slug, item])
);
const INSTANSI_BY_CANONICAL = new Map<string, InstansiSeoEntry>(
  INSTANSI_SEO_LIST.map((item) => [item.canonicalName.toLowerCase(), item])
);
const JURUSAN_BY_SLUG = new Map<string, JurusanSeoEntry>(
  JURUSAN_SEO_LIST.map((item) => [item.slug, item])
);

export function findInstansiSeoBySlug(slug: string): InstansiSeoEntry | null {
  return INSTANSI_BY_SLUG.get(slug.trim().toLowerCase()) ?? null;
}

export function findInstansiSeoByName(canonicalName: string): InstansiSeoEntry | null {
  return INSTANSI_BY_CANONICAL.get(canonicalName.trim().toLowerCase()) ?? null;
}

export function findJurusanSeoBySlug(slug: string): JurusanSeoEntry | null {
  return JURUSAN_BY_SLUG.get(slug.trim().toLowerCase()) ?? null;
}
