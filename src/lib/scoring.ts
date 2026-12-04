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

export function formatTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function computeStreak(activityDates: string[]): number {
  if (activityDates.length === 0) return 0;
  const set = new Set(activityDates);
  const cursor = new Date();
  let streak = 0;

  const formatDate = (dt: Date) =>
    `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;

  if (!set.has(formatDate(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (set.has(formatDate(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
