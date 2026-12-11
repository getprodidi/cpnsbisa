import { PrismaClient } from "@prisma/client";
import { skd2026HotsSeri3TwkQuestions } from "./seed-data/skd2026-hots-seri3-twk";
import { SKD2026_HOTS_SERI3_TIU } from "./seed-data/skd2026-hots-seri3-tiu";
import { SKD2026_HOTS_SERI3_TKP } from "./seed-data/skd2026-hots-seri3-tkp";
import type { QuestionSeed } from "./seed-data/skd-questions";

const prisma = new PrismaClient();

const PACKAGE_SLUG = "tryout-akbar-skd-2026-hots-seri-3";
const PACKAGE_TITLE = "Tryout Akbar SKD CPNS 2026: Edisi HOTS Ekstrem Seri 3 - Ultra Kompleks (Full 110 Soal)";
const PACKAGE_DESC =
  "Paket latihan SKD CPNS 2026 tingkat kesulitan tertinggi (HOTS Ekstrem Seri 3 - Ultra Kompleks) berstandar KepmenPANRB Nomor 674 Tahun 2026: 30 TWK konflik norma konstitusi/revolving door/ancaman hibrida/EYD V kompleks, 35 TIU silogisme berantai De Morgan, induktif bias seleksi & base-rate, analitis 6-7 variabel, deret & matriks bilangan berlapis, kecukupan data A-E jebakan domain, tabel optimasi & grafik batang 2026, serta figural/matriks 3x3 SVG (XOR garis & strip), ditambah 45 TKP dilema etis abu-abu berlapis ASN BerAKHLAK.";

async function main() {
  const twk = skd2026HotsSeri3TwkQuestions;
  const tiu = SKD2026_HOTS_SERI3_TIU;
  const tkp = SKD2026_HOTS_SERI3_TKP;

  if (twk.length !== 30 || tiu.length !== 35 || tkp.length !== 45) {
    throw new Error(
      `Distribusi SKD 2026 Seri 3 tidak valid: TWK=${twk.length}, TIU=${tiu.length}, TKP=${tkp.length}`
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
      throw new Error(`Topic slug '${slug}' tidak ditemukan di database (soal #${i + 1}).`);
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
    console.log(`Berhasil memperbarui '${PACKAGE_SLUG}' dengan ${allQuestions.length} soal HOTS Ekstrem Seri 3.`);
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
