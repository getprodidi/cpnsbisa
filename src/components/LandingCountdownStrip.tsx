"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { CasnNasionalSchedule } from "@/lib/bkn-tahapan";

export interface LandingBknTickerData {
  totalPelamar: number;
  totalSubmit: number;
  submitPct: number;
  totalKuota: number;
  instansiCount: number;
  shortAsOf: string;
  tightest: { shortName: string; ratio: number };
  loosest: { shortName: string; ratio: number };
}

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

function formatIdRatio(val: number): string {
  return `${val.toFixed(1).replace(".", ",")}:1`;
}

function splitDiff(ms: number) {
  const safe = Math.max(0, ms);
  const totalSec = Math.floor(safe / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

export function LandingCountdownStrip({
  schedule,
  bknTicker,
}: {
  schedule: CasnNasionalSchedule | null;
  bknTicker?: LandingBknTickerData | null;
}) {
  const [nowMs, setNowMs] = useState<number>(schedule?.fetchedAt ?? 0);

  useEffect(() => {
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const info = useMemo(() => {
    if (!schedule || schedule.tahapan.length === 0) return null;

    const stages = schedule.tahapan.map((st) => {
      const startMs = new Date(st.tanggalMulaiIso).getTime();
      const endMs = new Date(st.tanggalAkhirIso).getTime();
      const status = nowMs < startMs ? "UPCOMING" : nowMs <= endMs ? "ACTIVE" : "DONE";
      return { ...st, startMs, endMs, status };
    });

    const activeList = stages.filter((s) => s.status === "ACTIVE");
    const activePendaftaran = activeList.find((s) =>
      s.nama.toLowerCase().includes("pendaftaran")
    );
    const activeStage = activePendaftaran || activeList[0] || null;
    const nextUpcoming = stages.find((s) => s.status === "UPCOMING") || null;

    const primary = activeStage
      ? {
          mode: "CLOSING" as const,
          nama: activeStage.nama,
          dateLabel: `Ditutup ${formatShortDate(activeStage.tanggalAkhirIso)}`,
          diff: splitDiff(activeStage.endMs - nowMs),
        }
      : nextUpcoming
        ? {
            mode: "OPENING" as const,
            nama: nextUpcoming.nama,
            dateLabel: `Mulai ${formatShortDate(nextUpcoming.tanggalMulaiIso)}`,
            diff: splitDiff(nextUpcoming.startMs - nowMs),
          }
        : null;

    const skd = stages.find(
      (s) => s.nama.toLowerCase().includes("pelaksanaan skd") && s.status === "UPCOMING"
    );
    const skdDays = skd ? Math.max(0, Math.ceil((skd.startMs - nowMs) / 86400000)) : null;

    return { primary, skdDays, skdStartIso: skd?.tanggalMulaiIso ?? null };
  }, [schedule, nowMs]);

  if (!bknTicker && (!schedule || !info || !info.primary)) return null;

  const compactTimer = info?.primary
    ? `${info.primary.diff.days}h ${String(info.primary.diff.hours).padStart(2, "0")}:${String(
        info.primary.diff.minutes
      ).padStart(2, "0")}:${String(info.primary.diff.seconds).padStart(2, "0")}`
    : null;

  return (
    <div
      role="region"
      aria-label="Indeks live data BKN dan hitung mundur CASN Nasional 2026"
      className="w-full bg-[#F4F3EC] dark:bg-[#0F1513] border-b border-[#E5E3DB] dark:border-[#222D29]"
    >
      <div className="max-w-[1440px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-14">
        {/* Mobile & Tablet (< lg): compact two-sided ticker bar with zero horizontal overflow */}
        <div className="flex lg:hidden items-center justify-between gap-2 min-h-[44px] py-1.5 text-xs">
          {bknTicker ? (
            <Link
              href="/statistik-formasi"
              className="min-w-0 flex items-center gap-1.5 text-[#101A17] dark:text-[#F2F7F4] truncate"
            >
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA] shrink-0">
                BKN
              </span>
              <span className="font-bold tabular-nums shrink-0">
                {bknTicker.totalPelamar.toLocaleString("id-ID")}
              </span>
              <span aria-hidden="true" className="text-[#C6C2B5] dark:text-[#3A4A44]">
                •
              </span>
              <span className="font-mono text-[11px] font-bold text-[#B91C1C] dark:text-[#FCA5A5] truncate">
                {bknTicker.tightest.shortName} {formatIdRatio(bknTicker.tightest.ratio)}
              </span>
            </Link>
          ) : (
            <Link
              href="/jadwal"
              className="min-w-0 font-semibold text-[#24322D] dark:text-[#D8E2DD] truncate"
            >
              CASN Nasional 2026
            </Link>
          )}

          <Link
            href="/jadwal"
            className="flex items-center gap-1.5 shrink-0 font-mono text-[11px] tabular-nums"
          >
            {info?.skdDays !== null && info?.skdDays !== undefined && (
              <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                H-{info.skdDays} SKD
              </span>
            )}
            {compactTimer && (
              <span className="font-bold text-[#101A17] dark:text-[#F2F7F4]">{compactTimer}</span>
            )}
          </Link>
        </div>

        {/* Desktop (lg+): quiet editorial tabular index strip */}
        <div className="hidden lg:flex items-center justify-between gap-4 py-2 text-[11.5px] tabular-nums">
          <div className="flex items-center min-w-0 divide-x divide-[#DDDAD0] dark:divide-[#25302C]">
            {bknTicker && (
              <>
                <Link
                  href="/statistik-formasi"
                  className="pr-4 flex items-baseline gap-1.5 hover:opacity-80 transition-opacity whitespace-nowrap"
                >
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                    PELAMAR BKN
                  </span>
                  <span className="font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    {bknTicker.totalPelamar.toLocaleString("id-ID")}
                  </span>
                  <span className="text-[11px] font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                    {bknTicker.submitPct.toFixed(1).replace(".", ",")}% submit
                  </span>
                </Link>

                <Link
                  href="/statistik-formasi"
                  className="px-4 flex items-baseline gap-1.5 hover:opacity-80 transition-opacity whitespace-nowrap"
                >
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                    TERKETAT
                  </span>
                  <span className="font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    {bknTicker.tightest.shortName}
                  </span>
                  <span className="font-mono font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                    {formatIdRatio(bknTicker.tightest.ratio)}
                  </span>
                </Link>

                <Link
                  href="/statistik-formasi"
                  className="px-4 flex items-baseline gap-1.5 hover:opacity-80 transition-opacity whitespace-nowrap"
                >
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                    TERLONGGAR
                  </span>
                  <span className="font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    {bknTicker.loosest.shortName}
                  </span>
                  <span className="font-mono font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                    {formatIdRatio(bknTicker.loosest.ratio)}
                  </span>
                </Link>

                <Link
                  href="/formasi"
                  className="hidden xl:flex px-4 items-baseline gap-1.5 hover:opacity-80 transition-opacity whitespace-nowrap"
                >
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                    KUOTA
                  </span>
                  <span className="font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    {bknTicker.totalKuota.toLocaleString("id-ID")}
                  </span>
                  <span className="text-[#525E59] dark:text-[#9FB2AA]">
                    ({bknTicker.instansiCount} instansi)
                  </span>
                </Link>
              </>
            )}

            {info?.primary && (
              <Link
                href="/jadwal"
                className={`${bknTicker ? "pl-4" : ""} flex items-center gap-1.5 hover:opacity-80 transition-opacity whitespace-nowrap`}
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#117560] dark:bg-[#5EEAD4] shrink-0"
                />
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                  {info.skdDays !== null ? `H-${info.skdDays} SKD` : "CASN 2026"}
                </span>
                <span className="font-mono font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  {compactTimer}
                </span>
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {bknTicker && (
              <span className="hidden 2xl:inline font-mono text-[10.5px] text-[#525E59] dark:text-[#9FB2AA]">
                Data {bknTicker.shortAsOf}
              </span>
            )}
            <Link
              href="/statistik-formasi"
              className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline whitespace-nowrap"
            >
              Peta 23 instansi &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
