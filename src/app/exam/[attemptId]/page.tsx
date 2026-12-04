import React from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { orderPackageQuestionsForAttempt } from "@/lib/exam-order";
import { CatExamClient } from "./CatExamClient";

export const dynamic = "force-dynamic";

export default async function ExamRoomPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const user = await requireUser();
  const { attemptId } = await params;

  const attempt = await prisma.examAttempt.findUnique({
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
  });

  if (!attempt || attempt.userId !== user.id) {
    redirect("/dashboard");
  }

  if (attempt.status === "CANCELLED") {
    redirect("/tryouts/skd");
  }

  if (attempt.status !== "IN_PROGRESS") {
    redirect(`/history/${attempt.id}/result`);
  }

  // Say up front whether this strict session can still earn the verified badge.
  const strictBadgeEligible =
    attempt.strictMode &&
    (await prisma.examAttempt.count({
      where: { userId: user.id, packageId: attempt.packageId, status: "SUBMITTED" },
    })) === 0;

  const initialAnswers: Record<string, { selectedOptionId: string | null; isFlagged: boolean }> = {};
  for (const ans of attempt.answers) {
    initialAnswers[ans.questionId] = {
      selectedOptionId: ans.selectedOptionId,
      isFlagged: ans.isFlagged,
    };
  }

  // In Strict BKN Mode, do NOT send questions in the initial SSR payload while Pre-Flight modal is open;
  // questions are fetched only after camera + fullscreen + integrity pledge are confirmed.
  const orderedQuestions = attempt.strictMode
    ? []
    : orderPackageQuestionsForAttempt(attempt.package.questions, {
        attemptId: attempt.id,
        packageType: attempt.package.type,
      });

  const questions = orderedQuestions.map((q) => ({
        id: q.id,
        orderNumber: q.orderNumber,
        subtestCode: q.topic.subtest.code,
        topicName: q.topic.name,
        content: q.content,
        options: q.options.map((o) => ({
          id: o.id,
          label: o.label,
          content: o.content,
        })),
      }));

  return (
    <CatExamClient
      attemptId={attempt.id}
      attemptNumber={attempt.attemptNumber}
      packageTitle={attempt.package.title}
      expiresAtIso={attempt.expiresAt.toISOString()}
      questions={questions}
      initialAnswers={initialAnswers}
      strictMode={attempt.strictMode}
      strictBadgeEligible={strictBadgeEligible}
      initialViolationCount={attempt.violationCount}
    />
  );
}
