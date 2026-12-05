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
  title: "Cheat Sheet & 12 Trik Cepat TIU CPNS 2026 (E-J-O-T-Y, Silogisme, Figural) | CPNSbisa!",
  description:
    "Kumpulan 12 rumus dan trik cepat TIU CPNS 2026 siap praktik: patokan huruf E-J-O-T-Y, pecahan istimewa per-8, diskon bertingkat, berpapasan vs menyusul, silogisme De Morgan & Venn, meja bundar, dan figural visual asli gratis tanpa login.",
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
        <p className="text-xs font-extrabold text-[#174AC0] dark:text-[#93C5FD]">
          Seri Bedah TIU • {TIU_TRICKS.length} Rumus Siap Praktik •{" "}
          {totalTiuQuestions.toLocaleString("id-ID")} Soal Bank TIU
        </p>
        <HeadingTag className="text-xl sm:text-3xl font-extrabold tracking-tight leading-snug text-[#0F172A] dark:text-white">
          Cheat Sheet &amp; Trik Cepat TIU CPNS 2026
        </HeadingTag>
        <p className="text-xs sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
          Kumpulan trik 3 sampai 8 detik untuk Numerik, Verbal, dan Figural Visual lengkap dengan
          jebakan klasik BKN serta uji coba 1 soal asli langsung di tiap kartu tanpa login.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full lg:w-auto lg:shrink-0">
        <Link
          href={user ? "/tryouts/skd?tab=tiu" : "/register?next=%2Ftryouts%2Fskd%3Ftab%3Dtiu"}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#1D5CE5] hover:bg-[#174AC0] active:bg-[#143FA6] active:scale-[0.99] text-white text-sm font-bold transition-all text-center"
        >
          {user
            ? "Latihan Mini Drill TIU"
            : `Daftar Gratis (${totalTiuQuestions.toLocaleString("id-ID")} Soal TIU)`}
        </Link>
        <Link
          href={user ? "/materials" : "/kisi-kisi"}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#111827] border border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-slate-100 hover:border-[#1D5CE5] text-sm font-semibold transition-colors text-center"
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
          <section className="rounded-2xl sm:rounded-3xl bg-[#E8F1FD] dark:bg-[#172554] border border-blue-200 dark:border-blue-900 p-4 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#111318] dark:text-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-24 space-y-6">
        <div>
          <LandingNavbar isLoggedIn={false} isAdmin={false} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#CBE0FD] to-[#DDEBFD] dark:from-[#122346] dark:to-[#172554] border-b border-x border-[#C3DBFA] dark:border-[#243B6B] px-5 sm:px-8 lg:px-12 py-7 sm:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
