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
    tip: "Salah satu jurusan paling fleksibel di CPNS 2026 — bandingkan rasio pelamar antar instansi agar tidak menumpuk di satu kementerian.",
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
    tip: "Salah satu formasi terbanyak di Kemenkes, Polri, dan Kemdiktisaintek — pastikan STR seumur hidup/aktif sesuai syarat jabatan.",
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
