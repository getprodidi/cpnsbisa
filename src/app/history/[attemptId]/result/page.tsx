import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import {
  IconAward,
  IconBook,
  IconChart,
  IconClock,
  IconDownload,
  IconShield,
  IconTrophy,
} from "@/components/Icons";
import { StartExamButton } from "@/components/StartExamButton";
import { ScoreCardExporter } from "@/components/ScoreCardExporter";
import { ShareChallengeButton } from "@/components/ShareChallengeButton";
import { SkdTargetAnalysisCard } from "@/components/SkdTargetAnalysisCard";
import { TryoutReviewCard } from "@/components/TryoutReviewCard";
import { ExamTimeHeatmapCard, type HeatmapQuestionEntry } from "@/components/ExamTimeHeatmapCard";
import { orderPackageQuestionsForAttempt } from "@/lib/exam-order";
import { SubtestScoreMap } from "@/lib/scoring";
import { evaluateSkdKepmen674, KEBUTUHAN_SPECS } from "@/lib/kepmen-674-2026";
import { getCurrentWeeklyAkbarWindow } from "@/lib/tryout-akbar";
import { buildCertificateNo } from "@/lib/certificate";
import { parseReviewTags } from "@/lib/tryout-review";
import { getStrictBadgeBlocker, MIN_SECONDS_PER_QUESTION_FOR_VERIFICATION } from "@/lib/exam-integrity";

export const dynamic = "force-dynamic";

