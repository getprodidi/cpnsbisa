import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { getCasnFormasiStats, getCasnMajorOpportunity } from "@/lib/casn-formasi";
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
import { JURUSAN_SEO_LIST } from "@/lib/seo-catalog";
import { PeluangJurusanClient } from "./PeluangJurusanClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/peluang-jurusan",
  title: "Cek Peluang Jurusan CPNS & CASN 2026",
  description:
    "Pilih jurusan kuliah atau pendidikanmu untuk cek jumlah formasi CPNS 2026 terbuka, estimasi gaji tertinggi, dan instansi berkuota terbesar live BKN.",
});

export default async function PeluangJurusanPage({
  searchParams,
}: {
  searchParams: Promise<{ jurusan?: string }>;
}) {
  const [{ jurusan }, user, stats] = await Promise.all([
    searchParams,
    getSessionUser(),
    getCasnFormasiStats(),
  ]);

  const popularMajors = stats.topPendidikan.slice(0, 10).map((p) => p.name);
  const initialJurusan = (jurusan || popularMajors[0] || "S-1 AKUNTANSI").trim();
  const initialData = await getCasnMajorOpportunity(initialJurusan);

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Peluang Jurusan">
        <div className="space-y-4">
          <FormasiHubTabs />
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Data live BKN 2026
            </p>
            <h2 className="font-editorial text-lg sm:text-2xl font-bold tracking-[-0.015em]">
              Cek Peluang Jurusanmu di CASN 2026
            </h2>
            <p className="hidden sm:block text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Ketik atau pilih jurusan pendidikanmu untuk melihat jumlah formasi terbuka, estimasi
              gaji tertinggi, dan instansi dengan kuota terbanyak.
            </p>
          </section>
          <PeluangJurusanClient
            popularMajors={popularMajors}
            initialData={initialData}
            isLoggedIn={true}
            initialTargetInstansi={user.targetInstansi ?? ""}
          />
          <SscasnCountdownBar isLoggedIn={true} contextInstansi={user.targetInstansi || initialData.topInstansi[0]?.name} />
          <PreSubmitToolsStrip contextInstansi={user.targetInstansi || initialData.topInstansi[0]?.name} />
          <SkdConversionStrip
            isLoggedIn={true}
            contextInstansi={user.targetInstansi || initialData.topInstansi[0]?.name}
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
            name: "Cek Peluang Jurusan CPNS & CASN 2026",
            description:
              "Cek jumlah formasi terbuka, kuota kursi, estimasi gaji tertinggi, dan daftar instansi CPNS 2026 sesuai jurusan pendidikanmu secara live dari data BKN.",
            path: "/peluang-jurusan",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Peluang Jurusan CPNS 2026", path: "/peluang-jurusan" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-7 space-y-3">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Gratis tanpa login • Data live BKN 2026
            </p>
            <h1 className="font-editorial text-2xl sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
              Cek Peluang Jurusanmu di CASN 2026
            </h1>
            <p className="hidden sm:block text-sm sm:text-[15px] text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed max-w-[60ch]">
              Ketik atau pilih jurusan pendidikanmu untuk langsung melihat berapa banyak formasi
              terbuka, estimasi gaji tertinggi, dan instansi mana yang paling banyak membuka kuota.
            </p>
          </div>
          <FormasiHubTabs />
        </div>
      </section>

      <main id="main-content" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 pb-16 space-y-5 sm:space-y-6">
        <PeluangJurusanClient
          popularMajors={popularMajors}
          initialData={initialData}
          isLoggedIn={false}
          initialTargetInstansi=""
        />
        <SscasnCountdownBar isLoggedIn={false} contextInstansi={initialData.topInstansi[0]?.name} />
        <PreSubmitToolsStrip contextInstansi={initialData.topInstansi[0]?.name} />

        <SkdConversionStrip
          isLoggedIn={false}
          contextInstansi={initialData.topInstansi[0]?.name}
        />

        <GuestHotsPreviewWidget
          nextPath="/tryouts/skd"
          contextLabel="Uji Kesiapan SKD Jurusanmu (3 Soal HOTS 2026)"
        />

        <GoogleOneClickBanner
          nextPath={
            initialData.topInstansi[0]?.name
              ? `/onboarding?instansi=${encodeURIComponent(initialData.topInstansi[0].name)}&next=${encodeURIComponent("/dashboard")}`
              : `/peluang-jurusan?jurusan=${encodeURIComponent(initialJurusan)}`
          }
          title="Kunci target jurusanmu & mulai latihan SKD CAT gratis"
          description="Daftar 1 klik dengan Google untuk mengunci instansi incaran di profil, simpan soal sulit, dan coba Tryout Akbar SKD 2026 tanpa batas."
        />

        <section
          aria-labelledby="dir-jurusan-heading"
          className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4"
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Panduan Peluang per Kualifikasi Pendidikan 2026
            </p>
            <h2 id="dir-jurusan-heading" className="font-editorial text-xl sm:text-2xl font-bold">
              Daftar Peluang Formasi CPNS 2026 untuk {JURUSAN_SEO_LIST.length} Jurusan Populer
            </h2>
            <p className="text-sm text-[#525E59] dark:text-[#9FB2AA]">
              Klik jurusan pendidikanmu untuk melihat analisis kuota, rentang gaji, instansi pembuka terbanyak, dan jabatan terpopuler.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {JURUSAN_SEO_LIST.map((jur) => (
              <Link
                key={jur.slug}
                href={`/peluang-jurusan/${jur.slug}`}
                className="group flex items-center justify-between gap-2 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
              >
                <span className="truncate group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors">
                  Formasi CPNS {jur.displayName} 2026
                </span>
                <span className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA] shrink-0">
                  {jur.category}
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
