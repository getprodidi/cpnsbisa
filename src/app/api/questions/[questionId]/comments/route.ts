import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { getQuestionLockReason } from "@/lib/question-guard";
import { sanitizeAndValidateChatBody, stripUnsafeControlChars } from "@/lib/chat-moderation";

export async function GET(
  _req: Request,
  context: { params: Promise<{ questionId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login untuk melihat diskusi soal." }, { status: 401 });
  }

  const readRate = checkRateLimit({
    key: `comment:get:user:${user.id}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!readRate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan diskusi. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(readRate.retryAfterSec) } }
    );
  }

  try {
    const { questionId } = await context.params;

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
                ? "Diskusi soal tryout baru terbuka setelah kamu mengumpulkan tryoutnya."
                : "Diskusi soal dikunci selama sesi ujian/kuis belum selesai.",
          },
          { status: 403 }
        );
      }
    }

    const comments = await prisma.questionComment.findMany({
      where: { questionId, parentId: null },
      include: {
        user: { select: { id: true, name: true, role: true } },
        upvotes: { select: { userId: true } },
        replies: {
          include: {
            user: { select: { id: true, name: true, role: true } },
            upvotes: { select: { userId: true } },
          },
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    });

    const formatted = comments.map((c) => ({
      id: c.id,
      body: c.body,
      isPinned: c.isPinned,
      createdAt: c.createdAt,
      user: c.user,
      upvoteCount: c.upvotes.length,
      upvotedByMe: c.upvotes.some((u) => u.userId === user.id),
      replies: c.replies.map((r) => ({
        id: r.id,
        body: r.body,
        createdAt: r.createdAt,
        user: r.user,
        upvoteCount: r.upvotes.length,
        upvotedByMe: r.upvotes.some((u) => u.userId === user.id),
      })),
    }));

    return NextResponse.json({ comments: formatted });
  } catch (err) {
    console.error("Get comments error:", err);
    return NextResponse.json({ error: "Gagal memuat diskusi." }, { status: 500 });
  }
}

export async function POST(
  req: Request,
  context: { params: Promise<{ questionId: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Silakan login untuk berdiskusi." }, { status: 401 });

  const rate = checkRateLimit({
    key: `comment:user:${user.id}`,
    limit: 15,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak komentar dalam waktu singkat. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const { questionId } = await context.params;
    const body = await req.json();
    const text = stripUnsafeControlChars(String(body.body || "")).trim();
    const parentId = body.parentId ? String(body.parentId).trim() : null;

    if (text.length < 3) {
      return NextResponse.json({ error: "Komentar minimal 3 karakter." }, { status: 400 });
    }
    if (text.length > 2000) {
      return NextResponse.json({ error: "Komentar maksimal 2.000 karakter." }, { status: 400 });
    }
    if (user.role !== "ADMIN") {
      // Reuse spam/phishing link moderation in 320-char windows without clipping valid long explanations
      for (let i = 0; i < text.length; i += 280) {
        const slice = text.slice(i, i + 320).trim();
        if (!slice) continue;
        const mod = sanitizeAndValidateChatBody(slice, false);
        if (!mod.ok) {
          return NextResponse.json({ error: mod.error }, { status: 400 });
        }
      }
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
                ? "Diskusi soal tryout baru terbuka setelah kamu mengumpulkan tryoutnya."
                : "Diskusi soal dikunci selama sesi ujian/kuis belum selesai.",
          },
          { status: 403 }
        );
      }
    }

    if (parentId) {
      const parent = await prisma.questionComment.findFirst({
        where: { id: parentId, questionId },
        select: { id: true },
      });
      if (!parent) {
        return NextResponse.json({ error: "Komentar induk tidak ditemukan." }, { status: 404 });
      }
    }

    const created = await prisma.questionComment.create({
      data: {
        questionId,
        userId: user.id,
        parentId,
        body: text,
      },
      include: {
        user: { select: { id: true, name: true, role: true } },
      },
    });

    return NextResponse.json({
      comment: {
        id: created.id,
        body: created.body,
        isPinned: created.isPinned,
        createdAt: created.createdAt,
        user: created.user,
        upvoteCount: 0,
        upvotedByMe: false,
        replies: [],
      },
    });
  } catch (err) {
    console.error("Create comment error:", err);
    return NextResponse.json({ error: "Gagal mengirim komentar." }, { status: 400 });
  }
}
