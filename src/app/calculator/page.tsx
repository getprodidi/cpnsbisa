import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { SubtestScoreMap } from "@/lib/scoring";
import { CalculatorClient } from "./CalculatorClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kalkulator Integrasi SKD & SKB",
  description: "Hitung integrasi nilai SKD 40% dan SKB 60% dari riwayat tryout pribadimu di CPNSbisa!.",
  robots: { index: false, follow: false },
};

export default async function CalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ twk?: string; tiu?: string; tkp?: string }>;
}) {
  const [user, params] = await Promise.all([requireUser(), searchParams]);

  const userBestAttempt = await prisma.examAttempt.findFirst({
    where: {
      userId: user.id,
      status: "SUBMITTED",
      package: { type: "SKD" },
    },
    include: { package: { select: { title: true } } },
    orderBy: { totalScore: "desc" },
  });

  let bestSkd = null;
  if (userBestAttempt) {
    try {
      const map = JSON.parse(userBestAttempt.subtestScoresJson) as SubtestScoreMap;
      bestSkd = {
        twk: map.TWK?.score ?? 0,
        tiu: map.TIU?.score ?? 0,
        tkp: map.TKP?.score ?? 0,
        total: userBestAttempt.totalScore,
        packageTitle: userBestAttempt.package.title,
      };
    } catch {
      bestSkd = null;
    }
  }

  const parseBounded = (raw: string | undefined, max: number): number | undefined => {
    if (raw === undefined || raw === "") return undefined;
    const n = Number(raw);
    if (!Number.isFinite(n)) return undefined;
    return Math.max(0, Math.min(max, Math.round(n)));
  };

  const queryTwk = parseBounded(params.twk, 150);
  const queryTiu = parseBounded(params.tiu, 175);
  const queryTkp = parseBounded(params.tkp, 225);
  const initialOverride =
    queryTwk !== undefined || queryTiu !== undefined || queryTkp !== undefined
      ? {
          twk: queryTwk ?? bestSkd?.twk ?? 105,
          tiu: queryTiu ?? bestSkd?.tiu ?? 130,
          tkp: queryTkp ?? bestSkd?.tkp ?? 185,
        }
      : null;

  return (
    <AppShell user={user} mode="member" title="Kalkulator Integrasi SKD + SKB">
      <CalculatorClient bestSkd={bestSkd} initialOverride={initialOverride} />
    </AppShell>
  );
}
