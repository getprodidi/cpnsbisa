import { prisma } from "./prisma";
import { getLockedQuestionFilters } from "./question-guard";
import {
  DUEL_SUBTESTS,
  DUEL_SUBTEST_LABELS,
  evaluateDuelAnswers,
  generateDuelCode,
  loadOrderedDuelQuestions,
  normalizeDuelCode,
  parseAnswersJson,
  parseQuestionIdsJson,
  pickDuelQuestionIds,
  type DuelSubtestFilter,
} from "./duel";

export { DUEL_SUBTESTS, DUEL_SUBTEST_LABELS, normalizeDuelCode, type DuelSubtestFilter };

export const STUDY_ROOM_COUNTS = [10, 15, 20, 30] as const;
export const STUDY_ROOM_DURATIONS = [300, 600, 900, 1200] as const;
export const STUDY_ROOM_CAPACITIES = [5, 10, 15, 20] as const;

export async function generateUniqueStudyRoomCode(): Promise<string> {
  for (let attempt = 0; attempt < 8; attempt++) {
    const code = `G${generateDuelCode(5)}`;
    const existing = await prisma.studyRoom.findUnique({
      where: { code },
      select: { id: true },
    });
    if (!existing) return code;
  }
  return `G${generateDuelCode(7)}`;
}

export async function createStudyRoom(params: {
  hostId: string;
  isAdmin: boolean;
  title: string;
  subtestFilter: DuelSubtestFilter;
  questionCount: number;
  durationSec: number;
  maxParticipants: number;
}) {
  const questionIds = await pickDuelQuestionIds({
    userId: params.hostId,
    isAdmin: params.isAdmin,
    subtestFilter: params.subtestFilter,
    questionCount: params.questionCount,
  });

  if (questionIds.length === 0) {
    throw new Error("Bank soal latihan belum mencukupi untuk subtes yang dipilih.");
  }

  const code = await generateUniqueStudyRoomCode();
  const expiresAt = new Date(Date.now() + 6 * 60 * 60 * 1000); // 6 hours lobby validity
  const cleanTitle = params.title.trim().slice(0, 64) || "Ruang Mabar CPNS 2026";
  const clampedMax = Math.min(20, Math.max(3, Math.round(params.maxParticipants)));

  const room = await prisma.studyRoom.create({
    data: {
      code,
      title: cleanTitle,
      hostId: params.hostId,
      subtestFilter: params.subtestFilter,
      questionCount: questionIds.length,
      durationSec: params.durationSec,
      maxParticipants: clampedMax,
      questionIdsJson: JSON.stringify(questionIds),
      status: "WAITING",
      expiresAt,
      participants: {
        create: {
          userId: params.hostId,
        },
      },
    },
  });

  return room;
}

export async function syncStudyRoomLifecycle(roomId: string) {
  const room = await prisma.studyRoom.findUnique({
    where: { id: roomId },
    include: {
      participants: true,
    },
  });
  if (!room) return null;

  const now = Date.now();

  if (room.status === "WAITING" && room.expiresAt && room.expiresAt.getTime() < now) {
    await prisma.studyRoom.updateMany({
      where: { id: room.id, status: "WAITING" },
      data: { status: "EXPIRED" },
    });
    return prisma.studyRoom.findUnique({
      where: { id: room.id },
      include: { participants: true },
    });
  }

  if (room.status === "IN_PROGRESS" && room.startedAt) {
    const deadlineMs = room.startedAt.getTime() + room.durationSec * 1000;
    const isExpired = now >= deadlineMs;
    const allFinished =
      room.participants.length > 0 && room.participants.every((p) => p.finishedAt !== null);

    if (isExpired || allFinished) {
      const questionIds = parseQuestionIdsJson(room.questionIdsJson);
      const questions = await loadOrderedDuelQuestions(questionIds);

      for (const participant of room.participants) {
        if (participant.finishedAt === null) {
          const answers = parseAnswersJson(participant.answersJson);
          const evaluated = evaluateDuelAnswers(questions, answers);
          const elapsedSec = Math.min(
            room.durationSec,
            Math.max(1, Math.round((Math.min(now, deadlineMs) - room.startedAt.getTime()) / 1000))
          );

          await prisma.studyRoomParticipant.updateMany({
            where: { id: participant.id, finishedAt: null },
            data: {
              score: evaluated.score,
              maxScore: evaluated.maxScore,
              correctCount: evaluated.correctCount,
              answeredCount: Object.keys(answers).length,
              elapsedSec,
              finishedAt: new Date(Math.min(now, deadlineMs)),
            },
          });
        }
      }

      await prisma.studyRoom.updateMany({
        where: { id: room.id, status: "IN_PROGRESS" },
        data: { status: "COMPLETED" },
      });
      return prisma.studyRoom.findUnique({
        where: { id: room.id },
        include: { participants: true },
      });
    }
  }

  return room;
}

export interface StudyRoomStatePayload {
  id: string;
  code: string;
  title: string;
  status: string;
  subtestFilter: string;
  subtestLabel: string;
  questionCount: number;
  durationSec: number;
  maxParticipants: number;
  participantCount: number;
  hostId: string;
  hostName: string;
  isHost: boolean;
  isParticipant: boolean;
  canJoin: boolean;
  remainingSec: number;
  startedAtIso: string | null;
  participants: Array<{
    userId: string;
    name: string;
    isHost: boolean;
    isMe: boolean;
    answeredCount: number;
    finished: boolean;
    score: number;
    maxScore: number;
    correctCount: number;
    elapsedSec: number;
    rank: number;
  }>;
  myParticipant: {
    finished: boolean;
    score: number;
    maxScore: number;
    correctCount: number;
    elapsedSec: number;
    answers: Record<string, string>;
  } | null;
  questions: Array<{
    id: string;
    content: string;
    topicName: string;
    subtestCode: string;
    options: Array<{ id: string; label: string; content: string; scoreWeight?: number }>;
    explanation?: string;
  }>;
}

