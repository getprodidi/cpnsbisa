import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { getCurrentWeeklyAkbarWindow } from "@/lib/tryout-akbar";

const STRICT_MODE_WEEKLY_LIMIT = 3;

const examStartLocks = globalThis as unknown as {
  __cpnsExamStartLocks?: Set<string>;
};

function getStartLockSet(): Set<string> {
  if (!examStartLocks.__cpnsExamStartLocks) {
    examStartLocks.__cpnsExamStartLocks = new Set();
  }
  return examStartLocks.__cpnsExamStartLocks;
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `exam:start:user:${user.id}`,
    limit: 15,
    windowMs: 10 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu sering memulai sesi tryout baru. Coba lagi beberapa menit lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const packageId = String(body.packageId || "");
    const forceNew = Boolean(body.forceNew);
    const requestedStrictMode = Boolean(body.strictMode);
    const requestedNetraDuration = Boolean(body.extendedDurationNetra);

    const pkg = await prisma.examPackage.findUnique({
      where: { id: packageId },
      include: { _count: { select: { questions: true } } },
    });

    if (!pkg || !pkg.isPublished || pkg._count.questions === 0) {
      return NextResponse.json({ error: "Paket tryout tidak ditemukan atau belum memiliki soal." }, { status: 404 });
    }

    const strictMode = requestedStrictMode && pkg.type === "SKD";

    const lockKey = `${user.id}:${pkg.id}`;
    const locks = getStartLockSet();
    if (locks.has(lockKey)) {
      return NextResponse.json(
        { error: "Sesi tryout sedang disiapkan. Tunggu sebentar." },
        { status: 409 }
      );
    }
    locks.add(lockKey);

    try {
      // Standard mode may resume an existing open standard attempt;
      // Strict BKN mode NEVER resumes an exited/abandoned session.
      if (!forceNew && !strictMode) {
        const existingOpen = await prisma.examAttempt.findFirst({
          where: {
            userId: user.id,
            packageId: pkg.id,
            status: "IN_PROGRESS",
            strictMode: false,
            expiresAt: { gt: new Date() },
          },
          orderBy: { startedAt: "desc" },
        });
        if (existingOpen) {
          return NextResponse.json({ attemptId: existingOpen.id, resumed: true });
        }
      }

      // Enforce 3 attempts per week (Mon-Sun WIB) per SKD package for Mode Ujian Ketat BKN
      if (strictMode) {
        const weekly = getCurrentWeeklyAkbarWindow();
        const usedStrictThisWeek = await prisma.examAttempt.count({
          where: {
            userId: user.id,
            packageId: pkg.id,
            strictMode: true,
            startedAt: {
              gte: weekly.startUtc,
              lte: weekly.endUtc,
            },
          },
        });
        if (usedStrictThisWeek >= STRICT_MODE_WEEKLY_LIMIT) {
          return NextResponse.json(
            {
              error: `Kuota Mode Ujian Ketat BKN untuk paket ini (${usedStrictThisWeek}/${STRICT_MODE_WEEKLY_LIMIT} minggu ini) sudah habis. Reset otomatis Senin pukul 00.00 WIB, atau coba paket SKD lain / Mode Standar!`,
              strictRemaining: 0,
              strictLimit: STRICT_MODE_WEEKLY_LIMIT,
            },
            { status: 429 }
          );
        }
      }

      const prevCount = await prisma.examAttempt.count({
        where: { userId: user.id, packageId: pkg.id },
      });

      const startedAt = new Date();
      // KepmenPANRB 674/2026 Bagian F.2.b (SKD: 100 -> 130 mnt) & Bagian G.3.b (SKB: 90 -> 120 mnt)
      let effectiveDurationMinutes = pkg.durationMinutes;
      if (requestedNetraDuration && !strictMode) {
        if (pkg.type === "SKD" && pkg.durationMinutes === 100) {
          effectiveDurationMinutes = 130;
        } else if (pkg.type === "SKB" && pkg.durationMinutes === 90) {
          effectiveDurationMinutes = 120;
        }
      }
      const expiresAt = new Date(startedAt.getTime() + effectiveDurationMinutes * 60 * 1000);

      const attempt = await prisma.examAttempt.create({
        data: {
          userId: user.id,
          packageId: pkg.id,
          attemptNumber: prevCount + 1,
          startedAt,
          expiresAt,
          status: "IN_PROGRESS",
          strictMode,
        },
      });

      return NextResponse.json({ attemptId: attempt.id, resumed: false });
    } finally {
      locks.delete(lockKey);
    }
  } catch (err) {
    console.error("Start exam error:", err);
    return NextResponse.json({ error: "Gagal memulai simulasi ujian." }, { status: 500 });
  }
}
