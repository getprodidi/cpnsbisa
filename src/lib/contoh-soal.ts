import { prisma } from "@/lib/prisma";
import { getDailyQuizQuestions, getTodayWibIso } from "@/lib/daily-quiz";

export type ContohSoalSlug = "twk" | "tiu" | "tkp" | "skb";

export interface ContohSoalSubtestConfig {
  slug: ContohSoalSlug;
  code: "TWK" | "TIU" | "TKP" | "SKB";
  shortTitle: string;
  fullName: string;
  metaTitle: string;
  metaDescription: string;
  heroBadge: string;
  heroSummary: string;
  questionCountRule: string;
  passingGradeLabel: string;
  scoringRule: string;
  strategyTips: readonly string[];
  faqs: ReadonlyArray<{ question: string; answer: string }>;
  ogHeadlineTop: string;
  ogHeadlineAccent: string;
  ogHighlightLabel: string;
  ogHighlightValue: string;
}

export const CONTOH_SOAL_SUBTESTS: readonly ContohSoalSubtestConfig[] = [
  {
    slug: "twk",
    code: "TWK",
    shortTitle: "Contoh Soal TWK",
    fullName: "Tes Wawasan Kebangsaan (TWK)",
    metaTitle: "Contoh Soal TWK CPNS 2026 & Pembahasan",
    metaDescription:
      "Latihan 10 contoh soal TWK CPNS 2026 lengkap kunci jawaban & pembahasan (Pancasila, UUD 1945, Integritas, Bela Negara, Bahasa Indonesia) gratis tanpa login.",
    heroBadge: "30 Soal CAT • Passing Grade Umum 65",
    heroSummary:
      "Kerjakan 10 contoh soal TWK CPNS 2026 berbasis penalaran studi kasus (Empat Konsensus Kebangsaan, Nasionalisme, Integritas, Bela Negara, dan Bahasa Negara) langsung dengan kunci jawaban dan pembahasan lengkap.",
    questionCountRule: "30 soal",
    passingGradeLabel: "Minimal 65 (jalur umum)",
    scoringRule: "Benar +5, Salah/Kosong 0 (Maks. 150)",
    strategyTips: [
      "Utamakan analisis sikap dan penerapan nilai Pancasila/UUD 1945 pada konteks kasus, bukan sekadar menghafal nomor pasal mentah.",
      "Pada soal Bahasa Indonesia, baca pertanyaan lebih dahulu sebelum memindai gagasan utama atau kalimat efektif pada paragraf.",
      "Targetkan pengerjaan 30 soal TWK selesai dalam 20 menit agar waktu lebih banyak tersimpan untuk TIU.",
    ],
    faqs: [
      {
        question: "Apa saja materi utama yang keluar pada soal TWK CPNS 2026?",
        answer:
          "Materi resmi TWK meliputi Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan (Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika), serta penggunaan Bahasa Negara secara tepat.",
      },
      {
        question: "Berapa jumlah soal benar minimal agar lolos passing grade TWK jalur umum?",
        answer:
          "Ambang batas TWK jalur umum adalah 65 dengan bobot 5 poin per jawaban benar. Artinya kamu wajib menjawab benar minimal 13 dari 30 soal TWK, namun untuk aman perangkingan sebaiknya bidik 19 sampai 24 jawaban benar (skor 95-120).",
      },
      {
        question: "Kenapa soal TWK terbaru terasa lebih sulit dibanding tahun-tahun lama?",
        answer:
          "Soal TWK CAT BKN modern banyak menggunakan format HOTS berbasis studi kasus panjang yang menguji kemampuan membedakan implementasi integritas, nasionalisme, dan bela negara dalam situasi kerja ASN.",
      },
    ],
    ogHeadlineTop: "Contoh Soal TWK",
    ogHeadlineAccent: "CPNS 2026 + Pembahasan",
    ogHighlightLabel: "Passing Grade",
    ogHighlightValue: "Min. 65",
  },
  {
    slug: "tiu",
    code: "TIU",
    shortTitle: "Contoh Soal TIU",
    fullName: "Tes Intelegensia Umum (TIU)",
    metaTitle: "Contoh Soal TIU CPNS 2026 & Pembahasan",
    metaDescription:
      "Latihan 10 contoh soal TIU CPNS 2026 lengkap kunci & pembahasan (Verbal Silogisme, Numerik Berhitung, Deret, Soal Cerita, Penalaran Analitis) gratis tanpa login.",
    heroBadge: "35 Soal CAT • Passing Grade Umum 80",
    heroSummary:
      "Uji kecepatan logika verbal, numerik, deret angka, perbandingan kuantitatif, dan penalaran analitis lewat 10 contoh soal TIU CPNS 2026 pilihan lengkap dengan langkah penyelesaian praktis.",
    questionCountRule: "35 soal",
    passingGradeLabel: "Minimal 80 (umum) / 85 (cumlaude)",
    scoringRule: "Benar +5, Salah/Kosong 0 (Maks. 175)",
    strategyTips: [
      "Hafalkan pecahan istimewa (12,5% = 1/8, 16,67% = 1/6, 37,5% = 3/8) dan patokan huruf E-J-O-T-Y agar soal dasar selesai di bawah 15 detik.",
      "Jika satu soal cerita numerik menyita lebih dari 70 detik, tandai lalu lompat dulu ke soal figural atau silogisme yang lebih cepat.",
      "Latih refleks kecepatan secara terpisah di Sprint TIU 60 Detik dan Simulator Matriks Figural 3x3.",
    ],
    faqs: [
      {
        question: "Subtes apa saja yang diujikan pada TIU CPNS 2026?",
        answer:
          "TIU mencakup 3 kemampuan utama: Kemampuan Verbal (analogi, silogisme, analitis), Kemampuan Numerik (berhitung cepat, deret angka, perbandingan kuantitatif, soal cerita), dan Kemampuan Figural (analogi gambar, ketidaksamaan, serial/matriks).",
      },
      {
        question: "Berapa ambang batas TIU untuk jalur umum dan cumlaude?",
        answer:
          "Untuk jalur umum passing grade TIU minimal 80 (16 benar dari 35 soal), sedangkan jalur lulusan terbaik (cumlaude) dan diaspora mensyaratkan skor TIU minimal 85 (17 benar).",
      },
      {
        question: "Bagaimana cara menaikkan skor TIU dari 75 menjadi 120+ dalam waktu singkat?",
        answer:
          "Fokuskan latihan berulang pada pola yang paling pasti keluar seperti silogisme, deret angka, perbandingan senilai/berbalik nilai, serta matriks figural 3x3, lalu biasakan latihan ber-timer agar tidak panik saat ujian CAT.",
      },
    ],
    ogHeadlineTop: "Contoh Soal TIU",
    ogHeadlineAccent: "CPNS 2026 + Pembahasan",
    ogHighlightLabel: "Passing Grade",
    ogHighlightValue: "Min. 80",
  },
  {
    slug: "tkp",
    code: "TKP",
    shortTitle: "Contoh Soal TKP",
    fullName: "Tes Karakteristik Pribadi (TKP)",
    metaTitle: "Contoh Soal TKP CPNS 2026 & Bobot Skor 1-5",
    metaDescription:
      "Latihan 10 contoh soal TKP CPNS 2026 lengkap bobot skor 5-4-3-2-1 dan pembahasan (Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, Anti-Radikalisme).",
    heroBadge: "45 Soal CAT • Passing Grade Umum 166",
    heroSummary:
      "Pelajari cara membedakan opsi bernilai 5 dan 4 pada 10 contoh soal TKP CPNS 2026 mencakup Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, dan Anti-Radikalisme.",
    questionCountRule: "45 soal",
    passingGradeLabel: "Minimal 166 (jalur umum)",
    scoringRule: "Skala 1 s.d. 5 per opsi, Kosong 0 (Maks. 225)",
    strategyTips: [
      "Tentukan dulu aspek TKP yang sedang diuji pada soal (misal Pelayanan Publik vs Profesionalisme), karena kata kunci jawaban skor 5 selalu selaras dengan aspeknya.",
      "Pilih tindakan yang paling solutif, proaktif, ramah, taat prosedur, dan langsung menyelesaikan masalah tanpa melempar tanggung jawab.",
      "Pastikan tidak ada 1 soal pun yang kosong karena setiap jawaban TKP minimal menyumbang 1 poin dan maksimal 5 poin.",
    ],
    faqs: [
      {
        question: "Apa 6 aspek resmi yang dinilai dalam soal TKP CPNS 2026?",
        answer:
          "Enam aspek resmi TKP meliputi Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Teknologi Informasi dan Komunikasi (TIK), Profesionalisme, serta Anti-Radikalisme.",
      },
      {
        question: "Kenapa banyak peserta gagal di TKP padahal tidak ada nilai nol?",
        answer:
          "Untuk lolos ambang batas 166 dari 45 soal, rata-rata skor per soal minimal harus 3,69. Jika terlalu sering memilih opsi bernilai 3 atau kehabisan waktu di 10 soal terakhir, skor total mudah jatuh di bawah 166.",
      },
      {
        question: "Bagaimana ciri utama opsi jawaban TKP yang bernilai 5?",
        answer:
          "Opsi skor 5 umumnya menampilkan tindakan konkret yang cepat, sesuai aturan/SOP, mengutamakan kepentingan publik atau tim, berintegritas, serta memanfaatkan solusi teknologi bila terkait aspek TIK.",
      },
    ],
    ogHeadlineTop: "Contoh Soal TKP",
    ogHeadlineAccent: "Skor 5-4-3-2-1 + Bahas",
    ogHighlightLabel: "Passing Grade",
    ogHighlightValue: "Min. 166",
  },
  {
    slug: "skb",
    code: "SKB",
    shortTitle: "Contoh Soal SKB",
    fullName: "Seleksi Kompetensi Bidang (SKB)",
    metaTitle: "Contoh Soal SKB CPNS 2026 & Pembahasan",
    metaDescription:
      "Latihan 10 contoh soal SKB CPNS 2026 lintas jabatan (Analis Kebijakan, Pranata Komputer, Auditor, Kesehatan, Hukum, SDM) lengkap kunci & pembahasan gratis.",
    heroBadge: "Bobot 60% Nilai Akhir • Lintas Jabatan",
    heroSummary:
      "Kenali karakter soal teknis bidang jabatan lewat 10 contoh soal SKB CPNS 2026 lintas formasi populer lengkap kunci jawaban dan rujukan regulasi atau konsep teknisnya.",
    questionCountRule: "100 soal CAT (umumnya 90 menit)",
    passingGradeLabel: "Integrasi 60% SKB + 40% SKD",
    scoringRule: "Bobot 60% penentu peringkat akhir kelulusan",
    strategyTips: [
      "Pelajari kisi-kisi resmi PermenPANRB untuk jabatan fungsional yang kamu lamar serta regulasi/UU pokok instansi tujuan.",
      "Cek apakah instansi tujuan memiliki SKB tambahan non-CAT (wawancara, psikotes, praktik kerja, atau kesamaptaan) di halaman Formasi 2026.",
      "Karena bobot SKB mencapai 60%, unggul besar di SKB sangat mampu membalikkan ketertinggalan tipis di tahap SKD.",
    ],
    faqs: [
      {
        question: "Berapa bobot nilai SKB dalam menentukan kelulusan akhir CPNS 2026?",
        answer:
          "Nilai akhir kelulusan CPNS merupakan integrasi 40% nilai SKD dan 60% nilai SKB. Jika suatu instansi menerapkan SKB tambahan (seperti wawancara atau praktik), SKB CAT BKN minimal berbobot 50% dari total nilai SKB.",
      },
      {
        question: "Apakah materi soal SKB sama untuk semua pelamar?",
        answer:
          "Tidak. Soal SKB disesuaikan secara spesifik dengan nama jabatan fungsional atau pelaksana yang dilamar, misalnya Pranata Komputer, Auditor, Perawat, Penyuluh Hukum, Analis Kebijakan, atau Analis SDM Aparatur.",
      },
      {
        question: "Kapan waktu terbaik mulai belajar materi SKB CPNS?",
        answer:
          "Setelah skor simulasi SKD kamu stabil di atas 390-400+, sisihkan 20% sampai 30% porsi belajar mingguan untuk mencicil kisi-kisi dasar jabatan SKB agar siap menghadapi jadwal SKB yang waktunya singkat setelah pengumuman SKD.",
      },
    ],
    ogHeadlineTop: "Contoh Soal SKB",
    ogHeadlineAccent: "CPNS 2026 + Pembahasan",
    ogHighlightLabel: "Bobot Akhir",
    ogHighlightValue: "60% SKB",
  },
] as const;

