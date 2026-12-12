// Idempotent seed runner for 19 SKB Paket 2 HOTS packages (+190 questions) & 19 deep-dive StudyMaterials
// Also marks the 4 starter SkbRequest entries (Auditor, Analis Kebijakan, Perawat, Pranata Komputer) as DONE.
// Usage: node prisma/seed-skb-paket2-all19.mjs

import fs from "fs";
import { PrismaClient } from "@prisma/client";
import { SKB_WAVE2_A } from "./seed-data/skb-paket2-wave2-a.mjs";
import { SKB_WAVE2_B } from "./seed-data/skb-paket2-wave2-b.mjs";
import { SKB_WAVE2_C } from "./seed-data/skb-paket2-wave2-c.mjs";
import { SKB_WAVE2_D } from "./seed-data/skb-paket2-wave2-d.mjs";

if (!process.env.DATABASE_URL && fs.existsSync(".env")) {
  for (const line of fs.readFileSync(".env", "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

const prisma = new PrismaClient();
const ALL_ITEMS = [...SKB_WAVE2_A, ...SKB_WAVE2_B, ...SKB_WAVE2_C, ...SKB_WAVE2_D];

const STARTER_KEYWORDS = [
  "auditor ahli pertama",
  "analis kebijakan ahli pertama",
  "perawat terampil",
  "pranata komputer ahli pertama",
];

function validateAll(items) {
  const errors = [];
  if (items.length !== 19) {
    errors.push(`Expected 19 formasi items, got ${items.length}`);
  }
  const seenPkgSlugs = new Set();
  const seenMatSlugs = new Set();
  const seenStems = new Set();

  for (const item of items) {
    const tag = `[${item.formasiSlug}]`;
    if (seenPkgSlugs.has(item.pkg.slug)) errors.push(`${tag} Duplicate pkg slug ${item.pkg.slug}`);
    seenPkgSlugs.add(item.pkg.slug);
    if (seenMatSlugs.has(item.material.slug)) errors.push(`${tag} Duplicate material slug ${item.material.slug}`);
    seenMatSlugs.add(item.material.slug);

    for (const text of [
      item.pkg.title,
      item.pkg.description,
      item.material.title,
      item.material.summary,
      item.material.contentMarkdown,
    ]) {
      if (!text || !text.trim()) errors.push(`${tag} Empty package/material field`);
      if (text && text.includes("\u2014")) errors.push(`${tag} Em dash in package/material`);
    }

    if (!Array.isArray(item.questions) || item.questions.length !== 10) {
      errors.push(`${tag} Expected 10 questions, got ${item.questions?.length ?? 0}`);
      continue;
    }

    for (const q of item.questions) {
      const qTag = `${tag}#${q.orderNumber}`;
      const labels = (q.options || []).map((o) => o.label).join(",");
      if (labels !== "A,B,C,D,E") errors.push(`${qTag} Invalid labels: ${labels}`);
      const weights = (q.options || []).map((o) => o.scoreWeight).sort((a, b) => a - b).join(",");
      if (weights !== "0,0,0,0,5") errors.push(`${qTag} Invalid weights: ${weights}`);
      for (const t of [q.content, q.explanation, q.sourceNote, ...(q.options || []).map((o) => o.content)]) {
        if (!t || !t.trim()) errors.push(`${qTag} Empty question/option text`);
        if (t && t.includes("\u2014")) errors.push(`${qTag} Contains forbidden em dash`);
      }
      const norm = q.content.trim().toLowerCase();
      if (seenStems.has(norm)) errors.push(`${qTag} Duplicate stem inside wave`);
      seenStems.add(norm);
    }
  }

  if (errors.length > 0) {
    throw new Error("Pre-flight validation failed:\n" + errors.join("\n"));
  }
}

async function main() {
  validateAll(ALL_ITEMS);

  const existingAllStems = new Set(
    (
      await prisma.question.findMany({
        where: { package: { slug: { notIn: ALL_ITEMS.map((i) => i.pkg.slug) } } },
        select: { content: true },
      })
    ).map((q) => q.content.trim().toLowerCase())
  );

  for (const item of ALL_ITEMS) {
    for (const q of item.questions) {
      if (existingAllStems.has(q.content.trim().toLowerCase())) {
        throw new Error(`Duplicate stem vs existing DB in ${item.pkg.slug} #${q.orderNumber}`);
      }
    }
  }

  let upsertedMaterials = 0;
  let upsertedPackages = 0;
  let createdQuestions = 0;
  let skippedExistingPackages = 0;

  for (const item of ALL_ITEMS) {
    const formasi = await prisma.formasi.findUnique({ where: { slug: item.formasiSlug } });
    if (!formasi) {
      throw new Error(`Formasi tidak ditemukan di database: ${item.formasiSlug}`);
    }
    const topic = await prisma.topic.findUnique({ where: { slug: item.topicSlug } });
    if (!topic) {
      throw new Error(`Topic tidak ditemukan di database: ${item.topicSlug}`);
    }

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
    upsertedMaterials += 1;

    const pkg = await prisma.examPackage.upsert({
      where: { slug: item.pkg.slug },
      update: {
        title: item.pkg.title,
        description: item.pkg.description,
        type: "SKB",
        formasiId: formasi.id,
        durationMinutes: item.pkg.durationMinutes,
        passingGradeJson: JSON.stringify({ SKB: 50 }),
        isPublished: true,
      },
      create: {
        title: item.pkg.title,
        slug: item.pkg.slug,
        description: item.pkg.description,
        type: "SKB",
        formasiId: formasi.id,
        durationMinutes: item.pkg.durationMinutes,
        passingGradeJson: JSON.stringify({ SKB: 50 }),
        isPublished: true,
      },
    });
    upsertedPackages += 1;

    const existingCount = await prisma.question.count({ where: { packageId: pkg.id } });
    if (existingCount === 0) {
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
    } else {
      skippedExistingPackages += 1;
    }
  }

  // Mark the 4 starter SkbRequest rows as DONE (all 4 already have 2 SKB packages + study material)
  const openReqs = await prisma.skbRequest.findMany({
    where: { status: { not: "DONE" } },
  });
  let fulfilledStarterRequests = 0;
  for (const req of openReqs) {
    const low = req.title.toLowerCase();
    if (STARTER_KEYWORDS.some((kw) => low.includes(kw))) {
      await prisma.skbRequest.update({
        where: { id: req.id },
        data: { status: "DONE" },
      });
      fulfilledStarterRequests += 1;
    }
  }

  const [totalFormasi, totalSkbPackages, totalSkbQuestions, totalAllQuestions, totalMaterials, remainingOpenReqs] =
    await Promise.all([
      prisma.formasi.count(),
      prisma.examPackage.count({ where: { type: "SKB", isPublished: true } }),
      prisma.question.count({ where: { package: { type: "SKB" } } }),
      prisma.question.count(),
      prisma.studyMaterial.count({ where: { isPublished: true } }),
      prisma.skbRequest.count({ where: { status: { not: "DONE" } } }),
    ]);

  console.log(
    JSON.stringify(
      {
        status: "OK",
        upsertedMaterials,
        upsertedPackages,
        createdQuestions,
        skippedExistingPackages,
        fulfilledStarterRequests,
        dbTotals: {
          totalFormasi,
          totalSkbPackages,
          totalSkbQuestions,
          totalAllQuestions,
          totalMaterials,
          remainingOpenReqs,
        },
      },
      null,
      2
    )
  );
}

main()
  .catch((err) => {
    console.error("Seed SKB Paket 2 All-19 gagal:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
