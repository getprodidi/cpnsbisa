import { prisma } from "./prisma";

export function getTodayWibIso(): string {
  const now = new Date();
  const wibMs = now.getTime() + 7 * 60 * 60 * 1000;
  const wib = new Date(wibMs);
  const y = wib.getUTCFullYear();
  const m = String(wib.getUTCMonth() + 1).padStart(2, "0");
  const d = String(wib.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickDeterministic<T>(items: T[], count: number, seedKey: string): T[] {
  if (items.length <= count) return items;
  const scored = items.map((item, idx) => ({
    item,
    weight: hashSeed(`${seedKey}:${idx}`),
  }));
  scored.sort((a, b) => a.weight - b.weight);
  return scored.slice(0, count).map((x) => x.item);
}

export async function getDailyQuizQuestions(dateIso: string) {
  // Mini drills only: the daily quiz reveals answer keys after submission, and tryout
  // (SKD) questions must stay sealed until the exam itself.
  const pool = await prisma.question.findMany({
    where: {
      package: { isPublished: true, type: "MINI_DRILL" },
      topic: { subtest: { code: { in: ["TWK", "TIU", "TKP"] } } },
    },
    include: {
      topic: { include: { subtest: true } },
      options: { orderBy: { label: "asc" } },
    },
    orderBy: { id: "asc" },
  });

  // Deduplicate by question text so daily 5 never contains duplicates
  const byCode: Record<string, typeof pool> = { TWK: [], TIU: [], TKP: [] };
  const seen = new Set<string>();
  for (const q of pool) {
    const code = q.topic.subtest.code;
    if (!(code in byCode)) continue;
    const key = q.content.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    byCode[code].push(q);
  }

  return [
    ...pickDeterministic(byCode.TWK, 2, `${dateIso}:TWK`),
    ...pickDeterministic(byCode.TIU, 2, `${dateIso}:TIU`),
    ...pickDeterministic(byCode.TKP, 1, `${dateIso}:TKP`),
  ];
}
