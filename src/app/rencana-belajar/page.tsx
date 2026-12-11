import React from "react";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { RencanaBelajarClient } from "./RencanaBelajarClient";
import type { WeakTopicSignal } from "@/lib/study-plan";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/rencana-belajar",
  title: "Rencana Belajar CPNS 30/45/60 Hari Otomatis",
  description:
    "Susun jadwal belajar harian SKD CPNS 2026 selama 30, 45, atau 60 hari sesuai waktu luang dan topik terlemahmu lengkap dengan materi & Tryout CAT.",
});

export default async function RencanaBelajarPage() {
  const user = await getSessionUser();

  let telemetry: {
    completedTryouts: number;
    completedMaterials: number;
    dailyQuizCount: number;
    weakTopics: WeakTopicSignal[];
  } | null = null;

  if (user) {
    const [completedTryouts, completedMaterials, dailyQuizCount, recentAnswers] =
      await Promise.all([
        prisma.examAttempt.count({
          where: { userId: user.id, status: "SUBMITTED" },
        }),
        prisma.userMaterialProgress.count({
          where: { userId: user.id, isCompleted: true },
        }),
        prisma.dailyQuizAttempt.count({
          where: { userId: user.id },
        }),
        prisma.attemptAnswer.findMany({
          where: {
            attempt: { userId: user.id, status: "SUBMITTED" },
            selectedOptionId: { not: null },
          },
          select: {
            selectedOption: { select: { scoreWeight: true } },
            question: {
              select: {
                topic: {
                  select: {
                    name: true,
                    subtest: { select: { code: true } },
                  },
                },
              },
            },
          },
          take: 400,
        }),
      ]);

    const agg = new Map<
      string,
      { topicName: string; subtestCode: string; points: number; maxPoints: number; count: number }
    >();

    for (const ans of recentAnswers) {
      const topicName = ans.question.topic.name;
      const subtestCode = ans.question.topic.subtest.code;
      const key = `${subtestCode}::${topicName}`;
      const score = ans.selectedOption?.scoreWeight ?? 0;
      const entry = agg.get(key) ?? {
        topicName,
        subtestCode,
        points: 0,
        maxPoints: 0,
        count: 0,
      };
      entry.points += score;
      entry.maxPoints += 5;
      entry.count += 1;
      agg.set(key, entry);
    }

    const weakTopics: WeakTopicSignal[] = Array.from(agg.values())
      .filter((item) => item.count >= 2)
      .map((item) => ({
        topicName: item.topicName,
        subtestCode: item.subtestCode,
        accuracyPct: Math.round((item.points / Math.max(1, item.maxPoints)) * 100),
        answeredCount: item.count,
      }))
      .sort((a, b) => a.accuracyPct - b.accuracyPct)
      .slice(0, 4);

    telemetry = {
      completedTryouts,
      completedMaterials,
      dailyQuizCount,
      weakTopics,
    };
  }

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Rencana Belajar">
        <div className="max-w-5xl space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Roadmap Terstruktur • 30 / 45 / 60 Hari
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Rencana Belajar CPNS Otomatis
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Atur durasi persiapan dan waktu luang harianmu. Setiap hari berisi langkah konkret
              yang langsung terhubung ke Materi, Sprint TIU, Kuis Harian, dan Tryout CAT.
            </p>
          </section>
          <RencanaBelajarClient isLoggedIn={true} telemetry={telemetry} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Rencana Belajar CPNS 30/45/60 Hari Otomatis",
            description:
              "Generator jadwal belajar harian SKD CPNS 2026 terstruktur yang terhubung ke materi, Sprint TIU, Kuis Harian, dan Tryout CAT.",
            path: "/rencana-belajar",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Rencana Belajar", path: "/rencana-belajar" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Gratis tanpa login • Jadwal SKD 30, 45, atau 60 Hari
            </p>
            <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12]">
              Rencana Belajar CPNS Otomatis
            </h1>
            <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
              Bingung mulai belajar CPNS dari mana? Pilih target 30, 45, atau 60 hari dan ikuti
              checklist latihan harian yang langsung terhubung ke semua modul di CPNSbisa.
            </p>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
        <RencanaBelajarClient isLoggedIn={false} telemetry={null} />
      </main>
      <SiteFooter />
    </div>
  );
}
