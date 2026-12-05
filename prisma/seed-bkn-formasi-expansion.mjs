// Idempotent seed runner for 12 BKN 2026 SKB Formasi Expansion
// Usage: node prisma/seed-bkn-formasi-expansion.mjs
// Safe to run multiple times on local dev.db and production VPS SQLite DB.

import { PrismaClient } from "@prisma/client";
import { BKN_SKB_BATCH_1 } from "./seed-data/bkn-skb-batch1.mjs";
import { BKN_SKB_BATCH_2 } from "./seed-data/bkn-skb-batch2.mjs";
import { BKN_SKB_BATCH_3 } from "./seed-data/bkn-skb-batch3.mjs";

const prisma = new PrismaClient();
const ALL_BKN_SKB = [...BKN_SKB_BATCH_1, ...BKN_SKB_BATCH_2, ...BKN_SKB_BATCH_3];

async function main() {
  const skbSubtest = await prisma.subtest.findUnique({ where: { code: "SKB" } });
  if (!skbSubtest) {
    throw new Error('Subtest "SKB" tidak ditemukan di database. Jalankan seed utama terlebih dahulu.');
  }

  let createdFormasi = 0;
  let createdPackages = 0;
  let createdQuestions = 0;
  let createdMaterials = 0;

  for (const item of ALL_BKN_SKB) {
    const existingFormasi = await prisma.formasi.findUnique({
      where: { slug: item.formasi.slug },
    });

    const formasi = await prisma.formasi.upsert({
      where: { slug: item.formasi.slug },
      update: {
        name: item.formasi.name,
        description: item.formasi.description,
        iconKey: item.formasi.iconKey,
      },
      create: {
        name: item.formasi.name,
        slug: item.formasi.slug,
        description: item.formasi.description,
        iconKey: item.formasi.iconKey,
      },
    });
    if (!existingFormasi) createdFormasi += 1;

    const topic = await prisma.topic.upsert({
      where: { slug: item.topic.slug },
      update: {
        name: item.topic.name,
        subtestId: skbSubtest.id,
      },
      create: {
        name: item.topic.name,
        slug: item.topic.slug,
        subtestId: skbSubtest.id,
      },
    });

    const existingMat = await prisma.studyMaterial.findUnique({
      where: { slug: item.material.slug },
    });

    await prisma.studyMaterial.upsert({
      where: { slug: item.material.slug },
      update: {
        topicId: topic.id,
        title: item.material.title,
        summary: item.material.summary,
        contentMarkdown: item.material.contentMarkdown,
        estimatedReadMin: item.material.estimatedReadMin,
        orderNumber: item.material.orderNumber,
        isPublished: true,
      },
      create: {
        topicId: topic.id,
        title: item.material.title,
        slug: item.material.slug,
        summary: item.material.summary,
        contentMarkdown: item.material.contentMarkdown,
        estimatedReadMin: item.material.estimatedReadMin,
        orderNumber: item.material.orderNumber,
        isPublished: true,
      },
    });
    if (!existingMat) createdMaterials += 1;

    const existingPkg = await prisma.examPackage.findUnique({
      where: { slug: item.pkg.slug },
    });

    const pkg = await prisma.examPackage.upsert({
      where: { slug: item.pkg.slug },
      update: {
        title: item.pkg.title,
        description: item.pkg.description,
        type: "SKB",
        formasiId: formasi.id,
        durationMinutes: item.pkg.durationMinutes,
        passingGradeJson: JSON.stringify({ SKB: 30 }),
        isPublished: true,
      },
      create: {
        title: item.pkg.title,
        slug: item.pkg.slug,
        description: item.pkg.description,
        type: "SKB",
        formasiId: formasi.id,
        durationMinutes: item.pkg.durationMinutes,
        passingGradeJson: JSON.stringify({ SKB: 30 }),
        isPublished: true,
      },
    });
    if (!existingPkg) createdPackages += 1;

    const existingQuestionCount = await prisma.question.count({
      where: { packageId: pkg.id },
    });

    if (existingQuestionCount === 0) {
      for (const q of item.questions) {
        await prisma.question.create({
          data: {
            packageId: pkg.id,
            topicId: topic.id,
            orderNumber: q.orderNumber,
            content: q.content,
            explanation: q.explanation,
            sourceNote: q.sourceNote,
            options: {
              create: q.options.map((opt) => ({
                label: opt.label,
                content: opt.content,
                scoreWeight: opt.scoreWeight,
              })),
            },
          },
        });
        createdQuestions += 1;
      }
    }
  }

  const [totalFormasi, totalSkbPackages, totalSkbQuestions, totalMaterials] = await Promise.all([
    prisma.formasi.count(),
    prisma.examPackage.count({ where: { type: "SKB", isPublished: true } }),
    prisma.question.count({ where: { package: { type: "SKB" } } }),
    prisma.studyMaterial.count({ where: { isPublished: true } }),
  ]);

  console.log(
    JSON.stringify(
      {
        status: "OK",
        batchSize: ALL_BKN_SKB.length,
        newlyCreated: {
          formasi: createdFormasi,
          packages: createdPackages,
          questions: createdQuestions,
          materials: createdMaterials,
        },
        dbTotals: {
          totalFormasi,
          totalSkbPackages,
          totalSkbQuestions,
          totalMaterials,
        },
      },
      null,
      2
    )
  );
}

main()
  .catch((err) => {
    console.error("Seed BKN Formasi Expansion gagal:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
