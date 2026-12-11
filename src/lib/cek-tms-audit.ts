export type TmsAnswerState = "SAFE" | "UNSURE" | "RISK";

export type TmsSeverity = "CRITICAL" | "HIGH" | "MEDIUM";

export interface TmsAuditCheck {
  id: string;
  number: string;
  category: string;
  title: string;
  question: string;
  severity: TmsSeverity;
  weight: number;
  safeLabel: string;
  unsureLabel: string;
  riskLabel: string;
  riskReason: string;
  fixAction: string;
  toolHref: string;
  toolLabel: string;
}

export const TMS_AUDIT_CHECKS: TmsAuditCheck[] = [
  {
    id: "prodi-ijazah",
    number: "01",
    category: "Kualifikasi Pendidikan",
    title: "Nama Prodi di Ijazah Persis Sesuai Formasi",
    question:
      "Apakah nama program studi di ijazah aslimu (bukan SKL, kecuali instansi mengizinkan) tercantum persis pada daftar kualifikasi pendidikan formasi yang dipilih?",
    severity: "CRITICAL",
    weight: 15,
    safeLabel: "Persis sesuai & ijazah asli",
    unsureLabel: "Mirip / beda dikit nama prodi",
    riskLabel: "Tidak tercantum / masih pakai SKL",
    riskReason:
      "Perbedaan nama prodi tanpa surat penyetaraan resmi atau mengunggah SKL di instansi yang mewajibkan ijazah asli adalah penyebab TMS paling sering dan tidak bisa disanggah.",
    fixAction:
      "Pastikan nama prodi di ijazah benar-benar masuk daftar kualifikasi formasi pada pengumuman resmi instansi sebelum mengakhiri pendaftaran.",
    toolHref: "/peluang-jurusan",
    toolLabel: "Cek Kecocokan Jurusan",
  },
  {
    id: "akreditasi-lulus",
    number: "02",
    category: "Akreditasi BAN-PT / LAM",
    title: "Status Akreditasi Berlaku Saat Tanggal Lulus",
    question:
      "Apakah akreditasi Perguruan Tinggi dan/atau Prodi kamu memenuhi syarat minimal instansi berdasarkan tanggal kelulusan di ijazah (bukan tanggal cetak hari ini)?",
    severity: "CRITICAL",
    weight: 12,
    safeLabel: "Terverifikasi sesuai tgl lulus",
    unsureLabel: "Belum cek tgl berlaku SK",
    riskLabel: "Tidak memenuhi / salah tahun SK",
    riskReason:
      "Verifikator memeriksa akreditasi pada tanggal kelulusan yang tertulis di ijazah. Jika mengunggah SK akreditasi terbaru padahal saat lulus statusnya berbeda, berkas langsung TMS.",
    fixAction:
      "Unduh tangkapan layar PDDikti/BAN-PT atau sertifikat akreditasi yang mencakup tanggal kelulusanmu, lalu gabungkan sesuai aturan instansi.",
    toolHref: "/checklist",
    toolLabel: "Buka Checklist Berkas 2026",
  },
  {
    id: "ipk-nilai",
    number: "03",
    category: "IPK & Transkrip Asli",
    title: "IPK Memenuhi Syarat & Transkrip Asli Utuh",
    question:
      "Apakah IPK atau nilai rata-rata ijazahmu sudah memenuhi ambang batas instansi, dan scan transkrip yang diunggah adalah scan asli berwarna (seluruh halaman terbaca)?",
    severity: "CRITICAL",
    weight: 12,
    safeLabel: "IPK aman & scan asli lengkap",
    unsureLabel: "Belum cek halaman belakang",
    riskLabel: "IPK kurang / fotokopi buram",
    riskReason:
      "Transkrip tidak lengkap (halaman 2 terpotong), hasil fotokopi hitam-putih, atau IPK di bawah ambang batas minimal instansi otomatis gugur administrasi.",
    fixAction:
      "Scan ulang seluruh halaman transkrip nilai asli secara berwarna, pastikan stempel serta tanda tangan pimpinan kampus terbaca jelas.",
    toolHref: "/alat-berkas",
    toolLabel: "Cek Ukuran & Kualitas Berkas",
  },
  {
    id: "batas-usia",
    number: "04",
    category: "Syarat Usia BKN",
    title: "Usia Memenuhi Batas Minimal 18 & Maksimal Instansi",
    question:
      "Apakah usiamu pada saat melamar di portal SSCASN masuk rentang resmi formasi (umumnya 18-35 tahun, atau batas khusus seperti 28/30/40 tahun untuk jabatan tertentu)?",
    severity: "CRITICAL",
    weight: 10,
    safeLabel: "Masuk rentang usia formasi",
    unsureLabel: "Hampir menyentuh batas usia",
    riskLabel: "Melewati / kurang dari batas",
    riskReason:
      "Batas usia dihitung otomatis dari tanggal lahir di KTP/KK saat pelamar mendaftar. Beberapa instansi seperti Kemenkumham/Kejaksaan menetapkan batas usia lebih ketat untuk formasi SLTA.",
    fixAction:
      "Verifikasi kolom usia minimal dan maksimal langsung pada detail formasi tujuan sebelum mengunci pendaftaran.",
    toolHref: "/formasi",
    toolLabel: "Cek Batas Usia di Formasi",
  },
  {
    id: "meterai-ttd",
    number: "05",
    category: "Meterai Rp10.000 & TTD",
    title: "Posisi e-Meterai / Meterai Tempel & Tanda Tangan Benar",
    question:
      "Apakah surat lamaran dan pernyataan sudah memakai meterai Rp10.000 (1 meterai per dokumen, bukan daur ulang), tidak menimpa QR code jika e-Meterai, dan ditandatangani tinta hitam?",
    severity: "CRITICAL",
    weight: 13,
    safeLabel: "Posisi & tanda tangan benar",
    unsureLabel: "Belum cek jarak QR / TTD",
    riskLabel: "Menimpa QR / 1 meterai dipakai 2x",
    riskReason:
      "Tanda tangan menimpa QR code e-Meterai, memakai nomor seri meterai yang sama pada 2 surat, atau kompres ulang PDF pasca-pembubuhan e-Meterai merusak sertifikat digital dan memicu TMS.",
    fixAction:
      "Simulasikan posisi kotak e-Meterai vs meterai tempel dan cek apakah file PDF masih membawa sertifikat digital utuh sebelum unggah.",
    toolHref: "/alat-berkas?tab=emeterai",
    toolLabel: "Simulasi Posisi e-Meterai",
  },
  {
    id: "format-surat",
    number: "06",
    category: "Surat Lamaran & Pernyataan",
    title: "Redaksi Surat Sesuai Format Terbaru Instansi 2026",
    question:
      "Apakah tujuan surat (Yth. Menteri/Kepala), tanggal surat, jumlah poin pernyataan (5 poin BKN atau 7-9 poin khusus instansi), serta unit penempatan sudah sama persis dengan lampiran instansi?",
    severity: "HIGH",
    weight: 10,
    safeLabel: "Format & redaksi persis 2026",
    unsureLabel: "Pakai template tahun 2024",
    riskLabel: "Salah tujuan / beda jumlah poin",
    riskReason:
      "Instansi seperti BPK RI, Kejaksaan, Kemendikdasmen, dan Kemenkeu memiliki redaksi serta jumlah poin pernyataan khusus yang berbeda dari template umum 5 poin.",
    fixAction:
      "Susun ulang surat lamaran dan pernyataan 2026 sesuai format resmi instansi tujuan tanpa mengubah substansi poin wajib.",
    toolHref: "/generator-surat",
    toolLabel: "Buka Generator Surat Resmi",
  },
  {
    id: "format-pdf",
    number: "07",
    category: "Teknis File Unggahan",
    title: "File PDF Tidak Terkunci Password, Tidak Korup & Sesuai Batas KB",
    question:
      "Apakah semua file PDF sudah dibuka ulang di perangkat lain untuk memastikan tidak terenkripsi password, orientasi tegak lurus (tidak miring/terbalik), dan ukuran di bawah batas SSCASN?",
    severity: "HIGH",
    weight: 8,
    safeLabel: "Semua PDF terbuka normal",
    unsureLabel: "Belum cek ulang isi file",
    riskLabel: "Ada file buram / salah unggah kolom",
    riskReason:
      "File PDF yang tidak bisa dibuka verifikator, salah tertukar kolom unggahan (KTP masuk kolom ijazah), atau buram akibat kompresi ekstrem langsung dinyatakan TMS.",
    fixAction:
      "Gunakan tombol 'Lihat' di portal SSCASN pada setiap kolom unggahan dan periksa kompresi tanpa merusak keterbacaan teks.",
    toolHref: "/alat-berkas",
    toolLabel: "Buka Alat Berkas SSCASN",
  },
  {
    id: "foto-ktp",
    number: "08",
    category: "KTP, Swafoto & Pasfoto",
    title: "KTP Asli Jelas & Pasfoto Memenuhi Ketentuan Latar",
    question:
      "Apakah scan KTP asli terlihat jelas tanpa pantulan flash, wajah swafoto jelas tanpa masker/kacamata gelap, serta pasfoto memakai pakaian formal dan latar sesuai syarat instansi (jika diminta)?",
    severity: "MEDIUM",
    weight: 6,
    safeLabel: "KTP, swafoto & pasfoto aman",
    unsureLabel: "Belum cek syarat warna latar",
    riskLabel: "Foto buram / bukan pakaian formal",
    riskReason:
      "Meski penyederhanaan 2026 melonggarkan pasfoto nasional, beberapa instansi tetap mensyaratkan latar merah/biru dan kemeja putih formal. Scan KTP buram juga membuat NIK sulit diverifikasi.",
    fixAction:
      "Ganti latar pasfoto dan sesuaikan ukuran di bawah 200 KB secara lokal di browser bila instansimu mensyaratkan pasfoto.",
    toolHref: "/alat-berkas",
    toolLabel: "Atur Latar & Kompres Pasfoto",
  },
  {
    id: "dokumen-khusus",
    number: "09",
    category: "Syarat Khusus Instansi",
    title: "Dokumen Tambahan Wajib Sudah Terlampir (TOEFL, STR, Afirmasi)",
    question:
      "Jika formasimu mensyaratkan TOEFL/IELTS masih berlaku, STR aktif, surat sehat/bebas narkoba, atau surat keterangan Disabilitas/Cum Laude/Papua, apakah seluruhnya sudah lengkap dan masih aktif?",
    severity: "HIGH",
    weight: 8,
    safeLabel: "Lengkap / tidak disyaratkan",
    unsureLabel: "Belum baca pengumuman lengkap",
    riskLabel: "Ada sertifikat kedaluwarsa / kurang",
    riskReason:
      "Sertifikat TOEFL prediction yang ditolak instansi, STR kedaluwarsa, atau surat dokter tidak berasal dari RS Pemerintah/Puskesmas adalah jebakan TMS tersembunyi.",
    fixAction:
      "Baca ulang pengumuman PDF resmi instansi dari halaman awal hingga lampiran dan centang tiap syarat khusus di Checklist.",
    toolHref: "/checklist",
    toolLabel: "Cek Syarat Khusus di Checklist",
  },
  {
    id: "resume-skb",
    number: "10",
    category: "Strategi Akhir & SKB",
    title: "Sudah Cek Skema SKB Instansi & Periksa Halaman Resume SSCASN",
    question:
      "Apakah kamu sudah memeriksa apakah instansi tujuan memakai SKB Full CAT atau SKB Tambahan (wawancara/kesamaptaan/menggugurkan) serta mengecek seluruh kotak centang di halaman Resume SSCASN?",
    severity: "MEDIUM",
    weight: 6,
    safeLabel: "Sudah paham SKB & cek Resume",
    unsureLabel: "Belum cek skema SKB instansi",
    riskLabel: "Belum periksa halaman Resume",
    riskReason:
      "Sekali tombol 'Akhiri Proses Pendaftaran' diklik, data dan pilihan instansi tidak dapat diubah lagi. Banyak pelamar baru sadar formasinya memiliki tes fisik/wawancara menggugurkan setelah submit.",
    fixAction:
      "Cek label SKB (Full CAT vs Tambahan Menggugurkan) dan rasio persaingan instansimu sebelum mengunci final di SSCASN.",
    toolHref: "/formasi",
    toolLabel: "Cek Skema SKB & Rasio Pelamar",
  },
];

