"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { SkbMode } from "@/lib/bkn-skb-matrix-2026";
import { SKB_MODE_OPTIONS } from "@/lib/bkn-skb-matrix-2026";

export interface InstansiDirectoryRow {
  slug: string;
  canonicalName: string;
  shortName: string;
  category: "Kementerian" | "Lembaga" | "Penegak Hukum";
  highlight: string;
  logoPath: string | null;
  rank: number;
  prevRank: number;
  rankDelta: number;
  pelamar: number;
  submit: number;
  belumSubmit: number;
  submitPct: number;
  pelamarDelta: number;
  pelamarDeltaPct: number;
  skbMode: SkbMode | null;
  skbBadge: string;
  hasDisqualifyingStage: boolean;
}

type SortKey = "pelamar_desc" | "pelamar_asc" | "surge_desc" | "unsubmitted_desc";

function formatNumber(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

export function InstansiDirectoryClient({ rows }: { rows: InstansiDirectoryRow[] }) {
  const [query, setQuery] = useState("");
  const [skbFilter, setSkbFilter] = useState<"" | SkbMode>("");
  const [sortBy, setSortBy] = useState<SortKey>("pelamar_desc");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = rows.filter((r) => {
      if (skbFilter && r.skbMode !== skbFilter) return false;
      if (!q) return true;
      return (
        r.canonicalName.toLowerCase().includes(q) ||
        r.shortName.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.highlight.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === "pelamar_asc") return a.pelamar - b.pelamar;
      if (sortBy === "surge_desc") return b.pelamarDeltaPct - a.pelamarDeltaPct;
      if (sortBy === "unsubmitted_desc") return b.belumSubmit - a.belumSubmit;
      return b.pelamar - a.pelamar;
    });
    return sorted;
  }, [rows, query, skbFilter, sortBy]);

  return (
    <div className="space-y-5">
      {/* Filter & Sort Controls */}
      <section
        aria-label="Filter dan urutkan panduan instansi"
        className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-7">
            <label
              htmlFor="instansi-search"
              className="block text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] mb-1.5"
            >
              Cari Kementerian atau Lembaga
            </label>
            <input
              id="instansi-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: Kemenkeu, Kemenhut, Kemdiktisaintek, BIN..."
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#7B8C84] dark:border-[#415750] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#8CA098]"
            />
          </div>
          <div className="md:col-span-5">
            <label
              htmlFor="instansi-sort"
              className="block text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] mb-1.5"
            >
              Urutkan Berdasarkan
            </label>
            <select
              id="instansi-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#7B8C84] dark:border-[#415750] text-sm font-medium text-[#101A17] dark:text-[#F2F7F4]"
            >
              <option value="pelamar_desc">Pelamar Terbanyak (11 Des)</option>
              <option value="pelamar_asc">Pelamar Paling Sepi (11 Des)</option>
              <option value="surge_desc">Lonjakan 3 Hari Terbesar (%)</option>
              <option value="unsubmitted_desc">Paling Banyak Belum Submit</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter skema SKB">
          {SKB_MODE_OPTIONS.map((opt) => {
            const active = skbFilter === opt.value;
            return (
              <button
                key={opt.value || "all"}
                type="button"
                aria-pressed={active}
                onClick={() => setSkbFilter(opt.value)}
                className={`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 rounded-xl text-xs font-bold border transition-colors ${
                  active
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                    : "bg-[#FAF9F5] dark:bg-[#192220] text-[#3B4A45] dark:text-[#C4D3CC] border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560]"
                }`}
              >
                <span>{opt.shortLabel}</span>
                <span className="tabular-nums opacity-80">({opt.count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Results Count */}
      <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
        Menampilkan {filtered.length} dari {rows.length} panduan instansi pusat CASN Nasional 2026.
      </p>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-8 text-center space-y-3">
          <p className="text-base font-bold text-[#101A17] dark:text-[#F2F7F4]">
            Instansi tidak ditemukan untuk kata kunci tersebut
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
            Coba bersihkan kata kunci pencarian atau pilih filter &ldquo;Semua&rdquo; untuk melihat seluruh 23 instansi nasional.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSkbFilter("");
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] text-white text-xs font-bold hover:bg-[#0D5D4C] transition-colors"
          >
            Tampilkan Semua 23 Instansi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const skbCls =
              item.skbMode === "full_cat"
                ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900/60"
                : item.skbMode === "tambahan_gugur"
                  ? "bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-900/60"
                  : "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-900/60";

            return (
              <article
                key={item.slug}
                className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 flex flex-col justify-between gap-4 hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    {item.logoPath ? (
                      <div className="w-12 h-12 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] p-1.5 flex items-center justify-center shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.logoPath}
                          alt={`Logo ${item.canonicalName}`}
                          width={48}
                          height={48}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] font-extrabold text-sm flex items-center justify-center shrink-0">
                        #{item.rank}
                      </div>
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[11px] font-bold text-[#3B4A45] dark:text-[#C4D3CC] tabular-nums">
                          Rank #{item.rank}
                        </span>
                        <span className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${skbCls}`}>
                          {item.skbBadge}
                        </span>
                      </div>
                      <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                        {item.shortName}
                      </h2>
                      <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] line-clamp-1">
                        {item.canonicalName}
                      </p>
                    </div>
                  </div>

                  {/* Real BKN 11 Des Metrics + 3-day surge */}
                  <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-3 tabular-nums">
                    <div>
                      <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                        Pelamar (11 Des)
                      </p>
                      <p className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                        {formatNumber(item.pelamar)}
                      </p>
                      <p
                        className={`text-[11px] font-bold ${
                          item.pelamarDeltaPct >= 50
                            ? "text-rose-700 dark:text-rose-400"
                            : "text-[#0F6855] dark:text-[#6EE0CC]"
                        }`}
                      >
                        +{item.pelamarDeltaPct}% (3 hari)
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                        Sudah Submit
                      </p>
                      <p className="text-base font-extrabold text-[#0F6855] dark:text-[#6EE0CC]">
                        {item.submitPct}%
                      </p>
                      <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                        {formatNumber(item.belumSubmit)} belum submit
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed line-clamp-2">
                    {item.highlight}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <Link
                    href={`/formasi/${item.slug}`}
                    className="flex-1 inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors"
                  >
                    Panduan &amp; Checklist
                  </Link>
                  <Link
                    href={`/generator-surat?instansi=${encodeURIComponent(item.canonicalName)}`}
                    className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors shrink-0"
                  >
                    Surat
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
