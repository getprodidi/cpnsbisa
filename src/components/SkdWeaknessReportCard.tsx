"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { TopicRadarChart, type RadarTopicPoint } from "@/components/TopicRadarChart";

export interface WeaknessTopicEntry {
  topicId: string;
  topicName: string;
  subtestCode: string;
  earned: number;
  max: number;
  lostPoints: number;
  count: number;
  pct: number;
  avgSec: number | null;
  materialSlug: string | null;
  materialTitle: string | null;
  materialReadMin: number | null;
}

interface SkdWeaknessReportCardProps {
  topics: WeaknessTopicEntry[];
  idealSecPerQuestion: number;
  wrongQuestionCount: number;
}

function buildBalancedRadarPoints(list: WeaknessTopicEntry[]): RadarTopicPoint[] {
  if (list.length <= 6) {
    return list.map((t) => ({
      topicId: t.topicId,
      label: t.topicName,
      subtestCode: t.subtestCode,
      pct: t.pct,
      count: t.count,
    }));
  }
  // Pick 4 weakest + 2 strongest so the polygon clearly highlights gaps against strengths
  const weakest = list.slice(0, 4);
  const strongest = list.slice(-2);
  const combined = [...weakest, ...strongest];
  return combined.map((t) => ({
    topicId: t.topicId,
    label: t.topicName,
    subtestCode: t.subtestCode,
    pct: t.pct,
    count: t.count,
  }));
}

