"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type EligibilityLevel = "eligible" | "conditional" | "ineligible";
type ToneMode = "ringkas" | "rinci" | "persuasif";

interface TmsCaseSpec {
  id: string;
  label: string;
  shortTag: string;
  eligibility: EligibilityLevel;
  badgeText: string;
  verdictTitle: string;
  verdictDetail: string;
  evidencePlaceholder: string;
  defaultEvidence: string;
  regulationRef: string;
}

const TMS_CASES: readonly TmsCaseSpec[] = [
  {
    id: "akreditasi",
    label: "Akreditasi Kampus / Prodi dianggap tidak sesuai atau kedaluwarsa",
    shortTag: "Akreditasi BAN-PT / LAM",
    eligibility: "eligible",
    badgeText: "LAYAK DISANGGAH",
    verdictTitle: "Potensi kuat kelalaian pembacaan tanggal kelulusan oleh verifikator",
    verdictDetail:
      "Sesuai ketentuan pengadaan CPNS, akreditasi yang dinilai adalah akreditasi perguruan tinggi dan/atau program studi yang berlaku pada tanggal kelulusan (tertera di ijazah), bukan tanggal saat pendaftaran. Jika bukti SK/tangkapan layar BAN-PT/LAM yang sudah diunggah memang sesuai tahun lulus, sanggahan berpeluang tinggi diterima.",
    evidencePlaceholder: "Contoh: SK BAN-PT No. 1234/SK/BAN-PT/Ak/2023 (Unggul), berlaku saat tanggal lulus 15 Agustus 2024",
    defaultEvidence: "sertifikat akreditasi BAN-PT/LAM yang sah pada tanggal kelulusan sesuai ijazah",
    regulationRef: "ketentuan akreditasi pada tanggal kelulusan sesuai ijazah dalam pengumuman pengadaan CPNS 2026",
  },
  {
    id: "jurusan",
    label: "Kualifikasi pendidikan / nomenklatur prodi dinilai tidak linear",
    shortTag: "Kualifikasi Pendidikan",
    eligibility: "eligible",
    badgeText: "LAYAK DISANGGAH",
    verdictTitle: "Layak disanggah jika prodi tercantum di pengumuman atau ijazah sudah sesuai",
    verdictDetail:
      "Sering terjadi verifikator tidak melihat kecocokan nama program studi pada daftar kualifikasi formasi di SSCASN atau tidak membaca keterangan fakultas/konsentrasi pada ijazah dan transkrip. Sebutkan nama prodi persis seperti di ijazah dan cocokkan dengan daftar kualifikasi formasi pada pengumuman resmi instansi.",
    evidencePlaceholder: "Contoh: Ijazah S-1 Administrasi Publik tercantum pada kualifikasi formasi di lampiran pengumuman halaman 14",
    defaultEvidence: "ijazah dan transkrip asli dengan nama program studi yang tercantum pada daftar kualifikasi formasi",
    regulationRef: "daftar kualifikasi pendidikan jabatan pada lampiran pengumuman seleksi CPNS 2026 instansi tujuan",
  },
  {
    id: "ipk",
    label: "IPK atau halaman Transkrip Nilai salah terbaca oleh verifikator",
    shortTag: "IPK / Transkrip Nilai",
    eligibility: "eligible",
    badgeText: "LAYAK DISANGGAH",
    verdictTitle: "Layak disanggah apabila IPK pada transkrip sudah memenuhi syarat minimal",
    verdictDetail:
      "Pada transkrip multi-halaman, angka IPK akhir sering berada di halaman terakhir sehingga terlewat saat verifikasi cepat. Sebutkan secara tegas angka IPK akhir dan nomor halaman tempat IPK tercantum pada file transkrip yang sudah diunggah.",
    evidencePlaceholder: "Contoh: IPK 3,48 (skala 4,00) tercantum jelas pada halaman 3 file Transkrip Nilai asli yang telah diunggah",
    defaultEvidence: "nilai IPK akhir pada halaman terakhir file Transkrip Nilai asli yang sudah diunggah dan memenuhi batas minimal",
    regulationRef: "persyaratan batas minimal IPK dalam pengumuman pengadaan CPNS 2026",
  },
  {
    id: "meterai",
    label: "e-Meterai / Meterai Tempel dianggap tidak terbaca padahal sudah sah",
    shortTag: "e-Meterai / Meterai Rp10.000",
    eligibility: "eligible",
    badgeText: "LAYAK DISANGGAH",
    verdictTitle: "Layak disanggah jika meterai resmi Rp10.000 sudah terpasang utuh di file unggahan",
    verdictDetail:
      "Pada CPNS 2026, BKN memperbolehkan penggunaan e-Meterai maupun Meterai Tempel Rp10.000. Jika meterai sudah resmi dibubuhkan, tidak menimpa QR (untuk e-Meterai) atau mengenai tanda tangan (untuk meterai tempel), sebutkan jenis meterai dan kode seri (SN) bila memakai e-Meterai.",
    evidencePlaceholder: "Contoh: e-Meterai Rp10.000 resmi Peruri (SN: 1234567890) terpasang utuh di sisi kiri TTD pada Surat Lamaran",
    defaultEvidence: "meterai resmi Rp10.000 yang telah terpasang utuh dan sesuai ketentuan BKN pada berkas yang diunggah",
    regulationRef: "ketentuan penggunaan e-Meterai maupun Meterai Tempel Rp10.000 pada seleksi CPNS 2026",
  },
  {
    id: "surat",
    label: "Surat Lamaran / Pernyataan dinilai tidak sesuai format padahal memakai format instansi",
    shortTag: "Surat Lamaran / Pernyataan",
    eligibility: "eligible",
    badgeText: "LAYAK DISANGGAH",
    verdictTitle: "Layak disanggah jika redaksi & penggabungan surat sesuai pengumuman 2026",
    verdictDetail:
      "Pada penyederhanaan berkas CPNS 2026, sejumlah instansi menggabungkan surat lamaran dan pernyataan menjadi satu dokumen. Jelaskan secara sopan bahwa berkas telah mengikuti format resmi lampiran pengumuman instansi lengkap dengan tanda tangan dan meterai.",
    evidencePlaceholder: "Contoh: Format Surat Lamaran & Pernyataan sesuai Lampiran II Pengumuman CPNS 2026 instansi, bertanda tangan dan bermeterai",
    defaultEvidence: "dokumen Surat Lamaran/Pernyataan yang disusun sesuai format lampiran resmi pengumuman instansi",
    regulationRef: "lampiran format surat resmi pada pengumuman seleksi CPNS 2026 instansi terkait",
  },
  {
    id: "dokumen_khusus",
    label: "Dokumen khusus (STR / Serdik / TOEFL / Surat Disabilitas) dianggap tidak memenuhi",
    shortTag: "Syarat Khusus Jabatan",
    eligibility: "conditional",
    badgeText: "PERLU CEK BUKTI",
    verdictTitle: "Layak disanggah hanya jika dokumen yang sudah diunggah aktif & sesuai skor",
    verdictDetail:
      "Pastikan dokumen yang sudah terunggah pada saat submit benar-benar masih berlaku (misalnya STR seumur hidup/aktif atau sertifikat bahasa belum melewati masa 2 tahun pada tanggal pendaftaran). Jika valid namun salah diverifikasi, cantumkan nomor registrasi dan masa berlakunya.",
    evidencePlaceholder: "Contoh: STR Seumur Hidup No. 1234567890 terbitan KKI/KTKI terlampir utuh dan aktif saat pendaftaran",
    defaultEvidence: "dokumen syarat khusus (STR/Serdik/Sertifikat Bahasa) yang masih berlaku aktif pada saat pendaftaran",
    regulationRef: "persyaratan khusus jabatan pada pengumuman seleksi CPNS 2026 instansi tujuan",
  },
  {
    id: "salah_unggah",
    label: "Salah unggah file, scan terpotong, lupa tanda tangan, atau lupa meterai",
    shortTag: "Kesalahan Pelamar",
    eligibility: "ineligible",
    badgeText: "TIDAK LAYAK SANGGAH",
    verdictTitle: "Sesuai aturan BKN, kesalahan pelamar tidak dapat diperbaiki di Masa Sanggah",
    verdictDetail:
      "Masa Sanggah SSCASN hanya disediakan untuk memverifikasi ulang kekeliruan dari panitia/verifikator instansi, bukan kesempatan mengganti atau mengunggah ulang file yang terlewat, buram, terpotong, lupa tanda tangan, atau salah kamar unggah. Hindari mengirim sanggahan yang tidak didukung bukti pada file yang sudah terunggah.",
    evidencePlaceholder: "Catatan: tidak ada dokumen baru yang dapat diunggah saat masa sanggah SSCASN",
    defaultEvidence: "",
    regulationRef: "ketentuan resmi BKN tentang batas ruang lingkup Masa Sanggah Seleksi Administrasi",
  },
];

