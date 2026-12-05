import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { LandingHeroShowcase } from "@/components/LandingHeroShowcase";
import { LandingPwaInstallSection } from "@/components/LandingPwaInstallSection";
import { LandingVideoGuideSection } from "@/components/LandingVideoGuideSection";
import { LandingCountdownStrip } from "@/components/LandingCountdownStrip";
import { LandingTestimonialsSection } from "@/components/LandingTestimonialsSection";
import { LandingFaqSection } from "@/components/LandingFaqSection";
import { buildLandingFaqItems } from "@/lib/landing-faq";
import { CHANGELOG_RELEASES } from "@/lib/changelog-data";
import { getCasnNasionalSchedule } from "@/lib/bkn-tahapan";
import { formatReviewerDisplayName, parseReviewTags } from "@/lib/tryout-review";
import { sanitizeSafeHref } from "@/lib/safe-redirect";
import {
  CpnsLogoMark,
  IconBook,
  IconBookmark,
  IconChart,
  IconCheckCircle,
  IconSearch,
} from "@/components/Icons";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [
    user,
    packages,
    formasiList,
    questionCount,
    materialCount,
    sampleQuestion,
    subtestCountsRaw,
    tutorialVideos,
    nasionalSchedule,
    latestAnnouncement,
    approvedReviews,
    reviewStats,
  ] = await Promise.all([
    getSessionUser(),
    prisma.examPackage.findMany({
      where: { isPublished: true },
      include: {
        formasi: { select: { name: true } },
        _count: { select: { questions: true } },
      },
      orderBy: { createdAt: "asc" },
    }),
    prisma.formasi.findMany({
      include: { _count: { select: { packages: true } } },
      orderBy: { name: "asc" },
    }),
    prisma.question.count(),
    prisma.studyMaterial.count({ where: { isPublished: true } }),
    // The hero sample reveals its answer, so it never comes from a sealed tryout (SKD) package.
    prisma.question.findFirst({
      where: {
        package: { isPublished: true, type: { not: "SKD" } },
        topic: { subtest: { code: "TWK" } },
      },
      include: {
        topic: { include: { subtest: true } },
        options: { orderBy: { label: "asc" } },
      },
    }),
    prisma.subtest.findMany({
      include: {
        topics: {
          include: { _count: { select: { questions: true } } },
        },
      },
    }),
    prisma.tutorialVideo.findMany({
      where: { isActive: true },
      orderBy: [{ orderNumber: "asc" }, { createdAt: "desc" }],
      take: 12,
    }),
    getCasnNasionalSchedule(),
    prisma.announcement.findFirst({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.tryoutReview.findMany({
      where: {
        isApproved: true,
        allowPublic: true,
        comment: { not: "" },
      },
      include: {
        user: { select: { name: true, targetInstansi: true } },
        package: { select: { title: true } },
        attempt: { select: { isPassed: true } },
      },
      orderBy: [{ rating: "desc" }, { createdAt: "desc" }],
      take: 6,
    }),
    prisma.tryoutReview.aggregate({
      _count: { id: true },
      _avg: { rating: true },
    }),
  ]);

  const primaryCtaHref = user ? (user.role === "ADMIN" ? "/admin" : "/dashboard") : "/register";

  const subtestTotals: Record<string, number> = { TWK: 0, TIU: 0, TKP: 0, SKB: 0 };
  for (const s of subtestCountsRaw) {
    subtestTotals[s.code] = s.topics.reduce((acc, t) => acc + t._count.questions, 0);
  }
  const maxSubCount = Math.max(...Object.values(subtestTotals), 1);

  const skdAkbarCount = packages.filter(
    (p) => p.type === "SKD" && p._count.questions >= 110
  ).length;
  const skdDrillPackages = packages.filter(
    (p) => p.type !== "SKB" && !(p.type === "SKD" && p._count.questions >= 110)
  );
  const skdDrillCount = skdDrillPackages.length;
  const skdDrillQuestions = skdDrillPackages.reduce((acc, p) => acc + p._count.questions, 0);

  const faqItems = buildLandingFaqItems({
    questionCount,
    packageCount: packages.length,
    materialCount,
    formasiCount: formasiList.length,
  });

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#F5F8F6] dark:bg-[#08110F] text-[#0D1F1B] dark:text-[#F2FAF7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-[1680px] mx-auto px-2.5 sm:px-4 lg:px-6 2xl:px-8 pt-2.5 sm:pt-4">
        {/* Live BKN CASN 2026 countdown bar */}
        <LandingCountdownStrip schedule={nasionalSchedule} />

        <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />

        <main id="main-content">
          {/* Hero botanical mint-mist editorial canvas */}
          <section className="relative rounded-b-3xl sm:rounded-b-[32px] 2xl:rounded-b-[40px] bg-gradient-to-b from-[#E4F5EF] via-[#D8EFE7] to-[#CBEAE0] dark:from-[#0c211d] dark:via-[#102B25] dark:to-[#14342D] overflow-hidden border-b border-x border-[#BFE0D4] dark:border-[#1F473E]">
            <div className="px-4 sm:px-8 lg:px-12 2xl:px-16 pt-6 pb-8 sm:pt-10 sm:pb-12 xl:pt-12 xl:pb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <a
                  href="#pembaruan-terbaru"
                  className="inline-flex items-center gap-2 max-w-full min-h-[44px] px-3.5 py-1.5 rounded-full bg-white/85 hover:bg-white dark:bg-[#101b18]/85 dark:hover:bg-[#101b18] border border-white/90 dark:border-white/15 text-xs font-bold text-[#0d1f1b] dark:text-white transition-colors shadow-xs"
                >
                  <span className="px-2 py-0.5 rounded-full bg-[#0a1f1b] dark:bg-[#5EEAD4] text-white dark:text-[#0d1f1b] font-mono text-[11px] font-extrabold shrink-0">
                    {CHANGELOG_RELEASES[0].version}
                  </span>
                  <span className="truncate">{CHANGELOG_RELEASES[0].shortTitle}</span>
                </a>

                <h1 className="text-[clamp(2.1rem,4.3vw,4.15rem)] font-extrabold tracking-tight leading-[1.08] text-[#0d1f1b] dark:text-white">
                  Latihan terukur.
                  <span className="block text-[#0A5042] dark:text-[#5EEAD4]">
                    Lulus CPNS lebih siap.
                  </span>
                </h1>

                <p className="text-sm sm:text-base xl:text-lg text-[#2d423c] dark:text-[#C3D2C8] max-w-xl leading-relaxed">
                  CPNSbisa! membantu peserta menguasai kisi-kisi resmi PermenPANRB lewat rangkuman
                  materi, simulasi CAT ber-timer, pembahasan lengkap per nomor, dan bank soal
                  terupdate rutin.
                </p>

                {/* Primary Mint Pill CTA + Secondary Action (full-width aligned on mobile, pill pair on sm+) */}
                <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                  <Link
                    href={primaryCtaHref}
                    className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 min-h-[50px] pl-6 pr-2.5 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-sm sm:text-base font-bold transition-colors shadow-sm"
                  >
                    <span>{user ? "Lanjut ke Dashboard" : "Mulai Latihan Gratis"}</span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full bg-[#0a1f1b] text-white inline-flex items-center justify-center text-sm shrink-0"
                    >
                      →
                    </span>
                  </Link>

                  <a
                    href="#pratinjau-cat"
                    className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2.5 min-h-[50px] px-5 rounded-full bg-white/85 hover:bg-white dark:bg-[#101b18]/80 dark:hover:bg-[#101b18] border border-white/80 dark:border-white/15 text-[#0d1f1b] dark:text-white text-sm font-semibold transition-colors"
                  >
                    <span>Coba Soal CAT</span>
                    <span
                      aria-hidden="true"
                      className="w-6 h-6 rounded-full border border-[#0d1f1b]/25 dark:border-white/30 inline-flex items-center justify-center text-[10px] shrink-0"
                    >
                      ▶
                    </span>
                  </a>
                </div>

                {/* Real DB Evidence Strip (honest factual summary, no fake ratings/avatars) */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-semibold text-[#182723] dark:text-[#C3D2C8]">
                  <span className="inline-flex items-center gap-1.5">
                    <IconCheckCircle className="w-4 h-4 text-[#166534] dark:text-[#4ADE80]" />
                    {questionCount.toLocaleString("id-ID")} soal terverifikasi
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <IconCheckCircle className="w-4 h-4 text-[#166534] dark:text-[#4ADE80]" />
                    {formasiList.length} formasi SKB
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <IconCheckCircle className="w-4 h-4 text-[#166534] dark:text-[#4ADE80]" />
                    100% gratis selamanya
                  </span>
                </div>
              </div>

              {/* Right Visual: Single Glassmorphism Accent Card (R-10 dose cap: 1 element) showing real DB distribution */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-full max-w-md rounded-3xl bg-white/80 dark:bg-[#101b18]/85 backdrop-blur-md border border-white/80 dark:border-white/15 p-5 sm:p-6 shadow-lg space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-[#2d423c] dark:text-[#C3D2C8]">
                        Distribusi Bank Soal Aktif
                      </p>
                      <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#117560] dark:text-[#5EEAD4] tabular-nums mt-0.5">
                        {questionCount.toLocaleString("id-ID")} Soal
                      </p>
                      <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">
                        Siap dikerjakan di {packages.length} paket CAT
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#E6F4F0] dark:bg-[#102B25] border border-[#B8DDD2] dark:border-[#1F473E] text-[#0A5042] dark:text-[#5EEAD4] text-xs font-extrabold">
                      LIVE DB
                    </span>
                  </div>

                  {/* Mini Bar Chart showing real DB question balance */}
                  <div className="flex items-end gap-3 sm:gap-4 pt-2 px-1 min-h-[136px]">
                    {(["TWK", "TIU", "TKP", "SKB"] as const).map((code, idx) => {
                      const val = subtestTotals[code] || 0;
                      const heightPx = Math.max(28, Math.round((val / maxSubCount) * 88));
                      const barColor =
                        idx === 1
                          ? "bg-[#2DD4BF] dark:bg-[#5EEAD4] border border-[#0D1F1B]/10"
                          : idx === 2
                            ? "bg-[#0A1F1B] dark:bg-[#95ADA5]"
                            : "bg-[#117560] dark:bg-[#19806B]";
                      return (
                        <div
                          key={code}
                          className="flex-1 flex flex-col items-center justify-end gap-1.5"
                        >
                          <span className="text-xs font-extrabold tabular-nums text-[#0d1f1b] dark:text-white">
                            {val}
                          </span>
                          <div
                            className={`w-full rounded-t-xl transition-all ${barColor}`}
                            style={{ height: `${heightPx}px` }}
                          />
                          <span className="text-xs font-bold text-[#2d423c] dark:text-[#C3D2C8]">
                            {code}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between text-xs">
                    <span className="text-[#2d423c] dark:text-[#C3D2C8] font-medium">
                      Termasuk {skdAkbarCount} Tryout Akbar 110 Soal + {skdDrillCount} Paket Drill SKD
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 5-card program strip */}
            <div
              id="program-skd"
              className="px-4 sm:px-8 lg:px-12 2xl:px-16 pb-6 sm:pb-8 xl:pb-10"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 xl:gap-4 items-stretch">
                <Link
                  href="/tryout-akbar"
                  className="group rounded-2xl bg-white dark:bg-[#101b18] border border-white/90 dark:border-[#223630] p-5 flex flex-col justify-between gap-4 hover:border-[#117560] transition-colors shadow-xs"
                >
                  <div>
                    <h2 className="text-sm font-extrabold text-[#0d1f1b] dark:text-white group-hover:text-[#117560] dark:group-hover:text-[#5EEAD4]">
                      Tryout Akbar SKD
                    </h2>
                    <p className="text-xs text-[#49605a] dark:text-[#95ADA5] mt-1">
                      {skdAkbarCount} paket 110 soal penuh dalam 100 menit sesuai aturan BKN.
                    </p>
                  </div>
                  <div className="relative h-20 rounded-xl overflow-hidden bg-gradient-to-tr from-[#117560]/20 via-[#CBEAE0]/45 to-[#E6F4F0] dark:from-[#117560]/45 dark:to-[#102B25] flex items-end justify-between p-3">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 180 64"
                      className="absolute inset-0 w-full h-full opacity-45 text-[#117560] dark:text-[#5EEAD4] pointer-events-none"
                      fill="none"
                    >
                      <path
                        d="M-10 58C24 22 68 8 112 28C144 42 164 26 190 10V68H-10V58Z"
                        fill="currentColor"
                        fillOpacity="0.22"
                      />
                    </svg>
                    <span className="relative z-10 text-xs font-extrabold text-[#153830] dark:text-[#E6F4F0]">
                      30 TWK • 35 TIU • 45 TKP
                    </span>
                  </div>
                </Link>

                <Link
                  href={user ? "/tryouts/skd" : "/register"}
                  className="group rounded-2xl bg-white dark:bg-[#101b18] border border-white/90 dark:border-[#223630] p-5 flex flex-col justify-between gap-4 hover:border-[#117560] transition-colors shadow-xs"
                >
                  <div>
                    <h2 className="text-sm font-extrabold text-[#0d1f1b] dark:text-white group-hover:text-[#117560] dark:group-hover:text-[#5EEAD4]">
                      Drill Fokus Subtes SKD
                    </h2>
                    <p className="text-xs text-[#49605a] dark:text-[#95ADA5] mt-1">
                      {skdDrillCount} paket latihan intensif TWK, TIU (termasuk Figural Visual), dan TKP.
                    </p>
                  </div>
                  <div className="relative h-20 rounded-xl overflow-hidden bg-gradient-to-tr from-[#5EEAD4] via-[#E5FD85] to-[#F4FFE0] dark:from-[#2DD4BF] dark:to-[#9BC91E] flex items-end justify-between p-3">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 180 64"
                      className="absolute inset-0 w-full h-full opacity-35 text-[#4D7C0F] pointer-events-none"
                      fill="none"
                    >
                      <circle cx="145" cy="18" r="36" fill="currentColor" fillOpacity="0.22" />
                      <circle cx="122" cy="48" r="22" fill="currentColor" fillOpacity="0.16" />
                    </svg>
                    <span className="relative z-10 text-xs font-extrabold text-[#0d1f1b] tabular-nums">
                      {skdDrillQuestions.toLocaleString("id-ID")} Soal Drill SKD
                    </span>
                  </div>
                </Link>

                {/* Card 3: Deep Navy Center Anchor Card -> Cek Formasi CASN 2026 */}
                <Link
                  href="/formasi"
                  className="group rounded-2xl bg-[#0a1f1b] hover:bg-[#192138] border border-transparent hover:border-[#5EEAD4]/60 text-white p-5 flex flex-col justify-between gap-4 shadow-sm transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-full bg-[#5EEAD4] text-[#0d1f1b] inline-flex items-center justify-center shrink-0">
                      <IconSearch className="w-5 h-5" />
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-[#5EEAD4] text-[10px] font-extrabold">
                      TANPA LOGIN
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="text-base font-extrabold leading-snug group-hover:text-[#5EEAD4] transition-colors">
                      Cek 21.429 Formasi CASN 2026
                    </h2>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Filter jurusan, instansi, estimasi gaji, dan syarat dokumen.
                    </p>
                  </div>
                  <span className="text-xs font-extrabold text-[#5EEAD4]">
                    Buka Pencari Formasi →
                  </span>
                </Link>

                {/* Card 4: Real Passing Grade SKD Breakdown (mirrors Project Estimate Card) */}
                <div className="rounded-2xl bg-white dark:bg-[#101b18] border border-white/90 dark:border-[#223630] p-5 flex flex-col justify-between gap-3 shadow-xs">
                  <div>
                    <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                      Ambang Batas SKD
                    </p>
                    <p className="text-2xl font-extrabold tabular-nums text-[#0d1f1b] dark:text-white mt-0.5">
                      311+ Poin
                    </p>
                    <p className="text-[11px] text-[#49605a] dark:text-[#95ADA5]">
                      KepmenPANRB 321/2024
                    </p>
                  </div>
                  <ul className="space-y-1.5 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                    <li className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[#2d423c] dark:text-[#C3D2C8]">
                        <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#117560]" />
                        TWK (30 soal)
                      </span>
                      <span className="font-bold tabular-nums">65 / 150</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[#2d423c] dark:text-[#C3D2C8]">
                        <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#65A30D]" />
                        TIU (35 soal)
                      </span>
                      <span className="font-bold tabular-nums">80 / 175</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[#2d423c] dark:text-[#C3D2C8]">
                        <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#0a1f1b] dark:bg-[#5EEAD4]" />
                        TKP (45 soal)
                      </span>
                      <span className="font-bold tabular-nums">166 / 225</span>
                    </li>
                  </ul>
                </div>

                <Link
                  href={user ? "/tryouts/skb" : "/register"}
                  className="sm:col-span-2 lg:col-span-2 xl:col-span-1 group rounded-2xl bg-white dark:bg-[#101b18] border border-white/90 dark:border-[#223630] p-5 flex flex-col justify-between gap-4 hover:border-[#117560] transition-colors shadow-xs"
                >
                  <div>
                    <h2 className="text-sm font-extrabold text-[#0d1f1b] dark:text-white group-hover:text-[#117560] dark:group-hover:text-[#5EEAD4]">
                      {formasiList.length} Formasi SKB
                    </h2>
                    <p className="text-xs text-[#49605a] dark:text-[#95ADA5] mt-1">
                      Prakom, Guru, Perawat, Bidan, Dokter, Hukum, Humas, Arsiparis.
                    </p>
                  </div>
                  <div className="relative h-20 rounded-xl overflow-hidden bg-gradient-to-tr from-[#117560] via-[#5A6CF0] to-[#5EEAD4] flex items-end justify-between p-3">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 180 64"
                      className="absolute inset-0 w-full h-full opacity-35 text-white pointer-events-none"
                      fill="none"
                    >
                      <path
                        d="M110 -8C136 10 156 20 185 16V68H78C86 38 96 14 110 -8Z"
                        fill="currentColor"
                        fillOpacity="0.24"
                      />
                    </svg>
                    <span className="relative z-10 text-xs font-extrabold text-white">
                      Kompetensi Teknis Jabatan
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </section>

          {/* Live announcement banner */}
          {latestAnnouncement && (
            <section
              aria-label="Pengumuman terbaru CPNSbisa"
              className="mt-5 sm:mt-6 rounded-2xl bg-[#0a1f1b] text-white border border-[#223630] p-4 sm:p-5 lg:px-7 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-[11px] font-extrabold">
                    PENGUMUMAN • {latestAnnouncement.badge}
                  </span>
                  <h2 className="text-sm sm:text-base font-extrabold text-white">
                    {latestAnnouncement.title}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl">
                  {latestAnnouncement.body}
                </p>
              </div>
              {(() => {
                const safeHref = sanitizeSafeHref(latestAnnouncement.ctaHref);
                if (!safeHref || !latestAnnouncement.ctaLabel) return null;
                return safeHref.startsWith("https://") ? (
                  <a
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-xs sm:text-sm font-extrabold transition-colors shrink-0"
                  >
                    {latestAnnouncement.ctaLabel} →
                  </a>
                ) : (
                  <Link
                    href={safeHref}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-xs sm:text-sm font-extrabold transition-colors shrink-0"
                  >
                    {latestAnnouncement.ctaLabel} →
                  </Link>
                );
              })()}
            </section>
          )}

          {/* Editorial about split */}
        <section
          id="tentang"
          className="px-4 sm:px-8 lg:px-12 2xl:px-16 py-12 sm:py-16 xl:py-20"
        >
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-start">
            <div className="md:col-span-7 space-y-3">
              <p className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4]">
                Tentang CPNSbisa!
              </p>
              <h2 className="text-[clamp(1.6rem,3vw,2.6rem)] font-extrabold tracking-tight leading-[1.15]">
                Ruang persiapan CPNS yang fokus membuat belajarmu{" "}
                <span className="text-[#117560] dark:text-[#5EEAD4]">terukur</span> dan lebih{" "}
                <span className="text-[#117560] dark:text-[#5EEAD4]">siap ujian.</span>
              </h2>
            </div>

            <div className="md:col-span-5 space-y-4 md:pt-7">
              <p className="text-sm sm:text-base text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
                Kami menyatukan rangkuman materi per kisi-kisi, simulasi CAT dengan timer server,
                analitik kelemahan tiap topik, diskusi pembahasan khusus member, dan leaderboard
                adil berbasis percobaan pertama.
              </p>
              <Link
                href={user ? "/materials" : "/kisi-kisi"}
                className="inline-flex items-center min-h-[44px] text-sm font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline py-1"
              >
                Pelajari {materialCount} modul rangkuman materi gratis
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive CAT preview */}
        <section
          id="pratinjau-cat"
          className="px-4 sm:px-8 lg:px-12 2xl:px-16 pb-12 sm:pb-16"
        >
          <LandingHeroShowcase
            sampleQuestion={
              sampleQuestion
                ? {
                    subtestCode: sampleQuestion.topic.subtest.code,
                    topicName: sampleQuestion.topic.name,
                    sourceNote: sampleQuestion.sourceNote,
                    content: sampleQuestion.content.replace(/\[VISUAL:[^\]]+\]/g, "").trim(),
                    explanation: sampleQuestion.explanation,
                    options: sampleQuestion.options.map((o) => ({
                      id: o.id,
                      label: o.label,
                      content: o.content,
                      scoreWeight: o.scoreWeight,
                    })),
                  }
                : null
            }
            totalQuestions={questionCount}
            totalPackages={packages.length}
            totalMaterials={materialCount}
            ctaHref={primaryCtaHref}
          />
        </section>

        {/* Supporting tools grid */}
        <section className="px-4 sm:px-8 lg:px-12 2xl:px-16 pb-10 sm:pb-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5">
            <Link
              href="/peluang-jurusan"
              className="group rounded-3xl bg-[#E6F4F0] dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560] p-6 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-10 h-10 rounded-xl bg-white dark:bg-[#182723] text-[#117560] dark:text-[#5EEAD4] inline-flex items-center justify-center shadow-xs">
                  <IconSearch className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#117560]/10 dark:bg-[#5EEAD4]/15 text-[#117560] dark:text-[#5EEAD4] text-[11px] font-extrabold">
                  Tanpa Login
                </span>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                  Cek Peluang Jurusan
                </p>
                <p className="text-2xl xl:text-3xl font-extrabold mt-1 group-hover:text-[#117560] dark:group-hover:text-[#5EEAD4] transition-colors">
                  Analisis Jurusan
                </p>
                <p className="text-xs text-[#49605a] dark:text-[#95ADA5] mt-2 leading-relaxed">
                  Masukkan jurusan kuliahmu untuk lihat jumlah formasi terbuka, kisaran gaji, dan instansi tujuan.
                </p>
                <p className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4] mt-3">
                  Cek peluang jurusanmu
                </p>
              </div>
            </Link>

            <Link
              href={user ? "/daily" : "/register"}
              className="group rounded-3xl bg-[#5EEAD4] hover:bg-[#5EEAD4] text-[#0d1f1b] p-6 flex flex-col justify-between gap-6 transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-white/80 text-[#0d1f1b] inline-flex items-center justify-center">
                <IconBookmark className="w-5 h-5" />
              </span>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-bold">Kuis Harian &amp; Flashcard</p>
                  <p className="text-3xl xl:text-4xl font-extrabold tabular-nums mt-1">
                    5 + 52
                  </p>
                  <p className="text-xs mt-2 leading-relaxed">
                    Latihan singkat 5 soal tiap hari untuk jaga streak plus 52 kartu hafalan cepat.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["Kuis 5 Menit", "Flashcard", "Drill Salah"].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-[#0a1f1b] text-white text-[11px] font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>

            <Link
              href={user ? "/calculator" : "/register"}
              className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#DCE8FB] via-[#B4D0FA] to-[#8EB8F8] dark:from-[#102b25] dark:via-[#153830] dark:to-[#0a1f1b] border border-[#BFE0D4] dark:border-[#1F473E] p-5 flex flex-col justify-between min-h-[220px]"
            >
              <span className="relative z-10 w-10 h-10 rounded-xl bg-white/90 dark:bg-[#0D1F1B]/80 text-[#117560] dark:text-[#5EEAD4] inline-flex items-center justify-center shadow-xs">
                <IconChart className="w-5 h-5" />
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 240 160"
                className="absolute top-0 right-0 w-44 h-36 opacity-25 text-[#0a1f1b] dark:text-white pointer-events-none"
                fill="none"
              >
                <path
                  d="M20 140L120 20L220 60V140H20Z"
                  fill="currentColor"
                  fillOpacity="0.25"
                />
                <path d="M120 20V140M70 80H220M95 50H195" stroke="currentColor" strokeWidth="2" />
              </svg>
              <div className="relative z-10 rounded-2xl bg-[#117560] group-hover:bg-[#2343B8] text-white p-4 space-y-1 transition-colors w-full">
                <p className="text-[11px] font-bold text-[#D4ECE5]">
                  Kalkulator Nilai Akhir
                </p>
                <p className="text-2xl xl:text-3xl font-extrabold tabular-nums">
                  SKD 40% + SKB 60%
                </p>
                <p className="text-xs text-[#D4ECE5]">
                  Simulasikan target nilai SKB
                </p>
              </div>
            </Link>

            <Link
              href="/kisi-kisi"
              className="group rounded-3xl bg-[#F5F8F6] dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560] p-6 flex flex-col justify-between gap-6 transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-white dark:bg-[#182723] text-[#0d1f1b] dark:text-white inline-flex items-center justify-center shadow-xs">
                <IconBook className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                  Kisi-kisi Resmi Publik
                </p>
                <p className="text-3xl xl:text-4xl font-extrabold tabular-nums mt-1 group-hover:text-[#117560] dark:group-hover:text-[#5EEAD4] transition-colors">
                  {materialCount} Modul
                </p>
                <p className="text-xs text-[#49605a] dark:text-[#95ADA5] mt-2 leading-relaxed">
                  Rangkuman TWK, TIU, TKP, dan {formasiList.length} formasi SKB bebas dibaca tanpa login.
                </p>
                <p className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4] mt-3">
                  Baca rangkuman gratis
                </p>
              </div>
            </Link>
          </div>
        </section>

        {/* Video guide section */}
        <LandingVideoGuideSection
          videos={tutorialVideos.map((v) => ({
            id: v.id,
            title: v.title,
            description: v.description,
            category: v.category,
            youtubeId: v.youtubeId,
            duration: v.duration,
          }))}
          materialCount={materialCount}
          skdDrillCount={skdDrillCount}
        />

        {/* Recent changelog releases */}
        <section
          id="pembaruan-terbaru"
          className="px-4 sm:px-8 lg:px-12 2xl:px-16 pb-10 sm:pb-14 xl:pb-16 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4]">
                Pembaruan platform
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0d1f1b] dark:text-white">
                Terus Diperbarui untuk Pejuang CPNS 2026
              </h2>
              <p className="text-sm text-[#49605a] dark:text-[#95ADA5] max-w-2xl">
                Pantau tambahan bank soal, fitur formasi baru, dan peningkatan platform secara
                transparan.
              </p>
            </div>
            <Link
              href="/changelog"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#0a1f1b] hover:bg-[#102B25] dark:bg-white dark:hover:bg-slate-200 text-white dark:text-[#0d1f1b] text-xs sm:text-sm font-bold transition-colors shrink-0"
            >
              Lihat Semua Pembaruan ({CHANGELOG_RELEASES.length} Rilis)
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 xl:gap-5">
            {CHANGELOG_RELEASES.slice(0, 3).map((rel, idx) => (
              <article
                key={rel.version}
                className={`rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 border transition-colors ${
                  idx === 0
                    ? "bg-[#0a1f1b] text-white border-[#182723]"
                    : "bg-[#F5F8F6] dark:bg-[#101b18] text-[#0d1f1b] dark:text-white border-[#DDE6E0] dark:border-[#223630]"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold font-mono ${
                        idx === 0
                          ? "bg-[#5EEAD4] text-[#0d1f1b]"
                          : "bg-[#0a1f1b] dark:bg-white text-white dark:text-[#0d1f1b]"
                      }`}
                    >
                      {rel.version}
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        idx === 0
                          ? "text-slate-300"
                          : "text-[#49605a] dark:text-[#95ADA5]"
                      }`}
                    >
                      {rel.date}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold leading-snug">{rel.shortTitle}</h3>

                  <ul
                    className={`space-y-1.5 text-xs leading-relaxed list-disc pl-4 ${
                      idx === 0 ? "text-slate-200" : "text-[#49605a] dark:text-[#C3D2C8]"
                    }`}
                  >
                    {rel.highlights.slice(0, 2).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1 flex items-center justify-between gap-2">
                  {rel.links?.[0] ? (
                    <Link
                      href={rel.links[0].href}
                      className={`inline-flex items-center min-h-[44px] text-xs font-bold hover:underline ${
                        idx === 0
                          ? "text-[#5EEAD4]"
                          : "text-[#117560] dark:text-[#5EEAD4]"
                      }`}
                    >
                      {rel.links[0].label}
                    </Link>
                  ) : (
                    <span />
                  )}
                  <Link
                    href="/changelog"
                    className={`inline-flex items-center justify-end min-h-[44px] min-w-[44px] px-2 text-xs font-semibold hover:underline ${
                      idx === 0 ? "text-slate-200" : "text-[#49605a] dark:text-[#95ADA5]"
                    }`}
                  >
                    Detail
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Verified post-tryout participant testimonials */}
        <LandingTestimonialsSection
          items={approvedReviews.map((rev) => ({
            id: rev.id,
            displayName: formatReviewerDisplayName(rev.user.name),
            targetInstansi: rev.user.targetInstansi,
            packageTitle: rev.package.title,
            isPassed: rev.attempt.isPassed,
            rating: rev.rating,
            tags: parseReviewTags(rev.tagsJson),
            comment: rev.comment,
            dateLabel: new Date(rev.createdAt).toLocaleDateString("id-ID", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }),
          }))}
          totalReviewCount={reviewStats._count.id}
          averageRating={reviewStats._avg.rating ?? 0}
        />

        {/* Frequently asked questions */}
        <LandingFaqSection items={faqItems} />

        {/* Discord community banner */}
        <section
          aria-label="Komunitas Discord CPNSbisa"
          className="px-4 sm:px-8 lg:px-12 2xl:px-16 pb-6 sm:pb-8"
        >
          <div className="rounded-3xl bg-[#4752C4] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-md relative overflow-hidden">
            <div className="space-y-2 max-w-2xl relative z-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E6F4F0]">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
                Komunitas resmi Discord
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Gabung Server Discord Pejuang CPNSbisa! 2026
              </h2>
              <p className="text-xs sm:text-sm text-[#E6F4F0] leading-relaxed">
                Belajar bareng di voice room fokus, bedah soal TWK/TIU Figural/TKP/SKB, tanya syarat
                berkas Anti-TMS, dan share Kartu Skor Tryout Akbar bareng sesama pejuang NIP.
              </p>
            </div>
            <a
              href="https://discord.gg/eQbHjGKwhn"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-sm font-extrabold shadow-lg transition-colors shrink-0"
            >
              <span>Gabung Discord Gratis</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        {/* PWA install section */}
        <LandingPwaInstallSection />
        </main>

        {/* Site footer */}
        <footer className="px-4 sm:px-8 lg:px-12 2xl:px-16 pt-6 pb-20 sm:pt-8 sm:pb-24 border-t border-[#DDE6E0] dark:border-[#223630]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-4">
            <div className="flex items-center gap-2.5">
              <CpnsLogoMark className="w-7 h-7 sm:w-6 sm:h-6 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
              <div className="min-w-0">
                <span className="text-sm font-extrabold block leading-tight">CPNSbisa!</span>
                <span className="text-xs text-[#49605a] dark:text-[#95ADA5] block leading-snug mt-0.5">
                  Latihan CAT SKD &amp; SKB CPNS Gratis
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2.5 w-full sm:w-auto">
              <span className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5] sm:mr-0.5">
                Ikuti kami
              </span>
              <div className="grid grid-cols-3 sm:flex sm:items-center gap-2 sm:gap-2.5 w-full sm:w-auto">
                <a
                  href="https://discord.gg/eQbHjGKwhn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord Komunitas CPNSbisa!"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-4 rounded-xl sm:rounded-full text-xs font-bold bg-[#4752C4] text-white border border-[#4752C4] hover:bg-[#3C45A5] active:bg-[#323A8C] active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                    fill="currentColor"
                  >
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                  <span>Discord</span>
                </a>
                <a
                  href="https://www.tiktok.com/@cpnsbisa.web.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok CPNSbisa!"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-4 rounded-xl sm:rounded-full text-xs font-bold bg-[#F5F8F6] dark:bg-[#182723] border border-[#C3D2C8] dark:border-[#2d423c] text-[#0d1f1b] dark:text-white hover:bg-[#0d1f1b] hover:text-white hover:border-[#0d1f1b] active:scale-[0.98] dark:hover:bg-[#5EEAD4] dark:hover:text-[#0D1F1B] dark:hover:border-[#5EEAD4] transition-all whitespace-nowrap"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                    fill="currentColor"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <span>TikTok</span>
                </a>
                <a
                  href="https://www.threads.com/@cpnsbisa.web.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Threads CPNSbisa!"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-4 rounded-xl sm:rounded-full text-xs font-bold bg-[#F5F8F6] dark:bg-[#182723] border border-[#C3D2C8] dark:border-[#2d423c] text-[#0d1f1b] dark:text-white hover:bg-[#0d1f1b] hover:text-white hover:border-[#0d1f1b] active:scale-[0.98] dark:hover:bg-[#5EEAD4] dark:hover:text-[#0D1F1B] dark:hover:border-[#5EEAD4] transition-all whitespace-nowrap"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                    fill="currentColor"
                  >
                    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
                  </svg>
                  <span>Threads</span>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
