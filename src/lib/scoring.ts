export interface SubtestScoreSummary {
  score: number;
  maxScore: number;
  passingGrade: number;
  passed: boolean;
  correctCount: number;
  totalQuestions: number;
}

export type SubtestScoreMap = Record<string, SubtestScoreSummary>;

export function parsePassingGrade(jsonStr: string): Record<string, number> {
  try {
    const parsed = JSON.parse(jsonStr);
    if (parsed && typeof parsed === "object") return parsed;
    return {};
  } catch {
    return {};
  }
}

export function evaluateExamScores(params: {
  questions: Array<{
    id: string;
    subtestCode: string;
    options: Array<{ id: string; scoreWeight: number }>;
  }>;
  answersByQuestionId: Map<string, string | null>;
  passingGrade: Record<string, number>;
}): {
  totalScore: number;
  subtestScores: SubtestScoreMap;
  isPassed: boolean;
} {
  const subtestScores: SubtestScoreMap = {};
  let totalScore = 0;

  for (const q of params.questions) {
    const code = q.subtestCode;
    if (!subtestScores[code]) {
      subtestScores[code] = {
        score: 0,
        maxScore: 0,
        passingGrade: params.passingGrade[code] ?? 0,
        passed: true,
        correctCount: 0,
        totalQuestions: 0,
      };
    }

    const maxWeight = Math.max(...q.options.map((o) => o.scoreWeight), 5);
    subtestScores[code].maxScore += maxWeight;
    subtestScores[code].totalQuestions += 1;

    const selectedOptId = params.answersByQuestionId.get(q.id);
    if (selectedOptId) {
      const opt = q.options.find((o) => o.id === selectedOptId);
      if (opt) {
        subtestScores[code].score += opt.scoreWeight;
        totalScore += opt.scoreWeight;
        if (opt.scoreWeight === maxWeight) {
          subtestScores[code].correctCount += 1;
        }
      }
    }
  }

  let isPassed = true;
  for (const code of Object.keys(subtestScores)) {
    const entry = subtestScores[code];
    entry.passed = entry.score >= entry.passingGrade;
    if (!entry.passed) {
      isPassed = false;
    }
  }

  return { totalScore, subtestScores, isPassed };
}

export interface LeaderboardSortable {
  isPassed: boolean;
  totalScore: number;
  subtestScores: Record<string, { score: number }>;
  submittedAt: Date | string | null;
}

// BKN SKD tie-breaker order: Passing Grade -> Total -> TKP -> TIU -> TWK -> earlier finish.
export function compareBknRank(a: LeaderboardSortable, b: LeaderboardSortable): number {
  if (a.isPassed !== b.isPassed) return a.isPassed ? -1 : 1;
  if (a.totalScore !== b.totalScore) return b.totalScore - a.totalScore;
  const aTkp = a.subtestScores.TKP?.score ?? 0;
  const bTkp = b.subtestScores.TKP?.score ?? 0;
  if (aTkp !== bTkp) return bTkp - aTkp;
  const aTiu = a.subtestScores.TIU?.score ?? 0;
  const bTiu = b.subtestScores.TIU?.score ?? 0;
  if (aTiu !== bTiu) return bTiu - aTiu;
  const aTwk = a.subtestScores.TWK?.score ?? 0;
  const bTwk = b.subtestScores.TWK?.score ?? 0;
  if (aTwk !== bTwk) return bTwk - aTwk;
  const aTime = a.submittedAt ? new Date(a.submittedAt).getTime() : Number.MAX_SAFE_INTEGER;
  const bTime = b.submittedAt ? new Date(b.submittedAt).getTime() : Number.MAX_SAFE_INTEGER;
  return aTime - bTime;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

function formatWibDateFromUtcMs(utcMs: number): string {
  const wib = new Date(utcMs + WIB_OFFSET_MS);
  const y = wib.getUTCFullYear();
  const m = String(wib.getUTCMonth() + 1).padStart(2, "0");
  const d = String(wib.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatTodayIso(): string {
  return formatWibDateFromUtcMs(Date.now());
}

export function computeStreak(activityDates: string[]): number {
  if (activityDates.length === 0) return 0;
  const set = new Set(activityDates);
  const oneDayMs = 24 * 60 * 60 * 1000;
  let cursorMs = Date.now();
  let streak = 0;

  if (!set.has(formatWibDateFromUtcMs(cursorMs))) {
    cursorMs -= oneDayMs;
  }

  while (set.has(formatWibDateFromUtcMs(cursorMs))) {
    streak += 1;
    cursorMs -= oneDayMs;
  }

  return streak;
}
