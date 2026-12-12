"use client";

import React, { useState } from "react";
import { KEBUTUHAN_SPECS, KEPMEN_674_PDF_URL } from "@/lib/kepmen-674-2026";

interface DiffRow {
  id: string;
  subtest: "TWK" | "TKP" | "TIU";
  group: string;
  old2024: string;
  removed2024?: string;
  new2026: string;
  added2026?: string;
  note?: string;
  status: "baru" | "diperbarui" | "tetap";
}

const KISI_DIFF_ROWS: DiffRow[] = [
  {
    id: "twk-tetap",
    subtest: "TWK",
    group: "Inti Kebangsaan",
    old2024: "Nasionalisme, Integritas, Bela Negara",
    new2026:
      "Nasionalisme (mempertahankan identitas nasional), Integritas (keselarasan pikiran, perkataan, sikap, dan tindakan), Bela Negara (5 nilai dasar & kemampuan awal bela negara)",
    status: "tetap",
  },
  {
    id: "twk-konsensus",
    subtest: "TWK",
    group: "Pilar -> Empat Konsensus",
    old2024: "",
    removed2024: "Pilar Negara",
    new2026: "",
    added2026:
      "Empat Konsensus Kebangsaan (Pancasila sebagai dasar & ideologi negara, UUD NRI 1945 sebagai hukum dasar tertulis, NKRI sebagai bentuk negara, Bhinneka Tunggal Ika sebagai semboyan negara)",
    status: "diperbarui",
  },
  {
    id: "twk-bahasa",
    subtest: "TWK",
    group: "Kebahasaan",
    old2024: "",
    removed2024: "Bahasa Negara",
    new2026: "",
    added2026:
      "Bahasa Indonesia (pengetahuan kebahasaan & kemampuan berbahasa untuk memahami, menggunakan, mengevaluasi, dan merefleksi informasi)",
    status: "diperbarui",
  },
  {
    id: "tiu-silogisme",
    subtest: "TIU",
    group: "Verbal - Silogisme",
    old2024: "Silogisme (menarik simpulan dari dua pernyataan yang diberikan)",
    new2026: "Silogisme deduktif: ",
    added2026:
      "menghubungkan premis-premis yang diberikan untuk menarik satu kesimpulan logis yang pasti benar tanpa menambahkan asumsi di luar batas informasi",
    status: "diperbarui",
  },
  {
    id: "tiu-induktif",
    subtest: "TIU",
    group: "Verbal - Penalaran Induktif",
    old2024: "",
    removed2024: "Analogi (perbandingan 2 kata / kalimat)",
    new2026: "",
    added2026:
      "Penalaran Induktif (mengidentifikasi pola hubungan, tren, atau prinsip umum dari serangkaian informasi terpisah untuk merumuskan generalisasi, penjelasan, atau perkiraan paling berpeluang benar)",
    status: "baru",
  },
  {
    id: "tiu-analitis",
    subtest: "TIU",
    group: "Verbal - Analitis",
    old2024: "Analitis (menganalisis informasi & menarik simpulan)",
    new2026: "Analitis: ",
    added2026:
      "mengurai informasi kompleks, memetakan struktur hubungan antar variabel, serta menyusun atau mengevaluasi kombinasi keputusan valid berdasarkan syarat dan batasan",
    status: "diperbarui",
  },
  {
    id: "tiu-berhitung",
    subtest: "TIU",
    group: "Numerik - Berhitung",
    old2024: "Berhitung (kemampuan hitung sederhana)",
    new2026: "Berhitung (mengukur kemampuan hitung sederhana)",
    status: "tetap",
  },
  {
    id: "tiu-deret",
    subtest: "TIU",
    group: "Numerik - Deret Angka",
    old2024: "Deret Angka (melihat pola hubungan angka)",
    new2026: "Deret Angka (melihat pola hubungan angka, termasuk pola larik ganda, bertingkat, & matriks pola)",
    status: "tetap",
  },
  {
    id: "tiu-perbandingan",
    subtest: "TIU",
    group: "Numerik - Perbandingan Kuantitatif",
    old2024: "Menarik kesimpulan berdasarkan dua data kuantitatif",
    new2026: "Menarik kesimpulan berdasarkan ",
    added2026: "dua atau tiga data kuantitatif",
    note: "Diperluas dari 2 data (2024) menjadi 2 atau 3 data kuantitatif (2026). Latihan HOTS mencakup relasi X/Y/Z hingga Kecukupan Data.",
    status: "diperbarui",
  },
  {
    id: "tiu-soal-cerita",
    subtest: "TIU",
    group: "Numerik - Soal Cerita",
    old2024: "Soal Cerita (analisis kuantitatif dari informasi yang diberikan)",
    new2026: "Soal Cerita (analisis kuantitatif dari informasi yang diberikan)",
    note: "Tetap resmi diuji pada SKD 2026. Latihan HOTS mencakup JKW, perbandingan, aritmetika sosial, statistika, hingga Tabel Pernyataan & optimasi kendala.",
    status: "tetap",
  },
  {
    id: "tiu-figural-tetap",
    subtest: "TIU",
    group: "Figural - Serial & Analogi",
    old2024: "Serial (pola hubungan gambar) & Analogi (perbandingan 2 gambar)",
    new2026: "Serial (pola hubungan gambar) & Analogi (perbandingan 2 gambar)",
    status: "tetap",
  },
  {
    id: "tiu-figural-matriks",
    subtest: "TIU",
    group: "Figural - Penalaran Matriks",
    old2024: "",
    removed2024: "Ketidaksamaan (melihat perbedaan beberapa gambar)",
    new2026: "",
    added2026:
      "Penalaran Matriks (memahami pola melalui berbagai macam perspektif dan menentukan perspektif yang dapat menyelesaikan permasalahan)",
    status: "baru",
  },
  {
    id: "tkp-tetap",
    subtest: "TKP",
    group: "5 Aspek Inti TKP",
    old2024: "Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Profesionalisme, Anti Radikalisme",
    new2026:
      "Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Profesionalisme, dan Anti Radikalisme (menolak kekerasan/pemaksaan kehendak atas keyakinan pribadi agama/politik/aliran serta menerima perbedaan ideologi yang tidak bertentangan dengan ideologi bangsa)",
    status: "tetap",
  },
  {
    id: "tkp-tik",
    subtest: "TKP",
    group: "Transformasi Digital",
    old2024: "",
    removed2024: "Teknologi Informasi dan Komunikasi",
    new2026: "",
    added2026:
      "Adaptasi terhadap Perkembangan Teknologi Informasi dan Komunikasi (penerimaan serta pemanfaatan TIK secara bijak dengan tetap mematuhi prinsip-prinsip etis yang relevan)",
    status: "diperbarui",
  },
];

