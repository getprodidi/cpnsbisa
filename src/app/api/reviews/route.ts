import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { parseReviewTags, sanitizeReviewTags } from "@/lib/tryout-review";

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });
  }

  const rl = checkRateLimit({
    key: `review:post:${user.id}`,
    limit: 15,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak pengiriman ulasan dalam waktu singkat. Coba lagi sebentar." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const attemptId = String(body.attemptId || "").trim();
    if (!SAFE_ID_RE.test(attemptId)) {
      return NextResponse.json({ error: "ID percobaan tidak valid." }, { status: 400 });
    }

    const ratingNum = Number(body.rating);
    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return NextResponse.json({ error: "Pilih rating bintang 1 sampai 5." }, { status: 400 });
    }

    const tags = sanitizeReviewTags(body.tags);
    const comment = String(body.comment || "").replace(/\s+/g, " ").trim().slice(0, 400);
    const allowPublic = body.allowPublic === undefined ? true : Boolean(body.allowPublic);

    const attempt = await prisma.examAttempt.findUnique({
      where: { id: attemptId },
      select: {
        id: true,
        userId: true,
        packageId: true,
        status: true,
      },
    });

    if (!attempt || attempt.userId !== user.id) {
      return NextResponse.json({ error: "Riwayat tryout tidak ditemukan." }, { status: 404 });
    }

    if (attempt.status !== "SUBMITTED") {
      return NextResponse.json(
        { error: "Ulasan hanya dapat dikirim setelah tryout selesai dikumpulkan." },
        { status: 400 }
      );
    }

    const saved = await prisma.tryoutReview.upsert({
      where: { attemptId: attempt.id },
      create: {
        attemptId: attempt.id,
        userId: user.id,
        packageId: attempt.packageId,
        rating: ratingNum,
        tagsJson: JSON.stringify(tags),
        comment,
        allowPublic,
        isApproved: false,
      },
      update: {
        rating: ratingNum,
        tagsJson: JSON.stringify(tags),
        comment,
        allowPublic,
        // Always require fresh admin moderation whenever user edits their review
        isApproved: false,
      },
      select: {
        id: true,
        attemptId: true,
        rating: true,
        tagsJson: true,
        comment: true,
        allowPublic: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({
      review: {
        id: saved.id,
        attemptId: saved.attemptId,
        rating: saved.rating,
        tags: parseReviewTags(saved.tagsJson),
        comment: saved.comment,
        allowPublic: saved.allowPublic,
        updatedAt: saved.updatedAt.toISOString(),
      },
    });
  } catch (err) {
    console.error("Save tryout review error:", err);
    return NextResponse.json({ error: "Gagal menyimpan ulasan." }, { status: 400 });
  }
}
