/**
 * Matriks resmi skema Seleksi Kompetensi Bidang (SKB) CPNS Nasional 2026
 * untuk 23 Kementerian/Lembaga, dikurasi dari pengumuman resmi instansi TA 2026.
 *
 * Catatan: API publik BKN tidak menyediakan field jenis SKB / status menggugurkan,
 * sehingga rangkuman ini dirakit dari PDF & portal pengumuman resmi masing-masing K/L.
 */

import { isCasnNasional2026Event } from "./bkn-pelamar-2026";

export type SkbMode = "full_cat" | "tambahan_non_gugur" | "tambahan_gugur";

export interface SkbComponentItem {
  name: string;
  weightLabel: string;
  eliminative: boolean;
  note?: string;
}

export interface SkbJabatanVariant {
  group: string;
  summary: string;
}

export interface InstansiSkbProfile {
  canonicalInstansi: string;
  shortName: string;
  mode: SkbMode;
  shortBadge: string;
  headline: string;
  catWeightLabel: string;
  hasDisqualifyingStage: boolean;
  disqualifyingSummary: string;
  components: SkbComponentItem[];
  jabatanVariants?: SkbJabatanVariant[];
  sourceLabel: string;
  sourceUrl: string | null;
  note: string;
}

export const SKB_MODE_OPTIONS: ReadonlyArray<{
  value: "" | SkbMode;
  label: string;
  shortLabel: string;
  count: number;
}> = [
  { value: "", label: "Semua Skema SKB", shortLabel: "Semua", count: 23 },
  { value: "full_cat", label: "SKB Full CAT (100%)", shortLabel: "Full CAT 100%", count: 5 },
  {
    value: "tambahan_non_gugur",
    label: "SKB Tambahan (Tidak Menggugurkan)",
    shortLabel: "Tambahan · Non-Gugur",
    count: 5,
  },
  {
    value: "tambahan_gugur",
    label: "SKB Tambahan (Ada Tahap Menggugurkan)",
    shortLabel: "Ada Tahap Menggugurkan",
    count: 13,
  },
];

