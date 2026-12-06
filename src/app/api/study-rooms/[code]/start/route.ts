import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { normalizeDuelCode, syncStudyRoomLifecycle } from "@/lib/study-room";

export const dynamic = "force-dynamic";

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });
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

  if (synced.status !== "WAITING") {
    return NextResponse.json(
      { error: "Sesi ruang mabar sudah berjalan atau selesai." },
      { status: 409 }
    );
  }

  await prisma.studyRoom.update({
    where: { id: synced.id },
    data: {
      status: "IN_PROGRESS",
      startedAt: new Date(),
    },
  });

  return NextResponse.json({ ok: true });
}
