import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { queryCasnFormasi } from "@/lib/casn-formasi";
import {
  BKN_PELAMAR_2026_EVENT_ID,
  BKN_PELAMAR_2026_SHORT_AS_OF,
  buildInstansiPelamarSnapshot,
} from "@/lib/bkn-pelamar-2026";
import { getCasnNasionalSchedule } from "@/lib/bkn-tahapan";
import { getInstansiLogoPath } from "@/lib/instansi-logos";
import { sanitizeSafeHref } from "@/lib/safe-redirect";
import {
  findInstansiSeoBySlug,
  INSTANSI_SEO_LIST,
  JURUSAN_SEO_LIST,
} from "@/lib/seo-catalog";
import { LandingNavbar } from "@/components/LandingNavbar";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import { ShareLinkBar } from "@/components/ShareLinkBar";
import { SscasnCountdownBar } from "@/components/SscasnCountdownBar";
import { SetTargetActionCard } from "@/components/SetTargetActionCard";
import { SkbBreakdownCard, SkbStatusBadge } from "@/components/SkbBadge";
import { InstansiChecklistCard } from "@/components/InstansiChecklistCard";
import { findInstansiSkbProfile } from "@/lib/bkn-skb-matrix-2026";
import { buildInstansiChecklist } from "@/lib/instansi-checklist-2026";
import { trimMetaText } from "@/lib/seo-meta";
import { SiteFooter } from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

