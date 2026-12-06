import { Prisma } from "@prisma/client";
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
    return NextResponse.json({ error: "Silakan masuk untuk bergabung ke ruang mabar." }, { status: 401 });
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `studyroom:join:${user.id}:${ip}`,
    limit: 20,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan bergabung ruang. Coba lagi sebentar." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { code: rawCode } = await context.params;
  const code = normalizeDuelCode(rawCode);
  if (!code) {
    return NextResponse.json({ error: "Kode ruang tidak valid." }, { status: 400 });
  }

  const existing = await prisma.studyRoom.findUnique({
    where: { code },
    select: { id: true },
  });
  if (!existing) {
    return NextResponse.json({ error: "Kode ruang mabar tidak ditemukan." }, { status: 404 });
  }

  const synced = await syncStudyRoomLifecycle(existing.id);
  if (!synced) {
    return NextResponse.json({ error: "Ruang mabar tidak tersedia." }, { status: 404 });
  }

  try {
    const outcome = await prisma.$transaction(async (tx) => {
      const freshRoom = await tx.studyRoom.findUnique({
        where: { id: synced.id },
        include: { participants: { select: { userId: true } } },
      });
      if (!freshRoom) return { status: 404 as const, error: "Ruang mabar tidak tersedia." };

      if (freshRoom.participants.some((p) => p.userId === user.id)) {
        return { status: 200 as const, code: freshRoom.code };
      }
      if (freshRoom.status !== "WAITING") {
        return {
          status: 409 as const,
          error: "Ruang ini sudah dimulai atau selesai, sehingga tidak dapat dimasuki peserta baru.",
        };
      }
      if (freshRoom.participants.length >= freshRoom.maxParticipants) {
        return {
          status: 409 as const,
          error: `Ruang sudah penuh (maksimal ${freshRoom.maxParticipants} peserta).`,
        };
      }

      await tx.studyRoomParticipant.create({
        data: { roomId: freshRoom.id, userId: user.id },
      });
      return { status: 200 as const, code: freshRoom.code };
    });

    if (outcome.status !== 200) {
      return NextResponse.json({ error: outcome.error }, { status: outcome.status });
    }
    return NextResponse.json({ ok: true, code: outcome.code });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return NextResponse.json({ ok: true, code: synced.code });
    }
    return NextResponse.json({ error: "Gagal bergabung ke ruang mabar." }, { status: 500 });
  }
}
