import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { IconShield } from "@/components/Icons";
import { compareBknRank, SubtestScoreMap } from "@/lib/scoring";
import { filterFirstSubmissions } from "@/lib/exam-integrity";
import { LeaderboardFormasiFilter } from "./LeaderboardFormasiFilter";

export const dynamic = "force-dynamic";

export default async function LeaderboardPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; formasi?: string; mode?: string }>;
}) {
  const user = await getSessionUser();
  const { package: pkgSlug, formasi: formasiSlug, mode: rawMode } = await searchParams;
  const activeMode = rawMode === "strict" ? "strict" : "all";

  const [packages, formasiList] = await Promise.all([
    prisma.examPackage.findMany({
      where: { isPublished: true, type: "SKD" },
      orderBy: { createdAt: "asc" },
    }),
    prisma.formasi.findMany({ orderBy: { name: "asc" } }),
  ]);

  const activePackage = packages.find((p) => p.slug === pkgSlug) || packages[0];
  const matchedFormasi = formasiList.find((f) => f.slug === formasiSlug);
  const activeFormasi = matchedFormasi ? matchedFormasi.slug : "all";
  const encodedFormasiParam =
    activeFormasi !== "all" ? `&formasi=${encodeURIComponent(activeFormasi)}` : "";

  const rawAttempts = activePackage
    ? await prisma.examAttempt.findMany({
        where: {
          packageId: activePackage.id,
          status: "SUBMITTED",
          ...(activeMode === "strict"
            ? { strictMode: true, isProctorVerified: true }
            : { attemptNumber: 1 }),
          ...(activeFormasi !== "all"
            ? { user: { targetFormasi: { slug: activeFormasi } } }
            : {}),
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              targetInstansi: true,
              targetFormasi: { select: { name: true, slug: true } },
            },
          },
        },
        orderBy: { startedAt: "asc" },
      })
    : [];

  // A verified badge is only trustworthy for a package's first-ever submission.
  const eligibleAttempts =
    activeMode === "strict" ? await filterFirstSubmissions(rawAttempts) : rawAttempts;

  // Deduplicate by userId (best verified score in strict mode, or earliest Attempt #1 in all mode)
  const byUser = new Map<string, (typeof rawAttempts)[number]>();
  for (const a of eligibleAttempts) {
    const prev = byUser.get(a.user.id);
    if (!prev) {
      byUser.set(a.user.id, a);
    } else if (activeMode === "strict" && a.totalScore > prev.totalScore) {
      byUser.set(a.user.id, a);
    }
  }

  const ranked = Array.from(byUser.values())
    .map((a) => {
      let subtestScores: SubtestScoreMap = {};
      try {
        subtestScores = JSON.parse(a.subtestScoresJson);
      } catch {
        subtestScores = {};
      }
      return { ...a, subtestScores };
    })
    .sort(compareBknRank);

  const isSkd = activePackage?.type === "SKD";

  const content = (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 space-y-4">
        <div>
          <h2 className="text-xl font-extrabold">
            {activeMode === "strict"
              ? "Leaderboard Khusus Mode Ujian Ketat BKN"
              : "Leaderboard Nasional (Attempt #1)"}
          </h2>
          <p className="text-sm text-[#49605a] dark:text-[#95ADA5] mt-0.5">
            {activeMode === "strict"
              ? "Peringkat prestisius khusus peserta yang lulus pengawasan Mode Ketat BKN (On-Cam aktif, 0 pelanggaran pindah tab, dan hanya untuk pengumpulan pertama di paket ini)."
              : "Peringkat dihitung hanya dari percobaan pertama setiap peserta agar adil, mengikuti urutan tie-breaker BKN: Status Lulus PG, Total Skor, TKP, TIU, lalu TWK."}
          </p>
        </div>

        {/* 2-Tab Mode Filter: Semua Peserta vs Khusus Mode Ketat */}
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2">
          <a
            href={`/leaderboard?package=${encodeURIComponent(activePackage?.slug || "")}${encodedFormasiParam}`}
            className={`w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl sm:rounded-full text-xs sm:text-sm font-extrabold transition-colors ${
              activeMode === "all"
                ? "bg-[#117560] text-white"
                : "bg-[#F5F8F6] dark:bg-[#182723] border border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560]"
            }`}
          >
            Semua Peserta
          </a>
          <a
            href={`/leaderboard?package=${encodeURIComponent(activePackage?.slug || "")}${encodedFormasiParam}&mode=strict`}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl sm:rounded-full text-xs sm:text-sm font-extrabold transition-colors ${
              activeMode === "strict"
                ? "bg-[#0a1f1b] text-[#5EEAD4] border border-[#5EEAD4]/60"
                : "bg-[#F5F8F6] dark:bg-[#182723] border border-[#DDE6E0] dark:border-[#223630] hover:border-[#0a1f1b]"
            }`}
          >
            <IconShield className="w-4 h-4 shrink-0" />
            <span>Khusus Mode Ketat (Terverifikasi)</span>
          </a>
        </div>

        {/* Package Filter (horizontal swipe strip on mobile so rankings stay above the fold) */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#49605a] dark:text-[#95ADA5]">Pilih Paket Tryout:</p>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0">
            {packages.map((p) => (
              <a
                key={p.id}
                href={`/leaderboard?package=${encodeURIComponent(p.slug)}${encodedFormasiParam}${activeMode === "strict" ? "&mode=strict" : ""}`}
                className={`shrink-0 whitespace-nowrap sm:whitespace-normal inline-flex items-center min-h-[44px] py-2 px-3.5 rounded-lg text-xs font-bold transition-colors ${
                  activePackage?.id === p.id
                    ? "bg-[#117560] text-white"
                    : "bg-[#F5F8F6] dark:bg-[#182723] border border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560]"
                }`}
              >
                {p.title}
              </a>
            ))}
          </div>
        </div>

        {/* Formasi Filter (Compact Dropdown) */}
        <div className="space-y-2 pt-3 border-t border-[#DDE6E0] dark:border-[#223630]">
          <p className="text-xs font-bold text-[#49605a] dark:text-[#95ADA5]">Filter Target Formasi:</p>
          <LeaderboardFormasiFilter
            packageSlug={activePackage?.slug || ""}
            activeFormasi={activeFormasi}
            formasiList={formasiList.map((f) => ({ id: f.id, slug: f.slug, name: f.name }))}
            targetFormasi={
              user?.targetFormasi
                ? { slug: user.targetFormasi.slug, name: user.targetFormasi.name }
                : null
            }
          />
        </div>
      </div>

      {/* Ranking Table (responsive cards on mobile, full table on md+) */}
      <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-4 sm:p-5">
        {ranked.length === 0 ? (
          <div className="p-8 text-center space-y-3">
            <p className="font-bold text-base">Belum ada peserta yang menyelesaikan Attempt #1 untuk filter ini.</p>
            <p className="text-sm text-[#49605a] dark:text-[#95ADA5]">
              Jadilah peserta pertama yang mencetak skor di papan peringkat paket ini!
            </p>
            <Link
              href={user ? "/tryouts/skd" : "/register"}
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#117560] text-white text-sm font-semibold"
            >
              Mulai Simulasi CAT Sekarang
            </Link>
          </div>
        ) : (
          <>
            {/* Mobile Card List (< 768px): zero horizontal scroll or clipped columns */}
            <div className="md:hidden space-y-3">
              {ranked.map((row, idx) => {
                const isMe = user && row.user.id === user.id;
                return (
                  <article
                    key={row.id}
                    className={`rounded-xl border p-3.5 space-y-3 ${
                      isMe
                        ? "bg-[#E6F4F0]/60 dark:bg-[#102b25]/60 border-[#117560]/40 dark:border-[#5EEAD4]/40"
                        : "bg-[#F8FAF9] dark:bg-[#0D1F1B] border-[#DDE6E0] dark:border-[#223630]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="inline-flex items-center justify-center min-w-[34px] h-8 px-1.5 rounded-lg bg-[#0a1f1b] dark:bg-[#182723] text-[#5EEAD4] text-xs font-extrabold tabular-nums shrink-0">
                          #{idx + 1}
                        </span>
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="text-sm font-extrabold text-[#0D1F1B] dark:text-white leading-tight break-words">
                              {row.user.name} {isMe ? "(Kamu)" : ""}
                            </p>
                            {row.isProctorVerified && (
                              <span
                                title="Terverifikasi Mode Ujian Ketat BKN (0 Pelanggaran)"
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#DCFCE7] dark:bg-emerald-950/60 text-[#15803D] dark:text-emerald-300 text-[10px] font-extrabold"
                              >
                                <IconShield className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>Terverifikasi</span>
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#49605a] dark:text-[#95ADA5] truncate">
                            {row.user.targetFormasi?.name || row.user.targetInstansi || "Umum"}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0 space-y-1">
                        <p className="text-xl font-extrabold tabular-nums leading-none text-[#0D1F1B] dark:text-white">
                          {row.totalScore}
                        </p>
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                            row.isPassed
                              ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                              : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
                          }`}
                        >
                          {row.isPassed ? "Lulus PG" : "Belum PG"}
                        </span>
                      </div>
                    </div>

                    {isSkd && (
                      <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-[#DDE6E0] dark:border-[#223630] text-center">
                        {[
                          { label: "TWK", val: row.subtestScores.TWK?.score ?? 0 },
                          { label: "TIU", val: row.subtestScores.TIU?.score ?? 0 },
                          { label: "TKP", val: row.subtestScores.TKP?.score ?? 0 },
                        ].map((s) => (
                          <div
                            key={s.label}
                            className="rounded-lg bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] py-1.5 px-2"
                          >
                            <span className="block text-[10px] font-bold text-[#49605a] dark:text-[#95ADA5]">
                              {s.label}
                            </span>
                            <span className="block text-sm font-extrabold tabular-nums text-[#0D1F1B] dark:text-white">
                              {s.val}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Desktop Full Table (>= 768px) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-[#49605a] dark:text-[#95ADA5] border-b border-[#DDE6E0] dark:border-[#223630]">
                  <tr>
                    <th className="py-2.5 pr-3">Peringkat</th>
                    <th className="py-2.5 px-2">Peserta</th>
                    <th className="py-2.5 px-2">Target Formasi</th>
                    {isSkd && (
                      <>
                        <th className="py-2.5 px-2 text-right">TWK</th>
                        <th className="py-2.5 px-2 text-right">TIU</th>
                        <th className="py-2.5 px-2 text-right">TKP</th>
                      </>
                    )}
                    <th className="py-2.5 px-2 text-right">Total</th>
                    <th className="py-2.5 pl-2 text-right">Status PG</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDE6E0] dark:divide-[#223630]">
                  {ranked.map((row, idx) => {
                    const isMe = user && row.user.id === user.id;
                    return (
                      <tr
                        key={row.id}
                        className={isMe ? "bg-[#E6F4F0]/60 dark:bg-[#102b25]/50 font-semibold" : ""}
                      >
                        <td className="py-3 pr-3 font-extrabold tabular-nums">#{idx + 1}</td>
                        <td className="py-3 px-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span>
                              {row.user.name} {isMe ? "(Kamu)" : ""}
                            </span>
                            {row.isProctorVerified && (
                              <span
                                title="Terverifikasi Mode Ujian Ketat BKN (0 Pelanggaran)"
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#DCFCE7] dark:bg-emerald-950/60 text-[#15803D] dark:text-emerald-300 text-[10px] font-extrabold"
                              >
                                <IconShield className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>Terverifikasi</span>
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-2 text-xs text-[#49605a] dark:text-[#95ADA5]">
                          {row.user.targetFormasi?.name || row.user.targetInstansi || "Umum"}
                        </td>
                        {isSkd && (
                          <>
                            <td className="py-3 px-2 text-right tabular-nums">
                              {row.subtestScores.TWK?.score ?? 0}
                            </td>
                            <td className="py-3 px-2 text-right tabular-nums">
                              {row.subtestScores.TIU?.score ?? 0}
                            </td>
                            <td className="py-3 px-2 text-right tabular-nums">
                              {row.subtestScores.TKP?.score ?? 0}
                            </td>
                          </>
                        )}
                        <td className="py-3 px-2 text-right font-extrabold tabular-nums">
                          {row.totalScore}
                        </td>
                        <td className="py-3 pl-2 text-right">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-bold ${
                              row.isPassed
                                ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                                : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
                            }`}
                          >
                            {row.isPassed ? "Lulus PG" : "Belum PG"}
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
      </div>
    </div>
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Leaderboard">
        {content}
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8F6] dark:bg-[#08110F] text-[#0D1F1B] dark:text-[#F8FAF9]">
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {content}
      </main>
    </div>
  );
}
