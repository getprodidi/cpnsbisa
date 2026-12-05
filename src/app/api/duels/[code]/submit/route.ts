import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { getTodayWibIso } from "@/lib/daily-quiz";
import {
  buildDuelStateDto,
  evaluateDuelAnswers,
  getDuelRoomWithUsersByCode,
  loadOrderedDuelQuestions,
  parseAnswersJson,
  parseQuestionIdsJson,
  reconcileDuelRoom,
  runDuelUserSerialized,
} from "@/lib/duel";

export async function POST(
  req: Request,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `duel:submit:user:${user.id}`,
    limit: 20,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan submit duel. Tunggu sebentar." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { code } = await context.params;
  const body = await req.json().catch(() => ({}));
  const submittedMap =
    body && typeof body.answers === "object" && body.answers !== null && !Array.isArray(body.answers)
      ? body.answers
      : {};

  try {
    return await runDuelUserSerialized(code, user.id, async () => {
      const rawRoom = await getDuelRoomWithUsersByCode(code);
      if (!rawRoom) {
        return NextResponse.json({ error: "Room duel tidak ditemukan." }, { status: 404 });
      }

      let room = await reconcileDuelRoom(rawRoom);
      const isHost = room.hostId === user.id;
      const isOpponent = room.opponentId === user.id;
      if (!isHost && !isOpponent) {
        return NextResponse.json({ error: "Kamu bukan peserta duel ini." }, { status: 403 });
      }

      if (
        room.status === "COMPLETED" ||
        (isHost && room.hostFinishedAt) ||
        (isOpponent && room.opponentFinishedAt)
      ) {
        const dto = await buildDuelStateDto(room, user.id, user.role === "ADMIN");
        return NextResponse.json(dto);
      }

      if (room.status !== "IN_PROGRESS") {
        return NextResponse.json({ error: "Duel belum dimulai." }, { status: 409 });
      }

      const questionIds = parseQuestionIdsJson(room.questionIdsJson);
      const questions = await loadOrderedDuelQuestions(questionIds);
      const validOptionSetByQuestion = new Map(
        questions.map((q) => [q.id, new Set(q.options.map((o) => o.id))])
      );

      const existing = parseAnswersJson(isHost ? room.hostAnswersJson : room.opponentAnswersJson);
      const merged: Record<string, string> = { ...existing };

      for (const [qId, optId] of Object.entries(submittedMap)) {
        if (
          typeof optId === "string" &&
          validOptionSetByQuestion.get(qId)?.has(optId)
        ) {
          merged[qId] = optId;
        }
      }

      const answeredCount = questionIds.filter((qId) => Boolean(merged[qId])).length;
      const evaluation = evaluateDuelAnswers(questions, merged);
      const now = new Date();
      const startMs = room.startedAt?.getTime() ?? now.getTime();
      const elapsedSec = Math.min(
        room.durationSec,
        Math.max(1, Math.round((now.getTime() - startMs) / 1000))
      );

      const updateRes = await prisma.duelRoom.updateMany({
        where: {
          id: room.id,
          status: "IN_PROGRESS",
          ...(isHost ? { hostFinishedAt: null } : { opponentFinishedAt: null }),
        },
        data: isHost
          ? {
              hostAnswersJson: JSON.stringify(merged),
              hostAnsweredCount: answeredCount,
              hostScore: evaluation.score,
              hostMaxScore: evaluation.maxScore,
              hostCorrectCount: evaluation.correctCount,
              hostFinishedAt: now,
              hostElapsedSec: elapsedSec,
            }
          : {
              opponentAnswersJson: JSON.stringify(merged),
              opponentAnsweredCount: answeredCount,
              opponentScore: evaluation.score,
              opponentMaxScore: evaluation.maxScore,
              opponentCorrectCount: evaluation.correctCount,
              opponentFinishedAt: now,
              opponentElapsedSec: elapsedSec,
            },
      });

      if (updateRes.count > 0 && answeredCount > 0) {
        const todayIso = getTodayWibIso();
        await prisma.studyActivity.upsert({
          where: { userId_activityDate: { userId: user.id, activityDate: todayIso } },
          update: {
            questionsAnswered: { increment: answeredCount },
            minutesStudied: { increment: Math.max(1, Math.ceil(elapsedSec / 60)) },
          },
          create: {
            userId: user.id,
            activityDate: todayIso,
            questionsAnswered: answeredCount,
            minutesStudied: Math.max(1, Math.ceil(elapsedSec / 60)),
          },
        });
      }

      const refreshed = await getDuelRoomWithUsersByCode(room.code);
      if (refreshed) {
        room = await reconcileDuelRoom(refreshed);
      }

      const dto = await buildDuelStateDto(room, user.id, user.role === "ADMIN");
      return NextResponse.json(dto);
    });
  } catch (err) {
    console.error("[api/duels/submit] POST error:", err);
    return NextResponse.json({ error: "Gagal mengirim hasil duel." }, { status: 500 });
  }
}
