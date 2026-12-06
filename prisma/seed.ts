import crypto from "crypto";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { studyMaterialsSeed } from "./seed-data/materials";
import { moreStudyMaterialsSeed } from "./seed-data/materials-more";
import { skdPaket1Questions, tiuDrillQuestions, QuestionSeed } from "./seed-data/skd-questions";
import { skdFullTwkQuestions } from "./seed-data/skd-full-twk";
import { skdFullTiuQuestions } from "./seed-data/skd-full-tiu";
import { skdFullTkpPart1 } from "./seed-data/skd-full-tkp-part1";
import { skdFullTkpPart2 } from "./seed-data/skd-full-tkp-part2";
import { twkDrillQuestions, tkpDrillQuestions } from "./seed-data/mini-drills";
import { twkDrillExtraQuestions } from "./seed-data/drill-twk-100";
import { tiuDrillExtraQuestions } from "./seed-data/drill-tiu-100";
import { tkpDrillExtraQuestions } from "./seed-data/drill-tkp-100";
import { tiuBeragamPart1 } from "./seed-data/drill-tiu-beragam-part1";
import { tiuBeragamPart2 } from "./seed-data/drill-tiu-beragam-part2";
import {
  skbPrakomQuestions,
  skbAnalisKebijakanQuestions,
  skbPerawatQuestions,
  skbAuditorQuestions,
} from "./seed-data/skb-questions";
import {
  skbGuruQuestions,
  skbBidanQuestions,
  skbDokterKesmasQuestions,
} from "./seed-data/skb-more-part1";
import {
  skbAnalisHukumQuestions,
  skbPranataHumasQuestions,
  skbArsiparisQuestions,
} from "./seed-data/skb-more-part2";

const prisma = new PrismaClient();

