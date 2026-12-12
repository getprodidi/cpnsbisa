import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { INSTANSI_SEO_LIST } from "@/lib/seo-catalog";
import {
  BKN_PELAMAR_2026_EVENT_ID,
  BKN_PELAMAR_2026_PREV_AS_OF,
  BKN_PELAMAR_2026_SHORT_AS_OF,
  BKN_PELAMAR_2026_TOTALS,
  findBknPelamarByInstansi,
} from "@/lib/bkn-pelamar-2026";
import { findInstansiSkbProfile } from "@/lib/bkn-skb-matrix-2026";
import { getInstansiLogoPath } from "@/lib/instansi-logos";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import {
  InstansiDirectoryClient,
  type InstansiDirectoryRow,
} from "./InstansiDirectoryClient";

export const metadata: Metadata = {
  title: "Panduan & Checklist 23 Instansi CPNS 2026 (Data BKN)",
  description:
    "Direktori lengkap 23 instansi pusat CPNS 2026: tren lonjakan pelamar BKN 8 Des vs 11 Des, skema SKB Full CAT vs menggugurkan, dan checklist berkas anti-TMS.",
  keywords: [
    "daftar instansi CPNS 2026",
    "panduan CPNS 23 instansi 2026",
    "checklist berkas CPNS 2026",
    "pelamar CPNS 11 Desember 2026",
    "SKB menggugurkan CPNS 2026",
  ],
  alternates: { canonical: "/instansi" },
  openGraph: {
    title: "Panduan & Checklist 23 Instansi CPNS 2026 | CPNSbisa!",
    description:
      "Bandingkan tren pelamar BKN 11 Desember 2026, skema SKB, dan checklist anti-TMS untuk seluruh 23 instansi pusat.",
    url: "https://cpnsbisa.com/instansi",
    type: "website",
    locale: "id_ID",
    siteName: "CPNSbisa!",
  },
  twitter: {
    card: "summary_large_image",
    title: "Panduan & Checklist 23 Instansi CPNS 2026 | CPNSbisa!",
    description:
      "Bandingkan tren pelamar BKN 8 Des vs 11 Des, skema SKB, dan checklist berkas anti-TMS untuk seluruh 23 instansi pusat.",
  },
};

function formatNumber(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

export default async function InstansiDirectoryPage() {
  const user = await getSessionUser();

  const rows: InstansiDirectoryRow[] = INSTANSI_SEO_LIST.map((entry) => {
    const pel = findBknPelamarByInstansi(entry.canonicalName, BKN_PELAMAR_2026_EVENT_ID);
    const skb = findInstansiSkbProfile(entry.canonicalName, BKN_PELAMAR_2026_EVENT_ID);
    const pelamar = pel?.pelamar ?? 0;
    const submit = pel?.submit ?? 0;
    const prevPelamar = pel?.prevPelamar ?? 0;
    const pelamarDelta = pelamar - prevPelamar;
    const pelamarDeltaPct =
      prevPelamar > 0 ? Math.round((pelamarDelta / prevPelamar) * 1000) / 10 : 0;
    const submitPct = pelamar > 0 ? Math.round((submit / pelamar) * 1000) / 10 : 0;

    return {
      slug: entry.slug,
      canonicalName: entry.canonicalName,
      shortName: entry.shortName,
      category: entry.category,
      highlight: entry.highlight,
      logoPath: getInstansiLogoPath(entry.canonicalName),
      rank: pel?.rank ?? 99,
      prevRank: pel?.prevRank ?? 99,
      rankDelta: pel ? pel.prevRank - pel.rank : 0,
      pelamar,
      submit,
      belumSubmit: Math.max(0, pelamar - submit),
      submitPct,
      pelamarDelta,
      pelamarDeltaPct,
      skbMode: skb?.mode ?? null,
      skbBadge: skb?.shortBadge ?? "Cek Pengumuman",
      hasDisqualifyingStage: skb?.hasDisqualifyingStage ?? false,
    };
  });

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Panduan 23 Instansi CPNS 2026", path: "/instansi" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />

      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11 space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#525E59] dark:text-[#9FB2AA]"
          >
            <Link href="/" className="hover:text-[#0F6855] dark:hover:text-[#6EE0CC] hover:underline">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">
              Panduan 23 Instansi CPNS 2026
            </span>
          </nav>

          <div className="space-y-2.5 max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
              Data Resmi BKN • {BKN_PELAMAR_2026_SHORT_AS_OF}
            </p>
            <h1 className="font-editorial text-2xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.14]">
              Panduan &amp; Checklist 23 Instansi CPNS 2026
            </h1>
            <p className="text-[15px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
              Pilih instansi incaranmu untuk melihat tren pelamar 3 hari ({BKN_PELAMAR_2026_PREV_AS_OF} s.d.{" "}
              {BKN_PELAMAR_2026_SHORT_AS_OF}), rincian skema SKB Full CAT atau tahap menggugurkan, estimasi gaji
              tertinggi, dan checklist berkas anti-TMS.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1 tabular-nums">
            <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4">
              <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Total Pelamar Nasional</p>
              <p className="font-editorial text-2xl font-bold text-[#0F6855] dark:text-[#6EE0CC] mt-0.5">
                {formatNumber(BKN_PELAMAR_2026_TOTALS.totalPelamar)}
              </p>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                +{formatNumber(BKN_PELAMAR_2026_TOTALS.pelamarDelta)} (+{BKN_PELAMAR_2026_TOTALS.pelamarDeltaPct}%)
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4">
              <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Sudah Submit</p>
              <p className="font-editorial text-2xl font-bold mt-0.5">
                {formatNumber(BKN_PELAMAR_2026_TOTALS.totalSubmit)}
              </p>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                {BKN_PELAMAR_2026_TOTALS.submitPct}% dari total pelamar
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4">
              <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Belum Klik Submit</p>
              <p className="font-editorial text-2xl font-bold text-amber-800 dark:text-amber-300 mt-0.5">
                {formatNumber(BKN_PELAMAR_2026_TOTALS.belumSubmit)}
              </p>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                Batas akhir: 21 Desember 2026
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4">
              <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Instansi Terindeks</p>
              <p className="font-editorial text-2xl font-bold mt-0.5">
                {BKN_PELAMAR_2026_TOTALS.instansiCount} K/L
              </p>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                5 Full CAT • 5 Non-Gugur • 13 Gugur
              </p>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <InstansiDirectoryClient rows={rows} />
      </main>
      <SiteFooter />
    </div>
  );
}