const POPULAR_INSTANSI_SUGGESTIONS = [
  "Kementerian Keuangan",
  "Kementerian Hukum",
  "Kementerian Imigrasi dan Pemasyarakatan",
  "Kementerian Kehutanan",
  "Kementerian Kesehatan",
  "Badan Pusat Statistik",
  "Badan Pemeriksa Keuangan",
  "Kejaksaan Republik Indonesia",
  "Mahkamah Agung RI",
  "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
];

function buildSanggahText(params: {
  selected: TmsCaseSpec;
  instansi: string;
  jabatan: string;
  evidence: string;
  tone: ToneMode;
}): string {
  const { selected, tone } = params;
  if (selected.eligibility === "ineligible") {
    return "";
  }
  const instansiLabel = params.instansi.trim() || "[Nama Instansi Tujuan]";
  const jabatanLabel = params.jabatan.trim() || "[Nama Jabatan yang Dilamar]";
  const buktiLabel = params.evidence.trim() || selected.defaultEvidence;

  if (tone === "ringkas") {
    return `Yth. Tim Verifikator Seleksi CPNS 2026 ${instansiLabel}. Mohon perkenan verifikasi ulang berkas lamaran saya pada jabatan ${jabatanLabel}. Dokumen yang telah saya unggah sudah memenuhi syarat, yakni ${buktiLabel}. Terima kasih atas waktu dan pertimbangan Bapak/Ibu.`;
  }

  if (tone === "rinci") {
    return `Yth. Panitia Seleksi Pengadaan CPNS Tahun Anggaran 2026 ${instansiLabel}. Dengan hormat, saya mengajukan sanggahan atas hasil seleksi administrasi untuk formasi jabatan ${jabatanLabel}. Berdasarkan ${selected.regulationRef}, dokumen yang telah saya unggah pada portal SSCASN telah memenuhi persyaratan, yaitu ${buktiLabel}. Mohon kesediaan Bapak/Ibu Tim Verifikator untuk memeriksa kembali berkas unggahan saya tersebut. Atas perhatian dan kebijaksanaannya, saya ucapkan terima kasih.`;
  }

  return `Selamat pagi/siang Bapak/Ibu Tim Verifikator CPNS 2026 ${instansiLabel}. Dengan segala hormat, izin menyampaikan sanggahan terkait status TMS pada lamaran saya di jabatan ${jabatanLabel}. Sebelumnya saya telah memastikan kelengkapan berkas yang diunggah di SSCASN, termasuk ${buktiLabel}. Besar harapan saya agar berkas yang sudah terunggah tersebut dapat ditinjau kembali. Terima kasih banyak atas kerja keras dan pertimbangan Bapak/Ibu.`;
}

