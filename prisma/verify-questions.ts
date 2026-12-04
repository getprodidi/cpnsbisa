import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function verify() {
  const questions = await prisma.question.findMany({
    include: {
      package: { select: { title: true, slug: true } },
      topic: { include: { subtest: true } },
      options: { orderBy: { label: "asc" } },
    },
  });

  const materials = await prisma.studyMaterial.findMany();
  const failures: string[] = [];

  for (const q of questions) {
    const ref = `[${q.package.slug} #${q.orderNumber}]`;
    const sub = q.topic.subtest.code;
    const labels = q.options.map((o) => o.label).join(",");
    if (labels !== "A,B,C,D,E") {
      failures.push(`${ref} Options labels invalid: ${labels}`);
    }
    if (!q.content.trim() || !q.explanation.trim()) {
      failures.push(`${ref} Missing content or explanation`);
    }
    if (q.content.includes("—") || q.explanation.includes("—") || q.sourceNote.includes("—")) {
      failures.push(`${ref} Contains forbidden em dash`);
    }
    for (const o of q.options) {
      if (!o.content.trim()) failures.push(`${ref} Empty option ${o.label}`);
      if (o.content.includes("—")) failures.push(`${ref} Em dash in option ${o.label}`);
    }

    const weights = q.options.map((o) => o.scoreWeight).sort((a, b) => a - b);
    if (sub === "TKP") {
      if (weights.join(",") !== "1,2,3,4,5") {
        failures.push(`${ref} TKP weights must be exact 1,2,3,4,5, got: ${weights.join(",")}`);
      }
    } else {
      if (weights.join(",") !== "0,0,0,0,5") {
        failures.push(`${ref} ${sub} weights must be exact 0,0,0,0,5, got: ${weights.join(",")}`);
      }
    }
  }

  for (const m of materials) {
    if (m.title.includes("—") || m.summary.includes("—") || m.contentMarkdown.includes("—")) {
      failures.push(`[Material ${m.slug}] Contains forbidden em dash`);
    }
  }

  // Verify Full 110 SKD distribution
  const full110 = await prisma.examPackage.findUnique({
    where: { slug: "tryout-akbar-skd-full-110" },
    include: {
      questions: { include: { topic: { include: { subtest: true } } } },
    },
  });
  if (!full110) {
    failures.push("Missing tryout-akbar-skd-full-110 package!");
  } else {
    const counts: Record<string, number> = {};
    for (const q of full110.questions) {
      const code = q.topic.subtest.code;
      counts[code] = (counts[code] || 0) + 1;
    }
    if (counts.TWK !== 30 || counts.TIU !== 35 || counts.TKP !== 45) {
      failures.push(`Full 110 SKD distribution wrong: ${JSON.stringify(counts)}`);
    }
  }

  // Verify all 100-question Mini Drill packages have >= 100 unique questions each
  for (const slug of [
    "mini-drill-twk-wawasan",
    "mini-drill-tiu-penalaran",
    "mini-drill-tiu-beragam-100",
    "mini-drill-tiu-figural-30",
    "mini-drill-tkp-karakteristik",
  ]) {
    const pkg = await prisma.examPackage.findUnique({
      where: { slug },
      include: { questions: { select: { content: true } } },
    });
    if (!pkg || pkg.questions.length < 100) {
      failures.push(`${slug} must have >= 100 questions, got ${pkg?.questions.length ?? 0}`);
    } else {
      const uniqueContents = new Set(pkg.questions.map((q) => q.content.trim().toLowerCase()));
      if (uniqueContents.size !== pkg.questions.length) {
        failures.push(`${slug} has duplicate question texts (${pkg.questions.length - uniqueContents.size} duplicates)`);
      }
    }
  }

  if (failures.length > 0) {
    console.error("VERIFICATION FAILED:\n" + failures.join("\n"));
    process.exit(1);
  }

  console.log(`ALL ${questions.length} QUESTIONS & ${materials.length} MATERIALS VERIFIED 100% CLEAN!`);
}

verify()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