export const BKN_SKB_MATRIX_2026: readonly InstansiSkbProfile[] = [
  // =========================================================================
  // 1. FULL CAT BKN 100% (5 INSTANSI)
  // =========================================================================
  {
    canonicalInstansi: "Kementerian Hukum",
    shortName: "Kemenkum",
    mode: "full_cat",
    shortBadge: "Full CAT 100%",
    headline: "SKB Full CAT BKN (100%), Tidak Menggugurkan",
    catWeightLabel: "100% CAT BKN",
    hasDisqualifyingStage: false,
    disqualifyingSummary: "Tidak menggugurkan (ranking murni, wajib hadir ujian)",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "100%",
        eliminative: false,
        note: "100 soal, 90 menit, benar +5, nilai maks 500; resmi tertulis tidak menggugurkan",
      },
    ],
    sourceLabel: "PDF Pengumuman Resmi CPNS Kemenkum TA 2026",
    sourceUrl: "https://casn.kemenkum.go.id/download/1",
    note: "Peserta yang tidak hadir (TH) diberi nilai 0 dan tidak dapat masuk pemeringkatan akhir.",
  },
  {
    canonicalInstansi: "Badan Gizi Nasional",
    shortName: "BGN",
    mode: "full_cat",
    shortBadge: "Full CAT 100%",
    headline: "SKB Full CAT BKN (100%), Tanpa Tes Tambahan",
    catWeightLabel: "100% CAT BKN",
    hasDisqualifyingStage: false,
    disqualifyingSummary: "Tidak menggugurkan (pemeringkatan murni CAT)",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "100%",
        eliminative: false,
        note: "Durasi 90 menit (80 soal jabatan hitung atau 100 soal jabatan non-hitung)",
      },
    ],
    sourceLabel: "Pengumuman Seleksi CPNS BGN TA 2026",
    sourceUrl:
      "https://www.bgn.go.id/news/pengumuman/pengumuman-seleksi-cpns-badan-gizi-nasional-tahun-anggaran-2026",
    note: "Tidak ada wawancara, psikotes lanjutan, atau kesamaptaan; kelulusan akhir murni integrasi SKD 40% + SKB CAT 60%.",
  },
  {
    canonicalInstansi: "Badan Pusat Statistik",
    shortName: "BPS",
    mode: "full_cat",
    shortBadge: "Full CAT 100%",
    headline: "SKB Full CAT BKN (100%), Tanpa Wawancara / Fisik",
    catWeightLabel: "100% CAT BKN",
    hasDisqualifyingStage: false,
    disqualifyingSummary: "Tidak menggugurkan (ranking murni CAT BKN)",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "100%",
        eliminative: false,
        note: "Dominan materi statistika & teknis jabatan berbasis CAT BKN",
      },
    ],
    sourceLabel: "Portal Resmi CASN BPS 2026",
    sourceUrl: "https://casn.bps.go.id/",
    note: "Mayoritas formasi BPS menerapkan Full CAT BKN; tetap cek lampiran jabatan khusus di portal BPS bila ada ketentuan tambahan.",
  },
  {
    canonicalInstansi: "Kementerian Koperasi",
    shortName: "Kemenkop",
    mode: "full_cat",
    shortBadge: "Full CAT 100%",
    headline: "SKB Full CAT BKN (100%) + Opsi Afirmasi Khusus",
    catWeightLabel: "100% CAT BKN",
    hasDisqualifyingStage: false,
    disqualifyingSummary: "Tidak menggugurkan (ranking murni CAT BKN)",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "100%",
        eliminative: false,
        note: "Tanpa tes wawancara, psikotes, atau kesamaptaan tambahan",
      },
      {
        name: "Penambahan Nilai Afirmasi (Opsional / Kategori Khusus)",
        weightLabel: "+10% maks",
        eliminative: false,
        note: "Berlaku hanya bagi pelamar dengan kriteria pengalaman/program tertentu sesuai pengumuman",
      },
    ],
    sourceLabel: "Pengumuman CPNS Kementerian Koperasi TA 2026",
    sourceUrl: "https://kop.go.id/pengumuman-cpns2026",
    note: "Kelulusan murni dari integrasi SKD 40% + SKB CAT 60% (ditambah poin afirmasi jika memenuhi syarat khusus).",
  },
  {
    canonicalInstansi:
      "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
    shortName: "Kemendukbangga/BKKBN",
    mode: "full_cat",
    shortBadge: "Full CAT 100%",
    headline: "SKB Full CAT BKN (100%), Tanpa Tes Non-CAT",
    catWeightLabel: "100% CAT BKN",
    hasDisqualifyingStage: false,
    disqualifyingSummary: "Tidak menggugurkan (pemeringkatan murni CAT)",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "100%",
        eliminative: false,
        note: "Murni pengujian substansi jabatan lewat sistem CAT BKN",
      },
    ],
    sourceLabel: "Folder Pengumuman Resmi CPNS BKKBN TA 2026",
    sourceUrl: "https://drive.google.com/drive/folders/1h8uxuCdjRXsDqtqodFoHwDGUXQcRk3ui",
    note: "Salah satu instansi dengan skema paling ringkas tanpa wawancara tatap muka atau tes fisik.",
  },

  // =========================================================================
  // 2. ADA SKB TAMBAHAN · TIDAK MENGGUGURKAN (5 INSTANSI)
  // =========================================================================
  {
    canonicalInstansi: "Kementerian Kesehatan",
    shortName: "Kemenkes",
    mode: "tambahan_non_gugur",
    shortBadge: "Full CAT (Nakes) / Tambahan Non-Gugur (Medis)",
    headline: "Tenaga Kesehatan Full CAT 100%; Tenaga Medis + Portofolio & Wawancara (Non-Gugur)",
    catWeightLabel: "100% / 65% CAT",
    hasDisqualifyingStage: false,
    disqualifyingSummary: "Tidak menggugurkan (akumulasi skor; STR wajib di administrasi)",
    components: [
      {
        name: "SKB CAT BKN (Substansi Jabatan)",
        weightLabel: "100% (Nakes) / 65% (Medis)",
        eliminative: false,
      },
      {
        name: "Portofolio (Khusus Tenaga Medis)",
        weightLabel: "25%",
        eliminative: false,
        note: "Tidak bersifat menggugurkan, diakumulasi ke nilai SKB",
      },
      {
        name: "Wawancara (Khusus Tenaga Medis)",
        weightLabel: "10%",
        eliminative: false,
        note: "Tidak bersifat menggugurkan, diakumulasi ke nilai SKB",
      },
    ],
    jabatanVariants: [
      { group: "Tenaga Kesehatan (Perawat, Bidan, Farmasi, dll.)", summary: "Full CAT BKN 100%" },
      {
        group: "Tenaga Medis (Dokter, Dokter Gigi, Spesialis)",
        summary: "CAT 65% + Portofolio 25% + Wawancara 10% (Non-Gugur)",
      },
    ],
    sourceLabel: "Pengumuman Pengadaan CPNS Kemenkes TA 2026",
    sourceUrl: "https://casn.kemkes.go.id",
    note: "Bagi pelamar Tenaga Kesehatan non-medis, skema SKB murni 100% CAT BKN. Pastikan STR aktif dipenuhi sejak seleksi administrasi.",
  },
  {
    canonicalInstansi: "Kementerian Agama",
    shortName: "Kemenag",
    mode: "tambahan_non_gugur",
    shortBadge: "CAT 50% + Moderasi Beragama (Non-Gugur)",
    headline: "CAT BKN 50% + Praktik & Wawancara Moderasi Beragama 50% (Non-Gugur)",
    catWeightLabel: "50% CAT BKN",
    hasDisqualifyingStage: false,
    disqualifyingSummary: "Tidak menggugurkan per skor, tetapi wajib hadir semua subtes",
    components: [
      {
        name: "SKB CAT BKN (Substansi Jabatan)",
        weightLabel: "50%",
        eliminative: false,
      },
      {
        name: "Praktik & Sikap Kerja Berwawasan Moderasi Beragama",
        weightLabel: "40%",
        eliminative: false,
      },
      {
        name: "Wawancara Wawasan Moderasi Beragama",
        weightLabel: "10%",
        eliminative: false,
      },
    ],
    sourceLabel: "Pengumuman CPNS Kementerian Agama TA 2026",
    sourceUrl:
      "https://kemenag.go.id/informasi/pengumuman-pengadaan-calon-pegawai-negeri-sipil-kementerian-agama-republik-indonesia-tahun-anggaran-2026",
    note: "Seluruh skor diakumulasikan ke nilai akhir SKB. Peserta yang mangkir/tidak mengikuti salah satu subtes otomatis gugur.",
  },
  {
    canonicalInstansi: "Kementerian Hak Asasi Manusia",
    shortName: "Kemenham",
    mode: "tambahan_non_gugur",
    shortBadge: "CAT 50% + Praktik & Wawancara",
    headline: "CAT BKN 50% + Tes Praktik Kerja 40% + Wawancara 10%",
    catWeightLabel: "50% CAT BKN",
    hasDisqualifyingStage: false,
    disqualifyingSummary: "Akumulasi bobot (wajib hadir semua subtes; cek ketentuan kelayakan di PDF)",
    components: [
      {
        name: "SKB CAT BKN (Substansi Jabatan)",
        weightLabel: "50%",
        eliminative: false,
      },
      {
        name: "Tes Praktik Kerja",
        weightLabel: "40%",
        eliminative: false,
      },
      {
        name: "Wawancara",
        weightLabel: "10%",
        eliminative: false,
      },
    ],
    sourceLabel: "Pengumuman CPNS Kemenham Nomor SEK-1143.KP.02.01 TA 2026",
    sourceUrl: "https://s.kemenham.go.id/seleksi-cpns-2026",
    note: "Wajib mengikuti seluruh rangkaian CAT, Praktik Kerja, dan Wawancara; tidak hadir pada salah satu tahap berakibat gugur.",
  },
  {
    canonicalInstansi: "Kementerian Pendidikan Dasar dan Menengah",
    shortName: "Kemendikdasmen",
    mode: "tambahan_non_gugur",
    shortBadge: "CAT 50% + Praktik & Inggris (Non-Gugur)",
    headline: "JF Guru: CAT 50% + Praktik Mengajar 35% + Bhs. Inggris 15% (Non-Gugur)",
    catWeightLabel: "50% CAT (Guru) / CAT (Teknis)",
    hasDisqualifyingStage: false,
    disqualifyingSummary: "Skor tambahan diakumulasi (tidak menggugurkan), wajib hadir semua subtes",
    components: [
      {
        name: "SKB CAT BKN",
        weightLabel: "50% (JF Guru)",
        eliminative: false,
      },
      {
        name: "Praktik Mengajar (Microteaching)",
        weightLabel: "35% (JF Guru)",
        eliminative: false,
        note: "Nilai dikonversi dan diakumulasikan ke total SKB",
      },
      {
        name: "Kemampuan Bahasa Inggris / Penunjang",
        weightLabel: "15% (JF Guru)",
        eliminative: false,
      },
    ],
    jabatanVariants: [
      {
        group: "Jabatan Fungsional Guru",
        summary: "CAT 50% + Praktik Mengajar 35% + Bhs. Inggris 15% (Non-Gugur, wajib hadir)",
      },
      {
        group: "Tenaga Teknis Reguler",
        summary: "Dominan CAT BKN (cek lampiran untuk unit/jabatan khusus)",
      },
    ],
    sourceLabel: "Portal Resmi CASN Kemendikdasmen 2026",
    sourceUrl: "https://casn.kemendikdasmen.go.id/",
    note: "Peserta JF Guru dinyatakan gugur hanya jika tidak mengikuti salah satu subtes yang dijadwalkan.",
  },
  {
    canonicalInstansi: "Kementerian Pertanian",
    shortName: "Kementan",
    mode: "tambahan_non_gugur",
    shortBadge: "CAT BKN + SKB Non-CAT",
    headline: "SKB CAT BKN + SKB Tambahan Non-CAT pada Jabatan Tertentu",
    catWeightLabel: "CAT BKN + Non-CAT",
    hasDisqualifyingStage: false,
    disqualifyingSummary: "Akumulasi bobot (wawancara maks 10%; cek lampiran per jabatan)",
    components: [
      {
        name: "SKB CAT BKN (Substansi Jabatan)",
        weightLabel: "Porsi Utama (min. 50%)",
        eliminative: false,
        note: "Jadwal CAT: 30 Maret s.d. 6 April 2027",
      },
      {
        name: "SKB Tambahan Non-CAT (Praktik / Wawancara sesuai jabatan)",
        weightLabel: "Sesuai Lampiran",
        eliminative: false,
        note: "Jadwal Non-CAT: 3 s.d. 12 April 2027 sesuai Pengumuman B-3728/KP.110/A2/11/2026",
      },
    ],
    sourceLabel: "Pengumuman CPNS Kementan Nomor B-3728/KP.110/A2/11/2026",
    sourceUrl:
      "https://casn.pertanian.go.id/2026/pengumuman/pengumuman-seleksi-pengadaan-calon-pegawai-negeri-sipil-kementerian-pertanian-republik-indonesia-tahun-anggaran-2026",
    note: "Pastikan mengecek lampiran jabatan fungsional/teknis di portal Kementan untuk memastikan ada tidaknya tes praktik/wawancara di formasi pilihanmu.",
  },

  // =========================================================================
  // 3. ADA SKB TAMBAHAN BERSIFAT MENGGUGURKAN (13 INSTANSI)
  // =========================================================================
  {
    canonicalInstansi: "Kementerian Keuangan",
    shortName: "Kemenkeu",
    mode: "tambahan_gugur",
    shortBadge: "CAT 50% + Psikotes & TKK (Menggugurkan)",
    headline: "CAT 50% + Psikotes 30% (Menggugurkan) + TKK 20% (Menggugurkan)",
    catWeightLabel: "50% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Psikotes & Tes Kesehatan/Kebugaran (TKK) bersifat MENGGUGURKAN",
    components: [
      {
        name: "SKB dengan CAT BKN",
        weightLabel: "50%",
        eliminative: false,
        note: "Tidak menggugurkan, dihitung sebagai bobot pemeringkatan",
      },
      {
        name: "Psikotes",
        weightLabel: "30%",
        eliminative: true,
        note: "Menggugurkan jika tidak memenuhi aspek psikologis yang dipersyaratkan",
      },
      {
        name: "Tes Kesehatan dan Kebugaran (TKK)",
        weightLabel: "20%",
        eliminative: true,
        note: "Menggugurkan jika tidak memenuhi kriteria kesehatan yang dipersyaratkan",
      },
    ],
    sourceLabel: "PDF Pengumuman Resmi CPNS Kemenkeu TA 2026 (Bab VIII)",
    sourceUrl: "https://drive.google.com/file/d/1pqq78ZZaKxGykY60JTEuNGXG6ciCBImn/view?usp=sharing",
    note: "Berlaku untuk seluruh jenis kebutuhan (Umum, Cumlaude, Disabilitas, Putra/Putri Papua). Gagal salah satu aspek wajib = gugur di hasil akhir.",
  },
  {
    canonicalInstansi: "Badan Pemeriksa Keuangan",
    shortName: "BPK",
    mode: "tambahan_gugur",
    shortBadge: "CAT 50% + Psikologi & Psikiatri (Menggugurkan)",
    headline: "CAT 50% + Psikologi 25% & Psikiatri 15% (NAB 51 · Menggugurkan) + Wawancara 10%",
    catWeightLabel: "50% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Tes Psikologi Lanjutan & Psikiatri (NAB 51,00) bersifat MENGGUGURKAN",
    components: [
      {
        name: "SKB CAT BKN (Kemampuan Umum & Khusus)",
        weightLabel: "50%",
        eliminative: false,
      },
      {
        name: "Tes Psikologi Lanjutan",
        weightLabel: "25%",
        eliminative: true,
        note: "Nilai Ambang Batas (NAB) 51,00, bersifat menggugurkan",
      },
      {
        name: "Tes Psikiatri",
        weightLabel: "15%",
        eliminative: true,
        note: "Nilai Ambang Batas (NAB) 51,00, bersifat menggugurkan",
      },
      {
        name: "Wawancara Pengguna (User Interview)",
        weightLabel: "10%",
        eliminative: false,
        note: "Tidak bersifat menggugurkan (akumulasi bobot)",
      },
    ],
    sourceLabel: "PDF Pengumuman Resmi CPNS BPK TA 2026",
    sourceUrl:
      "https://rekrutmen-asn.bpk.go.id/wp-content/uploads/2026/11/1-S.Peng-Pengumuman-Tentang-Pengadaan-Calon-Pegawai-Negeri-Sipil-Pada-Pelaksana-Badan-Pemeriksa-Keuangan-TA-2026.pdf",
    note: "Ambang batas 51,00 pada Psikologi Lanjutan dan Psikiatri berlaku untuk Jabatan Fungsional maupun Pelaksana.",
  },
  {
    canonicalInstansi: "Badan Pengawasan Keuangan dan Pembangunan",
    shortName: "BPKP",
    mode: "tambahan_gugur",
    shortBadge: "CAT 50% + Psikotes NAB 61 (Menggugurkan)",
    headline: "CAT BKN 50% + Psikotes 40% (NAB 61 · Menggugurkan) + Wawancara 10%",
    catWeightLabel: "50% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Psikotes memiliki ambang batas minimal 61 (MENGGUGURKAN)",
    components: [
      {
        name: "SKB CAT BKN (Substansi Jabatan)",
        weightLabel: "50%",
        eliminative: false,
      },
      {
        name: "Psikotes",
        weightLabel: "40%",
        eliminative: true,
        note: "Passing grade minimal 61; di bawah batas langsung gugur",
      },
      {
        name: "Wawancara",
        weightLabel: "10%",
        eliminative: false,
      },
    ],
    sourceLabel: "Portal Rekrutmen CPNS BPKP 2026",
    sourceUrl: "https://rekrutmen.bpkp.go.id",
    note: "Meski nilai CAT SKD dan SKB tinggi, peserta tetap wajib melampaui batas psikotes BPKP.",
  },
  {
    canonicalInstansi: "Mahkamah Agung RI",
    shortName: "Mahkamah Agung",
    mode: "tambahan_gugur",
    shortBadge: "CAT 50% + Kesamaptaan / Psikotes",
    headline: "CAT 50% + Subtes Tambahan 50% (Kesamaptaan Menggugurkan di Formasi Pengamanan)",
    catWeightLabel: "50% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Kesamaptaan (30%) bersifat MENGGUGURKAN pada formasi Pengamanan Persidangan",
    components: [
      {
        name: "SKB CAT BKN",
        weightLabel: "50%",
        eliminative: false,
      },
      {
        name: "Potensi Akademik (Calon Hakim) / Kesamaptaan (Pengamanan)",
        weightLabel: "25% / 30%",
        eliminative: true,
        note: "Kesamaptaan 30% tertulis eksplisit menggugurkan di PDF resmi MA 2026",
      },
      {
        name: "Psikotes",
        weightLabel: "15% / 10%",
        eliminative: false,
      },
      {
        name: "Wawancara (+ Baca Kitab Kuning utk Hakim Agama)",
        weightLabel: "10%",
        eliminative: false,
      },
    ],
    jabatanVariants: [
      {
        group: "Analis Perkara Peradilan / Calon Hakim",
        summary: "CAT 50% + Potensi Akademik 25% + Psikotes 15% + Wawancara 10%",
      },
      {
        group: "Pengadministrasi Perkantoran / Pengamanan Persidangan",
        summary: "CAT 50% + Kesamaptaan 30% (Menggugurkan) + Psikotes 10% + Wawancara 10%",
      },
    ],
    sourceLabel: "PDF Pengumuman Resmi CPNS Mahkamah Agung TA 2026",
    sourceUrl: "https://www.mahkamahagung.go.id/media/15383",
    note: "Bagi pelamar Analis Perkara Peradilan/Calon Hakim tidak ada tes kesamaptaan, melainkan Potensi Akademik tertulis 25%.",
  },
  {
    canonicalInstansi: "Kementerian Imigrasi dan Pemasyarakatan",
    shortName: "Kemenimipas",
    mode: "tambahan_gugur",
    shortBadge: "CAT 50-70% + Kesehatan & Kesamaptaan (Gugur)",
    headline: "CAT 50-70% + Kesehatan (Menggugurkan) + Kesamaptaan SLTA (Menggugurkan)",
    catWeightLabel: "50% / 70% CAT",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Tes Kesehatan (semua jenjang) & Kesamaptaan (SLTA) bersifat MENGGUGURKAN",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "50% (SLTA/Prakom) / 70% (S1-D3)",
        eliminative: false,
      },
      {
        name: "Tes Kesehatan",
        weightLabel: "10% / 15% / 20%",
        eliminative: true,
        note: "Bersifat menggugurkan pada seluruh kelompok jabatan",
      },
      {
        name: "Tes Kesamaptaan (SLTA) / Praktik Kerja (Prakom & Widyaiswara)",
        weightLabel: "30%",
        eliminative: true,
        note: "Kesamaptaan 30% menggugurkan khusus SLTA; Praktik Kerja 30% non-gugur utk Prakom",
      },
      {
        name: "Wawancara",
        weightLabel: "10% (5% Prakom)",
        eliminative: false,
      },
    ],
    jabatanVariants: [
      {
        group: "SLTA (Penjaga Tahanan / Pemeriksa Keimigrasian)",
        summary: "CAT 50% + Kesamaptaan 30% (Gugur) + Kesehatan 10% (Gugur) + Wawancara 10%",
      },
      {
        group: "S-2, Dokter, S-1, D-IV, D-III Umum",
        summary: "CAT 70% + Kesehatan 20% (Gugur) + Wawancara 10%",
      },
      {
        group: "Pranata Komputer & Widyaiswara",
        summary: "CAT 50% + Praktik Kerja 30% + Kesehatan 15% (Gugur) + Wawancara 5%",
      },
    ],
    sourceLabel: "Pengumuman CPNS Kemenimipas TA 2026",
    sourceUrl:
      "https://seleksicasn.kemenimipas.go.id/pengumuman/seleksi-pengadaan-calon-pegawai-negeri-sipil-kementerian-imigrasi-dan-pemasyarakatan-tahun-anggaran-2026",
    note: "Siapkan kondisi kesehatan fisik & kesamaptaan sejak dini karena langsung menggugurkan bila tidak lolos ambang batas.",
  },
  {
    canonicalInstansi: "Kejaksaan Republik Indonesia",
    shortName: "Kejaksaan RI",
    mode: "tambahan_gugur",
    shortBadge: "CAT 50% + Praktik + Kesehatan/Psiko (Gugur)",
    headline: "CAT 50% + Praktik 40% + Wawancara 10% + Kesehatan/Jiwa/Psikotes (Menggugurkan)",
    catWeightLabel: "50% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Tes Kesehatan, Kejiwaan & Psikotes (MS/TMS) bersifat MENGGUGURKAN",
    components: [
      {
        name: "SKB CAT BKN",
        weightLabel: "50%",
        eliminative: false,
      },
      {
        name: "Tes Praktik Kerja",
        weightLabel: "40%",
        eliminative: false,
      },
      {
        name: "Wawancara",
        weightLabel: "10%",
        eliminative: false,
      },
      {
        name: "Tes Kesehatan, Kejiwaan & Psikotes",
        weightLabel: "MS / TMS",
        eliminative: true,
        note: "Tidak menambah skor angka, tetapi status TMS langsung menggugurkan",
      },
    ],
    sourceLabel: "Portal Rekrutmen CPNS Kejaksaan RI 2026",
    sourceUrl: "https://rekrutmen.kejaksaan.go.id/",
    note: "Status TMS pada tes kesehatan, kejiwaan, atau psikotes menggugurkan peserta meski skor CAT dan praktik kerja tertinggi.",
  },
  {
    canonicalInstansi: "Badan Siber dan Sandi Negara",
    shortName: "BSSN",
    mode: "tambahan_gugur",
    shortBadge: "CAT 50% + Potensi 50% + Kesehatan & Litpers (Gugur)",
    headline: "CAT 50% + Seleksi Potensi 50% + Kesehatan & Litpers (Sistem Gugur)",
    catWeightLabel: "50% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Seleksi Kesehatan & Penelitian Personel (Litpers) bersifat MENGGUGURKAN",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "50%",
        eliminative: false,
      },
      {
        name: "Seleksi Potensi (Terpusat BSSN)",
        weightLabel: "50%",
        eliminative: false,
      },
      {
        name: "Seleksi Kesehatan",
        weightLabel: "Sistem Gugur",
        eliminative: true,
        note: "Syarat mutlak lulus/tidak lulus",
      },
      {
        name: "Penelitian Personel (Litpers)",
        weightLabel: "Sistem Gugur",
        eliminative: true,
        note: "Penelusuran rekam jejak ideologi, integritas, dan keamanan siber",
      },
    ],
    sourceLabel: "Pengumuman CPNS BSSN TA 2026",
    sourceUrl: "https://www.bssn.go.id/cpns-bssn-2026/",
    note: "Tahap Seleksi Potensi, Kesehatan, dan Litpers dilaksanakan terpusat oleh BSSN.",
  },
  {
    canonicalInstansi: "Badan Intelijen Negara",
    shortName: "BIN",
    mode: "tambahan_gugur",
    shortBadge: "Psikologi, Kesehatan, Jasmani & MI (Menggugurkan)",
    headline: "SKB Intelijen Terpusat: Psikologi, Kesehatan, Kesamaptaan & Mental Ideologi (Gugur)",
    catWeightLabel: "SKB Khusus Intelijen",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Kesehatan (maks lensa ±1,0), Psikologi, Jasmani & MI bersifat MENGGUGURKAN",
    components: [
      {
        name: "Tes Psikologi Lanjutan",
        weightLabel: "Porsi Utama",
        eliminative: true,
        note: "Kategori Tidak Disarankan langsung gugur",
      },
      {
        name: "Pemeriksaan Kesehatan Fisik & Jiwa",
        weightLabel: "±25%",
        eliminative: true,
        note: "Standar ketat termasuk batas toleransi kacamata/mata",
      },
      {
        name: "Tes Kesegaran Jasmani (Kesamaptaan)",
        weightLabel: "±5%",
        eliminative: true,
        note: "Wajib memenuhi ambang minimal kebugaran",
      },
      {
        name: "Mental Ideologi (MI) & Wawancara / Pantukhir",
        weightLabel: "MS / TMS",
        eliminative: true,
        note: "Status TMS otomatis menggugurkan",
      },
    ],
    sourceLabel: "Portal Resmi Pengadaan CPNS BIN 2026",
    sourceUrl: "https://www.bin.go.id/",
    note: "Pelaksanaan SKB BIN terpusat dan menerapkan sistem gugur ketat di setiap pos pengujian.",
  },
  {
    canonicalInstansi: "Kepolisian Negara",
    shortName: "Polri",
    mode: "tambahan_gugur",
    shortBadge: "CAT + Rikkes, Psikologi & Jasmani (Gugur)",
    headline: "SKB CAT BKN + Pemeriksaan Kesehatan (Rikkes), Psikologi & Kesamaptaan (Gugur)",
    catWeightLabel: "50-70% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Rikkes (Kesehatan), Psikologi & Kesamaptaan Jasmani bersifat MENGGUGURKAN",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "Porsi Utama (50-70%)",
        eliminative: false,
      },
      {
        name: "Pemeriksaan Kesehatan (Rikkes) & Psikologi",
        weightLabel: "MS / TMS",
        eliminative: true,
        note: "Memiliki syarat mutlak dan ambang batas yang menggugurkan",
      },
      {
        name: "Kesamaptaan Jasmani / SKB Tambahan Teknis",
        weightLabel: "Sesuai Formasi",
        eliminative: true,
        note: "Berlaku ambang batas minimum fisik/teknis sesuai lampiran",
      },
    ],
    sourceLabel: "Folder Pengumuman Resmi CPNS Polri TA 2026",
    sourceUrl: "https://drive.google.com/drive/folders/1yAzAmppXB4_e5RJSfW8aWE8ih-iSUCFO?usp=sharing",
    note: "Periksa detail syarat kesehatan fisik, mata, dan ketentuan bobot spesifik di lampiran pengumuman CPNS Polri 2026.",
  },
  {
    canonicalInstansi: "Kementerian Luar Negeri",
    shortName: "Kemlu",
    mode: "tambahan_gugur",
    shortBadge: "CAT 50% + Bhs. Asing 40% + Kesehatan (Gugur)",
    headline: "CAT 50% + Bahasa Asing/Esai 40% + Wawancara 10% + Kesehatan Fisik/Jiwa (Gugur)",
    catWeightLabel: "50% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Pemeriksaan Kesehatan Fisik & Psikis/Jiwa menggunakan SISTEM GUGUR",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "50%",
        eliminative: false,
      },
      {
        name: "Tes Kemampuan Bahasa Asing / Esai",
        weightLabel: "40%",
        eliminative: false,
        note: "Daya pembeda utama pada formasi Diplomat, Penata Kanselerai & PID",
      },
      {
        name: "Wawancara Substansi",
        weightLabel: "10%",
        eliminative: false,
      },
      {
        name: "Pemeriksaan Kesehatan Fisik & Jiwa (Psikotes)",
        weightLabel: "Sistem Gugur",
        eliminative: true,
        note: "Tidak menambah poin angka; TMS langsung menggugurkan untuk standar penugasan LN",
      },
    ],
    sourceLabel: "Portal Resmi e-CASN Kemlu 2026",
    sourceUrl: "https://e-casn.kemlu.go.id/",
    note: "Penguasaan bahasa asing aktif (Inggris dan bahasa asing prodi terkait) menyumbang bobot besar di luar CAT.",
  },
  {
    canonicalInstansi: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    shortName: "Kemdiktisaintek",
    mode: "tambahan_gugur",
    shortBadge: "CAT 80% + Microteaching/Psikotes (Gugur)",
    headline: "Dosen: CAT 80% + Microteaching 10% (NAB 12,5 · Gugur) + Wawancara 10%",
    catWeightLabel: "80% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Microteaching Dosen (NAB 12,5) & Psikotes formasi khusus bersifat MENGGUGURKAN",
    components: [
      {
        name: "SKB CAT BKN (Etika Tri Dharma, Bhs. Inggris, Penalaran, Psikologi)",
        weightLabel: "80%",
        eliminative: false,
      },
      {
        name: "Praktik Mengajar / Microteaching (Dosen) atau Psikotes (Tendik Khusus)",
        weightLabel: "10%",
        eliminative: true,
        note: "Microteaching Dosen memiliki NAB 12,5 (skala 5-25) dan bersifat menggugurkan",
      },
      {
        name: "Wawancara (Daring / Video Conference)",
        weightLabel: "10%",
        eliminative: false,
        note: "Tidak menggugurkan, akumulasi bobot akhir",
      },
    ],
    jabatanVariants: [
      {
        group: "Jabatan Fungsional Dosen",
        summary: "CAT 80% + Microteaching 10% (NAB 12,5 · Gugur) + Wawancara 10%",
      },
      {
        group: "Tenaga Kependidikan / Formasi Khusus (mis. SMA Unggul Garuda)",
        summary: "CAT 80% + Psikotes 10% (Gugur) + Wawancara 10%",
      },
      {
        group: "Tenaga Teknis Reguler",
        summary: "Dominan CAT BKN (cek lampiran unit penempatan)",
      },
    ],
    sourceLabel: "Portal Pengadaan OSDM Kemdiktisaintek 2026",
    sourceUrl: "https://osdm.kemdiktisaintek.go.id/pengadaan",
    note: "Walaupun bobot CAT mencapai 80%, gagal melewati NAB 12,5 pada microteaching Dosen akan langsung menggugurkan.",
  },
  {
    canonicalInstansi: "Kementerian Kehutanan",
    shortName: "Kemenhut",
    mode: "tambahan_gugur",
    shortBadge: "CAT 50-60% + Kesamaptaan & Kesehatan (Gugur)",
    headline: "Polhut & Manggala Agni: CAT 50-60% + Kesamaptaan 30-40% + Kesehatan (Gugur)",
    catWeightLabel: "50-60% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Tes Kesehatan & syarat fisik Polhut/Manggala Agni bersifat MENGGUGURKAN",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "50-60%",
        eliminative: false,
      },
      {
        name: "Tes Kesamaptaan Jasmani (Lari, Pull-Up, Sit-Up, Push-Up, Shuttle Run)",
        weightLabel: "30-40%",
        eliminative: true,
        note: "Wajib bagi Polhut & Manggala Agni (mayoritas dari 70.000 kuota Kemenhut)",
      },
      {
        name: "Tes Kesehatan Fisik & Jiwa",
        weightLabel: "Sistem Gugur",
        eliminative: true,
        note: "Tidak memenuhi standar kesehatan otomatis gugur",
      },
      {
        name: "Afirmasi Sertifikat Kompetensi Kehutanan (Jika Ada)",
        weightLabel: "s.d. 10%",
        eliminative: false,
      },
    ],
    jabatanVariants: [
      {
        group: "Polisi Kehutanan (Polhut) & Manggala Agni",
        summary: "CAT 50-60% + Kesamaptaan 30-40% + Kesehatan (Sistem Gugur)",
      },
      {
        group: "Jabatan Teknis Non-Lapangan",
        summary: "Mengacu lampiran pengumuman PG.2/MENHUT TA 2026",
      },
    ],
    sourceLabel: "Pengumuman CPNS Kemenhut PG.2/MENHUT-SETJEN/ROSDM/PEG.02/11/2026",
    sourceUrl: "https://casn.kehutanan.go.id/",
    note: "Cek syarat tinggi badan, kesehatan mata, dan jadwal kesamaptaan khusus formasi lapangan Polhut/Manggala Agni.",
  },
  {
    canonicalInstansi: "Kementerian Kelautan dan Perikanan",
    shortName: "KKP",
    mode: "tambahan_gugur",
    shortBadge: "CAT 50% + Tambahan 50% (Fisik Lapangan Gugur)",
    headline: "CAT BKN 50% + SKB Tambahan 50% (Kesamaptaan/Fisik Gugur di Formasi Kapal)",
    catWeightLabel: "50% CAT BKN",
    hasDisqualifyingStage: true,
    disqualifyingSummary: "Tes Kesehatan & Kesamaptaan menggugurkan untuk formasi awak kapal/lapangan",
    components: [
      {
        name: "SKB Substansi Jabatan (CAT BKN)",
        weightLabel: "50%",
        eliminative: false,
      },
      {
        name: "SKB Tambahan (Psikotes / Praktik Kerja / Wawancara)",
        weightLabel: "50%",
        eliminative: false,
        note: "Komposisi rinci mengikuti kelompok jabatan pada lampiran KKP",
      },
      {
        name: "Kesehatan & Kesamaptaan (Khusus Awak Kapal / Pengawas Lapangan)",
        weightLabel: "Syarat Khusus",
        eliminative: true,
        note: "Bersifat menggugurkan bila tidak memenuhi standar kebugaran/kesehatan pelayaran",
      },
    ],
    sourceLabel: "Portal CASN SDMAO KKP 2026",
    sourceUrl: "https://sdmao.kkp.go.id/",
    note: "Bagi formasi non-lapangan/administrasi, perhatikan rincian bobot psikotes, praktik kerja, dan wawancara pada lampiran pengumuman KKP.",
  },
] as const;

