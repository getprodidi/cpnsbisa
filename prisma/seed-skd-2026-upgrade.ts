import { PrismaClient } from "@prisma/client";
import { TWK_MATERIALS } from "./materials-data/twk";
import { TIU_MATERIALS } from "./materials-data/tiu";
import { TKP_MATERIALS } from "./materials-data/tkp";
import { skd2026TiuVerbalQuestions } from "./seed-data/skd2026-tiu-verbal";
import { skd2026TiuNumerikQuestions } from "./seed-data/skd2026-tiu-numerik";
import { skd2026TiuFiguralQuestions } from "./seed-data/skd2026-tiu-figural";
import { skd2026AkbarTwkQuestions } from "./seed-data/skd2026-akbar-twk";
import { skd2026AkbarTiuQuestions } from "./seed-data/skd2026-akbar-tiu";
import { skd2026AkbarTkpQuestions } from "./seed-data/skd2026-akbar-tkp";
import type { QuestionSeed } from "./seed-data/skd-questions";

const prisma = new PrismaClient();

async function upsertPackageSafe(params: {
  slug: string;
  title: string;
  description: string;
  type: "SKD" | "MINI_DRILL";
  durationMinutes: number;
  passingGrade: Record<string, number>;
  questions: QuestionSeed[];
  topicMap: Map<string, string>;
}) {
  const existing = await prisma.examPackage.findUnique({
    where: { slug: params.slug },
    include: { _count: { select: { questions: true } } },
  });

  if (existing) {
    await prisma.examPackage.update({
      where: { id: existing.id },
      data: {
        title: params.title,
        description: params.description,
        durationMinutes: params.durationMinutes,
        passingGradeJson: JSON.stringify(params.passingGrade),
        isPublished: true,
      },
    });

    if (existing._count.questions < params.questions.length) {
      const toAdd = params.questions.slice(existing._count.questions);
      let nextOrder = existing._count.questions + 1;
      for (const q of toAdd) {
        const topicId = params.topicMap.get(q.topicSlug);
        if (!topicId) throw new Error(`Topic slug not found: ${q.topicSlug}`);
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
      console.log(`Appended ${toAdd.length} questions to existing package: ${params.slug}`);
    } else {
      console.log(`Updated metadata for existing package: ${params.slug} (${existing._count.questions} questions)`);
    }
    return existing;
  }

  const created = await prisma.examPackage.create({
    data: {
      slug: params.slug,
      title: params.title,
      description: params.description,
      type: params.type,
      durationMinutes: params.durationMinutes,
      passingGradeJson: JSON.stringify(params.passingGrade),
      isPublished: true,
      questions: {
        create: params.questions.map((q, idx) => {
          const topicId = params.topicMap.get(q.topicSlug);
          if (!topicId) throw new Error(`Topic slug not found: ${q.topicSlug}`);
          return {
            topicId,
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
          };
        }),
      },
    },
  });

  console.log(`Created new package: ${params.slug} (${params.questions.length} questions)`);
  return created;
}

async function main() {
  console.log("Running safe idempotent upgrade to SKD CPNS 2026 (KepmenPANRB 674/2026)...");

  // 1. Update subtest descriptions cleanly
  const subtestUpdates = [
    {
      code: "TWK",
      name: "Tes Wawasan Kebangsaan",
      description:
        "Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan, dan Bahasa Indonesia (KepmenPANRB 674/2026).",
    },
    {
      code: "TIU",
      name: "Tes Intelegensia Umum",
      description:
        "Kemampuan Verbal (Silogisme, Penalaran Induktif, Analitis), Kemampuan Numerik (Berhitung, Deret Angka, Perbandingan Kuantitatif 2-3 Data, Soal Cerita), dan Kemampuan Figural (Serial, Analogi, Penalaran Matriks) sesuai KepmenPANRB 674/2026.",
    },
    {
      code: "TKP",
      name: "Tes Karakteristik Pribadi",
      description:
        "Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Adaptasi terhadap Perkembangan TIK, Profesionalisme, dan Anti Radikalisme (KepmenPANRB 674/2026).",
    },
  ];

  const subtestMap = new Map<string, string>();
  for (const s of subtestUpdates) {
    const rec = await prisma.subtest.upsert({
      where: { code: s.code },
      update: { name: s.name, description: s.description },
      create: s,
    });
    subtestMap.set(s.code, rec.id);
  }

  // 2. Rename existing SKD topics safely (preserving slugs & historical attempts) + upsert 4 new 2026 topics
  const topicUpdates = [
    { subtest: "TWK", slug: "twk-pilar-negara", name: "Empat Konsensus Kebangsaan" },
    { subtest: "TWK", slug: "twk-bahasa-negara", name: "Bahasa Indonesia" },
    { subtest: "TKP", slug: "tkp-tik", name: "Adaptasi terhadap Perkembangan TIK" },
    { subtest: "TIU", slug: "tiu-analogi", name: "Verbal: Analogi (Arsip 2024)" },
    { subtest: "TIU", slug: "tiu-deret-berhitung", name: "Numerik: Berhitung & Deret Angka" },
    { subtest: "TIU", slug: "tiu-soal-cerita", name: "Numerik: Perbandingan Kuantitatif (2-3 Data) & Soal Cerita" },
    { subtest: "TIU", slug: "tiu-figural", name: "Figural: Serial, Analogi & Penalaran Matriks" },
    // 4 New Official/HOTS 2026 TIU Topics
    { subtest: "TIU", slug: "tiu-penalaran-induktif", name: "Verbal: Penalaran Induktif" },
    { subtest: "TIU", slug: "tiu-kecukupan-data", name: "Numerik: Perbandingan Kuantitatif & Kecukupan Data (HOTS)" },
    { subtest: "TIU", slug: "tiu-tabel-pernyataan", name: "Numerik: Soal Cerita & Tabel Pernyataan (HOTS)" },
    { subtest: "TIU", slug: "tiu-penalaran-matriks", name: "Figural: Penalaran Matriks" },
  ];

  for (const t of topicUpdates) {
    const subtestId = subtestMap.get(t.subtest);
    if (!subtestId) throw new Error(`Missing subtest: ${t.subtest}`);
    await prisma.topic.upsert({
      where: { slug: t.slug },
      update: { name: t.name },
      create: {
        slug: t.slug,
        name: t.name,
        subtestId,
      },
    });
  }

  const allTopics = await prisma.topic.findMany({ select: { id: true, slug: true } });
  const topicMap = new Map(allTopics.map((t) => [t.slug, t.id]));
  console.log(`Synced SKD 2026 topics. Total topics in DB: ${allTopics.length}`);

  // 3. Upsert updated & new SKD Study Materials (including 4 new 2026 TIU modules)
  const skdMaterials = [...TWK_MATERIALS, ...TIU_MATERIALS, ...TKP_MATERIALS];
  let matCreated = 0;
  let matUpdated = 0;
  for (const m of skdMaterials) {
    const topicId = topicMap.get(m.topicSlug);
    if (!topicId) throw new Error(`Topic slug not found for material ${m.slug}: ${m.topicSlug}`);
    const exists = await prisma.studyMaterial.findUnique({ where: { slug: m.slug }, select: { id: true } });
    await prisma.studyMaterial.upsert({
      where: { slug: m.slug },
      update: {
        topicId,
        title: m.title,
        summary: m.summary,
        contentMarkdown: m.contentMarkdown,
        estimatedReadMin: m.estimatedReadMin,
        orderNumber: m.orderNumber,
        isPublished: true,
      },
      create: {
        topicId,
        slug: m.slug,
        title: m.title,
        summary: m.summary,
        contentMarkdown: m.contentMarkdown,
        estimatedReadMin: m.estimatedReadMin,
        orderNumber: m.orderNumber,
        isPublished: true,
      },
    });
    if (exists) matUpdated++;
    else matCreated++;
  }
  console.log(`Synced SKD study materials: ${matUpdated} updated, ${matCreated} created.`);

  // 4. Upsert Package 1: Mini Drill TIU Kisi-Kisi Baru 2026 (100 Soal: Mudah -> HOTS Ekstrem)
  const tiu2026All: QuestionSeed[] = [
    ...skd2026TiuVerbalQuestions,
    ...skd2026TiuNumerikQuestions,
    ...skd2026TiuFiguralQuestions,
  ];
  if (tiu2026All.length !== 100) {
    throw new Error(`Expected 100 questions for Mini Drill TIU 2026, got ${tiu2026All.length}`);
  }

  await upsertPackageSafe({
    slug: "mini-drill-tiu-kisi-2026-100",
    title: "Mini Drill TIU Kisi-Kisi Baru 2026 (100 Soal: Mudah s.d. HOTS Ekstrem)",
    description:
      "100 soal orisinal 100% materi baru TIU SKD 2026 (KepmenPANRB 674/2026) bertingkat dari Mudah, Sedang, Sulit, hingga HOTS Ekstrem: Silogisme 3 Premis & Narasi, Memperkuat/Memperlemah Argumen, Penalaran Induktif, Perkalian & Pembagian Setara, Matriks Deret & Pola Tabel, Kecukupan Data, Tabel Pernyataan Kombinasi Optimal, serta Figural Penalaran Matriks 3x3 SVG.",
    type: "MINI_DRILL",
    durationMinutes: 90,
    passingGrade: { TIU: 80 },
    questions: tiu2026All,
    topicMap,
  });

  // 5. Upsert Package 2: Tryout Akbar SKD CPNS 2026 Edisi KepmenPANRB 674/2026 (Full 110 Soal)
  const akbar2026All: QuestionSeed[] = [
    ...skd2026AkbarTwkQuestions,
    ...skd2026AkbarTiuQuestions,
    ...skd2026AkbarTkpQuestions,
  ];
  if (akbar2026All.length !== 110) {
    throw new Error(`Expected 110 questions for Tryout Akbar SKD 2026, got ${akbar2026All.length}`);
  }

  await upsertPackageSafe({
    slug: "tryout-akbar-skd-2026-kepmen-674",
    title: "Tryout Akbar SKD CPNS 2026 Edisi KepmenPANRB 674/2026 (Full 110 Soal)",
    description:
      "Simulasi penuh CAT BKN 110 soal (100 menit) yang 100% mengikuti kisi-kisi terbaru SKD CPNS 2026 (KepmenPANRB 674/2026): TWK 30 soal (termasuk Empat Konsensus Negara & Bahasa Indonesia), TIU 35 soal tanpa pola lama Analogi/Ketidaksamaan (fokus Silogisme 3 Premis/Narasi, Argumen, Penalaran Induktif, Berhitung Setara, Matriks Deret, Kecukupan Data, Tabel Pernyataan, dan Penalaran Matriks 3x3 SVG), serta TKP 45 soal (termasuk Adaptasi Perkembangan TIK modern). Bertingkat dari Mudah hingga HOTS Ekstrem.",
    type: "SKD",
    durationMinutes: 100,
    passingGrade: { TWK: 65, TIU: 80, TKP: 166 },
    questions: akbar2026All,
    topicMap,
  });

  const [totalPkg, totalQ, totalMat] = await Promise.all([
    prisma.examPackage.count({ where: { isPublished: true } }),
    prisma.question.count(),
    prisma.studyMaterial.count({ where: { isPublished: true } }),
  ]);

  console.log(
    `SKD 2026 Upgrade Complete! Published Packages: ${totalPkg} | Total Questions: ${totalQ} | Published Materials: ${totalMat}`
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
