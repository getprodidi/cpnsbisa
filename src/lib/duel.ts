import crypto from "crypto";
import { prisma } from "./prisma";
import { getLockedQuestionFilters } from "./question-guard";
import {
  DUEL_COUNTS,
  DUEL_DURATIONS_SEC,
  DUEL_SUBTEST_LABELS,
  DUEL_SUBTESTS,
  type DuelSubtestFilter,
} from "./duel-constants";

export {
  DUEL_COUNTS,
  DUEL_DURATIONS_SEC,
  DUEL_SUBTEST_LABELS,
  DUEL_SUBTESTS,
  type DuelSubtestFilter,
};

export const COUNTDOWN_MS = 3000;

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateDuelCode(length = 6): string {
  const bytes = crypto.randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return out;
}

export function normalizeDuelCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
}

export function parseQuestionIdsJson(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string" && id.length > 0)
      : [];
  } catch {
    return [];
  }
}

export function parseAnswersJson(raw: string): Record<string, string> {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof k === "string" && typeof v === "string" && v.length > 0) {
        out[k] = v;
      }
    }
    return out;
  } catch {
    return {};
  }
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

async function sampleCandidateIds(params: {
  subtestCodes: string[];
  lockedPackageIds: string[];
  lockedQuestionIds: string[];
  excludeIds: string[];
  takeCount: number;
}): Promise<string[]> {
  if (params.takeCount <= 0) return [];
  const excluded = [...params.lockedQuestionIds, ...params.excludeIds];
  // Duel reveals the answer key once a match ends, so tryout (SKD) questions are never drawn here.
  const rows = await prisma.question.findMany({
    where: {
      package: { isPublished: true, type: { not: "SKD" } },
      topic: { subtest: { code: { in: params.subtestCodes } } },
      ...(params.lockedPackageIds.length > 0
        ? { packageId: { notIn: params.lockedPackageIds } }
        : {}),
      ...(excluded.length > 0 ? { id: { notIn: excluded } } : {}),
    },
    select: { id: true },
    take: 320,
  });

  return shuffleArray(rows.map((r) => r.id)).slice(0, params.takeCount);
}

/**
 * Selects a balanced, shuffled list of published question IDs while respecting
 * active exam / unsubmitted daily quiz anti-leak locks for the host.
 */
export async function pickDuelQuestionIds(params: {
  userId: string;
  isAdmin: boolean;
  subtestFilter: DuelSubtestFilter;
  questionCount: number;
}): Promise<string[]> {
  const locks = params.isAdmin
    ? { lockedPackageIds: new Set<string>(), lockedQuestionIds: new Set<string>() }
    : await getLockedQuestionFilters(params.userId);

  const lockedPackageIds = Array.from(locks.lockedPackageIds);
  const lockedQuestionIds = Array.from(locks.lockedQuestionIds);

  if (params.subtestFilter !== "ALL") {
    return sampleCandidateIds({
      subtestCodes: [params.subtestFilter],
      lockedPackageIds,
      lockedQuestionIds,
      excludeIds: [],
      takeCount: params.questionCount,
    });
  }

  // Balanced SKD mix: ~30% TWK, ~35% TIU, ~35% TKP
  const twkTarget = Math.max(1, Math.round(params.questionCount * 0.3));
  const tiuTarget = Math.max(1, Math.round(params.questionCount * 0.35));
  const tkpTarget = Math.max(1, params.questionCount - twkTarget - tiuTarget);

  const [twkIds, tiuIds, tkpIds] = await Promise.all([
    sampleCandidateIds({
      subtestCodes: ["TWK"],
      lockedPackageIds,
      lockedQuestionIds,
      excludeIds: [],
      takeCount: twkTarget,
    }),
    sampleCandidateIds({
      subtestCodes: ["TIU"],
      lockedPackageIds,
      lockedQuestionIds,
      excludeIds: [],
      takeCount: tiuTarget,
    }),
    sampleCandidateIds({
      subtestCodes: ["TKP"],
      lockedPackageIds,
      lockedQuestionIds,
      excludeIds: [],
      takeCount: tkpTarget,
    }),
  ]);

  let picked = [...twkIds, ...tiuIds, ...tkpIds];
  if (picked.length < params.questionCount) {
    const fallback = await sampleCandidateIds({
      subtestCodes: ["TWK", "TIU", "TKP"],
      lockedPackageIds,
      lockedQuestionIds,
      excludeIds: picked,
      takeCount: params.questionCount - picked.length,
    });
    picked = [...picked, ...fallback];
  }

  return shuffleArray(picked).slice(0, params.questionCount);
}

