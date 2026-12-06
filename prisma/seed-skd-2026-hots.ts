import { PrismaClient } from "@prisma/client";
import { skd2026HotsTwkQuestions } from "./seed-data/skd2026-hots-twk";
import { skd2026HotsTiuQuestions } from "./seed-data/skd2026-hots-tiu";
import { skd2026HotsTkpQuestions } from "./seed-data/skd2026-hots-tkp";
import type { QuestionSeed } from "./seed-data/skd-questions";

const prisma = new PrismaClient();

const PACKAGE_SLUG = "tryout-akbar-skd-2026-hots-ekstrem";
const PACKAGE_TITLE = "Tryout Akbar SKD CPNS 2026: Edisi HOTS Ekstrem (Full 110 Soal)";
const PACKAGE_DESCRIPTION =
  "Paket latihan SKD CPNS 2026 tingkat kesulitan HOTS Ekstrem berstandar KepmenPANRB Nomor 674 Tahun 2026 (30 TWK penalaran konstitusi/integritas/bahasa, 35 TIU silogisme majemuk, analitis multi-kendala, induktif, deret/matriks pola, kecukupan data A-E, tabel pernyataan/optimasi, figural & matriks 3x3 SVG tanpa analogi kata lama, serta 45 TKP dilema etis kompleks termasuk AI/UU PDP/SPBE dan anti-radikalisme).";

async function main() {
  console.log("Seeding Paket Tryout Akbar SKD CPNS 2026: Edisi HOTS Ekstrem (110 Soal)...");

  const allQuestions: QuestionSeed[] = [
    ...skd2026HotsTwkQuestions,
    ...skd2026HotsTiuQuestions,
    ...skd2026HotsTkpQuestions,
  ];

  if (
    skd2026HotsTwkQuestions.length !== 30 ||
    skd2026HotsTiuQuestions.length !== 35 ||
    skd2026HotsTkpQuestions.length !== 45 ||
    allQuestions.length !== 110
  ) {
    throw new Error(
      `Expected 30 TWK + 35 TIU + 45 TKP = 110 questions, got TWK=${skd2026HotsTwkQuestions.length}, TIU=${skd2026HotsTiuQuestions.length}, TKP=${skd2026HotsTkpQuestions.length}`
    );
  }

  const allTopics = await prisma.topic.findMany({ select: { id: true, slug: true } });
  const topicMap = new Map(allTopics.map((t) => [t.slug, t.id]));

  for (const [idx, q] of allQuestions.entries()) {
    if (!topicMap.has(q.topicSlug)) {
      throw new Error(`Topic slug not found at #${idx + 1}: ${q.topicSlug}. Run seed-skd-2026-upgrade.ts first.`);
    }
  }

  const passingGradeJson = JSON.stringify({ TWK: 65, TIU: 80, TKP: 166 });

  const existing = await prisma.examPackage.findUnique({
    where: { slug: PACKAGE_SLUG },
    include: { _count: { select: { questions: true } } },
  });

  if (existing) {
    await prisma.examPackage.update({
      where: { id: existing.id },
      data: {
        title: PACKAGE_TITLE,
        description: PACKAGE_DESCRIPTION,
        type: "SKD",
        durationMinutes: 100,
        passingGradeJson,
        isPublished: true,
      },
    });

    if (existing._count.questions < allQuestions.length) {
      const toAdd = allQuestions.slice(existing._count.questions);
      let nextOrder = existing._count.questions + 1;
      for (const q of toAdd) {
        const topicId = topicMap.get(q.topicSlug)!;
        await prisma.question.create({
          data: {
            packageId: existing.id,
            topicId,
            orderNumber: nextOrder++,
            content: q.content,
            explanation: q.explanation,
            sourceNote: q.sourceNote,
            options: {
              create: q.options.map((o) => ({
                label: o.label,
                content: o.content,
                scoreWeight: o.scoreWeight,
              })),
            },
          },
        });
      }
      console.log(`Appended ${toAdd.length} questions to existing package: ${PACKAGE_SLUG}`);
    } else {
      console.log(`Package already exists with ${existing._count.questions} questions; updated metadata: ${PACKAGE_SLUG}`);
    }
    return;
  }

  await prisma.examPackage.create({
    data: {
      slug: PACKAGE_SLUG,
      title: PACKAGE_TITLE,
      description: PACKAGE_DESCRIPTION,
      type: "SKD",
      durationMinutes: 100,
      passingGradeJson,
      isPublished: true,
      questions: {
        create: allQuestions.map((q, idx) => ({
          topicId: topicMap.get(q.topicSlug)!,
          orderNumber: idx + 1,
          content: q.content,
          explanation: q.explanation,
          sourceNote: q.sourceNote,
          options: {
            create: q.options.map((o) => ({
              label: o.label,
              content: o.content,
              scoreWeight: o.scoreWeight,
            })),
          },
        })),
      },
    },
  });

  console.log(`Created package ${PACKAGE_SLUG} with 110 HOTS Ekstrem questions (30 TWK, 35 TIU, 45 TKP).`);
}

main()
  .catch((e) => {
    console.error("Failed to seed SKD 2026 HOTS Ekstrem package:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
