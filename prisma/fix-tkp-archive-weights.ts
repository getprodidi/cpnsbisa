import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type WeightMap = Record<"A" | "B" | "C" | "D" | "E", number>;

/**
 * Exact semantic 1-5 TKP weights for the 136 legacy archive TKP questions
 * whose non-5 options previously had duplicate scores (e.g. 1,1,2,3,5 or 1,2,2,3,5).
 * Every existing score-5 option is strictly preserved and asserted at runtime.
 */
const TKP_WEIGHT_FIXES: Record<string, WeightMap> = {
  // mini-drill-tkp-arsip-2026-a (34)
  "mini-drill-tkp-arsip-2026-a#1": { A: 1, B: 2, C: 5, D: 3, E: 4 },
  "mini-drill-tkp-arsip-2026-a#2": { A: 3, B: 1, C: 4, D: 5, E: 2 },
  "mini-drill-tkp-arsip-2026-a#4": { A: 1, B: 3, C: 5, D: 4, E: 2 },
  "mini-drill-tkp-arsip-2026-a#5": { A: 1, B: 3, C: 4, D: 5, E: 2 },
  "mini-drill-tkp-arsip-2026-a#7": { A: 5, B: 2, C: 4, D: 3, E: 1 },
  "mini-drill-tkp-arsip-2026-a#8": { A: 3, B: 2, C: 1, D: 4, E: 5 },
  "mini-drill-tkp-arsip-2026-a#11": { A: 4, B: 5, C: 1, D: 3, E: 2 },
  "mini-drill-tkp-arsip-2026-a#12": { A: 4, B: 2, C: 1, D: 5, E: 3 },
  "mini-drill-tkp-arsip-2026-a#13": { A: 4, B: 3, C: 5, D: 1, E: 2 },
  "mini-drill-tkp-arsip-2026-a#14": { A: 5, B: 1, C: 3, D: 4, E: 2 },
  "mini-drill-tkp-arsip-2026-a#17": { A: 2, B: 3, C: 1, D: 4, E: 5 },
  "mini-drill-tkp-arsip-2026-a#19": { A: 4, B: 2, C: 5, D: 1, E: 3 },
  "mini-drill-tkp-arsip-2026-a#24": { A: 1, B: 5, C: 4, D: 3, E: 2 },
  "mini-drill-tkp-arsip-2026-a#25": { A: 2, B: 5, C: 3, D: 4, E: 1 },
  "mini-drill-tkp-arsip-2026-a#27": { A: 1, B: 2, C: 5, D: 4, E: 3 },
  "mini-drill-tkp-arsip-2026-a#30": { A: 3, B: 5, C: 1, D: 2, E: 4 },
  "mini-drill-tkp-arsip-2026-a#31": { A: 5, B: 1, C: 2, D: 4, E: 3 },
  "mini-drill-tkp-arsip-2026-a#33": { A: 5, B: 1, C: 3, D: 4, E: 2 },
  "mini-drill-tkp-arsip-2026-a#36": { A: 4, B: 2, C: 3, D: 5, E: 1 },
  "mini-drill-tkp-arsip-2026-a#37": { A: 2, B: 4, C: 1, D: 3, E: 5 },
  "mini-drill-tkp-arsip-2026-a#39": { A: 2, B: 4, C: 1, D: 5, E: 3 },
  "mini-drill-tkp-arsip-2026-a#45": { A: 3, B: 4, C: 2, D: 5, E: 1 },
  "mini-drill-tkp-arsip-2026-a#48": { A: 5, B: 1, C: 3, D: 4, E: 2 },
  "mini-drill-tkp-arsip-2026-a#51": { A: 1, B: 3, C: 5, D: 4, E: 2 },
  "mini-drill-tkp-arsip-2026-a#54": { A: 5, B: 1, C: 4, D: 2, E: 3 },
  "mini-drill-tkp-arsip-2026-a#60": { A: 5, B: 2, C: 4, D: 3, E: 1 },
  "mini-drill-tkp-arsip-2026-a#63": { A: 5, B: 3, C: 1, D: 4, E: 2 },
  "mini-drill-tkp-arsip-2026-a#66": { A: 4, B: 3, C: 1, D: 5, E: 2 },
  "mini-drill-tkp-arsip-2026-a#69": { A: 2, B: 4, C: 5, D: 3, E: 1 },
  "mini-drill-tkp-arsip-2026-a#75": { A: 2, B: 5, C: 3, D: 1, E: 4 },
  "mini-drill-tkp-arsip-2026-a#81": { A: 4, B: 5, C: 1, D: 2, E: 3 },
  "mini-drill-tkp-arsip-2026-a#87": { A: 4, B: 3, C: 1, D: 2, E: 5 },
  "mini-drill-tkp-arsip-2026-a#93": { A: 1, B: 4, C: 2, D: 5, E: 3 },
  "mini-drill-tkp-arsip-2026-a#99": { A: 3, B: 5, C: 2, D: 4, E: 1 },

  // mini-drill-tkp-arsip-2026-b (3)
  "mini-drill-tkp-arsip-2026-b#5": { A: 4, B: 3, C: 1, D: 5, E: 2 },
  "mini-drill-tkp-arsip-2026-b#11": { A: 4, B: 5, C: 3, D: 1, E: 2 },
  "mini-drill-tkp-arsip-2026-b#17": { A: 5, B: 2, C: 1, D: 4, E: 3 },

  // tryout-akbar-skd-paket-4 (25)
  "tryout-akbar-skd-paket-4#74": { A: 2, B: 1, C: 4, D: 5, E: 3 },
  "tryout-akbar-skd-paket-4#83": { A: 4, B: 5, C: 3, D: 2, E: 1 },
  "tryout-akbar-skd-paket-4#84": { A: 1, B: 4, C: 2, D: 5, E: 3 },
  "tryout-akbar-skd-paket-4#87": { A: 1, B: 4, C: 3, D: 2, E: 5 },
  "tryout-akbar-skd-paket-4#89": { A: 3, B: 1, C: 4, D: 2, E: 5 },
  "tryout-akbar-skd-paket-4#90": { A: 1, B: 3, C: 5, D: 2, E: 4 },
  "tryout-akbar-skd-paket-4#91": { A: 1, B: 2, C: 5, D: 4, E: 3 },
  "tryout-akbar-skd-paket-4#92": { A: 1, B: 4, C: 2, D: 3, E: 5 },
  "tryout-akbar-skd-paket-4#93": { A: 5, B: 4, C: 2, D: 1, E: 3 },
  "tryout-akbar-skd-paket-4#94": { A: 1, B: 2, C: 3, D: 5, E: 4 },
  "tryout-akbar-skd-paket-4#95": { A: 2, B: 5, C: 4, D: 3, E: 1 },
  "tryout-akbar-skd-paket-4#96": { A: 2, B: 4, C: 5, D: 3, E: 1 },
  "tryout-akbar-skd-paket-4#97": { A: 4, B: 2, C: 1, D: 5, E: 3 },
  "tryout-akbar-skd-paket-4#98": { A: 1, B: 4, C: 3, D: 2, E: 5 },
  "tryout-akbar-skd-paket-4#99": { A: 5, B: 3, C: 2, D: 1, E: 4 },
  "tryout-akbar-skd-paket-4#100": { A: 1, B: 5, C: 2, D: 3, E: 4 },
  "tryout-akbar-skd-paket-4#101": { A: 2, B: 5, C: 4, D: 3, E: 1 },
  "tryout-akbar-skd-paket-4#102": { A: 3, B: 2, C: 1, D: 4, E: 5 },
  "tryout-akbar-skd-paket-4#103": { A: 4, B: 2, C: 3, D: 1, E: 5 },
  "tryout-akbar-skd-paket-4#104": { A: 5, B: 2, C: 4, D: 3, E: 1 },
  "tryout-akbar-skd-paket-4#105": { A: 2, B: 3, C: 1, D: 4, E: 5 },
  "tryout-akbar-skd-paket-4#106": { A: 5, B: 3, C: 4, D: 2, E: 1 },
  "tryout-akbar-skd-paket-4#107": { A: 3, B: 2, C: 1, D: 5, E: 4 },
  "tryout-akbar-skd-paket-4#108": { A: 2, B: 1, C: 4, D: 5, E: 3 },
  "tryout-akbar-skd-paket-4#109": { A: 5, B: 1, C: 4, D: 2, E: 3 },

  // tryout-akbar-skd-paket-5 (43)
  "tryout-akbar-skd-paket-5#66": { A: 5, B: 4, C: 1, D: 3, E: 2 },
  "tryout-akbar-skd-paket-5#67": { A: 5, B: 1, C: 4, D: 2, E: 3 },
  "tryout-akbar-skd-paket-5#68": { A: 5, B: 2, C: 1, D: 3, E: 4 },
  "tryout-akbar-skd-paket-5#69": { A: 5, B: 1, C: 3, D: 2, E: 4 },
  "tryout-akbar-skd-paket-5#70": { A: 2, B: 5, C: 1, D: 3, E: 4 },
  "tryout-akbar-skd-paket-5#71": { A: 5, B: 4, C: 1, D: 2, E: 3 },
  "tryout-akbar-skd-paket-5#72": { A: 3, B: 1, C: 4, D: 2, E: 5 },
  "tryout-akbar-skd-paket-5#73": { A: 5, B: 4, C: 2, D: 3, E: 1 },
  "tryout-akbar-skd-paket-5#74": { A: 5, B: 2, C: 1, D: 3, E: 4 },
  "tryout-akbar-skd-paket-5#75": { A: 4, B: 1, C: 5, D: 3, E: 2 },
  "tryout-akbar-skd-paket-5#76": { A: 2, B: 3, C: 1, D: 4, E: 5 },
  "tryout-akbar-skd-paket-5#77": { A: 4, B: 3, C: 2, D: 1, E: 5 },
  "tryout-akbar-skd-paket-5#78": { A: 2, B: 3, C: 1, D: 4, E: 5 },
  "tryout-akbar-skd-paket-5#79": { A: 1, B: 4, C: 2, D: 5, E: 3 },
  "tryout-akbar-skd-paket-5#80": { A: 5, B: 2, C: 1, D: 4, E: 3 },
  "tryout-akbar-skd-paket-5#81": { A: 2, B: 1, C: 3, D: 4, E: 5 },
  "tryout-akbar-skd-paket-5#82": { A: 4, B: 3, C: 5, D: 2, E: 1 },
  "tryout-akbar-skd-paket-5#84": { A: 4, B: 2, C: 1, D: 5, E: 3 },
  "tryout-akbar-skd-paket-5#85": { A: 1, B: 5, C: 4, D: 2, E: 3 },
  "tryout-akbar-skd-paket-5#86": { A: 5, B: 2, C: 1, D: 3, E: 4 },
  "tryout-akbar-skd-paket-5#87": { A: 5, B: 2, C: 1, D: 4, E: 3 },
  "tryout-akbar-skd-paket-5#88": { A: 5, B: 4, C: 2, D: 1, E: 3 },
  "tryout-akbar-skd-paket-5#89": { A: 2, B: 1, C: 5, D: 4, E: 3 },
  "tryout-akbar-skd-paket-5#90": { A: 3, B: 2, C: 1, D: 4, E: 5 },
  "tryout-akbar-skd-paket-5#91": { A: 5, B: 2, C: 1, D: 3, E: 4 },
  "tryout-akbar-skd-paket-5#92": { A: 2, B: 3, C: 4, D: 5, E: 1 },
  "tryout-akbar-skd-paket-5#93": { A: 5, B: 4, C: 3, D: 2, E: 1 },
  "tryout-akbar-skd-paket-5#94": { A: 5, B: 3, C: 1, D: 4, E: 2 },
  "tryout-akbar-skd-paket-5#95": { A: 3, B: 1, C: 2, D: 4, E: 5 },
  "tryout-akbar-skd-paket-5#96": { A: 2, B: 4, C: 5, D: 1, E: 3 },
  "tryout-akbar-skd-paket-5#97": { A: 4, B: 1, C: 3, D: 5, E: 2 },
  "tryout-akbar-skd-paket-5#98": { A: 1, B: 4, C: 5, D: 3, E: 2 },
  "tryout-akbar-skd-paket-5#99": { A: 3, B: 5, C: 4, D: 1, E: 2 },
  "tryout-akbar-skd-paket-5#100": { A: 1, B: 2, C: 5, D: 3, E: 4 },
  "tryout-akbar-skd-paket-5#101": { A: 4, B: 5, C: 2, D: 1, E: 3 },
  "tryout-akbar-skd-paket-5#102": { A: 1, B: 2, C: 3, D: 4, E: 5 },
  "tryout-akbar-skd-paket-5#103": { A: 4, B: 2, C: 1, D: 3, E: 5 },
  "tryout-akbar-skd-paket-5#104": { A: 1, B: 5, C: 2, D: 4, E: 3 },
  "tryout-akbar-skd-paket-5#106": { A: 2, B: 4, C: 5, D: 1, E: 3 },
  "tryout-akbar-skd-paket-5#107": { A: 5, B: 4, C: 2, D: 1, E: 3 },
  "tryout-akbar-skd-paket-5#108": { A: 5, B: 1, C: 2, D: 3, E: 4 },
  "tryout-akbar-skd-paket-5#109": { A: 4, B: 5, C: 1, D: 3, E: 2 },
  "tryout-akbar-skd-paket-5#110": { A: 4, B: 5, C: 1, D: 2, E: 3 },

  // tryout-akbar-skd-paket-6 (2)
  "tryout-akbar-skd-paket-6#69": { A: 2, B: 3, C: 5, D: 4, E: 1 },
  "tryout-akbar-skd-paket-6#75": { A: 4, B: 2, C: 5, D: 1, E: 3 },

  // tryout-akbar-skd-paket-7 (6)
  "tryout-akbar-skd-paket-7#81": { A: 5, B: 2, C: 1, D: 3, E: 4 },
  "tryout-akbar-skd-paket-7#87": { A: 5, B: 2, C: 4, D: 1, E: 3 },
  "tryout-akbar-skd-paket-7#93": { A: 5, B: 1, C: 4, D: 2, E: 3 },
  "tryout-akbar-skd-paket-7#99": { A: 5, B: 1, C: 4, D: 3, E: 2 },
  "tryout-akbar-skd-paket-7#105": { A: 4, B: 5, C: 3, D: 1, E: 2 },
  "tryout-akbar-skd-paket-7#109": { A: 5, B: 3, C: 1, D: 2, E: 4 },

  // tryout-akbar-skd-paket-8 (23)
  "tryout-akbar-skd-paket-8#66": { A: 4, B: 5, C: 3, D: 1, E: 2 },
  "tryout-akbar-skd-paket-8#69": { A: 5, B: 1, C: 3, D: 4, E: 2 },
  "tryout-akbar-skd-paket-8#72": { A: 2, B: 5, C: 3, D: 4, E: 1 },
  "tryout-akbar-skd-paket-8#75": { A: 1, B: 5, C: 2, D: 3, E: 4 },
  "tryout-akbar-skd-paket-8#78": { A: 3, B: 2, C: 1, D: 5, E: 4 },
  "tryout-akbar-skd-paket-8#81": { A: 4, B: 5, C: 3, D: 1, E: 2 },
  "tryout-akbar-skd-paket-8#84": { A: 5, B: 3, C: 2, D: 1, E: 4 },
  "tryout-akbar-skd-paket-8#87": { A: 1, B: 3, C: 2, D: 4, E: 5 },
  "tryout-akbar-skd-paket-8#88": { A: 2, B: 5, C: 4, D: 1, E: 3 },
  "tryout-akbar-skd-paket-8#90": { A: 1, B: 3, C: 2, D: 5, E: 4 },
  "tryout-akbar-skd-paket-8#91": { A: 4, B: 5, C: 3, D: 1, E: 2 },
  "tryout-akbar-skd-paket-8#93": { A: 3, B: 2, C: 5, D: 1, E: 4 },
  "tryout-akbar-skd-paket-8#94": { A: 2, B: 1, C: 3, D: 4, E: 5 },
  "tryout-akbar-skd-paket-8#96": { A: 4, B: 3, C: 5, D: 2, E: 1 },
  "tryout-akbar-skd-paket-8#97": { A: 1, B: 5, C: 4, D: 3, E: 2 },
  "tryout-akbar-skd-paket-8#99": { A: 1, B: 3, C: 5, D: 4, E: 2 },
  "tryout-akbar-skd-paket-8#100": { A: 5, B: 3, C: 1, D: 2, E: 4 },
  "tryout-akbar-skd-paket-8#102": { A: 4, B: 5, C: 3, D: 1, E: 2 },
  "tryout-akbar-skd-paket-8#103": { A: 4, B: 1, C: 5, D: 2, E: 3 },
  "tryout-akbar-skd-paket-8#105": { A: 1, B: 4, C: 3, D: 2, E: 5 },
  "tryout-akbar-skd-paket-8#106": { A: 5, B: 2, C: 3, D: 1, E: 4 },
  "tryout-akbar-skd-paket-8#108": { A: 2, B: 1, C: 4, D: 3, E: 5 },
  "tryout-akbar-skd-paket-8#109": { A: 1, B: 4, C: 5, D: 3, E: 2 },
};

