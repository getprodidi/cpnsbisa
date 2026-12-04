export const DUEL_SUBTESTS = ["ALL", "TWK", "TIU", "TKP", "SKB"] as const;
export type DuelSubtestFilter = (typeof DUEL_SUBTESTS)[number];

export const DUEL_COUNTS = [5, 10, 15] as const;
export const DUEL_DURATIONS_SEC = [180, 300, 420, 600] as const;

export const DUEL_SUBTEST_LABELS: Record<DuelSubtestFilter, string> = {
  ALL: "Campuran SKD",
  TWK: "TWK Cepat",
  TIU: "TIU Cepat",
  TKP: "TKP Cepat",
  SKB: "SKB Cepat",
};
