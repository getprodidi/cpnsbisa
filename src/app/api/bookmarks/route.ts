import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { getQuestionLockReason } from "@/lib/question-guard";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rate = checkRateLimit({
    key: `bookmark:user:${user.id}`,
    limit: 40,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan bookmark. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const questionId = String(body.questionId || "").trim();
    const note = body.note !== undefined ? String(body.note).trim().slice(0, 500) : undefined;
    if (!questionId) {
      return NextResponse.json({ error: "questionId wajib diisi." }, { status: 400 });
    }

    const question = await prisma.question.findUnique({
      where: { id: questionId },
      select: { id: true, packageId: true, package: { select: { isPublished: true } } },
    });
    if (!question || (!question.package.isPublished && user.role !== "ADMIN")) {
      return NextResponse.json({ error: "Soal tidak ditemukan." }, { status: 404 });
    }

    if (user.role !== "ADMIN") {
      const lockReason = await getQuestionLockReason(user.id, question.id, question.packageId);
      if (lockReason) {
        return NextResponse.json(
          {
            error:
              lockReason === "UNSUBMITTED_EXAM"
                ? "Soal tryout bisa di-bookmark setelah kamu mengumpulkan tryoutnya."
                : "Soal yang sedang diujikan belum bisa di-bookmark. Selesaikan sesi ujian/kuis dulu ya.",
          },
          { status: 403 }
        );
      }
    }

    const existing = await prisma.questionBookmark.findUnique({
      where: { userId_questionId: { userId: user.id, questionId } },
    });

    if (existing && note === undefined) {
      await prisma.questionBookmark.delete({ where: { id: existing.id } });
      return NextResponse.json({ bookmarked: false });
    }

    const saved = await prisma.questionBookmark.upsert({
      where: { userId_questionId: { userId: user.id, questionId } },
      update: { note: note ?? existing?.note ?? null },
      create: { userId: user.id, questionId, note: note ?? null },
    });

    return NextResponse.json({ bookmarked: true, bookmark: saved });
  } catch (err) {
    console.error("Bookmark error:", err);
    return NextResponse.json({ error: "Gagal menyimpan bookmark." }, { status: 400 });
  }
}
