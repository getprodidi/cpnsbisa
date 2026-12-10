import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { getLockedQuestionFilters } from "@/lib/question-guard";
import { getDailyQuizQuestions, getTodayWibIso } from "@/lib/daily-quiz";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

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

const DIAG_TOKEN_TTL_MS = 60 * 60 * 1000;

function getDiagSigningSecret(): string {
  const envSecret = process.env.JWT_SECRET?.trim();
  if (process.env.NODE_ENV === "production") {
    if (!envSecret || envSecret.length < 32) {
      throw new Error("JWT_SECRET must be set (min 32 chars) in production.");
    }
    return `diagnostik-v1:${envSecret}`;
  }
  return `diagnostik-v1:${envSecret || "cpnsbisa-local-dev-secret-change-in-production-2026"}`;
}

function signDiagToken(questionIds: string[]): string {
  const payload = JSON.stringify({
    ids: questionIds,
    exp: Date.now() + DIAG_TOKEN_TTL_MS,
  });
  const encoded = Buffer.from(payload, "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getDiagSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

function verifyDiagToken(token: unknown): string[] | null {
  if (typeof token !== "string" || token.length < 16 || token.length > 4096) {
    return null;
  }
  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0 || dotIdx === token.length - 1) return null;

  const encoded = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  const expectedSig = crypto
    .createHmac("sha256", getDiagSigningSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as {
      ids?: unknown;
      exp?: unknown;
    };
    if (typeof parsed.exp !== "number" || parsed.exp < Date.now()) {
      return null;
    }
    if (!Array.isArray(parsed.ids) || parsed.ids.length === 0 || parsed.ids.length > 20) {
      return null;
    }
    const cleanIds = parsed.ids.filter(
      (id): id is string => typeof id === "string" && id.length > 0 && id.length <= 64
    );
    return cleanIds.length === parsed.ids.length ? cleanIds : null;
  } catch {
    return null;
  }
}

function sampleBalanced<T extends { topicId: string }>(rows: T[], count: number): T[] {
  const shuffled = [...rows];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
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
  const ip = getRateLimitIp(request);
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
    const user = await getSessionUser();
    const locks =
      user && user.role !== "ADMIN"
        ? await getLockedQuestionFilters(user.id)
        : { lockedPackageIds: new Set<string>(), lockedQuestionIds: new Set<string>() };
    const lockedPackageIds = Array.from(locks.lockedPackageIds);
    if (!user) {
      const dailyQuestions = await getDailyQuizQuestions(getTodayWibIso());
      for (const dq of dailyQuestions) {
        locks.lockedQuestionIds.add(dq.id);
      }
    }
    const lockedQuestionIds = Array.from(locks.lockedQuestionIds);

    const subtestCodes = ["TWK", "TIU", "TKP"] as const;
    // Diagnostik reveals full explanations on submit, so sealed Tryout Akbar (SKD) packages are excluded.
    const grouped = await Promise.all(
      subtestCodes.map((code) =>
        prisma.question.findMany({
          where: {
            package: { isPublished: true, type: { not: "SKD" } },
            topic: { subtest: { code } },
            ...(lockedPackageIds.length > 0 ? { packageId: { notIn: lockedPackageIds } } : {}),
            ...(lockedQuestionIds.length > 0 ? { id: { notIn: lockedQuestionIds } } : {}),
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
        { error: "Bank soal diagnostik belum tersedia saat ini." },
        { status: 404 }
      );
    }

    const diagToken = signDiagToken(selected.map((q) => q.id));

    return NextResponse.json({
      durationSec: 600,
      diagToken,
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
  const ip = getRateLimitIp(request);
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

  let body: Record<string, unknown>;
  try {
    const raw = await request.json();
    body = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch {
    return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
  }

  try {
    // Only grade the exact server-signed question set issued by GET /api/diagnostik.
    const verifiedIds = verifyDiagToken(body.diagToken);
    if (!verifiedIds || verifiedIds.length === 0) {
      return NextResponse.json(
        { error: "Sesi diagnostik tidak valid atau sudah kedaluwarsa. Mulai paket diagnostik baru." },
        { status: 403 }
      );
    }

    const rawAnswers =
      body.answers && typeof body.answers === "object" && !Array.isArray(body.answers)
        ? (body.answers as Record<string, unknown>)
        : {};
    const answersMap: Record<string, string> = {};
    for (const qId of verifiedIds) {
      const val = rawAnswers[qId];
      if (typeof val === "string" && val.length > 0 && val.length <= 64) {
        answersMap[qId] = val;
      }
    }

    const user = await getSessionUser();
    const locks =
      user && user.role !== "ADMIN"
        ? await getLockedQuestionFilters(user.id)
        : { lockedPackageIds: new Set<string>(), lockedQuestionIds: new Set<string>() };
    const lockedPackageIds = Array.from(locks.lockedPackageIds);
    if (!user) {
      const dailyQuestions = await getDailyQuizQuestions(getTodayWibIso());
      for (const dq of dailyQuestions) {
        locks.lockedQuestionIds.add(dq.id);
      }
    }
    const lockedQuestionIds = Array.from(locks.lockedQuestionIds);

    const questions = await prisma.question.findMany({
      where: {
        id: { in: verifiedIds },
        package: { isPublished: true, type: { not: "SKD" } },
        ...(lockedPackageIds.length > 0 ? { packageId: { notIn: lockedPackageIds } } : {}),
        ...(lockedQuestionIds.length > 0 ? { id: { notIn: lockedQuestionIds } } : {}),
      },
      include: {
        topic: { include: { subtest: true } },
        options: { orderBy: { label: "asc" } },
      },
    });

    const byId = new Map(questions.map((q) => [q.id, q]));
    const ordered = verifiedIds
      .map((id) => byId.get(id))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));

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
      const code = q.topic.subtest.code as "TWK" | "TIU" | "TKP";
      const chosenId = answersMap[q.id] ?? null;
      const chosenOpt = q.options.find((o) => o.id === chosenId) ?? null;
      const bestOpt = [...q.options].sort((a, b) => b.scoreWeight - a.scoreWeight)[0] ?? null;
      const maxWeight = bestOpt?.scoreWeight ?? 5;
      const earned = chosenOpt?.scoreWeight ?? 0;

      if (subtestAgg[code]) {
        subtestAgg[code].rawScore += earned;
        subtestAgg[code].maxRaw += maxWeight;
        subtestAgg[code].count += 1;
        if (earned === maxWeight) {
          subtestAgg[code].fullScoreCount += 1;
        }
      }

      const topicKey = `${code}::${q.topic.name}`;
      const prevTopic = topicAgg.get(topicKey) ?? {
        topicName: q.topic.name,
        subtestCode: code,
        earned: 0,
        max: 0,
        count: 0,
      };
      prevTopic.earned += earned;
      prevTopic.max += maxWeight;
      prevTopic.count += 1;
      topicAgg.set(topicKey, prevTopic);

      return {
        number: idx + 1,
        questionId: q.id,
        subtestCode: code,
        topicName: q.topic.name,
        content: q.content,
        chosenLabel: chosenOpt?.label ?? null,
        chosenContent: chosenOpt?.content ?? null,
        bestLabel: bestOpt?.label ?? "-",
        bestContent: bestOpt?.content ?? "",
        earnedPoints: earned,
        maxPoints: maxWeight,
        isFullScore: earned === maxWeight,
        explanation: q.explanation,
      };
    });

    const subtests = (["TWK", "TIU", "TKP"] as const).map((code) => {
      const agg = subtestAgg[code];
      const fullMax = FULL_SKD_COUNTS[code] * 5;
      const projectedScore =
        agg.maxRaw > 0 ? Math.round((agg.rawScore / agg.maxRaw) * fullMax) : 0;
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
        topicName: t.topicName,
        subtestCode: t.subtestCode,
        earned: t.earned,
        max: t.max,
        count: t.count,
        pct: t.max > 0 ? Math.round((t.earned / t.max) * 100) : 0,
      }))
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 5);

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
