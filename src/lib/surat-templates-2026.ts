export type DocTemplateId =
  | "bpk2026"
  | "kejaksaanJaksa2026"
  | "kemendikdasmenPersetujuan2026"
  | "lamaran"
  | "pernyataan5"
  | "tidakPindah";

export type TemplateCategory = "instansi_resmi" | "standar_bkn";

export type BpkRegionalChoice =
  | "Regional Jawa"
  | "Regional Sumatera"
  | "Regional Kalimantan"
  | "Regional Sulawesi, Maluku, Papua, Bali, dan Nusa Tenggara";

export const BPK_REGIONAL_OPTIONS: readonly BpkRegionalChoice[] = [
  "Regional Jawa",
  "Regional Sumatera",
  "Regional Kalimantan",
  "Regional Sulawesi, Maluku, Papua, Bali, dan Nusa Tenggara",
] as const;

export interface SuratFormData {
  kotaSurat: string;
  tanggalSurat: string;
  instansi: string;
  jabatan: string;
  unitPenempatan: string;
  jenisFormasi: string;
  namaLengkap: string;
  nik: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: "Laki-laki" | "Perempuan";
  agama: string;
  pendidikan: string;
  perguruanTinggi: string;
  alamatDomisili: string;
  noHp: string;
  email: string;
  // Khusus BPK RI TA 2026
  bpkRegional: BpkRegionalChoice;
  // Khusus Tidak Pindah (5 tahun vs 10 tahun)
  masaIkatanTahun: "5" | "10";
  // Khusus Kemendikdasmen Lampiran III (Persetujuan Pimpinan/Yayasan)
  pimpinanNama: string;
  pimpinanJabatan: string;
  pimpinanLembaga: string;
}

export interface TemplateMetadata {
  id: DocTemplateId;
  category: TemplateCategory;
  badge: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  instansiMatch?: string;
  sourceLabel: string;
  sourceUrl?: string;
  announcementUrl?: string;
  policyNote: string;
}

export const TEMPLATE_LIST: readonly TemplateMetadata[] = [
  {
    id: "bpk2026",
    category: "instansi_resmi",
    badge: "Resmi 2026",
    title: "BPK RI: Pernyataan Pelamar (9 Poin)",
    shortTitle: "BPK RI (9 Poin)",
    subtitle:
      "Redaksi asli Formulir Surat Pernyataan Pelamar CPNS BPK TA 2026, termasuk pilihan regional & ikatan kerja 5/8 tahun.",
    instansiMatch: "Badan Pemeriksa Keuangan",
    sourceLabel: "Formulir-Surat-Pernyataan-Pelamar-CPNS-BPK-1-1.docx (rekrutmen-asn.bpk.go.id)",
    sourceUrl:
      "https://rekrutmen-asn.bpk.go.id/wp-content/uploads/2026/11/Formulir-Surat-Pernyataan-Pelamar-CPNS-BPK-1-1.docx",
    announcementUrl:
      "https://rekrutmen-asn.bpk.go.id/pengumuman/pengadaan-calon-pegawai-negeri-sipil-pada-pelaksana-badan-pemeriksa-keuangan-tahun-anggaran-2026/",
    policyNote:
      "Sesuai Lampiran 4 Pengumuman CPNS BPK TA 2026, surat pernyataan 9 poin ini WAJIB diketik dan diunggah terpisah dari Surat Lamaran otomatis SSCASN. Lampiran 4 memperbolehkan e-Meterai maupun meterai tempel Rp10.000.",
  },
  {
    id: "kejaksaanJaksa2026",
    category: "instansi_resmi",
    badge: "Resmi 2026",
    title: "Kejaksaan RI: Pernyataan Diri Jaksa (7 Poin)",
    shortTitle: "Kejaksaan Jaksa (7 Poin)",
    subtitle:
      "Redaksi asli Template Surat Pernyataan Diri Jaksa Ahli Pertama Kejaksaan RI TA 2026 (PPPJ, belum menikah, ikatan 5 tahun).",
    instansiMatch: "Kejaksaan Republik Indonesia",
    sourceLabel: "Template_Surat_Pernyataan_Diri_Jaksa_001.docx (rekrutmen.kejaksaan.go.id)",
    sourceUrl:
      "https://media-mysimkari.kejaksaan.go.id/app-rekrutmen/storage/pengumuman/2026/Template_Surat_Pernyataan_Diri_Jaksa_001.docx",
    announcementUrl:
      "https://rekrutmen.kejaksaan.go.id/pengumuman/detail/pelaksanaan-seleksi-pengadaan-calon-pegawai-negeri-sipil-kejaksaan-republik-indonesia-tahun-anggaran-2026",
    policyNote:
      "Update resmi Kejaksaan RI TA 2026: Surat Lamaran, Pernyataan BKN, dan Pernyataan Diri kini sudah digabung dalam 1 dokumen otomatis di portal SSCASN (tanda tangan pena tinta hitam + meterai tempel/e-Meterai Rp10.000). Gunakan draf ini sebagai acuan atau jika kolom unggah meminta dokumen terpisah.",
  },
  {
    id: "kemendikdasmenPersetujuan2026",
    category: "instansi_resmi",
    badge: "Resmi 2026",
    title: "Kemendikdasmen: Lampiran III Persetujuan Yayasan",
    shortTitle: "Kemendikdasmen Lamp. III",
    subtitle:
      "Redaksi asli Lampiran III Nomor 26289/B/MDM.A/KP.01.01/2026 untuk pelamar guru non-ASN yang memerlukan izin pimpinan/yayasan.",
    instansiMatch: "Kementerian Pendidikan Dasar dan Menengah",
    sourceLabel: "Lampiran III Pengumuman CPNS Kemendikdasmen TA 2026 (casn.kemendikdasmen.go.id)",
    sourceUrl:
      "https://casn.kemendikdasmen.go.id/download/pdf/casn2026/Lampiran%20III%20Pengumuman_Surat%20Persetujuan%20Mengikuti%20Sleksi%20CPNS%20Kemendikdasmen%20TA%202026.pdf",
    announcementUrl: "https://casn.kemendikdasmen.go.id/cpns/cpns2026",
    policyNote:
      "Dokumen ini diisi terpisah dari Surat Lamaran & Pernyataan otomatis SSCASN, lalu dicetak untuk ditandatangani Ketua Yayasan/Pimpinan Lembaga dan dibubuhi cap stempel basah.",
  },
  {
    id: "lamaran",
    category: "standar_bkn",
    badge: "Draf Referensi",
    title: "Draf Surat Lamaran CPNS 2026",
    shortTitle: "Surat Lamaran",
    subtitle:
      "Format baku Yth. PPK instansi tujuan, tanggal satu kali di kanan atas, ruang bersih e-Meterai dan tanda tangan.",
    sourceLabel: "Standar Tata Naskah Dinas & Ketentuan SSCASN",
    announcementUrl: "https://sscasn.bkn.go.id",
    policyNote:
      "Penting di CPNS 2026: mayoritas kementerian/lembaga (Kemenkes, Kemendikdasmen, Kemdiktisaintek, BPS, BPK, Kejaksaan RI) sudah menghasilkan Surat Lamaran otomatis di akun SSCASN yang tidak boleh diganti. Gunakan draf ini hanya jika instansi Anda memang meminta unggah surat lamaran ketikan sendiri.",
  },
  {
    id: "pernyataan5",
    category: "standar_bkn",
    badge: "Standar BKN",
    title: "Surat Pernyataan 5 Poin BKN",
    shortTitle: "Pernyataan 5 Poin BKN",
    subtitle:
      "Redaksi lengkap sesuai Anak Lampiran 4 Peraturan BKN Nomor 14 Tahun 2018 (termasuk klausul BUMN/BUMD & penutup pengadilan).",
    sourceLabel: "Anak Lampiran 4 Peraturan BKN Nomor 14 Tahun 2018",
    announcementUrl: "https://sscasn.bkn.go.id",
    policyNote:
      "Pastikan kembali apakah instansi tujuan Anda sudah menggabungkan Pernyataan 5 Poin ke dalam PDF otomatis SSCASN atau mewajibkan format tambahan khusus instansi (misalnya 9 sampai 17 poin).",
  },
  {
    id: "tidakPindah",
    category: "standar_bkn",
    badge: "Standar Nasional",
    title: "Pernyataan Tidak Mengajukan Pindah",
    shortTitle: "Tidak Pindah (5/10 Thn)",
    subtitle:
      "Pilihan ikatan kerja 10 tahun (PermenPANRB 6/2024) atau 5 tahun sesuai ketentuan khusus sejumlah instansi CPNS 2026.",
    sourceLabel: "Acuan PermenPANRB Nomor 6 Tahun 2024 & Ketentuan TA 2026",
    announcementUrl: "https://sscasn.bkn.go.id",
    policyNote:
      "Aturan nasional PermenPANRB 6/2024 menetapkan 10 tahun sejak PNS, namun sejumlah instansi CPNS 2026 (seperti Kemenkes, Kemendikdasmen, Kemdiktisaintek, BPK, dan Kejaksaan RI) mencantumkan ikatan 5 tahun. Cek pengumuman resmi instansi Anda.",
  },
] as const;

