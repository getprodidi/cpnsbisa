import { PrismaClient } from "@prisma/client";
import { skd2026HotsSeri2TwkQuestions } from "./seed-data/skd2026-hots-seri2-twk";
import { SKD2026_HOTS_SERI2_TIU } from "./seed-data/skd2026-hots-seri2-tiu";
import { SKD2026_HOTS_SERI2_TKP } from "./seed-data/skd2026-hots-seri2-tkp";
import type { QuestionSeed } from "./seed-data/skd-questions";

const prisma = new PrismaClient();

const PACKAGE_SLUG = "tryout-akbar-skd-2026-hots-seri-2";
const PACKAGE_TITLE = "Tryout Akbar SKD CPNS 2026: Edisi HOTS Ekstrem Seri 2 (Full 110 Soal)";
const PACKAGE_DESC =
  "Paket latihan SKD CPNS 2026 tingkat kesulitan HOTS Ekstrem Seri 2 berstandar KepmenPANRB Nomor 674 Tahun 2026 (30 TWK penalaran konstitusi/integritas/bela negara/EYD V, 35 TIU silogisme majemuk, induktif kausal/Paradoks Simpson, analitis multi-kendala, deret bertingkat, matriks operasi angka, kecukupan data A-E, tabel optimasi & grafik batang, figural/matriks 3x3 SVG tanpa analogi kata lama, serta 45 TKP dilema etis kompleks termasuk tata kelola AI/UU PDP 2022/SPBE dan anti-radikalisme).";

async function main() {
  const twk = skd2026HotsSeri2TwkQuestions;
  const tiu = SKD2026_HOTS_SERI2_TIU;
  const tkp = SKD2026_HOTS_SERI2_TKP;

  if (twk.length !== 30 || tiu.length !== 35 || tkp.length !== 45) {
    throw new Error(
      `Distribusi SKD 2026 tidak valid: TWK=${twk.length}, TIU=${tiu.length}, TKP=${tkp.length}`
    );
  }

  const allQuestions: QuestionSeed[] = [...twk, ...tiu, ...tkp];
  if (allQuestions.length !== 110) {
    throw new Error(`Total soal harus 110, terhitung ${allQuestions.length}`);
  }

  for (let i = 0; i < allQuestions.length; i++) {
    const q = allQuestions[i];
    if (q.topicSlug === "tiu-analogi") {
      throw new Error(`Soal #${i + 1} masih memakai tiu-analogi yang dihapus di SKD 2026`);
    }
    const labels = q.options.map((o) => o.label).join(",");
    if (labels !== "A,B,C,D,E") {
      throw new Error(`Soal #${i + 1} label opsi invalid: ${labels}`);
    }
    for (const txt of [q.content, q.explanation, q.sourceNote, ...q.options.map((o) => o.content)]) {
      if (txt.includes("\u2014")) {
        throw new Error(`Soal #${i + 1} mengandung em-dash terlarang`);
      }
    }
  }

  const topics = await prisma.topic.findMany();
  const topicMap = new Map(topics.map((t) => [t.slug, t.id]));
  for (let i = 0; i < allQuestions.length; i++) {
    const slug = allQuestions[i].topicSlug;
    if (!topicMap.has(slug)) {
      throw new Error(`Topic slug '${slug}' tidak ditemukan di database (soal #${i + 1}). Jalankan seed-skd-2026-upgrade terlebih dahulu.`);
    }
  }

  const passingGradeJson = JSON.stringify({ TWK: 65, TIU: 80, TKP: 166 });

  const existing = await prisma.examPackage.findUnique({
    where: { slug: PACKAGE_SLUG },
    select: { id: true },
  });

  if (existing) {
    const attempts = await prisma.examAttempt.count({
      where: { packageId: existing.id },
    });
    if (attempts > 0) {
      await prisma.examPackage.update({
        where: { id: existing.id },
        data: {
          title: PACKAGE_TITLE,
          description: PACKAGE_DESC,
          type: "SKD",
          durationMinutes: 100,
          passingGradeJson,
          isPublished: true,
        },
      });
      console.log(
        `Paket '${PACKAGE_SLUG}' sudah memiliki ${attempts} attempt; metadata diperbarui tanpa merusak riwayat peserta.`
      );
      return;
    }

    await prisma.$transaction(async (tx) => {
      await tx.question.deleteMany({ where: { packageId: existing.id } });
      await tx.examPackage.update({
        where: { id: existing.id },
        data: {
          title: PACKAGE_TITLE,
          description: PACKAGE_DESC,
          type: "SKD",
          durationMinutes: 100,
          passingGradeJson,
          isPublished: true,
        },
      });
      for (let i = 0; i < allQuestions.length; i++) {
        const q = allQuestions[i];
        await tx.question.create({
          data: {
            packageId: existing.id,
            topicId: topicMap.get(q.topicSlug)!,
            orderNumber: i + 1,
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
      }
    });
    console.log(`Berhasil memperbarui '${PACKAGE_SLUG}' dengan ${allQuestions.length} soal HOTS Ekstrem Seri 2.`);
    return;
  }

  await prisma.$transaction(async (tx) => {
    const pkg = await tx.examPackage.create({
      data: {
        title: PACKAGE_TITLE,
        slug: PACKAGE_SLUG,
        description: PACKAGE_DESC,
        type: "SKD",
        durationMinutes: 100,
        passingGradeJson,
        isPublished: true,
      },
    });
    for (let i = 0; i < allQuestions.length; i++) {
      const q = allQuestions[i];
      await tx.question.create({
        data: {
          packageId: pkg.id,
          topicId: topicMap.get(q.topicSlug)!,
          orderNumber: i + 1,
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
    }
  });

  console.log(`Berhasil menanam paket baru '${PACKAGE_SLUG}' dengan ${allQuestions.length} soal (30 TWK + 35 TIU + 45 TKP).`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
