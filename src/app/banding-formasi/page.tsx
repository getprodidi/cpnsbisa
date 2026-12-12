import React from "react";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { FormasiHubTabs } from "@/components/FormasiHubTabs";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import BandingFormasiClient from "./BandingFormasiClient";
import {
  getCasnFormasiDetail,
  queryCasnFormasi,
  type FormasiDetailItem,
  type FormasiSummaryItem,
} from "@/lib/casn-formasi";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/banding-formasi",
  title: "Banding Formasi CPNS 2026 Head-to-Head",
  description:
    "Bandingkan hingga 3 formasi SSCASN BKN berdampingan: kuota, penghasilan, batas usia, rasio keketatan pelamar, dan syarat pendidikan.",
});

interface PageProps {
  searchParams: Promise<{ ids?: string }>;
}

export default async function BandingFormasiPage({ searchParams }: PageProps) {
  const [user, resolvedSearch] = await Promise.all([getSessionUser(), searchParams]);

  const rawIds = resolvedSearch.ids
    ? resolvedSearch.ids
        .split(",")
        .map((id) => id.trim())
        .filter((id) => id.length > 0 && id.length <= 80)
        .slice(0, 3)
    : [];

  let initialDetails: FormasiDetailItem[] = [];
  let initialSuggestions: FormasiSummaryItem[] = [];

  try {
    const [details, suggestionsRes] = await Promise.all([
      rawIds.length > 0
        ? Promise.all(rawIds.map((id) => getCasnFormasiDetail(null, id)))
        : Promise.resolve([]),
      queryCasnFormasi({ limit: 9, sort: "kuota_desc" }),
    ]);

    initialDetails = details.filter((item): item is FormasiDetailItem => item !== null);
    initialSuggestions = suggestionsRes.items;
  } catch {
    initialDetails = [];
    initialSuggestions = [];
  }

  const content = (
    <BandingFormasiClient
      initialDetails={initialDetails}
      initialSuggestions={initialSuggestions}
    />
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Banding Formasi">
        <div className="max-w-6xl mx-auto space-y-4">
          <FormasiHubTabs />
          {content}
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Banding Formasi Head-to-Head CPNS 2026",
            description:
              "Bandingkan hingga 3 formasi riil SSCASN BKN berdampingan: kuota, estimasi penghasilan, batas usia, keketatan pelamar, dan kualifikasi pendidikan.",
            path: "/banding-formasi",
            category: "UtilitiesApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Cari Formasi", path: "/formasi" },
            { name: "Banding Formasi", path: "/banding-formasi" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-16 space-y-4">
        <FormasiHubTabs />
        {content}
      </main>
      <SiteFooter />
    </div>
  );
}
