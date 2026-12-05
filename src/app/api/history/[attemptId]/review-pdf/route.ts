import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { generateReviewPdf } from "@/lib/review-pdf";
import { orderPackageQuestionsForAttempt } from "@/lib/exam-order";
import { getLockedQuestionFilters } from "@/lib/question-guard";
import type { SubtestScoreMap } from "@/lib/scoring";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(
  req: Request,
  context: { params: Promise<{ attemptId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json(
      { error: "Silakan login untuk mengunduh PDF pembahasan." },
      { status: 401 }
    );
  }

  const rate = checkRateLimit({
    key: `review-pdf:user:${user.id}`,
    limit: 15,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan unduhan PDF pembahasan. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { attemptId } = await context.params;
  if (!/^[a-zA-Z0-9_-]{8,64}$/.test(attemptId)) {
    return NextResponse.json({ error: "Riwayat ujian tidak ditemukan." }, { status: 404 });
  }
  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId },
    include: {
      user: { select: { name: true } },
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

  if (!attempt || (attempt.userId !== user.id && user.role !== "ADMIN")) {
    return NextResponse.json({ error: "Riwayat ujian tidak ditemukan." }, { status: 404 });
  }

  if (attempt.status !== "SUBMITTED") {
    return NextResponse.json(
      { error: "PDF pembahasan hanya tersedia setelah ujian selesai dikumpulkan." },
      { status: 400 }
    );
  }

  // Keep answer keys sealed while the viewer has a live attempt on the same package,
  // and exclude any questions currently locked by a live Duel 1v1 or unsubmitted Daily Quiz.
  let lockedQuestionIds = new Set<string>();
  if (user.role !== "ADMIN") {
    const [liveAttempts, locks] = await Promise.all([
      prisma.examAttempt.count({
        where: {
          userId: user.id,
          packageId: attempt.packageId,
          status: "IN_PROGRESS",
          expiresAt: { gt: new Date() },
        },
      }),
      getLockedQuestionFilters(user.id),
    ]);
    if (liveAttempts > 0) {
      return NextResponse.json(
        {
          error:
            "PDF pembahasan terkunci selama masih ada sesi ujian aktif untuk paket ini. Selesaikan sesinya dulu ya.",
        },
        { status: 403 }
      );
    }
    lockedQuestionIds = locks.lockedQuestionIds;
  }

  const url = new URL(req.url);
  const onlyWrong = url.searchParams.get("onlyWrong") === "1";

  let subtestScores: SubtestScoreMap = {};
  try {
    subtestScores = JSON.parse(attempt.subtestScoresJson);
  } catch {
    subtestScores = {};
  }
  const maxTotal = Object.values(subtestScores).reduce((sum, s) => sum + s.maxScore, 0);

  const submittedAt = attempt.submittedAt || attempt.startedAt;
  const elapsedSec = attempt.submittedAt
    ? Math.max(1, Math.round((attempt.submittedAt.getTime() - attempt.startedAt.getTime()) / 1000))
    : 0;
  const durationLabel = `${Math.floor(elapsedSec / 60)}m ${String(elapsedSec % 60).padStart(2, "0")}d`;
  const submittedDateLabel = submittedAt.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const answerMap = new Map(attempt.answers.map((a) => [a.questionId, a.selectedOptionId]));

  const orderedQuestions = orderPackageQuestionsForAttempt(
    attempt.package.questions,
    {
      attemptId: attempt.id,
      packageType: attempt.package.type,
    }
  ).filter((q) => !lockedQuestionIds.has(q.id));

  let questions = orderedQuestions.map((q) => ({
    orderNumber: q.orderNumber,
    subtestCode: q.topic.subtest.code,
    topicName: q.topic.name,
    content: q.content,
    explanation: q.explanation,
    selectedOptionId: answerMap.get(q.id) ?? null,
    options: q.options.map((o) => ({
      id: o.id,
      label: o.label,
      content: o.content,
      scoreWeight: o.scoreWeight,
    })),
  }));

  if (onlyWrong) {
    questions = questions.filter((q) => {
      const maxW = Math.max(...q.options.map((o) => o.scoreWeight), 5);
      const chosen = q.options.find((o) => o.id === q.selectedOptionId);
      return !chosen || chosen.scoreWeight < maxW;
    });
  }

  try {
    const pdfBytes = await generateReviewPdf({
      userName: attempt.user.name,
      packageTitle: attempt.package.title,
      packageSlug: attempt.package.slug,
      attemptNumber: attempt.attemptNumber,
      totalScore: attempt.totalScore,
      maxTotal,
      isPassed: attempt.isPassed,
      strictMode: attempt.strictMode,
      isProctorVerified: attempt.isProctorVerified,
      submittedDateLabel,
      durationLabel,
      subtestScores,
      questions,
      onlyWrong,
    });

    const safeSlug = attempt.package.slug
      .replace(/[^a-z0-9-]+/gi, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 36);
    const suffix = onlyWrong ? "Soal-Salah" : "Lengkap";
    const fileName = `Pembahasan-CPNSbisa-${safeSlug || "Tryout"}-${suffix}.pdf`;

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    console.error("Failed generating review PDF:", err);
    return NextResponse.json(
      { error: "Gagal membuat file PDF pembahasan. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
