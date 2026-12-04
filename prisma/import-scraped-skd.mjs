import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const jsonPath = path.join(process.cwd(), "data", "import_packages_2026.json");
  const packages = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

  const topics = await prisma.topic.findMany();
  const topicBySlug = new Map(topics.map((t) => [t.slug, t.id]));

  let createdPkgs = 0;
  let skippedPkgs = 0;
  let createdQs = 0;

  for (const pkg of packages) {
    const existing = await prisma.examPackage.findUnique({ where: { slug: pkg.slug } });
    if (existing) {
      skippedPkgs += 1;
      console.log(`SKIP (already exists): ${pkg.slug}`);
      continue;
    }

    const created = await prisma.examPackage.create({
      data: {
        slug: pkg.slug,
        title: pkg.title,
        type: pkg.type,
        description: pkg.description,
        durationMinutes: pkg.durationMinutes,
        passingGradeJson: pkg.passingGradeJson,
        isPublished: true,
      },
    });

    for (let i = 0; i < pkg.questions.length; i++) {
      const q = pkg.questions[i];
      const topicId = topicBySlug.get(q.topicSlug);
      if (!topicId) {
        throw new Error(`Unknown topicSlug: ${q.topicSlug}`);
      }
      await prisma.question.create({
        data: {
          packageId: created.id,
          topicId,
          orderNumber: i + 1,
          content: q.content,
          explanation: q.explanation,
          sourceNote: q.source || "Bank Soal SKD CPNS 2026 (Terverifikasi)",
          options: {
            create: q.options.map((o) => ({
              label: o.label,
              content: o.content,
              scoreWeight: o.scoreWeight,
            })),
          },
        },
      });
      createdQs += 1;
    }

    createdPkgs += 1;
    console.log(`IMPORTED: ${pkg.slug} (${pkg.questions.length} soal)`);
  }

  const totalQs = await prisma.question.count();
  const totalPkgs = await prisma.examPackage.count();
  console.log(`\nDONE! Created ${createdPkgs} packages (skipped ${skippedPkgs}), +${createdQs} questions.`);
  console.log(`DB Totals now: ${totalPkgs} packages, ${totalQs} questions.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
