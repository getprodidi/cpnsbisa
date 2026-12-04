import React from "react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { CustomDrillClient, type DrillTopicOption } from "./CustomDrillClient";

export const dynamic = "force-dynamic";

export default async function CustomDrillPage({
  searchParams,
}: {
  searchParams: Promise<{ subtest?: string; topicId?: string; timer?: string; count?: string }>;
}) {
  const [user, params, rawTopics] = await Promise.all([
    requireUser(),
    searchParams,
    prisma.topic.findMany({
      include: {
        subtest: true,
        _count: {
          select: {
            // Drills never serve tryout (SKD) questions, so only count what is actually drillable.
            questions: { where: { package: { isPublished: true, type: { not: "SKD" } } } },
          },
        },
      },
      orderBy: [{ subtest: { code: "asc" } }, { name: "asc" }],
    }),
  ]);

  const topics: DrillTopicOption[] = rawTopics
    .filter((t) => t._count.questions > 0)
    .map((t) => ({
      id: t.id,
      name: t.name,
      subtestCode: t.subtest.code,
      questionCount: t._count.questions,
    }));

  const validSubtests = new Set(["ALL", "TWK", "TIU", "TKP", "SKB"]);
  const rawSub = (params.subtest || "ALL").toUpperCase();
  const initialSubtest = validSubtests.has(rawSub) ? rawSub : "ALL";
  const initialTopicId =
    params.topicId && topics.some((t) => t.id === params.topicId) ? params.topicId : undefined;
  const parsedTimer = Number(params.timer || 0);
  const initialTimerMin =
    Number.isFinite(parsedTimer) && [0, 10, 15, 25].includes(parsedTimer) ? parsedTimer : 0;
  const parsedCount = Number(params.count || 10);
  const initialCount =
    Number.isFinite(parsedCount) && [5, 10, 15, 20, 30].includes(parsedCount) ? parsedCount : 10;

  return (
    <AppShell user={user} mode="member" title="Latihan Custom">
      <CustomDrillClient
        topics={topics}
        initialSubtest={initialSubtest}
        initialTopicId={initialTopicId}
        initialTimerMin={initialTimerMin}
        initialCount={initialCount}
      />
    </AppShell>
  );
}
