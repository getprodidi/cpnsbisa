import { PrismaClient } from "@prisma/client";
import { canRenderVisualOptions, resolveQuestionVisual } from "../src/lib/figural/registry";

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

  // Verify SKD 2026 packages (KepmenPANRB 674/2026)
  const akbar2026 = await prisma.examPackage.findUnique({
    where: { slug: "tryout-akbar-skd-2026-kepmen-674" },
    include: {
      questions: {
        include: { topic: { include: { subtest: true } }, options: { orderBy: { label: "asc" } } },
      },
    },
  });
  if (!akbar2026) {
    failures.push("Missing tryout-akbar-skd-2026-kepmen-674 package!");
  } else {
    const counts: Record<string, number> = {};
    const uniq = new Set<string>();
    for (const q of akbar2026.questions) {
      const code = q.topic.subtest.code;
      counts[code] = (counts[code] || 0) + 1;
      uniq.add(q.content.trim().toLowerCase());
    }
    if (counts.TWK !== 30 || counts.TIU !== 35 || counts.TKP !== 45) {
      failures.push(`SKD 2026 Akbar distribution wrong: ${JSON.stringify(counts)}`);
    }
    if (uniq.size !== akbar2026.questions.length) {
      failures.push(`SKD 2026 Akbar has duplicate questions`);
    }
  }

  // Verify SKD 2026 HOTS Ekstrem package
  const hots2026 = await prisma.examPackage.findUnique({
    where: { slug: "tryout-akbar-skd-2026-hots-ekstrem" },
    include: {
      questions: {
        include: { topic: { include: { subtest: true } }, options: { orderBy: { label: "asc" } } },
      },
    },
  });
  if (!hots2026) {
    failures.push("Missing tryout-akbar-skd-2026-hots-ekstrem package!");
  } else {
    const counts: Record<string, number> = {};
    const uniq = new Set<string>();
    const akbarSet = new Set(akbar2026?.questions.map((q) => q.content.trim().toLowerCase()) ?? []);
    for (const q of hots2026.questions) {
      const code = q.topic.subtest.code;
      counts[code] = (counts[code] || 0) + 1;
      const key = q.content.trim().toLowerCase();
      uniq.add(key);
      if (akbarSet.has(key)) {
        failures.push(`SKD 2026 HOTS Ekstrem #${q.orderNumber} duplicates tryout-akbar-skd-2026-kepmen-674`);
      }
    }
    if (counts.TWK !== 30 || counts.TIU !== 35 || counts.TKP !== 45) {
      failures.push(`SKD 2026 HOTS Ekstrem distribution wrong: ${JSON.stringify(counts)}`);
    }
    if (uniq.size !== hots2026.questions.length) {
      failures.push(`SKD 2026 HOTS Ekstrem has duplicate questions`);
    }
  }

  // Verify SKD 2026 HOTS Ekstrem Seri 2 package
  const hotsSeri2 = await prisma.examPackage.findUnique({
    where: { slug: "tryout-akbar-skd-2026-hots-seri-2" },
    include: {
      questions: {
        include: { topic: { include: { subtest: true } }, options: { orderBy: { label: "asc" } } },
      },
    },
  });
  if (!hotsSeri2) {
    failures.push("Missing tryout-akbar-skd-2026-hots-seri-2 package!");
  } else {
    const counts: Record<string, number> = {};
    const uniq = new Set<string>();
    const otherQuestions = await prisma.question.findMany({
      where: { packageId: { not: hotsSeri2.id } },
      select: { content: true, package: { select: { slug: true } } },
    });
    const otherMap = new Map<string, string>();
    for (const oq of otherQuestions) {
      otherMap.set(oq.content.trim().toLowerCase(), oq.package.slug);
    }
    for (const q of hotsSeri2.questions) {
      const code = q.topic.subtest.code;
      counts[code] = (counts[code] || 0) + 1;
      if (q.topic.slug === "tiu-analogi") {
        failures.push(`SKD 2026 HOTS Seri 2 #${q.orderNumber} illegally uses tiu-analogi`);
      }
      const key = q.content.trim().toLowerCase();
      uniq.add(key);
      const dupPkg = otherMap.get(key);
      if (dupPkg) {
        failures.push(`SKD 2026 HOTS Seri 2 #${q.orderNumber} duplicates ${dupPkg}`);
      }
    }
    if (counts.TWK !== 30 || counts.TIU !== 35 || counts.TKP !== 45) {
      failures.push(`SKD 2026 HOTS Seri 2 distribution wrong: ${JSON.stringify(counts)}`);
    }
    if (uniq.size !== hotsSeri2.questions.length) {
      failures.push(`SKD 2026 HOTS Seri 2 has duplicate questions`);
    }
  }

  // Verify SKD 2026 HOTS Ekstrem Seri 3 package
  const hotsSeri3 = await prisma.examPackage.findUnique({
    where: { slug: "tryout-akbar-skd-2026-hots-seri-3" },
    include: {
      questions: {
        include: { topic: { include: { subtest: true } }, options: { orderBy: { label: "asc" } } },
      },
    },
  });
  if (!hotsSeri3) {
    failures.push("Missing tryout-akbar-skd-2026-hots-seri-3 package!");
  } else {
    const counts: Record<string, number> = {};
    const uniq = new Set<string>();
    const otherQuestions3 = await prisma.question.findMany({
      where: { packageId: { not: hotsSeri3.id } },
      select: { content: true, package: { select: { slug: true } } },
    });
    const otherMap3 = new Map<string, string>();
    for (const oq of otherQuestions3) {
      otherMap3.set(oq.content.trim().toLowerCase(), oq.package.slug);
    }
    for (const q of hotsSeri3.questions) {
      const code = q.topic.subtest.code;
      counts[code] = (counts[code] || 0) + 1;
      if (q.topic.slug === "tiu-analogi") {
        failures.push(`SKD 2026 HOTS Seri 3 #${q.orderNumber} illegally uses tiu-analogi`);
      }
      const key = q.content.trim().toLowerCase();
      uniq.add(key);
      const dupPkg = otherMap3.get(key);
      if (dupPkg) {
        failures.push(`SKD 2026 HOTS Seri 3 #${q.orderNumber} duplicates ${dupPkg}`);
      }
    }
    if (counts.TWK !== 30 || counts.TIU !== 35 || counts.TKP !== 45) {
      failures.push(`SKD 2026 HOTS Seri 3 distribution wrong: ${JSON.stringify(counts)}`);
    }
    if (uniq.size !== hotsSeri3.questions.length) {
      failures.push(`SKD 2026 HOTS Seri 3 has duplicate questions`);
    }
  }

  for (const slug of [
    "mini-drill-twk-wawasan",
    "mini-drill-tiu-penalaran",
    "mini-drill-tiu-beragam-100",
    "mini-drill-tiu-figural-30",
    "mini-drill-tkp-karakteristik",
    "mini-drill-tiu-kisi-2026-100",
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

  // Verify every SKD 2026 tagged visual question resolves cleanly to SVG/DataTable & visual options
  for (const q of questions) {
    const c = q.content;
    if (/^\[(?:MATRIKS|FIGURAL|TABEL)-[A-Z0-9-]+\]/i.test(c)) {
      const vis = resolveQuestionVisual(c);
      if (!vis || vis.diagram.type === "none") {
        failures.push(`[${q.package.slug} #${q.orderNumber}] Missing visual registry match for tagged question`);
      } else if (/^\[(?:MATRIKS|FIGURAL)-/i.test(c)) {
        const optsOk = canRenderVisualOptions(c, q.options);
        if (!optsOk || optsOk.cells.length !== 5) {
          failures.push(`[${q.package.slug} #${q.orderNumber}] Visual SVG options failed to resolve for all 5 options`);
        }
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
