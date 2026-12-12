import { prisma } from "./prisma";
import { getDailyQuizQuestions, getTodayWibIso } from "./daily-quiz";

const EXAM_ANSWER_GRACE_MS = 15_000;

export type QuestionLockReason =
  | "ACTIVE_EXAM"
  | "UNSUBMITTED_DAILY"
  | "ACTIVE_DUEL"
  | "ACTIVE_STUDY_ROOM"
  | "UNSUBMITTED_EXAM"
  | null;

function parseJsonIdArray(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

/**
 * Checks whether a question's answer key / explanation must be hidden from this user
 * because the user either:
 *  1. Currently has an active, non-expired IN_PROGRESS CAT exam attempt containing it,
 *  2. Currently participates in an active COUNTDOWN/IN_PROGRESS Duel 1v1 room containing it, OR
 *  3. Has not yet submitted today's Daily Quiz and this question is part of today's Daily Quiz, OR
 *  4. Has not yet submitted any attempt on the tryout (SKD) package the question belongs to.
 */
export async function getQuestionLockReason(
  userId: string,
  questionId: string,
  packageId?: string
): Promise<QuestionLockReason> {
  const now = new Date();
  const examGraceCutoff = new Date(now.getTime() - EXAM_ANSWER_GRACE_MS);
  const pkgId =
    packageId ??
    (
      await prisma.question.findUnique({
        where: { id: questionId },
        select: { packageId: true },
      })
    )?.packageId;

  if (pkgId) {
    const activeAttempt = await prisma.examAttempt.findFirst({
      where: {
        userId,
        packageId: pkgId,
        status: "IN_PROGRESS",
        expiresAt: { gt: examGraceCutoff },
      },
      select: { id: true },
    });
    if (activeAttempt) {
      return "ACTIVE_EXAM";
    }

    // Tryout (SKD) packages feed the leaderboard, so their answer keys stay sealed
    // until the user has actually submitted an attempt on that package.
    const pkg = await prisma.examPackage.findUnique({
      where: { id: pkgId },
      select: { type: true },
    });
    if (pkg?.type === "SKD") {
      const submitted = await prisma.examAttempt.count({
        where: { userId, packageId: pkgId, status: "SUBMITTED" },
      });
      if (submitted === 0) {
        return "UNSUBMITTED_EXAM";
      }
    }
  }

  const activeDuels = await prisma.duelRoom.findMany({
    where: {
      status: { in: ["COUNTDOWN", "IN_PROGRESS"] },
      OR: [{ hostId: userId }, { opponentId: userId }],
    },
    select: {
      questionIdsJson: true,
      expiresAt: true,
    },
  });
  for (const duel of activeDuels) {
    if (duel.expiresAt && duel.expiresAt <= now) continue;
    if (parseJsonIdArray(duel.questionIdsJson).includes(questionId)) {
      return "ACTIVE_DUEL";
    }
  }

  const activeStudyRooms = await prisma.studyRoom.findMany({
    where: {
      status: "IN_PROGRESS",
      participants: { some: { userId, finishedAt: null } },
    },
    select: {
      questionIdsJson: true,
      startedAt: true,
      durationSec: true,
    },
  });
  for (const room of activeStudyRooms) {
    if (room.startedAt && room.startedAt.getTime() + room.durationSec * 1000 <= now.getTime()) {
      continue;
    }
    if (parseJsonIdArray(room.questionIdsJson).includes(questionId)) {
      return "ACTIVE_STUDY_ROOM";
    }
  }

  const todayIso = getTodayWibIso();
  const dailyQuestions = await getDailyQuizQuestions(todayIso);
  if (dailyQuestions.some((q) => q.id === questionId)) {
    const dailyAttempt = await prisma.dailyQuizAttempt.findUnique({
      where: { userId_quizDate: { userId, quizDate: todayIso } },
      select: { id: true },
    });
    if (!dailyAttempt) {
      return "UNSUBMITTED_DAILY";
    }
  }

  return null;
}

/**
 * Returns the set of package IDs and question IDs currently locked for a user
 * so list pages (/bookmarks, /drill/wrong) can hide answer keys while an exam,
 * an active 1v1 duel, or today's unsubmitted daily quiz is active.
 */
export async function getLockedQuestionFilters(userId: string): Promise<{
  lockedPackageIds: Set<string>;
  lockedQuestionIds: Set<string>;
}> {
  const now = new Date();
  const examGraceCutoff = new Date(now.getTime() - EXAM_ANSWER_GRACE_MS);
  const todayIso = getTodayWibIso();
  const [activeAttempts, activeDuels, activeStudyRooms, dailyAttempt, dailyQuestions] = await Promise.all([
    prisma.examAttempt.findMany({
      where: {
        userId,
        status: "IN_PROGRESS",
        expiresAt: { gt: examGraceCutoff },
      },
      select: { packageId: true },
    }),
    prisma.duelRoom.findMany({
      where: {
        status: { in: ["COUNTDOWN", "IN_PROGRESS"] },
        OR: [{ hostId: userId }, { opponentId: userId }],
      },
      select: {
        questionIdsJson: true,
        expiresAt: true,
      },
    }),
    prisma.studyRoom.findMany({
      where: {
        status: "IN_PROGRESS",
        participants: { some: { userId, finishedAt: null } },
      },
      select: {
        questionIdsJson: true,
        startedAt: true,
        durationSec: true,
      },
    }),
    prisma.dailyQuizAttempt.findUnique({
      where: { userId_quizDate: { userId, quizDate: todayIso } },
      select: { id: true },
    }),
    getDailyQuizQuestions(todayIso),
  ]);

  const lockedPackageIds = new Set(activeAttempts.map((a) => a.packageId));
  const lockedQuestionIds = new Set<string>();
  for (const duel of activeDuels) {
    if (duel.expiresAt && duel.expiresAt <= now) continue;
    for (const qId of parseJsonIdArray(duel.questionIdsJson)) {
      lockedQuestionIds.add(qId);
    }
  }
  for (const room of activeStudyRooms) {
    if (room.startedAt && room.startedAt.getTime() + room.durationSec * 1000 <= now.getTime()) {
      continue;
    }
    for (const qId of parseJsonIdArray(room.questionIdsJson)) {
      lockedQuestionIds.add(qId);
    }
  }
  if (!dailyAttempt) {
    for (const q of dailyQuestions) {
      lockedQuestionIds.add(q.id);
    }
  }

  return { lockedPackageIds, lockedQuestionIds };
}