export function SanggahClient() {
  const [selectedId, setSelectedId] = useState<string>(TMS_CASES[0].id);
  const [instansi, setInstansi] = useState("");
  const [jabatan, setJabatan] = useState("");
  const [evidence, setEvidence] = useState("");
  const [tone, setTone] = useState<ToneMode>("ringkas");
  const [copied, setCopied] = useState(false);

  const selected = useMemo(
    () => TMS_CASES.find((c) => c.id === selectedId) ?? TMS_CASES[0],
    [selectedId]
  );

  const generatedText = useMemo(
    () => buildSanggahText({ selected, instansi, jabatan, evidence, tone }),
    [selected, instansi, jabatan, evidence, tone]
  );

  const charCount = generatedText.length;

  async function handleCopy() {
    if (!generatedText) return;
    try {
      await navigator.clipboard.writeText(generatedText);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = generatedText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  function handleReset() {
    setInstansi("");
    setJabatan("");
    setEvidence("");
    setTone("ringkas");
    setCopied(false);
  }

  return (
    <div className="space-y-6">
      {/* Schedule reminder strip */}
      <section className="rounded-2xl bg-[#EBF3EF]/85 dark:bg-[#15221E] border border-[#C6DED4] dark:border-[#28443C] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
            Jadwal Resmi BKN • Pengumuman Administrasi 5-8 Jan 2027 • Masa Sanggah 9-11 Jan 2027
          </p>
          <p className="text-xs sm:text-sm text-[#24322D] dark:text-[#C5D3CD] leading-relaxed">
            Seluruh isian diproses 100% di browser kamu tanpa dikirim ke server. Masih belum submit
            pendaftaran? Pastikan berkas lolos dulu sebelum batas akhir <strong>21 Desember 2026</strong>.
          </p>
        </div>
        <Link
          href="/checklist"
          className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] shrink-0 transition-colors"
        >
          Cek Checklist Berkas 2026
        </Link>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Case selector & Verdict */}
        <section className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                Langkah 1 • Cek Kelayakan Sanggah
              </p>
              <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                Pilih Alasan TMS dari Verifikator
              </h2>
            </div>

            <div className="space-y-2" role="radiogroup" aria-label="Pilih alasan TMS">
              {TMS_CASES.map((item) => {
                const active = item.id === selected.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setSelectedId(item.id);
                      setCopied(false);
                    }}
                    className={`w-full min-h-[48px] text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                      active
                        ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                    }`}
                  >
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                        {item.shortTag}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                        item.eligibility === "eligible"
                          ? "bg-[#DCFCE7] dark:bg-emerald-950/70 text-[#15803D] dark:text-[#4ADE80]"
                          : item.eligibility === "conditional"
                            ? "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300"
                            : "bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300"
                      }`}
                    >
                      {item.badgeText}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Verdict Card */}
          <div
            className={`rounded-2xl border p-5 space-y-2 ${
              selected.eligibility === "eligible"
                ? "bg-[#DCFCE7]/65 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800"
                : selected.eligibility === "conditional"
                  ? "bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800"
                  : "bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800"
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-extrabold ${
                  selected.eligibility === "eligible"
                    ? "bg-[#15803D] text-white"
                    : selected.eligibility === "conditional"
                      ? "bg-amber-600 text-white"
                      : "bg-rose-600 text-white"
                }`}
              >
                {selected.badgeText}
              </span>
              <span className="text-xs font-bold text-[#3B4A45] dark:text-[#D8E2DD]">
                Analisis Aturan BKN
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              {selected.verdictTitle}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#24322D] dark:text-[#C5D3CD] leading-relaxed">
              {selected.verdictDetail}
            </p>
          </div>
        </section>

        {/* Right: Draft Builder & 4 Golden Rules */}
        <section className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                  Langkah 2 • Susun Kalimat Sanggah
                </p>
                <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  Draf Sanggah Baku Siap Copy ke SSCASN
                </h2>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-3 rounded-xl text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] transition-colors"
              >
                Reset
              </button>
            </div>

            {selected.eligibility === "ineligible" ? (
              <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-3">
                <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  Generator kalimat sanggah dinonaktifkan untuk kategori kesalahan pelamar
                </p>
                <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Daripada berharap pada sanggahan yang tidak dapat mengubah dokumen unggahan,
                  jika pendaftaran belum ditutup (sebelum <strong>21 Desember 2026</strong>) pastikan
                  kamu memeriksa ulang seluruh PDF dan posisi e-Meterai sebelum menekan tombol
                  akhiri pendaftaran.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href="/alat-berkas?tab=emeterai"
                    className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors"
                  >
                    Cek e-Meterai &amp; PDF Sekarang
                  </Link>
                  <Link
                    href="/generator-surat"
                    className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#DDDAD0] dark:border-[#2C3A34] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
                  >
                    Buat Ulang Surat Resmi
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="sg-instansi" className="block text-xs font-bold mb-1">
                      Instansi Tujuan
                    </label>
                    <input
                      id="sg-instansi"
                      list="sg-instansi-list"
                      type="text"
                      value={instansi}
                      onChange={(e) => setInstansi(e.target.value)}
                      placeholder="Contoh: Kementerian Hukum"
                      className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
                    />
                    <datalist id="sg-instansi-list">
                      {POPULAR_INSTANSI_SUGGESTIONS.map((name) => (
                        <option key={name} value={name} />
                      ))}
                    </datalist>
                  </div>

                  <div>
                    <label htmlFor="sg-jabatan" className="block text-xs font-bold mb-1">
                      Jabatan yang Dilamar
                    </label>
                    <input
                      id="sg-jabatan"
                      type="text"
                      value={jabatan}
                      onChange={(e) => setJabatan(e.target.value)}
                      placeholder="Contoh: Penyuluh Hukum Ahli Pertama"
                      className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sg-evidence" className="block text-xs font-bold mb-1">
                    Bukti Faktual pada File yang Sudah Diunggah
                  </label>
                  <textarea
                    id="sg-evidence"
                    rows={2}
                    value={evidence}
                    onChange={(e) => setEvidence(e.target.value)}
                    placeholder={selected.evidencePlaceholder}
                    className="w-full p-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm leading-relaxed"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-bold">Gaya Kalimat Sanggah</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "ringkas" as const, label: "Ringkas Padat" },
                      { id: "rinci" as const, label: "Formal Rinci" },
                      { id: "persuasif" as const, label: "Sopan Hangat" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={tone === opt.id}
                        onClick={() => {
                          setTone(opt.id);
                          setCopied(false);
                        }}
                        className={`min-h-[44px] px-2.5 rounded-xl text-xs font-bold border transition-colors ${
                          tone === opt.id
                            ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-transparent"
                            : "bg-[#FAF9F5] dark:bg-[#192220] text-[#24322D] dark:text-[#D8E2DD] border-[#E5E3DB] dark:border-[#2C3A34] hover:border-[#117560]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Output Preview */}
                <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#D4DDD8] dark:border-[#2A3A34] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="text-[#0F6855] dark:text-[#6EE0CC]">
                      Hasil Kalimat Sanggah (Siap Tempel di SSCASN)
                    </span>
                    <span
                      className={`tabular-nums ${
                        charCount > 750
                          ? "text-amber-700 dark:text-amber-300"
                          : "text-[#525E59] dark:text-[#9FB2AA]"
                      }`}
                    >
                      {charCount} karakter
                    </span>
                  </div>
                  <p className="text-sm text-[#101A17] dark:text-[#F2F7F4] leading-relaxed whitespace-pre-wrap">
                    {generatedText}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-bold transition-colors"
                  >
                    {copied ? "✓ Kalimat Sanggah Tersalin" : "Salin Kalimat Sanggah"}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* 4 Golden Rules of Masa Sanggah */}
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-3">
            <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              4 Aturan Penting Masa Sanggah SSCASN (9-11 Januari 2027)
            </h3>
            <ol className="space-y-2 text-xs text-[#3B4A45] dark:text-[#B3C3BC] list-decimal pl-4 leading-relaxed">
              <li>
                Kesempatan sanggah hanya diberikan <strong>1 kali</strong> dalam rentang 3 hari
                kalender setelah pengumuman seleksi administrasi.
              </li>
              <li>
                Pelamar <strong>tidak dapat mengganti atau mengunggah dokumen baru</strong>; sanggah
                hanya meminta verifikator memeriksa kembali berkas yang sudah diunggah.
              </li>
              <li>
                Sampaikan alasan secara ringkas, sopan, objektif, dan langsung menyebut nomor SK,
                angka IPK, atau halaman dokumen yang sudah terunggah.
              </li>
              <li>
                Hasil verifikasi ulang akan diumumkan pada <strong>Pengumuman Pasca Sanggah (14-16 Januari 2027)</strong>.
              </li>
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
}
