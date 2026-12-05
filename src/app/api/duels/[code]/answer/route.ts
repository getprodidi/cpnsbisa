import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  getDuelRoomWithUsersByCode,
  parseAnswersJson,
  parseQuestionIdsJson,
  reconcileDuelRoom,
  runDuelUserSerialized,
} from "@/lib/duel";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `duel:ans:user:${user.id}`,
    limit: 120,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu cepat mengirim jawaban." }, { status: 429 });
  }

  const { code } = await context.params;
  let body: { questionId?: unknown; optionId?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const questionId = typeof body.questionId === "string" ? body.questionId : "";
  const optionId = typeof body.optionId === "string" ? body.optionId : "";

  try {
    return await runDuelUserSerialized(code, user.id, async () => {
      const rawRoom = await getDuelRoomWithUsersByCode(code);
      if (!rawRoom) {
        return NextResponse.json({ error: "Room tidak ditemukan." }, { status: 404 });
      }

      const room = await reconcileDuelRoom(rawRoom);
      const isHost = room.hostId === user.id;
      const isOpponent = room.opponentId === user.id;

      if (!isHost && !isOpponent) {
        return NextResponse.json({ error: "Bukan peserta duel ini." }, { status: 403 });
      }
      if (room.status !== "IN_PROGRESS") {
        return NextResponse.json({ error: "Duel sedang tidak berjalan." }, { status: 409 });
      }
      if ((isHost && room.hostFinishedAt) || (isOpponent && room.opponentFinishedAt)) {
        return NextResponse.json({ error: "Kamu sudah mengumpulkan jawaban." }, { status: 409 });
      }

      const validQuestionIds = parseQuestionIdsJson(room.questionIdsJson);
      if (!validQuestionIds.includes(questionId)) {
        return NextResponse.json(
          { error: "Soal tidak termasuk dalam room duel ini." },
          { status: 400 }
        );
      }

      const opt = await prisma.option.findFirst({
        where: { id: optionId, questionId },
        select: { id: true },
      });
      if (!opt) {
        return NextResponse.json({ error: "Pilihan jawaban tidak valid." }, { status: 400 });
      }

      const currentAnswers = parseAnswersJson(
        isHost ? room.hostAnswersJson : room.opponentAnswersJson
      );
      currentAnswers[questionId] = optionId;
      const answeredCount = validQuestionIds.filter((qId) => Boolean(currentAnswers[qId])).length;
      const serialized = JSON.stringify(currentAnswers);

      const updated = await prisma.duelRoom.updateMany({
        where: {
          id: room.id,
          status: "IN_PROGRESS",
          ...(isHost ? { hostFinishedAt: null } : { opponentFinishedAt: null }),
        },
        data: isHost
          ? { hostAnswersJson: serialized, hostAnsweredCount: answeredCount }
          : { opponentAnswersJson: serialized, opponentAnsweredCount: answeredCount },
      });

      if (updated.count === 0) {
        return NextResponse.json({ error: "Duel sudah selesai atau jawaban sudah dikumpulkan." }, { status: 409 });
      }

      return NextResponse.json({ ok: true, answeredCount });
    });
  } catch (err) {
    console.error("[api/duels/answer] PATCH error:", err);
    return NextResponse.json({ error: "Gagal menyimpan jawaban." }, { status: 500 });
  }
}