export default async function AttemptResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ attemptId: string }>;
  searchParams: Promise<{ justFinished?: string }>;
}) {
  const user = await requireUser();
  const [{ attemptId }, { justFinished }] = await Promise.all([params, searchParams]);

  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId },
    include: {
      package: {
        include: {
          questions: {
            include: {
              topic: { include: { subtest: true } },
              options: true,
            },
          },
        },
      },
      answers: true,
      review: true,
    },
  });

  if (!attempt || attempt.userId !== user.id) {
    redirect("/dashboard");
  }
  if (attempt.status === "IN_PROGRESS") {
    redirect(attempt.strictMode ? "/tryouts/skd" : `/exam/${attempt.id}`);
  }
  if (attempt.status !== "SUBMITTED") {
    redirect("/tryouts/skd");
  }

  const badgeBlocker =
    attempt.strictMode && !attempt.isProctorVerified ? await getStrictBadgeBlocker(attempt) : null;
  const unverifiedText = {
    violations: `Tercatat ${attempt.violationCount} pelanggaran (pindah tab, keluar layar penuh, atau kamera terputus) selama sesi Mode Ketat berlangsung.`,
    "earlier-submission":
      "Sesi ini berjalan tanpa pelanggaran, tetapi kamu sudah pernah mengumpulkan paket ini sebelumnya. Badge Terverifikasi hanya diberikan pada pengumpulan pertama tiap paket.",
    "too-fast": `Sesi ini selesai jauh lebih cepat daripada kecepatan mengerjakan yang wajar (rata-rata di bawah ${MIN_SECONDS_PER_QUESTION_FOR_VERIFICATION} detik per soal), jadi tidak bisa diverifikasi sebagai pekerjaan mandiri.`,
    other:
      "Sesi ini belum memenuhi syarat badge Terverifikasi: kamera lokal harus aktif sampai selesai dan ujian dikumpulkan dalam batas waktu.",
  } as const;
  const strictResultText = attempt.isProctorVerified
    ? "Ujian selesai murni dengan kamera lokal aktif penuh dan 0 pelanggaran pindah tab. Badge Terverifikasi otomatis tampil di Leaderboard, Sertifikat PDF, dan Kartu Skor 9:16."
    : badgeBlocker
      ? unverifiedText[badgeBlocker]
      : unverifiedText.other;

  let strictRemaining: number | undefined = undefined;
  let previousBestScore: number | null = null;
  let recommendedNextPackageTitle: string | null = null;
  if (attempt.package.type === "SKD") {
    const weekly = getCurrentWeeklyAkbarWindow();
    const [usedStrictThisWeek, prevBestAttempt, otherSkdPackages] = await Promise.all([
      prisma.examAttempt.count({
        where: {
          userId: user.id,
          packageId: attempt.package.id,
          strictMode: true,
          startedAt: { gte: weekly.startUtc, lte: weekly.endUtc },
        },
      }),
      prisma.examAttempt.findFirst({
        where: {
          userId: user.id,
          status: "SUBMITTED",
          id: { not: attempt.id },
          package: { type: "SKD" },
          ...(attempt.submittedAt ? { submittedAt: { lt: attempt.submittedAt } } : {}),
        },
        orderBy: { totalScore: "desc" },
        select: { totalScore: true },
      }),
      prisma.examPackage.findMany({
        where: {
          isPublished: true,
          type: "SKD",
          id: { not: attempt.package.id },
        },
        orderBy: [{ durationMinutes: "desc" }, { createdAt: "desc" }],
        select: { id: true, title: true },
        take: 3,
      }),
    ]);
    strictRemaining = Math.max(0, 3 - usedStrictThisWeek);
    previousBestScore = prevBestAttempt ? prevBestAttempt.totalScore : null;
    recommendedNextPackageTitle = otherSkdPackages[0]?.title ?? null;
  }

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const recentReviewCount = attempt.review
    ? 0
    : await prisma.tryoutReview.count({
        where: {
          userId: user.id,
          createdAt: { gte: sevenDaysAgo },
        },
      });

  const existingReview = attempt.review
    ? {
        id: attempt.review.id,
        rating: attempt.review.rating,
        tags: parseReviewTags(attempt.review.tagsJson),
        comment: attempt.review.comment,
        allowPublic: attempt.review.allowPublic,
      }
    : null;

  let subtestScores: SubtestScoreMap = {};
  try {
    subtestScores = JSON.parse(attempt.subtestScoresJson);
  } catch {
    subtestScores = {};
  }

  // Topic breakdown & per-question time heatmap analytics
  const ansMap = new Map(attempt.answers.map((a) => [a.questionId, a.selectedOptionId]));
  const answerRecordMap = new Map(attempt.answers.map((a) => [a.questionId, a]));
  const orderedQuestions = orderPackageQuestionsForAttempt(attempt.package.questions, {
    attemptId: attempt.id,
    packageType: attempt.package.type,
  });
  const heatmapEntries: HeatmapQuestionEntry[] = orderedQuestions.map((q, idx) => {
    const rec = answerRecordMap.get(q.id);
    const maxW = Math.max(...q.options.map((o) => o.scoreWeight), 5);
    const chosenOpt = rec?.selectedOptionId
      ? q.options.find((o) => o.id === rec.selectedOptionId)
      : undefined;
    return {
      number: idx + 1,
      questionId: q.id,
      subtestCode: q.topic.subtest.code,
      topicName: q.topic.name,
      timeSpentSec: rec?.timeSpentSec ?? 0,
      earned: chosenOpt?.scoreWeight ?? 0,
      maxWeight: maxW,
      answered: Boolean(rec?.selectedOptionId),
    };
  });
  const idealSecPerQuestion = Math.max(
    20,
    Math.round((attempt.package.durationMinutes * 60) / Math.max(1, orderedQuestions.length))
  );
  const topicStats = new Map<
    string,
    { topicId: string; topicName: string; subtestCode: string; earned: number; max: number; count: number }
  >();

  for (const q of attempt.package.questions) {
    const key = q.topic.id;
    const entry = topicStats.get(key) || {
      topicId: q.topic.id,
      topicName: q.topic.name,
      subtestCode: q.topic.subtest.code,
      earned: 0,
      max: 0,
      count: 0,
    };
    const maxW = Math.max(...q.options.map((o) => o.scoreWeight), 5);
    const chosenId = ansMap.get(q.id);
    const chosenOpt = q.options.find((o) => o.id === chosenId);
    entry.earned += chosenOpt?.scoreWeight ?? 0;
    entry.max += maxW;
    entry.count += 1;
    topicStats.set(key, entry);
  }

  const sortedTopics = Array.from(topicStats.values()).sort(
    (a, b) => a.earned / Math.max(1, a.max) - b.earned / Math.max(1, b.max)
  );
  const weakestTopic = sortedTopics[0] || null;

  const subtestEntries = Object.entries(subtestScores);
  const maxTotal = subtestEntries.reduce((sum, [, s]) => sum + s.maxScore, 0);
  const totalPct = maxTotal > 0 ? Math.round((attempt.totalScore / maxTotal) * 100) : 0;
  const failedSubtestCodes = subtestEntries.filter(([, s]) => !s.passed).map(([code]) => code);

  const elapsedSec = attempt.submittedAt
    ? Math.max(1, Math.round((attempt.submittedAt.getTime() - attempt.startedAt.getTime()) / 1000))
    : 0;
  const elapsedMin = Math.floor(elapsedSec / 60);
  const elapsedRemSec = elapsedSec % 60;
  const durationLabel = `${elapsedMin}m ${String(elapsedRemSec).padStart(2, "0")}d`;

  const submittedDateLabel = new Date(attempt.submittedAt || attempt.startedAt).toLocaleDateString(
    "id-ID",
    { day: "2-digit", month: "short", year: "numeric" }
  );
  const certificateNo = buildCertificateNo(
    attempt.package.type,
    attempt.attemptNumber,
    attempt.id
  );

  return (
    <AppShell user={user} mode="member" title="Hasil Simulasi CAT">
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Outcome Summary Hero */}
        <section
          className={`rounded-2xl border overflow-hidden bg-white dark:bg-[#131917] ${
            attempt.isPassed
              ? "border-green-300 dark:border-green-800/80"
              : "border-rose-300 dark:border-rose-900/80"
          }`}
        >
          <div
            className={`p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 ${
              attempt.isPassed
                ? "bg-[#DCFCE7]/70 dark:bg-green-950/35"
                : "bg-[#FEE2E2]/70 dark:bg-red-950/35"
            }`}
          >
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-1 rounded-md ${
                    attempt.isPassed
                      ? "bg-[#15803D] text-white"
                      : "bg-[#B91C1C] text-white"
                  }`}
                >
                  {attempt.isPassed
                    ? "LULUS NILAI AMBANG BATAS"
                    : "BELUM MEMENUHI PASSING GRADE"}
                </span>
                {attempt.isProctorVerified && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8]">
                    <IconShield className="w-3.5 h-3.5 shrink-0" />
                    <span>Mode Ketat Terverifikasi</span>
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#101A17] dark:text-white leading-snug">
                {attempt.package.title}
              </h2>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#3B4A45] dark:text-slate-300">
                <span>
                  Percobaan #{attempt.attemptNumber}
                  {attempt.attemptNumber === 1 ? " (Masuk Leaderboard)" : " (Latihan Ulang)"}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <IconClock className="w-3.5 h-3.5 shrink-0" />
                  <span>{durationLabel}</span>
                </span>
                <span>{submittedDateLabel}</span>
              </div>
            </div>

            <div className="rounded-xl bg-white/90 dark:bg-[#131917]/90 border border-[#E5E3DB] dark:border-[#25302C] px-5 py-4 md:text-right shrink-0 min-w-[180px]">
              <p className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                Total Skor Akhir
              </p>
              <p className="text-4xl font-extrabold tabular-nums text-[#101A17] dark:text-white leading-tight mt-0.5">
                {attempt.totalScore}
                <span className="text-base font-semibold text-[#3B4A45] dark:text-slate-400">
                  {" "}
                  / {maxTotal}
                </span>
              </p>
              <p className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4] tabular-nums mt-1">
                Capaian {totalPct}% dari skor maksimal
              </p>
            </div>
          </div>

          {/* Clean Primary Next-Step Strip */}
          <div className="px-4 sm:px-6 py-4 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5 sm:gap-3">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 w-full sm:w-auto">
              <Link
                href={`/history/${attempt.id}/review`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] active:bg-[#0D5D4C] active:scale-[0.99] text-white text-sm font-semibold transition-all"
              >
                <IconBook aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>Buka Pembahasan &amp; Diskusi</span>
              </Link>
              <Link
                href={`/leaderboard?package=${attempt.package.slug}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-slate-100 text-sm font-semibold hover:border-[#117560] active:bg-[#F3F2EC] dark:active:bg-[#1E312B] transition-colors"
              >
                <IconTrophy aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>Leaderboard</span>
              </Link>
            </div>

            <StartExamButton
              packageId={attempt.package.id}
              label="Kerjakan Ulang"
              forceNew
              variant="secondary"
              allowStrictMode={attempt.package.type === "SKD"}
              strictRemaining={strictRemaining}
              strictBadgeEligible={false}
            />
          </div>
        </section>

        {/* Strict Mode Integrity Report Card */}
        {attempt.strictMode && (
          <section
            className={`rounded-2xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              attempt.isProctorVerified
                ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border-[#117560]/40 dark:border-[#2C5248]"
                : "bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
            }`}
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-[11px] font-bold ${
                    attempt.isProctorVerified
                      ? "bg-[#117560] text-white"
                      : "bg-rose-600 text-white"
                  }`}
                >
                  <IconShield className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {attempt.isProctorVerified
                      ? "TERVERIFIKASI MODE KETAT BKN"
                      : "MODE KETAT TIDAK TERVERIFIKASI"}
                  </span>
                </span>
                <span className="text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA]">Laporan Integritas Ujian</span>
              </div>
              <p className="text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">{strictResultText}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold shrink-0 tabular-nums">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C]">
                <IconClock className="w-3.5 h-3.5 shrink-0" />
                <span>{durationLabel}</span>
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C]">
                {attempt.violationCount}/3 Pelanggaran
              </span>
            </div>
          </section>
        )}

        {/* Post-Tryout Quick Review & Feedback Card + Auto Popup after fresh Tryout / Mini Drill / SKB submit */}
        <TryoutReviewCard
          attemptId={attempt.id}
          packageTitle={attempt.package.title}
          packageType={attempt.package.type}
          totalScore={attempt.totalScore}
          maxTotal={maxTotal}
          isPassed={attempt.isPassed}
          initialReview={existingReview}
          hasRecentReviewElsewhere={recentReviewCount > 0}
          autoOpenPopup={justFinished === "1" && !existingReview && recentReviewCount === 0}
        />

        {/* SKD Target Instansi & Cutoff 3x Formasi Analysis */}
        {attempt.package.type === "SKD" && (
          <>
            <SkdTargetAnalysisCard
              totalScore={attempt.totalScore}
              maxTotal={maxTotal}
              isPassed={attempt.isPassed}
              targetInstansi={user.targetInstansi}
              targetFormasiName={user.targetFormasi?.name ?? null}
              previousBestScore={previousBestScore}
              recommendedNextPackageTitle={recommendedNextPackageTitle}
              subtests={{
                TWK: subtestScores.TWK,
                TIU: subtestScores.TIU,
                TKP: subtestScores.TKP,
              }}
            />

            {/* Status Ambang Batas Lintas Kategori Kebutuhan (Lampiran II KepmenPANRB 674/2026) */}
            <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                    Simulasi Status Ambang Batas Lintas Kategori (Lampiran II KepmenPANRB 674/2026)
                  </h3>
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                    Evaluasi skor kamu (TWK {subtestScores.TWK?.score ?? 0}, TIU {subtestScores.TIU?.score ?? 0}, TKP {subtestScores.TKP?.score ?? 0}) terhadap seluruh kategori penetapan kebutuhan 2026.
                  </p>
                </div>
                <Link
                  href={`/calculator?twk=${subtestScores.TWK?.score ?? 0}&tiu=${subtestScores.TIU?.score ?? 0}&tkp=${subtestScores.TKP?.score ?? 0}`}
                  className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
                >
                  Uji di Kalkulator SKD+SKB &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {KEBUTUHAN_SPECS.map((spec) => {
                  const res = evaluateSkdKepmen674(spec.id, {
                    twk: subtestScores.TWK?.score ?? 0,
                    tiu: subtestScores.TIU?.score ?? 0,
                    tkp: subtestScores.TKP?.score ?? 0,
                  });
                  return (
                    <div
                      key={spec.id}
                      className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] px-3 py-2.5 flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] truncate">
                          {spec.shortLabel}
                        </p>
                        <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                          {spec.dynamicLowest
                            ? "Nilai terendah (Kemenpora)"
                            : spec.minTwk !== null
                              ? `TWK ${spec.minTwk} • TIU ${spec.minTiu} • TKP ${spec.minTkp}`
                              : `Total >= ${spec.minTotal} • TIU >= ${spec.minTiu}`}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-md text-[11px] font-bold ${
                          res.isDynamic
                            ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                            : res.passed
                              ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300"
                              : "bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300"
                        }`}
                      >
                        {res.isDynamic ? "Dinamis" : res.passed ? "Lulus" : "Belum"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* Separated 2-Column Utility Deck: Certificate vs Social Sharing */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Card A: Official Digital Certificate */}
          <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                <h3 className="text-sm font-extrabold flex items-center gap-2">
                  <IconAward className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
                  <span>Sertifikat Kelulusan Digital</span>
                </h3>
                {attempt.isPassed && (
                  <span className="font-mono text-[11px] font-bold text-[#117560] dark:text-[#5EEAD4] break-all">
                    {certificateNo}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                {attempt.isPassed
                  ? "Sertifikat A4 siap cetak dengan kode QR verifikasi sudah terbit untuk percobaan ini."
                  : `Sertifikat kelulusan PDF otomatis terbuka setelah seluruh subtes memenuhi Passing Grade${failedSubtestCodes.length > 0 ? ` (fokus perbaiki: ${failedSubtestCodes.join(", ")})` : ""}.`}
              </p>
            </div>

            {attempt.isPassed ? (
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                <Link
                  href={`/sertifikat/${attempt.id}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <IconAward className="w-4 h-4 shrink-0" />
                  <span>Lihat Sertifikat</span>
                </Link>
                <a
                  href={`/api/sertifikat/${attempt.id}/pdf`}
                  download
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 rounded-xl sm:rounded-lg border border-[#15803D]/40 bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] hover:border-[#15803D] text-xs sm:text-sm font-bold transition-colors"
                >
                  <IconDownload className="w-4 h-4 shrink-0" />
                  <span>Unduh PDF (A4)</span>
                </a>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F3F2EC] dark:bg-[#1B2320] text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA] self-start">
                <span>Terkunci hingga lulus seluruh Passing Grade</span>
              </div>
            )}
          </div>

          {/* Card B: Social Score Card & Challenge Share */}
          <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <h3 className="text-sm font-extrabold flex items-center gap-2">
                <IconChart className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
                <span>Kartu Skor &amp; Bagikan Hasil</span>
              </h3>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                Unduh kartu skor siap unggah untuk IG Story, TikTok, atau ajak teman seperjuangan adu skor.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
              <ScoreCardExporter
                userName={user.name}
                packageTitle={attempt.package.title}
                attemptNumber={attempt.attemptNumber}
                totalScore={attempt.totalScore}
                maxTotal={maxTotal}
                isPassed={attempt.isPassed}
                strictMode={attempt.strictMode}
                isProctorVerified={attempt.isProctorVerified}
                violationCount={attempt.violationCount}
                durationLabel={durationLabel}
                submittedDateLabel={submittedDateLabel}
                subtests={subtestEntries.map(([code, stat]) => ({
                  code,
                  score: stat.score,
                  maxScore: stat.maxScore,
                  passingGrade: stat.passingGrade,
                  passed: stat.passed,
                }))}
              />
              <ShareChallengeButton
                fullWidthMobile
                title={`Hasil ${attempt.package.title} di CPNSbisa!`}
                message={`Skor ${attempt.package.title} aku di CPNSbisa! tembus ${attempt.totalScore}/${maxTotal} (${attempt.isPassed ? "Lulus Passing Grade" : "lagi ngejar Passing Grade"}). Yuk adu skor di tryout gratis ini!`}
                url={`https://cpnsbisa.com/leaderboard?package=${attempt.package.slug}`}
              />
              <a
                href={`/api/history/${attempt.id}/review-pdf`}
                download
                className="col-span-2 sm:col-span-1 w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl sm:rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] text-[#117560] dark:text-[#5EEAD4] hover:border-[#117560] text-xs sm:text-sm font-bold transition-colors"
              >
                <IconDownload className="w-4 h-4 shrink-0" />
                <span>PDF Pembahasan</span>
              </a>
            </div>
          </div>
        </section>

        {/* Subtest Passing Grade Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subtestEntries.map(([code, stat]) => {
            const diff = stat.score - stat.passingGrade;
            const pct = Math.min(100, Math.max(0, Math.round((stat.score / Math.max(1, stat.maxScore)) * 100)));
            return (
              <div
                key={code}
                className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-base text-[#117560] dark:text-[#5EEAD4]">
                    {code}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                      stat.passed
                        ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                        : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
                    }`}
                  >
                    {stat.passed ? "Lulus PG" : "Di bawah PG"}
                  </span>
                </div>

                <p className="text-3xl font-extrabold tabular-nums">
                  {stat.score}
                  <span className="text-sm font-medium text-[#3B4A45] dark:text-[#9FB2AA]">
                    {" "}
                    / {stat.maxScore}
                  </span>
                </p>

                <div className="w-full h-2 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      stat.passed
                        ? "bg-[#15803D] dark:bg-[#4ADE80]"
                        : "bg-[#B91C1C] dark:bg-[#F87171]"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] flex items-center justify-between gap-2 tabular-nums">
                  <span>Ambang Batas: {stat.passingGrade}</span>
                  <span
                    className={`font-bold ${
                      diff >= 0
                        ? "text-[#15803D] dark:text-[#4ADE80]"
                        : "text-[#B91C1C] dark:text-[#F87171]"
                    }`}
                  >
                    {diff >= 0 ? `+${diff} dari PG` : `${diff} dari PG`}
                  </span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Per-Question CAT Time Management Heatmap */}
        <ExamTimeHeatmapCard
          attemptId={attempt.id}
          idealSecPerQuestion={idealSecPerQuestion}
          entries={heatmapEntries}
        />

        {/* Topic Weakness Analysis */}
        <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold">
                Analitik Penguasaan per Topik
              </h3>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
                Diurutkan dari persentase terendah agar kamu langsung tahu materi prioritas untuk latihan ulang.
              </p>
            </div>
            {weakestTopic && (
              <Link
                href={`/drill/custom?subtest=${weakestTopic.subtestCode}&topicId=${weakestTopic.topicId}&count=10`}
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] hover:border-[#117560] text-xs font-bold text-[#117560] dark:text-[#5EEAD4] transition-colors shrink-0 self-start sm:self-auto"
              >
                Latih Topik Terlemah ({weakestTopic.subtestCode})
              </Link>
            )}
          </div>

          <div className="space-y-3">
            {sortedTopics.map((t) => {
              const pct = Math.round((t.earned / Math.max(1, t.max)) * 100);
              return (
                <div key={`${t.subtestCode}-${t.topicName}`} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm gap-2">
                    <span className="font-medium min-w-0">
                      <span className="font-bold text-[#117560] dark:text-[#5EEAD4] mr-1.5">
                        {t.subtestCode}
                      </span>
                      <span>{t.topicName}</span>
                      <span className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] ml-1.5">
                        ({t.count} soal)
                      </span>
                    </span>
                    <span className="font-bold tabular-nums shrink-0">
                      {pct}% ({t.earned}/{t.max})
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        pct >= 75
                          ? "bg-[#15803D] dark:bg-[#4ADE80]"
                          : pct >= 50
                            ? "bg-amber-500"
                            : "bg-[#B91C1C] dark:bg-[#F87171]"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
