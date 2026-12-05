import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  buildDuelStateDto,
  getDuelRoomWithUsersByCode,
  normalizeDuelCode,
  reconcileDuelRoom,
} from "@/lib/duel";

export async function GET(
  _req: Request,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `duel:get:user:${user.id}`,
    limit: 90,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak polling room duel." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { code } = await context.params;
  const rawRoom = await getDuelRoomWithUsersByCode(code);
  if (!rawRoom) {
    return NextResponse.json({ error: "Room duel tidak ditemukan." }, { status: 404 });
  }

  const room = await reconcileDuelRoom(rawRoom);
  const dto = await buildDuelStateDto(room, user.id, user.role === "ADMIN");
  return NextResponse.json(dto);
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `duel:del:user:${user.id}`,
    limit: 20,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan pembatalan room." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { code } = await context.params;
  const cleanCode = normalizeDuelCode(code);
  const res = await prisma.duelRoom.updateMany({
    where: {
      code: cleanCode,
      hostId: user.id,
      status: "WAITING",
    },
    data: { status: "CANCELLED" },
  });

  if (res.count === 0) {
    return NextResponse.json(
      { error: "Room tidak dapat dibatalkan (mungkin sudah dimulai atau bukan milikmu)." },
      { status: 409 }
    );
  }

  return NextResponse.json({ ok: true });
}
