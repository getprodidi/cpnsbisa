import React from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { orderPackageQuestionsForAttempt } from "@/lib/exam-order";
import { getLockedQuestionFilters } from "@/lib/question-guard";
import { AppShell } from "@/components/AppShell";
import { ReviewClient } from "./ReviewClient";

export const dynamic = "force-dynamic";

export default async function AttemptReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ attemptId: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const user = await requireUser();
  const [{ attemptId }, query] = await Promise.all([params, searchParams]);
  const requestedNum = Number(query.q ?? "");

  const [attempt, bookmarks] = await Promise.all([
    prisma.examAttempt.findUnique({
      where: { id: attemptId },
      include: {
        package: {
          include: {
            questions: {
              include: {
                topic: { include: { subtest: true } },
                options: { orderBy: { label: "asc" } },
              },
              orderBy: { orderNumber: "asc" },
            },
          },
        },
        answers: true,
      },
    }),
    prisma.questionBookmark.findMany({ where: { userId: user.id } }),
  ]);

  if (!attempt || attempt.userId !== user.id) {
    redirect("/dashboard");
  }
  if (attempt.status === "IN_PROGRESS") {
    redirect(attempt.strictMode ? "/tryouts/skd" : `/exam/${attempt.id}`);
  }
  if (attempt.status !== "SUBMITTED") {
    redirect("/tryouts/skd");
  }

  // Answer keys stay sealed while the user has a live attempt on this package, or for any
  // individual questions currently active in a live Duel 1v1 or unsubmitted Daily Quiz.
  let lockedQuestionIds = new Set<string>();
  if (user.role !== "ADMIN") {
    const [liveAttempt, locks] = await Promise.all([
      prisma.examAttempt.findFirst({
        where: {
          userId: user.id,
          packageId: attempt.packageId,
          status: "IN_PROGRESS",
          expiresAt: { gt: new Date() },
          id: { not: attempt.id },
        },
        select: { id: true, strictMode: true },
      }),
      getLockedQuestionFilters(user.id),
    ]);
    if (liveAttempt) {
      redirect(liveAttempt.strictMode ? "/tryouts/skd" : `/exam/${liveAttempt.id}`);
    }
    lockedQuestionIds = locks.lockedQuestionIds;
  }

  const answerMap = new Map(attempt.answers.map((a) => [a.questionId, a.selectedOptionId]));
  const bmMap = new Map(bookmarks.map((b) => [b.questionId, b]));

  const orderedQuestions = orderPackageQuestionsForAttempt(
    attempt.package.questions,
    {
      attemptId: attempt.id,
      packageType: attempt.package.type,
    }
  ).filter((q) => !lockedQuestionIds.has(q.id));

  const questions = orderedQuestions.map((q) => ({
    id: q.id,
    orderNumber: q.orderNumber,
    subtestCode: q.topic.subtest.code,
    topicName: q.topic.name,
    sourceNote: q.sourceNote,
    content: q.content,
    explanation: q.explanation,
    selectedOptionId: answerMap.get(q.id) ?? null,
    bookmarked: bmMap.has(q.id),
    bookmarkNote: bmMap.get(q.id)?.note ?? "",
    options: q.options.map((o) => ({
      id: o.id,
      label: o.label,
      content: o.content,
      scoreWeight: o.scoreWeight,
    })),
  }));

  const initialIndex =
    Number.isFinite(requestedNum) && requestedNum >= 1 && requestedNum <= questions.length
      ? Math.floor(requestedNum) - 1
      : 0;

  return (
    <AppShell user={user} mode="member" title="Pembahasan & Diskusi">
      <ReviewClient
        attemptId={attempt.id}
        packageTitle={attempt.package.title}
        questions={questions}
        initialIndex={initialIndex}
      />
    </AppShell>
  );
}