export function findContohSoalSubtest(slug: string): ContohSoalSubtestConfig | null {
  const norm = slug.trim().toLowerCase();
  return CONTOH_SOAL_SUBTESTS.find((s) => s.slug === norm) ?? null;
}

export interface PublicSampleQuestion {
  id: string;
  topicName: string;
  content: string;
  explanation: string;
  sourceNote: string;
  options: Array<{
    label: string;
    content: string;
    scoreWeight: number;
  }>;
}

export interface SubtestSampleBundle {
  totalPublished: number;
  topics: Array<{ name: string; count: number }>;
  questions: PublicSampleQuestion[];
}

export async function getSampleQuestionsBySubtest(
  code: "TWK" | "TIU" | "TKP" | "SKB",
  limit = 10
): Promise<SubtestSampleBundle> {
  const dailyQuestions = await getDailyQuizQuestions(getTodayWibIso());
  const dailyQuestionIds = dailyQuestions.map((q) => q.id);

  const [totalPublished, topicsRaw, candidateRows] = await Promise.all([
    prisma.question.count({
      where: {
        package: { isPublished: true },
        topic: { subtest: { code } },
      },
    }),
    prisma.topic.findMany({
      where: { subtest: { code } },
      select: {
        name: true,
        _count: { select: { questions: { where: { package: { isPublished: true } } } } },
      },
      orderBy: { name: "asc" },
    }),
    prisma.question.findMany({
      where: {
        // Never leak sealed SKD leaderboard tryouts or today's Daily Quiz answers on public sample pages.
        package: { isPublished: true, type: { not: "SKD" } },
        topic: { subtest: { code } },
        ...(dailyQuestionIds.length > 0 ? { id: { notIn: dailyQuestionIds } } : {}),
      },
      include: {
        topic: { select: { name: true } },
        options: {
          orderBy: { label: "asc" },
          select: { label: true, content: true, scoreWeight: true },
        },
      },
      orderBy: [{ orderNumber: "asc" }, { id: "asc" }],
      take: 140,
    }),
  ]);

  // Filter to self-contained text questions with rich explanation & 4-5 options
  const clean = candidateRows.filter((q) => {
    if (q.options.length < 4) return false;
    if (!q.explanation || q.explanation.trim().length < 35) return false;
    // Skip visual/image-dependent prompts so public SEO samples always render cleanly as text
    if (/!\[|<img|gambar berikut|perhatikan gambar|matriks berikut/i.test(q.content)) return false;
    return true;
  });

  // Round-robin across topics so the 10 sample questions showcase breadth of the subtest
  const byTopic = new Map<string, typeof clean>();
  const seenPrompt = new Set<string>();
  for (const row of clean) {
    const key = row.content.trim().toLowerCase().slice(0, 90);
    if (seenPrompt.has(key)) continue;
    seenPrompt.add(key);
    const list = byTopic.get(row.topic.name) ?? [];
    list.push(row);
    byTopic.set(row.topic.name, list);
  }

  const picked: PublicSampleQuestion[] = [];
  const topicBuckets = [...byTopic.values()];
  let round = 0;
  while (picked.length < limit && topicBuckets.length > 0) {
    let addedInRound = false;
    for (const bucket of topicBuckets) {
      if (picked.length >= limit) break;
      const item = bucket[round];
      if (item) {
        picked.push({
          id: item.id,
          topicName: item.topic.name,
          content: item.content.trim(),
          explanation: item.explanation.trim(),
          sourceNote: item.sourceNote,
          options: item.options,
        });
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round++;
  }

  const topics = topicsRaw
    .map((t) => ({ name: t.name, count: t._count.questions }))
    .filter((t) => t.count > 0);

  return { totalPublished, topics, questions: picked };
}
