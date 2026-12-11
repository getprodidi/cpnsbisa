import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { WrongDrillClient, WrongDrillQuestion } from "./WrongDrillClient";
import { getLockedQuestionFilters } from "@/lib/question-guard";

export const dynamic = "force-dynamic";

export default async function WrongDrillPage() {
  const user = await requireUser();

  const [rawWrongAnswers, rawBookmarks, srsRows, locks] = await Promise.all([
    prisma.attemptAnswer.findMany({
      where: {
        attempt: { userId: user.id, status: "SUBMITTED" },
        OR: [{ selectedOptionId: null }, { selectedOption: { scoreWeight: { lt: 5 } } }],
      },
      include: {
        question: {
          include: {
            topic: { include: { subtest: true } },
            options: { orderBy: { label: "asc" } },
          },
        },
      },
      orderBy: { id: "desc" },
      take: 80,
    }),
    prisma.questionBookmark.findMany({
      where: { userId: user.id, question: { package: { isPublished: true } } },
      include: {
        question: {
          include: {
            topic: { include: { subtest: true } },
            options: { orderBy: { label: "asc" } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
    prisma.wrongQuestionSrs.findMany({
      where: { userId: user.id },
      select: {
        questionId: true,
        stage: true,
        consecutiveCorrect: true,
        reviewCount: true,
        nextReviewAt: true,
      },
    }),
    getLockedQuestionFilters(user.id),
  ]);

  const srsMap = new Map(srsRows.map((row) => [row.questionId, row]));
  const nowMs = Date.now();

  const isLocked = (q: { id: string; packageId: string }) =>
    user.role !== "ADMIN" &&
    (locks.lockedPackageIds.has(q.packageId) || locks.lockedQuestionIds.has(q.id));

  const wrongAnswers = rawWrongAnswers.filter((a) => !isLocked(a.question));
  const bookmarks = rawBookmarks.filter((b) => !isLocked(b.question));

  const seen = new Map<string, WrongDrillQuestion>();

  const attachSrs = (questionId: string) => {
    const srs = srsMap.get(questionId);
    if (!srs) {
      return {
        srsStage: 0,
        consecutiveCorrect: 0,
        reviewCount: 0,
        nextReviewAtIso: null,
        isDue: true,
        isMastered: false,
      };
    }
    const nextMs = srs.nextReviewAt.getTime();
    return {
      srsStage: srs.stage,
      consecutiveCorrect: srs.consecutiveCorrect,
      reviewCount: srs.reviewCount,
      nextReviewAtIso: srs.nextReviewAt.toISOString(),
      isDue: nextMs <= nowMs,
      isMastered: srs.consecutiveCorrect >= 2,
    };
  };

  for (const ans of wrongAnswers) {
    const q = ans.question;
    if (!seen.has(q.id)) {
      seen.set(q.id, {
        id: q.id,
        subtestCode: q.topic.subtest.code,
        topicName: q.topic.name,
        sourceNote: q.sourceNote,
        content: q.content,
        explanation: q.explanation,
        origin: "WRONG",
        ...attachSrs(q.id),
        options: q.options.map((o) => ({
          id: o.id,
          label: o.label,
          content: o.content,
          scoreWeight: o.scoreWeight,
        })),
      });
    }
  }

  for (const bm of bookmarks) {
    const q = bm.question;
    if (!seen.has(q.id)) {
      seen.set(q.id, {
        id: q.id,
        subtestCode: q.topic.subtest.code,
        topicName: q.topic.name,
        sourceNote: q.sourceNote,
        content: q.content,
        explanation: q.explanation,
        origin: "BOOKMARK",
        ...attachSrs(q.id),
        options: q.options.map((o) => ({
          id: o.id,
          label: o.label,
          content: o.content,
          scoreWeight: o.scoreWeight,
        })),
      });
    }
  }

  // Prioritize Spaced Repetition queue: Due Now first -> Upcoming Scheduled -> Mastered
  const orderedQuestions = Array.from(seen.values()).sort((a, b) => {
    const rank = (q: WrongDrillQuestion) => (q.isDue ? 0 : q.isMastered ? 2 : 1);
    const diff = rank(a) - rank(b);
    if (diff !== 0) return diff;
    return a.srsStage - b.srsStage;
  });

  return (
    <AppShell user={user} mode="member" title="Smart Review Drill (SRS)">
      <div className="space-y-4">
        <Link
          href="/bookmarks"
          className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline"
        >
          Kembali ke Bookmark &amp; Soal Salah
        </Link>
        <WrongDrillClient questions={orderedQuestions} />
      </div>
    </AppShell>
  );
}