export function getTemplateMeta(id: DocTemplateId): TemplateMetadata {
  return TEMPLATE_LIST.find((t) => t.id === id) ?? TEMPLATE_LIST[0];
}

export interface OfficialDocLink {
  label: string;
  url: string;
  kind: "pdf" | "docx";
}

export type InstansiMode2026 = "sscasn_merged" | "sscasn_plus_extra" | "cek_pengumuman";

export interface InstansiSuratGuide {
  canonicalInstansi: string;
  shortName: string;
  ppkAddressee: string[];
  ppkCity: string;
  mode2026: InstansiMode2026;
  modeLabel: string;
  summaryNote: string;
  portalUrl: string;
  officialDocs?: OfficialDocLink[];
  recommendedTemplateId?: DocTemplateId;
}

export const INSTANSI_SURAT_GUIDES_2026: readonly InstansiSuratGuide[] = [
  {
    canonicalInstansi: "Kementerian Kehutanan",
    shortName: "Kemenhut",
    ppkAddressee: [
      "Menteri Kehutanan Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Unduh pengumuman resmi CPNS 2026 di portal CASN Kementerian Kehutanan dan periksa apakah surat lamaran dihasilkan otomatis dari akun SSCASN.",
    portalUrl: "https://casn.kehutanan.go.id",
  },
  {
    canonicalInstansi: "Kementerian Imigrasi dan Pemasyarakatan",
    shortName: "Kemenimipas",
    ppkAddressee: [
      "Menteri Imigrasi dan Pemasyarakatan Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Periksa pengumuman resmi CPNS 2026 Kemenimipas dan tombol unduh surat lamaran/pernyataan di akun SSCASN Anda sebelum mengunggah berkas mandiri.",
    portalUrl: "https://kemenimipas.go.id",
  },
  {
    canonicalInstansi: "Kementerian Hukum",
    shortName: "Kemenkum",
    ppkAddressee: [
      "Menteri Hukum Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Pastikan format surat lamaran dan pernyataan mengikuti lampiran pengumuman CPNS 2026 Kementerian Hukum serta dokumen unduhan dari portal SSCASN.",
    portalUrl: "https://kemenkum.go.id",
  },
  {
    canonicalInstansi: "Kementerian Hak Asasi Manusia",
    shortName: "KemenHAM",
    ppkAddressee: [
      "Menteri Hak Asasi Manusia Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Cek pengumuman resmi CPNS 2026 Kementerian HAM untuk ketentuan format surat lamaran, surat pernyataan, dan pembubuhan meterai.",
    portalUrl: "https://kemenham.go.id",
  },
  {
    canonicalInstansi: "Badan Pusat Statistik",
    shortName: "BPS",
    ppkAddressee: [
      "Kepala Badan Pusat Statistik",
      "c.q. Ketua Panitia Seleksi Pengadaan ASN Badan Pusat Statistik T.A. 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "sscasn_merged",
    modeLabel: "Otomatis dari Akun SSCASN",
    summaryNote:
      "Terverifikasi dari Pengumuman CPNS BPS 2026: Surat Lamaran dihasilkan otomatis melalui akun SSCASN (format PDF), ditandatangani basah atau elektronik, serta dibubuhi 1 meterai tempel atau e-Meterai Rp10.000.",
    portalUrl: "https://casn.bps.go.id",
    officialDocs: [
      {
        label: "Pengumuman CPNS BPS TA 2026 (PDF)",
        url: "https://casn.bps.go.id/assets/docs/2026/20261129-Pengumuman-Lowongan-CPNS-BPS-Tahun-2026.pdf",
        kind: "pdf",
      },
    ],
  },
  {
    canonicalInstansi: "Kementerian Pertanian",
    shortName: "Kementan",
    ppkAddressee: [
      "Menteri Pertanian Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Kunjungi laman unduhan CASN Kementerian Pertanian 2026 untuk mengecek lampiran resmi serta format surat dari akun SSCASN.",
    portalUrl: "https://casn.pertanian.go.id/2026",
  },
  {
    canonicalInstansi: "Mahkamah Agung RI",
    shortName: "Mahkamah Agung",
    ppkAddressee: [
      "Ketua Mahkamah Agung Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Periksa portal rekrutmen Mahkamah Agung RI 2026 untuk pengumuman resmi, daftar lampiran khusus jabatan, dan ketentuan unggah berkas di SSCASN.",
    portalUrl: "https://rekrutmen.mahkamahagung.go.id/cpns2026",
  },
  {
    canonicalInstansi: "Badan Pengawasan Keuangan dan Pembangunan",
    shortName: "BPKP",
    ppkAddressee: [
      "Kepala Badan Pengawasan Keuangan dan Pembangunan",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Cek pengumuman pengadaan CPNS BPKP 2026 pada laman resmi BPKP serta berkas yang dihasilkan akun SSCASN Anda.",
    portalUrl: "https://www.bpkp.go.id/id/pengumuman",
  },
  {
    canonicalInstansi: "Kementerian Pendidikan Dasar dan Menengah",
    shortName: "Kemendikdasmen",
    ppkAddressee: [
      "Menteri Pendidikan Dasar dan Menengah Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "sscasn_plus_extra",
    modeLabel: "SSCASN + Lampiran III Yayasan",
    summaryNote:
      "Terverifikasi dari Pengumuman Nomor 26289/B/MDM.A/KP.01.01/2026: Surat Lamaran & Pernyataan diunduh dari SSCASN (tidak boleh diubah/dikurangi/ditambah, meterai tempel atau e-Meterai Rp10.000, ikatan 5 tahun). Guru non-ASN yayasan wajib melampirkan Lampiran III Surat Persetujuan.",
    portalUrl: "https://casn.kemendikdasmen.go.id/cpns/cpns2026",
    recommendedTemplateId: "kemendikdasmenPersetujuan2026",
    officialDocs: [
      {
        label: "Pengumuman CPNS Kemendikdasmen 2026 (PDF)",
        url: "https://casn.kemendikdasmen.go.id/download/pdf/casn2026/Pengumuman%20Pengadaan%20CPNS%20TA%202026_lamp2.pdf",
        kind: "pdf",
      },
      {
        label: "Lampiran III Surat Persetujuan Yayasan (PDF)",
        url: "https://casn.kemendikdasmen.go.id/download/pdf/casn2026/Lampiran%20III%20Pengumuman_Surat%20Persetujuan%20Mengikuti%20Sleksi%20CPNS%20Kemendikdasmen%20TA%202026.pdf",
        kind: "pdf",
      },
    ],
  },
  {
    canonicalInstansi: "Kementerian Koperasi",
    shortName: "Kemenkop",
    ppkAddressee: [
      "Menteri Koperasi Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Verifikasi ketentuan berkas lamaran dan surat pernyataan terbaru pada pengumuman CPNS 2026 Kementerian Koperasi dan akun SSCASN.",
    portalUrl: "https://kop.go.id",
  },
  {
    canonicalInstansi: "Badan Gizi Nasional",
    shortName: "BGN",
    ppkAddressee: [
      "Kepala Badan Gizi Nasional",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Periksa pengumuman resmi CPNS 2026 Badan Gizi Nasional dan dokumen otomatis dari portal SSCASN sebelum mengunggah berkas.",
    portalUrl: "https://www.bgn.go.id",
  },
  {
    canonicalInstansi: "Badan Pemeriksa Keuangan",
    shortName: "BPK RI",
    ppkAddressee: [
      "Sekretaris Jenderal Badan Pemeriksa Keuangan",
      "c.q. Ketua Panitia Pelaksana Pengadaan CPNS BPK TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "sscasn_plus_extra",
    modeLabel: "SSCASN + Pernyataan 9 Poin BPK",
    summaryNote:
      "Terverifikasi dari Lampiran 4 Pengumuman CPNS BPK TA 2026: Surat Lamaran & Pernyataan diunduh dari SSCASN, ditambah Surat Pernyataan Pelamar BPK (9 poin) yang WAJIB diketik terpisah, ditandatangani, dan dibubuhi e-Meterai atau meterai tempel Rp10.000.",
    portalUrl:
      "https://rekrutmen-asn.bpk.go.id/pengumuman/pengadaan-calon-pegawai-negeri-sipil-pada-pelaksana-badan-pemeriksa-keuangan-tahun-anggaran-2026/",
    recommendedTemplateId: "bpk2026",
    officialDocs: [
      {
        label: "Pengumuman CPNS BPK TA 2026 (PDF)",
        url: "https://rekrutmen-asn.bpk.go.id/wp-content/uploads/2026/11/1-S.Peng-Pengumuman-Tentang-Pengadaan-Calon-Pegawai-Negeri-Sipil-Pada-Pelaksana-Badan-Pemeriksa-Keuangan-TA-2026.pdf",
        kind: "pdf",
      },
      {
        label: "Formulir Pernyataan Pelamar BPK (.docx)",
        url: "https://rekrutmen-asn.bpk.go.id/wp-content/uploads/2026/11/Formulir-Surat-Pernyataan-Pelamar-CPNS-BPK-1-1.docx",
        kind: "docx",
      },
      {
        label: "Format Penyandang Disabilitas BPK (.docx)",
        url: "https://rekrutmen-asn.bpk.go.id/wp-content/uploads/2026/11/Contoh-Format-Surat-Pernyataan-Kebutuhan-Penyandang-Disabilitas.docx",
        kind: "docx",
      },
      {
        label: "Format Putra/Putri Papua BPK (.docx)",
        url: "https://rekrutmen-asn.bpk.go.id/wp-content/uploads/2026/11/Contoh-Format-Surat-Keterangan-Kebutuhan-Putra-Putri-Papua.docx",
        kind: "docx",
      },
    ],
  },
  {
    canonicalInstansi: "Kementerian Kelautan dan Perikanan",
    shortName: "KKP",
    ppkAddressee: [
      "Menteri Kelautan dan Perikanan Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Cek portal resmi SDMAO KKP untuk pengumuman CPNS 2026, persyaratan khusus jabatan, serta format surat lamaran di akun SSCASN.",
    portalUrl: "https://sdmao.kkp.go.id",
  },
  {
    canonicalInstansi: "Kementerian Kesehatan",
    shortName: "Kemenkes",
    ppkAddressee: [
      "Menteri Kesehatan Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "sscasn_merged",
    modeLabel: "Otomatis dari Akun SSCASN",
    summaryNote:
      "Terverifikasi dari Pengumuman CPNS Kemenkes 2026: Surat Lamaran diunduh langsung dari https://sscasn.bkn.go.id, ditandatangani basah (tinta pena/ballpoint) atau elektronik, serta dibubuhi 1 meterai tempel atau e-Meterai Rp10.000. Masa ikatan tidak pindah 5 tahun sejak CPNS.",
    portalUrl: "https://casn.kemkes.go.id/Pengumuman.rpd",
    officialDocs: [
      {
        label: "Pengumuman CPNS Kemenkes TA 2026 (PDF)",
        url: "https://casn.kemkes.go.id/documents26/cpns/Pengumuman_Pengadaan_CPNS_2026.pdf",
        kind: "pdf",
      },
    ],
  },
  {
    canonicalInstansi: "Kementerian Keuangan",
    shortName: "Kemenkeu",
    ppkAddressee: [
      "Menteri Keuangan Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Pantau portal rekrutmen resmi Kementerian Keuangan untuk syarat lampiran khusus serta dokumen lamaran dari portal SSCASN.",
    portalUrl: "https://rekrutmen.kemenkeu.go.id",
  },
  {
    canonicalInstansi: "Badan Siber dan Sandi Negara",
    shortName: "BSSN",
    ppkAddressee: [
      "Kepala Badan Siber dan Sandi Negara",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Periksa pengumuman resmi CPNS BSSN 2026 pada laman resmi BSSN dan pastikan format berkas sesuai akun SSCASN Anda.",
    portalUrl: "https://www.bssn.go.id",
  },
  {
    canonicalInstansi: "Kementerian Agama",
    shortName: "Kemenag",
    ppkAddressee: [
      "Menteri Agama Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Cek laman CASN Kementerian Agama 2026 untuk pengumuman resmi, lampiran syarat tambahan formasi, serta dokumen dari SSCASN.",
    portalUrl: "https://casn.kemenag.go.id",
  },
  {
    canonicalInstansi: "Kepolisian Negara",
    shortName: "Polri",
    ppkAddressee: [
      "Kepala Kepolisian Negara Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS Polri TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Periksa pengumuman pengadaan CPNS Polri TA 2026 pada laman resmi Polri dan portal SSCASN sebelum mengunggah surat lamaran/pernyataan.",
    portalUrl: "https://polri.go.id",
  },
  {
    canonicalInstansi:
      "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
    shortName: "Kemendukbangga/BKKBN",
    ppkAddressee: [
      "Menteri Kependudukan dan Pembangunan Keluarga/Kepala BKKBN",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Cek laman resmi Kemendukbangga/BKKBN untuk pengumuman CPNS 2026 dan ketentuan format surat dari akun SSCASN.",
    portalUrl: "https://kemendukbangga.go.id",
  },
  {
    canonicalInstansi: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    shortName: "Kemdiktisaintek",
    ppkAddressee: [
      "Menteri Pendidikan Tinggi, Sains, dan Teknologi Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "sscasn_merged",
    modeLabel: "Otomatis dari Akun SSCASN",
    summaryNote:
      "Terverifikasi dari Pengumuman CPNS Kemdiktisaintek TA 2026: Surat Lamaran dan Surat Pernyataan digabung 1 PDF yang dibuat otomatis melalui akun SSCASN, dicetak, ditandatangani basah atau elektronik, serta dibubuhi meterai tempel atau e-Meterai Rp10.000. Ikatan kerja 5 tahun sejak PNS.",
    portalUrl: "https://osdm.kemdiktisaintek.go.id/pengadaan",
    officialDocs: [
      {
        label: "Pengumuman CPNS Kemdiktisaintek 2026 (PDF)",
        url: "https://osdm.kemdiktisaintek.go.id/pengadaan/uploads/announcements/PENGUMUMAN-SELEKSI-PENERIMAAN-CPNS-KEMDIKTISAINTEK-TA-2026-u-3cda8211ffc8.pdf",
        kind: "pdf",
      },
    ],
  },
  {
    canonicalInstansi: "Kejaksaan Republik Indonesia",
    shortName: "Kejaksaan RI",
    ppkAddressee: ["Jaksa Agung Republik Indonesia"],
    ppkCity: "di Jakarta",
    mode2026: "sscasn_merged",
    modeLabel: "1 Dokumen SSCASN + Acuan Jaksa",
    summaryNote:
      "Terverifikasi dari PENG-1/2026 Kejaksaan RI: Surat Lamaran, Pernyataan BKN, dan Pernyataan Diri kini tersedia dalam 1 dokumen di portal SSCASN (tanda tangan pena tinta hitam + meterai tempel atau e-Meterai Rp10.000). Template resmi Pernyataan Diri Jaksa 7 poin tersedia di bawah sebagai acuan.",
    portalUrl:
      "https://rekrutmen.kejaksaan.go.id/pengumuman/detail/pelaksanaan-seleksi-pengadaan-calon-pegawai-negeri-sipil-kejaksaan-republik-indonesia-tahun-anggaran-2026",
    recommendedTemplateId: "kejaksaanJaksa2026",
    officialDocs: [
      {
        label: "Pengumuman PENG-1 CPNS Kejaksaan 2026 (PDF)",
        url: "https://rekrutmen.kejaksaan.go.id/media/pengumuman/2026/PENG-1_2026_Pengadaan_CPNS_2026_signed.pdf",
        kind: "pdf",
      },
      {
        label: "Template Pernyataan Diri Jaksa (.docx)",
        url: "https://media-mysimkari.kejaksaan.go.id/app-rekrutmen/storage/pengumuman/2026/Template_Surat_Pernyataan_Diri_Jaksa_001.docx",
        kind: "docx",
      },
    ],
  },
  {
    canonicalInstansi: "Badan Intelijen Negara",
    shortName: "BIN",
    ppkAddressee: [
      "Kepala Badan Intelijen Negara",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Cek pengumuman resmi CPNS BIN 2026 pada laman resmi BIN dan portal SSCASN untuk syarat dokumen serta format surat terbaru.",
    portalUrl: "https://www.bin.go.id",
  },
  {
    canonicalInstansi: "Kementerian Luar Negeri",
    shortName: "Kemenlu",
    ppkAddressee: [
      "Menteri Luar Negeri Republik Indonesia",
      "c.q. Ketua Panitia Seleksi Pengadaan CPNS TA 2026",
    ],
    ppkCity: "di Jakarta",
    mode2026: "cek_pengumuman",
    modeLabel: "Cek Portal Resmi & SSCASN",
    summaryNote:
      "Unduh pengumuman resmi CPNS Kemenlu 2026 di portal e-CASN Kemenlu dan cocokkan daftar dokumen unggah pada akun SSCASN Anda.",
    portalUrl: "https://e-casn.kemlu.go.id/pengumuman/",
  },
] as const;

export function findInstansiGuide(instansiName: string): InstansiSuratGuide | null {
  const q = instansiName.trim().toLowerCase();
  if (!q) return null;
  const exact = INSTANSI_SURAT_GUIDES_2026.find(
    (g) => g.canonicalInstansi.toLowerCase() === q || g.shortName.toLowerCase() === q
  );
  if (exact) return exact;
  return (
    INSTANSI_SURAT_GUIDES_2026.find(
      (g) =>
        g.canonicalInstansi.toLowerCase().includes(q) ||
        q.includes(g.canonicalInstansi.toLowerCase()) ||
        q.includes(g.shortName.toLowerCase())
    ) ?? null
  );
}

export type DocBlock =
  | { type: "topBadge"; text: string }
  | { type: "lampiranHeader"; rows: Array<{ label: string; value: string }> }
  | { type: "dateRight"; text: string }
  | { type: "metaRows"; rows: Array<{ label: string; value: string; boldValue?: boolean }> }
  | { type: "addressee"; lines: string[]; boldIndices?: number[] }
  | { type: "title"; text: string }
  | { type: "paragraph"; text: string; bold?: boolean; justify?: boolean }
  | { type: "bioRows"; rows: Array<{ label: string; value: string }> }
  | { type: "orderedList"; items: string[]; justify?: boolean };

export interface SignatureBlockModel {
  showDateLine: boolean;
  dateLine: string;
  roleLine: string;
  meteraiMode: "meterai_left" | "stamp_center";
  meteraiPreviewHint: string;
  signerNameLine: string;
}

export interface SuratDocumentModel {
  templateId: DocTemplateId;
  fileSlug: string;
  blocks: DocBlock[];
  signature: SignatureBlockModel;
}

function valOrPlaceholder(v: string, fallback: string): string {
  const clean = v.trim();
  return clean.length > 0 ? clean : fallback;
}

export function formatTanggalIndonesia(isoDate: string): string {
  if (!isoDate) return "[Tanggal Bulan Tahun]";
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const BPK_9_POINTS: readonly string[] = [
  "Sehat jasmani dan rohani sesuai persyaratan jabatan yang dilamar.",
  "Tidak mengonsumsi/menggunakan narkotika, psikotropika, prekursor, dan zat adiktif lainnya.",
  "Tidak pernah melakukan dan/atau terlibat tindakan pelanggaran seleksi ASN.",
  "Tidak berstatus lulus dan sedang diproses pengusulan Nomor Induk Pegawai dalam pengadaan ASN pada periode sebelumnya.",
  "Tidak pernah terlibat dalam kasus yang berkaitan dengan integritas.",
  "Tidak akan mengajukan pindah/mutasi dari unit kerja penempatan dengan alasan apapun selama masa ikatan kerja 5 (lima) tahun.",
  "Tidak akan mengajukan pindah/mutasi dari regional penempatan dengan alasan apapun sampai dengan minimal 8 tahun (bagi yang memilih penempatan Regional Kalimantan dan Regional Sulawesi, Maluku, Papua, Bali, dan Nusa Tenggara).",
  "Seluruh dokumen unggah, data, dan informasi yang saya berikan pada portal SSCASN sampai dengan pengangkatan PNS selesai adalah benar sesuai aslinya/bukan palsu.",
  "Mematuhi seluruh tata tertib pelaksanaan seleksi penerimaan CPNS BPK Tahun 2026.",
];

const KEJAKSAAN_JAKSA_7_POINTS: readonly string[] = [
  "Bersedia menjalankan tugas dan kewajiban sebagai Calon Pegawai Negeri Sipil (CPNS) Kejaksaan Republik Indonesia apabila dinyatakan lulus seluruh tahapan seleksi dan diangkat sesuai dengan ketentuan yang berlaku.",
  "Apabila mengundurkan diri setelah dinyatakan lulus tahap akhir seleksi dan/atau memperoleh nomor induk calon PNS, bersedia dikenai sanksi tidak dapat melamar pada penerimaan ASN selama 2 (dua) tahun anggaran pengadaan ASN berikutnya, sesuai dengan ketentuan peraturan perundang-undangan. Apabila setelah diangkat sebagai CPNS tidak melaksanakan tugas tanpa alasan yang sah, bersedia menerima konsekuensi sesuai dengan ketentuan yang berlaku.",
  "Bersedia menerima pembatalan kelulusan dan/atau pengangkatan serta sanksi sesuai dengan ketentuan peraturan perundang-undangan apabila terbukti dengan sengaja memberikan data atau dokumen yang tidak benar, melakukan kecurangan, atau melanggar ketentuan seleksi.",
  "Bersedia mengabdi di Kejaksaan Republik Indonesia dan tidak akan mengajukan pindah antarsatuan kerja di lingkungan Kejaksaan Republik Indonesia maupun pindah instansi dengan alasan pribadi paling singkat selama 5 (lima) tahun sejak diangkat sebagai CPNS.",
  "Memahami bahwa pengangkatan sebagai Jaksa wajib memenuhi persyaratan yang berlaku, termasuk kelulusan Pendidikan dan Pelatihan Pembentukan Jaksa (PPPJ). Apabila sampai dengan usia 30 (tiga puluh) tahun tidak diangkat dalam jabatan Jaksa karena tidak lulus PPPJ atau terbukti melakukan perbuatan tercela dan/atau tindak pidana, saya tidak akan menuntut pengangkatan sebagai Jaksa.",
  "Belum pernah menikah dan bersedia untuk tidak menikah sampai dengan diangkat menjadi Pegawai Negeri Sipil (PNS).",
  "Bersedia ditempatkan di seluruh wilayah Negara Kesatuan Republik Indonesia atau negara lain yang ditentukan oleh Kejaksaan Republik Indonesia.",
];

const KEMENDIKDASMEN_LAMPIRAN3_POINTS: readonly string[] = [
  "memberikan persetujuan untuk mengikuti seleksi Calon Pegawai Negeri Sipil di lingkungan Kementerian Pendidikan Dasar dan Menengah tahun anggaran 2026;",
  "memberikan persetujuan pengunduran diri sebagai guru, apabila lulus sebagai Calon Pegawai Negeri Sipil di lingkungan Kementerian Pendidikan Dasar dan Menengah tahun anggaran 2026.",
];

const BKN_5_POINTS: readonly string[] = [
  "Tidak pernah dipidana dengan pidana penjara berdasarkan putusan pengadilan yang sudah mempunyai kekuatan hukum tetap karena melakukan tindak pidana dengan pidana penjara 2 (dua) tahun atau lebih;",
  "Tidak pernah diberhentikan dengan hormat tidak atas permintaan sendiri atau tidak dengan hormat sebagai Calon PNS atau PNS, PPPK, prajurit Tentara Nasional Indonesia, anggota Kepolisian Negara Republik Indonesia, atau diberhentikan tidak dengan hormat sebagai pegawai swasta (termasuk pegawai Badan Usaha Milik Negara atau Badan Usaha Milik Daerah);",
  "Tidak berkedudukan sebagai calon PNS, PNS, prajurit Tentara Nasional Indonesia, atau anggota Kepolisian Negara Republik Indonesia;",
  "Tidak menjadi anggota atau pengurus partai politik atau terlibat politik praktis; dan",
  "Bersedia ditempatkan di seluruh wilayah Negara Kesatuan Republik Indonesia atau negara lain yang ditentukan oleh Instansi Pemerintah.",
];

const LAMARAN_LAMPIRAN_ITEMS: readonly string[] = [
  "Kartu Tanda Penduduk (KTP) elektronik atau Surat Keterangan Perekaman KTP dari Dukcapil;",
  "Pasfoto terbaru berlatar belakang merah;",
  "Ijazah asli dan Transkrip Nilai asli sesuai kualifikasi pendidikan yang dilamar;",
  "Bukti Akreditasi Perguruan Tinggi dan/atau Program Studi pada saat kelulusan;",
  "Surat Pernyataan sesuai ketentuan instansi yang telah ditandatangani dan dibubuhi meterai Rp10.000; serta",
  "Dokumen persyaratan tambahan lain sesuai pengumuman resmi instansi.",
];

/**
 * Single source of truth consumed identically by:
 * 1) Live A4 Paper Preview (React)
 * 2) Multi-page A4 PDF Generator (pdf-lib)
 * 3) Editable Word Export (.doc)
 */
export function buildSuratDocument(
  templateId: DocTemplateId,
  form: SuratFormData
): SuratDocumentModel {
  const kota = valOrPlaceholder(form.kotaSurat, "[Kota/Kabupaten]");
  const tgl = formatTanggalIndonesia(form.tanggalSurat);
  const instansi = valOrPlaceholder(form.instansi, "[Nama Instansi Tujuan]");
  const jabatan = valOrPlaceholder(form.jabatan, "[Nama Jabatan Dilamar]");
  const unit = valOrPlaceholder(form.unitPenempatan, "[Unit Kerja / Lokasi Penempatan]");
  const nama = valOrPlaceholder(form.namaLengkap, "[Nama Lengkap Sesuai Ijazah/KTP]");
  const nik = valOrPlaceholder(form.nik, "[16 Digit NIK]");
  const ttl = `${valOrPlaceholder(form.tempatLahir, "[Tempat Lahir]")}, ${
    form.tanggalLahir ? formatTanggalIndonesia(form.tanggalLahir) : "[Tanggal Lahir]"
  }`;
  const pendidikan = valOrPlaceholder(form.pendidikan, "[Jenjang & Program Studi]");
  const alamat = valOrPlaceholder(form.alamatDomisili, "[Alamat Domisili Lengkap]");
  const hp = valOrPlaceholder(form.noHp, "[Nomor HP / WhatsApp Aktif]");
  const email = valOrPlaceholder(form.email, "[Alamat Email Aktif]");
  const dateLine = `${kota}, ${tgl}`;
  const guide = findInstansiGuide(form.instansi);

  if (templateId === "bpk2026") {
    const jkBpk = form.jenisKelamin === "Laki-laki" ? "Pria" : "Wanita";
    return {
      templateId,
      fileSlug: "Surat-Pernyataan-Pelamar-CPNS-BPK-2026",
      blocks: [
        { type: "topBadge", text: "Formulir Pelamar CPNS BPK" },
        { type: "title", text: "SURAT PERNYATAAN" },
        { type: "paragraph", text: "Yang bertanda tangan di bawah ini:" },
        {
          type: "bioRows",
          rows: [
            { label: "Nama (sesuai ijazah)", value: nama },
            { label: "Tempat, Tanggal Lahir (sesuai ijazah)", value: ttl },
            { label: "NIK", value: nik },
            { label: "Jenis Kelamin", value: jkBpk },
            { label: "Agama", value: form.agama },
            { label: "Alamat Domisili", value: alamat },
            { label: "Kualifikasi Pendidikan", value: pendidikan },
            { label: "Pilihan Regional Penempatan", value: form.bpkRegional },
            { label: "Jabatan dilamar", value: jabatan },
          ],
        },
        { type: "paragraph", text: "Dengan ini menyatakan dengan sesungguhnya, bahwa saya:" },
        { type: "orderedList", items: [...BPK_9_POINTS], justify: true },
        {
          type: "paragraph",
          text: "Demikian surat pernyataan ini dibuat dengan sesungguhnya, apabila salah satu pernyataan pada angka di atas ditemukan atau terbukti tidak sesuai dan/atau tidak benar, maka saya bersedia dituntut di pengadilan serta menerima segala tindakan yang diambil oleh Pemerintah.",
          justify: true,
        },
      ],
      signature: {
        showDateLine: true,
        dateLine,
        roleLine: "Yang membuat pernyataan,",
        meteraiMode: "meterai_left",
        meteraiPreviewHint: "Ruang e-Meterai / Meterai Rp10.000 (kosong di PDF & Word)",
        signerNameLine: `(${nama})`,
      },
    };
  }

  if (templateId === "kejaksaanJaksa2026") {
    const jabatanJaksa = form.jabatan.trim() || "Jaksa Ahli Pertama";
    return {
      templateId,
      fileSlug: "Surat-Pernyataan-Diri-Jaksa-Kejaksaan-2026",
      blocks: [
        { type: "title", text: "SURAT PERNYATAAN DIRI" },
        { type: "paragraph", text: "Yang bertanda tangan di bawah ini:" },
        {
          type: "bioRows",
          rows: [
            { label: "Nama", value: nama },
            { label: "NIK", value: nik },
            { label: "Tempat/tanggal lahir", value: ttl },
            { label: "Alamat", value: alamat },
            { label: "Jabatan yang dilamar", value: jabatanJaksa },
          ],
        },
        { type: "paragraph", text: "Dengan ini menyatakan dengan sesungguhnya, bahwa saya:" },
        { type: "orderedList", items: [...KEJAKSAAN_JAKSA_7_POINTS], justify: true },
        {
          type: "paragraph",
          text: "Demikian surat pernyataan ini saya buat dengan sesungguhnya dan penuh tanggung jawab. Apabila di kemudian hari terbukti bahwa pernyataan ini tidak benar, saya bersedia menerima segala konsekuensi sesuai dengan ketentuan peraturan perundang-undangan.",
          justify: true,
        },
      ],
      signature: {
        showDateLine: true,
        dateLine,
        roleLine: "Yang membuat pernyataan,",
        meteraiMode: "meterai_left",
        meteraiPreviewHint: "Ruang Meterai Rp10.000 (kosong di PDF & Word)",
        signerNameLine: `(${nama})`,
      },
    };
  }

  if (templateId === "kemendikdasmenPersetujuan2026") {
    const pimpinanNama = valOrPlaceholder(form.pimpinanNama, "[Nama Jelas Pimpinan/Ketua Yayasan]");
    const pimpinanJabatan = valOrPlaceholder(
      form.pimpinanJabatan,
      "[Jabatan Pimpinan/Ketua Yayasan]"
    );
    const pimpinanLembaga = valOrPlaceholder(
      form.pimpinanLembaga,
      "[Nama Yayasan / Lembaga Pendidikan]"
    );
    return {
      templateId,
      fileSlug: "Lampiran-III-Surat-Persetujuan-Kemendikdasmen-2026",
      blocks: [
        {
          type: "lampiranHeader",
          rows: [
            { label: "Lampiran III", value: "" },
            { label: "Nomor", value: "26289/B/MDM.A/KP.01.01/2026" },
            {
              label: "Hal",
              value:
                "Seleksi Pengadaan Calon Pegawai Negeri Sipil (CPNS) di Lingkungan Kementerian Pendidikan Dasar dan Menengah Tahun Anggaran 2026",
            },
          ],
        },
        { type: "title", text: "SURAT PERSETUJUAN" },
        { type: "paragraph", text: "Saya yang bertanda tangan di bawah ini" },
        {
          type: "bioRows",
          rows: [
            { label: "Nama", value: pimpinanNama },
            { label: "Jabatan", value: pimpinanJabatan },
            { label: "Nama instansi/lembaga", value: pimpinanLembaga },
          ],
        },
        { type: "paragraph", text: "dengan ini menyatakan dengan sesungguhnya bahwa saya" },
        { type: "orderedList", items: [...KEMENDIKDASMEN_LAMPIRAN3_POINTS], justify: true },
        { type: "paragraph", text: "kepada" },
        {
          type: "bioRows",
          rows: [
            { label: "Nama pegawai", value: nama },
            { label: "NIK", value: nik },
            { label: "Tempat, tanggal lahir", value: ttl },
          ],
        },
        {
          type: "paragraph",
          text: "Demikian surat persetujuan ini diberikan untuk dipergunakan sebagaimana mestinya.",
          justify: true,
        },
      ],
      signature: {
        showDateLine: true,
        dateLine,
        roleLine: `${pimpinanJabatan},`,
        meteraiMode: "stamp_center",
        meteraiPreviewHint: "Ruang Tanda Tangan & Cap Stempel Lembaga (kosong di PDF & Word)",
        signerNameLine: `(${pimpinanNama})`,
      },
    };
  }

  if (templateId === "pernyataan5") {
    return {
      templateId,
      fileSlug: "Surat-Pernyataan-5-Poin-BKN-2026",
      blocks: [
        { type: "title", text: "SURAT PERNYATAAN" },
        { type: "paragraph", text: "Yang bertanda tangan di bawah ini:" },
        {
          type: "bioRows",
          rows: [
            { label: "Nama", value: nama },
            { label: "NIK", value: nik },
            { label: "Tempat dan tanggal lahir", value: ttl },
            { label: "Agama", value: form.agama },
            { label: "Alamat", value: alamat },
          ],
        },
        { type: "paragraph", text: "Dengan ini menyatakan dengan sesungguhnya, bahwa saya:" },
        { type: "orderedList", items: [...BKN_5_POINTS], justify: true },
        {
          type: "paragraph",
          text: "Demikian pernyataan ini saya buat dengan sesungguhnya, dan saya bersedia dituntut di pengadilan serta bersedia menerima segala tindakan yang diambil oleh Instansi Pemerintah, apabila di kemudian hari terbukti pernyataan saya ini tidak benar.",
          justify: true,
        },
      ],
      signature: {
        showDateLine: true,
        dateLine,
        roleLine: "Yang membuat pernyataan,",
        meteraiMode: "meterai_left",
        meteraiPreviewHint: "Ruang e-Meterai / Meterai Rp10.000 (kosong di PDF & Word)",
        signerNameLine: `(${nama})`,
      },
    };
  }

  if (templateId === "tidakPindah") {
    const isLima = form.masaIkatanTahun === "5";
    const durasiText = isLima
      ? "5 (lima) tahun sejak diangkat menjadi CPNS/PNS"
      : "10 (sepuluh) tahun sejak diangkat menjadi PNS";
    return {
      templateId,
      fileSlug: `Surat-Pernyataan-Tidak-Pindah-${form.masaIkatanTahun}-Tahun-2026`,
      blocks: [
        { type: "title", text: "SURAT PERNYATAAN TIDAK MENGAJUKAN PINDAH" },
        { type: "paragraph", text: "Yang bertanda tangan di bawah ini:" },
        {
          type: "bioRows",
          rows: [
            { label: "Nama Lengkap", value: nama },
            { label: "NIK", value: nik },
            { label: "Tempat, Tanggal Lahir", value: ttl },
            { label: "Pendidikan", value: pendidikan },
            { label: "Jabatan Dilamar", value: jabatan },
            { label: "Instansi Tujuan", value: instansi },
            { label: "Unit / Lokasi Penempatan", value: unit },
            { label: "Alamat Domisili", value: alamat },
          ],
        },
        {
          type: "paragraph",
          text: `Dengan ini menyatakan dengan sesungguhnya bahwa apabila saya dinyatakan lulus Seleksi Pengadaan Calon Pegawai Negeri Sipil (CPNS) Tahun Anggaran 2026 pada ${instansi}, saya bersedia mengabdi dan tidak akan mengajukan pindah tugas dengan alasan pribadi paling singkat selama ${durasiText}.`,
          justify: true,
        },
        {
          type: "paragraph",
          text: "Apabila di kemudian hari saya tetap mengajukan pindah sebelum jangka waktu tersebut terpenuhi, maka saya dianggap mengundurkan diri sebagai Calon PNS/PNS sesuai ketentuan peraturan perundang-undangan yang berlaku.",
          justify: true,
        },
        {
          type: "paragraph",
          text: "Demikian surat pernyataan ini saya buat dengan sesungguhnya dan penuh kesadaran, tanpa paksaan dari pihak mana pun, untuk dipergunakan sebagaimana mestinya.",
          justify: true,
        },
      ],
      signature: {
        showDateLine: true,
        dateLine,
        roleLine: "Yang membuat pernyataan,",
        meteraiMode: "meterai_left",
        meteraiPreviewHint: "Ruang e-Meterai / Meterai Rp10.000 (kosong di PDF & Word)",
        signerNameLine: `(${nama})`,
      },
    };
  }

  // Default: "lamaran" (Draf Surat Lamaran CPNS 2026 — baku "Yth.", no duplicate date!)
  const addresseeLines = guide
    ? ["Yth.", ...guide.ppkAddressee, guide.ppkCity]
    : ["Yth.", `Pejabat Pembina Kepegawaian ${instansi}`, "di Tempat"];

  const bioRows: Array<{ label: string; value: string }> = [
    { label: "Nama Lengkap", value: nama },
    { label: "NIK", value: nik },
    { label: "Tempat, Tanggal Lahir", value: ttl },
    { label: "Jenis Kelamin", value: form.jenisKelamin },
    { label: "Agama", value: form.agama },
    { label: "Pendidikan", value: pendidikan },
  ];
  if (form.perguruanTinggi.trim()) {
    bioRows.push({ label: "Perguruan Tinggi", value: form.perguruanTinggi.trim() });
  }
  bioRows.push(
    { label: "Jabatan yang Dilamar", value: jabatan },
    { label: "Unit / Lokasi Penempatan", value: unit },
    { label: "Jenis Kebutuhan", value: form.jenisFormasi },
    { label: "Alamat Domisili", value: alamat },
    { label: "No. HP / Email", value: `${hp} / ${email}` }
  );

  return {
    templateId: "lamaran",
    fileSlug: "Draf-Surat-Lamaran-CPNS-2026",
    blocks: [
      { type: "dateRight", text: dateLine },
      {
        type: "metaRows",
        rows: [
          {
            label: "Perihal",
            value: "Lamaran Pengadaan Calon Pegawai Negeri Sipil Tahun Anggaran 2026",
            boldValue: true,
          },
          { label: "Lampiran", value: "1 (satu) berkas" },
        ],
      },
      {
        type: "addressee",
        lines: addresseeLines,
        boldIndices: [1],
      },
      { type: "paragraph", text: "Dengan hormat," },
      {
        type: "paragraph",
        text: `Yang bertanda tangan di bawah ini, saya mengajukan permohonan untuk dapat mengikuti Seleksi Pengadaan Calon Pegawai Negeri Sipil (CPNS) Tahun Anggaran 2026 pada ${instansi}, dengan rincian data diri sebagai berikut:`,
        justify: true,
      },
      { type: "bioRows", rows: bioRows },
      {
        type: "paragraph",
        text: "Sebagai bahan pertimbangan, bersama ini saya lampirkan dokumen persyaratan sesuai ketentuan pendaftaran SSCASN berupa:",
      },
      { type: "orderedList", items: [...LAMARAN_LAMPIRAN_ITEMS], justify: false },
      {
        type: "paragraph",
        text: "Demikian surat lamaran ini saya buat dengan sebenar-benarnya. Atas perhatian dan kesempatan yang Bapak/Ibu berikan, saya ucapkan terima kasih.",
        justify: true,
      },
    ],
    signature: {
      // Date is already top-right on Surat Lamaran; do NOT duplicate it above "Hormat saya,"
      showDateLine: false,
      dateLine,
      roleLine: "Hormat saya,",
      meteraiMode: "meterai_left",
      meteraiPreviewHint: "Ruang e-Meterai / Meterai Rp10.000 (kosong di PDF & Word)",
      signerNameLine: `(${nama})`,
    },
  };
}
