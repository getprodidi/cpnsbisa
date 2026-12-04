import { PrismaClient } from "@prisma/client";
import { QuestionSeed } from "./seed-data/skd-questions";
import { tiuFigural30Questions } from "./seed-data/drill-tiu-figural-30";
import { tiuFiguralExtra70Questions } from "./seed-data/drill-tiu-figural-extra-70";
import { tiuInterpretasiData20Questions } from "./seed-data/drill-tiu-data-20";
import { tiuHots30Questions } from "./seed-data/drill-tiu-hots-30";
import { twkHots40Questions } from "./seed-data/drill-twk-hots-40";
import { tkpHots40Questions } from "./seed-data/drill-tkp-hots-40";
import {
  skbPrakomPaket2,
  skbGuruPaket2,
  skbPerawatPaket2,
  skbAuditorPaket2,
  skbAnalisKebijakanPaket2,
} from "./seed-data/skb-paket2-50";

const prisma = new PrismaClient();

async function upsertPackageIdempotent(params: {
  slug: string;
  title: string;
  description: string;
  type: "SKD" | "SKB" | "MINI_DRILL";
  formasiSlug?: string;
  durationMinutes: number;
  passingGrade: Record<string, number>;
  questions: QuestionSeed[];
  topicMap: Map<string, string>;
  formasiMap: Map<string, string>;
}) {
  const formasiId = params.formasiSlug ? formasiMapOrThrow(params.formasiMap, params.formasiSlug) : null;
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
        formasiId,
        isPublished: true,
      },
    });

    if (existing._count.questions >= params.questions.length) {
      console.log(`Skipping ${params.slug} (already has ${existing._count.questions} questions).`);
      return existing;
    }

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
    console.log(`Appended ${toAdd.length} questions to ${params.slug}.`);
    return existing;
  }

  const created = await prisma.examPackage.create({
    data: {
      slug: params.slug,
      title: params.title,
      description: params.description,
      type: params.type,
      formasiId,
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

  console.log(`Created ${params.slug} with ${params.questions.length} questions.`);
  return created;
}

function formasiMapOrThrow(map: Map<string, string>, slug: string): string {
  const id = map.get(slug);
  if (!id) throw new Error(`Formasi slug not found: ${slug}`);
  return id;
}

async function main() {
  const topics = await prisma.topic.findMany();
  const topicMap = new Map(topics.map((t) => [t.slug, t.id]));

  const formasiList = await prisma.formasi.findMany();
  const formasiMap = new Map(formasiList.map((f) => [f.slug, f.id]));

  const packagesToSeed: Array<{
    slug: string;
    title: string;
    description: string;
    type: "SKD" | "SKB" | "MINI_DRILL";
    formasiSlug?: string;
    durationMinutes: number;
    passingGrade: Record<string, number>;
    questions: QuestionSeed[];
  }> = [
    {
      slug: "mini-drill-tiu-figural-30",
      title: "Mini Drill TIU Figural & Spasial: 100 Soal Pola, Rotasi, Kubus & Matriks",
      description:
        "100 soal lengkap khusus penalaran figural dan spasial standar BKN: rotasi sudut, pencerminan & jam cermin, lipatan kertas, jaring-jaring kubus & dadu, kubus satuan dicat, matriks 3x3, deret simbol, analogi figural, dan ketidaksamaan (odd one out).",
      type: "MINI_DRILL",
      durationMinutes: 100,
      passingGrade: { TIU: 230 },
      questions: [...tiuFigural30Questions, ...tiuFiguralExtra70Questions],
    },
    {
      slug: "mini-drill-tiu-interpretasi-data-20",
      title: "Mini Drill TIU Interpretasi Data: 20 Soal Grafik Batang, Garis, Pie & Tabel",
      description:
        "20 soal baru khusus membaca & menganalisis grafik batang, grafik batang ganda, grafik garis tren, diagram lingkaran (persen & derajat), serta tabel data resmi CPNS/ASN.",
      type: "MINI_DRILL",
      durationMinutes: 25,
      passingGrade: { TIU: 65 },
      questions: tiuInterpretasiData20Questions,
    },
    {
      slug: "mini-drill-tiu-hots-30",
      title: "Mini Drill TIU HOTS Campuran: 30 Soal Analitis, Silogisme & Kuantitatif",
      description:
        "30 soal baru TIU level HOTS yang memadukan pengaturan duduk melingkar, jadwal bersyarat, modus tollens, analogi kalimat, deret larik ganda, dan soal cerita kuantitatif.",
      type: "MINI_DRILL",
      durationMinutes: 30,
      passingGrade: { TIU: 100 },
      questions: tiuHots30Questions,
    },
    {
      slug: "mini-drill-twk-hots-40",
      title: "Mini Drill TWK HOTS: 40 Soal EYD V, Pilar Negara & Studi Kasus ASN",
      description:
        "40 soal baru TWK beragam mencakup Bahasa Negara (EYD V, kalimat efektif, ide pokok), Pilar Negara pasca-amandemen, Integritas (UU Tipikor & UU ASN 2023), Bela Negara siber, dan Nasionalisme.",
      type: "MINI_DRILL",
      durationMinutes: 35,
      passingGrade: { TWK: 130 },
      questions: twkHots40Questions,
    },
    {
      slug: "mini-drill-tkp-hots-40",
      title: "Mini Drill TKP HOTS: 40 Soal Anti Radikalisme, Etika Digital & Dilema ASN",
      description:
        "40 skenario kasus modern ASN BerAKHLAK dengan penekanan kuat pada Anti Radikalisme, keamanan data & AI (UU PDP), inklusivitas 3T/disabilitas, pelayanan publik, jejaring kerja, dan netralitas.",
      type: "MINI_DRILL",
      durationMinutes: 35,
      passingGrade: { TKP: 150 },
      questions: tkpHots40Questions,
    },
    {
      slug: "skb-pranata-komputer-paket-2",
      title: "Latihan SKB Pranata Komputer Ahli Pertama (Paket 2: API, Cloud & UU PDP)",
      description:
        "10 soal SKB lanjutan Pranata Komputer: REST HTTP status, ACID transaction, XSS, subnetting /26, SPBE Perpres 95/2018, Docker vs VM, Argon2/bcrypt, B-Tree index, Stack, dan UU PDP 72 jam.",
      type: "SKB",
      formasiSlug: "pranata-komputer",
      durationMinutes: 15,
      passingGrade: { SKB: 35 },
      questions: skbPrakomPaket2,
    },
    {
      slug: "skb-guru-pedagogik-paket-2",
      title: "Latihan SKB Guru Ahli Pertama (Paket 2: Diferensiasi, TPACK & KKTP)",
      description:
        "10 soal SKB lanjutan Guru: pembelajaran berdiferensiasi, asesmen diagnostik, scaffolding Vygotsky, Bloom HOTS C4-C6, PjBL vs PBL, TPACK, KKTP, siklus PTK, restitusi, dan numerasi.",
      type: "SKB",
      formasiSlug: "guru",
      durationMinutes: 15,
      passingGrade: { SKB: 35 },
      questions: skbGuruPaket2,
    },
    {
      slug: "skb-perawat-paket-2",
      title: "Latihan SKB Perawat Ahli Pertama (Paket 2: 3S PPNI, BHD, Infus & SBAR)",
      description:
        "10 soal SKB lanjutan Perawat: SDKI-SLKI-SIKI, rasio BHD AHA 30:2, perhitungan tetes infus makro, SKP identifikasi pasien, 5 Momen WHO, GCS, SBAR, pencegahan dekubitus, otonomi, dan Rule of Nines.",
      type: "SKB",
      formasiSlug: "perawat",
      durationMinutes: 15,
      passingGrade: { SKB: 35 },
      questions: skbPerawatPaket2,
    },
    {
      slug: "skb-auditor-keuangan-paket-2",
      title: "Latihan SKB Auditor & Keuangan (Paket 2: LRA, PBJ, SPIP & Risiko Audit)",
      description:
        "10 soal SKB lanjutan Auditor & Pengelola Keuangan: PP 71/2010 LRA, Pengadaan Langsung Perpres 16/2018, 5 unsur SPIP, Detection Risk, Opini TMP, Audit 3E, keandalan bukti, UU 17/2003, Belanja Modal, dan Three Lines Model.",
      type: "SKB",
      formasiSlug: "auditor-keuangan",
      durationMinutes: 15,
      passingGrade: { SKB: 35 },
      questions: skbAuditorPaket2,
    },
    {
      slug: "skb-analis-kebijakan-paket-2",
      title: "Latihan SKB Analis Kebijakan (Paket 2: RIA, CBA, Policy Brief & Sandbox)",
      description:
        "10 soal SKB lanjutan Analis Kebijakan: Agenda Setting, RIA ex-ante, Power-Interest Grid, Policy Brief, BCR CBA, meaningful participation UU 13/2022, Logframe Outcome, Problem Tree, Regulatory Sandbox, dan Edward III.",
      type: "SKB",
      formasiSlug: "analis-kebijakan",
      durationMinutes: 15,
      passingGrade: { SKB: 35 },
      questions: skbAnalisKebijakanPaket2,
    },
  ];

  for (const pkg of packagesToSeed) {
    await upsertPackageIdempotent({
      ...pkg,
      topicMap,
      formasiMap,
    });
  }

  const total = await prisma.question.count();
  console.log(`Done seeding diverse question packs! Total questions in DB: ${total}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
