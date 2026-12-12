import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { SkdConversionStrip } from "@/components/SkdConversionStrip";
import { SiteFooter } from "@/components/SiteFooter";
import { getCasnLowCompetitionOpportunities } from "@/lib/casn-formasi";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { FormasiSepiClient } from "./FormasiSepiClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/formasi-sepi",
  title: "Radar Formasi CPNS 2026 Paling Sepi Peminat",
  description:
    "Temukan Top 20 formasi CPNS 2026 paling sepi peminat sesuai jurusan, kuota resmi BKN, rasio pelamar, jenis kebutuhan, dan estimasi gaji tertinggi.",
});

interface PageProps {
  searchParams: Promise<{ jurusan?: string; jenis?: string; sort?: string }>;
}

export default async function FormasiSepiPage({ searchParams }: PageProps) {
  const [user, sp] = await Promise.all([getSessionUser(), searchParams]);
  const initialJurusan = typeof sp.jurusan === "string" ? sp.jurusan.slice(0, 100) : "";
  const initialJenis = typeof sp.jenis === "string" ? sp.jenis.slice(0, 30) : "semua";
  const initialSort = typeof sp.sort === "string" ? sp.sort.slice(0, 30) : "peluang";

  const initialData = await getCasnLowCompetitionOpportunities({
    jurusan: initialJurusan,
    jenis: initialJenis,
    sort: initialSort,
    limit: 20,
  });

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Radar Formasi Sepi">
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Auto-Ranking Peluang • 28.683 Formasi + Snapshot Pelamar Resmi BKN
              </p>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
                Radar Formasi Paling Sepi &amp; Peluang Tertinggi
              </h1>
              <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
                Masukkan jurusanmu untuk mengurutkan otomatis formasi dengan rasio pelamar paling
                longgar, kuota kursi terbanyak, atau estimasi penghasilan tertinggi.
              </p>
            </div>
            <Link
              href="/kuadran-emas"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors shrink-0"
            >
              Peta Kuadran Emas 2D
            </Link>
          </section>
          <FormasiSepiClient initialData={initialData} />
          <SkdConversionStrip
            isLoggedIn={true}
            contextLabel="Sudah nemu formasi rasio terlonggar? Cek target skor aman SKD 2026"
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
            name: "Radar Formasi CPNS 2026 Paling Sepi Peminat",
            description:
              "Peringkat otomatis formasi CPNS 2026 dengan rasio pelamar paling longgar berdasarkan data resmi formasi dan jumlah pelamar BKN 2026.",
            path: "/formasi-sepi",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Radar Formasi Sepi 2026", path: "/formasi-sepi" },
          ]),
          buildFaqJsonLd([
            {
              question: "Instansi CPNS 2026 mana yang paling sepi peminat?",
              answer:
                "Berdasarkan data resmi BKN per 11 Desember 2026 pukul 12.30 WIB, instansi dengan jumlah pelamar paling sedikit antara lain Kementerian Luar Negeri (4.167), Badan Intelijen Negara (4.750), Kejaksaan RI (5.597), dan Kementerian Kependudukan/BKKBN (12.257).",
            },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="max-w-3xl space-y-2.5">
                <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  Gratis tanpa login • Data Resmi Formasi &amp; Pelamar BKN 2026
                </p>
                <h1 className="font-editorial text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#101A17] dark:text-[#F2F7F4]">
                  Radar Formasi Paling Sepi &amp; Peluang Tertinggi per Jurusan
                </h1>
                <p className="text-sm sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Ketik jurusanmu, lalu langsung lihat daftar formasi CPNS 2026 dengan rasio
                  persaingan paling longgar dan langsung buat surat lamaran atau bandingkan kuotanya.
                </p>
              </div>
              <Link
                href="/kuadran-emas"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors shrink-0"
              >
                Buka Peta Kuadran Emas 2D
              </Link>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 space-y-6">
          <FormasiSepiClient initialData={initialData} />
          <SkdConversionStrip
            isLoggedIn={false}
            contextLabel="Sudah nemu formasi rasio terlonggar? Uji kesiapan SKD 2026 tanpa login"
          />
          <GoogleOneClickBanner
            nextPath="/onboarding"
            title="Simpan formasi incaran & pantau kesiapan tryout CAT gratis"
            description="Masuk 1 klik lewat Google untuk menyimpan target instansi di profil, cek skor SKD sesuai KepmenPANRB 674/2026, dan ikut Tryout Akbar 110 soal."
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
