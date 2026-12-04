import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { getTodayWibIso } from "@/lib/daily-quiz";

export async function POST(
  _req: Request,
  context: { params: Promise<{ materialId: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rate = checkRateLimit({
    key: `mat-prog:user:${user.id}`,
    limit: 30,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan progres materi. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { materialId } = await context.params;
  const material = await prisma.studyMaterial.findUnique({ where: { id: materialId } });
  if (!material || (!material.isPublished && user.role !== "ADMIN")) {
    return NextResponse.json({ error: "Materi tidak ditemukan." }, { status: 404 });
  }

  const existing = await prisma.userMaterialProgress.findUnique({
    where: { userId_materialId: { userId: user.id, materialId } },
  });

  if (existing) {
    await prisma.userMaterialProgress.deleteMany({
      where: { userId: user.id, materialId },
    });
    return NextResponse.json({ completed: false });
  }

  try {
    await prisma.userMaterialProgress.create({
      data: { userId: user.id, materialId, isCompleted: true },
    });
  } catch (e) {
    if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")) {
      throw e;
    }
  }

  // Only award minutesStudied once per 24h per material to prevent toggle-farming
  const creditGate = checkRateLimit({
    key: `mat-credit:${user.id}:${materialId}`,
    limit: 1,
    windowMs: 24 * 60 * 60 * 1000,
  });
  if (creditGate.allowed) {
    const today = getTodayWibIso();
    await prisma.studyActivity.upsert({
      where: { userId_activityDate: { userId: user.id, activityDate: today } },
      update: { minutesStudied: { increment: material.estimatedReadMin } },
      create: {
        userId: user.id,
        activityDate: today,
        questionsAnswered: 0,
        minutesStudied: material.estimatedReadMin,
      },
    });
  }

  return NextResponse.json({ completed: true });
}
