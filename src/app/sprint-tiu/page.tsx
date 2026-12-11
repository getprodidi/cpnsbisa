import React from "react";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { SprintTiuClient } from "./SprintTiuClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/sprint-tiu",
  title: "Sprint TIU CPNS 60 Detik Gratis Tanpa Login",
  description:
    "Uji refleks 3 detik per soal TIU CPNS 2026: konversi persen-pecahan, huruf E-J-O-T-Y, perbandingan X vs Y, dan silogisme kilat gratis tanpa login.",
});

export default async function SprintTiuPage() {
  const [user, totalTiuBank] = await Promise.all([
    getSessionUser(),
    prisma.question.count({
      where: {
        topic: { subtest: { code: "TIU" } },
        package: { isPublished: true },
      },
    }),
  ]);

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Sprint TIU 60 Detik">
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Seri Bedah TIU • Latihan refleks 3 sampai 5 detik per soal
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Sprint TIU 60 Detik
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Asah kecepatan hitung pecahan kilat, urutan huruf E-J-O-T-Y, tanda perbandingan, dan
              silogisme dasar sebelum masuk sesi CAT 110 soal.
            </p>
          </section>
          <SprintTiuClient isLoggedIn={true} totalTiuBank={totalTiuBank} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Sprint TIU 60 Detik CPNS 2026",
            description:
              "Uji refleks 3 detik per soal TIU CPNS 2026 (pecahan kilat, E-J-O-T-Y, perbandingan X vs Y, silogisme) gratis tanpa login lengkap dengan kartu skor.",
            path: "/sprint-tiu",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Sprint TIU 60 Detik", path: "/sprint-tiu" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • Terinspirasi Seri Bedah TIU Bareng Mimin
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12]">
                Sprint TIU 60 Detik
              </h1>
              <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
                Coba seberapa cepat kamu menjawab soal pecahan kilat, E-J-O-T-Y, perbandingan X vs Y,
                dan silogisme dalam 1 menit, lalu unduh kartu skormu untuk dibagikan.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <SprintTiuClient isLoggedIn={false} totalTiuBank={totalTiuBank} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