export async function loadOrderedDuelQuestions(questionIds: string[]) {
  if (questionIds.length === 0) return [];
  const rows = await prisma.question.findMany({
    where: { id: { in: questionIds } },
    include: {
      topic: { include: { subtest: true } },
      options: { orderBy: { label: "asc" } },
    },
  });

  const map = new Map(rows.map((r) => [r.id, r]));
  return questionIds.map((id) => map.get(id)).filter((q): q is NonNullable<typeof q> => Boolean(q));
}

export function evaluateDuelAnswers(
  questions: Awaited<ReturnType<typeof loadOrderedDuelQuestions>>,
  answers: Record<string, string>
): { score: number; maxScore: number; correctCount: number } {
  let score = 0;
  let maxScore = 0;
  let correctCount = 0;

  for (const q of questions) {
    const qMax = Math.max(...q.options.map((o) => o.scoreWeight), 5);
    maxScore += qMax;
    const optId = answers[q.id];
    if (!optId) continue;
    const picked = q.options.find((o) => o.id === optId);
    if (!picked) continue;
    score += picked.scoreWeight;
    if (picked.scoreWeight === qMax) {
      correctCount += 1;
    }
  }

  return { score, maxScore, correctCount };
}

function resolveDuelWinner(params: {
  hostId: string;
  opponentId: string | null;
  hostScore: number;
  hostCorrectCount: number;
  hostElapsedSec: number;
  opponentScore: number;
  opponentCorrectCount: number;
  opponentElapsedSec: number;
}): string {
  if (!params.opponentId) return params.hostId;
  if (params.hostScore !== params.opponentScore) {
    return params.hostScore > params.opponentScore ? params.hostId : params.opponentId;
  }
  if (params.hostCorrectCount !== params.opponentCorrectCount) {
    return params.hostCorrectCount > params.opponentCorrectCount ? params.hostId : params.opponentId;
  }
  if (params.hostElapsedSec !== params.opponentElapsedSec) {
    return params.hostElapsedSec < params.opponentElapsedSec ? params.hostId : params.opponentId;
  }
  return "DRAW";
}

export async function getDuelRoomWithUsersByCode(code: string) {
  return prisma.duelRoom.findUnique({
    where: { code: normalizeDuelCode(code) },
    include: {
      host: { select: { id: true, name: true, targetInstansi: true } },
      opponent: { select: { id: true, name: true, targetInstansi: true } },
    },
  });
}

export type DuelRoomWithUsers = NonNullable<Awaited<ReturnType<typeof getDuelRoomWithUsersByCode>>>;

/**
 * Performs lazy, atomic state transitions without requiring background cron jobs:
 *  - COUNTDOWN -> IN_PROGRESS once the 3-second countdown elapses
 *  - IN_PROGRESS -> COMPLETED when both players finish or the match clock expires
 */
