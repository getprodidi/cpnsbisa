import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { getQuestionLockReason } from "@/lib/question-guard";
import { checkModerationPolicy, stripUnsafeControlChars } from "@/lib/chat-moderation";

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
        _count: { select: { upvotes: true } },
        upvotes: { where: { userId: user.id }, select: { userId: true } },
        replies: {
          include: {
            user: { select: { id: true, name: true, role: true } },
            _count: { select: { upvotes: true } },
            upvotes: { where: { userId: user.id }, select: { userId: true } },
          },
          orderBy: { createdAt: "asc" },
          take: 50,
        },
      },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
      take: 100,
    });

    const formatted = comments.map((c) => ({
      id: c.id,
      body: c.body,
      isPinned: c.isPinned,
      createdAt: c.createdAt,
      user: c.user,
      upvoteCount: c._count.upvotes,
      upvotedByMe: c.upvotes.length > 0,
      replies: c.replies.map((r) => ({
        id: r.id,
        body: r.body,
        createdAt: r.createdAt,
        user: r.user,
        upvoteCount: r._count.upvotes,
        upvotedByMe: r.upvotes.length > 0,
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

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { chatMutedUntil: true },
  });
  if (dbUser?.chatMutedUntil && dbUser.chatMutedUntil.getTime() > Date.now()) {
    return NextResponse.json(
      { error: "Akun kamu sedang dibatasi mengirim komentar sementara oleh Admin." },
      { status: 403 }
    );
  }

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
      const mod = checkModerationPolicy(text, false);
      if (!mod.ok) {
        return NextResponse.json({ error: mod.error }, { status: 400 });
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
        select: { id: true, parentId: true },
      });
      if (!parent) {
        return NextResponse.json({ error: "Komentar induk tidak ditemukan." }, { status: 404 });
      }
      if (parent.parentId) {
        return NextResponse.json(
          { error: "Balasan hanya dapat ditujukan ke komentar utama." },
          { status: 400 }
        );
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
