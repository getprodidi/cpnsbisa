"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { InstansiLogo } from "@/components/InstansiLogo";
import { SkbStatusBadge } from "@/components/SkbBadge";
import { BKN_PELAMAR_2026_TOTALS } from "@/lib/bkn-pelamar-2026";

export interface BknPelamarBoardRow {
  rank: number;
  name: string;
  bknLabel: string;
  formasiCount: number;
  kebutuhan: number;
  pelamar: number;
  submit: number;
  submitPct: number;
  pelamarPerKuota: number;
  submitPerKuota: number;
}

type SortKey = "bkn_rank" | "pelamar_desc" | "ketat_desc" | "ketat_asc";

interface BknPelamarBoardProps {
  rows: BknPelamarBoardRow[];
  selectedInstansi?: string;
  onSelectInstansi?: (canonicalName: string) => void;
  defaultExpanded?: boolean;
  collapsible?: boolean;
}

function fmtNum(n: number): string {
  return new Intl.NumberFormat("id-ID").format(n);
}

function fmtRatio(n: number): string {
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(n);
}

export function getTightnessBadge(pelamarPerKuota: number): {
  label: string;
  className: string;
} {
  if (pelamarPerKuota >= 20) {
    return {
      label: "Sangat Ketat",
      className:
        "bg-rose-50 dark:bg-rose-950/35 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/50",
    };
  }
  if (pelamarPerKuota >= 5) {
    return {
      label: "Menengah",
      className:
        "bg-amber-50 dark:bg-amber-950/35 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/50",
    };
  }
  return {
    label: "Relatif Longgar",
    className:
      "bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/50",
  };
}

function getPollwiseHeatClass(pct: number): string {
  if (pct >= 75) {
    return "bg-[#117560]/20 dark:bg-[#5EEAD4]/20 text-[#0A4D3E] dark:text-[#7FD9C8] border-[#117560]/30 dark:border-[#5EEAD4]/35";
  }
  if (pct >= 45) {
    return "bg-[#117560]/12 dark:bg-[#5EEAD4]/12 text-[#0F6855] dark:text-[#5EEAD4] border-[#117560]/20 dark:border-[#5EEAD4]/25";
  }
  if (pct >= 25) {
    return "bg-[#EBF3EF] dark:bg-[#172420] text-[#24322D] dark:text-[#D8E2DD] border-[#C6DED4] dark:border-[#2A423A]";
  }
  return "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA] border-[#E5E3DB] dark:border-[#25302C]";
}

const SORT_OPTIONS: Array<{ id: SortKey; label: string }> = [
  { id: "bkn_rank", label: "Submit Terbanyak (BKN)" },
  { id: "pelamar_desc", label: "Pelamar Terbanyak" },
  { id: "ketat_desc", label: "Rasio Terketat" },
  { id: "ketat_asc", label: "Paling Longgar" },
];