export async function getStudyRoomStateForUser(
  rawCode: string,
  userId: string,
  isAdmin = false
): Promise<StudyRoomStatePayload | null> {
  const code = normalizeDuelCode(rawCode);
  if (!code) return null;

  const initial = await prisma.studyRoom.findUnique({
    where: { code },
    select: { id: true },
  });
  if (!initial) return null;

  await syncStudyRoomLifecycle(initial.id);

  const room = await prisma.studyRoom.findUnique({
    where: { id: initial.id },
    include: {
      host: { select: { id: true, name: true } },
      participants: {
        include: { user: { select: { id: true, name: true } } },
        orderBy: { joinedAt: "asc" },
      },
    },
  });
  if (!room) return null;

  const myRow = room.participants.find((p) => p.userId === userId) ?? null;
  const isParticipant = Boolean(myRow);
  const isHost = room.hostId === userId;
  const canJoin =
    !isParticipant &&
    room.status === "WAITING" &&
    room.participants.length < room.maxParticipants;

  let remainingSec = room.durationSec;
  if (room.status === "IN_PROGRESS" && room.startedAt) {
    const endMs = room.startedAt.getTime() + room.durationSec * 1000;
    remainingSec = Math.max(0, Math.ceil((endMs - Date.now()) / 1000));
  } else if (room.status === "COMPLETED" || room.status === "EXPIRED") {
    remainingSec = 0;
  }

  // Sort participants for live / final leaderboard
  const sortedParticipants = [...room.participants].sort((a, b) => {
    const aDone = a.finishedAt !== null;
    const bDone = b.finishedAt !== null;
    if (room.status === "COMPLETED" || (aDone && bDone)) {
      if (b.score !== a.score) return b.score - a.score;
      if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
      const aEl = a.elapsedSec ?? Number.MAX_SAFE_INTEGER;
      const bEl = b.elapsedSec ?? Number.MAX_SAFE_INTEGER;
      if (aEl !== bEl) return aEl - bEl;
    }
    if (aDone !== bDone) return aDone ? -1 : 1;
    if (b.answeredCount !== a.answeredCount) return b.answeredCount - a.answeredCount;
    return a.joinedAt.getTime() - b.joinedAt.getTime();
  });

  // Non-participants only receive participantCount, never other users' display names.
  const participants = isParticipant
    ? sortedParticipants.map((p, idx) => ({
        userId: p.userId,
        name: p.user.name,
        isHost: p.userId === room.hostId,
        isMe: p.userId === userId,
        answeredCount: p.answeredCount,
        finished: p.finishedAt !== null,
        score: p.finishedAt !== null || room.status === "COMPLETED" ? p.score : 0,
        maxScore: p.maxScore || room.questionCount * 5,
        correctCount: p.finishedAt !== null || room.status === "COMPLETED" ? p.correctCount : 0,
        elapsedSec: p.elapsedSec ?? 0,
        rank: idx + 1,
      }))
    : [];

  const myAnswers = myRow ? parseAnswersJson(myRow.answersJson) : {};

  // Only load questions if user is a participant AND room is IN_PROGRESS or COMPLETED
  let questions: StudyRoomStatePayload["questions"] = [];
  if (isParticipant && (room.status === "IN_PROGRESS" || room.status === "COMPLETED")) {
    const questionIds = parseQuestionIdsJson(room.questionIdsJson);
    const revealAnswers = room.status === "COMPLETED";
    const [loaded, locks] = await Promise.all([
      loadOrderedDuelQuestions(questionIds),
      revealAnswers && !isAdmin
        ? getLockedQuestionFilters(userId)
        : Promise.resolve({
            lockedPackageIds: new Set<string>(),
            lockedQuestionIds: new Set<string>(),
          }),
    ]);

    questions = loaded.map((q) => {
      const canReveal =
        revealAnswers &&
        !locks.lockedPackageIds.has(q.packageId) &&
        !locks.lockedQuestionIds.has(q.id);
      return {
        id: q.id,
        content: q.content,
        topicName: q.topic.name,
        subtestCode: q.topic.subtest.code,
        options: q.options.map((o) =>
          canReveal
            ? { id: o.id, label: o.label, content: o.content, scoreWeight: o.scoreWeight }
            : { id: o.id, label: o.label, content: o.content }
        ),
        ...(canReveal ? { explanation: q.explanation } : {}),
      };
    });
  }

  const showHostIdentity = isParticipant || room.status === "WAITING";

  return {
    id: room.id,
    code: room.code,
    title: room.title,
    status: room.status,
    subtestFilter: room.subtestFilter,
    subtestLabel:
      DUEL_SUBTEST_LABELS[room.subtestFilter as DuelSubtestFilter] ?? room.subtestFilter,
    questionCount: room.questionCount,
    durationSec: room.durationSec,
    maxParticipants: room.maxParticipants,
    participantCount: room.participants.length,
    hostId: showHostIdentity ? room.hostId : "",
    hostName: showHostIdentity ? room.host.name : "Host Ruang",
    isHost,
    isParticipant,
    canJoin,
    remainingSec,
    startedAtIso: room.startedAt ? room.startedAt.toISOString() : null,
    participants,
    myParticipant: myRow
      ? {
          finished: myRow.finishedAt !== null,
          score: myRow.score,
          maxScore: myRow.maxScore || room.questionCount * 5,
          correctCount: myRow.correctCount,
          elapsedSec: myRow.elapsedSec ?? 0,
          answers: myAnswers,
        }
      : null,
    questions,
  };
}
