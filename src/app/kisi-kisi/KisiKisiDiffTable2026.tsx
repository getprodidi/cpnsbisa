"use client";

import React, { useState } from "react";

interface DiffRow {
  id: string;
  subtest: "TWK" | "TKP" | "TIU";
  group: string;
  old2024: string;
  removed2024?: string;
  new2026: string;
  added2026?: string;
  status: "baru" | "diperbarui" | "tetap";
}

const KISI_DIFF_ROWS: DiffRow[] = [
  {
    id: "twk-tetap",
    subtest: "TWK",
    group: "Inti Kebangsaan",
    old2024: "Nasionalisme, Integritas, Bela Negara",
    new2026: "Nasionalisme, Integritas, Bela Negara",
    status: "tetap",
  },
  {
    id: "twk-konsensus",
    subtest: "TWK",
    group: "Pilar -> Konsensus",
    old2024: "",
    removed2024: "Pilar Negara",
    new2026: "",
    added2026: "Empat Konsensus Negara (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika)",
    status: "diperbarui",
  },
  {
    id: "twk-bahasa",
    subtest: "TWK",
    group: "Kebahasaan",
    old2024: "",
    removed2024: "Bahasa Negara",
    new2026: "",
    added2026: "Bahasa Indonesia",
    status: "diperbarui",
  },
  {
    id: "tkp-tetap",
    subtest: "TKP",
    group: "5 Aspek Inti",
    old2024: "Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Profesionalisme, Anti Radikalisme",
    new2026: "Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Profesionalisme, Anti Radikalisme",
    status: "tetap",
  },
  {
    id: "tkp-tik",
    subtest: "TKP",
    group: "Transformasi Digital",
    old2024: "",
    removed2024: "Teknologi Informasi dan Komunikasi",
    new2026: "",
    added2026: "Adaptasi terhadap Perkembangan Teknologi Informasi dan Komunikasi",
    status: "diperbarui",
  },
  {
    id: "tiu-silogisme",
    subtest: "TIU",
    group: "Verbal - Silogisme",
    old2024: "Silogisme: 2 Premis",
    new2026: "Silogisme: ",
    added2026: "3 Premis, 2 Premis Narasi, 3 Premis Narasi",
    status: "baru",
  },
  {
    id: "tiu-analitis",
    subtest: "TIU",
    group: "Verbal - Analitis",
    old2024: "Susunan & Posisi, Urutan & Peringkat, Jadwal, Logika Pernyataan, Distribusi & Kategori, Rute & Jalur",
    new2026: "Susunan & Posisi, Urutan & Peringkat, Jadwal, Logika Pernyataan, Distribusi & Kategori, Rute & Jalur + ",
    added2026: "Memperkuat / Memperlemah Argumen",
    status: "baru",
  },
  {
    id: "tiu-induktif",
    subtest: "TIU",
    group: "Verbal - Induktif",
    old2024: "",
    removed2024: "Analogi: 2 Kata, Kalimat",
    new2026: "",
    added2026: "Penalaran Induktif",
    status: "baru",
  },
  {
    id: "tiu-berhitung",
    subtest: "TIU",
    group: "Numerik - Berhitung",
    old2024: "Operasi Hitung - Pecahan Sederhana",
    new2026: "Operasi Hitung - Pecahan Sederhana, ",
    added2026: "Perkalian Setara, Pembagian Setara",
    status: "baru",
  },
  {
    id: "tiu-deret",
    subtest: "TIU",
    group: "Numerik - Deret Angka",
    old2024: "1 Larik, 2 Larik, 3 Larik, Bertingkat, Campuran, Fibonacci",
    new2026: "1-3 Larik, Bertingkat, Campuran, Fibonacci + ",
    added2026: "Matriks Deret, Pola Bilangan Tabel",
    status: "baru",
  },
  {
    id: "tiu-kecukupan",
    subtest: "TIU",
    group: "Numerik - Perbandingan Kuantitatif",
    old2024: "",
    removed2024: "Hubungan 2 Variabel & Tabel (Berhitung / Soal Cerita)",
    new2026: "",
    added2026: "Kecukupan Data (Aljabar, Bilangan, Soal Cerita)",
    status: "baru",
  },
  {
    id: "tiu-tabel-pernyataan",
    subtest: "TIU",
    group: "Numerik - Soal Cerita",
    old2024: "",
    removed2024: "Rata-rata, Perbandingan Senilai/Berbalik, Proyek, JKW, VDW, Aritmatika Sosial",
    new2026: "",
    added2026: "Tabel Pernyataan (Kombinasi Pernyataan & Kombinasi Optimal)",
    status: "baru",
  },
  {
    id: "tiu-figural-tetap",
    subtest: "TIU",
    group: "Figural - Analogi & Serial",
    old2024: "Analogi Gambar, Serial Gambar",
    new2026: "Analogi Gambar, Serial Gambar",
    status: "tetap",
  },
  {
    id: "tiu-figural-matriks",
    subtest: "TIU",
    group: "Figural - Matriks",
    old2024: "",
    removed2024: "Ketidaksamaan Gambar",
    new2026: "",
    added2026: "Penalaran Matriks (Grid 3x3)",
    status: "baru",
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
        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#DCFCE7] dark:bg-[#052E16] text-[#15803D] dark:text-[#4ADE80] text-[11px] font-extrabold">
          Materi Baru 2026
        </span>
      );
    }
    if (status === "diperbarui") {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#E6F4F0] dark:bg-[#102B25] text-[#0A5042] dark:text-[#5EEAD4] text-[11px] font-extrabold">
          Diperbarui
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#F5F8F6] dark:bg-[#182723] text-[#49605a] dark:text-[#95ADA5] text-[11px] font-bold">
        Tetap
      </span>
    );
  };

  return (
    <section
      aria-labelledby="diff-2026-heading"
      className="rounded-2xl sm:rounded-3xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-4 sm:p-6 space-y-4"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div className="space-y-1">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0a1f1b] dark:bg-[#5EEAD4] text-[#5EEAD4] dark:text-[#0d1f1b] text-[11px] font-extrabold tracking-wide">
            UPDATE RESMI KEPMENPANRB 674/2026
          </span>
          <h2 id="diff-2026-heading" className="text-lg sm:text-2xl font-extrabold tracking-tight">
            Peta Perubahan Kisi-Kisi SKD CPNS 2024 vs 2026
          </h2>
          <p className="text-xs sm:text-sm text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
            Seluruh modul rangkuman, trik cepat TIU, dan bank soal terbaru CPNSbisa! sudah diselaraskan dengan kisi-kisi SKD 2026. Teks{" "}
            <span className="font-bold text-[#15803D] dark:text-[#4ADE80]">hijau</span> menandai materi baru/diperbarui, sedangkan teks{" "}
            <span className="line-through text-[#B91C1C] dark:text-[#FCA5A5] font-semibold">merah dicoret</span> menandai cakupan 2024 yang dihapus.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {FILTERS.map((f) => {
              const active = subFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSubFilter(f)}
                  aria-pressed={active}
                  className={`shrink-0 min-h-[40px] px-3.5 rounded-xl text-xs font-extrabold transition-colors ${
                    active
                      ? "bg-[#117560] text-white"
                      : "bg-[#F5F8F6] dark:bg-[#182723] text-[#2d423c] dark:text-[#C3D2C8] border border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560]"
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
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold border transition-colors ${
              onlyChanged
                ? "bg-[#DCFCE7] dark:bg-[#052E16] border-[#15803D] dark:border-[#4ADE80] text-[#15803D] dark:text-[#4ADE80]"
                : "bg-white dark:bg-[#08110F] border-[#C3D2C8] dark:border-[#2d423c] text-[#2d423c] dark:text-[#C3D2C8]"
            }`}
          >
            {onlyChanged ? "Hanya yang Berubah" : "Tampilkan Semua"}
          </button>
        </div>
      </div>

      {/* Mobile stacked cards (zero horizontal overflow on 360px-767px) */}
      <div className="md:hidden space-y-2.5">
        {visibleRows.map((row) => (
          <div
            key={row.id}
            className="rounded-xl bg-[#F8FAF9] dark:bg-[#08110F] border border-[#DDE6E0] dark:border-[#223630] p-3.5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-md bg-[#0a1f1b] dark:bg-[#182723] text-white dark:text-[#5EEAD4] text-[11px] font-extrabold">
                  {row.subtest}
                </span>
                <span className="text-xs font-bold text-[#0D1F1B] dark:text-white">{row.group}</span>
              </div>
              {badgeFor(row.status)}
            </div>
            <div className="grid grid-cols-1 gap-1.5 text-xs leading-relaxed">
              <div className="rounded-lg bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] px-2.5 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-wide text-[#49605a] dark:text-[#95ADA5]">
                  SKD 2024 (Lama)
                </span>
                <p className="mt-0.5 text-[#2d423c] dark:text-[#C3D2C8]">
                  {row.old2024}
                  {row.removed2024 && (
                    <span className="line-through text-[#B91C1C] dark:text-[#FCA5A5] font-semibold">
                      {row.removed2024}
                    </span>
                  )}
                </p>
              </div>
              <div className="rounded-lg bg-white dark:bg-[#101b18] border border-[#B8DDD2] dark:border-[#1F473E] px-2.5 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-wide text-[#0A5042] dark:text-[#5EEAD4]">
                  SKD 2026 (Baru)
                </span>
                <p className="mt-0.5 text-[#0D1F1B] dark:text-slate-100">
                  {row.new2026}
                  {row.added2026 && (
                    <span className="font-extrabold text-[#15803D] dark:text-[#4ADE80]">
                      {row.added2026}
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop precision comparison table */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-[#DDE6E0] dark:border-[#223630]">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-[#0a1f1b] text-white">
              <th className="py-3 px-4 font-extrabold w-44">Subtes &amp; Ruang Lingkup</th>
              <th className="py-3 px-4 font-extrabold">SKD 2024 (Lama)</th>
              <th className="py-3 px-4 font-extrabold">SKD 2026 (KepmenPANRB 674/2026)</th>
              <th className="py-3 px-4 font-extrabold text-right w-36">Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, idx) => (
              <tr
                key={row.id}
                className={
                  idx % 2 === 0
                    ? "bg-white dark:bg-[#101b18]"
                    : "bg-[#F8FAF9] dark:bg-[#0D1714]"
                }
              >
                <td className="py-3 px-4 border-t border-[#DDE6E0] dark:border-[#223630] align-top">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#E6F4F0] dark:bg-[#102B25] text-[#0A5042] dark:text-[#5EEAD4] text-[11px] font-extrabold mb-1">
                    {row.subtest}
                  </span>
                  <div className="font-bold text-[#0D1F1B] dark:text-white leading-snug">
                    {row.group}
                  </div>
                </td>
                <td className="py-3 px-4 border-t border-[#DDE6E0] dark:border-[#223630] align-top text-[#2d423c] dark:text-[#C3D2C8] leading-relaxed">
                  {row.old2024}
                  {row.removed2024 && (
                    <span className="line-through text-[#B91C1C] dark:text-[#FCA5A5] font-semibold">
                      {row.removed2024}
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 border-t border-[#DDE6E0] dark:border-[#223630] align-top text-[#0D1F1B] dark:text-slate-100 leading-relaxed">
                  {row.new2026}
                  {row.added2026 && (
                    <span className="font-extrabold text-[#15803D] dark:text-[#4ADE80]">
                      {row.added2026}
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 border-t border-[#DDE6E0] dark:border-[#223630] align-top text-right whitespace-nowrap">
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
