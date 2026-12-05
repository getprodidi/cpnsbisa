import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  createDuelRoomForUser,
  type DuelSubtestFilter,
  getDuelRoomWithUsersByCode,
} from "@/lib/duel";

export async function POST(
  _req: Request,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `duel:rematch:user:${user.id}`,
    limit: 12,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu sering membuat rematch." }, { status: 429 });
  }

  const { code } = await context.params;
  const room = await getDuelRoomWithUsersByCode(code);
  if (!room) {
    return NextResponse.json({ error: "Room tidak ditemukan." }, { status: 404 });
  }
  if (room.hostId !== user.id && room.opponentId !== user.id) {
    return NextResponse.json({ error: "Hanya peserta duel yang bisa mengajak rematch." }, { status: 403 });
  }
  if (room.status !== "COMPLETED") {
    return NextResponse.json({ error: "Duel belum selesai." }, { status: 409 });
  }

  if (room.rematchCode) {
    return NextResponse.json({ code: room.rematchCode });
  }

  const created = await createDuelRoomForUser({
    userId: user.id,
    isAdmin: user.role === "ADMIN",
    subtestFilter: room.subtestFilter as DuelSubtestFilter,
    questionCount: room.questionCount,
    durationSec: room.durationSec,
  });

  if ("error" in created) {
    return NextResponse.json({ error: created.error }, { status: created.status });
  }

  const linked = await prisma.duelRoom.updateMany({
    where: { id: room.id, rematchCode: null },
    data: { rematchCode: created.code },
  });

  // If the rival concurrently won the rematch race, remove our unused duplicate room.
  if (linked.count === 0) {
    await prisma.duelRoom.deleteMany({
      where: { code: created.code, hostId: user.id, status: "WAITING", opponentId: null },
    }).catch(() => {});
  }

  const refreshed = await prisma.duelRoom.findUnique({
    where: { id: room.id },
    select: { rematchCode: true },
  });

  return NextResponse.json({ code: refreshed?.rematchCode ?? created.code });
}