export function BknPelamarBoard({
  rows,
  selectedInstansi = "",
  onSelectInstansi,
  defaultExpanded = false,
  collapsible = true,
}: BknPelamarBoardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [sortBy, setSortBy] = useState<SortKey>("bkn_rank");

  const sortedRows = useMemo(() => {
    const copy = [...rows];
    if (sortBy === "pelamar_desc") {
      copy.sort((a, b) => b.pelamar - a.pelamar);
    } else if (sortBy === "ketat_desc") {
      copy.sort((a, b) => b.pelamarPerKuota - a.pelamarPerKuota || b.pelamar - a.pelamar);
    } else if (sortBy === "ketat_asc") {
      copy.sort((a, b) => a.pelamarPerKuota - b.pelamarPerKuota || b.kebutuhan - a.kebutuhan);
    } else {
      copy.sort((a, b) => a.rank - b.rank);
    }
    return copy;
  }, [rows, sortBy]);

  if (rows.length === 0) return null;

  const isOpen = collapsible ? expanded : true;

  return (
    <section
      aria-label="Statistik Pelamar dan Submit Resmi BKN 2026"
      className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] overflow-hidden"
    >
      {/* Top Summary Bar */}
      <div className="p-4 sm:p-5 bg-[#FCFBF8] dark:bg-[#161E1B] border-b border-[#E5E3DB] dark:border-[#25302C] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-semibold">
              Data resmi BKN
            </span>
            <span className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
              Per {BKN_PELAMAR_2026_TOTALS.asOf}
            </span>
          </div>
          <h2 className="font-editorial text-lg sm:text-xl font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
            Jumlah Pelamar &amp; Submit CASN Nasional 2026 ({rows.length} Instansi)
          </h2>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
            Bandingkan jumlah pelamar, progres submit, dan estimasi keketatan per kursi dari seluruh
            instansi pusat sebelum mengunci pilihan formasi.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] px-3.5 py-2.5">
              <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Total Pelamar</p>
              <p className="text-lg sm:text-xl font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4] leading-tight mt-0.5">
                {fmtNum(BKN_PELAMAR_2026_TOTALS.totalPelamar)}
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] px-3.5 py-2.5">
              <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                Sudah Submit ({fmtRatio(BKN_PELAMAR_2026_TOTALS.submitPct)}%)
              </p>
              <p className="text-lg sm:text-xl font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4] leading-tight mt-0.5">
                {fmtNum(BKN_PELAMAR_2026_TOTALS.totalSubmit)}
              </p>
            </div>
          </div>

          {collapsible && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>
                {expanded
                  ? `Tutup Tabel ${BKN_PELAMAR_2026_TOTALS.instansiCount} Instansi`
                  : `Lihat Peta ${BKN_PELAMAR_2026_TOTALS.instansiCount} Instansi`}
              </span>
              <span aria-hidden="true">{expanded ? "▴" : "▾"}</span>
            </button>
          )}
        </div>
      </div>

      {isOpen && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sort Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div
              role="group"
              aria-label="Urutkan tabel pelamar instansi"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0"
            >
              {SORT_OPTIONS.map((opt) => {
                const active = sortBy === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSortBy(opt.id)}
                    aria-pressed={active}
                    className={`shrink-0 min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                      active
                        ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-transparent"
                        : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#D8E2DD] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]/50"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
              Rasio dihitung dari total pelamar instansi dibagi total kuota instansi di CASN Nasional 2026.
            </p>
          </div>

          {/* Mobile Card List (< md): zero horizontal scroll */}
          <div className="md:hidden space-y-2.5">
            {sortedRows.map((row, idx) => {
              const isSelected = selectedInstansi === row.name;
              const badge = getTightnessBadge(row.pelamarPerKuota);
              return (
                <article
                  key={row.name}
                  className={`rounded-2xl border p-3.5 space-y-3 ${
                    isSelected
                      ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#6EE0CC]/60"
                      : "bg-[#FAF9F5] dark:bg-[#161E1B] border-[#E5E3DB] dark:border-[#25302C]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="inline-flex items-center justify-center min-w-[28px] h-7 px-1.5 rounded-lg bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] text-[11px] font-bold tabular-nums shrink-0">
                        #{idx + 1}
                      </span>
                      <InstansiLogo name={row.name} size="xs" />
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug break-words">
                          {row.bknLabel}
                        </h3>
                        <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                          {fmtNum(row.formasiCount)} titik formasi • Submit {fmtRatio(row.submitPct)}%
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-bold ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <SkbStatusBadge instansi={row.name} />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
                    <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] py-2 px-1.5">
                      <p className="text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Pelamar</p>
                      <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                        {fmtNum(row.pelamar)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] py-2 px-1.5">
                      <p className="text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Submit</p>
                      <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                        {fmtNum(row.submit)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] py-2 px-1.5">
                      <p className="text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Kuota</p>
                      <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                        {fmtNum(row.kebutuhan)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD] tabular-nums">
                      Rasio: <strong>{fmtRatio(row.pelamarPerKuota)}</strong> pelamar / kursi
                    </span>
                    {onSelectInstansi ? (
                      <button
                        type="button"
                        onClick={() => onSelectInstansi(row.name)}
                        className={`inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl text-xs font-semibold transition-colors shrink-0 ${
                          isSelected
                            ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                            : "bg-white dark:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560]"
                        }`}
                      >
                        {isSelected ? "Sedang Difilter" : "Filter Formasi"}
                      </button>
                    ) : (
                      <Link
                        href={`/formasi?instansi=${encodeURIComponent(row.name)}`}
                        className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] text-xs font-bold transition-colors shrink-0"
                      >
                        Lihat Formasi
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Desktop Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E3DB] dark:border-[#25302C] text-[11px] font-semibold uppercase tracking-wide text-[#525E59] dark:text-[#9FB2AA]">
                  <th className="py-2.5 pr-3 w-10">#</th>
                  <th className="py-2.5 px-2">Instansi (CASN Nasional 2026)</th>
                  <th className="py-2.5 px-2 text-right">Kuota</th>
                  <th className="py-2.5 px-2 text-right">Pelamar</th>
                  <th className="py-2.5 px-2 text-right">Submit</th>
                  <th className="py-2.5 px-2 text-right">Rasio / Kursi</th>
                  <th className="py-2.5 pl-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                {sortedRows.map((row, idx) => {
                  const isSelected = selectedInstansi === row.name;
                  const badge = getTightnessBadge(row.pelamarPerKuota);
                  return (
                    <tr
                      key={row.name}
                      className={
                        isSelected
                          ? "bg-[#EBF3EF] dark:bg-[#172420]"
                          : "hover:bg-[#FAF9F5] dark:hover:bg-[#161E1B] transition-colors"
                      }
                    >
                      <td className="py-3 pr-3 font-semibold tabular-nums text-[#525E59] dark:text-[#9FB2AA]">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <InstansiLogo name={row.name} size="xs" />
                          <div className="min-w-0">
                            <p className="font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                              {row.bknLabel}
                            </p>
                            <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                              <span className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                                {fmtNum(row.formasiCount)} titik formasi • Submit {fmtRatio(row.submitPct)}%
                              </span>
                              <SkbStatusBadge instansi={row.name} />
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-right font-semibold tabular-nums whitespace-nowrap text-[#24322D] dark:text-[#D8E2DD]">
                        {fmtNum(row.kebutuhan)}
                      </td>
                      <td className="py-3 px-2 text-right font-bold tabular-nums whitespace-nowrap text-[#101A17] dark:text-[#F2F7F4]">
                        {fmtNum(row.pelamar)}
                      </td>
                      <td className="py-3 px-2 text-right whitespace-nowrap">
                        <div className="inline-flex flex-col items-end gap-1">
                          <div className="inline-flex items-center gap-1.5">
                            <span className="font-semibold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                              {fmtNum(row.submit)}
                            </span>
                            <span
                              className={`min-w-[54px] text-center px-1.5 py-0.5 rounded-md border font-mono text-[10px] font-bold tabular-nums ${getPollwiseHeatClass(row.submitPct)}`}
                            >
                              {fmtRatio(row.submitPct)}%
                            </span>
                          </div>
                          <div className="w-24 h-1.5 rounded-full bg-[#E8EFEA] dark:bg-[#1E2925] overflow-hidden" title={`Progres submit ${fmtRatio(row.submitPct)}%`}>
                            <div
                              className="h-full rounded-full bg-[#117560] dark:bg-[#6EE0CC]"
                              style={{ width: `${Math.min(100, Math.max(4, Math.round(row.submitPct)))}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-right whitespace-nowrap">
                        <div className="inline-flex flex-col items-end gap-0.5">
                          <span className="text-xs font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                            {fmtRatio(row.pelamarPerKuota)} : 1
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 pl-3 text-right whitespace-nowrap">
                        {onSelectInstansi ? (
                          <button
                            type="button"
                            onClick={() => onSelectInstansi(row.name)}
                            className={`inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg text-xs font-semibold transition-colors ${
                              isSelected
                                ? "bg-[#117560] text-white"
                                : "bg-[#F3F2EC] dark:bg-[#1B2320] hover:bg-[#117560] text-[#24322D] dark:text-[#D8E2DD] hover:text-white border border-[#E5E3DB] dark:border-[#25302C]"
                            }`}
                          >
                            {isSelected ? "Aktif" : "Filter"}
                          </button>
                        ) : (
                          <Link
                            href={`/formasi?instansi=${encodeURIComponent(row.name)}`}
                            className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg bg-[#F3F2EC] dark:bg-[#1B2320] hover:bg-[#117560] text-[#24322D] dark:text-[#D8E2DD] hover:text-white border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold transition-colors"
                          >
                            Lihat Formasi
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#525E59] dark:text-[#9FB2AA] pt-3 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <p>
              Sumber: {BKN_PELAMAR_2026_TOTALS.source}, data hingga {BKN_PELAMAR_2026_TOTALS.asOf}.
              Angka pelamar &amp; submit merupakan agregat tingkat instansi.
            </p>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-500" />
                &lt;5:1 Longgar
              </span>
              <span className="inline-flex items-center gap-1">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-amber-500" />
                5-19:1 Menengah
              </span>
              <span className="inline-flex items-center gap-1">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-rose-500" />
                &ge;20:1 Ketat
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
