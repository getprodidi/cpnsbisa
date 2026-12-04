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
    key: `duel:join:user:${user.id}`,
    limit: 30,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu sering mencoba gabung room. Coba lagi sebentar." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { code } = await context.params;
  const cleanCode = normalizeDuelCode(code);
  const room = await getDuelRoomWithUsersByCode(cleanCode);

  if (!room) {
    return NextResponse.json({ error: "Kode room tidak ditemukan." }, { status: 404 });
  }
  if (room.hostId === user.id || room.opponentId === user.id) {
    return NextResponse.json({ ok: true, alreadyParticipant: true });
  }
  if (room.status !== "WAITING") {
    return NextResponse.json(
      { error: "Duel sudah dimulai atau sudah berakhir." },
      { status: 409 }
    );
  }
  if (room.opponentId) {
    return NextResponse.json(
      { error: "Room sudah penuh (2 pemain sudah terisi)." },
      { status: 409 }
    );
  }

  const updated = await prisma.duelRoom.updateMany({
    where: {
      id: room.id,
      status: "WAITING",
      opponentId: null,
    },
    data: {
      opponentId: user.id,
    },
  });

  if (updated.count === 0) {
    return NextResponse.json(
      { error: "Room baru saja diisi peserta lain atau sudah dimulai." },
      { status: 409 }
    );
  }

  return NextResponse.json({ ok: true });
}
