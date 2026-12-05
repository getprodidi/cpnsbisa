import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { getTodayWibIso } from "@/lib/daily-quiz";
import { getLockedQuestionFilters } from "@/lib/question-guard";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `drill:custom:user:${user.id}`,
    limit: 25,
    windowMs: 10 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu sering membuat sesi latihan. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const subtestCode =
      typeof body.subtestCode === "string" && ["TWK", "TIU", "TKP", "SKB"].includes(body.subtestCode)
        ? body.subtestCode
        : null;
    const topicIds = Array.isArray(body.topicIds)
      ? body.topicIds.filter((s: unknown): s is string => typeof s === "string" && s.length <= 64).slice(0, 30)
      : [];
    const count = Math.min(30, Math.max(5, Math.round(Number(body.count) || 10)));

    const locks =
      user.role !== "ADMIN"
        ? await getLockedQuestionFilters(user.id)
        : { lockedPackageIds: new Set<string>(), lockedQuestionIds: new Set<string>() };

    // Tryout (SKD) packages are reserved for exams: drills reveal the answer key, so
    // serving those questions here would hand out the keys before the exam is taken.
    const candidates = await prisma.question.findMany({
      where: {
        package: { isPublished: true, type: { not: "SKD" } },
        ...(locks.lockedPackageIds.size > 0
          ? { packageId: { notIn: Array.from(locks.lockedPackageIds) } }
          : {}),
        ...(locks.lockedQuestionIds.size > 0
          ? { id: { notIn: Array.from(locks.lockedQuestionIds) } }
          : {}),
        ...(topicIds.length > 0
          ? { topicId: { in: topicIds } }
          : subtestCode
            ? { topic: { subtest: { code: subtestCode } } }
            : {}),
      },
      include: {
        topic: { include: { subtest: true } },
        options: { orderBy: { label: "asc" } },
      },
      take: 250,
    });

    if (candidates.length === 0) {
      return NextResponse.json(
        { error: "Belum ada soal yang cocok dengan filter topik tersebut." },
        { status: 404 }
      );
    }

    // Fisher-Yates shuffle
    const shuffled = [...candidates];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const picked = shuffled.slice(0, Math.min(count, shuffled.length));

    return NextResponse.json({
      questions: picked.map((q) => ({
        id: q.id,
        subtestCode: q.topic.subtest.code,
        topicName: q.topic.name,
        sourceNote: q.sourceNote,
        content: q.content,
        explanation: q.explanation,
        options: q.options.map((o) => ({
          id: o.id,
          label: o.label,
          content: o.content,
          scoreWeight: o.scoreWeight,
        })),
      })),
    });
  } catch (err) {
    console.error("[api/drill/custom] POST error:", err);
    return NextResponse.json({ error: "Gagal membuat sesi latihan custom." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `drill:custom:patch:${user.id}`,
    limit: 20,
    windowMs: 10 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan penyimpanan aktivitas." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const answered = Math.min(30, Math.max(1, Math.round(Number(body.answeredCount) || 5)));
    const minutes = Math.min(60, Math.max(1, Math.round(Number(body.minutesStudied) || 2)));
    const todayIso = getTodayWibIso();

    await prisma.studyActivity.upsert({
      where: { userId_activityDate: { userId: user.id, activityDate: todayIso } },
      update: {
        questionsAnswered: { increment: answered },
        minutesStudied: { increment: minutes },
      },
      create: {
        userId: user.id,
        activityDate: todayIso,
        questionsAnswered: answered,
        minutesStudied: minutes,
      },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
