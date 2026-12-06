import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  evaluateDuelAnswers,
  loadOrderedDuelQuestions,
  parseAnswersJson,
  parseQuestionIdsJson,
} from "@/lib/duel";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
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

  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `studyroom:submit:${user.id}:${ip}`,
    limit: 20,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak pengiriman ruang mabar." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { code: rawCode } = await context.params;
  const code = normalizeDuelCode(rawCode);
  const room = await prisma.studyRoom.findUnique({ where: { code } });
  if (!room) {
    return NextResponse.json({ error: "Ruang mabar tidak ditemukan." }, { status: 404 });
  }

  const synced = await syncStudyRoomLifecycle(room.id);
  if (!synced) {
    return NextResponse.json({ error: "Ruang tidak ditemukan." }, { status: 404 });
  }

  const participant = synced.participants.find((p) => p.userId === user.id);
  if (!participant) {
    return NextResponse.json({ error: "Kamu bukan peserta di ruang ini." }, { status: 403 });
  }

  if (participant.finishedAt !== null) {
    return NextResponse.json({
      ok: true,
      score: participant.score,
      maxScore: participant.maxScore,
    });
  }

  if (synced.status !== "IN_PROGRESS" || !synced.startedAt) {
    return NextResponse.json({ error: "Sesi belum dimulai atau sudah berakhir." }, { status: 409 });
  }

  const questionIds = parseQuestionIdsJson(synced.questionIdsJson);
  const questions = await loadOrderedDuelQuestions(questionIds);
  const answers = parseAnswersJson(participant.answersJson);
  const evaluated = evaluateDuelAnswers(questions, answers);

  const elapsedSec = Math.min(
    synced.durationSec,
    Math.max(1, Math.round((Date.now() - synced.startedAt.getTime()) / 1000))
  );

  await prisma.studyRoomParticipant.updateMany({
    where: { id: participant.id, finishedAt: null },
    data: {
      score: evaluated.score,
      maxScore: evaluated.maxScore,
      correctCount: evaluated.correctCount,
      answeredCount: Object.keys(answers).length,
      elapsedSec,
      finishedAt: new Date(),
    },
  });

  await syncStudyRoomLifecycle(synced.id);

  return NextResponse.json({
    ok: true,
    score: evaluated.score,
    maxScore: evaluated.maxScore,
    correctCount: evaluated.correctCount,
    elapsedSec,
  });
}
