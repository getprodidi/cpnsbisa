import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { SimulasiRankingClient } from "./SimulasiRankingClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Simulasi Integrasi SKD 40% + SKB 60% & Target Ranking 3x Formasi",
  description:
    "Hitung skor SKB minimal untuk menyalip pesaing berdasarkan rumus resmi KepmenPANRB 674/2026 (40% SKD + 60% SKB, bonus +10% KDKMP/KNMP, afirmasi Serdik) dan batas ranking 3x kuota formasi.",
  alternates: { canonical: "/simulasi-ranking" },
};

export default async function SimulasiRankingPage() {
  const user = await getSessionUser();

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Simulasi Ranking SKD + SKB">
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              KepmenPANRB No. 674 Tahun 2026 • Integrasi Nilai Akhir 40% SKD + 60% SKB
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Simulator Ranking &amp; Target SKB Wajib Kejar
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Bandingkan skor SKD kamu terhadap pesaing terkuat, hitung berapa skor SKB minimal agar
              menang di nilai akhir, dan cek batas kuota 3x formasi.
            </p>
          </section>
          <SimulasiRankingClient isLoggedIn={true} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Simulator Integrasi SKD 40% + SKB 60% & Ranking 3x Formasi CPNS 2026",
            description:
              "Hitung skor SKB minimal untuk menyalip pesaing berdasarkan rumus resmi KepmenPANRB 674/2026 (40% SKD + 60% SKB, bonus +10% KDKMP/KNMP, afirmasi Serdik) dan batas ranking 3x formasi.",
            path: "/simulasi-ranking",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Simulasi Ranking SKD + SKB", path: "/simulasi-ranking" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • Rumus Resmi KepmenPANRB 674/2026
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#101A17] dark:text-[#F2F7F4]">
                Simulator Integrasi SKD 40% + SKB 60% &amp; Ranking 3x Formasi
              </h1>
              <p className="text-sm sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Ketahui persis berapa poin SKB yang wajib kamu raih untuk membalikkan selisih skor
                SKD terhadap pesaing di formasimu, lengkap dengan opsi bobot CAT/Non-CAT dan bonus
                +10% KDKMP/KNMP.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          <SimulasiRankingClient isLoggedIn={false} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
