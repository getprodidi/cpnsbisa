export type CompetitionTierId = "sedang" | "ketat" | "favorit";

export interface CompetitionTierPreset {
  id: CompetitionTierId;
  label: string;
  shortLabel: string;
  ratioLabel: string;
  cutoffSkd: number;
  description: string;
}

export const SKD_COMPETITION_TIERS: CompetitionTierPreset[] = [
  {
    id: "sedang",
    label: "Persaingan Sedang (1:20)",
    shortLabel: "Sedang (370)",
    ratioLabel: "1:20",
    cutoffSkd: 370,
    description: "Umum untuk formasi Pemda/Pemkab dengan rasio pelamar menengah.",
  },
  {
    id: "ketat",
    label: "Persaingan Ketat (1:50)",
    shortLabel: "Ketat (405)",
    ratioLabel: "1:50",
    cutoffSkd: 405,
    description: "Umum untuk kementerian, lembaga pusat, dan formasi teknis populer.",
  },
  {
    id: "favorit",
    label: "Instansi Favorit (1:120+)",
    shortLabel: "Favorit (435)",
    ratioLabel: "1:120+",
    cutoffSkd: 435,
    description: "Umum untuk instansi pusat favorit dengan persaingan 3x formasi ketat.",
  },
];

const FAVORITE_INSTANSI_KEYWORDS = [
  "kemenkeu",
  "keuangan",
  "bpk",
  "bpkp",
  "kpk",
  "bin",
  "kejaksaan",
  "mahkamah",
  "kemenkum",
  "kemlu",
  "luar negeri",
  "oikn",
  "ikn",
  "bkn",
  "kominfo",
  "komdigi",
];

const PEMDA_KEYWORDS = ["pemda", "pemkab", "pemkot", "pemprov", "kabupaten", "kota ", "provinsi"];

export function inferDefaultTierFromInstansi(targetInstansi?: string | null): CompetitionTierId {
  if (!targetInstansi || !targetInstansi.trim()) return "ketat";
  const lower = targetInstansi.toLowerCase();
  if (FAVORITE_INSTANSI_KEYWORDS.some((kw) => lower.includes(kw))) return "favorit";
  if (PEMDA_KEYWORDS.some((kw) => lower.includes(kw))) return "sedang";
  if (lower.includes("kementerian") || lower.includes("badan") || lower.includes("lembaga")) {
    return "ketat";
  }
  return "ketat";
}

export interface SubtestPriorityInsight {
  code: "TWK" | "TIU" | "TKP";
  reason: "failed-pg" | "biggest-headroom";
  score: number;
  maxScore: number;
  passingGrade: number;
  headroom: number;
  deficitToPg: number;
  questionsToPg: number;
}

export function analyzeSubtestPriority(subtests: {
  TWK?: { score: number; maxScore: number; passingGrade: number; passed: boolean };
  TIU?: { score: number; maxScore: number; passingGrade: number; passed: boolean };
  TKP?: { score: number; maxScore: number; passingGrade: number; passed: boolean };
}): SubtestPriorityInsight | null {
  const ordered = (["TWK", "TIU", "TKP"] as const)
    .map((code) => {
      const s = subtests[code];
      if (!s) return null;
      const deficitToPg = Math.max(0, s.passingGrade - s.score);
      const headroom = Math.max(0, s.maxScore - s.score);
      return {
        code,
        score: s.score,
        maxScore: s.maxScore,
        passingGrade: s.passingGrade,
        passed: s.passed,
        deficitToPg,
        headroom,
        questionsToPg: deficitToPg > 0 ? Math.ceil(deficitToPg / 5) : 0,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (ordered.length === 0) return null;

  const failed = ordered
    .filter((s) => !s.passed)
    .sort((a, b) => b.deficitToPg - a.deficitToPg);

  if (failed.length > 0) {
    const top = failed[0];
    return {
      code: top.code,
      reason: "failed-pg",
      score: top.score,
      maxScore: top.maxScore,
      passingGrade: top.passingGrade,
      headroom: top.headroom,
      deficitToPg: top.deficitToPg,
      questionsToPg: top.questionsToPg,
    };
  }

  // All subtests passed PG: prioritize subtest with largest realistic headroom (TWK/TIU weigh 5 pts/question).
  const byHeadroom = [...ordered].sort((a, b) => b.headroom - a.headroom);
  const top = byHeadroom[0];
  return {
    code: top.code,
    reason: "biggest-headroom",
    score: top.score,
    maxScore: top.maxScore,
    passingGrade: top.passingGrade,
    headroom: top.headroom,
    deficitToPg: 0,
    questionsToPg: 0,
  };
}
