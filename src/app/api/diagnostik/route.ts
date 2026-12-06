import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const PASSING_GRADES = {
  TWK: 65,
  TIU: 80,
  TKP: 166,
} as const;

const FULL_SKD_COUNTS = {
  TWK: 30,
  TIU: 35,
  TKP: 45,
} as const;

function sampleBalanced<T extends { topicId: string }>(rows: T[], count: number): T[] {
  const shuffled = [...rows];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const picked: T[] = [];
  const usedTopics = new Set<string>();
  for (const row of shuffled) {
    if (picked.length >= count) break;
    if (!usedTopics.has(row.topicId)) {
      picked.push(row);
      usedTopics.add(row.topicId);
    }
  }
  for (const row of shuffled) {
    if (picked.length >= count) break;
    if (!picked.includes(row)) {
      picked.push(row);
    }
  }
  return picked;
}

export async function GET(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `diagnostik:get:${ip}`,
    limit: 20,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan soal diagnostik. Tunggu sebentar ya." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const subtestCodes = ["TWK", "TIU", "TKP"] as const;
    const grouped = await Promise.all(
      subtestCodes.map((code) =>
        prisma.question.findMany({
          where: {
            package: { isPublished: true, type: "SKD" },
            topic: { subtest: { code } },
          },
          select: {
            id: true,
            content: true,
            topicId: true,
            topic: {
              select: {
                name: true,
                subtest: { select: { code: true, name: true } },
              },
            },
            options: {
              orderBy: { label: "asc" },
              select: {
                id: true,
                label: true,
                content: true,
              },
            },
          },
          take: 90,
        })
      )
    );

    const selected = grouped.flatMap((rows) => sampleBalanced(rows, 5));

    if (selected.length === 0) {
      return NextResponse.json(
        { error: "Bank soal SKD belum tersedia saat ini." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      durationSec: 600,
      questions: selected.map((q, idx) => ({
        number: idx + 1,
        id: q.id,
        subtestCode: q.topic.subtest.code,
        subtestName: q.topic.subtest.name,
        topicName: q.topic.name,
        content: q.content,
        options: q.options,
      })),
    });
  } catch (err) {
    console.error("[api/diagnostik] GET error:", err);
    return NextResponse.json(
      { error: "Gagal menyiapkan paket diagnostik. Silakan coba lagi." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `diagnostik:post:${ip}`,
    limit: 20,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak pengiriman diagnostik. Coba lagi sebentar." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const body = await request.json();
    const rawIds = Array.isArray(body?.questionIds) ? body.questionIds : [];
    const questionIds: string[] = Array.from(
      new Set(
        rawIds
          .filter((id: unknown): id is string => typeof id === "string" && id.length > 0 && id.length <= 64)
          .slice(0, 20)
      )
    );
    const answersMap: Record<string, string> =
      body?.answers && typeof body.answers === "object" && !Array.isArray(body.answers)
        ? body.answers
        : {};

    if (questionIds.length === 0) {
      return NextResponse.json({ error: "Daftar soal tidak valid." }, { status: 400 });
    }

    const questions = await prisma.question.findMany({
      where: {
        id: { in: questionIds },
        package: { isPublished: true },
      },
      include: {
        topic: { include: { subtest: true } },
        options: { orderBy: { label: "asc" } },
      },
    });

    const byId = new Map(questions.map((q) => [q.id, q]));
    const ordered = questionIds.map((id) => byId.get(id)).filter((q): q is NonNullable<typeof q> => Boolean(q));

    const subtestAgg: Record<
      "TWK" | "TIU" | "TKP",
      { rawScore: number; maxRaw: number; count: number; fullScoreCount: number }
    > = {
      TWK: { rawScore: 0, maxRaw: 0, count: 0, fullScoreCount: 0 },
      TIU: { rawScore: 0, maxRaw: 0, count: 0, fullScoreCount: 0 },
      TKP: { rawScore: 0, maxRaw: 0, count: 0, fullScoreCount: 0 },
    };

    const topicAgg = new Map<
      string,
      { topicName: string; subtestCode: string; earned: number; max: number; count: number }
    >();

    const reviews = ordered.map((q, idx) => {
      const code = (q.topic.subtest.code as "TWK" | "TIU" | "TKP") || "TIU";
      const chosenOptionId = typeof answersMap[q.id] === "string" ? answersMap[q.id] : null;
      const chosenOption = chosenOptionId ? q.options.find((o) => o.id === chosenOptionId) ?? null : null;
      const bestOption = q.options.reduce((best, opt) => (opt.scoreWeight > best.scoreWeight ? opt : best), q.options[0]);
      const maxPoints = bestOption?.scoreWeight ?? 5;
      const earned = chosenOption?.scoreWeight ?? 0;

      if (code in subtestAgg) {
        subtestAgg[code].rawScore += earned;
        subtestAgg[code].maxRaw += maxPoints;
        subtestAgg[code].count += 1;
        if (earned === maxPoints) {
          subtestAgg[code].fullScoreCount += 1;
        }
      }

      const prevTopic = topicAgg.get(q.topicId) ?? {
        topicName: q.topic.name,
        subtestCode: code,
        earned: 0,
        max: 0,
        count: 0,
      };
      prevTopic.earned += earned;
      prevTopic.max += maxPoints;
      prevTopic.count += 1;
      topicAgg.set(q.topicId, prevTopic);

      return {
        number: idx + 1,
        questionId: q.id,
        subtestCode: code,
        topicName: q.topic.name,
        content: q.content,
        chosenLabel: chosenOption?.label ?? null,
        chosenContent: chosenOption?.content ?? null,
        bestLabel: bestOption?.label ?? "A",
        bestContent: bestOption?.content ?? "",
        earnedPoints: earned,
        maxPoints,
        isFullScore: earned === maxPoints,
        explanation: q.explanation,
      };
    });

    const subtests = (["TWK", "TIU", "TKP"] as const).map((code) => {
      const agg = subtestAgg[code];
      const fullMax = FULL_SKD_COUNTS[code] * 5;
      const projectedScore = agg.maxRaw > 0 ? Math.round((agg.rawScore / agg.maxRaw) * fullMax) : 0;
      const passingGrade = PASSING_GRADES[code];
      return {
        code,
        count: agg.count,
        rawScore: agg.rawScore,
        maxRaw: agg.maxRaw,
        fullScoreCount: agg.fullScoreCount,
        projectedScore,
        fullMax,
        passingGrade,
        passesProjection: projectedScore >= passingGrade,
      };
    });

    const totalRaw = subtests.reduce((acc, s) => acc + s.rawScore, 0);
    const totalMaxRaw = subtests.reduce((acc, s) => acc + s.maxRaw, 0);
    const totalProjected = subtests.reduce((acc, s) => acc + s.projectedScore, 0);
    const allPassProjection = subtests.every((s) => s.passesProjection);

    const weakTopics = Array.from(topicAgg.values())
      .map((t) => ({
        ...t,
        pct: t.max > 0 ? Math.round((t.earned / t.max) * 100) : 0,
      }))
      .sort((a, b) => a.pct - b.pct);

    return NextResponse.json({
      totalRaw,
      totalMaxRaw,
      totalProjected,
      allPassProjection,
      subtests,
      weakTopics,
      reviews,
    });
  } catch (err) {
    console.error("[api/diagnostik] POST error:", err);
    return NextResponse.json(
      { error: "Gagal menilai jawaban diagnostik. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
