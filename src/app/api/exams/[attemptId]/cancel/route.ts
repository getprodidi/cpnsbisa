import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(
  _req: Request,
  context: { params: Promise<{ attemptId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rl = checkRateLimit({
    key: `exam:cancel:user:${user.id}`,
    limit: 30,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan pembatalan." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const { attemptId } = await context.params;
  const attempt = await prisma.examAttempt.findFirst({
    where: {
      id: attemptId,
      userId: user.id,
    },
    include: {
      _count: { select: { answers: true } },
    },
  });

  if (!attempt) {
    return NextResponse.json({ ok: true, deleted: false });
  }

  if (attempt.status !== "IN_PROGRESS" || !attempt.strictMode) {
    return NextResponse.json({ ok: true, deleted: false });
  }

  // Check if strict-mode questions were already disclosed (prevents free question-peeking quota bypass)
  let questionsDisclosed = false;
  try {
    const parsed = JSON.parse(attempt.violationLogJson);
    if (
      Array.isArray(parsed) &&
      parsed.some((entry: { type?: string }) => entry?.type === "QUESTIONS_DISCLOSED")
    ) {
      questionsDisclosed = true;
    }
  } catch {
    questionsDisclosed = false;
  }

  // Only delete unstarted attempt if user exited BEFORE questions were disclosed and with 0 answers/violations
  if (!questionsDisclosed && attempt._count.answers === 0 && attempt.violationCount === 0) {
    await prisma.examAttempt.delete({ where: { id: attempt.id } });
    return NextResponse.json({ ok: true, deleted: true });
  }

  // Otherwise mark it as cancelled/abandoned so it cannot be resumed, while preserving weekly quota count.
  await prisma.examAttempt.update({
    where: { id: attempt.id },
    data: {
      status: "CANCELLED",
      expiresAt: new Date(),
    },
  });

  return NextResponse.json({ ok: true, deleted: false, cancelled: true });
}
