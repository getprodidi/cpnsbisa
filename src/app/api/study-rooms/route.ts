import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  DUEL_SUBTESTS,
  STUDY_ROOM_CAPACITIES,
  STUDY_ROOM_COUNTS,
  STUDY_ROOM_DURATIONS,
  createStudyRoom,
  type DuelSubtestFilter,
} from "@/lib/study-room";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk untuk melihat ruang mabar." }, { status: 401 });
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `studyroom:list:${user.id}:${ip}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan daftar ruang." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const entries = await prisma.studyRoomParticipant.findMany({
    where: { userId: user.id },
    include: {
      room: {
        include: {
          host: { select: { name: true } },
          _count: { select: { participants: true } },
        },
      },
    },
    orderBy: { joinedAt: "desc" },
    take: 20,
  });

  return NextResponse.json({
    rooms: entries.map((e) => ({
      code: e.room.code,
      title: e.room.title,
      status: e.room.status,
      subtestFilter: e.room.subtestFilter,
      questionCount: e.room.questionCount,
      durationSec: e.room.durationSec,
      maxParticipants: e.room.maxParticipants,
      participantCount: e.room._count.participants,
      hostName: e.room.host.name,
      isHost: e.room.hostId === user.id,
      myScore: e.score,
      maxScore: e.maxScore || e.room.questionCount * 5,
      finished: e.finishedAt !== null,
      createdAtIso: e.room.createdAt.toISOString(),
    })),
  });
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk untuk membuat ruang mabar." }, { status: 401 });
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `studyroom:create:${user.id}:${ip}`,
    limit: 12,
    windowMs: 10 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak ruang dibuat. Tunggu beberapa menit sebelum membuat lagi." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const title = typeof body?.title === "string" ? body.title.trim() : "Ruang Mabar CPNS 2026";
    const subtestFilter = DUEL_SUBTESTS.includes(body?.subtestFilter)
      ? (body.subtestFilter as DuelSubtestFilter)
      : "ALL";
    const questionCount = STUDY_ROOM_COUNTS.includes(body?.questionCount)
      ? Number(body.questionCount)
      : 15;
    const durationSec = STUDY_ROOM_DURATIONS.includes(body?.durationSec)
      ? Number(body.durationSec)
      : 600;
    const maxParticipants = STUDY_ROOM_CAPACITIES.includes(body?.maxParticipants)
      ? Number(body.maxParticipants)
      : 10;

    const room = await createStudyRoom({
      hostId: user.id,
      isAdmin: user.role === "ADMIN",
      title,
      subtestFilter,
      questionCount,
      durationSec,
      maxParticipants,
    });

    return NextResponse.json({ code: room.code, id: room.id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal membuat ruang belajar grup." },
      { status: 400 }
    );
  }
}
