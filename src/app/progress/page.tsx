import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { IconAward, IconBook, IconClock, IconDownload, IconShield } from "@/components/Icons";
import { TopicRadarChart } from "@/components/TopicRadarChart";
import { computeStreak, SubtestScoreMap } from "@/lib/scoring";
import { buildCertificateNo } from "@/lib/certificate";

export const dynamic = "force-dynamic";

export default async function ProgressPage() {
  const user = await requireUser();

  const [attempts, answers, activities, publishedMaterials, completedMaterials] = await Promise.all([
    prisma.examAttempt.findMany({
      where: { userId: user.id },
      include: { package: { select: { title: true, type: true } } },
      orderBy: { startedAt: "desc" },
    }),
    prisma.attemptAnswer.findMany({
      where: {
        attempt: { userId: user.id, status: "SUBMITTED" },
      },
      include: {
        selectedOption: { select: { scoreWeight: true } },
        question: {
          include: {
            topic: { include: { subtest: true } },
            options: { select: { scoreWeight: true } },
          },
        },
      },
    }),
    prisma.studyActivity.findMany({
      where: { userId: user.id },
      orderBy: { activityDate: "desc" },
      take: 30,
    }),
    prisma.studyMaterial.findMany({
      where: { isPublished: true },
      select: {
        id: true,
        slug: true,
        title: true,
        summary: true,
        estimatedReadMin: true,
        topicId: true,
        topic: { select: { name: true, subtest: { select: { code: true } } } },
      },
      orderBy: { orderNumber: "asc" },
    }),
    prisma.userMaterialProgress.findMany({
      where: { userId: user.id, isCompleted: true },
      select: { materialId: true },
    }),
  ]);

  const completedMaterialSet = new Set(completedMaterials.map((m) => m.materialId));

  const streakDays = computeStreak(activities.map((a) => a.activityDate));
  const activeDays30 = activities.length;

  const topicMap = new Map<
    string,
    {
      topicId: string;
      topicName: string;
      subtestCode: string;
      earned: number;
      max: number;
      count: number;
      totalSec: number;
      timedCount: number;
    }
  >();
  let overallSecSum = 0;
  let overallTimedCount = 0;

  for (const ans of answers) {
    const t = ans.question.topic;
    const entry = topicMap.get(t.id) || {
      topicId: t.id,
      topicName: t.name,
      subtestCode: t.subtest.code,
      earned: 0,
      max: 0,
      count: 0,
      totalSec: 0,
      timedCount: 0,
    };
    const maxW = Math.max(...ans.question.options.map((o) => o.scoreWeight), 5);
    entry.earned += ans.selectedOption?.scoreWeight ?? 0;
    entry.max += maxW;
    entry.count += 1;
    if (ans.timeSpentSec > 0 && ans.timeSpentSec <= 600) {
      entry.totalSec += ans.timeSpentSec;
      entry.timedCount += 1;
      overallSecSum += ans.timeSpentSec;
      overallTimedCount += 1;
    }
    topicMap.set(t.id, entry);
  }

  const IDEAL_SEC_PER_Q = 54; // 100 menit / 110 soal SKD BKN
  const topicList = Array.from(topicMap.values())
    .map((t) => ({
      ...t,
      pct: Math.round((t.earned / Math.max(1, t.max)) * 100),
      avgSec: t.timedCount > 0 ? Math.round(t.totalSec / t.timedCount) : null,
    }))
    .sort((a, b) => a.pct - b.pct);

  const overallAvgSec =
    overallTimedCount > 0 ? Math.round(overallSecSum / overallTimedCount) : null;
  const weakestTopic = topicList[0] || null;
  const slowestTopic =
    topicList
      .filter((t) => t.avgSec !== null)
      .sort((a, b) => (b.avgSec ?? 0) - (a.avgSec ?? 0))[0] || null;

  const passedCertificates = attempts.filter(
    (att) => att.status === "SUBMITTED" && att.isPassed
  );

  // Build ordered reading recommendations based on weakest topics first (unread prioritized)
  const recommendedModules: Array<{
    materialId: string;
    slug: string;
    title: string;
    summary: string;
    estimatedReadMin: number;
    topicId: string;
    topicName: string;
    subtestCode: string;
    topicPct: number;
    topicCount: number;
    isCompleted: boolean;
  }> = [];
  const seenMaterialIds = new Set<string>();

  for (const weak of topicList) {
    if (recommendedModules.length >= 4) break;
    const exactMatches = publishedMaterials
      .filter((m) => m.topicId === weak.topicId && !seenMaterialIds.has(m.id))
      .sort(
        (a, b) =>
          Number(completedMaterialSet.has(a.id)) - Number(completedMaterialSet.has(b.id))
      );
    const chosen = exactMatches[0];
    if (chosen) {
      seenMaterialIds.add(chosen.id);
      recommendedModules.push({
        materialId: chosen.id,
        slug: chosen.slug,
        title: chosen.title,
        summary: chosen.summary,
        estimatedReadMin: chosen.estimatedReadMin,
        topicId: weak.topicId,
        topicName: weak.topicName,
        subtestCode: weak.subtestCode,
        topicPct: weak.pct,
        topicCount: weak.count,
        isCompleted: completedMaterialSet.has(chosen.id),
      });
    }
  }

  // Fill up to 4 with same-subtest unread modules for weak topics if exact topic had no dedicated module
  if (recommendedModules.length < 4 && topicList.length > 0) {
    for (const weak of topicList) {
      if (recommendedModules.length >= 4) break;
      const fallback = publishedMaterials.find(
        (m) =>
          m.topic.subtest.code === weak.subtestCode &&
          !seenMaterialIds.has(m.id) &&
          !completedMaterialSet.has(m.id)
      );
      if (fallback) {
        seenMaterialIds.add(fallback.id);
        recommendedModules.push({
          materialId: fallback.id,
          slug: fallback.slug,
          title: fallback.title,
          summary: fallback.summary,
          estimatedReadMin: fallback.estimatedReadMin,
          topicId: weak.topicId,
          topicName: fallback.topic.name,
          subtestCode: fallback.topic.subtest.code,
          topicPct: weak.pct,
          topicCount: weak.count,
          isCompleted: false,
        });
      }
    }
  }

  return (
    <AppShell user={user} mode="member" title="Progres & Riwayat Latihan">
      <div className="space-y-6">
        {/* Diagnosis Kelemahan & Kecepatan Jawab */}
        {topicList.length > 0 && (
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                  Diagnosis belajar otomatis
                </p>
                <h2 className="font-editorial text-lg sm:text-xl font-semibold mt-0.5">
                  Analisis Kecepatan Jawab &amp; Prioritas Kelemahan
                </h2>
                <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
                  Standar kecepatan SKD BKN: maksimal {IDEAL_SEC_PER_Q} detik/soal (110 soal dalam 100 menit).
                </p>
              </div>
              {weakestTopic && (
                <Link
                  href={`/drill/custom?subtest=${weakestTopic.subtestCode}&topicId=${weakestTopic.topicId}&timer=10`}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors shrink-0"
                >
                  Latih Kelemahanku Sekarang
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] p-4 space-y-1">
                <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] font-semibold">Streak Belajar Harian</p>
                <p className="font-editorial text-2xl font-semibold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                  {streakDays} Hari
                </p>
                <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] font-medium">
                  Aktif {activeDays30} hari dalam 30 hari terakhir
                </p>
              </div>

              <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] p-4 space-y-1">
                <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] font-semibold">Rata-rata Kecepatan Jawab</p>
                <p className="font-editorial text-2xl font-semibold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                  {overallAvgSec !== null ? `${overallAvgSec} dtk/soal` : "Belum tercatat"}
                </p>
                <p className="text-[11px] font-bold">
                  {overallAvgSec === null ? (
                    <span className="text-[#525E59] dark:text-[#9FB2AA]">Kerjakan tryout ber-timer untuk melacak kecepatan.</span>
                  ) : overallAvgSec <= IDEAL_SEC_PER_Q ? (
                    <span className="text-[#15803D] dark:text-[#4ADE80]">Cepat &amp; sesuai tempo BKN (&le; {IDEAL_SEC_PER_Q} dtk)</span>
                  ) : (
                    <span className="text-[#B45309] dark:text-amber-300">
                      +{overallAvgSec - IDEAL_SEC_PER_Q} dtk lebih lambat dari tempo ideal
                    </span>
                  )}
                </p>
              </div>

              {weakestTopic && (
                <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] p-4 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] font-semibold">Topik Paling Perlu Dikejar</p>
                    <p className="text-sm font-extrabold mt-1 text-[#101A17] dark:text-[#F2F7F4]">
                      {weakestTopic.subtestCode} • {weakestTopic.topicName}
                    </p>
                    <p className="text-xs text-[#B91C1C] dark:text-[#F87171] font-bold mt-0.5 tabular-nums">
                      Capaian {weakestTopic.pct}% ({weakestTopic.count} soal)
                    </p>
                  </div>
                  <Link
                    href={`/drill/custom?subtest=${weakestTopic.subtestCode}&topicId=${weakestTopic.topicId}`}
                    className="inline-flex items-center min-h-[44px] -my-2 text-xs font-bold text-[#0F6855] dark:text-[#5EEAD4] hover:underline"
                  >
                    Drill topik ini
                  </Link>
                </div>
              )}

              <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] p-4 flex flex-col justify-between gap-2">
                <div>
                  <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] font-semibold">Topik Paling Menyita Waktu</p>
                  {slowestTopic ? (
                    <>
                      <p className="text-sm font-extrabold mt-1 text-[#101A17] dark:text-[#F2F7F4]">
                        {slowestTopic.subtestCode} • {slowestTopic.topicName}
                      </p>
                      <p className="text-xs text-[#B45309] dark:text-amber-300 font-bold mt-0.5 tabular-nums">
                        Rata-rata {slowestTopic.avgSec} dtk/soal
                      </p>
                    </>
                  ) : (
                    <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] mt-1">
                      Mulai simulasi CAT untuk melihat topik mana yang paling menyita waktumu.
                    </p>
                  )}
                </div>
                {slowestTopic && (
                  <Link
                    href={`/drill/custom?subtest=${slowestTopic.subtestCode}&topicId=${slowestTopic.topicId}&timer=10`}
                    className="inline-flex items-center min-h-[44px] -my-2 text-xs font-bold text-[#0F6855] dark:text-[#5EEAD4] hover:underline"
                  >
                    Latih tempo dengan timer
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Topic Mastery */}
        <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-editorial text-lg sm:text-xl font-bold">Analitik Kelemahan &amp; Tempo per Topik Kisi-kisi</h2>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                Diurutkan dari persentase capaian terendah agar kamu tahu materi mana yang perlu diprioritaskan.
              </p>
            </div>
            <Link
              href="/materials"
              className="inline-flex items-center min-h-[44px] px-2 text-xs font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline"
            >
              Pelajari Materi Bacaan
            </Link>
          </div>

          {topicList.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center space-y-2">
              <p className="text-sm font-semibold">Belum ada data analitik topik.</p>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                Selesaikan minimal satu paket simulasi CAT untuk melihat pemetaan kelemahan dan kecepatan jawab per topik.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Visual Radar + Top 3 Weakest Topics Quick Drill */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center rounded-2xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5">
                <div className="lg:col-span-6">
                  <TopicRadarChart
                    topics={topicList.map((t) => ({
                      topicId: t.topicId,
                      label: t.topicName,
                      subtestCode: t.subtestCode,
                      pct: t.pct,
                      count: t.count,
                    }))}
                  />
                </div>
                <div className="lg:col-span-6 space-y-3">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FEE2E2] dark:bg-red-950/60 text-[#B91C1C] dark:text-[#F87171] text-[11px] font-extrabold">
                      PRIORITAS LATIHAN
                    </span>
                    <h3 className="text-base font-extrabold mt-1">
                      Top 3 Topik Terlemahmu Saat Ini
                    </h3>
                    <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                      Klik tombol di bawah untuk langsung latihan 10 soal terfokus di topik tersebut.
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    {topicList.slice(0, 3).map((wt, idx) => (
                      <div
                        key={`weak-${wt.topicId}`}
                        className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-xs font-extrabold">
                            <span className="text-[#B91C1C] dark:text-[#F87171]">#{idx + 1}</span>
                            <span className="px-1.5 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4] text-[10px]">
                              {wt.subtestCode}
                            </span>
                            <span className="truncate">{wt.topicName}</span>
                          </div>
                          <p className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5 tabular-nums">
                            Capaian <strong className="text-[#B91C1C] dark:text-[#F87171]">{wt.pct}%</strong> ({wt.count} soal dijawab)
                          </p>
                        </div>
                        <Link
                          href={`/drill/custom?subtest=${wt.subtestCode}&topicId=${wt.topicId}&count=10`}
                          className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-extrabold shrink-0 transition-colors"
                        >
                          Latih 10 Soal
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topicList.map((t) => {
                const isSlow = t.avgSec !== null && t.avgSec > IDEAL_SEC_PER_Q;
                return (
                  <div
                    key={t.topicId}
                    className="p-3.5 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold">
                        <span className="text-[#117560] dark:text-[#5EEAD4] mr-1.5">
                          {t.subtestCode}
                        </span>
                        {t.topicName}
                      </span>
                      <span className="font-extrabold tabular-nums">
                        {t.pct}% ({t.count} soal)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white dark:bg-[#0C100F] overflow-hidden">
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
                    <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px]">
                      <span
                        className={`font-semibold tabular-nums ${
                          isSlow
                            ? "text-amber-700 dark:text-amber-300"
                            : "text-[#3B4A45] dark:text-[#9FB2AA]"
                        }`}
                      >
                        {t.avgSec !== null
                          ? `Tempo: ${t.avgSec} dtk/soal${isSlow ? " (perlu dipercepat)" : ""}`
                          : "Tempo: belum tercatat"}
                      </span>
                      <Link
                        href={`/drill/custom?subtest=${t.subtestCode}&topicId=${t.topicId}`}
                        className="inline-flex items-center min-h-[44px] -my-2 font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline shrink-0"
                      >
                        Latih topik ini
                      </Link>
                    </div>
                  </div>
                );
              })}
              </div>

              {/* Priority Module Reading Recommendations */}
              {recommendedModules.length > 0 && (
                <div className="pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold flex items-center gap-2">
                        <IconBook aria-hidden="true" className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
                        <span>Rekomendasi Modul yang Perlu Dibaca Duluan</span>
                      </h3>
                      <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
                        Dipilih otomatis dari topik dengan nilai terendahmu agar perbaikan skor lebih terarah.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {recommendedModules.map((mod, idx) => (
                      <article
                        key={`rec-${mod.materialId}`}
                        className="rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] p-4 flex flex-col justify-between gap-3.5"
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="px-2 py-0.5 rounded bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-[10px] font-bold">
                                Prioritas #{idx + 1}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4] text-[11px] font-bold">
                                {mod.subtestCode}: {mod.topicName}
                              </span>
                            </div>
                            <span
                              className={`text-[11px] font-bold tabular-nums ${
                                mod.topicPct < 60
                                  ? "text-[#B91C1C] dark:text-[#F87171]"
                                  : "text-amber-700 dark:text-amber-300"
                              }`}
                            >
                              Skor topik {mod.topicPct}% ({mod.topicCount} soal)
                            </span>
                          </div>

                          <div>
                            <h4 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                              {mod.title}
                            </h4>
                            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1 line-clamp-2 leading-relaxed">
                              {mod.summary}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                            <IconClock aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                            <span>
                              {mod.estimatedReadMin} menit •{" "}
                              {mod.isCompleted ? "Sudah dibaca (baca ulang)" : "Belum dibaca"}
                            </span>
                          </span>
                          <div className="flex items-center gap-2">
                            <Link
                              href={`/materials/${mod.slug}`}
                              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors"
                            >
                              {mod.isCompleted ? "Baca Ulang" : "Baca Modul"}
                            </Link>
                            <Link
                              href={`/drill/custom?subtest=${mod.subtestCode}&topicId=${mod.topicId}&count=10`}
                              className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-xs font-semibold transition-colors"
                            >
                              Latih
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* My Certificates (Passed Attempts Only) */}
        <section
          id="sertifikat"
          className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <IconAward aria-hidden="true" className="w-5 h-5 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
                <h2 className="font-editorial text-lg sm:text-xl font-bold">Sertifikat Kelulusan Saya</h2>
                <span className="px-2 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4] text-xs font-extrabold tabular-nums">
                  {passedCertificates.length}
                </span>
              </div>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
                Otomatis terbit untuk setiap simulasi yang lulus seluruh Nilai Ambang Batas (Passing Grade), lengkap dengan PDF A4 dan kode QR verifikasi.
              </p>
            </div>
          </div>

          {passedCertificates.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center space-y-3">
              <p className="text-sm font-semibold">Belum ada sertifikat kelulusan.</p>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] max-w-md mx-auto">
                Selesaikan satu paket tryout dengan skor di atas Passing Grade semua subtes untuk membuka sertifikat PDF resmimu.
              </p>
              <Link
                href="/tryouts/skd"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
              >
                Mulai Tryout SKD
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {passedCertificates.map((att) => {
                const certNo = buildCertificateNo(att.package.type, att.attemptNumber, att.id);
                let subMap: SubtestScoreMap = {};
                try {
                  subMap = JSON.parse(att.subtestScoresJson);
                } catch {
                  subMap = {};
                }
                const maxTotal = Object.values(subMap).reduce((s, v) => s + v.maxScore, 0);
                return (
                  <div
                    key={`cert-${att.id}`}
                    className="rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] p-4 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#117560] dark:text-[#5EEAD4]">
                          {certNo}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold ${
                            att.isProctorVerified
                              ? "bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80]"
                              : "bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4]"
                          }`}
                        >
                          <IconShield aria-hidden="true" className="w-3 h-3 shrink-0" />
                          <span>
                            {att.isProctorVerified ? "Mode Ketat BKN" : "CAT Standar"}
                          </span>
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                          {att.package.title}
                        </h3>
                        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5 tabular-nums">
                          Skor{" "}
                          <strong className="text-[#15803D] dark:text-[#4ADE80]">
                            {att.totalScore}
                            {maxTotal > 0 ? ` / ${maxTotal}` : ""}
                          </strong>{" "}
                          • Percobaan #{att.attemptNumber} •{" "}
                          {new Date(att.submittedAt || att.startedAt).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/sertifikat/${att.id}`}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors flex-1"
                      >
                        <IconAward aria-hidden="true" className="w-4 h-4 shrink-0" />
                        <span>Lihat Sertifikat</span>
                      </Link>
                      <a
                        href={`/api/sertifikat/${att.id}/pdf`}
                        download
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-xs font-bold transition-colors"
                      >
                        <IconDownload aria-hidden="true" className="w-4 h-4 shrink-0" />
                        <span>PDF</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Full Attempt History */}
        <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="font-editorial text-lg sm:text-xl font-bold">Riwayat Lengkap Simulasi CAT</h2>
          {attempts.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center space-y-3">
              <p className="text-sm font-semibold">Belum ada percobaan tryout.</p>
              <Link
                href="/tryouts/skd"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
              >
                Mulai Tryout SKD
              </Link>
            </div>
          ) : (
            <>
              {/* Mobile Stacked History Cards (< sm) */}
              <ul className="sm:hidden space-y-2.5">
                {attempts.map((att) => {
                  const isClosed =
                    att.status === "CANCELLED" || (att.status === "IN_PROGRESS" && att.strictMode);
                  let subMap: SubtestScoreMap = {};
                  try {
                    subMap = JSON.parse(att.subtestScoresJson);
                  } catch {
                    subMap = {};
                  }
                  return (
                    <li
                      key={`m-${att.id}`}
                      className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                            {att.package.title}
                          </p>
                          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                            Percobaan #{att.attemptNumber} •{" "}
                            {new Date(att.startedAt).toLocaleDateString("id-ID", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                        {isClosed ? (
                          <span className="shrink-0 px-2 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#D8E2DD] text-xs font-bold">
                            Tidak Selesai
                          </span>
                        ) : att.status === "IN_PROGRESS" ? (
                          <span className="shrink-0 px-2 py-0.5 rounded bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] text-xs font-bold">
                            Berjalan
                          </span>
                        ) : att.isPassed ? (
                          <span className="shrink-0 px-2 py-0.5 rounded bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold">
                            Lulus PG
                          </span>
                        ) : (
                          <span className="shrink-0 px-2 py-0.5 rounded bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold">
                            Belum PG
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                        {isClosed
                          ? "Sesi Mode Ketat tidak diselesaikan"
                          : att.status === "IN_PROGRESS"
                            ? "Sedang dikerjakan"
                            : `Skor ${att.totalScore} • ${Object.entries(subMap)
                                .map(([k, v]) => `${k}: ${v.score}`)
                                .join(" | ")}`}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
                        {isClosed ? (
                          <span className="text-xs text-[#525E59] dark:text-[#9FB2AA]">Ditutup</span>
                        ) : att.status === "IN_PROGRESS" ? (
                          <Link
                            href={`/exam/${att.id}`}
                            className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-bold transition-colors"
                          >
                            Lanjutkan
                          </Link>
                        ) : (
                          <>
                            <Link
                              href={`/history/${att.id}/review`}
                              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold"
                            >
                              Pembahasan
                            </Link>
                            <Link
                              href={`/history/${att.id}/result`}
                              className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-[#3B4A45] dark:text-[#C7D4CE] text-xs font-semibold"
                            >
                              Skor
                            </Link>
                            {att.isPassed && (
                              <Link
                                href={`/sertifikat/${att.id}`}
                                className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold"
                              >
                                Sertifikat
                              </Link>
                            )}
                          </>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Desktop Table (sm+) */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] border-b border-[#E5E3DB] dark:border-[#25302C]">
                    <tr>
                      <th className="py-2.5 pr-3">Paket</th>
                      <th className="py-2.5 px-2">Tanggal</th>
                      <th className="py-2.5 px-2">Rincian Subtes</th>
                      <th className="py-2.5 px-2 text-right">Total</th>
                      <th className="py-2.5 px-2">Status</th>
                      <th className="py-2.5 pl-2 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                    {attempts.map((att) => {
                      let subMap: SubtestScoreMap = {};
                      try {
                        subMap = JSON.parse(att.subtestScoresJson);
                      } catch {
                        subMap = {};
                      }
                      return (
                        <tr key={att.id} className="hover:bg-[#FAF9F5] dark:hover:bg-[#171E1C] transition-colors">
                          <td className="py-3 pr-3 font-semibold">
                            {att.package.title}
                            <span className="block text-xs font-normal text-[#3B4A45] dark:text-[#9FB2AA]">
                              Percobaan #{att.attemptNumber}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-xs text-[#3B4A45] dark:text-[#9FB2AA] whitespace-nowrap tabular-nums">
                            {new Date(att.startedAt).toLocaleDateString("id-ID", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </td>
                          <td className="py-3 px-2 text-xs text-[#3B4A45] dark:text-[#9FB2AA] tabular-nums">
                            {att.status === "CANCELLED" || (att.status === "IN_PROGRESS" && att.strictMode)
                              ? "Sesi Mode Ketat tidak diselesaikan"
                              : att.status === "IN_PROGRESS"
                                ? "Sedang dikerjakan"
                                : Object.entries(subMap)
                                    .map(([k, v]) => `${k}: ${v.score}`)
                                    .join(" | ")}
                          </td>
                          <td className="py-3 px-2 text-right font-extrabold tabular-nums">
                            {att.status === "SUBMITTED" ? att.totalScore : "-"}
                          </td>
                          <td className="py-3 px-2 whitespace-nowrap">
                            {att.status === "CANCELLED" || (att.status === "IN_PROGRESS" && att.strictMode) ? (
                              <span className="px-2 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#D8E2DD] text-xs font-bold">
                                Tidak Selesai
                              </span>
                            ) : att.status === "IN_PROGRESS" ? (
                              <span className="px-2 py-0.5 rounded bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] text-xs font-bold">
                                Berjalan
                              </span>
                            ) : att.isPassed ? (
                              <span className="px-2 py-0.5 rounded bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold">
                                Lulus PG
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold">
                                Belum PG
                              </span>
                            )}
                          </td>
                          <td className="py-2 pl-2 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              {att.status === "CANCELLED" || (att.status === "IN_PROGRESS" && att.strictMode) ? (
                                <span className="text-xs text-[#525E59] dark:text-[#9FB2AA] px-1.5">Ditutup</span>
                              ) : att.status === "IN_PROGRESS" ? (
                                <Link
                                  href={`/exam/${att.id}`}
                                  className="inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-[#B45309] dark:text-[#FACC15] hover:underline"
                                >
                                  Lanjutkan
                                </Link>
                              ) : (
                                <>
                                  <Link
                                    href={`/history/${att.id}/result`}
                                    className="inline-flex items-center min-h-[44px] px-2 text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA] hover:underline"
                                  >
                                    Skor
                                  </Link>
                                  <Link
                                    href={`/history/${att.id}/review`}
                                    className="inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline"
                                  >
                                    Pembahasan
                                  </Link>
                                  {att.isPassed && (
                                    <Link
                                      href={`/sertifikat/${att.id}`}
                                      className="inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-[#15803D] dark:text-[#4ADE80] hover:underline"
                                    >
                                      Sertifikat
                                    </Link>
                                  )}
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
    </AppShell>
  );
}
