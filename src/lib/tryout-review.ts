export interface ReviewTagOption {
  id: string;
  label: string;
  tone: "positive" | "neutral" | "issue";
}

export const REVIEW_TAG_OPTIONS: ReviewTagOption[] = [
  { id: "mirip-bkn", label: "Soal Mirip BKN", tone: "positive" },
  { id: "pembahasan-jelas", label: "Pembahasan Jelas", tone: "positive" },
  { id: "ui-nyaman", label: "Tampilan Nyaman", tone: "positive" },
  { id: "butuh-lebih-sulit", label: "Butuh Soal Lebih Sulit", tone: "neutral" },
  { id: "ada-typo-bug", label: "Ada Typo / Bug", tone: "issue" },
];

export const ALLOWED_REVIEW_TAG_IDS = new Set(REVIEW_TAG_OPTIONS.map((t) => t.id));

export const REVIEW_TAG_MAP = new Map(REVIEW_TAG_OPTIONS.map((t) => [t.id, t]));

export function sanitizeReviewTags(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const out: string[] = [];
  for (const raw of input) {
    if (typeof raw !== "string") continue;
    const id = raw.trim();
    if (ALLOWED_REVIEW_TAG_IDS.has(id) && !out.includes(id)) {
      out.push(id);
    }
    if (out.length >= 5) break;
  }
  return out;
}

export function parseReviewTags(tagsJson: string): string[] {
  try {
    const parsed = JSON.parse(tagsJson);
    return sanitizeReviewTags(parsed);
  } catch {
    return [];
  }
}

export function formatReviewerDisplayName(fullName: string): string {
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "Peserta CPNS";
  if (parts.length === 1) return parts[0].slice(0, 18);
  const first = parts[0].slice(0, 16);
  const secondInitial = parts[1].charAt(0).toUpperCase();
  return `${first} ${secondInitial}.`;
}
