import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  createDuelRoomForUser,
  DUEL_COUNTS,
  DUEL_DURATIONS_SEC,
  DUEL_SUBTESTS,
  type DuelSubtestFilter,
} from "@/lib/duel";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `duel:list:user:${user.id}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan riwayat duel. Coba sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const rooms = await prisma.duelRoom.findMany({
    where: {
      OR: [{ hostId: user.id }, { opponentId: user.id }],
    },
    include: {
      host: { select: { id: true, name: true } },
      opponent: { select: { id: true, name: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 15,
  });

  const completed = rooms.filter((r) => r.status === "COMPLETED");
  const wins = completed.filter((r) => r.winnerId === user.id).length;
  const draws = completed.filter((r) => r.winnerId === "DRAW").length;
  const losses = completed.length - wins - draws;

  return NextResponse.json({
    stats: { totalCompleted: completed.length, wins, draws, losses },
    rooms: rooms.map((r) => ({
      code: r.code,
      status: r.status,
      subtestFilter: r.subtestFilter,
      questionCount: r.questionCount,
      durationSec: r.durationSec,
      hostId: r.hostId,
      hostName: r.host.name,
      opponentName: r.opponent?.name ?? null,
      hostScore: r.hostScore,
      opponentScore: r.opponentScore,
      winnerId: r.winnerId,
      createdAt: r.createdAt.toISOString(),
    })),
  });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `duel:create:user:${user.id}`,
    limit: 15,
    windowMs: 10 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu sering membuat room duel. Tunggu sebentar ya." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const subtestRaw = typeof body.subtestFilter === "string" ? body.subtestFilter.toUpperCase() : "ALL";
    const subtestFilter: DuelSubtestFilter = (DUEL_SUBTESTS as readonly string[]).includes(subtestRaw)
      ? (subtestRaw as DuelSubtestFilter)
      : "ALL";

    const rawCount = Number(body.questionCount);
    const questionCount = (DUEL_COUNTS as readonly number[]).includes(rawCount) ? rawCount : 10;

    const rawDuration = Number(body.durationSec);
    const durationSec = (DUEL_DURATIONS_SEC as readonly number[]).includes(rawDuration)
      ? rawDuration
      : 300;

    const result = await createDuelRoomForUser({
      userId: user.id,
      isAdmin: user.role === "ADMIN",
      subtestFilter,
      questionCount,
      durationSec,
    });

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({ code: result.code }, { status: 201 });
  } catch (err) {
    console.error("[api/duels] POST error:", err);
    return NextResponse.json({ error: "Gagal membuat room duel." }, { status: 500 });
  }
}
