"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { IconArrowRight, IconClock } from "@/components/Icons";

export interface HeatmapQuestionEntry {
  number: number; // 1-based exam order number
  questionId: string;
  subtestCode: string;
  topicName: string;
  timeSpentSec: number;
  earned: number;
  maxWeight: number;
  answered: boolean;
}

interface ExamTimeHeatmapCardProps {
  attemptId: string;
  idealSecPerQuestion: number;
  entries: HeatmapQuestionEntry[];
}

function formatSecShort(sec: number): string {
  if (sec <= 0) return "0d";
  if (sec < 60) return `${sec}d`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${String(s).padStart(2, "0")}d`;
}

function getBucket(sec: number): {
  id: "none" | "fast" | "ideal" | "slow" | "drain";
  label: string;
  tileCls: string;
} {
  if (sec <= 0) {
    return {
      id: "none",
      label: "Tidak tercatat",
      tileCls:
        "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA] border-[#E5E3DB] dark:border-[#25302C]",
    };
  }
  if (sec <= 45) {
    return {
      id: "fast",
      label: "Cepat (<= 45d)",
      tileCls:
        "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700",
    };
  }
  if (sec <= 75) {
    return {
      id: "ideal",
      label: "Ideal (46-75d)",
      tileCls:
        "bg-sky-100 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 border-sky-300 dark:border-sky-700",
    };
  }
  if (sec <= 120) {
    return {
      id: "slow",
      label: "Lambat (76-120d)",
      tileCls:
        "bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700",
    };
  }
  return {
    id: "drain",
    label: "Penguras Waktu (> 120d)",
    tileCls:
      "bg-rose-100 dark:bg-rose-950/65 text-rose-900 dark:text-rose-200 border-rose-300 dark:border-rose-700",
  };
}

export function ExamTimeHeatmapCard({
  attemptId,
  idealSecPerQuestion,
  entries,
}: ExamTimeHeatmapCardProps) {
  const [selectedNum, setSelectedNum] = useState<number | null>(null);
  const [subtestFilter, setSubtestFilter] = useState<string>("ALL");

  const trackedEntries = useMemo(
    () => entries.filter((e) => e.timeSpentSec > 0),
    [entries]
  );

  const subtestSummary = useMemo(() => {
    const map = new Map<string, { code: string; totalSec: number; trackedCount: number; totalCount: number }>();
    for (const e of entries) {
      const cur = map.get(e.subtestCode) ?? {
        code: e.subtestCode,
        totalSec: 0,
        trackedCount: 0,
        totalCount: 0,
      };
      cur.totalCount += 1;
      if (e.timeSpentSec > 0) {
        cur.totalSec += e.timeSpentSec;
        cur.trackedCount += 1;
      }
      map.set(e.subtestCode, cur);
    }
    return Array.from(map.values()).map((s) => ({
      ...s,
      avgSec: s.trackedCount > 0 ? Math.round(s.totalSec / s.trackedCount) : 0,
    }));
  }, [entries]);

  const topDrainers = useMemo(() => {
    return [...trackedEntries]
      .sort((a, b) => b.timeSpentSec - a.timeSpentSec)
      .slice(0, 5);
  }, [trackedEntries]);

  const visibleEntries = useMemo(() => {
    if (subtestFilter === "ALL") return entries;
    return entries.filter((e) => e.subtestCode === subtestFilter);
  }, [entries, subtestFilter]);

  const selectedEntry =
    entries.find((e) => e.number === selectedNum) ?? topDrainers[0] ?? null;

  if (trackedEntries.length === 0) {
    return (
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-2">
        <h3 className="text-base font-bold flex items-center gap-2 text-[#101A17] dark:text-[#F2F7F4]">
          <IconClock className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4]" />
          <span>Heatmap Manajemen Waktu per Nomor</span>
        </h3>
        <p className="text-xs sm:text-sm text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
          Data durasi detik per nomor belum tercatat pada percobaan ini. Mulai simulasi CAT baru
          untuk melihat peta kecepatan tiap soal dan 5 soal penguras waktu terbesar.
        </p>
      </section>
    );
  }

  return (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-base font-extrabold flex items-center gap-2 text-[#101A17] dark:text-[#F2F7F4]">
            <IconClock className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
            <span>Heatmap Manajemen Waktu per Nomor</span>
          </h3>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
            Patokan ideal paket ini: sekitar{" "}
            <strong className="font-mono text-[#101A17] dark:text-[#F2F7F4]">
              {idealSecPerQuestion} detik/soal
            </strong>
            . Klik nomor mana saja untuk memeriksa durasi &amp; skornya.
          </p>
        </div>

        {/* Subtest filter pills */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter subtes heatmap">
          <button
            type="button"
            onClick={() => setSubtestFilter("ALL")}
            className={`min-h-[34px] px-2.5 rounded-lg text-xs font-bold transition-colors ${
              subtestFilter === "ALL"
                ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#354540] dark:text-[#C5D3CD]"
            }`}
          >
            Semua ({entries.length})
          </button>
          {subtestSummary.map((s) => (
            <button
              key={s.code}
              type="button"
              onClick={() => setSubtestFilter(s.code)}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-bold transition-colors ${
                subtestFilter === s.code
                  ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                  : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#354540] dark:text-[#C5D3CD]"
              }`}
            >
              {s.code} ({s.avgSec}d)
            </button>
          ))}
        </div>
      </div>

      {/* Subtest Pace Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {subtestSummary.map((s) => {
          const isOver = s.avgSec > idealSecPerQuestion + 12;
          return (
            <div
              key={s.code}
              className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                  {s.code}
                </span>
                <span
                  className={`text-[10px] font-bold ${
                    isOver
                      ? "text-rose-700 dark:text-rose-300"
                      : "text-emerald-700 dark:text-emerald-300"
                  }`}
                >
                  {isOver ? "Agak lambat" : "Terkendali"}
                </span>
              </div>
              <p className="font-editorial text-xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                {s.avgSec} dtk
                <span className="text-xs font-sans font-normal text-[#525E59] dark:text-[#9FB2AA]">
                  /soal
                </span>
              </p>
              <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                Total {formatSecShort(s.totalSec)} ({s.trackedCount}/{s.totalCount} soal)
              </p>
            </div>
          );
        })}
      </div>

      {/* Color Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-[#3B4A45] dark:text-[#B3C3BC]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-emerald-200 dark:bg-emerald-900 border border-emerald-400" aria-hidden="true" />
          Cepat (&lt;= 45d)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-sky-200 dark:bg-sky-900 border border-sky-400" aria-hidden="true" />
          Ideal (46-75d)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-amber-200 dark:bg-amber-900 border border-amber-400" aria-hidden="true" />
          Lambat (76-120d)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-rose-200 dark:bg-rose-900 border border-rose-400" aria-hidden="true" />
          Penguras Waktu (&gt; 120d)
        </span>
      </div>

      {/* Interactive Tile Heatmap */}
      <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-11 lg:grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5">
        {visibleEntries.map((item) => {
          const bucket = getBucket(item.timeSpentSec);
          const isSelected = selectedEntry?.number === item.number;
          return (
            <button
              key={item.questionId}
              type="button"
              onClick={() => setSelectedNum(item.number)}
              title={`Nomor ${item.number} (${item.subtestCode}): ${formatSecShort(item.timeSpentSec)}`}
              aria-label={`Nomor ${item.number}, ${item.subtestCode}, durasi ${item.timeSpentSec} detik`}
              className={`h-9 rounded-lg border font-mono text-[11px] font-bold tabular-nums flex items-center justify-center transition-transform ${
                bucket.tileCls
              } ${isSelected ? "ring-2 ring-[#101A17] dark:ring-white scale-105" : ""}`}
            >
              {item.number}
            </button>
          );
        })}
      </div>

      {/* Selected Tile Inspector + Top 5 Time Drainers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
        {selectedEntry && (
          <div className="lg:col-span-5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-extrabold text-[#0F6855] dark:text-[#7FD9C8]">
                  Nomor #{selectedEntry.number} • {selectedEntry.subtestCode}
                </span>
                <span className="font-mono text-xs font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                  {formatSecShort(selectedEntry.timeSpentSec)}
                </span>
              </div>
              <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                {selectedEntry.topicName}
              </p>
              <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC]">
                Status: {getBucket(selectedEntry.timeSpentSec).label} • Skor:{" "}
                <strong className="font-mono">
                  {selectedEntry.earned}/{selectedEntry.maxWeight}
                </strong>
                {!selectedEntry.answered ? " (Kosong)" : ""}
              </p>
            </div>
            <Link
              href={`/history/${attemptId}/review?q=${selectedEntry.number}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
            >
              <span>Buka Pembahasan Nomor #{selectedEntry.number}</span>
              <IconArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        <div className="lg:col-span-7 space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
            5 Soal Penguras Waktu Terbesar
          </p>
          <ul className="space-y-1.5">
            {topDrainers.map((item) => (
              <li
                key={item.questionId}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-3.5 py-2 text-xs"
              >
                <div className="min-w-0 flex items-center gap-2">
                  <span className="font-mono font-bold text-[#0F6855] dark:text-[#7FD9C8] shrink-0">
                    #{item.number}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] font-mono text-[10px] font-bold shrink-0">
                    {item.subtestCode}
                  </span>
                  <span className="truncate text-[#24322D] dark:text-[#D8E2DD] font-medium">
                    {item.topicName}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    className={`font-mono font-bold tabular-nums ${
                      item.timeSpentSec > 120
                        ? "text-rose-700 dark:text-rose-300"
                        : "text-amber-800 dark:text-amber-300"
                    }`}
                  >
                    {formatSecShort(item.timeSpentSec)}
                  </span>
                  <span className="font-mono text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                    {item.earned}/{item.maxWeight}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
