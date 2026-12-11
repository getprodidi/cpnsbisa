import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { TIU_TRICKS } from "@/lib/tiu-tricks";
import { TrikTiuExplorer } from "./TrikTiuExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cheat Sheet & 18 Trik Cepat TIU CPNS 2026 (KepmenPANRB 674/2026)",
  description:
    "Kumpulan 18 rumus dan trik cepat Tes Intelegensia Umum (TIU) CPNS 2026 sesuai KepmenPANRB 674/2026: berhitung setara, deret & matriks pola, perbandingan kuantitatif 2-3 data & kecukupan data, soal cerita & tabel pernyataan, silogisme, penalaran induktif, analitis, dan penalaran matriks 3x3 gratis.",
  alternates: { canonical: "/trik-tiu" },
};

export default async function TrikTiuPage() {
  const [user, tiuTopics, totalTiuQuestions] = await Promise.all([
    getSessionUser(),
    prisma.topic.findMany({
      where: { subtest: { code: "TIU" } },
      select: { id: true, name: true },
    }),
    prisma.question.count({
      where: {
        topic: { subtest: { code: "TIU" } },
        package: { isPublished: true },
      },
    }),
  ]);

  const topicIdByName: Record<string, string> = {};
  for (const t of tiuTopics) {
    topicIdByName[t.name] = t.id;
  }

  const HeadingTag = user ? "h2" : "h1";

  const heroInner = (
    <>
      <div className="space-y-2 max-w-3xl">
        <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
          Seri bedah TIU • {TIU_TRICKS.length} rumus siap praktik •{" "}
          {totalTiuQuestions.toLocaleString("id-ID")} soal bank TIU
        </p>
        <HeadingTag className="font-editorial text-3xl sm:text-[40px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
          Cheat Sheet &amp; Trik Cepat TIU CPNS 2026
        </HeadingTag>
        <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
          Kumpulan trik 3 sampai 8 detik untuk Numerik, Verbal, dan Figural Visual lengkap dengan
          jebakan klasik BKN serta uji coba 1 soal asli langsung di tiap kartu tanpa login.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full lg:w-auto lg:shrink-0">
        <Link
          href={user ? "/tryouts/skd?tab=tiu" : "/register?next=%2Ftryouts%2Fskd%3Ftab%3Dtiu"}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors text-center"
        >
          {user
            ? "Latihan Mini Drill TIU"
            : `Daftar Gratis (${totalTiuQuestions.toLocaleString("id-ID")} Soal TIU)`}
        </Link>
        <Link
          href="/bedah-tiu"
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#6EE0CC] hover:bg-[#ECF7F4] dark:hover:bg-[#112A24] text-sm font-bold transition-colors text-center"
        >
          Tonton 12 Video Bedah TIU
        </Link>
        <Link
          href={user ? "/materials" : "/kisi-kisi"}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#DDDAD0] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] text-sm font-semibold transition-colors text-center"
        >
          Lihat Kisi-kisi Lengkap
        </Link>
      </div>
    </>
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Trik Cepat TIU">
        <div className="space-y-6">
          <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {heroInner}
          </section>
          <TrikTiuExplorer
            isLoggedIn={true}
            totalTiuQuestions={totalTiuQuestions}
            topicIdByName={topicIdByName}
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
            name: "Cheat Sheet & 18 Trik Cepat TIU CPNS 2026",
            description:
              "Kumpulan 18 rumus dan trik cepat TIU CPNS 2026 sesuai KepmenPANRB 674/2026 lengkap dengan jebakan BKN dan uji coba soal langsung tanpa login.",
            path: "/trik-tiu",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Trik Cepat TIU", path: "/trik-tiu" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {heroInner}
        </div>
      </section>

      <main id="main-content" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24">
        <TrikTiuExplorer
          isLoggedIn={false}
          totalTiuQuestions={totalTiuQuestions}
          topicIdByName={topicIdByName}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
