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

  return (
    <div
      role="region"
      aria-label="Hitung mundur resmi CASN Nasional 2026"
      className="mb-2.5 sm:mb-3 rounded-2xl sm:rounded-[20px] bg-[#121728] text-white border border-[#1E293B] px-4 sm:px-6 py-2.5 sm:py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-xs"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0">
        <span className="px-2.5 py-0.5 rounded-full bg-[#D9FA4D] text-[#111318] text-[11px] font-extrabold shrink-0">
          LIVE BKN • CASN 2026
        </span>
        <p className="text-xs sm:text-sm font-extrabold text-white leading-snug">
          {info.primary.mode === "CLOSING"
            ? `Sisa Waktu ${info.primary.nama} Serentak`
            : `Menuju ${info.primary.nama}`}
          <span className="font-medium text-slate-300 ml-1.5 hidden sm:inline">
            ({info.primary.dateLabel})
          </span>
        </p>
        {info.skdDays !== null && (
          <span className="px-2.5 py-0.5 rounded-full bg-[#1D5CE5] text-white text-[11px] font-extrabold tabular-nums shrink-0">
            H-{info.skdDays} SKD ({formatShortDate(info.skdStartIso || "")})
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5 sm:gap-3 shrink-0">
        <div className="flex items-center gap-1.5">
          {[
            { val: info.primary.diff.days, lbl: "Hari" },
            { val: info.primary.diff.hours, lbl: "Jam" },
            { val: info.primary.diff.minutes, lbl: "Mnt" },
            { val: info.primary.diff.seconds, lbl: "Dtk" },
          ].map((b) => (
            <div
              key={b.lbl}
              className="rounded-lg bg-white/10 border border-white/15 px-2.5 py-1 flex items-baseline gap-1"
            >
              <span className="text-sm sm:text-base font-extrabold tabular-nums text-[#D9FA4D]">
                {String(b.val).padStart(2, "0")}
              </span>
              <span className="text-[10px] font-bold text-slate-300">{b.lbl}</span>
            </div>
          ))}
        </div>

        <Link
          href="/jadwal"
          className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[#D9FA4D] hover:bg-[#C8F03A] text-[#111318] text-xs font-extrabold transition-colors whitespace-nowrap"
        >
          Lihat Jadwal
        </Link>
      </div>
    </div>
  );
}
