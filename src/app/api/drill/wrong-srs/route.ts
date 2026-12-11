import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { getQuestionLockReason } from "@/lib/question-guard";

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function computeNextSchedule(prevConsecutive: number, isPerfect: boolean) {
  const now = Date.now();
  if (!isPerfect) {
    return {
      stage: 0,
      consecutiveCorrect: 0,
      nextReviewAt: new Date(now),
      intervalLabel: "Ulang Hari Ini (H+0)",
      mastered: false,
    };
  }
  const consecutiveCorrect = prevConsecutive + 1;
  if (consecutiveCorrect === 1) {
    return {
      stage: 1,
      consecutiveCorrect,
      nextReviewAt: new Date(now + ONE_DAY_MS),
      intervalLabel: "Jadwal Ulang H+1 (Besok)",
      mastered: false,
    };
  }
  if (consecutiveCorrect === 2) {
    return {
      stage: 2,
      consecutiveCorrect,
      nextReviewAt: new Date(now + 3 * ONE_DAY_MS),
      intervalLabel: "Dikuasai! Jadwal Ulang H+3",
      mastered: true,
    };
  }
  return {
    stage: 3,
    consecutiveCorrect,
    nextReviewAt: new Date(now + 7 * ONE_DAY_MS),
    intervalLabel: "Dikuasai Mantap! Jadwal Ulang H+7",
    mastered: true,
  };
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `drill:wrong-srs:user:${user.id}`,
    limit: 120,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan latihan. Tunggu sebentar." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const body = (await req.json()) as {
      questionId?: string;
      selectedOptionId?: string;
    };
    const questionId = String(body.questionId || "").trim();
    const selectedOptionId = String(body.selectedOptionId || "").trim();
    if (!questionId || !selectedOptionId) {
      return NextResponse.json(
        { error: "Parameter questionId dan selectedOptionId wajib diisi." },
        { status: 400 }
      );
    }

    const option = await prisma.option.findFirst({
      where: { id: selectedOptionId, questionId },
      select: {
        id: true,
        scoreWeight: true,
        question: {
          select: {
            packageId: true,
            package: { select: { isPublished: true } },
          },
        },
      },
    });
    if (!option || (!option.question.package.isPublished && user.role !== "ADMIN")) {
      return NextResponse.json({ error: "Opsi jawaban tidak ditemukan." }, { status: 404 });
    }
    if (user.role !== "ADMIN") {
      const lockReason = await getQuestionLockReason(
        user.id,
        questionId,
        option.question.packageId
      );
      if (lockReason) {
        const msg =
          lockReason === "UNSUBMITTED_EXAM"
            ? "Soal tryout baru bisa dievaluasi di Smart Review setelah kamu mengumpulkan tryoutnya."
            : "Soal yang sedang diujikan belum bisa dievaluasi di Smart Review. Selesaikan sesi ujian/kuis dulu ya.";
        return NextResponse.json({ error: msg }, { status: 403 });
      }
    }

    const existing = await prisma.wrongQuestionSrs.findUnique({
      where: { userId_questionId: { userId: user.id, questionId } },
      select: { consecutiveCorrect: true, reviewCount: true },
    });

    const isPerfect = option.scoreWeight === 5;
    const sched = computeNextSchedule(existing?.consecutiveCorrect ?? 0, isPerfect);
    const now = new Date();

    const saved = await prisma.wrongQuestionSrs.upsert({
      where: { userId_questionId: { userId: user.id, questionId } },
      update: {
        stage: sched.stage,
        consecutiveCorrect: sched.consecutiveCorrect,
        reviewCount: (existing?.reviewCount ?? 0) + 1,
        nextReviewAt: sched.nextReviewAt,
        lastReviewedAt: now,
      },
      create: {
        userId: user.id,
        questionId,
        stage: sched.stage,
        consecutiveCorrect: sched.consecutiveCorrect,
        reviewCount: 1,
        nextReviewAt: sched.nextReviewAt,
        lastReviewedAt: now,
      },
      select: {
        stage: true,
        consecutiveCorrect: true,
        reviewCount: true,
        nextReviewAt: true,
      },
    });

    return NextResponse.json(
      {
        stage: saved.stage,
        consecutiveCorrect: saved.consecutiveCorrect,
        reviewCount: saved.reviewCount,
        nextReviewAtIso: saved.nextReviewAt.toISOString(),
        intervalLabel: sched.intervalLabel,
        isPerfect,
        mastered: sched.mastered,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Wrong SRS update error:", err);
    return NextResponse.json({ error: "Gagal menyimpan jadwal SRS." }, { status: 500 });
  }
}