const FILTERS = ["ALL", "TIU", "TWK", "TKP"] as const;

export function KisiKisiDiffTable2026() {
  const [subFilter, setSubFilter] = useState<(typeof FILTERS)[number]>("ALL");
  const [onlyChanged, setOnlyChanged] = useState(false);

  const visibleRows = KISI_DIFF_ROWS.filter((row) => {
    if (subFilter !== "ALL" && row.subtest !== subFilter) return false;
    if (onlyChanged && row.status === "tetap") return false;
    return true;
  });

  const badgeFor = (status: DiffRow["status"]) => {
    if (status === "baru") {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">
          Materi Baru 2026
        </span>
      );
    }
    if (status === "diperbarui") {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EDF4F0] dark:bg-[#17211E] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-bold">
          Diperbarui
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA] text-[11px] font-semibold">
        Tetap Resmi
      </span>
    );
  };

  return (
    <section
      aria-labelledby="diff-2026-heading"
      className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0 max-w-3xl">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
            Salinan Resmi KepmenPANRB Nomor 674 Tahun 2026 (jdih.menpan.go.id)
          </p>
          <h2
            id="diff-2026-heading"
            className="font-editorial text-xl sm:text-2xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]"
          >
            Ketentuan Resmi &amp; Peta Perubahan SKD CPNS 2024 vs 2026
          </h2>
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
            Mengacu langsung pada Bagian F dan Lampiran II KepmenPANRB No. 674 Tahun 2026. Teks{" "}
            <span className="font-bold text-emerald-800 dark:text-emerald-300">hijau</span> menandai materi baru atau perluasan cakupan 2026, sedangkan teks{" "}
            <span className="line-through text-rose-700 dark:text-rose-300 font-semibold">merah dicoret</span> menandai materi/nomenklatur 2024 yang resmi diganti.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((f) => {
              const active = subFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSubFilter(f)}
                  aria-pressed={active}
                  className={`shrink-0 min-h-[44px] px-3.5 rounded-xl text-xs font-bold transition-colors ${
                    active
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                      : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] border border-transparent hover:border-[#117560]/40"
                  }`}
                >
                  {f === "ALL" ? "Semua Subtes" : f}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setOnlyChanged((v) => !v)}
            aria-pressed={onlyChanged}
            className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold border transition-colors ${
              onlyChanged
                ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#6EE0CC]"
                : "bg-[#F3F2EC] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]/40 text-[#24322D] dark:text-[#D8E2DD]"
            }`}
          >
            {onlyChanged ? "Hanya yang Berubah" : "Tampilkan Semua"}
          </button>
        </div>
      </div>

      {/* Ringkasan Ketentuan Baku CAT BKN & Lampiran I-II (Hal. 18-24) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#0F6855] dark:text-[#6EE0CC]">
            SKD CAT BKN (110 Soal)
          </p>
          <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
            TWK 30 • TIU 35 • TKP 45
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
            Durasi 100 menit (130 menit khusus disabilitas sensorik netra). Skor maks 550 (TWK 150, TIU 175, TKP 225).
          </p>
        </div>

        <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#0F6855] dark:text-[#6EE0CC]">
            Pakai Nilai SKD 2024
          </p>
          <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Diperbolehkan (5 Syarat)
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
            NIK &amp; jenjang pendidikan sama, lulus administrasi 2026, memenuhi PG SKD 2026; boleh lintas jabatan/instansi; kuota SKB maks 3x formasi.
          </p>
        </div>

        <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#0F6855] dark:text-[#6EE0CC]">
            SKB CAT BKN 2026
          </p>
          <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
            90/120 Mnt • 80/100 Soal
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
            80 soal (dominan hitungan) atau 100 soal (non-hitungan), benar +5. Bonus +10% maks SKB bagi SDM KDKMP/KNMP dengan TPK &ge; 120.
          </p>
        </div>

        <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#0F6855] dark:text-[#6EE0CC]">
            Syarat &amp; Salinan Resmi
          </p>
          <p className="text-xs text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
            Usia 18-35 thn (s.d. 40 thn jabatan tertentu), JF Guru wajib Serdik linier (Kepdirjen GTK 59/2026).{" "}
            <a
              href={KEPMEN_674_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline underline-offset-2"
            >
              Unduh PDF JDIH PANRB
            </a>
          </p>
        </div>
      </div>

      {/* Tabel Nilai Ambang Batas Lengkap Lampiran II (Umum + 5 Kebutuhan Khusus) */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Nilai Ambang Batas SKD 2026 Lengkap (Lampiran II Hal. 23-24)
          </h3>
          <span className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
            Ditetapkan 20 November 2026
          </span>
        </div>

        <div className="md:hidden space-y-2">
          {KEBUTUHAN_SPECS.map((s) => (
            <div
              key={s.id}
              className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  {s.label}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#EDF4F0] dark:bg-[#17211E] text-[#0F6855] dark:text-[#6EE0CC] text-[11px] font-semibold">
                  {s.scope}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-bold tabular-nums">
                <span className="px-2 py-0.5 rounded bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C]">
                  Kumulatif: {s.minTotal !== null ? s.minTotal : "Menyesuaikan"}
                </span>
                <span className="px-2 py-0.5 rounded bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C]">
                  TIU: {s.minTiu !== null ? s.minTiu : "Menyesuaikan"}
                </span>
                {s.minTwk !== null && s.minTkp !== null && (
                  <span className="px-2 py-0.5 rounded bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C]">
                    TWK: {s.minTwk} • TKP: {s.minTkp}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                {s.note}
              </p>
            </div>
          ))}
        </div>

        <div className="hidden md:block overflow-hidden rounded-xl border border-[#E5E3DB] dark:border-[#25302C]">
          <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
            <thead>
              <tr className="bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4]">
                <th className="py-2.5 px-3.5 font-bold">Kategori Penetapan Kebutuhan</th>
                <th className="py-2.5 px-3.5 font-bold text-center whitespace-nowrap">Kumulatif SKD Min.</th>
                <th className="py-2.5 px-3.5 font-bold text-center whitespace-nowrap">TIU Min.</th>
                <th className="py-2.5 px-3.5 font-bold">Keterangan Resmi Lampiran II</th>
              </tr>
            </thead>
            <tbody>
              {KEBUTUHAN_SPECS.map((s, idx) => (
                <tr
                  key={s.id}
                  className={
                    idx % 2 === 0
                      ? "bg-white dark:bg-[#131917]"
                      : "bg-[#FAF9F5] dark:bg-[#0F1513]"
                  }
                >
                  <td className="py-2.5 px-3.5 border-t border-[#E5E3DB] dark:border-[#25302C] font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    <div>{s.label}</div>
                    <span className="text-[11px] font-medium text-[#0F6855] dark:text-[#6EE0CC]">
                      {s.scope}
                    </span>
                  </td>
                  <td className="py-2.5 px-3.5 border-t border-[#E5E3DB] dark:border-[#25302C] text-center font-mono font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                    {s.minTotal !== null ? s.minTotal : "Menyesuaikan"}
                  </td>
                  <td className="py-2.5 px-3.5 border-t border-[#E5E3DB] dark:border-[#25302C] text-center font-mono font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                    {s.minTiu !== null ? s.minTiu : "Menyesuaikan"}
                  </td>
                  <td className="py-2.5 px-3.5 border-t border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] leading-relaxed">
                    {s.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile stacked cards (zero horizontal overflow on 360px-767px) */}
      <div className="md:hidden space-y-2.5">
        {visibleRows.map((row) => (
          <div
            key={row.id}
            className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-md bg-[#EDF4F0] dark:bg-[#17211E] text-[#0F6855] dark:text-[#6EE0CC] text-[11px] font-bold">
                  {row.subtest}
                </span>
                <span className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4]">{row.group}</span>
              </div>
              {badgeFor(row.status)}
            </div>
            <div className="grid grid-cols-1 gap-1.5 text-xs leading-relaxed">
              <div className="rounded-lg bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] px-2.5 py-2">
                <span className="block text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                  SKD 2024 (Lama)
                </span>
                <p className="mt-0.5 text-[#3B4A45] dark:text-[#D8E2DD]">
                  {row.old2024}
                  {row.removed2024 && (
                    <span className="line-through text-rose-700 dark:text-rose-300 font-semibold">
                      {row.removed2024}
                    </span>
                  )}
                </p>
              </div>
              <div className="rounded-lg bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] px-2.5 py-2">
                <span className="block text-[11px] font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  SKD 2026 (KepmenPANRB 674/2026)
                </span>
                <p className="mt-0.5 text-[#101A17] dark:text-[#F2F7F4]">
                  {row.new2026}
                  {row.added2026 && (
                    <span className="font-bold text-emerald-800 dark:text-emerald-300">
                      {row.added2026}
                    </span>
                  )}
                </p>
                {row.note && (
                  <p className="mt-1 text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                    {row.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop precision comparison table */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-[#E5E3DB] dark:border-[#25302C]">
        <table className="w-full text-left text-[13.5px] sm:text-sm border-collapse">
          <thead>
            <tr className="bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4]">
              <th className="py-3 px-4 font-bold w-52">Subtes &amp; Ruang Lingkup</th>
              <th className="py-3 px-4 font-bold">SKD 2024 (Lama)</th>
              <th className="py-3 px-4 font-bold">SKD 2026 (KepmenPANRB 674/2026)</th>
              <th className="py-3 px-4 font-bold text-right w-40">Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, idx) => (
              <tr
                key={row.id}
                className={
                  idx % 2 === 0
                    ? "bg-white dark:bg-[#131917]"
                    : "bg-[#FAF9F5] dark:bg-[#0F1513]"
                }
              >
                <td className="py-3 px-4 border-t border-[#E5E3DB] dark:border-[#25302C] align-top">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#EDF4F0] dark:bg-[#17211E] text-[#0F6855] dark:text-[#6EE0CC] text-[11px] font-bold mb-1">
                    {row.subtest}
                  </span>
                  <div className="font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                    {row.group}
                  </div>
                </td>
                <td className="py-3 px-4 border-t border-[#E5E3DB] dark:border-[#25302C] align-top text-[#3B4A45] dark:text-[#D8E2DD] leading-relaxed">
                  {row.old2024}
                  {row.removed2024 && (
                    <span className="line-through text-rose-700 dark:text-rose-300 font-semibold">
                      {row.removed2024}
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 border-t border-[#E5E3DB] dark:border-[#25302C] align-top text-[#101A17] dark:text-[#F2F7F4] leading-relaxed">
                  <div>
                    {row.new2026}
                    {row.added2026 && (
                      <span className="font-bold text-emerald-800 dark:text-emerald-300">
                        {row.added2026}
                      </span>
                    )}
                  </div>
                  {row.note && (
                    <p className="mt-1 text-xs text-[#525E59] dark:text-[#9FB2AA]">
                      {row.note}
                    </p>
                  )}
                </td>
                <td className="py-3 px-4 border-t border-[#E5E3DB] dark:border-[#25302C] align-top text-right whitespace-nowrap">
                  {badgeFor(row.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
