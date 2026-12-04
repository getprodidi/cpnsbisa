import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function buildTryoutAkbarPackage(params: {
  slug: string;
  title: string;
  description: string;
  twkQuestions: Array<{
    topicId: string;
    content: string;
    explanation: string;
    sourceNote: string;
    options: Array<{ label: string; content: string; scoreWeight: number }>;
  }>;
  tiuQuestions: Array<{
    topicId: string;
    content: string;
    explanation: string;
    sourceNote: string;
    options: Array<{ label: string; content: string; scoreWeight: number }>;
  }>;
  tkpQuestions: Array<{
    topicId: string;
    content: string;
    explanation: string;
    sourceNote: string;
    options: Array<{ label: string; content: string; scoreWeight: number }>;
  }>;
}) {
  const existing = await prisma.examPackage.findUnique({
    where: { slug: params.slug },
    include: { _count: { select: { questions: true } } },
  });

  if (existing && existing._count.questions >= 110) {
    console.log(`Skipping ${params.slug} (already has ${existing._count.questions} questions).`);
    return;
  }

  const pkg = existing
    ? await prisma.examPackage.update({
        where: { id: existing.id },
        data: {
          title: params.title,
          description: params.description,
          durationMinutes: 100,
          passingGradeJson: JSON.stringify({ TWK: 65, TIU: 80, TKP: 166 }),
          isPublished: true,
        },
      })
    : await prisma.examPackage.create({
        data: {
          slug: params.slug,
          title: params.title,
          description: params.description,
          type: "SKD",
          durationMinutes: 100,
          passingGradeJson: JSON.stringify({ TWK: 65, TIU: 80, TKP: 166 }),
          isPublished: true,
        },
      });

  if (existing && existing._count.questions > 0) {
    await prisma.question.deleteMany({ where: { packageId: pkg.id } });
  }

  const combined = [
    ...params.twkQuestions.slice(0, 30),
    ...params.tiuQuestions.slice(0, 35),
    ...params.tkpQuestions.slice(0, 45),
  ];

  let orderNumber = 1;
  await prisma.$transaction(
    combined.map((q) =>
      prisma.question.create({
        data: {
          packageId: pkg.id,
          topicId: q.topicId,
          orderNumber: orderNumber++,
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
      })
    )
  );

  console.log(`Created ${params.slug} with ${combined.length} questions (30 TWK + 35 TIU + 45 TKP).`);
}

async function main() {
  // Fetch all Mini Drill questions (distinct from Paket 1) grouped by subtest
  const sourceQuestions = await prisma.question.findMany({
    where: {
      package: { type: "MINI_DRILL" },
    },
    include: {
      topic: { include: { subtest: true } },
      options: { orderBy: { label: "asc" } },
    },
    orderBy: [{ packageId: "asc" }, { orderNumber: "asc" }],
  });

  const bySubtest: Record<string, typeof sourceQuestions> = {
    TWK: [],
    TIU: [],
    TKP: [],
  };

  // Deduplicate by content string
  const seenContent = new Set<string>();
  for (const q of sourceQuestions) {
    const code = q.topic.subtest.code;
    if (!(code in bySubtest)) continue;
    const key = q.content.trim().toLowerCase();
    if (seenContent.has(key)) continue;
    seenContent.add(key);
    bySubtest[code].push(q);
  }

  console.log("Available distinct Mini Drill pool:", {
    TWK: bySubtest.TWK.length,
    TIU: bySubtest.TIU.length,
    TKP: bySubtest.TKP.length,
  });

  // Spread across topics cleanly by interleaving or slicing distinct ranges
  const paket2Twk = bySubtest.TWK.slice(0, 30);
  const paket3Twk = bySubtest.TWK.slice(30, 60);

  // For TIU, mix Paket 1 & Paket 2 (including Figural/Verbal/Numerik) across Paket 2 & Paket 3
  const paket2Tiu = bySubtest.TIU.filter((_, i) => i % 2 === 0).slice(0, 35);
  const paket3Tiu = bySubtest.TIU.filter((_, i) => i % 2 === 1).slice(0, 35);

  const paket2Tkp = bySubtest.TKP.slice(0, 45);
  const paket3Tkp = bySubtest.TKP.slice(45, 90);

  await buildTryoutAkbarPackage({
    slug: "tryout-akbar-skd-paket-2",
    title: "Tryout Akbar SKD CPNS Paket 2: Full 110 Soal",
    description:
      "Simulasi penuh 110 soal (30 TWK, 35 TIU, 45 TKP) dalam 100 menit dengan set soal berbeda dari Paket 1 sesuai ambang batas KepmenPANRB 321/2024.",
    twkQuestions: paket2Twk,
    tiuQuestions: paket2Tiu,
    tkpQuestions: paket2Tkp,
  });

  await buildTryoutAkbarPackage({
    slug: "tryout-akbar-skd-paket-3",
    title: "Tryout Akbar SKD CPNS Paket 3: Full 110 Soal (HOTS & Figural)",
    description:
      "Simulasi penuh 110 soal (30 TWK, 35 TIU termasuk Figural & Analitis, 45 TKP) dalam 100 menit untuk memantapkan konsistensi skor di atas Passing Grade.",
    twkQuestions: paket3Twk,
    tiuQuestions: paket3Tiu,
    tkpQuestions: paket3Tkp,
  });

  // Seed default announcement if none exists yet
  const annCount = await prisma.announcement.count();
  if (annCount === 0) {
    await prisma.announcement.create({
      data: {
        badge: "TRYOUT",
        title: "Tryout Akbar SKD Paket 2 & 3 (110 Soal), Flashcard & Kalkulator SKD+SKB Kini Aktif!",
        body: "Uji kesiapanmu di 3 paket Tryout Akbar SKD penuh, hafalkan pasal & rumus cepat lewat Flashcard, dan unduh Kartu Skor PNG setelah selesai CAT.",
        ctaLabel: "Buka Tryout SKD",
        ctaHref: "/tryouts/skd",
        isActive: true,
      },
    });
    console.log("Seeded initial welcome announcement.");
  }

  const totalPackages = await prisma.examPackage.count({ where: { isPublished: true } });
  const totalQuestions = await prisma.question.count();
  console.log(`Totals -> Published Packages: ${totalPackages}, Questions in DB: ${totalQuestions}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
