import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import {
  getCasnEvents,
  getCasnFormasiDetail,
  queryCasnFormasi,
} from "@/lib/casn-formasi";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { SscasnCountdownBar } from "@/components/SscasnCountdownBar";
import { FormasiHubTabs } from "@/components/FormasiHubTabs";
import { PreSubmitToolsStrip } from "@/components/PreSubmitToolsStrip";
import { SkdConversionStrip } from "@/components/SkdConversionStrip";
import { GuestHotsPreviewWidget } from "@/components/GuestHotsPreviewWidget";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { INSTANSI_SEO_LIST } from "@/lib/seo-catalog";
import { FormasiExplorer } from "./FormasiExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/formasi",
  title: "Daftar Formasi CPNS 2026: Jabatan & Gaji",
  description:
    "Cari ribuan formasi CPNS & CASN 2026 berdasarkan instansi, jabatan, lokasi, jenis kebutuhan, dan jurusan pendidikan lengkap dengan gaji & syarat.",
});

export default async function PublicFormasiPage({
  searchParams,
}: {
  searchParams: Promise<{
    instansi?: string;
    jabatan?: string;
    lokasi?: string;
    jenisFormasi?: string;
    skbMode?: string;
    pendidikan?: string;
    sort?: string;
  }>;
}) {
  const [sp, user, events] = await Promise.all([
    searchParams,
    getSessionUser(),
    getCasnEvents(),
  ]);
  const defaultEventId = events[0]?.event_id ?? "01a1f6d0-b9de-7098-8ffc-ea929f5ad285";
  const requestedInstansi = typeof sp.instansi === "string" ? sp.instansi.trim().slice(0, 160) : "";
  const requestedJabatan = typeof sp.jabatan === "string" ? sp.jabatan.trim().slice(0, 120) : "";
  const requestedLokasi = typeof sp.lokasi === "string" ? sp.lokasi.trim().slice(0, 120) : "";
  const requestedJenis = typeof sp.jenisFormasi === "string" ? sp.jenisFormasi.trim().slice(0, 80) : "";
  const allowedSkbModes = new Set(["full_cat", "tambahan_non_gugur", "tambahan_gugur", "non_gugur"]);
  const requestedSkbMode =
    typeof sp.skbMode === "string" && allowedSkbModes.has(sp.skbMode.trim()) ? sp.skbMode.trim() : "";
  const requestedPendidikan = typeof sp.pendidikan === "string" ? sp.pendidikan.trim().slice(0, 120) : "";
  const allowedSorts = new Set(["default", "kuota_desc", "gaji_desc", "ketat_asc", "pelamar_desc", "jabatan_asc"]);
  const requestedSort =
    typeof sp.sort === "string" && allowedSorts.has(sp.sort.trim()) ? sp.sort.trim() : "default";

  let initialQuery = {
    eventId: defaultEventId,
    total: 0,
    totalKebutuhan: 0,
    hasMore: false,
    items: [] as Awaited<ReturnType<typeof queryCasnFormasi>>["items"],
    facets: {
      totalRows: 0,
      totalKebutuhan: 0,
      instansi: [] as NonNullable<Awaited<ReturnType<typeof queryCasnFormasi>>["facets"]>["instansi"],
      jenisFormasi: [] as NonNullable<Awaited<ReturnType<typeof queryCasnFormasi>>["facets"]>["jenisFormasi"],
      groupPendidikan: [] as string[],
      jabatanCount: 0,
      lokasiCount: 0,
      pendidikanCount: 0,
    },
  };

  let initialDetail = null;
  let initialInstansi = "";

  try {
    const q = await queryCasnFormasi({
      eventId: defaultEventId,
      instansi: requestedInstansi || undefined,
      jabatan: requestedJabatan || undefined,
      lokasi: requestedLokasi || undefined,
      jenisFormasi: requestedJenis || undefined,
      skbMode: requestedSkbMode || undefined,
      pendidikan: requestedPendidikan || undefined,
      sort: requestedSort as "default" | "kuota_desc" | "gaji_desc" | "ketat_asc" | "pelamar_desc" | "jabatan_asc",
      page: 1,
      limit: 20,
      includeFacets: true,
    });
    const matchedInst = requestedInstansi
      ? q.facets?.instansi.find((f) => f.name.toLowerCase() === requestedInstansi.toLowerCase())
      : undefined;
    initialInstansi = matchedInst?.name ?? "";

    initialQuery = {
      eventId: q.eventId,
      total: q.total,
      totalKebutuhan: q.totalKebutuhan,
      hasMore: q.hasMore,
      items: q.items,
      facets: q.facets ?? initialQuery.facets,
    };
    if (q.items.length > 0) {
      initialDetail = await getCasnFormasiDetail(q.eventId, q.items[0].id);
    }
  } catch (err) {
    console.error("[/formasi] initial load fallback:", err);
  }

  const explorer = (
    <FormasiExplorer
      initialEvents={events}
      initialEventId={initialQuery.eventId}
      initialInstansi={initialInstansi}
      initialJabatan={requestedJabatan}
      initialLokasi={requestedLokasi}
      initialJenisFormasi={requestedJenis}
      initialSkbMode={requestedSkbMode}
      initialPendidikan={requestedPendidikan}
      initialSort={requestedSort}
      initialItems={initialQuery.items}
      initialTotal={initialQuery.total}
      initialTotalKebutuhan={initialQuery.totalKebutuhan}
      initialHasMore={initialQuery.hasMore}
      initialFacets={initialQuery.facets}
      initialDetail={initialDetail}
      isLoggedIn={Boolean(user)}
      initialTargetInstansi={user?.targetInstansi ?? ""}
    />
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Cari Formasi 2026">
        <div className="space-y-4">
          <FormasiHubTabs />
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Data terkini CASN 2026
            </p>
            <h2 className="font-editorial text-lg sm:text-2xl font-bold tracking-[-0.015em]">
              Cari &amp; Bandingkan Formasi CPNS / CASN 2026
            </h2>
            <p className="hidden sm:block text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Filter berdasarkan instansi, jabatan, lokasi penempatan, dan jurusan pendidikan.
              Cek estimasi gaji serta impor syarat berkas langsung ke Checklist Berkas.
            </p>
          </section>
          <SscasnCountdownBar isLoggedIn={true} contextInstansi={initialInstansi || user.targetInstansi || undefined} />
          {explorer}
          <PreSubmitToolsStrip contextInstansi={initialInstansi || user.targetInstansi || undefined} />
          <SkdConversionStrip
            isLoggedIn={true}
            contextInstansi={initialInstansi || user.targetInstansi || undefined}
          />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Pencarian Formasi CPNS & CASN 2026 (Live BKN)",
            description:
              "Cari 28.683+ formasi CPNS 2026 dari 23 kementerian/lembaga lengkap dengan kuota, rentang gaji, persyaratan administrasi, dan jumlah pelamar resmi BKN.",
            path: "/formasi",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Formasi CPNS 2026", path: "/formasi" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-7 space-y-3">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Gratis tanpa login • Data terkini CASN 2026
            </p>
            <h1 className="font-editorial text-2xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
              Daftar Formasi CPNS &amp; CASN 2026
            </h1>
            <p className="hidden sm:block text-sm sm:text-[15px] text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed max-w-[64ch]">
              Cari dan bandingkan formasi berdasarkan instansi, jabatan, lokasi, dan kualifikasi
              pendidikan lengkap dengan gaji, syarat berkas, dan rasio pelamar BKN.
            </p>
          </div>
          <FormasiHubTabs />
        </div>
      </section>

      <main id="main-content" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 pb-14 space-y-5 sm:space-y-6">
        <SscasnCountdownBar isLoggedIn={false} contextInstansi={initialInstansi || undefined} />
        {explorer}
        <PreSubmitToolsStrip contextInstansi={initialInstansi || undefined} />

        <SkdConversionStrip
          isLoggedIn={false}
          contextInstansi={initialInstansi || undefined}
        />

        <GuestHotsPreviewWidget
          nextPath="/tryouts/skd"
          contextLabel="Sudah Dapat Formasi Incaran? Uji Dulu 3 Soal HOTS SKD 2026"
        />

        <GoogleOneClickBanner
          nextPath={
            initialInstansi
              ? `/onboarding?instansi=${encodeURIComponent(initialInstansi)}&next=${encodeURIComponent("/dashboard")}`
              : "/onboarding"
          }
          title="Simpan formasi incaran & pantau progres tryout CAT gratis"
          description="Masuk 1 klik lewat Google untuk mengunci instansi target ke dashboard, akses 4.140+ soal CAT BKN, dan cek skor SKD sesuai KepmenPANRB 674/2026."
        />

        <section
          aria-labelledby="dir-instansi-heading"
          className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4"
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Direktori Resmi CASN Nasional 2026
            </p>
            <h2 id="dir-instansi-heading" className="font-editorial text-xl sm:text-2xl font-bold">
              Jelajahi Formasi CPNS 2026 per Instansi (23 Kementerian &amp; Lembaga)
            </h2>
            <p className="text-sm text-[#525E59] dark:text-[#9FB2AA]">
              Buka ringkasan lengkap kuota, gaji tertinggi, jumlah pelamar, jadwal, dan jabatan paling banyak dibuka pada setiap instansi.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {INSTANSI_SEO_LIST.map((inst) => (
              <Link
                key={inst.slug}
                href={`/formasi/${inst.slug}`}
                className="group flex items-center justify-between gap-2 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
              >
                <span className="truncate group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors">
                  {inst.canonicalName}
                </span>
                <span className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA] shrink-0">
                  {inst.category}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
