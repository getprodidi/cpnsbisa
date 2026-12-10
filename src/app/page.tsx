import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { LandingHeroShowcase } from "@/components/LandingHeroShowcase";
import { LandingHeroConsole, type LandingHeroBknRadar } from "@/components/LandingHeroConsole";
import { LandingFerruleWalkthrough } from "@/components/LandingFerruleWalkthrough";
import { LandingPwaInstallSection } from "@/components/LandingPwaInstallSection";
import { LandingVideoGuideSection } from "@/components/LandingVideoGuideSection";
import { LandingCountdownStrip, type LandingBknTickerData } from "@/components/LandingCountdownStrip";
import { LandingTestimonialsSection } from "@/components/LandingTestimonialsSection";
import { LandingFaqSection } from "@/components/LandingFaqSection";
import { buildLandingFaqItems } from "@/lib/landing-faq";
import { CHANGELOG_RELEASES } from "@/lib/changelog-data";
import { getCasnNasionalSchedule } from "@/lib/bkn-tahapan";
import { getCasnFormasiStats } from "@/lib/casn-formasi";
import {
  BKN_PELAMAR_2026_ROWS,
  BKN_PELAMAR_2026_SHORT_AS_OF,
  BKN_PELAMAR_2026_TOTALS,
} from "@/lib/bkn-pelamar-2026";
import { formatReviewerDisplayName, parseReviewTags } from "@/lib/tryout-review";
import { sanitizeSafeHref } from "@/lib/safe-redirect";
import { EditorialCta } from "@/components/EditorialCta";
import {
  CpnsLogoMark,
  IconAnimatedCheckAll,
  IconAnimatedClipboardArrow,
  IconAnimatedDocument,
  IconAnimatedSearch,
  IconAnimatedSpeedometer,
  IconArrowRight,
  IconBriefcase,
  IconCalculator,
  IconFlame,
  IconGraduationCap,
  IconTarget,
} from "@/components/Icons";

export const dynamic = "force-dynamic";

function shortenInstansiName(name: string): string {
  const map: Record<string, string> = {
    "Badan Siber dan Sandi Negara": "BSSN",
    "Kementerian Pendidikan Tinggi, Sains, dan Teknologi": "Kemdiktisaintek",
    "Kementerian Hak Asasi Manusia": "KemenHAM",
    "Kementerian Hukum": "Kemenkum",
    "Kementerian Kehutanan": "Kehutanan",
    "Kementerian Kesehatan": "Kemenkes",
    "Kementerian Imigrasi dan Pemasyarakatan": "Kemenimipas",
    "Kementerian Pendidikan Dasar dan Menengah": "Kemendikdasmen",
    "Badan Pemeriksa Keuangan": "BPK",
    "Badan Pengawasan Keuangan dan Pembangunan": "BPKP",
    "Badan Pusat Statistik": "BPS",
    "Kejaksaan Republik Indonesia": "Kejaksaan RI",
    "Kementerian Agama": "Kemenag",
    "Kementerian Keuangan": "Kemenkeu",
  };
  return map[name] ?? name;
}

const HOME_PUBLIC_CACHE_TTL_MS = 60_000;

async function loadHomePublicData() {
  const [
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
    casnStats,
  ] = await Promise.all([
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
    getCasnFormasiStats().catch(() => null),
  ]);

  return {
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
    casnStats,
  };
}

type HomePublicData = Awaited<ReturnType<typeof loadHomePublicData>>;

let homePublicCache: { expiresAt: number; data: HomePublicData } | null = null;
let homePublicInFlight: Promise<HomePublicData> | null = null;

function getCachedHomePublicData(): Promise<HomePublicData> {
  const now = Date.now();
  if (homePublicCache && homePublicCache.expiresAt > now) {
    return Promise.resolve(homePublicCache.data);
  }
  if (homePublicInFlight) {
    return homePublicInFlight;
  }
  homePublicInFlight = loadHomePublicData()
    .then((data) => {
      homePublicCache = { expiresAt: Date.now() + HOME_PUBLIC_CACHE_TTL_MS, data };
      return data;
    })
    .finally(() => {
      homePublicInFlight = null;
    });
  return homePublicInFlight;
}