export interface TmsAuditEvaluation {
  score: number;
  maxScore: number;
  answeredCount: number;
  totalCount: number;
  safeCount: number;
  unsureCount: number;
  riskCount: number;
  criticalRisks: TmsAuditCheck[];
  redFlags: TmsAuditCheck[];
  warnings: TmsAuditCheck[];
  status: "SIAP_SUBMIT" | "PERLU_CEK_ULANG" | "RISIKO_TINGGI_TMS";
  headline: string;
  summary: string;
}

export function evaluateTmsAudit(
  answers: Record<string, TmsAnswerState>
): TmsAuditEvaluation {
  const maxScore = TMS_AUDIT_CHECKS.reduce((sum, item) => sum + item.weight, 0);
  let earned = 0;
  let answeredCount = 0;
  let safeCount = 0;
  let unsureCount = 0;
  let riskCount = 0;
  const criticalRisks: TmsAuditCheck[] = [];
  const redFlags: TmsAuditCheck[] = [];
  const warnings: TmsAuditCheck[] = [];

  for (const check of TMS_AUDIT_CHECKS) {
    const ans = answers[check.id];
    if (!ans) continue;
    answeredCount += 1;
    if (ans === "SAFE") {
      earned += check.weight;
      safeCount += 1;
    } else if (ans === "UNSURE") {
      earned += Math.round(check.weight * 0.4);
      unsureCount += 1;
      warnings.push(check);
    } else {
      riskCount += 1;
      redFlags.push(check);
      if (check.severity === "CRITICAL") {
        criticalRisks.push(check);
      }
    }
  }

  const score = maxScore > 0 ? Math.round((earned / maxScore) * 100) : 0;

  let status: TmsAuditEvaluation["status"] = "SIAP_SUBMIT";
  let headline = "Siap Submit di Portal SSCASN";
  let summary =
    "Seluruh pos pengecekan utama sudah aman. Lakukan pemeriksaan terakhir pada tombol Lihat Dokumen di halaman Resume SSCASN sebelum klik Akhiri Pendaftaran.";

  if (criticalRisks.length > 0 || score < 65) {
    status = "RISIKO_TINGGI_TMS";
    headline = "Jangan Klik Akhiri Pendaftaran Dulu (Risiko Tinggi TMS)";
    summary = `Terdeteksi ${redFlags.length} poin berisiko tinggi${
      criticalRisks.length > 0 ? ` (${criticalRisks.length} di antaranya poin fatal)` : ""
    }. Benahi seluruh daftar merah di bawah ini sebelum mengunci resume agar tidak gugur administrasi.`;
  } else if (redFlags.length > 0 || warnings.length > 0 || score < 90) {
    status = "PERLU_CEK_ULANG";
    headline = "Hampir Siap, Verifikasi Ulang Poin Kuning/Merah";
    summary = `Masih ada ${redFlags.length + warnings.length} poin yang perlu dipastikan ulang sebelum submit final. Gunakan alat bantu cepat di bawah agar peluang MS (Memenuhi Syarat) maksimal.`;
  }

  return {
    score,
    maxScore,
    answeredCount,
    totalCount: TMS_AUDIT_CHECKS.length,
    safeCount,
    unsureCount,
    riskCount,
    criticalRisks,
    redFlags,
    warnings,
    status,
    headline,
    summary,
  };
}
