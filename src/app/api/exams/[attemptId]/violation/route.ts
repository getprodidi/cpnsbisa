import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const ALLOWED_TYPES = new Set([
  "TAB_SWITCH",
  "EXIT_FULLSCREEN",
  "CAMERA_OFF",
  "CAMERA_COVERED",
]);

const MAX_VIOLATIONS = 3;

export async function POST(
  req: Request,
  context: { params: Promise<{ attemptId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rl = checkRateLimit({
    key: `exam:violation:${user.id}`,
    limit: 25,
    windowMs: 60_000,
  });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  const { attemptId } = await context.params;
  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId },
    select: {
      id: true,
      userId: true,
      status: true,
      strictMode: true,
      violationCount: true,
      violationLogJson: true,
    },
  });

  if (!attempt || attempt.userId !== user.id) {
    return NextResponse.json({ error: "Sesi ujian tidak ditemukan." }, { status: 404 });
  }

  if (attempt.status !== "IN_PROGRESS" || !attempt.strictMode) {
    return NextResponse.json({
      violationCount: attempt.violationCount,
      maxViolations: MAX_VIOLATIONS,
      autoSubmitRequired: false,
    });
  }

  const body = await req.json().catch(() => ({}));
  const rawType = typeof body?.type === "string" ? body.type.toUpperCase() : "TAB_SWITCH";
  const type = ALLOWED_TYPES.has(rawType) ? rawType : "TAB_SWITCH";
  const detail =
    typeof body?.detail === "string" ? body.detail.trim().slice(0, 140) : type;

  let logs: Array<{ type: string; detail: string; at: string }> = [];
  try {
    const parsed = JSON.parse(attempt.violationLogJson);
    if (Array.isArray(parsed)) logs = parsed;
  } catch {
    logs = [];
  }

  logs.push({ type, detail, at: new Date().toISOString() });
  if (logs.length > 12) logs = logs.slice(-12);

  // Atomic state-guarded increment ensures post-submit beacons cannot clear isProctorVerified
  const updated = await prisma.examAttempt.updateMany({
    where: {
      id: attempt.id,
      userId: user.id,
      status: "IN_PROGRESS",
      strictMode: true,
    },
    data: {
      violationCount: { increment: 1 },
      violationLogJson: JSON.stringify(logs),
      isProctorVerified: false,
    },
  });

  const latest = await prisma.examAttempt.findUnique({
    where: { id: attempt.id },
    select: { violationCount: true },
  });
  const violationCount = latest?.violationCount ?? attempt.violationCount;

  return NextResponse.json({
    violationCount,
    maxViolations: MAX_VIOLATIONS,
    autoSubmitRequired: updated.count > 0 && violationCount >= MAX_VIOLATIONS,
  });
}
