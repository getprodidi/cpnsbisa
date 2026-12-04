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

export default async function AiTutorPage() {
  const user = await requireUser();
  const dateKey = getTodayWibIso();
  const dailyLimit = user.role === "ADMIN" ? ADMIN_DAILY_AI_LIMIT : MEMBER_DAILY_AI_LIMIT;

  const usedToday = await prisma.aiTutorUsage.count({
    where: { userId: user.id, dateKey },
  });

  return (
    <AppShell user={user} mode="member" title="AI Tutor CPNS">
      <AiTutorChatClient
        initialConfigured={isGeminiConfigured()}
        initialUsedToday={usedToday}
        initialDailyLimit={dailyLimit}
        targetInstansi={user.targetInstansi}
      />
    </AppShell>
  );
}
