import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { StartExamButton } from "@/components/StartExamButton";
import {
  IconAward,
  IconCheckCircle,
  IconClock,
  IconExam,
  IconShield,
  IconTrophy,
  IconUser,
} from "@/components/Icons";
import { getCurrentWeeklyAkbarWindow } from "@/lib/tryout-akbar";
import { SubtestScoreMap } from "@/lib/scoring";
import { filterFirstSubmissions } from "@/lib/exam-integrity";
import { AkbarCountdown } from "./AkbarCountdown";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tryout Akbar Nasional Mingguan CPNS 2026 | CPNSbisa!",
  description:
    "Ikuti Tryout Akbar SKD CPNS 2026 serentak mingguan secara gratis, cek peringkat nasional real-time, dan unduh sertifikat kelulusan serta kartu skor 9:16.",
  alternates: { canonical: "/tryout-akbar" },
};

export default async function TryoutAkbarPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const [user, skdPackages, sp] = await Promise.all([
    getSessionUser(),
    prisma.examPackage.findMany({
      where: { isPublished: true, type: "SKD" },
      include: { _count: { select: { questions: true } } },
      orderBy: [{ durationMinutes: "desc" }, { createdAt: "asc" }],
    }),
    searchParams,
  ]);

  const activeMode = sp.mode === "strict" ? "strict" : "all";
  const weekly = getCurrentWeeklyAkbarWindow();
  const fullPackages = skdPackages.filter((p) => p._count.questions >= 30);
  const pool = fullPackages.length > 0 ? fullPackages : skdPackages;
  const featuredPkg =
    pool.length > 0 ? pool[(weekly.editionNumber - 1) % pool.length] : null;

  const [weeklyAttemptsRaw, usedStrictThisWeek, submittedOnFeatured] = await Promise.all([
    featuredPkg
      ? prisma.examAttempt.findMany({
          where: {
            packageId: featuredPkg.id,
            status: "SUBMITTED",
            ...(activeMode === "strict" ? { strictMode: true, isProctorVerified: true } : {}),
            submittedAt: {
              gte: weekly.startUtc,
              lte: weekly.endUtc,
            },
          },
          include: {
            user: { select: { id: true, name: true, targetInstansi: true } },
          },
          orderBy: [{ totalScore: "desc" }, { submittedAt: "asc" }],
        })
      : Promise.resolve([]),
    user && featuredPkg
      ? prisma.examAttempt.count({
          where: {
            userId: user.id,
            packageId: featuredPkg.id,
            strictMode: true,
            startedAt: { gte: weekly.startUtc, lte: weekly.endUtc },
          },
        })
      : Promise.resolve(0),
    // myEntry only covers this week's edition; the badge rule looks at every submission.
    user && featuredPkg
      ? prisma.examAttempt.count({
          where: { userId: user.id, packageId: featuredPkg.id, status: "SUBMITTED" },
        })
      : Promise.resolve(0),
  ]);
  const strictRemaining = Math.max(0, 3 - usedStrictThisWeek);

  // A verified badge is only trustworthy for a package's first-ever submission.
  const eligibleWeekly =
    activeMode === "strict" ? await filterFirstSubmissions(weeklyAttemptsRaw) : weeklyAttemptsRaw;

  // Deduplicate by best score per user in this week's edition
  const bestByUser = new Map<string, (typeof weeklyAttemptsRaw)[number]>();
  for (const att of eligibleWeekly) {
    if (!bestByUser.has(att.userId)) {
      bestByUser.set(att.userId, att);
    }
  }
  const ranked = Array.from(bestByUser.values()).sort((a, b) => {
    if (b.isPassed !== a.isPassed) return b.isPassed ? 1 : -1;
    if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
    return (a.submittedAt?.getTime() ?? 0) - (b.submittedAt?.getTime() ?? 0);
  });

  const passedCount = ranked.filter((r) => r.isPassed).length;
  const myIndex = user ? ranked.findIndex((r) => r.userId === user.id) : -1;
  const myEntry = myIndex >= 0 ? ranked[myIndex] : null;
  const myPercentile =
    myIndex >= 0 && ranked.length > 0
      ? Math.max(1, Math.round(((ranked.length - myIndex) / ranked.length) * 100))
      : null;

  const content = (
    <div className="max-w-5xl mx-auto w-full space-y-6">
      {/* Weekly Event Hero */}
      <section className="rounded-2xl sm:rounded-3xl bg-[#121728] text-white p-4 sm:p-8 border border-[#263348] space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9FA4D] text-[#111318] text-xs font-extrabold">
              <IconTrophy aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
              <span>TRYOUT AKBAR #{weekly.editionNumber}</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-slate-200 text-xs font-semibold">
              {weekly.rangeLabel}
            </span>
          </div>
          <AkbarCountdown endsAtIso={weekly.endsAtIso} />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight leading-snug">
            {featuredPkg ? featuredPkg.title : "Tryout Akbar SKD CPNS 2026"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Kerjakan paket SKD serentak bersama peserta CPNS se-Indonesia minggu ini, pantau
            peringkat nasional mingguan secara real-time, lalu unduh Sertifikat Kelulusan PDF A4
            dan Kartu Skor 9:16.
          </p>
        </div>

        {/* Structured 4-Tile Event Metrics */}
        {featuredPkg && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            <div className="rounded-xl bg-white/[0.06] border border-white/10 p-3 sm:p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-slate-300 inline-flex items-center gap-1.5">
                <IconExam aria-hidden="true" className="w-3.5 h-3.5 text-[#93B4FF] shrink-0" />
                <span>Jumlah Soal</span>
              </p>
              <p className="text-base sm:text-lg font-extrabold tabular-nums">
                {featuredPkg._count.questions} Soal
              </p>
            </div>

            <div className="rounded-xl bg-white/[0.06] border border-white/10 p-3 sm:p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-slate-300 inline-flex items-center gap-1.5">
                <IconClock aria-hidden="true" className="w-3.5 h-3.5 text-[#93B4FF] shrink-0" />
                <span>Durasi CAT</span>
              </p>
              <p className="text-base sm:text-lg font-extrabold tabular-nums">
                {featuredPkg.durationMinutes} Menit
              </p>
            </div>

            <div className="rounded-xl bg-white/[0.06] border border-white/10 p-3 sm:p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-slate-300 inline-flex items-center gap-1.5">
                <IconUser aria-hidden="true" className="w-3.5 h-3.5 text-[#93B4FF] shrink-0" />
                <span>Peserta Minggu Ini</span>
              </p>
              <p className="text-base sm:text-lg font-extrabold tabular-nums">
                {ranked.length} Peserta
              </p>
            </div>

            {user ? (
              <div className="rounded-xl bg-[#D9FA4D]/10 border border-[#D9FA4D]/30 p-3 sm:p-3.5 space-y-1">
                <p className="text-[11px] font-semibold text-[#D9FA4D] inline-flex items-center gap-1.5">
                  <IconShield aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                  <span>Kuota Mode Ketat</span>
                </p>
                <p className="text-base sm:text-lg font-extrabold tabular-nums text-[#D9FA4D]">
                  {strictRemaining} / 3 Sisa
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/30 p-3 sm:p-3.5 space-y-1">
                <p className="text-[11px] font-semibold text-emerald-300 inline-flex items-center gap-1.5">
                  <IconCheckCircle aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                  <span>Akses Event</span>
                </p>
                <p className="text-base sm:text-lg font-extrabold text-emerald-300">100% Gratis</p>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 pt-3 border-t border-white/10">
          {featuredPkg && user ? (
            <>
              <StartExamButton
                packageId={featuredPkg.id}
                label={myEntry ? "Perbaiki Skor (Standar)" : "Ikut Tryout Akbar (Standar)"}
                forceNew={Boolean(myEntry)}
                surface="dark"
                allowStrictMode
                strictRemaining={strictRemaining}
                strictBadgeEligible={submittedOnFeatured === 0}
              />
              {myEntry && (
                <Link
                  href={`/history/${myEntry.id}/result`}
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white/10 hover:bg-white/15 active:bg-white/20 border border-white/20 text-white text-sm font-bold transition-colors"
                >
                  Lihat Hasil &amp; Kartu Skor
                </Link>
              )}
              {myEntry?.isPassed && (
                <Link
                  href={`/sertifikat/${myEntry.id}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#D9FA4D] hover:bg-[#C8F03A] active:bg-[#B8E028] text-[#111318] text-sm font-extrabold transition-colors"
                >
                  <IconAward aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span>Sertifikat PDF</span>
                </Link>
              )}
            </>
          ) : (
            <>
              <Link
                href="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-5 rounded-xl bg-[#D9FA4D] hover:bg-[#C8F03A] active:bg-[#B8E028] text-[#111318] text-sm font-extrabold transition-colors text-center"
              >
                Daftar Gratis untuk Ikut Tryout Akbar
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 active:bg-white/20 text-white text-sm font-semibold transition-colors text-center"
              >
                Sudah Punya Akun? Masuk
              </Link>
            </>
          )}
        </div>
      </section>

      {/* User Personal Weekly Rank Summary */}
      {myEntry && (
        <section className="rounded-2xl bg-[#DCFCE7] dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-xs font-extrabold text-[#15803D] dark:text-emerald-300 uppercase tracking-wide">
              Posisimu di Tryout Akbar #{weekly.editionNumber}
            </p>
            <p className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-white tabular-nums">
              Peringkat #{myIndex + 1} dari {ranked.length} peserta{" "}
              {myPercentile !== null && (
                <span className="text-sm font-bold text-[#15803D] dark:text-emerald-300">
                  (Top {Math.max(1, 100 - myPercentile + 1)}%)
                </span>
              )}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <div className="sm:text-right sm:pr-1 flex sm:block items-baseline justify-between">
              <p className="text-xs text-[#475569] dark:text-slate-300 font-semibold">
                Skor Terbaikmu
              </p>
              <p className="text-2xl font-extrabold tabular-nums text-[#0F172A] dark:text-white leading-tight">
                {myEntry.totalScore}
              </p>
            </div>
            <div className={`grid ${myEntry.isPassed ? "grid-cols-2" : "grid-cols-1"} sm:flex gap-2 w-full sm:w-auto`}>
              <Link
                href={`/history/${myEntry.id}/result`}
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#121728] text-[#D9FA4D] text-xs font-extrabold hover:bg-[#1E293B] active:bg-[#0B0F1C] transition-colors text-center"
              >
                Hasil &amp; Kartu
              </Link>
              {myEntry.isPassed && (
                <Link
                  href={`/sertifikat/${myEntry.id}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#15803D] hover:bg-green-800 active:bg-green-900 text-white text-xs font-bold transition-colors text-center"
                >
                  <IconAward aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span>Sertifikat</span>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Weekly Leaderboard Table */}
      <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl overflow-hidden">
        <div className="px-4 sm:px-5 py-4 border-b border-[#DCE4F0] dark:border-[#263348] space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-extrabold">
                  Peringkat Nasional Tryout Akbar #{weekly.editionNumber}
                </h2>
                {ranked.length > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] text-xs font-bold tabular-nums">
                    {passedCount} Lulus PG
                  </span>
                )}
              </div>
              <p className="text-xs text-[#475569] dark:text-slate-400 mt-0.5">
                Diurutkan berdasarkan status Lulus Passing Grade, lalu Total Skor tertinggi minggu ini.
              </p>
            </div>
            <Link
              href="/leaderboard"
              className="inline-flex items-center min-h-[44px] text-xs font-bold text-[#1D5CE5] dark:text-[#60A5FA] hover:underline shrink-0 self-start sm:self-auto"
            >
              Leaderboard Semua Waktu
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
            <Link
              href="/tryout-akbar"
              aria-current={activeMode === "all" ? "page" : undefined}
              className={`inline-flex items-center justify-center min-h-[44px] px-3 sm:px-4 rounded-xl text-xs font-extrabold border transition-colors text-center ${
                activeMode === "all"
                  ? "bg-[#1D5CE5] border-[#1D5CE5] text-white"
                  : "bg-[#F4F7FB] dark:bg-[#1E293B] border-[#DCE4F0] dark:border-[#263348] text-[#0F172A] dark:text-slate-200 hover:border-[#1D5CE5]"
              }`}
            >
              Semua Peserta
            </Link>
            <Link
              href="/tryout-akbar?mode=strict"
              aria-current={activeMode === "strict" ? "page" : undefined}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-xl text-xs font-extrabold border transition-colors text-center ${
                activeMode === "strict"
                  ? "bg-[#121728] dark:bg-[#1E293B] text-[#D9FA4D] border-[#D9FA4D]/65"
                  : "bg-[#F4F7FB] dark:bg-[#1E293B] border-[#DCE4F0] dark:border-[#263348] text-[#0F172A] dark:text-slate-200 hover:border-[#1D5CE5]"
              }`}
            >
              <IconShield aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
              <span>Mode Ketat</span>
            </Link>
          </div>
        </div>

        {ranked.length === 0 ? (
          <div className="p-8 sm:p-10 text-center space-y-2">
            <p className="text-sm font-bold">
              Belum ada peserta selesai untuk Edisi #{weekly.editionNumber}
              {activeMode === "strict" ? " (Mode Ketat)" : ""} minggu ini.
            </p>
            <p className="text-xs text-[#475569] dark:text-slate-400">
              Mulai kerjakan paket di atas untuk menjadi peringkat #1 pertama minggu ini.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Stacked Leaderboard Cards (< sm) so Total & Status PG never clip */}
            <ul className="sm:hidden divide-y divide-[#DCE4F0] dark:divide-[#263348]">
              {ranked.slice(0, 25).map((row, idx) => {
                let sub: SubtestScoreMap = {};
                try {
                  sub = JSON.parse(row.subtestScoresJson);
                } catch {
                  sub = {};
                }
                const isMe = user?.id === row.userId;
                const rankBadgeClass =
                  idx === 0
                    ? "bg-[#FEF3C7] dark:bg-amber-950/70 text-[#92400E] dark:text-[#FACC15] border border-amber-300 dark:border-amber-700"
                    : idx === 1
                      ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600"
                      : idx === 2
                        ? "bg-orange-50 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-800"
                        : "bg-[#F4F7FB] dark:bg-[#1E293B] text-[#475569] dark:text-slate-300 border border-[#DCE4F0] dark:border-[#263348]";
                return (
                  <li
                    key={row.id}
                    className={`p-4 space-y-2.5 ${
                      isMe ? "bg-[#EFF6FF] dark:bg-[#172554]/40" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`inline-flex items-center justify-center min-w-[34px] px-2 py-1 rounded-lg text-xs font-extrabold tabular-nums shrink-0 ${rankBadgeClass}`}
                        >
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 font-bold text-sm text-[#0F172A] dark:text-white">
                            <span className="truncate">
                              {row.user.name}
                              {isMe && (
                                <span className="text-xs text-[#1D5CE5] dark:text-[#60A5FA] ml-1">
                                  (Kamu)
                                </span>
                              )}
                            </span>
                            {row.isProctorVerified && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#DCFCE7] dark:bg-emerald-950/60 text-[#15803D] dark:text-emerald-300 text-[10px] font-extrabold">
                                <IconShield aria-hidden="true" className="w-3 h-3 shrink-0" />
                                <span>Terverifikasi</span>
                              </span>
                            )}
                          </div>
                          {row.user.targetInstansi && (
                            <p className="text-[11px] text-[#475569] dark:text-slate-400 truncate">
                              {row.user.targetInstansi}
                            </p>
                          )}
                        </div>
                      </div>
                      <span
                        className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${
                          row.isPassed
                            ? "bg-[#DCFCE7] dark:bg-emerald-950/60 text-[#15803D] dark:text-emerald-300"
                            : "bg-[#FEE2E2] dark:bg-rose-950/60 text-[#B91C1C] dark:text-rose-300"
                        }`}
                      >
                        {row.isPassed ? "LULUS PG" : "BELUM PG"}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] p-2 text-center tabular-nums">
                      <div>
                        <p className="text-[10px] font-semibold text-[#475569] dark:text-slate-400">TWK</p>
                        <p className="text-xs font-bold text-[#0F172A] dark:text-white">{sub.TWK?.score ?? "-"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-[#475569] dark:text-slate-400">TIU</p>
                        <p className="text-xs font-bold text-[#0F172A] dark:text-white">{sub.TIU?.score ?? "-"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-[#475569] dark:text-slate-400">TKP</p>
                        <p className="text-xs font-bold text-[#0F172A] dark:text-white">{sub.TKP?.score ?? "-"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-[#174AC0] dark:text-[#60A5FA]">TOTAL</p>
                        <p className="text-xs font-extrabold text-[#1D5CE5] dark:text-[#D9FA4D]">{row.totalScore}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Tablet & Desktop Table (sm+) */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-[#0B1120] border-b border-[#DCE4F0] dark:border-[#263348] text-[11px] font-extrabold uppercase text-[#475569] dark:text-slate-400">
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Peserta</th>
                  <th className="py-3 px-4 text-center">TWK</th>
                  <th className="py-3 px-4 text-center">TIU</th>
                  <th className="py-3 px-4 text-center">TKP</th>
                  <th className="py-3 px-4 text-center">Total</th>
                  <th className="py-3 px-4 text-right">Status PG</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4F0] dark:divide-[#263348]">
                {ranked.slice(0, 25).map((row, idx) => {
                  let sub: SubtestScoreMap = {};
                  try {
                    sub = JSON.parse(row.subtestScoresJson);
                  } catch {
                    sub = {};
                  }
                  const isMe = user?.id === row.userId;
                  const rankBadgeClass =
                    idx === 0
                      ? "bg-[#FEF3C7] dark:bg-amber-950/70 text-[#92400E] dark:text-[#FACC15] border border-amber-300 dark:border-amber-700"
                      : idx === 1
                        ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600"
                        : idx === 2
                          ? "bg-orange-50 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-800"
                          : "text-[#475569] dark:text-slate-400";
                  return (
                    <tr
                      key={row.id}
                      className={
                        isMe
                          ? "bg-[#EFF6FF] dark:bg-[#172554]/40 font-bold"
                          : "hover:bg-[#F8FAFC] dark:hover:bg-[#0B1120]/60"
                      }
                    >
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center justify-center min-w-[32px] px-2 py-0.5 rounded-md text-xs font-extrabold tabular-nums ${rankBadgeClass}`}
                        >
                          #{idx + 1}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap items-center gap-1.5 font-bold text-[#0F172A] dark:text-white">
                          <span>
                            {row.user.name}{" "}
                            {isMe && (
                              <span className="text-xs text-[#1D5CE5] dark:text-[#60A5FA]">
                                (Kamu)
                              </span>
                            )}
                          </span>
                          {row.isProctorVerified && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#DCFCE7] dark:bg-emerald-950/60 text-[#15803D] dark:text-emerald-300 text-[10px] font-extrabold">
                              <IconShield className="w-3 h-3 shrink-0" />
                              <span>Terverifikasi</span>
                            </span>
                          )}
                        </div>
                        {row.user.targetInstansi && (
                          <div className="text-[11px] text-[#475569] dark:text-slate-400">
                            {row.user.targetInstansi}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center tabular-nums">
                        {sub.TWK?.score ?? "-"}
                      </td>
                      <td className="py-3 px-4 text-center tabular-nums">
                        {sub.TIU?.score ?? "-"}
                      </td>
                      <td className="py-3 px-4 text-center tabular-nums">
                        {sub.TKP?.score ?? "-"}
                      </td>
                      <td className="py-3 px-4 text-center font-extrabold tabular-nums text-[#1D5CE5] dark:text-[#D9FA4D]">
                        {row.totalScore}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-extrabold ${
                            row.isPassed
                              ? "bg-[#DCFCE7] dark:bg-emerald-950/60 text-[#15803D] dark:text-emerald-300"
                              : "bg-[#FEE2E2] dark:bg-rose-950/60 text-[#B91C1C] dark:text-rose-300"
                          }`}
                        >
                          {row.isPassed ? "LULUS PG" : "BELUM PG"}
                        </span>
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
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Tryout Akbar Mingguan">
        {content}
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#111318] dark:text-[#F8FAFC]">
      <div className="max-w-[1180px] mx-auto px-3 sm:px-6 pt-3 pb-14 space-y-6">
        <LandingNavbar isLoggedIn={false} isAdmin={false} />
        {content}
      </div>
    </div>
  );
}
