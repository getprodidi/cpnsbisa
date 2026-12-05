import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { orderPackageQuestionsForAttempt } from "@/lib/exam-order";

export async function GET(
  _req: Request,
  context: { params: Promise<{ attemptId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rl = checkRateLimit({
    key: `exam:questions:user:${user.id}`,
    limit: 30,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan soal. Coba sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const { attemptId } = await context.params;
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
    },
  });

  if (!attempt || attempt.userId !== user.id) {
    return NextResponse.json({ error: "Sesi ujian tidak ditemukan." }, { status: 404 });
  }

  if (attempt.status !== "IN_PROGRESS") {
    return NextResponse.json({ error: "Sesi ujian tidak lagi aktif." }, { status: 400 });
  }

  if (Date.now() > attempt.expiresAt.getTime() + 15000) {
    return NextResponse.json({ error: "Waktu ujian telah habis." }, { status: 400 });
  }

  // Record that strict-mode questions were disclosed atomically so cancelling concurrently
  // cannot delete the attempt and bypass weekly quota.
  if (attempt.strictMode) {
    let logs: Array<{ type: string; detail: string; at: string }> = [];
    try {
      const parsed = JSON.parse(attempt.violationLogJson);
      if (Array.isArray(parsed)) logs = parsed;
    } catch {
      logs = [];
    }
    if (!logs.some((entry) => entry.type === "QUESTIONS_DISCLOSED")) {
      logs.push({
        type: "QUESTIONS_DISCLOSED",
        detail: "Soal Mode Ketat dimuat setelah verifikasi pre-flight",
        at: new Date().toISOString(),
      });
      const marked = await prisma.examAttempt.updateMany({
        where: { id: attempt.id, userId: user.id, status: "IN_PROGRESS" },
        data: { violationLogJson: JSON.stringify(logs) },
      });
      if (marked.count === 0) {
        return NextResponse.json({ error: "Sesi ujian tidak lagi aktif." }, { status: 400 });
      }
    }
  }

  const orderedQuestions = orderPackageQuestionsForAttempt(
    attempt.package.questions,
    {
      attemptId: attempt.id,
      packageType: attempt.package.type,
    }
  );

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

  return NextResponse.json(
    { questions },
    { headers: { "Cache-Control": "no-store" } }
  );
}
