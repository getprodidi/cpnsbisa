import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseAnswersJson, parseQuestionIdsJson, runDuelUserSerialized } from "@/lib/duel";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";
import { normalizeDuelCode, syncStudyRoomLifecycle } from "@/lib/study-room";

export const dynamic = "force-dynamic";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });
  }

  const ip = getRateLimitIp(request);
  const rate = checkRateLimit({
    key: `studyroom:answer:${user.id}:${ip}`,
    limit: 120,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak perubahan jawaban per menit." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.json();
    body = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch {
    return NextResponse.json({ error: "Format permintaan jawaban tidak valid." }, { status: 400 });
  }

  const { code: rawCode } = await context.params;
  const code = normalizeDuelCode(rawCode);
  const room = await prisma.studyRoom.findUnique({ where: { code } });
  if (!room) {
    return NextResponse.json({ error: "Ruang mabar tidak ditemukan." }, { status: 404 });
  }

  const synced = await syncStudyRoomLifecycle(room.id);
  if (!synced || synced.status !== "IN_PROGRESS") {
    return NextResponse.json({ error: "Sesi sudah selesai atau belum dimulai." }, { status: 409 });
  }

  const participant = synced.participants.find((p) => p.userId === user.id);
  if (!participant) {
    return NextResponse.json({ error: "Kamu bukan peserta di ruang ini." }, { status: 403 });
  }
  if (participant.finishedAt !== null) {
    return NextResponse.json({ error: "Jawabanmu sudah dikumpulkan." }, { status: 409 });
  }

  const questionId =
    typeof body.questionId === "string" && body.questionId.length <= 64 ? body.questionId : "";
  const optionId =
    typeof body.optionId === "string" && body.optionId.length <= 64 ? body.optionId : "";

  const allowedQuestionIds = new Set(parseQuestionIdsJson(synced.questionIdsJson));
  if (!allowedQuestionIds.has(questionId) || !optionId) {
    return NextResponse.json({ error: "Soal atau opsi jawaban tidak valid." }, { status: 400 });
  }

  const optionRow = await prisma.option.findFirst({
    where: { id: optionId, questionId },
    select: { id: true },
  });
  if (!optionRow) {
    return NextResponse.json({ error: "Opsi jawaban tidak cocok dengan soal." }, { status: 400 });
  }

  return runDuelUserSerialized(`sr:${code}`, user.id, async () => {
    const latestParticipant = await prisma.studyRoomParticipant.findUnique({
      where: { id: participant.id },
      select: { id: true, answersJson: true, finishedAt: true },
    });
    if (!latestParticipant || latestParticipant.finishedAt !== null) {
      return NextResponse.json({ error: "Jawabanmu sudah dikumpulkan." }, { status: 409 });
    }

    const currentAnswers = parseAnswersJson(latestParticipant.answersJson);
    currentAnswers[questionId] = optionId;

    const updated = await prisma.studyRoomParticipant.updateMany({
      where: { id: latestParticipant.id, finishedAt: null },
      data: {
        answersJson: JSON.stringify(currentAnswers),
        answeredCount: Object.keys(currentAnswers).length,
      },
    });
    if (updated.count === 0) {
      return NextResponse.json({ error: "Jawabanmu sudah dikumpulkan." }, { status: 409 });
    }

    return NextResponse.json({
      ok: true,
      answeredCount: Object.keys(currentAnswers).length,
    });
  });
}
