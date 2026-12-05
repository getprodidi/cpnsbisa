import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { getDuelRoomWithUsersByCode, normalizeDuelCode } from "@/lib/duel";

export async function POST(
  _req: Request,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `duel:start:user:${user.id}`,
    limit: 20,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan memulai duel. Tunggu sebentar." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { code } = await context.params;
  const cleanCode = normalizeDuelCode(code);
  const room = await getDuelRoomWithUsersByCode(cleanCode);

  if (!room) {
    return NextResponse.json({ error: "Room duel tidak ditemukan." }, { status: 404 });
  }
  if (room.hostId !== user.id) {
    return NextResponse.json({ error: "Hanya pembuat room yang bisa memulai duel." }, { status: 403 });
  }
  if (!room.opponentId) {
    return NextResponse.json({ error: "Tunggu lawan bergabung dulu sebelum mulai." }, { status: 409 });
  }
  if (room.status !== "WAITING") {
    return NextResponse.json({ ok: true, status: room.status });
  }

  const updated = await prisma.duelRoom.updateMany({
    where: {
      id: room.id,
      hostId: user.id,
      status: "WAITING",
      opponentId: { not: null },
    },
    data: {
      status: "COUNTDOWN",
      countdownStartAt: new Date(),
    },
  });

  if (updated.count === 0) {
    return NextResponse.json({ error: "Duel gagal dimulai. Refresh sebentar." }, { status: 409 });
  }

  return NextResponse.json({ ok: true });
}
