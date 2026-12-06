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
    return NextResponse.json({ error: "Silakan masuk untuk bergabung ke ruang mabar." }, { status: 401 });
  }

  const { code: rawCode } = await context.params;
  const code = normalizeDuelCode(rawCode);
  const existing = await prisma.studyRoom.findUnique({
    where: { code },
    include: { participants: true },
  });

  if (!existing) {
    return NextResponse.json({ error: "Kode ruang mabar tidak ditemukan." }, { status: 404 });
  }

  const synced = await syncStudyRoomLifecycle(existing.id);
  if (!synced) {
    return NextResponse.json({ error: "Ruang mabar tidak tersedia." }, { status: 404 });
  }

  const alreadyJoined = synced.participants.some((p) => p.userId === user.id);
  if (alreadyJoined) {
    return NextResponse.json({ ok: true, code: synced.code });
  }

  if (synced.status !== "WAITING") {
    return NextResponse.json(
      { error: "Ruang ini sudah dimulai atau selesai, sehingga tidak dapat dimasuki peserta baru." },
      { status: 409 }
    );
  }

  if (synced.participants.length >= synced.maxParticipants) {
    return NextResponse.json(
      { error: `Ruang sudah penuh (maksimal ${synced.maxParticipants} peserta).` },
      { status: 409 }
    );
  }

  await prisma.studyRoomParticipant.create({
    data: {
      roomId: synced.id,
      userId: user.id,
    },
  });

  return NextResponse.json({ ok: true, code: synced.code });
}
