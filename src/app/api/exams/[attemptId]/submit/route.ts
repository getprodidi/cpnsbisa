import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { evaluateExamScores, formatTodayIso, parsePassingGrade } from "@/lib/scoring";
import { MIN_SECONDS_PER_QUESTION_FOR_VERIFICATION } from "@/lib/exam-integrity";

export async function POST(
  req: Request,
  context: { params: Promise<{ attemptId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rl = checkRateLimit({
    key: `exam:submit:user:${user.id}`,
    limit: 20,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan pengumpulan ujian." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  // Consume request body safely if sent by client, without trusting client-asserted proctoring booleans.
  await req.json().catch(() => null);

  const { attemptId } = await context.params;
  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId },
    include: {
      package: {
        include: {
          questions: {
            include: {
              topic: { include: { subtest: true } },
              options: true,
            },
          },
        },
      },
      answers: true,
    },
  });

  if (!attempt || attempt.userId !== user.id) {
    return NextResponse.json({ error: "Sesi ujian tidak ditemukan." }, { status: 404 });
  }

  if (attempt.status !== "IN_PROGRESS") {
    return NextResponse.json({
      attemptId: attempt.id,
      totalScore: attempt.totalScore,
      isPassed: attempt.isPassed,
      alreadySubmitted: true,
    });
  }

  const answersMap = new Map<string, string | null>();
  let answeredCount = 0;
  for (const a of attempt.answers) {
    answersMap.set(a.questionId, a.selectedOptionId);
    if (a.selectedOptionId) answeredCount += 1;
  }

  const passingGrade = parsePassingGrade(attempt.package.passingGradeJson);
  const evaluation = evaluateExamScores({
    questions: attempt.package.questions.map((q) => ({
      id: q.id,
      subtestCode: q.topic.subtest.code,
      options: q.options.map((o) => ({ id: o.id, scoreWeight: o.scoreWeight })),
    })),
    answersByQuestionId: answersMap,
    passingGrade,
  });

  const now = new Date();
  const elapsedSec = Math.max(
    0,
    Math.round((now.getTime() - attempt.startedAt.getTime()) / 1000)
  );
  const elapsedMin = Math.max(1, Math.round(elapsedSec / 60));
  const withinGrace = now.getTime() <= attempt.expiresAt.getTime() + 120_000;
  const questionCount = attempt.package.questions.length;
  const realisticDuration = questionCount < 30 || elapsedSec >= 30;
  const humanPaced =
    elapsedSec >= questionCount * MIN_SECONDS_PER_QUESTION_FOR_VERIFICATION;

  let questionsDisclosed = false;
  if (attempt.strictMode) {
    try {
      const parsed = JSON.parse(attempt.violationLogJson);
      if (Array.isArray(parsed)) {
        questionsDisclosed = parsed.some(
          (entry) => entry && typeof entry === "object" && entry.type === "QUESTIONS_DISCLOSED"
        );
      }
    } catch {
      questionsDisclosed = false;
    }
  }

  // An earlier attempt on this package (unless deleted before question disclosure) exposed
  // the questions or answer keys, so only Attempt #1 with recorded disclosure can earn the badge.
  const earlierExposedOrSubmitted = attempt.strictMode
    ? await prisma.examAttempt.count({
        where: {
          userId: user.id,
          packageId: attempt.packageId,
          id: { not: attempt.id },
          OR: [
            { status: { in: ["SUBMITTED", "EXPIRED", "CANCELLED"] } },
            { strictMode: false },
            { violationLogJson: { contains: "QUESTIONS_DISCLOSED" } },
            { answers: { some: {} } },
          ],
        },
      })
    : 0;

  // Computed solely from server-verified strict-mode integrity signals (first attempt,
  // recorded disclosure, zero violations including client-reported camera/tab violations,
  // realistic duration, and human pacing).
  const isProctorVerified = Boolean(
    attempt.strictMode &&
      attempt.attemptNumber === 1 &&
      questionsDisclosed &&
      earlierExposedOrSubmitted === 0 &&
      attempt.violationCount === 0 &&
      answeredCount > 0 &&
      withinGrace &&
      realisticDuration &&
      humanPaced
  );

  const updated = await prisma.examAttempt.updateMany({
    where: { id: attempt.id, userId: user.id, status: "IN_PROGRESS" },
    data: {
      status: "SUBMITTED",
      submittedAt: now,
      totalScore: evaluation.totalScore,
      subtestScoresJson: JSON.stringify(evaluation.subtestScores),
      isPassed: evaluation.isPassed,
      isProctorVerified,
    },
  });

  if (updated.count === 0) {
    return NextResponse.json({
      attemptId: attempt.id,
      totalScore: evaluation.totalScore,
      subtestScores: evaluation.subtestScores,
      isPassed: evaluation.isPassed,
      alreadySubmitted: true,
    });
  }

  const today = formatTodayIso();
  await prisma.studyActivity.upsert({
    where: { userId_activityDate: { userId: user.id, activityDate: today } },
    update: {
      questionsAnswered: { increment: answeredCount },
      minutesStudied: { increment: elapsedMin },
    },
    create: {
      userId: user.id,
      activityDate: today,
      questionsAnswered: answeredCount,
      minutesStudied: elapsedMin,
    },
  });

  return NextResponse.json({
    attemptId: attempt.id,
    totalScore: evaluation.totalScore,
    subtestScores: evaluation.subtestScores,
    isPassed: evaluation.isPassed,
  });
}
