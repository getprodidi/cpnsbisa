import { prisma } from "./prisma";
import { getDailyQuizQuestions, getTodayWibIso } from "./daily-quiz";

export type QuestionLockReason = "ACTIVE_EXAM" | "UNSUBMITTED_DAILY" | null;

/**
 * Checks whether a question's answer key / explanation must be hidden from this user
 * because the user either:
 *  1. Currently has an active, non-expired IN_PROGRESS CAT exam attempt containing it, OR
 *  2. Has not yet submitted today's Daily Quiz and this question is part of today's Daily Quiz.
 */
export async function getQuestionLockReason(
  userId: string,
  questionId: string,
  packageId?: string
): Promise<QuestionLockReason> {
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
        expiresAt: { gt: new Date() },
      },
      select: { id: true },
    });
    if (activeAttempt) {
      return "ACTIVE_EXAM";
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
 * so list pages (/bookmarks, /drill/wrong) can hide answer keys while an exam
 * or today's unsubmitted daily quiz is active.
 */
export async function getLockedQuestionFilters(userId: string): Promise<{
  lockedPackageIds: Set<string>;
  lockedQuestionIds: Set<string>;
}> {
  const todayIso = getTodayWibIso();
  const [activeAttempts, dailyAttempt, dailyQuestions] = await Promise.all([
    prisma.examAttempt.findMany({
      where: {
        userId,
        status: "IN_PROGRESS",
        expiresAt: { gt: new Date() },
      },
      select: { packageId: true },
    }),
    prisma.dailyQuizAttempt.findUnique({
      where: { userId_quizDate: { userId, quizDate: todayIso } },
      select: { id: true },
    }),
    getDailyQuizQuestions(todayIso),
  ]);

  const lockedPackageIds = new Set(activeAttempts.map((a) => a.packageId));
  const lockedQuestionIds = new Set<string>();
  if (!dailyAttempt) {
    for (const q of dailyQuestions) {
      lockedQuestionIds.add(q.id);
    }
  }

  return { lockedPackageIds, lockedQuestionIds };
}
