"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { InstansiLogo } from "@/components/InstansiLogo";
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
        "bg-[#FEE2E2] dark:bg-rose-950/60 text-[#B91C1C] dark:text-[#F87171] border border-rose-200 dark:border-rose-800/60",
    };
  }
  if (pelamarPerKuota >= 5) {
    return {
      label: "Menengah",
      className:
        "bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] border border-amber-200 dark:border-amber-800/60",
    };
  }
  return {
    label: "Relatif Longgar",
    className:
      "bg-[#DCFCE7] dark:bg-emerald-950/60 text-[#15803D] dark:text-[#4ADE80] border border-emerald-200 dark:border-emerald-800/60",
  };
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
      className="rounded-2xl sm:rounded-3xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] overflow-hidden"
    >
      {/* Top Summary Bar */}
      <div className="p-4 sm:p-5 bg-[#F8FAF9] dark:bg-[#0D1F1B] border-b border-[#DDE6E0] dark:border-[#223630] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#0a1f1b] dark:bg-[#5EEAD4] text-[#5EEAD4] dark:text-[#0d1f1b] text-[11px] font-extrabold tracking-wide uppercase">
              DATA RESMI BKN
            </span>
            <span className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
              Per {BKN_PELAMAR_2026_TOTALS.asOf}
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#0D1F1B] dark:text-white leading-snug">
            Jumlah Pelamar &amp; Submit CASN Nasional 2026 ({rows.length} Instansi)
          </h2>
          <p className="text-xs text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
            Bandingkan jumlah pelamar, progres submit, dan estimasi keketatan per kursi dari seluruh
            instansi pusat sebelum mengunci pilihan formasi.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] px-3.5 py-2.5">
              <p className="text-[11px] font-bold text-[#49605a] dark:text-[#95ADA5]">Total Pelamar</p>
              <p className="text-lg sm:text-xl font-extrabold tabular-nums text-[#0D1F1B] dark:text-white leading-tight mt-0.5">
                {fmtNum(BKN_PELAMAR_2026_TOTALS.totalPelamar)}
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] px-3.5 py-2.5">
              <p className="text-[11px] font-bold text-[#49605a] dark:text-[#95ADA5]">
                Sudah Submit ({fmtRatio(BKN_PELAMAR_2026_TOTALS.submitPct)}%)
              </p>
              <p className="text-lg sm:text-xl font-extrabold tabular-nums text-[#117560] dark:text-[#5EEAD4] leading-tight mt-0.5">
                {fmtNum(BKN_PELAMAR_2026_TOTALS.totalSubmit)}
              </p>
            </div>
          </div>

          {collapsible && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0A5042] active:bg-[#0A5042] text-white text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap"
            >
              <span>{expanded ? "Tutup Tabel 22 Instansi" : "Lihat Peta 22 Instansi"}</span>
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
                    className={`shrink-0 min-h-[40px] px-3.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap ${
                      active
                        ? "bg-[#0a1f1b] dark:bg-[#5EEAD4] text-white dark:text-[#0d1f1b] border-transparent"
                        : "bg-[#F8FAF9] dark:bg-[#0D1F1B] text-[#2d423c] dark:text-[#C3D2C8] border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#49605a] dark:text-[#95ADA5]">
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
                      ? "bg-[#E6F4F0]/60 dark:bg-[#102b25]/60 border-[#117560] dark:border-[#5EEAD4]"
                      : "bg-[#F8FAF9] dark:bg-[#0D1F1B] border-[#DDE6E0] dark:border-[#223630]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="inline-flex items-center justify-center min-w-[28px] h-7 px-1.5 rounded-lg bg-[#0a1f1b] dark:bg-[#182723] text-[#5EEAD4] text-[11px] font-extrabold tabular-nums shrink-0">
                        #{idx + 1}
                      </span>
                      <InstansiLogo name={row.name} size="xs" />
                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold text-[#0D1F1B] dark:text-white leading-snug break-words">
                          {row.bknLabel}
                        </h3>
                        <p className="text-[11px] text-[#49605a] dark:text-[#95ADA5] tabular-nums">
                          {fmtNum(row.formasiCount)} titik formasi • Submit {fmtRatio(row.submitPct)}%
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-extrabold ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
                    <div className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] py-2 px-1.5">
                      <p className="text-[10px] font-bold text-[#49605a] dark:text-[#95ADA5]">Pelamar</p>
                      <p className="text-xs font-extrabold text-[#0D1F1B] dark:text-white mt-0.5">
                        {fmtNum(row.pelamar)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] py-2 px-1.5">
                      <p className="text-[10px] font-bold text-[#49605a] dark:text-[#95ADA5]">Submit</p>
                      <p className="text-xs font-extrabold text-[#117560] dark:text-[#5EEAD4] mt-0.5">
                        {fmtNum(row.submit)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] py-2 px-1.5">
                      <p className="text-[10px] font-bold text-[#49605a] dark:text-[#95ADA5]">Kuota</p>
                      <p className="text-xs font-extrabold text-[#0D1F1B] dark:text-white mt-0.5">
                        {fmtNum(row.kebutuhan)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-bold text-[#2d423c] dark:text-[#C3D2C8] tabular-nums">
                      Rasio: <strong>{fmtRatio(row.pelamarPerKuota)}</strong> pelamar / kursi
                    </span>
                    {onSelectInstansi ? (
                      <button
                        type="button"
                        onClick={() => onSelectInstansi(row.name)}
                        className={`inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl text-xs font-extrabold transition-colors shrink-0 ${
                          isSelected
                            ? "bg-[#0a1f1b] dark:bg-[#5EEAD4] text-white dark:text-[#0d1f1b]"
                            : "bg-[#117560] hover:bg-[#0A5042] text-white"
                        }`}
                      >
                        {isSelected ? "Sedang Difilter" : "Filter Formasi"}
                      </button>
                    ) : (
                      <Link
                        href={`/formasi?instansi=${encodeURIComponent(row.name)}`}
                        className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#117560] hover:bg-[#0A5042] text-white text-xs font-extrabold transition-colors shrink-0"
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
                <tr className="border-b border-[#DDE6E0] dark:border-[#223630] text-[11px] font-extrabold uppercase tracking-wide text-[#49605a] dark:text-[#95ADA5]">
                  <th className="py-2.5 pr-3 w-10">#</th>
                  <th className="py-2.5 px-2">Instansi (CASN Nasional 2026)</th>
                  <th className="py-2.5 px-2 text-right">Kuota</th>
                  <th className="py-2.5 px-2 text-right">Pelamar</th>
                  <th className="py-2.5 px-2 text-right">Submit</th>
                  <th className="py-2.5 px-2 text-right">Rasio / Kursi</th>
                  <th className="py-2.5 pl-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE6E0] dark:divide-[#223630]">
                {sortedRows.map((row, idx) => {
                  const isSelected = selectedInstansi === row.name;
                  const badge = getTightnessBadge(row.pelamarPerKuota);
                  return (
                    <tr
                      key={row.name}
                      className={
                        isSelected
                          ? "bg-[#E6F4F0]/70 dark:bg-[#102b25]/60"
                          : "hover:bg-[#F8FAF9] dark:hover:bg-[#0D1F1B]/60 transition-colors"
                      }
                    >
                      <td className="py-3 pr-3 font-extrabold tabular-nums text-[#117560] dark:text-[#5EEAD4]">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <InstansiLogo name={row.name} size="xs" />
                          <div className="min-w-0">
                            <p className="font-bold text-[#0D1F1B] dark:text-white leading-snug">
                              {row.bknLabel}
                            </p>
                            <p className="text-[11px] text-[#49605a] dark:text-[#95ADA5] tabular-nums">
                              {fmtNum(row.formasiCount)} titik formasi • Submit {fmtRatio(row.submitPct)}%
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-right font-bold tabular-nums whitespace-nowrap text-[#0D1F1B] dark:text-slate-100">
                        {fmtNum(row.kebutuhan)}
                      </td>
                      <td className="py-3 px-2 text-right font-extrabold tabular-nums whitespace-nowrap text-[#0D1F1B] dark:text-white">
                        {fmtNum(row.pelamar)}
                      </td>
                      <td className="py-3 px-2 text-right font-extrabold tabular-nums whitespace-nowrap text-[#117560] dark:text-[#5EEAD4]">
                        {fmtNum(row.submit)}
                      </td>
                      <td className="py-3 px-2 text-right whitespace-nowrap">
                        <div className="inline-flex flex-col items-end gap-0.5">
                          <span className="text-xs font-extrabold tabular-nums text-[#0D1F1B] dark:text-white">
                            {fmtRatio(row.pelamarPerKuota)} : 1
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${badge.className}`}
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
                            className={`inline-flex items-center justify-center min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-colors ${
                              isSelected
                                ? "bg-[#0a1f1b] dark:bg-[#5EEAD4] text-white dark:text-[#0d1f1b]"
                                : "bg-[#E6F4F0] dark:bg-[#182723] hover:bg-[#117560] text-[#0A5042] dark:text-[#5EEAD4] hover:text-white dark:hover:text-white"
                            }`}
                          >
                            {isSelected ? "Aktif" : "Filter"}
                          </button>
                        ) : (
                          <Link
                            href={`/formasi?instansi=${encodeURIComponent(row.name)}`}
                            className="inline-flex items-center justify-center min-h-[38px] px-3.5 rounded-lg bg-[#E6F4F0] dark:bg-[#182723] hover:bg-[#117560] text-[#0A5042] dark:text-[#5EEAD4] hover:text-white text-xs font-bold transition-colors"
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

          <p className="text-[11px] text-[#49605a] dark:text-[#95ADA5] pt-2 border-t border-[#DDE6E0] dark:border-[#223630]">
            Sumber: {BKN_PELAMAR_2026_TOTALS.source}, data hingga {BKN_PELAMAR_2026_TOTALS.asOf}.
            Angka pelamar &amp; submit merupakan rekap agregat tingkat instansi (bukan per titik jabatan).
          </p>
        </div>
      )}
    </section>
  );
}