async function upsertPackageWithQuestions(params: {
  slug: string;
  title: string;
  description: string;
  type: "SKD" | "SKB" | "MINI_DRILL";
  formasiId?: string | null;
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
    }
    return existing;
  }

  return prisma.examPackage.create({
    data: {
      slug: params.slug,
      title: params.title,
      description: params.description,
      type: params.type,
      formasiId: params.formasiId ?? null,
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
}

async function main() {
  console.log("Seeding CPNSbisa! complete verified database...");

  // 1. Subtests
  const subtestDefs = [
    {
      code: "TWK",
      name: "Tes Wawasan Kebangsaan",
      description: "Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan, dan Bahasa Indonesia (KepmenPANRB 674/2026).",
    },
    {
      code: "TIU",
      name: "Tes Intelegensia Umum",
      description: "Kemampuan Verbal (Silogisme, Penalaran Induktif, Analitis), Kemampuan Numerik (Berhitung, Deret Angka, Perbandingan Kuantitatif 2-3 Data, Soal Cerita), dan Kemampuan Figural (Serial, Analogi, Penalaran Matriks) sesuai KepmenPANRB 674/2026.",
    },
    {
      code: "TKP",
      name: "Tes Karakteristik Pribadi",
      description:
        "Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Adaptasi terhadap Perkembangan TIK, Profesionalisme, dan Anti Radikalisme (KepmenPANRB 674/2026).",
    },
    {
      code: "SKB",
      name: "Seleksi Kompetensi Bidang",
      description: "Kompetensi teknis spesifik sesuai formasi jabatan yang dilamar.",
    },
  ];

  const subtestMap = new Map<string, string>();
  for (const s of subtestDefs) {
    const rec = await prisma.subtest.upsert({
      where: { code: s.code },
      update: { name: s.name, description: s.description },
      create: s,
    });
    subtestMap.set(s.code, rec.id);
  }

  // 2. Topics (30 official topics across TWK, TIU 2026, TKP 2026, and 10 SKB formasi)
  const topicDefs = [
    { subtest: "TWK", slug: "twk-nasionalisme", name: "Nasionalisme" },
    { subtest: "TWK", slug: "twk-integritas", name: "Integritas" },
    { subtest: "TWK", slug: "twk-bela-negara", name: "Bela Negara" },
    { subtest: "TWK", slug: "twk-pilar-negara", name: "Empat Konsensus Kebangsaan" },
    { subtest: "TWK", slug: "twk-bahasa-negara", name: "Bahasa Indonesia" },
    { subtest: "TIU", slug: "tiu-analogi", name: "Verbal: Analogi (Arsip 2024)" },
    { subtest: "TIU", slug: "tiu-penalaran-induktif", name: "Verbal: Penalaran Induktif" },
    { subtest: "TIU", slug: "tiu-silogisme", name: "Verbal: Silogisme" },
    { subtest: "TIU", slug: "tiu-analitis", name: "Verbal: Penalaran Analitis" },
    { subtest: "TIU", slug: "tiu-deret-berhitung", name: "Numerik: Berhitung & Deret Angka" },
    { subtest: "TIU", slug: "tiu-kecukupan-data", name: "Numerik: Perbandingan Kuantitatif & Kecukupan Data (HOTS)" },
    { subtest: "TIU", slug: "tiu-tabel-pernyataan", name: "Numerik: Soal Cerita & Tabel Pernyataan (HOTS)" },
    { subtest: "TIU", slug: "tiu-soal-cerita", name: "Numerik: Perbandingan Kuantitatif (2-3 Data) & Soal Cerita" },
    { subtest: "TIU", slug: "tiu-figural", name: "Figural: Serial, Analogi & Penalaran Matriks" },
    { subtest: "TIU", slug: "tiu-penalaran-matriks", name: "Figural: Penalaran Matriks" },
    { subtest: "TKP", slug: "tkp-pelayanan-publik", name: "Pelayanan Publik" },
    { subtest: "TKP", slug: "tkp-jejaring-kerja", name: "Jejaring Kerja" },
    { subtest: "TKP", slug: "tkp-sosial-budaya", name: "Sosial Budaya" },
    { subtest: "TKP", slug: "tkp-tik", name: "Adaptasi terhadap Perkembangan TIK" },
    { subtest: "TKP", slug: "tkp-profesionalisme", name: "Profesionalisme" },
    { subtest: "TKP", slug: "tkp-anti-radikalisme", name: "Anti Radikalisme" },
    { subtest: "SKB", slug: "skb-prakom", name: "SKB Pranata Komputer" },
    { subtest: "SKB", slug: "skb-analis-kebijakan", name: "SKB Analis Kebijakan" },
    { subtest: "SKB", slug: "skb-perawat", name: "SKB Perawat" },
    { subtest: "SKB", slug: "skb-auditor", name: "SKB Auditor & Keuangan" },
    { subtest: "SKB", slug: "skb-guru", name: "SKB Guru & Pedagogik" },
    { subtest: "SKB", slug: "skb-bidan", name: "SKB Bidan" },
    { subtest: "SKB", slug: "skb-dokter-kesmas", name: "SKB Dokter & Kesehatan Masyarakat" },
    { subtest: "SKB", slug: "skb-analis-hukum", name: "SKB Analis Hukum" },
    { subtest: "SKB", slug: "skb-pranata-humas", name: "SKB Pranata Humas" },
    { subtest: "SKB", slug: "skb-arsiparis", name: "SKB Arsiparis" },
  ];

  const topicMap = new Map<string, string>();
  for (const t of topicDefs) {
    const rec = await prisma.topic.upsert({
      where: { slug: t.slug },
      update: { name: t.name },
      create: {
        slug: t.slug,
        name: t.name,
        subtestId: subtestMap.get(t.subtest)!,
      },
    });
    topicMap.set(t.slug, rec.id);
  }

  // 3. 10 Popular CPNS Formasi SKB
  const formasiDefs = [
    {
      slug: "pranata-komputer",
      name: "Pranata Komputer Ahli Pertama",
      description: "Basis data relasional, SQL, jaringan OSI, keamanan informasi, algoritma, dan SPBE.",
      iconKey: "code",
    },
    {
      slug: "analis-kebijakan",
      name: "Analis Kebijakan Ahli Pertama",
      description: "Siklus kebijakan publik, hierarki regulasi UU 12/2011, RIA, policy brief, dan pelayanan publik.",
      iconKey: "document",
    },
    {
      slug: "perawat",
      name: "Perawat Ahli Pertama",
      description: "Asuhan keperawatan, triase START, pengkajian GCS, keselamatan pasien, dan etika keperawatan.",
      iconKey: "medical",
    },
    {
      slug: "auditor-keuangan",
      name: "Auditor & Pengelola Keuangan",
      description: "SAP berbasis akrual PP 71/2010, SPIP PP 60/2008, audit kinerja 3E, dan opini BPK.",
      iconKey: "scale",
    },
    {
      slug: "guru",
      name: "Guru Ahli Pertama (Pedagogik)",
      description: "Kurikulum Merdeka, Taksonomi Bloom revisi, asesmen formatif/sumatif, Piaget-Vygotsky, dan PTK.",
      iconKey: "book",
    },
    {
      slug: "bidan",
      name: "Bidan Ahli Pertama",
      description: "ANC K6 Kemenkes, Partograf WHO, MAK III, APGAR, preeklamsia (MgSO4), Vitamin K1, dan HB-0.",
      iconKey: "medical",
    },
    {
      slug: "dokter-kesmas",
      name: "Dokter & Kesehatan Masyarakat",
      description: "Epidemiologi (insidensi/prevalensi), skrining, HL Blum, 5 tingkat pencegahan, dan UU 17/2023.",
      iconKey: "medical",
    },
    {
      slug: "analis-hukum",
      name: "Analis Hukum & Perancang Peraturan",
      description: "Asas legalitas, KUHP Baru UU 1/2023, Pasal 1320 KUHPerdata, PTUN, judicial review, dan UU PDP.",
      iconKey: "scale",
    },
    {
      slug: "pranata-humas",
      name: "Pranata Hubungan Masyarakat",
      description: "Piramida terbalik press release, PPID UU KIP, komunikasi krisis, PESO, Hak Jawab, dan keprotokolan.",
      iconKey: "chat",
    },
    {
      slug: "arsiparis",
      name: "Arsiparis Ahli Pertama",
      description: "UU 43/2009 Kearsipan, arsip aktif/inaktif/vital/statis, JRA, penyusutan, provenance, dan SRIKANDI.",
      iconKey: "archive",
    },
  ];

  const formasiMap = new Map<string, string>();
  for (const f of formasiDefs) {
    const rec = await prisma.formasi.upsert({
      where: { slug: f.slug },
      update: { name: f.name, description: f.description, iconKey: f.iconKey },
      create: f,
    });
    formasiMap.set(f.slug, rec.id);
  }

  // 4. All 16 Study Materials
  const allMaterials = [...studyMaterialsSeed, ...moreStudyMaterialsSeed];
  for (const m of allMaterials) {
    const topicId = topicMap.get(m.topicSlug);
    if (!topicId) throw new Error(`Topic not found for material: ${m.topicSlug}`);
    await prisma.studyMaterial.upsert({
      where: { slug: m.slug },
      update: {
        title: m.title,
        summary: m.summary,
        contentMarkdown: m.contentMarkdown,
        estimatedReadMin: m.estimatedReadMin,
        orderNumber: m.orderNumber,
      },
      create: {
        topicId,
        title: m.title,
        slug: m.slug,
        summary: m.summary,
        contentMarkdown: m.contentMarkdown,
        estimatedReadMin: m.estimatedReadMin,
        orderNumber: m.orderNumber,
        isPublished: true,
      },
    });
  }

  // 5. Exam Packages (15 Packages, 270 verified CPNS questions total!)
  const full110Questions: QuestionSeed[] = [
    ...skdFullTwkQuestions,
    ...skdFullTiuQuestions,
    ...skdFullTkpPart1,
    ...skdFullTkpPart2,
  ];

  await upsertPackageWithQuestions({
    slug: "tryout-akbar-skd-full-110",
    title: "Tryout Akbar SKD CPNS Full 110 Soal (Standar BKN)",
    description:
      "Simulasi penuh 110 soal dalam 100 menit (30 TWK, 35 TIU, 45 TKP bobot 1 sampai 5) dengan Nilai Ambang Batas resmi PermenPANRB 321/2024: TWK 65, TIU 80, TKP 166.",
    type: "SKD",
    durationMinutes: 100,
    passingGrade: { TWK: 65, TIU: 80, TKP: 166 },
    questions: full110Questions,
    topicMap,
  });

  const skdPkg = await upsertPackageWithQuestions({
    slug: "tryout-skd-cpns-paket-1",
    title: "Tryout SKD CPNS Terpadu (Paket Ringkas 30 Soal)",
    description:
      "30 soal terverifikasi sesuai kisi-kisi PermenPANRB (10 TWK, 10 TIU, 10 TKP berbobot 1 sampai 5) dengan passing grade proporsional standar BKN.",
    type: "SKD",
    durationMinutes: 35,
    passingGrade: { TWK: 25, TIU: 25, TKP: 37 },
    questions: skdPaket1Questions,
    topicMap,
  });

  await upsertPackageWithQuestions({
    slug: "mini-drill-twk-wawasan",
    title: "Mini Drill TWK: Bank 100 Soal Wawasan Kebangsaan",
    description:
      "100 soal terverifikasi lintas 5 topik resmi TWK BKN (Nasionalisme, Integritas, Bela Negara, Pilar Negara UUD 1945, dan Bahasa Negara EYD V).",
    type: "MINI_DRILL",
    durationMinutes: 90,
    passingGrade: { TWK: 220 },
    questions: [...twkDrillQuestions, ...twkDrillExtraQuestions],
    topicMap,
  });

  await upsertPackageWithQuestions({
    slug: "mini-drill-tiu-penalaran",
    title: "Mini Drill TIU Paket 1: 100 Soal Verbal, Numerik & Logika",
    description:
      "100 soal terverifikasi lintas 5 topik resmi TIU BKN (Analogi, Silogisme, Penalaran Analitis, Deret & Berhitung, serta Perbandingan & Soal Cerita).",
    type: "MINI_DRILL",
    durationMinutes: 100,
    passingGrade: { TIU: 230 },
    questions: [...tiuDrillQuestions, ...tiuDrillExtraQuestions],
    topicMap,
  });

  await upsertPackageWithQuestions({
    slug: "mini-drill-tiu-beragam-100",
    title: "Mini Drill TIU Paket 2: 100 Soal Beragam (Kalimat, Numerik & Figural)",
    description:
      "100 soal TIU super beragam mencakup 10 format resmi BKN: Analogi Kalimat, Silogisme/De Morgan, Analitis, Deret 3 Larik & Huruf, Eksponen/Aljabar, Kuantitatif X vs Y, Aritmetika Sosial, Diagram Venn/Skala/Debit/Geometri, Kecepatan/Peluang, dan Figural Spasial.",
    type: "MINI_DRILL",
    durationMinutes: 100,
    passingGrade: { TIU: 230 },
    questions: [...tiuBeragamPart1, ...tiuBeragamPart2],
    topicMap,
  });

  await upsertPackageWithQuestions({
    slug: "mini-drill-tkp-karakteristik",
    title: "Mini Drill TKP: Bank 100 Soal 6 Aspek ASN BerAKHLAK",
    description:
      "100 soal studi kasus TKP berbobot 1 sampai 5 mencakup Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, dan Anti Radikalisme.",
    type: "MINI_DRILL",
    durationMinutes: 90,
    passingGrade: { TKP: 370 },
    questions: [...tkpDrillQuestions, ...tkpDrillExtraQuestions],
    topicMap,
  });

  // 10 SKB Packages across 10 Formasi
  const skbPackages: Array<{
    slug: string;
    title: string;
    description: string;
    formasiSlug: string;
    questions: QuestionSeed[];
  }> = [
    {
      slug: "skb-pranata-komputer-paket-1",
      title: "Latihan SKB Pranata Komputer Ahli Pertama",
      description:
        "10 soal teknis sesuai PermenPANRB 32/2020: Normalisasi, SQL, OSI Layer, Keamanan Siber, Algoritma, dan SPBE.",
      formasiSlug: "pranata-komputer",
      questions: skbPrakomQuestions,
    },
    {
      slug: "skb-analis-kebijakan-paket-1",
      title: "Latihan SKB Analis Kebijakan Ahli Pertama",
      description:
        "10 soal teknis: UU 12/2011, siklus kebijakan William Dunn, Policy Brief, RIA, Diskresi UU 30/2014, dan UU KIP.",
      formasiSlug: "analis-kebijakan",
      questions: skbAnalisKebijakanQuestions,
    },
    {
      slug: "skb-perawat-paket-1",
      title: "Latihan SKB Perawat Ahli Pertama",
      description:
        "10 soal teknis: Etika keperawatan, triase START, GCS, Five Moments WHO, BHD AHA, dan keselamatan pasien.",
      formasiSlug: "perawat",
      questions: skbPerawatQuestions,
    },
    {
      slug: "skb-auditor-keuangan-paket-1",
      title: "Latihan SKB Auditor & Pengelola Keuangan",
      description:
        "10 soal teknis: SAP Akrual PP 71/2010, SPIP PP 60/2008, opini BPK, UU Keuangan Negara, dan audit kinerja 3E.",
      formasiSlug: "auditor-keuangan",
      questions: skbAuditorQuestions,
    },
    {
      slug: "skb-guru-pedagogik-paket-1",
      title: "Latihan SKB Guru Ahli Pertama (Pedagogik & Kurikulum)",
      description:
        "10 soal teknis: Taksonomi Bloom revisi, Kurikulum Merdeka, asesmen formatif/sumatif, Vygotsky, Piaget, PjBL, dan PTK.",
      formasiSlug: "guru",
      questions: skbGuruQuestions,
    },
    {
      slug: "skb-bidan-paket-1",
      title: "Latihan SKB Bidan Ahli Pertama",
      description:
        "10 soal teknis: ANC K6 Kemenkes, MAK III, skor APGAR, Partograf WHO, MgSO4 preeklamsia, Rumus Naegele, dan HB-0.",
      formasiSlug: "bidan",
      questions: skbBidanQuestions,
    },
    {
      slug: "skb-dokter-kesmas-paket-1",
      title: "Latihan SKB Dokter & Kesehatan Masyarakat",
      description:
        "10 soal teknis: Insidensi/prevalensi, sensitivitas, Leavell & Clark, HL Blum, Studi Kohort, TB, DBD, dan UU 17/2023.",
      formasiSlug: "dokter-kesmas",
      questions: skbDokterKesmasQuestions,
    },
    {
      slug: "skb-analis-hukum-paket-1",
      title: "Latihan SKB Analis Hukum & Perancang Peraturan",
      description:
        "10 soal teknis: Asas legalitas, KUHP UU 1/2023, Pasal 1320 KUHPerdata, PTUN, judicial review MA/MK, dan UU PDP.",
      formasiSlug: "analis-hukum",
      questions: skbAnalisHukumQuestions,
    },
    {
      slug: "skb-pranata-humas-paket-1",
      title: "Latihan SKB Pranata Hubungan Masyarakat (Humas)",
      description:
        "10 soal teknis: Piramida terbalik, PPID UU KIP, komunikasi krisis, Four-Step PR, PESO, Hak Jawab, dan keprotokolan.",
      formasiSlug: "pranata-humas",
      questions: skbPranataHumasQuestions,
    },
    {
      slug: "skb-arsiparis-paket-1",
      title: "Latihan SKB Arsiparis Ahli Pertama",
      description:
        "10 soal teknis: UU 43/2009 Kearsipan, arsip vital/aktif/inaktif, JRA, penyusutan, SKKAAD, Provenance, dan SRIKANDI.",
      formasiSlug: "arsiparis",
      questions: skbArsiparisQuestions,
    },
  ];

  for (const sp of skbPackages) {
    await upsertPackageWithQuestions({
      slug: sp.slug,
      title: sp.title,
      description: sp.description,
      type: "SKB",
      formasiId: formasiMap.get(sp.formasiSlug),
      durationMinutes: 15,
      passingGrade: { SKB: 30 },
      questions: sp.questions,
      topicMap,
    });
  }

  // 6. Demo Accounts (Admin & Member)
  // Credentials come from the environment so no default password ever lives in the (public) repo.
  // Already-existing accounts are left untouched (update: {}), so seeding never resets a password.
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  const memberPassword = process.env.SEED_MEMBER_PASSWORD;
  if (!adminPassword || adminPassword.length < 8) {
    throw new Error(
      "SEED_ADMIN_PASSWORD belum diset (minimal 8 karakter). Contoh: set di .env sebelum menjalankan seed."
    );
  }

  const adminHash = await bcrypt.hash(adminPassword, 10);
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@cpnsbisa.id" },
    update: {},
    create: {
      name: "Admin CPNSbisa",
      email: "admin@cpnsbisa.id",
      passwordHash: adminHash,
      role: "ADMIN",
      targetInstansi: "Pengelola Platform",
      dailyTargetQuestions: 30,
    },
  });

  const memberHash = await bcrypt.hash(
    memberPassword && memberPassword.length >= 8 ? memberPassword : crypto.randomBytes(24).toString("base64url"),
    10
  );
  const memberUser = await prisma.user.upsert({
    where: { email: "peserta@cpnsbisa.id" },
    update: {},
    create: {
      name: "Peserta Demo",
      email: "peserta@cpnsbisa.id",
      passwordHash: memberHash,
      role: "USER",
      targetInstansi: "Kementerian Komunikasi dan Digital",
      targetFormasiId: formasiMap.get("pranata-komputer"),
      dailyTargetQuestions: 20,
    },
  });

  const firstQuestion = await prisma.question.findFirst({
    where: { packageId: skdPkg.id, orderNumber: 1 },
  });
  if (firstQuestion) {
    const existingComment = await prisma.questionComment.findFirst({
      where: { questionId: firstQuestion.id, userId: adminUser.id },
    });
    if (!existingComment) {
      await prisma.questionComment.create({
        data: {
          questionId: firstQuestion.id,
          userId: adminUser.id,
          isPinned: true,
          body: "Tips cepat menghafal: Pasal 27 ayat (3) fokus pada frasa 'pembelaan negara', sedangkan Pasal 30 ayat (1) fokus pada 'pertahanan dan keamanan negara'. Keduanya sering muncul sebagai pengecoh satu sama lain di SKD.",
        },
      });
    }
  }

  const firstMat = await prisma.studyMaterial.findUnique({
    where: { slug: "pilar-negara-pancasila-uud-1945" },
  });
  if (firstMat) {
    await prisma.userMaterialProgress.upsert({
      where: { userId_materialId: { userId: memberUser.id, materialId: firstMat.id } },
      update: {},
      create: { userId: memberUser.id, materialId: firstMat.id, isCompleted: true },
    });
  }

  const [qTotal, pkgTotal, formasiTotal, matTotal] = await Promise.all([
    prisma.question.count(),
    prisma.examPackage.count(),
    prisma.formasi.count(),
    prisma.studyMaterial.count(),
  ]);

  console.log(
    `Seeding completed! Totals -> Questions: ${qTotal}, Packages: ${pkgTotal}, Formasi: ${formasiTotal}, Materials: ${matTotal}`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
