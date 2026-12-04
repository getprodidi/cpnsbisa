import { createHash } from "node:crypto";

const CANONICAL_SUBTEST_ORDER = ["TWK", "TIU", "TKP", "SKB"] as const;

export interface OrderablePackageQuestion {
  id: string;
  orderNumber: number;
  topic: {
    subtest: {
      code: string;
    };
  };
}

function deterministicScore(seed: string, category: string, questionId: string): string {
  return createHash("sha256")
    .update(`${seed}:${category}:${questionId}`)
    .digest("hex");
}

function getCategoryRank(code: string): number {
  const idx = CANONICAL_SUBTEST_ORDER.indexOf(
    code as (typeof CANONICAL_SUBTEST_ORDER)[number]
  );
  return idx === -1 ? CANONICAL_SUBTEST_ORDER.length : idx;
}

/**
 * Mengurutkan soal per attempt:
 * - Untuk paket SKD Terpadu (`packageType === "SKD"`): blok kategori tetap berurut
 *   (TWK -> TIU -> TKP), sedangkan urutan soal DI DALAM tiap kategori diacak
 *   secara deterministik berdasarkan `attemptId` lalu dinomori ulang `1..N`.
 * - Untuk tipe paket lain (MINI_DRILL / SKB), urutan asli paket dipertahankan.
 */
export function orderPackageQuestionsForAttempt<T extends OrderablePackageQuestion>(
  questions: readonly T[],
  params: { attemptId: string; packageType: string }
): T[] {
  const baseline = [...questions].sort((a, b) => a.orderNumber - b.orderNumber);

  if (params.packageType.toUpperCase() !== "SKD") {
    return baseline;
  }

  const buckets = new Map<string, T[]>();
  for (const question of baseline) {
    const code = question.topic.subtest.code.trim().toUpperCase();
    const list = buckets.get(code);
    if (list) {
      list.push(question);
    } else {
      buckets.set(code, [question]);
    }
  }

  const sortedCategories = Array.from(buckets.keys()).sort((a, b) => {
    const rankDiff = getCategoryRank(a) - getCategoryRank(b);
    if (rankDiff !== 0) return rankDiff;
    return a.localeCompare(b);
  });

  const ordered: T[] = [];
  for (const category of sortedCategories) {
    const items = buckets.get(category) ?? [];
    const keyed = items.map((item) => ({
      item,
      key: deterministicScore(params.attemptId, category, item.id),
    }));
    keyed.sort((a, b) => {
      const cmp = a.key.localeCompare(b.key);
      return cmp !== 0 ? cmp : a.item.id.localeCompare(b.item.id);
    });
    for (const entry of keyed) {
      ordered.push(entry.item);
    }
  }

  return ordered.map((question, index) => ({
    ...question,
    orderNumber: index + 1,
  }));
}
