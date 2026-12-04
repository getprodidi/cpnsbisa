import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  getDuelRoomWithUsersByCode,
  parseAnswersJson,
  parseQuestionIdsJson,
  reconcileDuelRoom,
} from "@/lib/duel";

const answerQueueStore = globalThis as unknown as {
  __cpnsDuelAnswerQueues?: Map<string, Promise<void>>;
};

function getAnswerQueueMap(): Map<string, Promise<void>> {
  if (!answerQueueStore.__cpnsDuelAnswerQueues) {
    answerQueueStore.__cpnsDuelAnswerQueues = new Map();
  }
  return answerQueueStore.__cpnsDuelAnswerQueues;
}

async function runSerialized<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const map = getAnswerQueueMap();
  const prev = map.get(key) ?? Promise.resolve();
  let release!: () => void;
  const current = new Promise<void>((resolve) => {
    release = resolve;
  });
  const chained = prev.then(() => current);
  map.set(key, chained);

  await prev;
  try {
    return await fn();
  } finally {
    release();
    if (map.get(key) === chained) {
      map.delete(key);
    }
  }
}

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
    const queueKey = `${code.toUpperCase()}:${user.id}`;
    return await runSerialized(queueKey, async () => {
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

      await prisma.duelRoom.update({
        where: { id: room.id },
        data: isHost
          ? { hostAnswersJson: serialized, hostAnsweredCount: answeredCount }
          : { opponentAnswersJson: serialized, opponentAnsweredCount: answeredCount },
      });

      return NextResponse.json({ ok: true, answeredCount });
    });
  } catch (err) {
    console.error("[api/duels/answer] PATCH error:", err);
    return NextResponse.json({ error: "Gagal menyimpan jawaban." }, { status: 500 });
  }
}
