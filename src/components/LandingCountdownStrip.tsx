"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { CasnNasionalSchedule } from "@/lib/bkn-tahapan";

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
}: {
  schedule: CasnNasionalSchedule | null;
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

  if (!schedule || !info || !info.primary) return null;

  const { days, hours, minutes, seconds } = info.primary.diff;
  const compactTimer = `${days}h ${String(hours).padStart(2, "0")}:${String(minutes).padStart(
    2,
    "0"
  )}:${String(seconds).padStart(2, "0")}`;

  return (
    <div
      role="region"
      aria-label="Hitung mundur resmi CASN Nasional 2026"
      className="w-full bg-[#F3F2EC] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]"
    >
      <div className="max-w-[1440px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-14">
        {/* Mobile & Small Tablet: Northline-style compact single-row ticker */}
        <Link
          href="/jadwal"
          className="flex lg:hidden items-center justify-between gap-2 min-h-[46px] py-2"
        >
          <div className="min-w-0 flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#0F6855] dark:text-[#6EE0CC] shrink-0">
              {info.skdDays !== null ? `H-${info.skdDays} SKD` : "BKN 2026"}
            </span>
            <span aria-hidden="true" className="text-[#C6C2B5] dark:text-[#3A4A44]">
              •
            </span>
            <p className="text-xs font-medium text-[#24322D] dark:text-[#D8E2DD] truncate">
              {info.primary.mode === "CLOSING"
                ? `Sisa Waktu ${info.primary.nama}`
                : `Menuju ${info.primary.nama}`}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-xs font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
              {compactTimer}
            </span>
            <span className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Jadwal
            </span>
          </div>
        </Link>

        {/* Desktop: Northline-inspired quiet tabular ticker */}
        <div className="hidden lg:flex items-center justify-between gap-4 py-2 text-xs">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#525E59] dark:text-[#9FB2AA] font-semibold shrink-0">
              Live BKN • CASN 2026
            </span>
            <p className="font-semibold text-[#101A17] dark:text-[#F2F7F4] truncate">
              {info.primary.mode === "CLOSING"
                ? `Sisa Waktu ${info.primary.nama} Serentak`
                : `Menuju ${info.primary.nama}`}
              <span className="font-normal text-[#525E59] dark:text-[#9FB2AA] ml-1.5">
                ({info.primary.dateLabel})
              </span>
            </p>
            {info.skdDays !== null && (
              <span className="px-2 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] font-semibold tabular-nums shrink-0">
                H-{info.skdDays} SKD ({formatShortDate(info.skdStartIso || "")})
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 tabular-nums divide-x divide-[#E5E3DB] dark:divide-[#25302C]">
              {[
                { val: days, lbl: "Hari" },
                { val: hours, lbl: "Jam" },
                { val: minutes, lbl: "Mnt" },
                { val: seconds, lbl: "Dtk" },
              ].map((b, idx) => (
                <div
                  key={b.lbl}
                  className={idx === 0 ? "flex items-baseline gap-1" : "pl-2 flex items-baseline gap-1"}
                >
                  <span className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    {String(b.val).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">{b.lbl}</span>
                </div>
              ))}
            </div>

            <Link
              href="/jadwal"
              className="inline-flex items-center justify-center min-h-[34px] px-3 rounded-lg bg-white dark:bg-[#1B2320] hover:bg-[#FAF9F5] dark:hover:bg-[#24302C] border border-[#DDDAD0] dark:border-[#25302C] text-[#0F6855] dark:text-[#6EE0CC] font-semibold transition-colors whitespace-nowrap"
            >
              Lihat jadwal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
