import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { normalizeDuelCode, syncStudyRoomLifecycle } from "@/lib/study-room";

export const dynamic = "force-dynamic";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `studyroom:start:${user.id}:${ip}`,
    limit: 15,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan memulai ruang." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { code: rawCode } = await context.params;
  const code = normalizeDuelCode(rawCode);
  const room = await prisma.studyRoom.findUnique({ where: { code } });
  if (!room) {
    return NextResponse.json({ error: "Ruang mabar tidak ditemukan." }, { status: 404 });
  }

  const synced = await syncStudyRoomLifecycle(room.id);
  if (!synced) {
    return NextResponse.json({ error: "Ruang tidak ditemukan." }, { status: 404 });
  }

  if (synced.hostId !== user.id) {
    return NextResponse.json(
      { error: "Hanya pembuat ruang (host) yang dapat memulai sesi." },
      { status: 403 }
    );
  }

  const transitioned = await prisma.studyRoom.updateMany({
    where: { id: synced.id, hostId: user.id, status: "WAITING" },
    data: { status: "IN_PROGRESS", startedAt: new Date() },
  });
  if (transitioned.count === 0) {
    return NextResponse.json(
      { error: "Sesi ruang mabar sudah berjalan atau selesai." },
      { status: 409 }
    );
  }

  return NextResponse.json({ ok: true });
}