export async function reconcileDuelRoom(room: DuelRoomWithUsers): Promise<DuelRoomWithUsers> {
  const now = new Date();

  if (room.status === "COUNTDOWN" && room.countdownStartAt) {
    if (now.getTime() >= room.countdownStartAt.getTime() + COUNTDOWN_MS) {
      const expiresAt = new Date(now.getTime() + room.durationSec * 1000);
      await prisma.duelRoom.updateMany({
        where: { id: room.id, status: "COUNTDOWN" },
        data: {
          status: "IN_PROGRESS",
          startedAt: now,
          expiresAt,
        },
      });
      return (await getDuelRoomWithUsersByCode(room.code)) ?? room;
    }
    return room;
  }

  if (room.status === "IN_PROGRESS") {
    const isExpired = Boolean(room.expiresAt && now.getTime() >= room.expiresAt.getTime());
    const bothFinished = Boolean(room.hostFinishedAt && room.opponentFinishedAt);

    if (!isExpired && !bothFinished) {
      return room;
    }

    const questionIds = parseQuestionIdsJson(room.questionIdsJson);
    const questions = await loadOrderedDuelQuestions(questionIds);

    let hostScore = room.hostScore;
    let hostMaxScore = room.hostMaxScore;
    let hostCorrectCount = room.hostCorrectCount;
    let hostFinishedAt = room.hostFinishedAt;
    let hostElapsedSec = room.hostElapsedSec ?? room.durationSec;

    if (!hostFinishedAt) {
      const hostEval = evaluateDuelAnswers(questions, parseAnswersJson(room.hostAnswersJson));
      hostScore = hostEval.score;
      hostMaxScore = hostEval.maxScore;
      hostCorrectCount = hostEval.correctCount;
      hostFinishedAt = room.expiresAt ?? now;
      hostElapsedSec = room.durationSec;
    }

    let opponentScore = room.opponentScore;
    let opponentMaxScore = room.opponentMaxScore;
    let opponentCorrectCount = room.opponentCorrectCount;
    let opponentFinishedAt = room.opponentFinishedAt;
    let opponentElapsedSec = room.opponentElapsedSec ?? room.durationSec;

    if (room.opponentId && !opponentFinishedAt) {
      const oppEval = evaluateDuelAnswers(questions, parseAnswersJson(room.opponentAnswersJson));
      opponentScore = oppEval.score;
      opponentMaxScore = oppEval.maxScore;
      opponentCorrectCount = oppEval.correctCount;
      opponentFinishedAt = room.expiresAt ?? now;
      opponentElapsedSec = room.durationSec;
    }

    const winnerId = resolveDuelWinner({
      hostId: room.hostId,
      opponentId: room.opponentId,
      hostScore,
      hostCorrectCount,
      hostElapsedSec,
      opponentScore,
      opponentCorrectCount,
      opponentElapsedSec,
    });

    await prisma.duelRoom.updateMany({
      where: { id: room.id, status: "IN_PROGRESS" },
      data: {
        status: "COMPLETED",
        hostScore,
        hostMaxScore,
        hostCorrectCount,
        hostFinishedAt,
        hostElapsedSec,
        opponentScore,
        opponentMaxScore,
        opponentCorrectCount,
        opponentFinishedAt,
        opponentElapsedSec,
        winnerId,
      },
    });

    return (await getDuelRoomWithUsersByCode(room.code)) ?? room;
  }

  return room;
}

export interface DuelQuestionView {
  id: string;
  subtestCode: string;
  topicName: string;
  sourceNote: string;
  content: string;
  explanation?: string;
  options: Array<{
    id: string;
    label: string;
    content: string;
    scoreWeight?: number;
  }>;
}

export interface DuelParticipantDto {
  id: string;
  name: string;
  targetInstansi: string | null;
  answeredCount: number;
  finished: boolean;
  score: number | null;
  maxScore: number | null;
  correctCount: number | null;
  elapsedSec: number | null;
}

export interface DuelStateDto {
  code: string;
  status: string;
  subtestFilter: string;
  subtestLabel: string;
  questionCount: number;
  durationSec: number;
  serverNowMs: number;
  countdownRemainingMs: number;
  remainingSec: number;
  viewerRole: "HOST" | "OPPONENT" | "SPECTATOR";
  winnerId: string | null;
  rematchCode: string | null;
  host: DuelParticipantDto;
  opponent: DuelParticipantDto | null;
  myAnswers: Record<string, string>;
  opponentAnswers: Record<string, string> | null;
  questions: DuelQuestionView[];
}

