import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { getDailyQuizQuestions, getTodayWibIso } from "@/lib/daily-quiz";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `daily:submit:${user.id}`,
    limit: 10,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan submit. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const todayIso = getTodayWibIso();
    const existing = await prisma.dailyQuizAttempt.findUnique({
      where: { userId_quizDate: { userId: user.id, quizDate: todayIso } },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Kamu sudah menyelesaikan Kuis Harian hari ini." },
        { status: 409 }
      );
    }

    const body = await req.json();
    const submittedAnswers =
      body.answers && typeof body.answers === "object"
        ? (body.answers as Record<string, string>)
        : {};

    const questions = await getDailyQuizQuestions(todayIso);
    if (questions.length === 0) {
      return NextResponse.json({ error: "Soal harian belum tersedia." }, { status: 404 });
    }

    let score = 0;
    let correctCount = 0;
    const cleanAnswers: Record<string, string | null> = {};

    for (const q of questions) {
      const pickedId = typeof submittedAnswers[q.id] === "string" ? submittedAnswers[q.id] : null;
      const opt = q.options.find((o) => o.id === pickedId) ?? null;
      cleanAnswers[q.id] = opt?.id ?? null;
      const w = opt?.scoreWeight ?? 0;
      score += w;
      if (w === 5) correctCount += 1;
    }

    const maxScore = questions.length * 5;

    const attempt = await prisma.dailyQuizAttempt.create({
      data: {
        userId: user.id,
        quizDate: todayIso,
        score,
        maxScore,
        correctCount,
        answersJson: JSON.stringify(cleanAnswers),
      },
    });

    // Update StudyActivity so daily streak is maintained automatically
    await prisma.studyActivity.upsert({
      where: { userId_activityDate: { userId: user.id, activityDate: todayIso } },
      update: {
        questionsAnswered: { increment: questions.length },
        minutesStudied: { increment: 3 },
      },
      create: {
        userId: user.id,
        activityDate: todayIso,
        questionsAnswered: questions.length,
        minutesStudied: 3,
      },
    });

    return NextResponse.json({
      attemptId: attempt.id,
      score,
      maxScore,
      correctCount,
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return NextResponse.json(
        { error: "Kamu sudah menyelesaikan Kuis Harian hari ini." },
        { status: 409 }
      );
    }
    console.error("Daily quiz submit error:", err);
    return NextResponse.json({ error: "Gagal menyimpan jawaban Kuis Harian." }, { status: 500 });
  }
}
