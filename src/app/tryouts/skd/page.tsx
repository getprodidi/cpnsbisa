import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { IconShield } from "@/components/Icons";
import { StartExamButton } from "@/components/StartExamButton";
import { parsePassingGrade } from "@/lib/scoring";
import { getCurrentWeeklyAkbarWindow } from "@/lib/tryout-akbar";

export const dynamic = "force-dynamic";

export default async function TryoutsSkdPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; tab?: string }>;
}) {
  const user = await requireUser();
  const { q, tab } = await searchParams;
  const query = (q || "").trim().toLowerCase();
  const activeTab = (tab || "all").toLowerCase();

  const weekly = getCurrentWeeklyAkbarWindow();
  const [packages, userAttempts, weeklyStrictAttempts] = await Promise.all([
    prisma.examPackage.findMany({
      where: {
        isPublished: true,
        type: { in: ["SKD", "MINI_DRILL"] },
      },
      include: { _count: { select: { questions: true } } },
      orderBy: [{ durationMinutes: "desc" }, { createdAt: "desc" }],
    }),
    prisma.examAttempt.findMany({
      where: { userId: user.id },
      orderBy: { startedAt: "desc" },
    }),
    prisma.examAttempt.findMany({
      where: {
        userId: user.id,
        strictMode: true,
        startedAt: { gte: weekly.startUtc, lte: weekly.endUtc },
      },
      select: { packageId: true },
    }),
  ]);
  const strictUsedByPkg = new Map<string, number>();
  for (const a of weeklyStrictAttempts) {
    strictUsedByPkg.set(a.packageId, (strictUsedByPkg.get(a.packageId) || 0) + 1);
  }

  const classifyPkgCategory = (pkg: (typeof packages)[number]): "skd" | "twk" | "tiu" | "tkp" | "figural" => {
    if (pkg.type === "SKD") return "skd";
    const s = `${pkg.slug} ${pkg.title}`.toLowerCase();
    if (s.includes("figural") || s.includes("spasial")) return "figural";
    if (s.includes("twk")) return "twk";
    if (s.includes("tkp")) return "tkp";
    return "tiu";
  };

  const tabCounts = {
    all: packages.length,
    skd: packages.filter((p) => classifyPkgCategory(p) === "skd").length,
    twk: packages.filter((p) => classifyPkgCategory(p) === "twk").length,
    tiu: packages.filter((p) => classifyPkgCategory(p) === "tiu").length,
    tkp: packages.filter((p) => classifyPkgCategory(p) === "tkp").length,
    figural: packages.filter((p) => classifyPkgCategory(p) === "figural").length,
  };

  const tabFiltered =
    activeTab === "all"
      ? packages
      : packages.filter((p) => classifyPkgCategory(p) === activeTab);

  const filtered = query
    ? tabFiltered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
      )
    : tabFiltered;

  const byScaleDesc = (
    a: (typeof packages)[number],
    b: (typeof packages)[number]
  ) =>
    b._count.questions - a._count.questions ||
    b.createdAt.getTime() - a.createdAt.getTime();

  const skdTerpaduPackages = filtered
    .filter((p) => p.type === "SKD")
    .sort(byScaleDesc);
  const miniDrillPackages = filtered
    .filter((p) => p.type === "MINI_DRILL")
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime() || b._count.questions - a._count.questions);

  const now = new Date();

  const renderPackageCard = (pkg: (typeof packages)[number]) => {
    const pkgAttempts = userAttempts.filter((a) => a.packageId === pkg.id);
    const openAttempt = pkgAttempts.find(
      (a) => a.status === "IN_PROGRESS" && !a.strictMode && a.expiresAt > now
    );
    const bestSubmitted = pkgAttempts
      .filter((a) => a.status === "SUBMITTED")
      .sort((a, b) => b.totalScore - a.totalScore)[0];
    const pg = parsePassingGrade(pkg.passingGradeJson);
    const isMini = pkg.type === "MINI_DRILL";
    const pkgStrictRemaining = Math.max(0, 3 - (strictUsedByPkg.get(pkg.id) || 0));

    return (
      <article
        key={pkg.id}
        className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5"
      >
        <div className="space-y-2.5 sm:space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                isMini
                  ? "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300"
                  : "bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA]"
              }`}
            >
              {isMini ? "MINI DRILL" : "SKD TERPADU"}
            </span>
            {bestSubmitted ? (
              <span className="px-2.5 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold tabular-nums">
                Skor Terbaik: {bestSubmitted.totalScore}
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold">
                GRATIS
              </span>
            )}
          </div>

          <h3 className="text-base sm:text-lg font-extrabold leading-snug">{pkg.title}</h3>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            {pkg.description}
          </p>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
            <span className="px-2.5 py-1 rounded-lg bg-[#F4F7FB] dark:bg-[#1E293B]">
              {pkg._count.questions} soal
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#F4F7FB] dark:bg-[#1E293B]">
              {pkg.durationMinutes} menit
            </span>
            {Object.entries(pg).map(([k, v]) => (
              <span key={k} className="px-2.5 py-1 rounded-lg bg-[#F4F7FB] dark:bg-[#1E293B]">
                PG {k}: {v}
              </span>
            ))}
            {!isMini && openAttempt && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#121728] dark:bg-[#1E293B] border border-[#121728] dark:border-[#D9FA4D]/50 text-[#D9FA4D] font-bold tabular-nums">
                <IconShield aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                <span>Ketat: {pkgStrictRemaining}/3</span>
              </span>
            )}
          </div>
        </div>

        <div className="pt-3.5 sm:pt-4 border-t border-[#DCE4F0] dark:border-[#263348] flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5 sm:gap-3">
          {openAttempt ? (
            <Link
              href={`/exam/${openAttempt.id}`}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-4 rounded-xl bg-[#B45309] hover:bg-[#92400E] active:bg-[#78350F] active:scale-[0.99] text-white text-sm font-semibold transition-all"
            >
              Lanjutkan Sesi Berjalan
            </Link>
          ) : (
            <StartExamButton
              packageId={pkg.id}
              label={bestSubmitted ? "Kerjakan Ulang" : "Mulai Simulasi CAT"}
              forceNew={Boolean(bestSubmitted)}
              allowStrictMode={!isMini}
              strictRemaining={!isMini ? pkgStrictRemaining : undefined}
              strictBadgeEligible={isMini ? undefined : !bestSubmitted}
            />
          )}

          {bestSubmitted && (
            <Link
              href={`/history/${bestSubmitted.id}/review`}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#1E293B] hover:border-[#1D5CE5] active:bg-[#E8F1FD] dark:active:bg-[#172554] text-sm font-semibold text-[#1D5CE5] dark:text-[#60A5FA] transition-colors sm:border-0 sm:bg-transparent sm:dark:bg-transparent sm:px-2 sm:hover:underline"
            >
              Pembahasan Terakhir
            </Link>
          )}
        </div>
      </article>
    );
  };

  return (
    <AppShell user={user} mode="member" title="Tryout SKD & Mini Drill">
      <div className="space-y-4 sm:space-y-6">
        {/* Banner Tryout Akbar Mingguan */}
        <section className="rounded-2xl bg-[#121728] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 border border-[#263348]">
          <div className="space-y-1">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9FA4D] text-[#111318] text-[11px] font-extrabold">
              EVENT SERENTAK MINGGUAN
            </span>
            <h2 className="text-base sm:text-lg font-extrabold leading-snug">
              Tryout Akbar Nasional CPNS 2026 + Kartu Skor 9:16
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Adu skor serentak minggu ini, pantau peringkat nasional mingguan, dan unduh kartu skor siap share ke IG Story / TikTok.
            </p>
          </div>
          <Link
            href="/tryout-akbar"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#D9FA4D] hover:bg-[#C8F03A] active:bg-[#B8E028] text-[#111318] text-xs sm:text-sm font-extrabold shrink-0 transition-colors"
          >
            Buka Tryout Akbar
          </Link>
        </section>

        <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-4 sm:p-5 space-y-3.5 sm:space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold">Paket Simulasi CAT SKD (100% Gratis)</h2>
                <span className="px-2.5 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-emerald-950/60 text-[#15803D] dark:text-emerald-300 text-[11px] font-extrabold">
                  Update +100 Soal / 07.00 WIB
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Mode Standar bebas diulang. <strong>Mode Ketat BKN</strong> (maks 3x/minggu per paket, wajib Fullscreen &amp; On-Cam lokal) memberi badge Terverifikasi pada pengumpulan pertama.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 shrink-0">
              <Link
                href="/trik-tiu"
                className="inline-flex items-center justify-center min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-[#E8F1FD] dark:bg-[#172554] hover:bg-[#DBEAFE] dark:hover:bg-[#1E3A8A] border border-[#BFD6F9] dark:border-[#2A4A8A] text-[#174AC0] dark:text-[#93C5FD] text-xs sm:text-sm font-bold transition-colors"
              >
                Trik Cepat TIU
              </Link>
              <Link
                href="/materials"
                className="inline-flex items-center justify-center min-h-[44px] px-3.5 sm:px-4 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] hover:border-[#1D5CE5] active:bg-[#E8F1FD] dark:active:bg-[#172554] text-xs sm:text-sm font-semibold transition-colors"
              >
                Baca Rangkuman
              </Link>
            </div>
          </div>

          {/* Subtest Filter Tabs (single horizontal swipe row on mobile to keep first card above the fold) */}
          <nav
            aria-label="Filter kategori tryout SKD"
            className="flex items-center gap-2 pt-3 border-t border-[#DCE4F0] dark:border-[#263348] overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0"
          >
            {[
              { id: "all", label: `Semua (${tabCounts.all})` },
              { id: "skd", label: `Full SKD (${tabCounts.skd})` },
              { id: "twk", label: `TWK (${tabCounts.twk})` },
              { id: "tiu", label: `TIU (${tabCounts.tiu})` },
              { id: "tkp", label: `TKP (${tabCounts.tkp})` },
              { id: "figural", label: `Figural (${tabCounts.figural})` },
            ].map((item) => {
              const isAct = activeTab === item.id;
              const href =
                item.id === "all"
                  ? query
                    ? `/tryouts/skd?q=${encodeURIComponent(q || "")}`
                    : "/tryouts/skd"
                  : query
                    ? `/tryouts/skd?tab=${item.id}&q=${encodeURIComponent(q || "")}`
                    : `/tryouts/skd?tab=${item.id}`;
              return (
                // Native anchor ensures query-param tab filter switches reliably across dynamic App Router segments
                <a
                  key={item.id}
                  href={href}
                  aria-current={isAct ? "page" : undefined}
                  className={`shrink-0 whitespace-nowrap inline-flex items-center min-h-[44px] px-3.5 rounded-full text-xs font-extrabold transition-colors active:scale-[0.98] ${
                    isAct
                      ? "bg-[#1D5CE5] text-white"
                      : "bg-[#F4F7FB] dark:bg-[#1E293B] text-[#334155] dark:text-slate-200 border border-[#DCE4F0] dark:border-[#263348] hover:border-[#1D5CE5]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {query && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span>
              Hasil pencarian untuk <strong>{q}</strong> ({filtered.length} paket)
            </span>
            <Link
              href="/tryouts/skd"
              className="inline-flex items-center min-h-[44px] px-2 text-[#1D5CE5] dark:text-[#60A5FA] font-semibold hover:underline"
            >
              Reset filter
            </Link>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-6 sm:p-8 text-center space-y-2">
            <p className="font-bold">Tidak ada paket yang cocok dengan kata kunci tersebut.</p>
            <Link
              href="/tryouts/skd"
              className="inline-flex items-center justify-center min-h-[44px] px-3 text-sm font-semibold text-[#1D5CE5] dark:text-[#60A5FA] hover:underline"
            >
              Tampilkan semua paket SKD
            </Link>
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-8">
            {skdTerpaduPackages.length > 0 && (
              <section className="space-y-3.5 sm:space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-[#0F172A] dark:text-white">
                        Tryout SKD Terpadu
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] text-xs font-bold tabular-nums">
                        {skdTerpaduPackages.length} Paket
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] mt-0.5">
                      Simulasi CAT gabungan TWK, TIU, dan TKP lengkap dengan Passing Grade resmi &amp; Leaderboard Nasional.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
                  {skdTerpaduPackages.map(renderPackageCard)}
                </div>
              </section>
            )}

            {skdTerpaduPackages.length > 0 && miniDrillPackages.length > 0 && (
              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-[#DCE4F0] dark:border-[#263348]" />
                <span className="mx-3 text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                  Latihan Tambahan
                </span>
                <div className="flex-grow border-t border-[#DCE4F0] dark:border-[#263348]" />
              </div>
            )}

            {miniDrillPackages.length > 0 && (
              <section className="space-y-3.5 sm:space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-[#0F172A] dark:text-white">
                        Mini Drill &amp; Latihan Fokus
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold tabular-nums">
                        {miniDrillPackages.length} Paket
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] mt-0.5">
                      Paket latihan cepat untuk mengasah kecepatan tempo (54 detik/soal) dan ketajaman per subtes.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
                  {miniDrillPackages.map(renderPackageCard)}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
