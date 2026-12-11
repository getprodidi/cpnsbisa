import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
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

export const metadata: Metadata = buildPublicMetadata({
  path: "/tryout-akbar",
  title: "Tryout Akbar Nasional SKD CPNS 2026 Gratis",
  description:
    "Ikuti Tryout Akbar SKD CPNS 2026 serentak mingguan (110 soal) gratis, cek peringkat nasional live, dan unduh sertifikat PDF serta kartu skor 9:16.",
});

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
      <section className="rounded-2xl bg-white dark:bg-[#131917] text-[#101A17] dark:text-[#F2F7F4] p-5 sm:p-8 border border-[#E5E3DB] dark:border-[#25302C] space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-semibold">
              <IconTrophy aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
              <span>Tryout Akbar #{weekly.editionNumber}</span>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#D8E2DD] text-xs font-medium">
              {weekly.rangeLabel}
            </span>
          </div>
          <AkbarCountdown endsAtIso={weekly.endsAtIso} />
        </div>

        <div className="space-y-2">
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold tracking-[-0.02em] leading-[1.15]">
            {featuredPkg ? featuredPkg.title : "Tryout Akbar SKD CPNS 2026"}
          </h1>
          <p className="text-[15px] text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl leading-[1.72]">
            Kerjakan paket SKD serentak bersama peserta CPNS se-Indonesia minggu ini, pantau
            peringkat nasional mingguan secara real-time, lalu unduh Sertifikat Kelulusan PDF A4
            dan Kartu Skor 9:16.
          </p>
        </div>

        {/* Structured 4-Tile Event Metrics */}
        {featuredPkg && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3 sm:p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] inline-flex items-center gap-1.5">
                <IconExam aria-hidden="true" className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
                <span>Jumlah Soal</span>
              </p>
              <p className="text-base sm:text-lg font-extrabold tabular-nums">
                {featuredPkg._count.questions} Soal
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3 sm:p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] inline-flex items-center gap-1.5">
                <IconClock aria-hidden="true" className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
                <span>Durasi CAT</span>
              </p>
              <p className="text-base sm:text-lg font-extrabold tabular-nums">
                {featuredPkg.durationMinutes} Menit
              </p>
              {featuredPkg.durationMinutes === 100 && (
                <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                  130 mnt disabilitas netra
                </p>
              )}
            </div>

            <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3 sm:p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] inline-flex items-center gap-1.5">
                <IconUser aria-hidden="true" className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
                <span>Peserta Minggu Ini</span>
              </p>
              <p className="text-base sm:text-lg font-extrabold tabular-nums">
                {ranked.length} Peserta
              </p>
            </div>

            {user ? (
              <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3 sm:p-3.5 space-y-1">
                <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] inline-flex items-center gap-1.5">
                  <IconShield aria-hidden="true" className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
                  <span>Kuota Mode Ketat</span>
                </p>
                <p className="text-base sm:text-lg font-extrabold tabular-nums">
                  {strictRemaining} / 3 Sisa
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3 sm:p-3.5 space-y-1">
                <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] inline-flex items-center gap-1.5">
                  <IconCheckCircle aria-hidden="true" className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
                  <span>Akses Event</span>
                </p>
                <p className="text-base sm:text-lg font-extrabold">100% Gratis</p>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 pt-3 border-t border-[#E5E3DB] dark:border-[#25302C]">
          {featuredPkg && user ? (
            <>
              <StartExamButton
                packageId={featuredPkg.id}
                label={myEntry ? "Perbaiki Skor (Standar)" : "Ikut Tryout Akbar (Standar)"}
                forceNew={Boolean(myEntry)}
                allowStrictMode
                strictRemaining={strictRemaining}
                strictBadgeEligible={submittedOnFeatured === 0}
                allowNetraDuration={featuredPkg.durationMinutes === 100}
              />
              {myEntry && (
                <Link
                  href={`/history/${myEntry.id}/result`}
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] text-sm font-semibold transition-colors"
                >
                  Lihat Hasil &amp; Kartu Skor
                </Link>
              )}
              {myEntry?.isPassed && (
                <Link
                  href={`/sertifikat/${myEntry.id}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] hover:bg-[#DDECE4] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] text-sm font-semibold transition-colors"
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
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors text-center"
              >
                Daftar Gratis untuk Ikut Tryout Akbar
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#DDDAD0] dark:border-[#25302C] bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-sm font-semibold transition-colors text-center"
              >
                Sudah Punya Akun? Masuk
              </Link>
            </>
          )}
        </div>
      </section>

      {/* User Personal Weekly Rank Summary */}
      {myEntry && (
        <section className="rounded-2xl bg-[#F3F2EC] dark:bg-[#161F1C] border border-[#E5E3DB] dark:border-[#26342F] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] uppercase tracking-wide">
              Posisimu di Tryout Akbar #{weekly.editionNumber}
            </p>
            <p className="text-base sm:text-lg font-extrabold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
              Peringkat #{myIndex + 1} dari {ranked.length} peserta{" "}
              {myPercentile !== null && (
                <span className="text-sm font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                  (Top {Math.max(1, 100 - myPercentile + 1)}%)
                </span>
              )}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <div className="sm:text-right sm:pr-1 flex sm:block items-baseline justify-between">
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] font-semibold">
                Skor Terbaikmu
              </p>
              <p className="text-2xl font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4] leading-tight">
                {myEntry.totalScore}
              </p>
            </div>
            <div className={`grid ${myEntry.isPassed ? "grid-cols-2" : "grid-cols-1"} sm:flex gap-2 w-full sm:w-auto`}>
              <Link
                href={`/history/${myEntry.id}/result`}
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] text-xs font-bold hover:border-[#117560] transition-colors text-center"
              >
                Hasil &amp; Kartu
              </Link>
              {myEntry.isPassed && (
                <Link
                  href={`/sertifikat/${myEntry.id}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs font-bold transition-colors text-center"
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
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl overflow-hidden">
        <div className="px-4 sm:px-5 py-4 border-b border-[#E5E3DB] dark:border-[#25302C] space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-extrabold">
                  Peringkat Nasional Tryout Akbar #{weekly.editionNumber}
                </h2>
                {ranked.length > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold tabular-nums">
                    {passedCount} Lulus PG
                  </span>
                )}
              </div>
              <p className="text-xs text-[#3B4A45] dark:text-slate-400 mt-0.5">
                Diurutkan berdasarkan status Lulus Passing Grade, lalu Total Skor tertinggi minggu ini.
              </p>
            </div>
            <Link
              href="/leaderboard"
              className="inline-flex items-center min-h-[44px] text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline shrink-0 self-start sm:self-auto"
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
                  ? "bg-[#117560] border-[#117560] text-white"
                  : "bg-[#F3F2EC] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-slate-200 hover:border-[#117560]"
              }`}
            >
              Semua Peserta
            </Link>
            <Link
              href="/tryout-akbar?mode=strict"
              aria-current={activeMode === "strict" ? "page" : undefined}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-xl text-xs font-bold border transition-colors text-center ${
                activeMode === "strict"
                  ? "bg-[#117560] dark:bg-[#5EEAD4] border-[#117560] dark:border-[#5EEAD4] text-white dark:text-[#0C100F]"
                  : "bg-[#FAF9F5] dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560]"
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
            <p className="text-xs text-[#3B4A45] dark:text-slate-400">
              Mulai kerjakan paket di atas untuk menjadi peringkat #1 pertama minggu ini.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Stacked Leaderboard Cards (< sm) so Total & Status PG never clip */}
            <ul className="sm:hidden divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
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
                        : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-slate-300 border border-[#E5E3DB] dark:border-[#25302C]";
                return (
                  <li
                    key={row.id}
                    className={`p-4 space-y-2.5 ${
                      isMe ? "bg-[#EBF3EF] dark:bg-[#172420]/40" : ""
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
                          <div className="flex flex-wrap items-center gap-1.5 font-bold text-sm text-[#101A17] dark:text-white">
                            <span className="truncate">
                              {row.user.name}
                              {isMe && (
                                <span className="text-xs text-[#117560] dark:text-[#5EEAD4] ml-1">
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
                            <p className="text-[11px] text-[#3B4A45] dark:text-slate-400 truncate">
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

                    <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-2 text-center tabular-nums">
                      <div>
                        <p className="text-[10px] font-semibold text-[#3B4A45] dark:text-slate-400">TWK</p>
                        <p className="text-xs font-bold text-[#101A17] dark:text-white">{sub.TWK?.score ?? "-"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-[#3B4A45] dark:text-slate-400">TIU</p>
                        <p className="text-xs font-bold text-[#101A17] dark:text-white">{sub.TIU?.score ?? "-"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-[#3B4A45] dark:text-slate-400">TKP</p>
                        <p className="text-xs font-bold text-[#101A17] dark:text-white">{sub.TKP?.score ?? "-"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-[#0F6855] dark:text-[#5EEAD4]">TOTAL</p>
                        <p className="text-xs font-extrabold text-[#117560] dark:text-[#5EEAD4]">{row.totalScore}</p>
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
                <tr className="bg-[#FAF9F5] dark:bg-[#0C100F] border-b border-[#E5E3DB] dark:border-[#25302C] text-[11px] font-extrabold uppercase text-[#3B4A45] dark:text-slate-400">
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Peserta</th>
                  <th className="py-3 px-4 text-center">TWK</th>
                  <th className="py-3 px-4 text-center">TIU</th>
                  <th className="py-3 px-4 text-center">TKP</th>
                  <th className="py-3 px-4 text-center">Total</th>
                  <th className="py-3 px-4 text-right">Status PG</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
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
                          : "text-[#3B4A45] dark:text-slate-400";
                  return (
                    <tr
                      key={row.id}
                      className={
                        isMe
                          ? "bg-[#EBF3EF] dark:bg-[#172420]/40 font-bold"
                          : "hover:bg-[#FAF9F5] dark:hover:bg-[#0C100F]/60"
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
                        <div className="flex flex-wrap items-center gap-1.5 font-bold text-[#101A17] dark:text-white">
                          <span>
                            {row.user.name}{" "}
                            {isMe && (
                              <span className="text-xs text-[#117560] dark:text-[#5EEAD4]">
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
                          <div className="text-[11px] text-[#3B4A45] dark:text-slate-400">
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
                      <td className="py-3 px-4 text-center font-extrabold tabular-nums text-[#117560] dark:text-[#5EEAD4]">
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
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Tryout Akbar Nasional Mingguan SKD CPNS 2026",
            description:
              "Tryout Akbar SKD CPNS 2026 serentak mingguan 110 soal CAT BKN gratis lengkap dengan leaderboard nasional real-time, Mode Ketat BKN, dan sertifikat PDF.",
            path: "/tryout-akbar",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Tryout Akbar Mingguan", path: "/tryout-akbar" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content" className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-14">
        {content}
      </main>
      <SiteFooter />
    </div>
  );
}