const BY_INSTANSI_LOWER = new Map<string, InstansiSkbProfile>();
for (const entry of BKN_SKB_MATRIX_2026) {
  BY_INSTANSI_LOWER.set(entry.canonicalInstansi.toLowerCase(), entry);
  BY_INSTANSI_LOWER.set(entry.shortName.toLowerCase(), entry);
}
// Short alias for BKKBN label from pelamar snapshot
const bkkbn = BY_INSTANSI_LOWER.get("kemendukbangga/bkkbn");
if (bkkbn) {
  BY_INSTANSI_LOWER.set(
    "kementerian kependudukan dan pembangunan keluarga/bkkbn",
    bkkbn
  );
}

export function findInstansiSkbProfile(
  instansiName: string | null | undefined,
  eventId?: string | null
): InstansiSkbProfile | null {
  if (eventId && !isCasnNasional2026Event(eventId)) return null;
  if (!instansiName) return null;
  const key = instansiName.trim().toLowerCase();
  if (!key) return null;
  return BY_INSTANSI_LOWER.get(key) ?? null;
}

export function matchesSkbModeFilter(
  instansiName: string | null | undefined,
  skbMode: string | null | undefined,
  eventId?: string | null
): boolean {
  if (!skbMode) return true;
  const profile = findInstansiSkbProfile(instansiName, eventId);
  if (!profile) return false;
  if (skbMode === "non_gugur") {
    return profile.mode === "full_cat" || profile.mode === "tambahan_non_gugur";
  }
  return profile.mode === skbMode;
}

export function getSkbModeStyle(mode: SkbMode): {
  label: string;
  compactLabel: string;
  badgeClass: string;
  dotClass: string;
} {
  if (mode === "full_cat") {
    return {
      label: "SKB Full CAT 100%",
      compactLabel: "Full CAT",
      badgeClass:
        "bg-[#E6F4EE] text-[#0B5A48] border-[#B4DFCF] dark:bg-[#112A24] dark:text-[#6EE0CC] dark:border-[#24594B]",
      dotClass: "bg-[#117560] dark:bg-[#5EEAD4]",
    };
  }
  if (mode === "tambahan_non_gugur") {
    return {
      label: "SKB Tambahan · Non-Gugur",
      compactLabel: "Tambahan Non-Gugur",
      badgeClass:
        "bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-800/60",
      dotClass: "bg-amber-600 dark:bg-amber-400",
    };
  }
  return {
    label: "SKB Tambahan · Menggugurkan",
    compactLabel: "Ada Tahap Menggugurkan",
    badgeClass:
      "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-800/60",
    dotClass: "bg-rose-600 dark:bg-rose-400",
  };
}
