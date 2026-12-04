import React from "react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { SubtestScoreMap } from "@/lib/scoring";
import { CalculatorClient } from "./CalculatorClient";

export const dynamic = "force-dynamic";

export default async function CalculatorPage() {
  const user = await requireUser();

  const bestAttempt = await prisma.examAttempt.findFirst({
    where: {
      userId: user.id,
      status: "SUBMITTED",
      package: { type: "SKD" },
    },
    include: { package: { select: { title: true } } },
    orderBy: { totalScore: "desc" },
  });

  let bestSkd = null;
  if (bestAttempt) {
    try {
      const map = JSON.parse(bestAttempt.subtestScoresJson) as SubtestScoreMap;
      bestSkd = {
        twk: map.TWK?.score ?? 0,
        tiu: map.TIU?.score ?? 0,
        tkp: map.TKP?.score ?? 0,
        total: bestAttempt.totalScore,
        packageTitle: bestAttempt.package.title,
      };
    } catch {
      bestSkd = null;
    }
  }

  return (
    <AppShell user={user} mode="member" title="Kalkulator Integrasi SKD + SKB">
      <CalculatorClient bestSkd={bestSkd} />
    </AppShell>
  );
}
