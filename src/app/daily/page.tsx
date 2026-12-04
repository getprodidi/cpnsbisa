import React from "react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { getDailyQuizQuestions, getTodayWibIso } from "@/lib/daily-quiz";
import { DailyQuizClient } from "./DailyQuizClient";

export const dynamic = "force-dynamic";

export default async function DailyQuizPage() {
  const user = await requireUser();
  const todayIso = getTodayWibIso();

  const [questions, existingAttempt, topAttempts] = await Promise.all([
    getDailyQuizQuestions(todayIso),
    prisma.dailyQuizAttempt.findUnique({
      where: { userId_quizDate: { userId: user.id, quizDate: todayIso } },
    }),
    prisma.dailyQuizAttempt.findMany({
      where: { quizDate: todayIso },
      include: { user: { select: { id: true, name: true } } },
      orderBy: [{ score: "desc" }, { completedAt: "asc" }],
      take: 10,
    }),
  ]);

  const quizDateLabel = new Date(`${todayIso}T00:00:00+07:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });

  let parsedAnswers: Record<string, string | null> = {};
  if (existingAttempt) {
    try {
      parsedAnswers = JSON.parse(existingAttempt.answersJson);
    } catch {
      parsedAnswers = {};
    }
  }

  // Only send explanations & scoreWeight AFTER user has completed today's daily quiz (anti-leak!)
  const questionViews = questions.map((q) => ({
    id: q.id,
    subtestCode: q.topic.subtest.code,
    topicName: q.topic.name,
    sourceNote: q.sourceNote,
    content: q.content,
    ...(existingAttempt ? { explanation: q.explanation } : {}),
    options: q.options.map((o) => ({
      id: o.id,
      label: o.label,
      content: o.content,
      ...(existingAttempt ? { scoreWeight: o.scoreWeight } : {}),
    })),
  }));

  return (
    <AppShell user={user} mode="member" title="Kuis Harian (5 Soal)">
      <DailyQuizClient
        quizDateLabel={quizDateLabel}
        questions={questionViews}
        completedAttempt={
          existingAttempt
            ? {
                score: existingAttempt.score,
                maxScore: existingAttempt.maxScore,
                correctCount: existingAttempt.correctCount,
                answers: parsedAnswers,
              }
            : null
        }
        todayRanking={topAttempts.map((a, i) => ({
          rank: i + 1,
          name: a.user.name,
          score: a.score,
          maxScore: a.maxScore,
          correctCount: a.correctCount,
          isMe: a.user.id === user.id,
        }))}
      />
    </AppShell>
  );
}
