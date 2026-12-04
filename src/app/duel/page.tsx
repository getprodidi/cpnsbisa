import React from "react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { DuelLobbyClient, type DuelHistoryItem } from "./DuelLobbyClient";

export const dynamic = "force-dynamic";

export default async function DuelLobbyPage() {
  const user = await requireUser();

  const [rooms, subtestCounts] = await Promise.all([
    prisma.duelRoom.findMany({
      where: {
        OR: [{ hostId: user.id }, { opponentId: user.id }],
        status: { not: "CANCELLED" },
      },
      include: {
        host: { select: { id: true, name: true } },
        opponent: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 15,
    }),
    prisma.subtest.findMany({
      include: {
        topics: {
          include: {
            _count: {
              select: { questions: { where: { package: { isPublished: true } } } },
            },
          },
        },
      },
    }),
  ]);

  const countsByCode: Record<string, number> = {};
  let skdTotal = 0;
  for (const st of subtestCounts) {
    const sum = st.topics.reduce((acc, t) => acc + t._count.questions, 0);
    countsByCode[st.code] = sum;
    if (["TWK", "TIU", "TKP"].includes(st.code)) {
      skdTotal += sum;
    }
  }
  countsByCode.ALL = skdTotal;

  const completed = rooms.filter((r) => r.status === "COMPLETED");
  const wins = completed.filter((r) => r.winnerId === user.id).length;
  const draws = completed.filter((r) => r.winnerId === "DRAW").length;
  const losses = completed.length - wins - draws;

  const history: DuelHistoryItem[] = rooms.map((r) => {
    const isHost = r.hostId === user.id;
    const myScore = isHost ? r.hostScore : r.opponentScore;
    const oppScore = isHost ? r.opponentScore : r.hostScore;
    const maxScore = isHost ? r.hostMaxScore : r.opponentMaxScore;
    const oppName = isHost ? r.opponent?.name ?? null : r.host.name;

    return {
      code: r.code,
      status: r.status,
      subtestFilter: r.subtestFilter,
      questionCount: r.questionCount,
      durationSec: r.durationSec,
      isHost,
      opponentName: oppName,
      myScore,
      oppScore,
      maxScore,
      outcome:
        r.status !== "COMPLETED"
          ? "PENDING"
          : r.winnerId === "DRAW"
            ? "DRAW"
            : r.winnerId === user.id
              ? "WIN"
              : "LOSS",
      createdAtIso: r.createdAt.toISOString(),
    };
  });

  return (
    <AppShell user={user} mode="member" title="Duel 1v1 (Mabar)">
      <DuelLobbyClient
        countsByCode={countsByCode}
        stats={{ totalCompleted: completed.length, wins, draws, losses }}
        history={history}
      />
    </AppShell>
  );
}
