import React from "react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { getTodayWibIso } from "@/lib/daily-quiz";
import {
  ADMIN_DAILY_AI_LIMIT,
  isGeminiConfigured,
  MEMBER_DAILY_AI_LIMIT,
} from "@/lib/gemini";
import { AiTutorChatClient } from "./AiTutorChatClient";

export const dynamic = "force-dynamic";

export default async function AiTutorPage({
  searchParams,
}: {
  searchParams: Promise<{ prompt?: string; jabatan?: string }>;
}) {
  const user = await requireUser();
  const { prompt, jabatan } = await searchParams;
  const dateKey = getTodayWibIso();
  const dailyLimit = user.role === "ADMIN" ? ADMIN_DAILY_AI_LIMIT : MEMBER_DAILY_AI_LIMIT;

  const usedToday = await prisma.aiTutorUsage.count({
    where: { userId: user.id, dateKey },
  });

  const cleanPrompt =
    typeof prompt === "string" && prompt.trim().length > 0
      ? prompt.trim().slice(0, 480)
      : null;
  const cleanJabatan =
    typeof jabatan === "string" && jabatan.trim().length > 0
      ? jabatan.trim().slice(0, 140)
      : null;

  return (
    <AppShell user={user} mode="member" title="AI Tutor CPNS">
      <AiTutorChatClient
        initialConfigured={isGeminiConfigured()}
        initialUsedToday={usedToday}
        initialDailyLimit={dailyLimit}
        targetInstansi={user.targetInstansi}
        initialPrompt={cleanPrompt}
        initialJabatan={cleanJabatan}
      />
    </AppShell>
  );
}
