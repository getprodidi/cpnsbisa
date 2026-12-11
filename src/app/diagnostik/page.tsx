import React from "react";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { DiagnostikClient } from "./DiagnostikClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/diagnostik",
  title: "Tes Diagnostik SKD CPNS 2026 (Tanpa Login)",
  description:
    "Ukur kesiapan SKD CPNS 2026 lewat 15 soal acak (TWK, TIU, TKP) dalam 10 menit tanpa login. Lihat proyeksi passing grade BKN dan topik terlemahmu.",
});

export default async function DiagnostikPage() {
  const [user, totalPublishedSkd] = await Promise.all([
    getSessionUser(),
    prisma.question.count({
      where: {
        package: { isPublished: true, type: { not: "SKD" } },
        topic: { subtest: { code: { in: ["TWK", "TIU", "TKP"] } } },
      },
    }),
  ]);

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Tes Diagnostik 10 Menit">
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              15 Soal Acak • 5 TWK, 5 TIU, 5 TKP • Penilaian Instan
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Tes Diagnostik Cepat 10 Menit
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Cek cepat subtes yang paling rawan di bawah passing grade sebelum mengambil simulasi
              CAT 110 soal penuh.
            </p>
          </section>
          <DiagnostikClient isLoggedIn={true} totalPublishedSkd={totalPublishedSkd} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Tes Diagnostik SKD CPNS 2026 (10 Menit)",
            description:
              "Ukur kesiapan SKD CPNS 2026 lewat 15 soal acak (5 TWK, 5 TIU, 5 TKP) dalam 10 menit tanpa login lengkap dengan proyeksi passing grade BKN dan daftar topik terlemah.",
            path: "/diagnostik",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Tes Diagnostik 10 Menit", path: "/diagnostik" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • 15 Soal Real Bank SKD CPNSbisa
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12]">
                Tes Diagnostik SKD 10 Menit
              </h1>
              <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
                Belum sempat ikut tryout 110 menit? Kerjakan 15 soal campuran TWK, TIU, dan TKP ini
                untuk melihat proyeksi passing grade BKN serta topik yang wajib kamu kejar.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <DiagnostikClient isLoggedIn={false} totalPublishedSkd={totalPublishedSkd} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