export default async function HomePage() {
  const [user, publicData] = await Promise.all([
    getSessionUser(),
    getCachedHomePublicData(),
  ]);
  const {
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
    casnStats,
  } = publicData;

  const primaryCtaHref = user ? (user.role === "ADMIN" ? "/admin" : "/dashboard") : "/register";

  const subtestTotals: Record<string, number> = { TWK: 0, TIU: 0, TKP: 0, SKB: 0 };
  for (const s of subtestCountsRaw) {
    subtestTotals[s.code] = s.topics.reduce((acc, t) => acc + t._count.questions, 0);
  }

  const skdAkbarPackages = packages.filter(
    (p) => p.type === "SKD" && p._count.questions >= 110
  );
  const skdAkbarCount = skdAkbarPackages.length;
  const featuredAkbarPackages = [...skdAkbarPackages].reverse().slice(0, 2);
  const skdDrillPackages = packages.filter(
    (p) => p.type !== "SKB" && !(p.type === "SKD" && p._count.questions >= 110)
  );
  const skdDrillCount = skdDrillPackages.length;
  const skdDrillQuestions = skdDrillPackages.reduce((acc, p) => acc + p._count.questions, 0);
  const topBknInstansi = BKN_PELAMAR_2026_ROWS.slice(0, 2);
  const featuredSkbFormasi = [...formasiList]
    .sort((a, b) => b._count.packages - a._count.packages || a.name.localeCompare(b.name))
    .slice(0, 6);
  const remainingSkbFormasi = Math.max(0, formasiList.length - featuredSkbFormasi.length);

  // Build live Northline ticker & Aether Radar BKN console rows from verified BKN stats
  const casnRowsWithQuota = (casnStats?.pelamarSnapshot?.rows ?? []).filter((r) => r.kebutuhan > 0);
  const byRatioDesc = [...casnRowsWithQuota].sort((a, b) => b.pelamarPerKuota - a.pelamarPerKuota);
  const tightestRow = byRatioDesc[0];
  const secondTightestRow = byRatioDesc[1];
  const loosestRow = byRatioDesc[byRatioDesc.length - 1];
  const secondLoosestRow = byRatioDesc[byRatioDesc.length - 2];

  const totalFormasiCasn = casnStats?.totalFormasi ?? 28683;
  const totalKuotaCasn = casnStats?.totalKebutuhan ?? 142954;
  const totalInstansiCasn = casnStats?.instansiCount ?? BKN_PELAMAR_2026_TOTALS.instansiCount;

  const bknTicker: LandingBknTickerData | null =
    tightestRow && loosestRow
      ? {
          totalPelamar:
            casnStats?.pelamarSnapshot?.totalPelamar ?? BKN_PELAMAR_2026_TOTALS.totalPelamar,
          totalSubmit:
            casnStats?.pelamarSnapshot?.totalSubmit ?? BKN_PELAMAR_2026_TOTALS.totalSubmit,
          submitPct:
            casnStats?.pelamarSnapshot?.submitPct ?? BKN_PELAMAR_2026_TOTALS.submitPct,
          totalKuota: totalKuotaCasn,
          instansiCount: totalInstansiCasn,
          shortAsOf: BKN_PELAMAR_2026_SHORT_AS_OF,
          tightest: {
            shortName: shortenInstansiName(tightestRow.name),
            ratio: tightestRow.pelamarPerKuota,
          },
          loosest: {
            shortName: shortenInstansiName(loosestRow.name),
            ratio: loosestRow.pelamarPerKuota,
          },
        }
      : null;

  const bknRadar: LandingHeroBknRadar | null =
    tightestRow && secondTightestRow && loosestRow && secondLoosestRow
      ? {
          totalPelamar:
            casnStats?.pelamarSnapshot?.totalPelamar ?? BKN_PELAMAR_2026_TOTALS.totalPelamar,
          totalSubmit:
            casnStats?.pelamarSnapshot?.totalSubmit ?? BKN_PELAMAR_2026_TOTALS.totalSubmit,
          submitPct:
            casnStats?.pelamarSnapshot?.submitPct ?? BKN_PELAMAR_2026_TOTALS.submitPct,
          instansiCount: totalInstansiCasn,
          shortAsOf: BKN_PELAMAR_2026_SHORT_AS_OF,
          highlights: [
            {
              shortName: shortenInstansiName(tightestRow.name),
              kuota: tightestRow.kebutuhan,
              pelamar: tightestRow.pelamar,
              ratio: tightestRow.pelamarPerKuota,
              kind: "ketat",
            },
            {
              shortName: shortenInstansiName(secondTightestRow.name),
              kuota: secondTightestRow.kebutuhan,
              pelamar: secondTightestRow.pelamar,
              ratio: secondTightestRow.pelamarPerKuota,
              kind: "ketat",
            },
            {
              shortName: shortenInstansiName(loosestRow.name),
              kuota: loosestRow.kebutuhan,
              pelamar: loosestRow.pelamar,
              ratio: loosestRow.pelamarPerKuota,
              kind: "longgar",
            },
            {
              shortName: shortenInstansiName(secondLoosestRow.name),
              kuota: secondLoosestRow.kebutuhan,
              pelamar: secondLoosestRow.pelamar,
              ratio: secondLoosestRow.pelamarPerKuota,
              kind: "longgar",
            },
          ],
        }
      : null;

  const heroWorkflowSteps = [
    {
      num: "01",
      title: "Cek Formasi & Rasio",
      desc: `${totalFormasiCasn.toLocaleString("id-ID")} formasi & keketatan ${totalInstansiCasn} instansi`,
      href: "/formasi",
    },
    {
      num: "02",
      title: "Diagnostik 10 Menit",
      desc: "Petakan skor awal TWK, TIU, TKP tanpa wajib login",
      href: "/diagnostik",
    },
    {
      num: "03",
      title: "Tryout Mode Ketat",
      desc: `${skdAkbarCount} paket 110 soal CAT BKN ber-timer server`,
      href: "/tryout-akbar",
    },
    {
      num: "04",
      title: "PDF Pembahasan & QR",
      desc: "Unduh buku pembahasan A4 + sertifikat verifikasi QR",
      href: "/tryouts/skd",
    },
  ];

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
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />
      <LandingCountdownStrip schedule={nasionalSchedule} bknTicker={bknTicker} />

      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] bg-editorial-dots border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-14 pt-6 pb-8 sm:pt-9 sm:pb-10 lg:pt-10 lg:pb-10 space-y-8 lg:space-y-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 2xl:gap-14 items-center">
              <div className="lg:col-span-6 space-y-4 sm:space-y-5 2xl:space-y-6">
                <a
                  href="#pembaruan-terbaru"
                  className="group inline-flex items-center gap-2.5 max-w-full min-h-[44px] py-1 text-xs font-semibold text-[#3B4A45] dark:text-[#B3C3BC] hover:text-[#0F6855] dark:hover:text-[#6EE0CC] transition-colors"
                >
                  <span className="px-2 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] font-mono text-[11px] font-bold shrink-0">
                    {CHANGELOG_RELEASES[0].version}
                  </span>
                  <span className="truncate underline decoration-[#C6DED4] dark:decoration-[#2A423A] underline-offset-4 group-hover:decoration-[#117560] dark:group-hover:decoration-[#6EE0CC]">
                    {CHANGELOG_RELEASES[0].shortTitle}
                  </span>
                </a>

                <h1 className="font-editorial text-[clamp(2.35rem,4.3vw,4rem)] 2xl:text-[4.5rem] font-bold tracking-[-0.022em] leading-[1.04] text-[#101A17] dark:text-[#F2F7F4]">
                  Latihan terukur.
                  <span className="block italic text-[#117560] dark:text-[#6EE0CC]">
                    Lulus CPNS lebih siap.
                  </span>
                </h1>

                <p className="text-[15.5px] sm:text-[16.5px] 2xl:text-[18px] text-[#3B4A45] dark:text-[#B3C3BC] max-w-[52ch] leading-[1.68]">
                  Bandingkan rasio pelamar vs kuota {totalInstansiCasn} instansi BKN 2026, lalu kuasai kisi-kisi resmi PermenPANRB lewat simulasi CAT ber-timer dan pembahasan lengkap per nomor.
                </p>

                <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                  <EditorialCta href={primaryCtaHref} variant="primary" size="lg" mobileFullWidth>
                    {user ? "Lanjut ke Dashboard" : "Mulai Latihan Gratis"}
                  </EditorialCta>

                  <EditorialCta href="/formasi" variant="secondary" size="lg" mobileFullWidth>
                    Cek Formasi 2026
                  </EditorialCta>
                </div>

                {/* Real DB & BKN Proof Metrics Strip with Aether vertical dividers */}
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 2xl:gap-5 pt-5 mt-1 border-t border-[#E5E3DB] dark:border-[#25302C]">
                  <div>
                    <dt className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                      Soal terverifikasi
                    </dt>
                    <dd className="font-editorial text-lg sm:text-xl 2xl:text-2xl font-bold tracking-tight tabular-nums whitespace-nowrap text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                      {questionCount.toLocaleString("id-ID")}
                    </dd>
                  </div>
                  <div className="sm:border-l sm:border-[#E5E3DB] sm:dark:border-[#25302C] sm:pl-4">
                    <dt className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                      Paket CAT aktif
                    </dt>
                    <dd className="font-editorial text-lg sm:text-xl 2xl:text-2xl font-bold tracking-tight tabular-nums whitespace-nowrap text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                      {packages.length} paket
                    </dd>
                  </div>
                  <div className="sm:border-l sm:border-[#E5E3DB] sm:dark:border-[#25302C] sm:pl-4">
                    <dt className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                      Kuota CASN 2026
                    </dt>
                    <dd className="font-editorial text-lg sm:text-xl 2xl:text-2xl font-bold tracking-tight tabular-nums whitespace-nowrap text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                      {totalKuotaCasn.toLocaleString("id-ID")}
                    </dd>
                  </div>
                  <div className="sm:border-l sm:border-[#E5E3DB] sm:dark:border-[#25302C] sm:pl-4">
                    <dt className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                      Akses belajar
                    </dt>
                    <dd className="font-editorial text-lg sm:text-xl 2xl:text-2xl font-bold tracking-tight tabular-nums whitespace-nowrap text-[#0F6855] dark:text-[#6EE0CC] mt-0.5">
                      100% gratis
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Visual: Interactive Aether-Style 3-Tab Live Console (Distribusi | Radar BKN | Mode Ketat) */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <LandingHeroConsole
                  questionCount={questionCount}
                  totalPackages={packages.length}
                  skdAkbarCount={skdAkbarCount}
                  skdDrillCount={skdDrillCount}
                  formasiCount={formasiList.length}
                  subtestTotals={subtestTotals}
                  ctaHref={primaryCtaHref}
                  bknRadar={bknRadar}
                />
              </div>
            </div>

            {/* Aether-Style 4-Step Numbered Process Rail */}
            <nav
              aria-label="Alur persiapan CPNS di CPNSbisa"
              className="pt-6 border-t border-[#E5E3DB] dark:border-[#25302C]"
            >
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-[#E5E3DB] dark:divide-[#25302C]">
                {heroWorkflowSteps.map((step, idx) => (
                  <li
                    key={step.num}
                    className={
                      idx === 0
                        ? "lg:pr-5"
                        : idx === heroWorkflowSteps.length - 1
                          ? "lg:pl-5"
                          : "lg:px-5"
                    }
                  >
                    <Link
                      href={step.href}
                      className="group block py-1.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#117560]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                          {step.num}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-xs text-[#9AA6A1] dark:text-[#60726B] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] group-hover:translate-x-0.5 transition-all"
                        >
                          &rarr;
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors mt-1">
                        {step.title}
                      </p>
                      <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed mt-0.5">
                        {step.desc}
                      </p>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Asymmetric 12-Col Program Overview Strip with Live Data Previews */}
            <div id="program-skd" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 2xl:gap-5 items-stretch">
              {/* Tall / Anchor Tile (col-span-5): Tryout Akbar SKD 110 Soal with 20-tile CAT grid + real latest packages */}
              <Link
                href="/tryout-akbar"
                className="md:col-span-2 lg:col-span-5 group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/60 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="icon-squircle-emerald w-10 h-10 shrink-0">
                        <IconAnimatedClipboardArrow className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#7FD9C8]">
                          Simulasi Utama BKN
                        </span>
                        <h2 className="text-base sm:text-lg font-extrabold leading-snug text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC]">
                          Tryout Akbar SKD ({skdAkbarCount} Paket)
                        </h2>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] font-mono text-[11px] font-bold shrink-0">
                      110 Soal
                    </span>
                  </div>
                  <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                    Simulasi 110 soal ber-timer server sesuai KepmenPANRB 674/2026 lengkap dengan pemeringkatan nasional adil dan pembahasan tiap nomor.
                  </p>
                </div>

                {/* Authentic 20-tile CAT BKN grid + proportional subtest composition */}
                <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                      Pratinjau Navigasi CAT BKN
                    </span>
                    <span className="font-mono font-semibold text-[#0F6855] dark:text-[#7FD9C8] tabular-nums">
                      100 mnt (130m Netra)
                    </span>
                  </div>

                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5" aria-hidden="true">
                    {Array.from({ length: 20 }, (_, idx) => {
                      const num = idx + 1;
                      const tileCls =
                        num <= 11
                          ? "bg-[#0369A1] text-white border-[#0369A1]"
                          : num === 12
                            ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-transparent"
                            : num === 13 || num === 14
                              ? "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700"
                              : "bg-white dark:bg-[#131917] text-[#525E59] dark:text-[#9FB2AA] border-[#E5E3DB] dark:border-[#25302C]";
                      return (
                        <span
                          key={num}
                          className={`h-7 rounded-md border font-mono text-[11px] font-bold flex items-center justify-center tabular-nums ${tileCls}`}
                        >
                          {num}
                        </span>
                      );
                    })}
                  </div>

                  {/* Proportional 110-question subtest composition bar (30 TWK, 35 TIU, 45 TKP) */}
                  <div className="space-y-1.5 pt-0.5">
                    <div className="h-2 w-full rounded-full overflow-hidden flex gap-0.5 bg-[#E5E3DB] dark:bg-[#25302C]" aria-hidden="true">
                      <span className="h-full bg-[#0F6855] dark:bg-[#5EEAD4]" style={{ width: "27.3%" }} />
                      <span className="h-full bg-[#0369A1] dark:bg-[#38BDF8]" style={{ width: "31.8%" }} />
                      <span className="h-full bg-[#64748B] dark:bg-[#94A3B8]" style={{ width: "40.9%" }} />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                      <span className="font-mono font-semibold text-[#24322D] dark:text-[#D8E2DD] tabular-nums">
                        30 TWK • 35 TIU • 45 TKP
                      </span>
                      <span className="inline-flex items-center gap-2.5 text-[10px] font-medium">
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2 h-2 rounded-sm bg-[#0369A1]" aria-hidden="true" />
                          Dijawab
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2 h-2 rounded-sm bg-[#117560] dark:bg-[#5EEAD4]" aria-hidden="true" />
                          Aktif
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2 h-2 rounded-sm bg-amber-400" aria-hidden="true" />
                          Ragu
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live newest Tryout Akbar packages directly from database */}
                {featuredAkbarPackages.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                      Paket Terbaru Siap Dikerjakan
                    </p>
                    <ul className="space-y-1.5">
                      {featuredAkbarPackages.map((pkg) => (
                        <li
                          key={pkg.id}
                          className="flex items-center justify-between gap-2.5 rounded-lg bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-3 py-2 text-xs"
                        >
                          <span className="font-semibold text-[#101A17] dark:text-[#F2F7F4] truncate">
                            {pkg.title}
                          </span>
                          <span className="font-mono text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8] shrink-0 tabular-nums">
                            {pkg._count.questions} soal
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C] text-xs">
                  <span className="text-[#3B4A45] dark:text-[#B3C3BC]">
                    Peringkat adil Attempt #1 &amp; Mode Ketat
                  </span>
                  <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline shrink-0">
                    Ikuti Tryout Akbar
                  </span>
                </div>
              </Link>

              {/* Middle Stacked Column (col-span-4): Cek Formasi 2026 + Drill Subtes */}
              <div className="lg:col-span-4 grid grid-rows-2 gap-4">
                <Link
                  href="/formasi"
                  className="group rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] dark:hover:border-[#6EE0CC]/60 text-[#101A17] dark:text-[#F2F7F4] p-5 flex flex-col justify-between gap-3.5 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                        <span className="icon-squircle-emerald w-8 h-8 bg-white dark:bg-[#131917]">
                          <IconAnimatedSearch className="w-4 h-4" />
                        </span>
                        <span>Radar CASN 2026</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-semibold">
                        Tanpa login
                      </span>
                    </div>
                    <div>
                      <h2 className="text-base font-extrabold leading-snug group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC]">
                        Cek {totalFormasiCasn.toLocaleString("id-ID")} Formasi &amp; Pelamar BKN
                      </h2>
                      <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] mt-0.5 leading-relaxed">
                        Filter instansi, jurusan, estimasi gaji, dan rasio keketatan pelamar.
                      </p>
                    </div>
                  </div>

                  {/* Real BKN 2026 Top Applicant Snapshot */}
                  <div className="rounded-xl bg-white/90 dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] p-3 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                      <span>Top Pelamar BKN</span>
                      <span className="tabular-nums">{BKN_PELAMAR_2026_SHORT_AS_OF}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {topBknInstansi.map((row) => (
                        <li key={row.rank} className="flex items-center justify-between gap-2 text-xs">
                          <span className="truncate font-medium text-[#24322D] dark:text-[#D8E2DD]">
                            #{row.rank} {row.bknLabel}
                          </span>
                          <span className="font-mono font-bold text-[#0F6855] dark:text-[#7FD9C8] shrink-0 tabular-nums">
                            {row.pelamar.toLocaleString("id-ID")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-0.5">
                    <span className="text-[#3B4A45] dark:text-[#B3C3BC] font-medium tabular-nums">
                      {BKN_PELAMAR_2026_TOTALS.instansiCount} instansi terpantau
                    </span>
                    <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline">
                      Cari Formasi
                    </span>
                  </div>
                </Link>

                <Link
                  href={user ? "/tryouts/skd" : "/register"}
                  className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-5 flex flex-col justify-between gap-3.5 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="icon-squircle-subtle w-8 h-8 shrink-0">
                          <IconAnimatedSpeedometer className="w-4 h-4" />
                        </span>
                        <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] truncate">
                          Drill Fokus Subtes SKD
                        </h2>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#0F6855] dark:text-[#7FD9C8] font-mono text-[11px] font-bold tabular-nums shrink-0">
                        {skdDrillCount} Paket
                      </span>
                    </div>
                    <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                      Latihan intensif per subtes untuk mengejar kelemahan nilai dengan pembahasan langsung tiap soal.
                    </p>
                  </div>

                  {/* Real DB 3-Column Subtest Breakdown */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { code: "TWK", count: subtestTotals.TWK, tag: "4 Konsensus" },
                      { code: "TIU", count: subtestTotals.TIU, tag: "Matriks 3x3" },
                      { code: "TKP", count: subtestTotals.TKP, tag: "Adaptasi TIK" },
                    ].map((sub) => (
                      <div
                        key={sub.code}
                        className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-2.5 py-2"
                      >
                        <span className="block font-mono text-[10px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                          {sub.code}
                        </span>
                        <span className="block font-editorial text-base font-bold text-[#101A17] dark:text-[#F2F7F4] tabular-nums leading-tight mt-0.5">
                          {sub.count.toLocaleString("id-ID")}
                        </span>
                        <span className="block text-[10px] text-[#525E59] dark:text-[#9FB2AA] truncate mt-0.5">
                          {sub.tag}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      {skdDrillQuestions.toLocaleString("id-ID")} soal drill per subtes
                    </span>
                    <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline shrink-0">
                      Mulai Drill
                    </span>
                  </div>
                </Link>
              </div>

              {/* Right Stacked Column (col-span-3): Ambang Batas 311+ + 22 Formasi SKB */}
              <div className="lg:col-span-3 grid grid-rows-2 gap-4">
                <Link
                  href={user ? "/calculator" : "/kisi-kisi"}
                  className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-5 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="icon-squircle-subtle w-8 h-8 shrink-0">
                        <IconTarget className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                          Ambang Batas SKD
                        </p>
                        <p className="font-editorial text-2xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] leading-none mt-0.5 group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC]">
                          311+ Poin
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] font-mono text-[10px] font-bold text-[#0F6855] dark:text-[#7FD9C8] shrink-0">
                      674/2026
                    </span>
                  </div>

                  {/* Proportional Passing Grade Threshold Bars */}
                  <ul className="space-y-2 text-xs pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
                    {[
                      { label: "TWK (30)", val: "65 / 150", pct: "43%" },
                      { label: "TIU (35)", val: "80 / 175", pct: "46%" },
                      { label: "TKP (45)", val: "166 / 225", pct: "74%" },
                    ].map((row) => (
                      <li key={row.label} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[#3B4A45] dark:text-[#B3C3BC] font-medium">
                            {row.label}
                          </span>
                          <span className="font-mono font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                            {row.val}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden" aria-hidden="true">
                          <div
                            className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4]"
                            style={{ width: row.pct }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-[#525E59] dark:text-[#9FB2AA]">
                      6 Kategori • 130m Netra
                    </span>
                    <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline shrink-0">
                      {user ? "Kalkulator" : "Kisi-Kisi"}
                    </span>
                  </div>
                </Link>

                <Link
                  href={user ? "/tryouts/skb" : "/register"}
                  className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-5 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="icon-squircle-emerald w-8 h-8 shrink-0">
                        <IconBriefcase className="w-4 h-4" />
                      </span>
                      <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] truncate">
                        {formasiList.length} Formasi SKB
                      </h2>
                    </div>
                    <span className="text-[11px] font-semibold text-[#0F6855] dark:text-[#7FD9C8] shrink-0">
                      Siap Dilatih
                    </span>
                  </div>

                  {/* Real Database SKB Formasi Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {featuredSkbFormasi.map((f) => (
                      <span
                        key={f.id}
                        className="px-2 py-1 rounded-lg bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[11px] font-medium text-[#24322D] dark:text-[#D8E2DD] max-w-full truncate"
                      >
                        {f.name}
                      </span>
                    ))}
                    {remainingSkbFormasi > 0 && (
                      <span className="px-2 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] font-mono text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                        +{remainingSkbFormasi} lainnya
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs pt-0.5">
                    <span className="text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      {subtestTotals.SKB.toLocaleString("id-ID")} soal bidang
                    </span>
                    <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline shrink-0">
                      Latihan SKB
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-14 space-y-12 sm:space-y-14 2xl:space-y-16 py-10 sm:py-12 2xl:py-16">
          {/* Live announcement notice strip (Tallyhand soft wash banner) */}
          {latestAnnouncement && (
            <section
              aria-label="Pengumuman terbaru CPNSbisa"
              className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-4 sm:p-5 lg:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-bold">
                    Pengumuman • {latestAnnouncement.badge}
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    {latestAnnouncement.title}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed max-w-4xl">
                  {latestAnnouncement.body}
                </p>
              </div>
              {(() => {
                const safeHref = sanitizeSafeHref(latestAnnouncement.ctaHref);
                if (!safeHref || !latestAnnouncement.ctaLabel) return null;
                return safeHref.startsWith("https://") ? (
                  <EditorialCta href={safeHref} external variant="primary" size="md">
                    {latestAnnouncement.ctaLabel}
                  </EditorialCta>
                ) : (
                  <EditorialCta href={safeHref} variant="primary" size="md">
                    {latestAnnouncement.ctaLabel}
                  </EditorialCta>
                );
              })()}
            </section>
          )}

          {/* Editorial about split */}
          <section id="tentang" className="py-2 sm:py-4">
            <div className="max-w-5xl 2xl:max-w-none mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 2xl:gap-14 items-start">
              <div className="md:col-span-7 space-y-3">
                <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  Tentang CPNSbisa!
                </p>
                <h2 className="font-editorial text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold tracking-[-0.015em] leading-[1.14] text-[#101A17] dark:text-[#F2F7F4]">
                  Ruang persiapan CPNS yang membuat belajarmu{" "}
                  <span className="italic text-[#117560] dark:text-[#6EE0CC]">terukur</span> dan lebih{" "}
                  <span className="italic text-[#117560] dark:text-[#6EE0CC]">siap ujian.</span>
                </h2>
              </div>

              <div className="md:col-span-5 space-y-4 md:pt-7">
                <p className="text-[15px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.78]">
                  Kami menyatukan rangkuman materi per kisi-kisi, simulasi CAT dengan timer server,
                  analitik kelemahan tiap topik, diskusi pembahasan khusus member, dan leaderboard
                  adil berbasis percobaan pertama.
                </p>
                <Link
                  href={user ? "/materials" : "/kisi-kisi"}
                  className="inline-flex items-center min-h-[44px] text-sm font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline py-1"
                >
                  Pelajari {materialCount} modul rangkuman materi gratis
                </Link>
              </div>
            </div>
          </section>

          {/* High-Contrast Dark 3-Step Product Walkthrough Band (Ferrule pattern) */}
        </div>

        <LandingFerruleWalkthrough
          formasiCount={formasiList.length}
          totalFormasiCasn={totalFormasiCasn}
          ctaHref={primaryCtaHref}
        />

        <div className="max-w-[1440px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-14 space-y-12 sm:space-y-16 2xl:space-y-20 py-10 sm:py-14 2xl:py-18">
          {/* Interactive CAT preview */}
          <section id="pratinjau-cat">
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

          {/* Supporting tools asymmetric 12-col Bento Grid (Parallax + Magic UI pattern) */}
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  Ekosistem Belajar Lengkap
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
                  Semua alat persiapan dalam satu alur.
                </h2>
              </div>
              <span className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                Kisi-kisi publik tanpa login + ruang latihan terstruktur
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 2xl:gap-6 items-stretch">
              {/* Bento Tile 1 (Wide 7 cols): Kisi-kisi Resmi Publik */}
              <Link
                href="/kisi-kisi"
                className="lg:col-span-7 group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                    <span className="icon-squircle-emerald w-10 h-10">
                      <IconAnimatedDocument className="w-5 h-5" />
                    </span>
                    <span>Kisi-kisi Resmi Publik</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-semibold">
                    Tanpa login
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                  <div className="sm:col-span-7 space-y-1.5">
                    <p className="font-editorial text-2xl sm:text-3xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors">
                      {materialCount} Modul Rangkuman
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                      Materi terstruktur TWK, TIU, TKP, dan {formasiList.length} formasi SKB lengkap
                      dengan daftar isi sticky dan progress baca.
                    </p>
                  </div>
                  <div className="sm:col-span-5 grid grid-cols-2 gap-1.5">
                    {[
                      { k: "TWK", v: "Pancasila & UUD" },
                      { k: "TIU", v: "Silogisme & Matriks" },
                      { k: "TKP", v: "Anti-Radikalisme" },
                      { k: "SKB", v: "22 Rumpun Jabatan" },
                    ].map((sub) => (
                      <div
                        key={sub.k}
                        className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-2.5 py-2"
                      >
                        <p className="font-mono text-[10px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                          {sub.k}
                        </p>
                        <p className="text-[11px] font-medium text-[#24322D] dark:text-[#D8E2DD] truncate">
                          {sub.v}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] text-xs">
                  <span className="text-[#525E59] dark:text-[#9FB2AA]">
                    Format artikel editorial Source Serif 4
                  </span>
                  <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline">
                    Baca rangkuman gratis
                  </span>
                </div>
              </Link>

              {/* Bento Tile 2 (5 cols): Peluang Jurusan */}
              <Link
                href="/peluang-jurusan"
                className="lg:col-span-5 group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="icon-squircle-emerald w-10 h-10">
                    <IconGraduationCap className="w-5 h-5" />
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA] text-[11px] font-semibold">
                    Tanpa login
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                      Cek Peluang Jurusan
                    </p>
                    <p className="font-editorial text-2xl font-bold mt-1 text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors">
                      Analisis Kualifikasi
                    </p>
                    <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] mt-1.5 leading-relaxed">
                      Ketik jurusan kuliahmu untuk lihat jumlah formasi terbuka, kisaran gaji, dan
                      instansi tujuan.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {["S-1 Teknik Informatika", "S-1 Ilmu Hukum", "S-1 Akuntansi"].map((jur) => (
                      <span
                        key={jur}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[11px] font-medium text-[#3B4A45] dark:text-[#D8E2DD]"
                      >
                        {jur}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline">
                  Cek peluang jurusanmu
                </p>
              </Link>

              {/* Bento Tile 3 (5 cols): Kalkulator SKD 40% + SKB 60% */}
              <Link
                href={user ? "/calculator" : "/register"}
                className="lg:col-span-5 group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="icon-squircle-emerald w-10 h-10">
                    <IconCalculator className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                    Bobot Resmi BKN
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                      Kalkulator Nilai Akhir &amp; Ranking 3×
                    </p>
                    <p className="font-editorial text-2xl font-bold tabular-nums mt-1 text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors">
                      40% SKD + 60% SKB
                    </p>
                    <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] mt-1.5 leading-relaxed">
                      Simulasikan target nilai SKB dan cek peluang kelulusan akhir formasi pilihanmu.
                    </p>
                  </div>

                  {/* Proportional split bar */}
                  <div className="space-y-1.5">
                    <div className="h-2.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden flex gap-0.5">
                      <div className="w-[40%] h-full bg-[#528C7E] rounded-l-full" />
                      <div className="w-[60%] h-full bg-[#117560] dark:bg-[#5EEAD4] rounded-r-full" />
                    </div>
                    <div className="flex justify-between font-mono text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                      <span>40% SKD (Skor/550)</span>
                      <span className="text-[#0F6855] dark:text-[#7FD9C8]">60% SKB (Skor/100)</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline">
                  Simulasikan target nilai SKB
                </p>
              </Link>

              {/* Bento Tile 4 (Wide 7 cols): Daily 5 + Flashcards with Daybook/Recall Room preview */}
              <Link
                href={user ? "/daily" : "/register"}
                className="lg:col-span-7 group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                    <span className="icon-squircle-emerald w-10 h-10">
                      <IconFlame className="w-5 h-5" />
                    </span>
                    <span>Kuis Harian, Flashcard &amp; Duel 1v1</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
                    <IconAnimatedCheckAll className="w-4 h-4" />
                    <span>Jaga Streak Harian</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-7 space-y-1.5">
                    <p className="font-editorial text-2xl sm:text-3xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors">
                      5 Soal Harian + 52 Kartu
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                      Latihan cepat 3 menit setiap hari, hafalan UUD &amp; perundang-undangan gaya
                      flashcard, plus mode mabar Duel 1v1 berwaktu.
                    </p>
                  </div>

                  {/* Mini Daybook 7-day consistency preview */}
                  <div className="sm:col-span-5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-[#3B4A45] dark:text-[#D8E2DD]">Konsistensi 7 Hari</span>
                      <span className="font-mono text-[#0F6855] dark:text-[#7FD9C8]">5 / 7 aktif</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1.5" aria-hidden="true">
                      {["S", "S", "R", "K", "J", "S", "M"].map((day, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-1">
                          <span
                            className={`w-full h-6 rounded-md border ${
                              idx < 5
                                ? "bg-[#117560] border-[#117560] dark:bg-[#5EEAD4] dark:border-[#5EEAD4]"
                                : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C]"
                            }`}
                          />
                          <span className="font-mono text-[10px] text-[#525E59] dark:text-[#9FB2AA]">
                            {day}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E5E3DB] dark:border-[#25302C]">
                  <div className="flex flex-wrap gap-1.5">
                    {["Kuis 5 Menit", "Flashcard 1-4", "Drill Salah", "Duel 1v1"].map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#D8E2DD] text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline">
                    Mulai Kuis Harian
                  </span>
                </div>
              </Link>
            </div>
          </section>

          {/* Alat Cepat & Latihan Tanpa Login (7 fitur baru CPNS 2026) */}
          <section id="alat-gratis" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  Perangkat Persiapan Lengkap • Gratis
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#101A17] dark:text-[#F2F7F4]">
                  Alat Cepat CPNS 2026 Langsung Pakai
                </h2>
                <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Mulai dari tes refleks TIU 60 detik, diagnostik SKD 10 menit, banding formasi BKN,
                  ganti latar pasfoto, sampai ruang mabar grup hingga 20 orang.
                </p>
              </div>
            </div>

            {/* Tier 1: 3 Flagship Preparation Tools (Featured Editorial Cards) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 2xl:gap-6">
              {[
                {
                  num: "01",
                  href: "/formasi-sepi",
                  tag: "Data BKN 2026",
                  title: "Radar Formasi Paling Sepi",
                  desc: "Urutkan otomatis Top 20 formasi berpeluang tertinggi per jurusan berdasarkan rasio pelamar BKN dan kuota kursi.",
                  cta: "Urutkan formasi sepi",
                  featured: true,
                },
                {
                  num: "02",
                  href: "/generator-surat",
                  tag: "100% di browser",
                  title: "Generator Surat Lamaran & 5 Poin",
                  desc: "Buat Surat Lamaran CPNS 2026, Pernyataan 5 Poin BKN, dan Tidak Pindah 5/10 Tahun rapi siap e-Meterai (PDF & Word).",
                  cta: "Buat draf surat resmi",
                  featured: false,
                },
                {
                  num: "03",
                  href: "/alat-berkas?tab=emeterai",
                  tag: "Anti-TMS 2026",
                  title: "Cek Posisi e-Meterai, Pasfoto & PDF",
                  desc: "Simulasi kotak e-Meterai vs TTD biar tidak menimpa QR, cek PDF terenkripsi/korup, ganti latar pasfoto, dan kompres ke batas SSCASN.",
                  cta: "Cek posisi e-Meterai",
                  featured: false,
                },
              ].map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className={`group rounded-2xl border p-5 sm:p-6 2xl:p-7 flex flex-col justify-between gap-5 transition-colors ${
                    tool.featured
                      ? "bg-[#EBF3EF]/75 dark:bg-[#15221E] border-[#C6DED4] dark:border-[#28443C] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                      : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
                        {tool.num}
                      </span>
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-white/90 dark:bg-[#172420] border border-[#DCE7E1] dark:border-[#28443C] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-bold">
                        {tool.tag}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl 2xl:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] 2xl:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                      {tool.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center min-h-[44px] text-xs 2xl:text-[13px] font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline">
                    {tool.cta}
                  </span>
                </Link>
              ))}
            </div>

            {/* Tier 2: 6 Utility Tools as a Compact Structured Editorial Index */}
            <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-[#E5E3DB] dark:divide-[#25302C]">
                {[
                  {
                    href: "/kartu-target",
                    tag: "PNG Story & X",
                    title: "Kartu Target & Peluang CPNS 2026",
                    desc: "Kartu 9:16 & 4:5 siap share lengkap dengan data pelamar BKN dan target skor SKD.",
                    cta: "Buat kartu PNG",
                  },
                  {
                    href: "/simulasi-ranking",
                    tag: "Kepmen 674/2026",
                    title: "Simulasi Ranking SKD + SKB",
                    desc: "Hitung skor SKB minimal untuk menyalip pesaing (40% SKD + 60% SKB) dan batas 3x kuota.",
                    cta: "Hitung skor SKB",
                  },
                  {
                    href: "/diagnostik",
                    tag: "Tanpa login",
                    title: "Tes Diagnostik SKD 10 Menit",
                    desc: "15 soal riil bank SKD (5 TWK, 5 TIU, 5 TKP) dengan proyeksi passing grade dan topik terlemah.",
                    cta: "Mulai tes 10 menit",
                  },
                  {
                    href: "/sprint-tiu",
                    tag: "Tanpa login",
                    title: "Sprint TIU 60 Detik",
                    desc: "Latihan refleks pecahan kilat, E-J-O-T-Y, perbandingan, dan silogisme plus kartu skor PNG.",
                    cta: "Mulai sprint TIU",
                  },
                  {
                    href: "/banding-formasi",
                    tag: "Data BKN",
                    title: "Banding Formasi Head-to-Head",
                    desc: "Bandingkan hingga 3 formasi SSCASN berdampingan: kuota, penghasilan, usia, dan rasio pelamar.",
                    cta: "Bandingkan formasi",
                  },
                  {
                    href: "/gaji-pns",
                    tag: "PP No. 5/2024",
                    title: "Kalkulator Gaji & Tukin PNS",
                    desc: "Simulasi take-home pay CPNS (80%) vs PNS (100%) lengkap dengan tunjangan dan potongan IWP.",
                    cta: "Simulasi THP PNS",
                  },
                ].map((tool, idx) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className={`group p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF9F5] dark:hover:bg-[#192220] transition-colors ${
                      idx >= 2 ? "md:border-t md:border-[#E5E3DB] md:dark:border-[#25302C]" : ""
                    } ${idx % 2 === 1 ? "md:border-l md:border-[#E5E3DB] md:dark:border-[#25302C]" : ""}`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm sm:text-[15px] font-bold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors">
                          {tool.title}
                        </h3>
                        <span className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA] text-[10.5px] font-semibold">
                          {tool.tag}
                        </span>
                      </div>
                      <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                    <span className="inline-flex items-center min-h-[44px] sm:min-h-0 text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline shrink-0">
                      {tool.cta}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 2xl:gap-6">
              <Link
                href="/latihan-matriks"
                className="group rounded-2xl bg-[#EBF3EF]/85 dark:bg-[#172420]/85 border border-[#CADED5] dark:border-[#28443C] hover:border-[#117560] dark:hover:border-[#5EEAD4] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                    Kisi-Kisi Baru KepmenPANRB 674/2026 • Generator Tanpa Batas
                  </p>
                  <h3 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    Simulator Matriks Figural 3x3 Interaktif
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                    Latih 6 pola resmi (rotasi, distribusi Latin, aritmetika elemen, XOR garis,
                    geser grid, dan HOTS 2 aturan) dengan sorotan langkah pembahasan otomatis.
                  </p>
                </div>
                <span className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold self-start">
                  Mulai Latihan Matriks 3x3
                  <IconArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                href="/ruang-belajar"
                className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                    Belajar Bareng Komunitas • 3 sampai 20 Peserta
                  </p>
                  <h3 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    Mode Ruang Mabar Grup CPNS 2026
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                    Bagikan 1 kode ruang ke grup WhatsApp atau Telegram, kerjakan set soal yang sama
                    serentak dengan timer sinkron, lalu lihat papan peringkat akhir dan pembahasan.
                  </p>
                </div>
                <span className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#2C3A35] text-[#101A17] dark:text-[#F2F7F4] group-hover:border-[#117560] text-xs font-bold self-start">
                  Buka Ruang Mabar Grup
                  <IconArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </section>

          {/* Video guide section */}
          <div className="[&>section]:!px-0 [&>section]:!pb-0">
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
          </div>

          {/* Recent changelog releases (3 consistent light cards) */}
          <section id="pembaruan-terbaru" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  Pembaruan platform
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
                  Terus Diperbarui untuk Pejuang CPNS 2026
                </h2>
                <p className="text-[15px] text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl leading-[1.7]">
                  Pantau tambahan bank soal, fitur formasi baru, dan peningkatan platform secara
                  transparan.
                </p>
              </div>
              <Link
                href="/changelog"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-semibold transition-colors shrink-0"
              >
                Lihat semua pembaruan ({CHANGELOG_RELEASES.length} rilis)
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CHANGELOG_RELEASES.slice(0, 3).map((rel, idx) => (
                <article
                  key={rel.version}
                  className={`rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 border bg-white dark:bg-[#131917] text-[#101A17] dark:text-[#F2F7F4] ${
                    idx === 0
                      ? "border-[#117560]/50 dark:border-[#6EE0CC]/40"
                      : "border-[#E5E3DB] dark:border-[#25302C]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-bold font-mono ${
                          idx === 0
                            ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                            : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#D8E2DD]"
                        }`}
                      >
                        {rel.version}
                      </span>
                      <span className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">
                        {rel.date}
                      </span>
                    </div>

                    <h3 className="font-editorial text-lg font-bold leading-snug">{rel.shortTitle}</h3>

                    <ul className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed list-disc pl-4 text-[#3B4A45] dark:text-[#B3C3BC]">
                      {rel.highlights.slice(0, 2).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] flex items-center justify-between gap-2">
                    {rel.links?.[0] ? (
                      <Link
                        href={rel.links[0].href}
                        className="inline-flex items-center min-h-[44px] text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
                      >
                        {rel.links[0].label}
                      </Link>
                    ) : (
                      <span />
                    )}
                    <Link
                      href="/changelog"
                      className="inline-flex items-center justify-end min-h-[44px] px-2 text-xs font-medium text-[#525E59] dark:text-[#9FB2AA] hover:underline"
                    >
                      Detail
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Verified post-tryout participant testimonials */}
          <div className="[&>section]:!px-0 [&>section]:!py-0">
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
          </div>

          {/* Frequently asked questions (HyperUI Divided FAQ) */}
          <div className="[&>section]:!px-0 [&>section]:!py-0">
            <LandingFaqSection items={faqItems} />
          </div>

          {/* Discord community soft wash banner (Tallyhand bottom support strip style) */}
          <section aria-label="Komunitas Discord CPNSbisa">
            <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                  Komunitas resmi Discord
                </span>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold tracking-[-0.015em]">
                  Gabung Server Discord Pejuang CPNSbisa! 2026
                </h2>
                <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72]">
                  Belajar bareng di voice room fokus, bedah soal TWK/TIU Figural/TKP/SKB, tanya syarat
                  berkas Anti-TMS, dan share Kartu Skor Tryout Akbar bareng sesama pejuang NIP.
                </p>
              </div>
              <EditorialCta
                href="https://discord.gg/eQbHjGKwhn"
                external
                variant="primary"
                size="md"
              >
                Gabung Discord Gratis
              </EditorialCta>
            </div>
          </section>

          {/* PWA install section */}
          <LandingPwaInstallSection />
        </div>
      </main>

      {/* Site footer */}
      <footer className="border-t border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917]">
        <div className="max-w-[1440px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-14 pt-7 pb-20 sm:pb-24 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <CpnsLogoMark className="w-7 h-7 sm:w-6 sm:h-6 text-[#117560] dark:text-[#6EE0CC] shrink-0" />
              <div className="min-w-0">
                <span className="text-sm font-extrabold block leading-tight">CPNSbisa!</span>
                <span className="text-xs text-[#525E59] dark:text-[#9FB2AA] block leading-snug mt-0.5">
                  Latihan CAT SKD &amp; SKB CPNS Gratis
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#525E59] dark:text-[#9FB2AA]">
              <Link
                href="/kebijakan-privasi"
                className="hover:text-[#0F6855] dark:hover:text-[#6EE0CC] hover:underline transition-colors"
              >
                Kebijakan Privasi
              </Link>
              <Link
                href="/syarat-ketentuan"
                className="hover:text-[#0F6855] dark:hover:text-[#6EE0CC] hover:underline transition-colors"
              >
                Syarat &amp; Ketentuan
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2.5 w-full sm:w-auto">
            <span className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] sm:mr-0.5">
              Hubungi &amp; ikuti kami
            </span>
            <div className="grid grid-cols-3 sm:flex sm:flex-wrap sm:items-center gap-2 sm:gap-2.5 w-full sm:w-auto">
              <a
                href="mailto:raave@cpnsbisa.com"
                aria-label="Email resmi CPNSbisa! raave@cpnsbisa.com"
                className="col-span-3 sm:col-span-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-3 sm:px-3.5 rounded-xl text-xs font-semibold bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] hover:border-[#117560] dark:hover:border-[#6EE0CC] transition-colors whitespace-nowrap"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>raave@cpnsbisa.com</span>
              </a>
              <a
                href="https://discord.gg/eQbHjGKwhn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord Komunitas CPNSbisa!"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-3.5 rounded-xl text-xs font-semibold bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] dark:hover:border-[#6EE0CC]/60 transition-colors whitespace-nowrap"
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
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-3.5 rounded-xl text-xs font-semibold bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] dark:hover:border-[#6EE0CC]/60 transition-colors whitespace-nowrap"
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
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-3.5 rounded-xl text-xs font-semibold bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] dark:hover:border-[#6EE0CC]/60 transition-colors whitespace-nowrap"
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
  );
}
