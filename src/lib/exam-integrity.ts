import { prisma } from "./prisma";

/**
 * Keeps only the attempts that are the user's first-ever submission on their package.
 *
 * A later submission can lean on the answer keys revealed by the earlier review page,
 * so only the first one may carry the "Terverifikasi Mode Ketat" badge. All attempts
 * must belong to the same package.
 */
export async function filterFirstSubmissions<
  T extends { id: string; userId: string; packageId: string },
>(attempts: T[]): Promise<T[]> {
  if (attempts.length === 0) return attempts;

  const submitted = await prisma.examAttempt.findMany({
    where: {
      packageId: attempts[0].packageId,
      status: "SUBMITTED",
      userId: { in: [...new Set(attempts.map((a) => a.userId))] },
    },
    select: { id: true, userId: true },
    orderBy: [{ submittedAt: "asc" }, { startedAt: "asc" }],
  });

  const firstIdByUser = new Map<string, string>();
  for (const s of submitted) {
    if (!firstIdByUser.has(s.userId)) firstIdByUser.set(s.userId, s.id);
  }

  return attempts.filter((a) => firstIdByUser.get(a.userId) === a.id);
}

// BKN pace is ~54 s per question; 5 s on average is a generous floor that still
// rules out scripted instant submissions.
export const MIN_SECONDS_PER_QUESTION_FOR_VERIFICATION = 5;

export type StrictBadgeBlocker = "violations" | "earlier-submission" | "too-fast" | "other";

/**
 * The main reason a finished Strict Mode attempt did not earn the verified badge,
 * so the result page can tell the user which rule applied.
 */
export async function getStrictBadgeBlocker(attempt: {
  id: string;
  userId: string;
  packageId: string;
  startedAt: Date;
  submittedAt: Date | null;
  violationCount: number;
  package: { questions: unknown[] };
}): Promise<StrictBadgeBlocker> {
  if (attempt.violationCount > 0) return "violations";

  const submittedBefore = attempt.submittedAt
    ? {
        OR: [
          { submittedAt: { lt: attempt.submittedAt } },
          { submittedAt: attempt.submittedAt, startedAt: { lt: attempt.startedAt } },
        ],
      }
    : { startedAt: { lt: attempt.startedAt } };

  const earlierSubmissions = await prisma.examAttempt.count({
    where: {
      userId: attempt.userId,
      packageId: attempt.packageId,
      status: "SUBMITTED",
      id: { not: attempt.id },
      ...submittedBefore,
    },
  });
  if (earlierSubmissions > 0) return "earlier-submission";

  const elapsedSec = ((attempt.submittedAt?.getTime() ?? Date.now()) - attempt.startedAt.getTime()) / 1000;
  if (elapsedSec < attempt.package.questions.length * MIN_SECONDS_PER_QUESTION_FOR_VERIFICATION) {
    return "too-fast";
  }
  return "other";
}
