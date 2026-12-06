import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseAnswersJson, parseQuestionIdsJson } from "@/lib/duel";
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

  const body = await request.json();
  const questionId = typeof body?.questionId === "string" ? body.questionId : "";
  const optionId = typeof body?.optionId === "string" ? body.optionId : "";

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

  const currentAnswers = parseAnswersJson(participant.answersJson);
  currentAnswers[questionId] = optionId;

  await prisma.studyRoomParticipant.update({
    where: { id: participant.id },
    data: {
      answersJson: JSON.stringify(currentAnswers),
      answeredCount: Object.keys(currentAnswers).length,
    },
  });

  return NextResponse.json({
    ok: true,
    answeredCount: Object.keys(currentAnswers).length,
  });
}
