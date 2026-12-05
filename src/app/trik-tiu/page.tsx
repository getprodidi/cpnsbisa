import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { TIU_TRICKS } from "@/lib/tiu-tricks";
import { TrikTiuExplorer } from "./TrikTiuExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cheat Sheet & 18 Trik Cepat TIU CPNS 2026 (Kecukupan Data, Matriks, Silogisme) | CPNSbisa!",
  description:
    "Kumpulan 18 rumus dan trik cepat TIU CPNS 2026 sesuai KepmenPANRB 674/2026: perkalian/pembagian setara, matriks deret, kecukupan data, tabel pernyataan optimal, penalaran induktif, argumen, silogisme 3 premis, dan penalaran matriks 3x3 gratis.",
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
        <p className="text-xs font-extrabold text-[#0A5042] dark:text-[#5EEAD4]">
          Seri Bedah TIU • {TIU_TRICKS.length} Rumus Siap Praktik •{" "}
          {totalTiuQuestions.toLocaleString("id-ID")} Soal Bank TIU
        </p>
        <HeadingTag className="text-xl sm:text-3xl font-extrabold tracking-tight leading-snug text-[#0D1F1B] dark:text-white">
          Cheat Sheet &amp; Trik Cepat TIU CPNS 2026
        </HeadingTag>
        <p className="text-xs sm:text-base text-[#182723] dark:text-[#C3D2C8] leading-relaxed">
          Kumpulan trik 3 sampai 8 detik untuk Numerik, Verbal, dan Figural Visual lengkap dengan
          jebakan klasik BKN serta uji coba 1 soal asli langsung di tiap kartu tanpa login.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full lg:w-auto lg:shrink-0">
        <Link
          href={user ? "/tryouts/skd?tab=tiu" : "/register?next=%2Ftryouts%2Fskd%3Ftab%3Dtiu"}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#117560] hover:bg-[#0A5042] active:bg-[#0A5042] active:scale-[0.99] text-white text-sm font-bold transition-all text-center"
        >
          {user
            ? "Latihan Mini Drill TIU"
            : `Daftar Gratis (${totalTiuQuestions.toLocaleString("id-ID")} Soal TIU)`}
        </Link>
        <Link
          href={user ? "/materials" : "/kisi-kisi"}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#101b18] border border-[#C3D2C8] dark:border-[#2d423c] text-[#0D1F1B] dark:text-slate-100 hover:border-[#117560] text-sm font-semibold transition-colors text-center"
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
          <section className="rounded-2xl sm:rounded-3xl bg-[#E6F4F0] dark:bg-[#102b25] border border-[#B8DDD2] dark:border-[#1F473E] p-4 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
    <div className="min-h-screen bg-[#F8FAF9] dark:bg-[#08110F] text-[#0d1f1b] dark:text-[#F8FAF9]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-24 space-y-6">
        <div>
          <LandingNavbar isLoggedIn={false} isAdmin={false} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#E4F5EF] to-[#DDEBFD] dark:from-[#0c211d] dark:to-[#102b25] border-b border-x border-[#BFE0D4] dark:border-[#1F473E] px-5 sm:px-8 lg:px-12 py-7 sm:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {heroInner}
          </section>
        </div>

        <main id="main-content">
          <TrikTiuExplorer
            isLoggedIn={false}
            totalTiuQuestions={totalTiuQuestions}
            topicIdByName={topicIdByName}
          />
        </main>
      </div>
    </div>
  );
}
