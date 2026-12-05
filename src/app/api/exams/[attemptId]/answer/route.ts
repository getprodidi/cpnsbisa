import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(
  req: Request,
  context: { params: Promise<{ attemptId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `exam:answer:user:${user.id}`,
    limit: 180,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan penyimpanan jawaban." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const { attemptId } = await context.params;
    const attempt = await prisma.examAttempt.findUnique({ where: { id: attemptId } });
    if (!attempt || attempt.userId !== user.id) {
      return NextResponse.json({ error: "Sesi ujian tidak ditemukan." }, { status: 404 });
    }
    if (attempt.status !== "IN_PROGRESS") {
      return NextResponse.json({ error: "Sesi ujian sudah selesai." }, { status: 400 });
    }
    if (attempt.strictMode && attempt.violationCount >= 3) {
      return NextResponse.json(
        { error: "Batas pelanggaran Mode Ketat telah tercapai. Silakan kumpulkan ujian." },
        { status: 403 }
      );
    }

    // Allow 15s grace window for network latency.
    if (Date.now() > attempt.expiresAt.getTime() + 15000) {
      return NextResponse.json({ error: "Waktu ujian telah habis." }, { status: 400 });
    }

    const body = await req.json();
    const questionId = String(body.questionId || "").trim();
    const selectedOptionId = body.selectedOptionId ? String(body.selectedOptionId).trim() : null;
    const isFlagged = typeof body.isFlagged === "boolean" ? body.isFlagged : undefined;
    const rawTime = body.timeSpentSec !== undefined ? Number(body.timeSpentSec) : undefined;
    const deltaTimeSec =
      rawTime !== undefined && Number.isFinite(rawTime)
        ? Math.min(600, Math.max(0, Math.round(rawTime)))
        : 0;

    if (!questionId) {
      return NextResponse.json({ error: "questionId wajib diisi." }, { status: 400 });
    }

    // Verify question belongs to this attempt's package
    const question = await prisma.question.findFirst({
      where: { id: questionId, packageId: attempt.packageId },
      select: { id: true },
    });
    if (!question) {
      return NextResponse.json({ error: "Soal tidak valid untuk paket ujian ini." }, { status: 400 });
    }

    // Verify selected option belongs to this exact question
    if (selectedOptionId !== null) {
      const option = await prisma.option.findFirst({
        where: { id: selectedOptionId, questionId },
        select: { id: true },
      });
      if (!option) {
        return NextResponse.json({ error: "Opsi jawaban tidak valid untuk soal ini." }, { status: 400 });
      }
    }

    const existing = await prisma.attemptAnswer.findUnique({
      where: { attemptId_questionId: { attemptId, questionId } },
    });

    const nextTimeSpentSec = Math.min(600, (existing?.timeSpentSec ?? 0) + deltaTimeSec);

    const saved = await prisma.attemptAnswer.upsert({
      where: { attemptId_questionId: { attemptId, questionId } },
      update: {
        ...(body.selectedOptionId !== undefined ? { selectedOptionId } : {}),
        ...(isFlagged !== undefined ? { isFlagged } : {}),
        ...(deltaTimeSec > 0 ? { timeSpentSec: nextTimeSpentSec } : {}),
      },
      create: {
        attemptId,
        questionId,
        selectedOptionId,
        isFlagged: isFlagged ?? existing?.isFlagged ?? false,
        timeSpentSec: deltaTimeSec,
      },
    });

    return NextResponse.json({ answer: saved });
  } catch (err) {
    console.error("Save answer error:", err);
    return NextResponse.json({ error: "Gagal menyimpan jawaban." }, { status: 400 });
  }
}