function stripPdfFooterArtifacts(text: string): string {
  return text
    .replace(/\s*Modul Simulasi SKD CAT BKN - Paket 110 Soal \(TWK • TIU • TKP\)(?:\s+TKP • [A-Z &\-]+)?\s*$/u, "")
    .replace(/\s*TKP • (?:SOSIAL BUDAYA|TEKNOLOGI INFORMASI & KOMUNIKASI|PROFESIONALISME|ANTI-RADIKALISME|PELAYANAN PUBLIK|JEJARING KERJA)\s*$/u, "")
    .replace(/\s*\(1\)\s*\(2\)\s*\(3\)\s*\(4\)\s*\?\s*\(5\)\s*$/u, "")
    .trim();
}

async function main() {
  const keys = Object.keys(TKP_WEIGHT_FIXES);
  console.log(`Validating ${keys.length} TKP weight mappings...`);

  // Validate every mapping is an exact permutation of 1,2,3,4,5
  for (const [key, map] of Object.entries(TKP_WEIGHT_FIXES)) {
    const sorted = Object.values(map).sort((a, b) => a - b).join(",");
    if (sorted !== "1,2,3,4,5") {
      throw new Error(`Invalid weight permutation for ${key}: ${sorted}`);
    }
  }

  const questions = await prisma.question.findMany({
    where: {
      package: {
        slug: {
          in: [
            "mini-drill-tkp-arsip-2026-a",
            "mini-drill-tkp-arsip-2026-b",
            "tryout-akbar-skd-paket-4",
            "tryout-akbar-skd-paket-5",
            "tryout-akbar-skd-paket-6",
            "tryout-akbar-skd-paket-7",
            "tryout-akbar-skd-paket-8",
          ],
        },
      },
      topic: { subtest: { code: "TKP" } },
    },
    include: {
      package: { select: { slug: true } },
      options: { orderBy: { label: "asc" } },
    },
  });

  const qByKey = new Map(questions.map((q) => [`${q.package.slug}#${q.orderNumber}`, q]));
  let updatedQuestions = 0;
  let updatedOptions = 0;
  let cleanedArtifacts = 0;

  // 1. Apply exact 1-5 weights while strictly preserving every existing score-5 option
  for (const [key, map] of Object.entries(TKP_WEIGHT_FIXES)) {
    const q = qByKey.get(key);
    if (!q) {
      throw new Error(`Question not found in DB: ${key}`);
    }
    const existingFive = q.options.find((o) => o.scoreWeight === 5);
    const targetFiveLabel = (Object.entries(map).find(([, w]) => w === 5) || [])[0];
    if (!existingFive || existingFive.label !== targetFiveLabel) {
      throw new Error(
        `Safety guard tripped on ${key}: existing score-5 is ${existingFive?.label ?? "NONE"}, target is ${targetFiveLabel}`
      );
    }

    let qChanged = false;
    for (const opt of q.options) {
      const label = opt.label as keyof WeightMap;
      const targetWeight = map[label];
      const cleanedContent = stripPdfFooterArtifacts(opt.content);
      const needsWeight = opt.scoreWeight !== targetWeight;
      const needsClean = cleanedContent !== opt.content;
      if (needsWeight || needsClean) {
        await prisma.option.update({
          where: { id: opt.id },
          data: {
            ...(needsWeight ? { scoreWeight: targetWeight } : {}),
            ...(needsClean ? { content: cleanedContent } : {}),
          },
        });
        if (needsWeight) updatedOptions++;
        if (needsClean) cleanedArtifacts++;
        qChanged = true;
      }
    }
    if (qChanged) updatedQuestions++;
  }

  // 2. Also strip any identical stray PDF footer artifacts across all other options in the DB
  const allOptions = await prisma.option.findMany({
    where: {
      OR: [
        { content: { contains: "Modul Simulasi SKD CAT BKN" } },
        { content: { contains: "TKP • " } },
        { content: { contains: "(1) (2) (3) (4) ? (5)" } },
      ],
    },
  });
  for (const opt of allOptions) {
    const cleaned = stripPdfFooterArtifacts(opt.content);
    if (cleaned !== opt.content && cleaned.length > 0) {
      await prisma.option.update({
        where: { id: opt.id },
        data: { content: cleaned },
      });
      cleanedArtifacts++;
    }
  }

  console.log(
    `Done! Updated ${updatedQuestions} questions (${updatedOptions} option weights fixed, ${cleanedArtifacts} PDF footer artifacts cleaned).`
  );
}

main()
  .catch((e) => {
    console.error("Failed to repair TKP archive weights:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
