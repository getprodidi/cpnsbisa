import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import {
  IconBookmark,
  IconBook,
  IconChart,
  IconChat,
  IconCheckCircle,
  IconClock,
  IconDuel,
  IconExam,
  IconSearch,
  IconTrophy,
  IconUpload,
} from "@/components/Icons";
import { computeStreak, formatTodayIso, SubtestScoreMap } from "@/lib/scoring";
import { getTodayWibIso } from "@/lib/daily-quiz";
import { sanitizeSafeHref } from "@/lib/safe-redirect";

export const dynamic = "force-dynamic";

export default async function MemberDashboardPage() {
  const user = await requireUser();
  const todayIso = formatTodayIso();

  const [
    attempts,
    totalMaterials,
    completedMaterials,
    activities,
    bookmarkCount,
    unreadMaterials,
    activeAnnouncements,
    todayDailyQuiz,
  ] = await Promise.all([
    prisma.examAttempt.findMany({
      where: { userId: user.id },
      include: { package: { select: { id: true, title: true, type: true } } },
      orderBy: { startedAt: "desc" },
      take: 10,
    }),
    prisma.studyMaterial.count({ where: { isPublished: true } }),
    prisma.userMaterialProgress.count({ where: { userId: user.id, isCompleted: true } }),
    prisma.studyActivity.findMany({
      where: { userId: user.id },
      orderBy: { activityDate: "desc" },
      take: 30,
    }),
    prisma.questionBookmark.count({ where: { userId: user.id } }),
    prisma.studyMaterial.findMany({
      where: {
        isPublished: true,
        progress: { none: { userId: user.id, isCompleted: true } },
      },
      include: { topic: { include: { subtest: true } } },
      orderBy: { orderNumber: "asc" },
      take: 3,
    }),
    prisma.announcement.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
      take: 1,
    }),
    prisma.dailyQuizAttempt.findUnique({
      where: { userId_quizDate: { userId: user.id, quizDate: getTodayWibIso() } },
    }),
  ]);

  const submittedAttempts = attempts.filter((a) => a.status === "SUBMITTED");
  const skdAttempts = submittedAttempts.filter((a) => a.package.type === "SKD");
  const avgSkd =
    skdAttempts.length > 0
      ? Math.round(skdAttempts.reduce((s, a) => s + a.totalScore, 0) / skdAttempts.length)
      : null;

  const passedCount = submittedAttempts.filter((a) => a.isPassed).length;
  const passRate =
    submittedAttempts.length > 0
      ? Math.round((passedCount / submittedAttempts.length) * 100)
      : 0;

  const activityDates = activities.map((a) => a.activityDate);
  const streak = computeStreak(activityDates);
  const todayActivity = activities.find((a) => a.activityDate === todayIso);
  const todayQuestions = todayActivity?.questionsAnswered ?? 0;

  // Subtest mastery aggregation from submitted attempts
  const subtestTotals: Record<string, { earned: number; max: number }> = {
    TWK: { earned: 0, max: 0 },
    TIU: { earned: 0, max: 0 },
    TKP: { earned: 0, max: 0 },
    SKB: { earned: 0, max: 0 },
  };
  for (const att of submittedAttempts) {
    try {
      const map = JSON.parse(att.subtestScoresJson) as SubtestScoreMap;
      for (const [code, val] of Object.entries(map)) {
        if (!subtestTotals[code]) subtestTotals[code] = { earned: 0, max: 0 };
        subtestTotals[code].earned += val.score;
        subtestTotals[code].max += val.maxScore;
      }
    } catch {
      // Ignore malformed JSON
    }
  }

  // Last 14 calendar days for activity grid
  const activitySet = new Set(activityDates);
  const last14Days = Array.from({ length: 14 }, (_, idx) => {
    const dt = new Date();
    dt.setDate(dt.getDate() - (13 - idx));
    const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
    return {
      iso,
      dayNum: dt.getDate(),
      active: activitySet.has(iso),
      isToday: iso === todayIso,
    };
  });

  const materialPct =
    totalMaterials > 0 ? Math.round((completedMaterials / totalMaterials) * 100) : 0;

  const donutRadius = 42;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const donutOffset = donutCircumference - (passRate / 100) * donutCircumference;

  return (
    <AppShell user={user} mode="member" title="Dashboard Peserta">
      <div className="space-y-4 sm:space-y-6">
        {/* Latest Active Announcement (compact single banner so KPIs stay above the fold) */}
        {activeAnnouncements.length > 0 && (
          <section aria-label="Pengumuman terbaru">
            {activeAnnouncements.map((ann) => (
              <div
                key={ann.id}
                className="rounded-2xl bg-[#0a1f1b] text-white p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 border border-[#223630]"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-[11px] font-extrabold">
                      {ann.badge}
                    </span>
                    <h2 className="text-sm sm:text-base font-extrabold">{ann.title}</h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{ann.body}</p>
                </div>
                <div className="grid grid-cols-[1fr_auto] sm:flex sm:flex-wrap items-center gap-2 w-full lg:w-auto lg:shrink-0">
                  {(() => {
                    const safeHref = sanitizeSafeHref(ann.ctaHref);
                    if (!ann.ctaLabel || !safeHref) return null;
                    return safeHref.startsWith("https://") ? (
                      <a
                        href={safeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#5EEAD4] hover:bg-[#2DD4BF] active:bg-[#14B8A6] text-[#0d1f1b] text-xs font-extrabold transition-colors text-center"
                      >
                        {ann.ctaLabel}
                      </a>
                    ) : (
                      <Link
                        href={safeHref}
                        prefetch={false}
                        className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#5EEAD4] hover:bg-[#2DD4BF] active:bg-[#14B8A6] text-[#0d1f1b] text-xs font-extrabold transition-colors text-center"
                      >
                        {ann.ctaLabel}
                      </Link>
                    );
                  })()}
                  <Link
                    href="/changelog"
                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white/10 hover:bg-white/20 active:bg-white/25 text-white text-xs font-bold transition-colors"
                  >
                    Changelog
                  </Link>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Welcome Banner first for clear personal orientation */}
        <section className="rounded-2xl bg-[#E6F4F0] dark:bg-[#102b25] border border-[#B8DDD2] dark:border-[#1F473E] p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-[#0A5042] dark:text-[#5EEAD4]">
              Selamat Datang kembali,
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0D1F1B] dark:text-white tracking-tight">
              {user.name}!
            </h2>
            <p className="text-xs sm:text-sm text-[#49605a] dark:text-slate-300 leading-relaxed">
              {user.targetFormasi
                ? `Target formasi SKB: ${user.targetFormasi.name}${user.targetInstansi ? ` (${user.targetInstansi})` : ""}`
                : "Atur target instansi & formasi SKB di menu Profil agar rekomendasi makin tepat."}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 w-full lg:w-auto lg:shrink-0">
            <Link
              href="/tryouts/skd"
              className="w-full sm:w-auto sm:order-3 inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0A5042] active:bg-[#0A5042] active:scale-[0.99] text-white text-sm font-bold transition-all"
            >
              Mulai Tryout SKD
            </Link>
            <div className="grid grid-cols-2 sm:contents gap-2">
              <Link
                href="/ai-tutor"
                className="sm:order-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-white dark:bg-[#101b18] border border-[#C3D2C8] dark:border-[#2d423c] text-[#0D1F1B] dark:text-slate-100 hover:border-[#117560] active:bg-[#EDF2EF] dark:active:bg-[#182723] text-xs sm:text-sm font-semibold transition-colors"
              >
                <IconChat aria-hidden="true" className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
                <span>AI Tutor</span>
              </Link>
              <Link
                href="/progress"
                className="sm:order-2 inline-flex items-center justify-center min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-white dark:bg-[#101b18] border border-[#C3D2C8] dark:border-[#2d423c] text-[#0D1F1B] dark:text-slate-100 hover:border-[#117560] active:bg-[#EDF2EF] dark:active:bg-[#182723] text-xs sm:text-sm font-semibold transition-colors"
              >
                Radar Nilai
              </Link>
            </div>
          </div>
        </section>

        {/* Daily Challenge 5-Question Strip */}
        <section className="rounded-2xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-[#0A5042] dark:text-[#5EEAD4]">
                Kuis harian 5 soal
              </span>
              {todayDailyQuiz ? (
                <span className="text-xs font-bold text-[#15803D] dark:text-[#4ADE80]">
                  • Selesai hari ini (Skor {todayDailyQuiz.score}/{todayDailyQuiz.maxScore})
                </span>
              ) : (
                <span className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                  • 3 menit (2 TWK, 2 TIU, 1 TKP)
                </span>
              )}
            </div>
            <p className="text-sm font-bold text-[#0D1F1B] dark:text-white leading-snug">
              {todayDailyQuiz
                ? "Streak harianmu sudah aman! Lihat pembahasan & papan skor hari ini."
                : "Kerjakan 5 soal harian hari ini untuk menjaga Streak belajarmu!"}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto sm:shrink-0">
            <Link
              href="/daily"
              prefetch={false}
              className="sm:order-2 inline-flex items-center justify-center min-h-[44px] px-3.5 sm:px-5 rounded-xl bg-[#117560] hover:bg-[#0A5042] active:bg-[#0A5042] active:scale-[0.99] text-white text-xs sm:text-sm font-bold transition-all text-center"
            >
              {todayDailyQuiz ? "Skor Harian" : "Kuis Harian"}
            </Link>
            <Link
              href="/duel"
              prefetch={false}
              className="sm:order-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 rounded-xl border border-[#C3D2C8] dark:border-[#2d423c] bg-[#F8FAF9] dark:bg-[#182723] hover:border-[#117560] active:bg-[#E6F4F0] dark:active:bg-[#102b25] text-[#0D1F1B] dark:text-white text-xs sm:text-sm font-bold transition-colors text-center"
            >
              <IconDuel aria-hidden="true" className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
              <span>Duel 1v1</span>
            </Link>
          </div>
        </section>

        {/* 5 SRMS KPI Cards (100% real DB metrics, compact 2-col on mobile) */}
        <section className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2.5 sm:gap-3.5">
          <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-xl p-3.5 sm:p-4 flex items-center gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#E6F4F0] dark:bg-[#102b25] text-[#117560] dark:text-[#5EEAD4] flex items-center justify-center shrink-0">
              <IconExam className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#49605a] dark:text-[#95ADA5] truncate">Rata-rata SKD</p>
              <p className="text-lg sm:text-xl font-extrabold tabular-nums">
                {avgSkd !== null ? avgSkd : "-"}
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#0A5042] dark:text-[#5EEAD4] truncate">
                {skdAttempts.length} sesi SKD
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-xl p-3.5 sm:p-4 flex items-center gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] flex items-center justify-center shrink-0">
              <IconBook className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#49605a] dark:text-[#95ADA5] truncate">Materi Terbaca</p>
              <p className="text-lg sm:text-xl font-extrabold tabular-nums">
                {completedMaterials}/{totalMaterials}
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#15803D] dark:text-[#4ADE80] truncate">
                {materialPct}% selesai
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-xl p-3.5 sm:p-4 flex items-center gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#E6F4F0] dark:bg-[#102B25] text-[#0A5042] dark:text-[#5EEAD4] flex items-center justify-center shrink-0">
              <IconCheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#49605a] dark:text-[#95ADA5] truncate">Tryout Selesai</p>
              <p className="text-lg sm:text-xl font-extrabold tabular-nums">{submittedAttempts.length}</p>
              <p className="text-[11px] sm:text-xs font-medium text-[#0A5042] dark:text-[#5EEAD4] truncate">
                {passedCount} lulus PG
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-xl p-3.5 sm:p-4 flex items-center gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FEF3C7] dark:bg-amber-950/50 text-[#92400E] dark:text-[#FACC15] flex items-center justify-center shrink-0">
              <IconClock className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#49605a] dark:text-[#95ADA5] truncate">Streak Belajar</p>
              <p className="text-lg sm:text-xl font-extrabold tabular-nums">{streak} hari</p>
              <p className="text-[11px] sm:text-xs font-medium text-[#92400E] dark:text-[#FACC15] truncate">
                Berturut-turut
              </p>
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1 bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-xl p-3.5 sm:p-4 flex items-center gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171] flex items-center justify-center shrink-0">
              <IconBookmark className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-[#49605a] dark:text-[#95ADA5] truncate">Target Harian</p>
              <p className="text-lg sm:text-xl font-extrabold tabular-nums">
                {todayQuestions}/{user.dailyTargetQuestions}
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#49605a] dark:text-[#95ADA5] truncate">
                {bookmarkCount} bookmark
              </p>
            </div>
          </div>
        </section>

        {/* Middle Row: Recent Results + Notice/Recommendation Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          <section className="lg:col-span-7 bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-4 sm:p-5 space-y-3.5 sm:space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-base">Hasil Tryout Terakhir</h3>
              <Link
                href="/progress"
                className="inline-flex items-center min-h-[44px] px-2 text-xs font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline shrink-0"
              >
                Lihat Semua
              </Link>
            </div>

            {attempts.length === 0 ? (
              <div className="p-5 sm:p-6 rounded-xl bg-[#F5F8F6] dark:bg-[#182723] text-center space-y-3">
                <p className="text-sm font-semibold">Belum ada riwayat simulasi CAT.</p>
                <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">
                  Mulai dari Tryout SKD Terpadu untuk mengukur kesiapan TWK, TIU, dan TKP kamu.
                </p>
                <Link
                  href="/tryouts/skd"
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0A5042] active:bg-[#0A5042] text-white text-sm font-semibold transition-colors"
                >
                  Mulai Tryout Pertama
                </Link>
              </div>
            ) : (
              <>
                {/* Mobile Stacked Cards (< sm) so titles and action buttons never clip */}
                <ul className="sm:hidden space-y-2.5">
                  {attempts.slice(0, 5).map((att) => {
                    const isClosed =
                      att.status === "CANCELLED" || (att.status === "IN_PROGRESS" && att.strictMode);
                    return (
                      <li
                        key={att.id}
                        className="rounded-xl bg-[#F8FAF9] dark:bg-[#08110F] border border-[#DDE6E0] dark:border-[#223630] p-3.5 space-y-2.5"
                      >
                        <div className="space-y-0.5">
                          <p className="font-bold text-sm text-[#0D1F1B] dark:text-white leading-snug">
                            {att.package.title}
                          </p>
                          <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">
                            Percobaan #{att.attemptNumber} •{" "}
                            {new Date(att.startedAt).toLocaleDateString("id-ID", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#DDE6E0] dark:border-[#223630]">
                          <div className="flex items-center gap-2 min-w-0">
                            {isClosed ? (
                              <span className="inline-block px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-[#2d423c] dark:text-slate-300 text-xs font-bold">
                                Tidak Selesai
                              </span>
                            ) : att.status === "IN_PROGRESS" ? (
                              <span className="inline-block px-2 py-0.5 rounded-md bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] text-xs font-bold">
                                Berlangsung
                              </span>
                            ) : att.isPassed ? (
                              <span className="inline-block px-2 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold">
                                Lulus PG
                              </span>
                            ) : (
                              <span className="inline-block px-2 py-0.5 rounded-md bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold">
                                Belum PG
                              </span>
                            )}
                            {att.status === "SUBMITTED" && (
                              <span className="text-sm font-extrabold tabular-nums text-[#0D1F1B] dark:text-white">
                                Skor {att.totalScore}
                              </span>
                            )}
                          </div>

                          {isClosed ? (
                            <span className="text-xs font-medium text-[#49605a] dark:text-[#95ADA5] px-2">
                              Ditutup
                            </span>
                          ) : att.status === "IN_PROGRESS" ? (
                            <Link
                              href={`/exam/${att.id}`}
                              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] active:bg-[#78350F] text-white text-xs font-bold transition-colors shrink-0"
                            >
                              Lanjutkan
                            </Link>
                          ) : (
                            <Link
                              href={`/history/${att.id}/review`}
                              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg bg-[#E6F4F0] dark:bg-[#102b25] hover:bg-[#D4ECE5] dark:hover:bg-[#153830] text-[#0A5042] dark:text-[#5EEAD4] text-xs font-bold transition-colors shrink-0"
                            >
                              Pembahasan
                            </Link>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Tablet & Desktop Table (sm+) */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-[#49605a] dark:text-[#95ADA5] border-b border-[#DDE6E0] dark:border-[#223630]">
                      <tr>
                        <th className="py-2.5 pr-3">Paket Latihan</th>
                        <th className="py-2.5 px-2">Status</th>
                        <th className="py-2.5 px-2 text-right">Skor</th>
                        <th className="py-2.5 pl-2 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DDE6E0] dark:divide-[#223630]">
                      {attempts.slice(0, 5).map((att) => (
                        <tr key={att.id}>
                          <td className="py-3 pr-3">
                            <p className="font-semibold text-sm">{att.package.title}</p>
                            <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">
                              Percobaan #{att.attemptNumber} •{" "}
                              {new Date(att.startedAt).toLocaleDateString("id-ID", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </td>
                          <td className="py-3 px-2 whitespace-nowrap">
                            {att.status === "CANCELLED" || (att.status === "IN_PROGRESS" && att.strictMode) ? (
                              <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[#2d423c] dark:text-slate-300 text-xs font-bold">
                                Tidak Selesai
                              </span>
                            ) : att.status === "IN_PROGRESS" ? (
                              <span className="inline-block px-2 py-0.5 rounded-md bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] text-xs font-bold">
                                Berlangsung
                              </span>
                            ) : att.isPassed ? (
                              <span className="inline-block px-2 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold">
                                Lulus PG
                              </span>
                            ) : (
                              <span className="inline-block px-2 py-0.5 rounded-md bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold">
                                Belum PG
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-2 text-right font-extrabold tabular-nums">
                            {att.status === "SUBMITTED" ? att.totalScore : "-"}
                          </td>
                          <td className="py-2 pl-2 text-right whitespace-nowrap">
                            {att.status === "CANCELLED" || (att.status === "IN_PROGRESS" && att.strictMode) ? (
                              <span className="text-xs text-[#49605a] dark:text-[#95ADA5]">Ditutup</span>
                            ) : att.status === "IN_PROGRESS" ? (
                              <Link
                                href={`/exam/${att.id}`}
                                className="inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline"
                              >
                                Lanjutkan
                              </Link>
                            ) : (
                              <Link
                                href={`/history/${att.id}/review`}
                                className="inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline"
                              >
                                Pembahasan
                              </Link>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>

          {/* Notice Board / Rekomendasi Belajar */}
          <section className="lg:col-span-5 bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-base">Rekomendasi Materi Berikutnya</h3>
              <Link
                href="/materials"
                className="inline-flex items-center min-h-[44px] px-2 text-xs font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline"
              >
                Semua Materi
              </Link>
            </div>

            {unreadMaterials.length === 0 ? (
              <div className="p-4 rounded-xl bg-[#DCFCE7] dark:bg-green-950/40 text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
                Semua modul rangkuman sudah kamu selesaikan. Fokus pertajam kecepatan di Simulasi CAT!
              </div>
            ) : (
              <ul className="space-y-3">
                {unreadMaterials.map((m) => (
                  <li key={m.id}>
                    <Link
                      href={`/materials/${m.slug}`}
                      className="flex items-start gap-3 p-3 rounded-xl bg-[#F5F8F6] dark:bg-[#182723] hover:border-[#117560] border border-transparent transition-colors"
                    >
                      <span className="w-9 h-9 rounded-lg bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4] font-bold text-xs flex items-center justify-center shrink-0">
                        {m.topic.subtest.code}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold leading-snug">{m.title}</p>
                        <p className="text-xs text-[#49605a] dark:text-[#95ADA5] mt-0.5 line-clamp-2">
                          {m.summary}
                        </p>
                        <p className="text-xs font-semibold text-[#117560] dark:text-[#5EEAD4] mt-1">
                          Estimasi baca {m.estimatedReadMin} menit
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Bottom Row: Activity Calendar, Quick Access (6 tiles), Performance Overview Donut */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Study Activity 14-day Calendar */}
          <section className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base">Aktivitas 14 Hari Terakhir</h3>
              <span className="text-xs font-semibold text-[#117560] dark:text-[#5EEAD4]">
                {activities.length} hari aktif
              </span>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {last14Days.map((d) => (
                <div
                  key={d.iso}
                  aria-label={`${d.iso}: ${d.active ? "Aktif belajar" : "Belum ada aktivitas"}`}
                  title={`${d.iso}: ${d.active ? "Aktif belajar" : "Belum ada aktivitas"}`}
                  className={`relative h-10 rounded-lg flex flex-col items-center justify-center text-xs font-bold tabular-nums border ${
                    d.active
                      ? "bg-[#117560] border-[#117560] text-white"
                      : d.isToday
                        ? "border-2 border-dashed border-[#117560] text-[#117560] dark:text-[#5EEAD4] bg-[#E6F4F0] dark:bg-[#102b25]"
                        : "bg-[#F5F8F6] dark:bg-[#182723] border-[#DDE6E0] dark:border-[#223630] text-[#49605a] dark:text-[#95ADA5]"
                  }`}
                >
                  <span>{d.dayNum}</span>
                  {d.active && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4] mt-0.5"
                    />
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">
              Kotak biru bertitik menandakan hari kamu menyelesaikan materi atau simulasi CAT; garis putus menandai hari ini.
            </p>
          </section>

          {/* Quick Access (6 high-value CPNS 2026 tools) */}
          <section className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-4 sm:p-5 space-y-3.5 sm:space-y-4">
            <h3 className="font-bold text-base">Akses Cepat 2026</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { href: "/tryout-akbar", label: "Tryout Akbar", icon: <IconTrophy className="w-5 h-5" />, bg: "bg-[#FEF3C7] dark:bg-amber-950/50 text-[#92400E] dark:text-[#FACC15]" },
                { href: "/formasi", label: "Cari Formasi", icon: <IconSearch className="w-5 h-5" />, bg: "bg-[#E6F4F0] dark:bg-[#102b25] text-[#117560] dark:text-[#5EEAD4]" },
                { href: "/checklist", label: "Anti-TMS", icon: <IconBookmark className="w-5 h-5" />, bg: "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]" },
                { href: "/alat-berkas", label: "Alat Berkas", icon: <IconUpload className="w-5 h-5" />, bg: "bg-[#E6F4F0] dark:bg-[#102B25] text-[#0A5042] dark:text-[#5EEAD4]" },
                { href: "/calculator", label: "Simulasi 3x", icon: <IconChart className="w-5 h-5" />, bg: "bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300" },
                { href: "/ai-tutor", label: "AI Tutor", icon: <IconChat className="w-5 h-5" />, bg: "bg-[#0a1f1b] text-[#5EEAD4]" },
              ].map((tile) => (
                <Link
                  key={tile.href}
                  href={tile.href}
                  className="p-3 rounded-xl bg-[#F5F8F6] dark:bg-[#182723] hover:border-[#117560] border border-transparent flex flex-col items-center justify-center gap-2 text-center transition-colors min-h-[84px]"
                >
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center ${tile.bg}`}>
                    {tile.icon}
                  </span>
                  <span className="text-xs font-semibold">{tile.label}</span>
                </Link>
              ))}
            </div>
          </section>

          {/* Performance Overview Donut (SRMS-style) */}
          <section className="md:col-span-2 lg:col-span-1 bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base">Tingkat Kelulusan PG</h3>
              <Link
                href="/progress"
                className="inline-flex items-center min-h-[44px] px-2 text-xs font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline"
              >
                Detail
              </Link>
            </div>
            <div className="flex items-center gap-5">
              <div className="relative w-28 h-28 shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="50"
                    cy="50"
                    r={donutRadius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="10"
                    className="text-slate-200 dark:text-slate-700"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={donutRadius}
                    fill="none"
                    stroke="#117560"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={donutCircumference}
                    strokeDashoffset={donutOffset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-extrabold tabular-nums">{passRate}%</span>
                  <span className="text-[11px] text-[#49605a] dark:text-[#95ADA5]">Lulus PG</span>
                </div>
              </div>

              <div className="flex-1 space-y-2 text-xs">
                {(["TWK", "TIU", "TKP", "SKB"] as const).map((code) => {
                  const st = subtestTotals[code];
                  const pct = st && st.max > 0 ? Math.round((st.earned / st.max) * 100) : null;
                  return (
                    <div key={code} className="flex items-center justify-between">
                      <span className="font-semibold">{code}</span>
                      <span className="tabular-nums text-[#49605a] dark:text-[#95ADA5] font-medium">
                        {pct !== null ? `${pct}% akurasi` : "Belum dites"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