export function SkdWeaknessReportCard({
  topics,
  idealSecPerQuestion,
  wrongQuestionCount,
}: SkdWeaknessReportCardProps) {
  const [activeSubtest, setActiveSubtest] = useState<string>("ALL");

  const subtestCodes = useMemo(() => {
    const order = ["TWK", "TIU", "TKP"];
    const found = Array.from(new Set(topics.map((t) => t.subtestCode)));
    return found.sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });
  }, [topics]);

  const filteredTopics = useMemo(() => {
    if (activeSubtest === "ALL") return topics;
    return topics.filter((t) => t.subtestCode === activeSubtest);
  }, [topics, activeSubtest]);

  // Top 3 biggest point leaks (prioritizing highest lostPoints, then lowest pct)
  const topPointLeaks = useMemo(() => {
    return [...filteredTopics]
      .filter((t) => t.lostPoints > 0)
      .sort((a, b) => b.lostPoints - a.lostPoints || a.pct - b.pct)
      .slice(0, 3);
  }, [filteredTopics]);

  const radarPoints = useMemo(() => buildBalancedRadarPoints(filteredTopics), [filteredTopics]);

  const totalLostPoints = useMemo(
    () => filteredTopics.reduce((sum, t) => sum + t.lostPoints, 0),
    [filteredTopics]
  );

  if (topics.length === 0) {
    return (
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6">
        <h3 className="text-base font-bold text-[#101A17] dark:text-[#F2F7F4]">
          Rapor Analisis Kelemahan Sub-Materi
        </h3>
        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
          Belum ada data topik pada percobaan ini untuk dianalisis.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="weakness-report-heading"
      className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-5"
    >
      {/* Header + Subtest Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
            Rapor Diagnostik per Sub-Materi
          </p>
          <h3
            id="weakness-report-heading"
            className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]"
          >
            Peta Kelemahan &amp; Kebocoran Poin
          </h3>
          <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            Memetakan penguasaan tiap sub-materi agar kamu fokus melatih topik yang paling banyak membuang poin.
          </p>
        </div>

        {subtestCodes.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter subtes rapor kelemahan">
            <button
              type="button"
              aria-pressed={activeSubtest === "ALL"}
              onClick={() => setActiveSubtest("ALL")}
              className={`inline-flex items-center justify-center min-h-[44px] sm:min-h-[36px] px-3.5 rounded-xl text-xs font-bold border transition-colors ${
                activeSubtest === "ALL"
                  ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                  : "bg-[#FAF9F5] dark:bg-[#192220] text-[#3B4A45] dark:text-[#C4D3CC] border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560]"
              }`}
            >
              Semua ({topics.length})
            </button>
            {subtestCodes.map((code) => {
              const count = topics.filter((t) => t.subtestCode === code).length;
              const active = activeSubtest === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveSubtest(code)}
                  className={`inline-flex items-center justify-center min-h-[44px] sm:min-h-[36px] px-3.5 rounded-xl text-xs font-bold border transition-colors ${
                    active
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                      : "bg-[#FAF9F5] dark:bg-[#192220] text-[#3B4A45] dark:text-[#C4D3CC] border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560]"
                  }`}
                >
                  {code} ({count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Diagnostic Split: SVG Radar Chart + Top 3 Point Leaks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Radar Penguasaan {activeSubtest === "ALL" ? "Sub-Materi" : activeSubtest}
            </p>
            <span className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
              -{totalLostPoints} poin hilang
            </span>
          </div>
          <TopicRadarChart topics={radarPoints} />
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Prioritas Perbaikan (Topik Paling Bocor Poin)
            </h4>
            <span className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
              Urut poin hilang terbesar
            </span>
          </div>

          {topPointLeaks.length === 0 ? (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/60 p-4 text-sm font-semibold text-emerald-900 dark:text-emerald-200">
              Skor penuh pada seluruh topik {activeSubtest === "ALL" ? "di percobaan ini" : activeSubtest}. Pertahankan konsistensi kecepatan menjawabmu.
            </div>
          ) : (
            <div className="space-y-2.5">
              {topPointLeaks.map((item, idx) => {
                const isSlow = item.avgSec !== null && item.avgSec > idealSecPerQuestion;
                return (
                  <div
                    key={item.topicId}
                    className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 sm:p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 text-[11px] font-extrabold tabular-nums">
                            Prioritas #{idx + 1}
                          </span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-bold">
                            {item.subtestCode}
                          </span>
                          {item.avgSec !== null && (
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${
                                isSlow
                                  ? "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300"
                                  : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA]"
                              }`}
                            >
                              {item.avgSec}d/soal{isSlow ? " (lambat)" : ""}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                          {item.topicName}
                        </p>
                      </div>

                      <div className="text-right tabular-nums shrink-0">
                        <p className="text-sm font-extrabold text-rose-700 dark:text-rose-400">
                          -{item.lostPoints} poin
                        </p>
                        <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                          {item.pct}% ({item.earned}/{item.max})
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/drill/custom?subtest=${encodeURIComponent(item.subtestCode)}&topicId=${encodeURIComponent(item.topicId)}&count=10`}
                        className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[38px] px-3.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors"
                      >
                        Latih 10 Soal Topik Ini
                      </Link>
                      {item.materialSlug && (
                        <Link
                          href={`/kisi-kisi/${item.materialSlug}`}
                          className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[38px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
                        >
                          Baca Modul{item.materialReadMin ? ` (${item.materialReadMin} mnt)` : ""}
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Detailed Topic Mastery Breakdown */}
      <div className="pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Rincian Penguasaan Semua Sub-Materi ({filteredTopics.length} topik)
          </h4>
          <span className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
            Diurutkan dari persentase terendah
          </span>
        </div>

        <div className="space-y-3">
          {filteredTopics.map((t) => (
            <div key={t.topicId} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between text-sm gap-2">
                <div className="min-w-0 flex items-center flex-wrap gap-x-2 gap-y-0.5">
                  <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                    {t.subtestCode}
                  </span>
                  <span className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                    {t.topicName}
                  </span>
                  <span className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                    ({t.count} soal{t.avgSec !== null ? ` • ${t.avgSec}d/soal` : ""})
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0 tabular-nums">
                  <span className="font-bold text-xs sm:text-sm">
                    {t.pct}% ({t.earned}/{t.max})
                  </span>
                  <Link
                    href={`/drill/custom?subtest=${encodeURIComponent(t.subtestCode)}&topicId=${encodeURIComponent(t.topicId)}&count=10`}
                    className="inline-flex items-center justify-center min-h-[36px] px-2.5 rounded-lg bg-[#FAF9F5] dark:bg-[#192220] border border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560] text-[11px] font-bold text-[#0F6855] dark:text-[#6EE0CC] transition-colors"
                  >
                    Latih
                  </Link>
                </div>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    t.pct >= 75
                      ? "bg-[#15803D] dark:bg-[#4ADE80]"
                      : t.pct >= 50
                        ? "bg-amber-500"
                        : "bg-[#B91C1C] dark:bg-[#F87171]"
                  }`}
                  style={{ width: `${t.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Recovery Action Bar */}
      <div className="pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
          {wrongQuestionCount > 0
            ? `Ada ${wrongQuestionCount} soal di percobaan ini yang belum mencapai skor maksimal. Ulangi di mode Smart Spaced Repetition.`
            : "Seluruh soal pada percobaan ini sudah mencapai skor maksimal."}
        </p>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {wrongQuestionCount > 0 && (
            <Link
              href="/drill/wrong"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors"
            >
              Latih Soal Salah ({wrongQuestionCount})
            </Link>
          )}
          <Link
            href="/progress"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
          >
            Lihat Radar Kumulatif
          </Link>
        </div>
      </div>
    </section>
  );
}
