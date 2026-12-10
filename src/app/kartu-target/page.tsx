import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { getCasnEvents, queryCasnFormasi } from "@/lib/casn-formasi";
import {
  BKN_PELAMAR_2026_ROWS,
  BKN_PELAMAR_2026_SHORT_AS_OF,
} from "@/lib/bkn-pelamar-2026";
import { INSTANSI_SEO_LIST } from "@/lib/seo-catalog";
import { normalizeTargetInstansi } from "@/lib/normalize-instansi";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { KartuTargetClient, type TargetInstansiMetric } from "./KartuTargetClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Buat Kartu Target & Peluang CPNS 2026 (PNG 9:16 Story & 4:5 X) | CPNSbisa!",
  description:
    "Buat Kartu Target CPNS 2026 siap unduh PNG 9:16 (IG Story / TikTok) dan 4:5 (X / Feed) lengkap dengan data resmi pelamar BKN, rasio persaingan instansi, dan target skor SKD KepmenPANRB 674/2026.",
  alternates: { canonical: "/kartu-target" },
};

export default async function KartuTargetPage({
  searchParams,
}: {
  searchParams: Promise<{ instansi?: string; jurusan?: string }>;
}) {
  const [user, sp, events] = await Promise.all([
    getSessionUser(),
    searchParams,
    getCasnEvents(),
  ]);

  const defaultEventId = events[0]?.event_id ?? "01a1f6d0-b9de-7098-8ffc-ea929f5ad285";
  const quotaByInstansi = new Map<string, { kebutuhan: number; count: number }>();

  try {
    const q = await queryCasnFormasi({
      eventId: defaultEventId,
      page: 1,
      limit: 1,
      includeFacets: true,
    });
    for (const facet of q.facets?.instansi ?? []) {
      quotaByInstansi.set(facet.name.toLowerCase(), {
        kebutuhan: facet.kebutuhan,
        count: facet.count,
      });
    }
  } catch (err) {
    console.error("[/kartu-target] facets fallback:", err);
  }

  const seoByCanonical = new Map(
    INSTANSI_SEO_LIST.map((e) => [e.canonicalName.toLowerCase(), e])
  );

  const instansiList: TargetInstansiMetric[] = BKN_PELAMAR_2026_ROWS.map((row) => {
    const key = row.canonicalInstansi.toLowerCase();
    const qInfo = quotaByInstansi.get(key);
    const seo = seoByCanonical.get(key);
    return {
      canonicalInstansi: row.canonicalInstansi,
      shortName: seo?.shortName ?? row.bknLabel,
      slug: seo?.slug ?? "kementerian-keuangan",
      rank: row.rank,
      pelamar: row.pelamar,
      submit: row.submit,
      kuota: qInfo?.kebutuhan ?? 0,
      formasiCount: qInfo?.count ?? 0,
    };
  });

  const rawInst =
    (typeof sp.instansi === "string" && sp.instansi.trim()) ||
    user?.targetInstansi ||
    "Badan Pusat Statistik";
  const initialInstansiName = normalizeTargetInstansi(rawInst) ?? "Badan Pusat Statistik";
  const initialJurusan = typeof sp.jurusan === "string" ? sp.jurusan.trim().slice(0, 60) : "";
  const initialName = user?.name || "";

  const clientNode = (
    <KartuTargetClient
      instansiList={instansiList}
      initialInstansiName={initialInstansiName}
      initialJurusan={initialJurusan}
      initialName={initialName}
      asOfLabel={BKN_PELAMAR_2026_SHORT_AS_OF}
    />
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Kartu Target CPNS 2026">
        <div className="max-w-6xl space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Data resmi pelamar BKN • Gratis di browser
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Kartu Target &amp; Peluang CPNS 2026 (PNG Siap Share)
            </h1>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Visualisasikan instansi incaran, rasio persaingan riil BKN, dan target skor SKD
              KepmenPANRB 674/2026 dalam kartu resolusi tinggi untuk IG Story, TikTok, atau X.
            </p>
          </section>
          {clientNode}
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Generator Kartu Target & Peluang CPNS 2026 (PNG)",
            description:
              "Buat kartu target CPNS 2026 siap unduh PNG 9:16 dan 4:5 dengan data pelamar BKN, rasio persaingan, dan target skor SKD KepmenPANRB 674/2026.",
            path: "/kartu-target",
            category: "UtilitiesApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Kartu Target CPNS 2026", path: "/kartu-target" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Gratis tanpa login • Data Resmi BKN 2026
            </p>
            <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
              Kartu Target &amp; Peluang CPNS 2026
            </h1>
            <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[62ch]">
              Pilih instansi incaranmu dari 23 kementerian/lembaga CASN 2026, atur target skor SKD,
              lalu unduh kartu PNG 9:16 atau 4:5 lengkap dengan angka pelamar dan rasio persaingan
              resmi BKN.
            </p>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16 space-y-8">
        {clientNode}
        <GoogleOneClickBanner
          nextPath="/kartu-target"
          title="Simpan instansi incaran & uji target SKD-mu di CAT BKN gratis"
          description="Masuk 1 klik dengan akun Google untuk menyimpan target instansi di dashboard, pantau progres skor mingguan, dan akses 3.070+ soal SKD & SKB."
        />
      </main>
      <SiteFooter />
    </div>
  );
}
