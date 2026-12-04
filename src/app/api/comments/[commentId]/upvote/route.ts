import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(
  _req: Request,
  context: { params: Promise<{ commentId: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rate = checkRateLimit({
    key: `upvote:user:${user.id}`,
    limit: 40,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu cepat menekan upvote. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const { commentId } = await context.params;
    const comment = await prisma.questionComment.findUnique({
      where: { id: commentId },
      select: { id: true },
    });
    if (!comment) {
      return NextResponse.json({ error: "Komentar tidak ditemukan." }, { status: 404 });
    }

    const existing = await prisma.commentUpvote.findUnique({
      where: { commentId_userId: { commentId, userId: user.id } },
    });

    if (existing) {
      await prisma.commentUpvote.deleteMany({
        where: { commentId, userId: user.id },
      });
    } else {
      try {
        await prisma.commentUpvote.create({ data: { commentId, userId: user.id } });
      } catch (e) {
        if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")) {
          throw e;
        }
      }
    }

    const count = await prisma.commentUpvote.count({ where: { commentId } });
    return NextResponse.json({ upvoted: !existing, upvoteCount: count });
  } catch (err) {
    console.error("Upvote error:", err);
    return NextResponse.json({ error: "Gagal memproses upvote." }, { status: 400 });
  }
}