function formatNumber(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

function formatRupiah(n: number | null | undefined): string {
  if (!n || n <= 0) return "-";
  return "Rp" + new Intl.NumberFormat("id-ID").format(Math.round(n));
}

function formatSalaryRange(min: number | null | undefined, max: number | null | undefined): string {
  if (!min && !max) return "Sesuai ketentuan instansi";
  if (min && max && min !== max) return `${formatRupiah(min)} - ${formatRupiah(max)}`;
  return formatRupiah(max || min);
}

function formatShortDate(raw: string): string {
  const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return raw;
  const months = [
    "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
    "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
  ];
  const mm = Number(m[2]) - 1;
  return `${Number(m[3])} ${months[mm] || m[2]} ${m[1]}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = findInstansiSeoBySlug(slug);
  if (!entry) {
    return { title: "Instansi Tidak Ditemukan" };
  }

  let totalFormasi = 0;
  let totalKebutuhan = 0;
  let maxSalary = 0;
  try {
    const [byQuota, bySalary] = await Promise.all([
      queryCasnFormasi({
        eventId: BKN_PELAMAR_2026_EVENT_ID,
        instansi: entry.canonicalName,
        page: 1,
        limit: 1,
        sort: "kuota_desc",
      }),
      queryCasnFormasi({
        eventId: BKN_PELAMAR_2026_EVENT_ID,
        instansi: entry.canonicalName,
        page: 1,
        limit: 1,
        sort: "gaji_desc",
      }),
    ]);
    totalFormasi = byQuota.total;
    totalKebutuhan = byQuota.totalKebutuhan;
    maxSalary = bySalary.items[0]?.penghasilanMax || 0;
  } catch {
    // Graceful fallback if BKN upstream is temporarily unreachable
  }

  const snap = buildInstansiPelamarSnapshot(entry.canonicalName, totalKebutuhan, BKN_PELAMAR_2026_EVENT_ID);
  const rawTitle = `Formasi CPNS ${entry.shortName} 2026: Kuota & Gaji`;
  const title = rawTitle.length <= 52 ? rawTitle : trimMetaText(`Formasi CPNS ${entry.shortName} 2026`, 52);
  const parts = [
    `Formasi resmi CPNS ${entry.shortName} 2026:`,
    totalKebutuhan > 0 ? `${formatNumber(totalKebutuhan)} kuota (${formatNumber(totalFormasi)} formasi)` : null,
    snap ? `${formatNumber(snap.pelamar)} pelamar` : null,
    maxSalary > 0 ? `gaji s.d. ${formatRupiah(maxSalary)}` : null,
    "jadwal BKN & tryout SKD gratis.",
  ].filter(Boolean);
  const description = trimMetaText(parts.join(", "), 158);

  return {
    title,
    description,
    keywords: [
      `formasi CPNS ${entry.shortName} 2026`,
      `formasi CPNS ${entry.canonicalName} 2026`,
      `gaji CPNS ${entry.shortName} 2026`,
      `jumlah pelamar CPNS ${entry.shortName} 2026`,
      `surat lamaran CPNS ${entry.shortName} 2026`,
      "SSCASN BKN 2026",
    ],
    alternates: { canonical: `/formasi/${entry.slug}` },
    openGraph: {
      title: `${title} | CPNSbisa!`,
      description,
      url: `https://cpnsbisa.com/formasi/${entry.slug}`,
      type: "website",
      locale: "id_ID",
      siteName: "CPNSbisa!",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | CPNSbisa!`,
      description,
    },
  };
}

export default async function InstansiFormasiSeoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = findInstansiSeoBySlug(slug);
  if (!entry) {
    notFound();
  }

  const [user, byQuota, bySalary, schedule] = await Promise.all([
    getSessionUser(),
    queryCasnFormasi({
      eventId: BKN_PELAMAR_2026_EVENT_ID,
      instansi: entry.canonicalName,
      page: 1,
      limit: 20,
      sort: "kuota_desc",
    }).catch(() => null),
    queryCasnFormasi({
      eventId: BKN_PELAMAR_2026_EVENT_ID,
      instansi: entry.canonicalName,
      page: 1,
      limit: 6,
      sort: "gaji_desc",
    }).catch(() => null),
    getCasnNasionalSchedule().catch(() => null),
  ]);

  const totalFormasi = byQuota?.total ?? 0;
  const totalKebutuhan = byQuota?.totalKebutuhan ?? 0;
  const topQuotaItems = byQuota?.items ?? [];
  const topSalaryItems = (bySalary?.items ?? []).filter((item) => (item.penghasilanMax ?? 0) > 0);
  const highestSalary = topSalaryItems[0]?.penghasilanMax ?? null;
  const pelamar = buildInstansiPelamarSnapshot(
    entry.canonicalName,
    totalKebutuhan,
    BKN_PELAMAR_2026_EVENT_ID
  );
  const logoPath = getInstansiLogoPath(entry.canonicalName);
  const skbProfile = findInstansiSkbProfile(entry.canonicalName, BKN_PELAMAR_2026_EVENT_ID);
  const checklistItems = buildInstansiChecklist(
    entry.slug,
    entry.canonicalName,
    entry.shortName,
    skbProfile
  );

  const rawPortal =
    schedule?.instansiPortals.find(
      (p) => p.instansiNama.toLowerCase() === entry.canonicalName.toLowerCase()
    )?.portalLink ?? null;
  const safePortalUrl = sanitizeSafeHref(rawPortal);

  const keyStages = (schedule?.tahapan ?? []).filter((s) =>
    /pendaftaran|pengumuman hasil seleksi administrasi|pelaksanaan skd|pelaksanaan skb/i.test(s.nama)
  );

  const titleLabel =
    entry.shortName.toLowerCase() === entry.canonicalName.toLowerCase()
      ? entry.canonicalName
      : `${entry.canonicalName} (${entry.shortName})`;

  const faqs = [
    {
      question: `Berapa total kuota formasi CPNS ${entry.shortName} 2026?`,
      answer:
        totalKebutuhan > 0
          ? `Berdasarkan data resmi API Rekrutmen BKN, ${entry.canonicalName} membuka total ${formatNumber(totalKebutuhan)} kursi kebutuhan pada ${formatNumber(totalFormasi)} rincian formasi jabatan pada Seleksi CASN Nasional 2026.`
          : `Data rincian formasi ${entry.canonicalName} 2026 tersedia langsung di halaman pencarian formasi CPNSbisa! dan portal SSCASN BKN.`,
    },
    {
      question: `Berapa jumlah pelamar CPNS ${entry.shortName} 2026 saat ini?`,
      answer: pelamar
        ? `Berdasarkan infografis resmi BKN per ${BKN_PELAMAR_2026_SHORT_AS_OF}, tercatat ${formatNumber(pelamar.pelamar)} pelamar memilih ${entry.canonicalName} dan ${formatNumber(pelamar.submit)} pelamar sudah submit (${pelamar.submitPct}%), dengan rasio sekitar 1:${pelamar.pelamarPerKuota} per kuota (peringkat #${pelamar.rank} dari 23 instansi).`
        : `Kamu dapat memantau perkembangan pelamar ${entry.canonicalName} melalui halaman Statistik Formasi CPNSbisa! dan pengumuman resmi BKN.`,
    },
    {
      question: `Berapa kisaran gaji CPNS ${entry.shortName} 2026?`,
      answer: highestSalary
        ? `Berdasarkan rentang penghasilan resmi yang tercantum di data formasi BKN, estimasi penghasilan tertinggi pada ${entry.canonicalName} mencapai ${formatRupiah(highestSalary)} per bulan, bergantung pada jenjang jabatan dan golongan.`
        : `Estimasi penghasilan mengikuti golongan gaji pokok PP No. 5 Tahun 2024 ditambah tunjangan kinerja instansi. Gunakan Kalkulator Gaji PNS di CPNSbisa! untuk simulasi lengkap.`,
    },
    {
      question: `Kapan batas akhir pendaftaran CPNS ${entry.shortName} 2026?`,
      answer: `Sesuai jadwal serentak Seleksi CASN Nasional 2026 dari BKN, pendaftaran di portal SSCASN dibuka hingga 21 Desember 2026 pukul 23:59 WIB, diikuti pengumuman hasil seleksi administrasi mulai 5 Januari 2027 dan pelaksanaan SKD CAT pada 2 hingga 21 Februari 2027.`,
    },
    ...(skbProfile
      ? [
          {
            question: `Apakah SKB CPNS ${entry.shortName} 2026 Full CAT atau ada tes tambahan yang menggugurkan?`,
            answer: `${skbProfile.headline}. Status menggugurkan: ${skbProfile.disqualifyingSummary}. ${skbProfile.note}`,
          },
        ]
      : []),
  ];

  const otherInstansi = INSTANSI_SEO_LIST.filter((i) => i.slug !== entry.slug);

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Formasi CPNS 2026", path: "/formasi" },
            { name: entry.shortName, path: `/formasi/${entry.slug}` },
          ]),
          buildFaqJsonLd(faqs),
        ]}
      />
      <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />

      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11 space-y-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#525E59] dark:text-[#9FB2AA]">
            <Link href="/" className="hover:text-[#0F6855] dark:hover:text-[#6EE0CC] hover:underline">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/instansi" className="hover:text-[#0F6855] dark:hover:text-[#6EE0CC] hover:underline">
              Panduan 23 Instansi
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">{entry.shortName}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
            {logoPath && (
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] p-2.5 flex items-center justify-center shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoPath}
                  alt={`Logo ${entry.canonicalName}`}
                  width={80}
                  height={80}
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <div className="space-y-2.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold">
                  {entry.category} • CASN Nasional 2026
                </span>
                {pelamar && (
                  <span className="px-2.5 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#C4D3CC] text-xs font-semibold">
                    Peringkat Pelamar #{pelamar.rank} / 23
                  </span>
                )}
                <SkbStatusBadge
                  instansi={entry.canonicalName}
                  eventId={BKN_PELAMAR_2026_EVENT_ID}
                  variant="detailed"
                />
              </div>
              <h1 className="font-editorial text-2xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.15]">
                Formasi CPNS {titleLabel} 2026
              </h1>
              <p className="text-[15px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.7] max-w-3xl">
                {entry.highlight} Pantau total kuota resmi BKN, jabatan dengan gaji tertinggi,
                statistik pelamar &amp; submit, jadwal seleksi, hingga persiapan surat lamaran dan
                latihan CAT SKD 2026 gratis.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link
              href={`/formasi?instansi=${encodeURIComponent(entry.canonicalName)}`}
              className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
            >
              Cari Semua {formatNumber(totalFormasi)} Formasi {entry.shortName}
            </Link>
            <Link
              href={`/generator-surat?instansi=${encodeURIComponent(entry.canonicalName)}`}
              className="inline-flex items-center justify-center min-h-[46px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-sm font-semibold transition-colors"
            >
              Generator Surat {entry.shortName}
            </Link>
            <Link
              href="/tryout-akbar"
              className="inline-flex items-center justify-center min-h-[46px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-sm font-semibold transition-colors"
            >
              Tryout CAT SKD Gratis
            </Link>
            {safePortalUrl && (
              <a
                href={safePortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[46px] px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] hover:border-[#117560] border border-[#DDDAD0] dark:border-[#25302C] text-sm font-semibold transition-colors"
              >
                Portal Resmi Instansi ↗
              </a>
            )}
          </div>

          <ShareLinkBar
            path={`/formasi/${entry.slug}`}
            shareText={`Cek kuota (${formatNumber(totalKebutuhan)} kursi), gaji tertinggi, & jumlah pelamar CPNS ${entry.shortName} 2026 di CPNSbisa!`}
          />
        </div>
      </section>

      <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 space-y-6">
        <SscasnCountdownBar
          isLoggedIn={Boolean(user)}
          contextInstansi={entry.canonicalName}
        />

        <SetTargetActionCard
          instansi={entry.canonicalName}
          pelamarPerKuota={pelamar?.pelamarPerKuota ?? null}
          isLoggedIn={Boolean(user)}
          currentTargetInstansi={user?.targetInstansi ?? ""}
        />

        {/* 4 Live KPI Cards */}
        <section aria-label="Ringkasan statistik instansi" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Total Kuota Kursi</p>
            <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F6855] dark:text-[#6EE0CC]">
              {formatNumber(totalKebutuhan)}
            </p>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              dari {formatNumber(totalFormasi)} rincian formasi
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Pelamar Resmi BKN</p>
            <p className="font-editorial text-2xl sm:text-3xl font-bold">
              {pelamar ? formatNumber(pelamar.pelamar) : "-"}
            </p>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              {pelamar
                ? `${formatNumber(pelamar.submit)} submit (${pelamar.submitPct}%)`
                : "Data resmi BKN 2026"}
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Rasio Persaingan</p>
            <p className="font-editorial text-2xl sm:text-3xl font-bold">
              {pelamar ? `1 : ${pelamar.pelamarPerKuota}` : "-"}
            </p>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              {pelamar ? `Submit 1:${pelamar.submitPerKuota} • ${BKN_PELAMAR_2026_SHORT_AS_OF}` : "Pelamar per kursi"}
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Gaji Tertinggi (BKN)</p>
            <p className="font-editorial text-xl sm:text-2xl font-bold text-[#0F6855] dark:text-[#6EE0CC]">
              {highestSalary ? formatRupiah(highestSalary) : "-"}
            </p>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              <Link href="/gaji-pns" className="underline hover:text-[#0F6855] dark:hover:text-[#6EE0CC]">
                Simulasikan THP di Kalkulator Gaji
              </Link>
            </p>
          </div>
        </section>

        {/* 3-Day BKN Applicant Surge Trend & Unsubmitted Tracker (8 Des vs 11 Des 2026) */}
        {pelamar && (
          <section
            aria-label={`Tren pelamar ${entry.shortName} 8 Des hingga 11 Des 2026`}
            className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  Tren Resmi BKN • {pelamar.prevAsOf} s.d. {BKN_PELAMAR_2026_SHORT_AS_OF}
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  Lonjakan Pelamar 3 Hari &amp; Progres Submit {entry.shortName}
                </h2>
              </div>
              <Link
                href="/statistik-formasi"
                className="inline-flex items-center min-h-[44px] sm:min-h-[36px] text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
              >
                Bandingkan 23 instansi di Statistik Formasi
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 tabular-nums">
              <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1">
                <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                  Tambahan Pelamar (3 Hari)
                </p>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-2xl font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                    +{formatNumber(pelamar.pelamarDelta)}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                      pelamar.pelamarDeltaPct >= 50
                        ? "bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300"
                        : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                    }`}
                  >
                    +{pelamar.pelamarDeltaPct}%
                  </span>
                </div>
                <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                  Dari {formatNumber(pelamar.prevPelamar)} pelamar pada 8 Des 2026
                </p>
              </div>

              <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1">
                <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                  Belum Klik Submit
                </p>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-2xl font-extrabold text-amber-800 dark:text-amber-300">
                    {formatNumber(pelamar.belumSubmit)}
                  </span>
                  <span className="text-xs font-bold text-[#525E59] dark:text-[#9FB2AA]">
                    ({pelamar.belumSubmitPct}%)
                  </span>
                </div>
                <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                  Pelamar yang baru memilih formasi dan belum mengakhiri pendaftaran
                </p>
              </div>

              <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1">
                <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                  Pergerakan Peringkat Peminat
                </p>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-2xl font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                    #{pelamar.rank}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                      pelamar.rankDelta > 0
                        ? "bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300"
                        : pelamar.rankDelta < 0
                          ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300"
                          : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA]"
                    }`}
                  >
                    {pelamar.rankDelta > 0
                      ? `Naik ${pelamar.rankDelta} peringkat`
                      : pelamar.rankDelta < 0
                        ? `Turun ${Math.abs(pelamar.rankDelta)} peringkat`
                        : "Stabil dari 8 Des"}
                  </span>
                </div>
                <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                  Peringkat sebelumnya #{pelamar.prevRank} dari 23 instansi nasional
                </p>
              </div>
            </div>

            {/* Submit vs Unsubmitted Visual Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                <span className="text-[#0F6855] dark:text-[#6EE0CC]">
                  Sudah Submit: {formatNumber(pelamar.submit)} ({pelamar.submitPct}%)
                </span>
                <span className="text-[#525E59] dark:text-[#9FB2AA]">
                  Belum Submit: {formatNumber(pelamar.belumSubmit)} ({pelamar.belumSubmitPct}%)
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] overflow-hidden flex">
                <div
                  className="h-full bg-[#117560] dark:bg-[#5EEAD4]"
                  style={{ width: `${Math.min(100, Math.max(0, pelamar.submitPct))}%` }}
                />
              </div>
            </div>
          </section>
        )}

        {/* Official 2026 SKB Breakdown (Full CAT vs SKB Tambahan & Status Menggugurkan) */}
        {skbProfile && <SkbBreakdownCard profile={skbProfile} />}

        {/* Interactive Per-Instansi Anti-TMS Checklist */}
        <InstansiChecklistCard
          slug={entry.slug}
          shortName={entry.shortName}
          canonicalName={entry.canonicalName}
          items={checklistItems}
        />

        {/* Top Salary Positions */}
        {topSalaryItems.length > 0 && (
          <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  Rentang Penghasilan Resmi BKN 2026
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                  Jabatan dengan Estimasi Gaji Tertinggi di {entry.shortName}
                </h2>
              </div>
              <Link
                href={`/formasi?instansi=${encodeURIComponent(entry.canonicalName)}`}
                className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
              >
                Lihat seluruh jabatan →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {topSalaryItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <span className="inline-block px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-bold">
                      {item.jenisFormasi} • {formatNumber(item.jumlah)} kursi
                    </span>
                    <h3 className="font-bold text-sm leading-snug">{item.namaJabatan}</h3>
                    <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] line-clamp-2">
                      {item.lokasiFormasi}
                    </p>
                  </div>
                  <p className="text-sm font-extrabold text-[#0F6855] dark:text-[#6EE0CC]">
                    {formatSalaryRange(item.penghasilanMin, item.penghasilanMax)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Top 20 Formasi by Quota */}
        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Kuota Terbanyak • Live API BKN
              </p>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                Daftar Formasi CPNS {entry.shortName} 2026 dengan Kuota Terbesar
              </h2>
            </div>
            <Link
              href={`/formasi?instansi=${encodeURIComponent(entry.canonicalName)}`}
              className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
            >
              Filter berdasarkan jurusan &amp; lokasi →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E5E3DB] dark:border-[#25302C] text-xs text-[#525E59] dark:text-[#9FB2AA]">
                  <th className="py-2.5 pr-4 font-semibold">Jabatan &amp; Penempatan</th>
                  <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Jenis</th>
                  <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Kuota</th>
                  <th className="py-2.5 pl-3 font-semibold whitespace-nowrap">Estimasi Gaji</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                {topQuotaItems.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAF9F5] dark:hover:bg-[#192220]/70">
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                        {item.namaJabatan}
                      </p>
                      <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] line-clamp-1">
                        {item.lokasiFormasi}
                      </p>
                    </td>
                    <td className="py-3 px-3 text-xs font-medium whitespace-nowrap">
                      {item.jenisFormasi}
                    </td>
                    <td className="py-3 px-3 font-bold text-[#0F6855] dark:text-[#6EE0CC] whitespace-nowrap">
                      {formatNumber(item.jumlah)}
                    </td>
                    <td className="py-3 pl-3 text-xs font-semibold whitespace-nowrap">
                      {formatSalaryRange(item.penghasilanMin, item.penghasilanMax)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              Menampilkan {topQuotaItems.length} formasi kuota terbesar dari total {formatNumber(totalFormasi)} formasi {entry.shortName}.
            </p>
            <Link
              href={`/formasi?instansi=${encodeURIComponent(entry.canonicalName)}`}
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
            >
              Buka Pencarian Lengkap {entry.shortName}
            </Link>
          </div>
        </section>

        {/* Official Schedule */}
        {keyStages.length > 0 && (
          <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  Tahapan Seleksi CASN Nasional 2026
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                  Jadwal Penting CPNS {entry.shortName} 2026
                </h2>
              </div>
              <Link href="/jadwal" className="inline-flex items-center min-h-[44px] text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
                Lihat seluruh 26 tahapan &amp; countdown
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {keyStages.slice(0, 4).map((st) => (
                <div
                  key={st.id}
                  className="rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1"
                >
                  <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">{st.nama}</p>
                  <p className="text-sm font-semibold">
                    {formatShortDate(st.tanggalMulai)} - {formatShortDate(st.tanggalAkhir)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Post-Registration SKD Readiness Bridge */}
        <section className="rounded-2xl bg-[#EBF3EF]/85 dark:bg-[#15221E] border border-[#C6DED4] dark:border-[#28443C] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
              Persiapan SKD CAT BKN • 2 - 21 Februari 2027
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Siap bersaing di {entry.shortName}? Uji proyeksi skor SKD kamu sekarang
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
              Coba 15 soal riil TWK, TIU, dan TKP dalam 10 menit tanpa login untuk tahu apakah skor awalmu sudah tembus passing grade dan melihat topik terlemah.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/contoh-soal"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-bold transition-colors"
            >
              Coba 40 Contoh Soal SKD
            </Link>
            <Link
              href="/passing-grade"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-semibold transition-colors"
            >
              Passing Grade 2026
            </Link>
            <Link
              href="/diagnostik"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-[#0F6855] dark:text-[#7FD9C8] text-xs sm:text-sm font-semibold transition-colors"
            >
              Tes Diagnostik 10 Menit
            </Link>
            <Link
              href={`/kartu-target?instansi=${encodeURIComponent(entry.canonicalName)}`}
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-semibold transition-colors"
            >
              Unduh Kartu Target PNG
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold">
            Pertanyaan yang Sering Dicari tentang CPNS {entry.shortName} 2026
          </h2>
          <div className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-1 last:pb-0 space-y-1.5">
                <h3 className="font-bold text-[15px] text-[#101A17] dark:text-[#F2F7F4]">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-links to other 22 instansi + popular majors */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-3">
            <h2 className="font-editorial text-lg font-bold">Cek Instansi CPNS 2026 Lainnya</h2>
            <div className="flex flex-wrap gap-2">
              {otherInstansi.map((item) => (
                <Link
                  key={item.slug}
                  href={`/formasi/${item.slug}`}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors"
                >
                  {item.shortName}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-3">
            <h2 className="font-editorial text-lg font-bold">Cek Peluang Formasi per Jurusan</h2>
            <div className="flex flex-wrap gap-2">
              {JURUSAN_SEO_LIST.slice(0, 14).map((jur) => (
                <Link
                  key={jur.slug}
                  href={`/peluang-jurusan/${jur.slug}`}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors"
                >
                  {jur.displayName}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
