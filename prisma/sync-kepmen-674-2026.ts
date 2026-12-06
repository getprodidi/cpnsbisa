import { PrismaClient } from "@prisma/client";
import { TWK_MATERIALS } from "./materials-data/twk";
import { TIU_MATERIALS } from "./materials-data/tiu";
import { TKP_MATERIALS } from "./materials-data/tkp";

const prisma = new PrismaClient();

/**
 * Idempotently syncs Subtest names/descriptions, Topic names, and StudyMaterial
 * texts to match the verbatim official copy of KepmenPANRB Nomor 674 Tahun 2026
 * (jdih.menpan.go.id) without touching any user attempts, bookmarks, or questions.
 */
async function main() {
  console.log("Syncing DB metadata & materials to official KepmenPANRB No. 674 Tahun 2026...");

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

  const topicUpdates = [
    { subtest: "TWK", slug: "twk-pilar-negara", name: "Empat Konsensus Kebangsaan" },
    { subtest: "TWK", slug: "twk-bahasa-negara", name: "Bahasa Indonesia" },
    { subtest: "TKP", slug: "tkp-tik", name: "Adaptasi terhadap Perkembangan TIK" },
    { subtest: "TIU", slug: "tiu-analogi", name: "Verbal: Analogi (Arsip 2024)" },
    { subtest: "TIU", slug: "tiu-penalaran-induktif", name: "Verbal: Penalaran Induktif" },
    { subtest: "TIU", slug: "tiu-deret-berhitung", name: "Numerik: Berhitung & Deret Angka" },
    { subtest: "TIU", slug: "tiu-soal-cerita", name: "Numerik: Perbandingan Kuantitatif (2-3 Data) & Soal Cerita" },
    { subtest: "TIU", slug: "tiu-kecukupan-data", name: "Numerik: Perbandingan Kuantitatif & Kecukupan Data (HOTS)" },
    { subtest: "TIU", slug: "tiu-tabel-pernyataan", name: "Numerik: Soal Cerita & Tabel Pernyataan (HOTS)" },
    { subtest: "TIU", slug: "tiu-figural", name: "Figural: Serial, Analogi & Penalaran Matriks" },
    { subtest: "TIU", slug: "tiu-penalaran-matriks", name: "Figural: Penalaran Matriks" },
  ];

  for (const t of topicUpdates) {
    const subtestId = subtestMap.get(t.subtest);
    if (!subtestId) throw new Error(`Missing subtest: ${t.subtest}`);
    await prisma.topic.upsert({
      where: { slug: t.slug },
      update: { name: t.name },
      create: { slug: t.slug, name: t.name, subtestId },
    });
  }

  const allTopics = await prisma.topic.findMany({ select: { id: true, slug: true } });
  const topicMap = new Map(allTopics.map((t) => [t.slug, t.id]));

  const materials = [...TWK_MATERIALS, ...TIU_MATERIALS, ...TKP_MATERIALS];
  let updatedCount = 0;
  for (const m of materials) {
    const topicId = topicMap.get(m.topicSlug);
    if (!topicId) throw new Error(`Topic not found for material ${m.slug}: ${m.topicSlug}`);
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
    updatedCount++;
  }

  console.log(
    `Synced ${subtestUpdates.length} subtests, ${topicUpdates.length} topics, and ${updatedCount} SKD study materials to official KepmenPANRB 674/2026!`
  );
}

main()
  .catch((e) => {
    console.error("Failed to sync KepmenPANRB 674/2026:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