const duelUserQueueStore = globalThis as unknown as {
  __cpnsDuelUserQueues?: Map<string, Promise<void>>;
};

function getDuelUserQueueMap(): Map<string, Promise<void>> {
  if (!duelUserQueueStore.__cpnsDuelUserQueues) {
    duelUserQueueStore.__cpnsDuelUserQueues = new Map();
  }
  return duelUserQueueStore.__cpnsDuelUserQueues;
}

/**
 * Serializes mutating operations (PATCH /answer and POST /submit) per (roomCode, userId)
 * so rapid last-second clicks and submission cannot interleave or corrupt scored answers.
 */
export async function runDuelUserSerialized<T>(
  code: string,
  userId: string,
  fn: () => Promise<T>
): Promise<T> {
  const key = `${normalizeDuelCode(code)}:${userId}`;
  const map = getDuelUserQueueMap();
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

export async function buildDuelStateDto(
  room: DuelRoomWithUsers,
  viewerUserId: string,
  viewerIsAdmin = false
): Promise<DuelStateDto> {
  const nowMs = Date.now();
  const isHost = viewerUserId === room.hostId;
  const isOpponent = viewerUserId === room.opponentId;
  const viewerRole = isHost ? "HOST" : isOpponent ? "OPPONENT" : "SPECTATOR";

  const revealSecrets = room.status === "COMPLETED";
  const showQuestions =
    (isHost || isOpponent) &&
    (room.status === "IN_PROGRESS" || room.status === "COMPLETED");

  let questions: DuelQuestionView[] = [];
  if (showQuestions) {
    const [rawQuestions, locks] = await Promise.all([
      loadOrderedDuelQuestions(parseQuestionIdsJson(room.questionIdsJson)),
      revealSecrets && !viewerIsAdmin
        ? getLockedQuestionFilters(viewerUserId)
        : Promise.resolve({
            lockedPackageIds: new Set<string>(),
            lockedQuestionIds: new Set<string>(),
          }),
    ]);

    questions = rawQuestions.map((q) => {
      const canRevealItem =
        revealSecrets &&
        !locks.lockedPackageIds.has(q.packageId) &&
        !locks.lockedQuestionIds.has(q.id);
      return {
        id: q.id,
        subtestCode: q.topic.subtest.code,
        topicName: q.topic.name,
        sourceNote: q.sourceNote,
        content: q.content,
        ...(canRevealItem ? { explanation: q.explanation } : {}),
        options: q.options.map((o) => ({
          id: o.id,
          label: o.label,
          content: o.content,
          ...(canRevealItem ? { scoreWeight: o.scoreWeight } : {}),
        })),
      };
    });
  }

  const hostAnswers = parseAnswersJson(room.hostAnswersJson);
  const opponentAnswers = parseAnswersJson(room.opponentAnswersJson);
  const myAnswers = isHost ? hostAnswers : isOpponent ? opponentAnswers : {};

  const isParticipantOrAdmin = isHost || isOpponent || viewerIsAdmin;
  const showHostName = isParticipantOrAdmin || room.status === "WAITING";

  // Only reveal scores to participants/admin once viewer also finished or match is completed
  const canSeeHostScore =
    isParticipantOrAdmin &&
    (room.status === "COMPLETED" || (isHost && Boolean(room.hostFinishedAt)));
  const canSeeOppScore =
    isParticipantOrAdmin &&
    (room.status === "COMPLETED" || (isOpponent && Boolean(room.opponentFinishedAt)));

  const countdownRemainingMs =
    room.status === "COUNTDOWN" && room.countdownStartAt
      ? Math.max(0, room.countdownStartAt.getTime() + COUNTDOWN_MS - nowMs)
      : 0;

  const remainingSec =
    room.status === "IN_PROGRESS" && room.expiresAt
      ? Math.max(0, Math.ceil((room.expiresAt.getTime() - nowMs) / 1000))
      : room.status === "WAITING" || room.status === "COUNTDOWN"
        ? room.durationSec
        : 0;

  return {
    code: room.code,
    status: room.status,
    subtestFilter: room.subtestFilter,
    subtestLabel: DUEL_SUBTEST_LABELS[room.subtestFilter as DuelSubtestFilter] ?? room.subtestFilter,
    questionCount: room.questionCount,
    durationSec: room.durationSec,
    serverNowMs: nowMs,
    countdownRemainingMs,
    remainingSec,
    viewerRole,
    winnerId: isParticipantOrAdmin ? room.winnerId : null,
    rematchCode: isHost || isOpponent ? room.rematchCode : null,
    host: {
      id: isParticipantOrAdmin ? room.host.id : "",
      name: showHostName ? room.host.name : "Peserta 1",
      targetInstansi: isParticipantOrAdmin ? room.host.targetInstansi : null,
      answeredCount: isParticipantOrAdmin ? room.hostAnsweredCount : 0,
      finished: Boolean(room.hostFinishedAt),
      score: canSeeHostScore ? room.hostScore : null,
      maxScore: canSeeHostScore ? room.hostMaxScore : null,
      correctCount: canSeeHostScore ? room.hostCorrectCount : null,
      elapsedSec: canSeeHostScore ? room.hostElapsedSec : null,
    },
    opponent: room.opponent
      ? {
          id: isParticipantOrAdmin ? room.opponent.id : "",
          name: isParticipantOrAdmin ? room.opponent.name : "Peserta 2",
          targetInstansi: isParticipantOrAdmin ? room.opponent.targetInstansi : null,
          answeredCount: isParticipantOrAdmin ? room.opponentAnsweredCount : 0,
          finished: Boolean(room.opponentFinishedAt),
          score: canSeeOppScore ? room.opponentScore : null,
          maxScore: canSeeOppScore ? room.opponentMaxScore : null,
          correctCount: canSeeOppScore ? room.opponentCorrectCount : null,
          elapsedSec: canSeeOppScore ? room.opponentElapsedSec : null,
        }
      : null,
    myAnswers,
    opponentAnswers:
      room.status === "COMPLETED" ? (isHost ? opponentAnswers : isOpponent ? hostAnswers : null) : null,
    questions,
  };
}

/**
 * Picks questions and creates a fresh WAITING DuelRoom with a collision-safe 6-char code.
 */
export async function createDuelRoomForUser(params: {
  userId: string;
  isAdmin: boolean;
  subtestFilter: DuelSubtestFilter;
  questionCount: number;
  durationSec: number;
}): Promise<{ code: string } | { error: string; status: number }> {
  const questionIds = await pickDuelQuestionIds({
    userId: params.userId,
    isAdmin: params.isAdmin,
    subtestFilter: params.subtestFilter,
    questionCount: params.questionCount,
  });

  if (questionIds.length === 0) {
    return { error: "Belum ada soal tersedia untuk kategori duel tersebut.", status: 404 };
  }

  const questionIdsJson = JSON.stringify(questionIds);

  for (let attempt = 0; attempt < 8; attempt++) {
    const code = generateDuelCode(6);
    try {
      const created = await prisma.duelRoom.create({
        data: {
          code,
          hostId: params.userId,
          subtestFilter: params.subtestFilter,
          questionCount: questionIds.length,
          durationSec: params.durationSec,
          questionIdsJson,
          status: "WAITING",
        },
        select: { code: true },
      });
      return created;
    } catch {
      // Retry on rare unique code collision
    }
  }

  return { error: "Gagal menghasilkan kode room unik. Coba lagi.", status: 500 };
}
