import type { InstansiSkbProfile } from "./bkn-skb-matrix-2026";

export interface InstansiChecklistItem {
  id: string;
  label: string;
  detail: string;
  riskTag: "Kritis TMS" | "Syarat Khusus" | "Persiapan SKB";
  toolHref?: string;
  toolLabel?: string;
}

interface SpecificWatchItem {
  id: string;
  label: string;
  detail: string;
  riskTag: "Syarat Khusus" | "Kritis TMS";
}

const SPECIFIC_WATCH_BY_SLUG: Record<string, SpecificWatchItem[]> = {
  "kementerian-kehutanan": [
    {
      id: "hut-fisik",
      label: "Cek syarat fisik, tinggi badan, dan tidak buta warna untuk jabatan lapangan",
      detail:
        "Jabatan Polisi Kehutanan (Polhut), Manggala Agni, dan pengendali lapangan memiliki syarat tinggi badan dan kesehatan fisik khusus pada lampiran pengumuman.",
      riskTag: "Syarat Khusus",
    },
  ],
  "kementerian-imigrasi-dan-pemasyarakatan": [
    {
      id: "imipas-slta",
      label: "Pastikan domisili KTP dan tinggi badan sesuai syarat Penjaga Tahanan / Pemeriksa Keimigrasian",
      detail:
        "Formasi SLTA umumnya mensyaratkan surat keterangan domisili bila melamar di luar provinsi KTP, plus batas tinggi badan minimal dan bebas tato/tindik.",
      riskTag: "Kritis TMS",
    },
  ],
  "kementerian-hukum": [
    {
      id: "kum-surat",
      label: "Cocokkan tujuan surat lamaran ke Menteri Hukum (bukan Kemenkumham lama)",
      detail:
        "Pastikan kop dan alamat tujuan surat lamaran serta surat pernyataan 5 poin memakai nomenklatur terbaru Kementerian Hukum TA 2026.",
      riskTag: "Kritis TMS",
    },
  ],
  "kementerian-hak-asasi-manusia": [
    {
      id: "ham-nomenklatur",
      label: "Gunakan format surat resmi Kementerian HAM TA 2026 (bukan format Kemenkumham)",
      detail:
        "Sebagai kementerian tersendiri, pastikan judul, tujuan surat lamaran, dan poin pernyataan memakai template resmi Kementerian Hak Asasi Manusia.",
      riskTag: "Kritis TMS",
    },
  ],
  "kementerian-kesehatan": [
    {
      id: "kes-str",
      label: "Verifikasi masa berlaku STR (seumur hidup / masih aktif saat mendaftar)",
      detail:
        "Jabatan tenaga kesehatan yang wajib STR akan langsung TMS bila melampirkan STR internship atau STR yang sudah kedaluwarsa.",
      riskTag: "Kritis TMS",
    },
  ],
  kemdiktisaintek: [
    {
      id: "dikti-dosen",
      label: "Cek kesesuaian linearitas ijazah S-2/S-3 dan akreditasi prodi untuk jabatan Dosen PTN",
      detail:
        "Formasi dosen mewajibkan linieritas prodi serta berkas tambahan seperti sertifikat bahasa atau portofolio sesuai ketentuan unit PTN tujuan.",
      riskTag: "Syarat Khusus",
    },
  ],
  "kementerian-agama": [
    {
      id: "agm-prodi",
      label: "Periksa lampiran linieritas prodi, sertifikat bahasa, atau syarat khusus unit satker",
      detail:
        "Beberapa jabatan Penyuluh Agama, Penghulu, dan Dosen PTKIN memiliki syarat ijazah serta tes praktik kerja/wawancara moderasi beragama pada tahap SKB.",
      riskTag: "Syarat Khusus",
    },
  ],
  kemendikdasmen: [
    {
      id: "dikdas-akred",
      label: "Pastikan sertifikat akreditasi perguruan tinggi dan prodi sesuai tanggal kelulusan",
      detail:
        "Unduh tangkapan layar PDDIKTI atau surat akreditasi BAN-PT/LAM yang berlaku pada tanggal kelulusan di ijazah bila status akreditasi belum tertulis di transkrip.",
      riskTag: "Syarat Khusus",
    },
  ],
  "kementerian-pertanian": [
    {
      id: "tan-prodi",
      label: "Cek kesesuaian kualifikasi SMK/D-III/S-1 bidang pertanian atau peternakan pada jabatan teknis",
      detail:
        "Pastikan nama jurusan di ijazah persis tercantum di kualifikasi pendidikan SSCASN sebelum mengunci formasi.",
      riskTag: "Syarat Khusus",
    },
  ],
  "kementerian-kelautan-dan-perikanan": [
    {
      id: "kkp-pelaut",
      label: "Cek syarat sertifikat pelaut (BST/ANT/ATT) atau surat sehat jasmani pada formasi pengawas laut",
      detail:
        "Formasi awak kapal pengawas perikanan dan lapangan maritim memiliki syarat sertifikat teknis khusus di luar berkas umum.",
      riskTag: "Syarat Khusus",
    },
  ],
  "kementerian-keuangan": [
    {
      id: "keu-toefl",
      label: "Siapkan sertifikat bahasa Inggris (TOEFL/IELTS) yang masih berlaku & minimal IPK",
      detail:
        "Kemenkeu menerapkan batas IPK ketat dan syarat kemampuan bahasa Inggris sesuai pengumuman resmi, plus psikotes dan kesehatan pada tahap SKB.",
      riskTag: "Kritis TMS",
    },
  ],
  "kementerian-koperasi": [
    {
      id: "kop-afirmasi",
      label: "Periksa dokumen bukti pengalaman bila mengambil poin afirmasi tambahan",
      detail:
        "Pastikan surat keterangan pengalaman kerja atau sertifikat pendukung ditandatangani pejabat berwenang agar valid diverifikasi.",
      riskTag: "Syarat Khusus",
    },
  ],
  "kementerian-luar-negeri": [
    {
      id: "lu-bahasa",
      label: "Wajib lampirkan sertifikat TOEFL ITP/iBT, IELTS, atau bahasa asing PBB yang masih berlaku",
      detail:
        "Salah satu penyebab terbesar pelamar Kemlu gugur administrasi adalah skor bahasa asing di bawah ambang atau sertifikat lewat masa berlaku 2 tahun.",
      riskTag: "Kritis TMS",
    },
  ],
  bkkbn: [
    {
      id: "bkkbn-lokasi",
      label: "Cek lokasi penempatan provinsi/kabupaten dan surat pernyataan bersedia ditempatkan",
      detail:
        "Pastikan surat pernyataan bersedia mengabdi minimal 10 tahun tanpa mengajukan pindah sesuai format resmi instansi.",
      riskTag: "Syarat Khusus",
    },
  ],
  "badan-gizi-nasional": [
    {
      id: "bgn-surat",
      label: "Cocokkan format surat lamaran & surat pernyataan resmi Badan Gizi Nasional TA 2026",
      detail:
        "Gunakan lampiran format resmi BGN terbaru dan cek persyaratan khusus pada jabatan Nutrisionis, Akuntan, atau Penelaah Teknis.",
      riskTag: "Kritis TMS",
    },
  ],
  "badan-pusat-statistik": [
    {
      id: "bps-ipk",
      label: "Pastikan IPK dan kesesuaian prodi Statistika, Matematika, Ekonomi, atau TI terpenuhi",
      detail:
        "Periksa catatan akreditasi program studi pada tahun kelulusan serta ketentuan penempatan BPS provinsi/kabupaten tujuan.",
      riskTag: "Syarat Khusus",
    },
  ],
  "badan-pemeriksa-keuangan": [
    {
      id: "bpk-toefl",
      label: "Cek syarat IPK minimal dan sertifikat kemampuan bahasa Inggris sesuai pengumuman BPK",
      detail:
        "Pastikan lembar sertifikat bahasa berasal dari lembaga resmi yang diakui pada pengumuman CPNS BPK TA 2026.",
      riskTag: "Kritis TMS",
    },
  ],
  bpkp: [
    {
      id: "bpkp-akred",
      label: "Pastikan akreditasi prodi dan surat pernyataan bebas ikatan dinas/penempatan lengkap",
      detail:
        "Siapkan scan transkrip nilai asli berwarna penuh (bukan fotokopi legalisir atau tangkapan layar portal kampus).",
      riskTag: "Syarat Khusus",
    },
  ],
  "badan-intelijen-negara": [
    {
      id: "bin-khusus",
      label: "Verifikasi batas usia, status belum menikah (bila dipersyaratkan), dan syarat kesehatan fisik",
      detail:
        "BIN menerapkan pemeriksaan medis, psikologi, mental ideologi, dan kesamaptaan yang bersifat menggugurkan pada tahap SKB.",
      riskTag: "Kritis TMS",
    },
  ],
  bssn: [
    {
      id: "bssn-teknis",
      label: "Cek syarat bebas buta warna, surat kesehatan, dan kesiapan tes teknis keamanan siber",
      detail:
        "Pastikan sertifikat keahlian atau kualifikasi prodi keamanan siber/informatika sesuai lampiran pengumuman BSSN 2026.",
      riskTag: "Syarat Khusus",
    },
  ],
  "kejaksaan-ri": [
    {
      id: "kej-fisik",
      label: "Periksa syarat tinggi badan, bebas buta warna, dan status belum menikah untuk jabatan tertentu",
      detail:
        "Formasi Jaksa dan Penjaga Tahanan Kejaksaan memiliki persyaratan usia, postur, dan kelengkapan surat keterangan sehat yang ketat.",
      riskTag: "Kritis TMS",
    },
  ],
  "mahkamah-agung": [
    {
      id: "ma-prodi",
      label: "Cocokkan kualifikasi ijazah Hukum/Syariah/TI dan akreditasi pada tanggal kelulusan",
      detail:
        "Hindari mengunggah Surat Keterangan Lulus (SKL) sementara karena verifikator mewajibkan scan ijazah asli beserta transkrip asli.",
      riskTag: "Kritis TMS",
    },
  ],
  polri: [
    {
      id: "polri-sehat",
      label: "Siapkan surat keterangan sehat jasmani, STR (khusus nakes), dan cek batas usia jabatan",
      detail:
        "PNS Polri memiliki pemeriksaan kesehatan dan mental kepribadian pada tahap SKB; pastikan seluruh berkas bebas kesalahan nama dan NIK.",
      riskTag: "Kritis TMS",
    },
  ],
};

