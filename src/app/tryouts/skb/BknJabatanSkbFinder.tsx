"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { BknJabatanCatalogItem } from "@/lib/casn-formasi";

const QUICK_PICKS = [
  "Polisi Kehutanan",
  "Statistisi",
  "Manggala Agni",
  "Wali Asuh",
  "Pengaman Pemasyarakatan",
  "Dosen",
  "Analis Perkara Peradilan",
  "Radiografer",
];

function formatNumber(n: number): string {
  return new Intl.NumberFormat("id-ID").format(n);
}

function buildAiSkbPrompt(namaJabatan: string, jobdescSnippet?: string): string {
  const base = `Buatkan 5 soal latihan SKB CPNS 2026 HOTS (pilihan A-E lengkap kunci jawaban dan pembahasan regulasi terbaru) khusus untuk jabatan BKN "${namaJabatan}".`;
  if (jobdescSnippet && jobdescSnippet.trim().length > 0) {
    const maxDesc = Math.max(0, 460 - base.length - 28);
    if (maxDesc >= 40) {
      const clipped = jobdescSnippet.trim().slice(0, maxDesc).trimEnd();
      return `${base} Fokus uraian tugas BKN: ${clipped}`;
    }
  }
  return base.slice(0, 460);
}

export function BknJabatanSkbFinder({
  items,
  activeFormasiSlug,
}: {
  items: BknJabatanCatalogItem[];
  activeFormasiSlug: string;
}) {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const totalKuota = useMemo(
    () => items.reduce((sum, item) => sum + item.totalKuota, 0),
    [items]
  );

  const trimmed = query.trim();

  const matches = useMemo(() => {
    if (!trimmed) return [];
    const tokens = trimmed
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    return items.filter((item) => {
      const hay = `${item.namaJabatan} ${item.recommendedSkbLabel} ${item.sampleInstansi.join(" ")} ${item.jobdescSnippet}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [items, trimmed]);

  const visibleMatches = showAll ? matches : matches.slice(0, 6);

  function handleQueryChange(next: string) {
    setQuery(next);
    setShowAll(false);
  }

  function handleReset() {
    setQuery("");
    setShowAll(false);
  }

  return (
    <section
      aria-labelledby="bkn-jabatan-finder-heading"
      className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#93C5FD] text-[11px] font-extrabold tracking-wide">
              SINKRON API BKN 2026
            </span>
            {items.length > 0 && (
              <span className="px-2.5 py-0.5 rounded-md bg-[#F1F5F9] dark:bg-[#1E293B] text-[#334155] dark:text-[#CBD5E1] text-[11px] font-bold tabular-nums">
                {formatNumber(items.length)} Jabatan • {formatNumber(totalKuota)} Kuota
              </span>
            )}
          </div>
          <h3
            id="bkn-jabatan-finder-heading"
            className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-white leading-snug"
          >
            Cari Jabatan Resmi BKN &amp; Cocokkan Paket SKB
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            Ketik nama jabatan persis dari SSCASN/BKN untuk langsung menuju paket SKB yang cocok,
            membaca modul kisi-kisi, atau membuat 5 soal spesifik berbasis uraian tugas resmi via AI
            Tutor.
          </p>
        </div>

        <Link
          href="/formasi"
          className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#0F172A] hover:border-[#1D5CE5] text-xs font-bold text-[#174AC0] dark:text-[#93C5FD] shrink-0 transition-colors"
        >
          Buka Explorer BKN →
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#0B1120] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8]">
            Katalog jabatan live API BKN sedang disinkronkan. Kamu tetap bisa memilih seluruh 22
            rumpun SKB lewat filter di atas atau latihan jabatan spesifik lewat AI Tutor.
          </p>
          <Link
            href="/ai-tutor"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-xs font-extrabold shrink-0 transition-colors"
          >
            Buka AI Tutor SKB
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label
              htmlFor="bkn-jabatan-search"
              className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]"
            >
              Nama Jabatan atau Instansi BKN 2026
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="bkn-jabatan-search"
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Contoh: Polisi Kehutanan, Statistisi, Wali Asuh, Jaksa, Radiografer, Apoteker..."
                className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0B1120] text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D5CE5] dark:focus:border-[#60A5FA]"
              />
              {trimmed.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] px-4 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0F172A] hover:border-[#1D5CE5] text-xs font-bold text-[#334155] dark:text-[#E2E8F0] shrink-0 transition-colors"
                >
                  Reset Pencarian
                </button>
              )}
            </div>
          </div>

          {!trimmed ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                Jabatan kuota besar yang sering dicari:
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_PICKS.map((pick) => (
                  <button
                    key={pick}
                    type="button"
                    onClick={() => handleQueryChange(pick)}
                    className="min-h-[44px] px-3.5 py-2 rounded-full border border-[#DCE4F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0F172A] hover:border-[#1D5CE5] hover:text-[#174AC0] dark:hover:text-[#93C5FD] text-xs font-bold text-[#334155] dark:text-[#E2E8F0] transition-colors"
                  >
                    {pick}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3" aria-live="polite">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                <p className="font-semibold">
                  Ditemukan{" "}
                  <strong className="text-[#0F172A] dark:text-white tabular-nums">
                    {formatNumber(matches.length)}
                  </strong>{" "}
                  jabatan BKN untuk &ldquo;{trimmed}&rdquo;
                </p>
                {matches.length > 0 && (
                  <span className="font-semibold text-[#15803D] dark:text-[#4ADE80]">
                    100% terpetakan ke rumpun SKB CPNSbisa!
                  </span>
                )}
              </div>

              {matches.length === 0 ? (
                <div className="rounded-xl border border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#0B1120] p-4 sm:p-5 space-y-3">
                  <div className="space-y-1">
                    <p className="text-sm font-extrabold text-[#0F172A] dark:text-white">
                      Jabatan &ldquo;{trimmed}&rdquo; belum muncul di daftar API BKN saat ini
                    </p>
                    <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                      Coba kata kunci yang lebih singkat (misalnya &ldquo;Kehutanan&rdquo;,
                      &ldquo;Statistisi&rdquo;, &ldquo;Analis&rdquo;, atau &ldquo;Dokter&rdquo;),
                      atau langsung minta AI Tutor membuatkan 5 soal SKB khusus jabatan tersebut.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-bold text-[#0F172A] dark:text-white hover:border-[#1D5CE5] transition-colors"
                    >
                      Reset Pencarian
                    </button>
                    <Link
                      href={`/ai-tutor?jabatan=${encodeURIComponent(trimmed)}&prompt=${encodeURIComponent(buildAiSkbPrompt(trimmed))}`}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#121728] dark:bg-[#D9FA4D] text-[#D9FA4D] dark:text-[#111318] text-xs font-extrabold transition-colors hover:opacity-90"
                    >
                      Tetap Latih via AI Tutor
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    {visibleMatches.map((item) => {
                      const isCurrentFilter = activeFormasiSlug === item.recommendedSkbSlug;
                      const aiHref = `/ai-tutor?jabatan=${encodeURIComponent(item.namaJabatan)}&prompt=${encodeURIComponent(buildAiSkbPrompt(item.namaJabatan, item.jobdescSnippet))}`;

                      return (
                        <div
                          key={item.namaJabatan}
                          className="rounded-xl border border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#0B1120] p-3.5 sm:p-4 flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                              <span className="px-2 py-0.5 rounded-md bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#93C5FD] text-[11px] font-bold">
                                {item.recommendedSkbLabel}
                              </span>
                              <span className="text-[11px] font-bold text-[#334155] dark:text-[#CBD5E1] tabular-nums">
                                {formatNumber(item.totalKuota)} kuota • {item.instansiCount} instansi
                              </span>
                            </div>

                            <h4 className="text-sm font-extrabold text-[#0F172A] dark:text-white leading-snug">
                              {item.namaJabatan}
                            </h4>

                            {item.sampleInstansi.length > 0 && (
                              <p className="text-[11px] font-medium text-[#475569] dark:text-[#94A3B8] truncate">
                                Contoh instansi: {item.sampleInstansi.join(", ")}
                              </p>
                            )}

                            {item.jobdescSnippet && (
                              <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed line-clamp-2">
                                {item.jobdescSnippet}
                              </p>
                            )}
                          </div>

                          <div className="pt-2 border-t border-[#DCE4F0] dark:border-[#263348] flex flex-wrap gap-2">
                            <Link
                              href={`/tryouts/skb?formasi=${item.recommendedSkbSlug}`}
                              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-xs font-extrabold transition-colors"
                            >
                              {isCurrentFilter ? "Paket SKB Aktif" : "Lihat Paket SKB"}
                            </Link>
                            <Link
                              href={`/materials/${item.materialSlug}`}
                              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#111827] hover:border-[#1D5CE5] text-xs font-bold text-[#0F172A] dark:text-white transition-colors"
                            >
                              Baca Kisi-kisi
                            </Link>
                            <Link
                              href={aiHref}
                              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#121728] dark:bg-[#D9FA4D] text-[#D9FA4D] dark:text-[#111318] hover:opacity-90 text-xs font-extrabold transition-colors"
                            >
                              Latih 5 Soal AI
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {matches.length > 6 && !showAll && (
                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={() => setShowAll(true)}
                        className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0F172A] hover:border-[#1D5CE5] text-xs font-bold text-[#174AC0] dark:text-[#93C5FD] transition-colors"
                      >
                        Tampilkan semua {formatNumber(matches.length)} jabatan cocok
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