export function buildInstansiChecklist(
  slug: string,
  canonicalInstansi: string,
  shortName: string,
  skbProfile: InstansiSkbProfile | null
): InstansiChecklistItem[] {
  const encodedInstansi = encodeURIComponent(canonicalInstansi);
  const specificItems = SPECIFIC_WATCH_BY_SLUG[slug] ?? [];

  const baseItems: InstansiChecklistItem[] = [
    {
      id: "emeterai",
      label: "Pasang e-Meterai Rp10.000 resmi Peruri tanpa menimpa QR atau tanda tangan",
      detail:
        "Pastikan 1 nomor seri e-meterai hanya dipakai untuk 1 dokumen (jangan pakai ulang untuk surat lamaran dan surat pernyataan).",
      riskTag: "Kritis TMS",
      toolHref: "/alat-berkas?tab=emeterai",
      toolLabel: "Cek e-Meterai",
    },
    {
      id: "surat-lamaran",
      label: `Cocokkan format Surat Lamaran & Pernyataan 5 Poin khusus ${shortName}`,
      detail:
        "Periksa ulang nama instansi tujuan, tanggal penandatanganan, jabatan yang dilamar, serta tanda tangan basah tinta hitam.",
      riskTag: "Kritis TMS",
      toolHref: `/generator-surat?instansi=${encodedInstansi}`,
      toolLabel: "Generator Surat",
    },
    {
      id: "ijazah-asli",
      label: "Unggah scan berwarna Ijazah Asli & Transkrip Asli (bukan fotokopi atau SKL)",
      detail:
        "Cek keterbacaan teks, orientasi halaman tidak terbalik, dan kesesuaian nama jurusan dengan kualifikasi di SSCASN.",
      riskTag: "Kritis TMS",
      toolHref: "/cek-tms",
      toolLabel: "Audit TMS 60 Detik",
    },
    {
      id: "pasfoto",
      label: "Gunakan pasfoto formal latar merah terbaru dan ukuran file di bawah batas SSCASN",
      detail:
        "Hindari foto buram, hasil crop tidak proporsional, atau pakaian tidak rapi agar lolos verifikasi awal.",
      riskTag: "Kritis TMS",
      toolHref: "/alat-berkas?tab=pasfoto",
      toolLabel: "Atur Pasfoto",
    },
    ...specificItems,
  ];

  if (skbProfile) {
    baseItems.push({
      id: "skb-plan",
      label: skbProfile.hasDisqualifyingStage
        ? `Pahami tahap SKB menggugurkan ${shortName} sebelum klik Akhiri Pendaftaran`
        : `Siapkan strategi integrasi SKD 40% + SKB 60% (${skbProfile.shortBadge})`,
      detail: `${skbProfile.headline}. ${skbProfile.disqualifyingSummary}.`,
      riskTag: "Persiapan SKB",
      toolHref: "/tryouts/skd",
      toolLabel: "Latihan CAT Gratis",
    });
  }

  return baseItems;
}
