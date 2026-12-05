"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  analyzeSubtestPriority,
  inferDefaultTierFromInstansi,
  SKD_COMPETITION_TIERS,
  type CompetitionTierId,
} from "@/lib/skd-target";
import { IconBook, IconChart, IconCheckCircle, IconExam } from "@/components/Icons";
import { SlidingSegmentedControl } from "@/components/UiMoments";

interface SubtestEntry {
  score: number;
  maxScore: number;
  passingGrade: number;
  passed: boolean;
}

interface SkdTargetAnalysisCardProps {
  totalScore: number;
  maxTotal: number;
  isPassed: boolean;
  targetInstansi: string | null;
  targetFormasiName: string | null;
  previousBestScore: number | null;
  recommendedNextPackageTitle: string | null;
  subtests: {
    TWK?: SubtestEntry;
    TIU?: SubtestEntry;
    TKP?: SubtestEntry;
  };
}

export function SkdTargetAnalysisCard({
  totalScore,
  maxTotal,
  isPassed,
  targetInstansi,
  targetFormasiName,
  previousBestScore,
  recommendedNextPackageTitle,
  subtests,
}: SkdTargetAnalysisCardProps) {
  const [tierId, setTierId] = useState<CompetitionTierId>(() =>
    inferDefaultTierFromInstansi(targetInstansi)
  );

  const isScaled = maxTotal > 0 && maxTotal !== 550;
  const projected550 =
    maxTotal > 0 ? Math.round((totalScore / maxTotal) * 550) : totalScore;

  const scaleTo550 = (entry?: SubtestEntry, stdMax = 150) => {
    if (!entry || entry.maxScore <= 0) return 0;
    if (!isScaled) return entry.score;
    return Math.round((entry.score / entry.maxScore) * stdMax);
  };

  const calcTwk = scaleTo550(subtests.TWK, 150);
  const calcTiu = scaleTo550(subtests.TIU, 175);
  const calcTkp = scaleTo550(subtests.TKP, 225);

  const activeTier =
    SKD_COMPETITION_TIERS.find((t) => t.id === tierId) ?? SKD_COMPETITION_TIERS[1];
  const gapToCutoff = projected550 - activeTier.cutoffSkd;
  const scorePct = Math.min(100, Math.max(0, Math.round((projected550 / 550) * 100)));
  const pgMarkerPct = Math.round((311 / 550) * 100);
  const cutoffMarkerPct = Math.round((activeTier.cutoffSkd / 550) * 100);

  const priority = analyzeSubtestPriority(subtests);
  const deltaVsPrevBest =
    previousBestScore !== null && !isScaled ? totalScore - previousBestScore : null;

  const statusTone = !isPassed
    ? "bg-[#FEE2E2] dark:bg-[#450A0A] border-rose-300 dark:border-rose-800 text-[#B91C1C] dark:text-[#FCA5A5]"
    : gapToCutoff >= 0
      ? "bg-[#DCFCE7] dark:bg-[#052E16] border-emerald-300 dark:border-emerald-800 text-[#15803D] dark:text-[#4ADE80]"
      : "bg-[#FEF3C7] dark:bg-[#451A03] border-amber-300 dark:border-amber-800 text-[#92400E] dark:text-[#FDE68A]";

  const statusTitle = !isPassed
    ? "Fokus Lulus Passing Grade Dulu"
    : gapToCutoff >= 0
      ? `Di Atas Estimasi Cutoff (+${gapToCutoff} poin)`
      : `Butuh +${Math.abs(gapToCutoff)} Poin Menuju Estimasi Cutoff`;

  const calculatorHref = `/calculator?twk=${calcTwk}&tiu=${calcTiu}&tkp=${calcTkp}`;
  const priorityDrillHref = priority
    ? `/drill/custom?subtest=${priority.code}&count=10`
    : "/drill/custom?subtest=TIU&count=10";

  return (
    <section
      aria-labelledby="skd-target-analysis-heading"
      className="rounded-2xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-4 sm:p-6 space-y-5"
    >
      {/* Header + Target Instansi Orientation */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              id="skd-target-analysis-heading"
              className="text-base sm:text-lg font-extrabold text-[#0D1F1B] dark:text-white flex items-center gap-2"
            >
              <IconChart className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
              <span>Analisis Skor &amp; Target Cutoff 3x Formasi</span>
            </h3>
            {deltaVsPrevBest !== null && (
              <span
                className={`px-2 py-0.5 rounded-md text-xs font-bold tabular-nums ${
                  deltaVsPrevBest >= 0
                    ? "bg-[#DCFCE7] dark:bg-[#052E16] text-[#15803D] dark:text-[#4ADE80]"
                    : "bg-[#F5F8F6] dark:bg-[#182723] text-[#49605a] dark:text-[#95ADA5]"
                }`}
              >
                {deltaVsPrevBest > 0
                  ? `+${deltaVsPrevBest} vs skor terbaik sebelumnya`
                  : deltaVsPrevBest === 0
                    ? "Menyamai rekor terbaikmu"
                    : `${deltaVsPrevBest} dari rekor terbaikmu`}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
            {targetInstansi || targetFormasiName ? (
              <>
                Target profil:{" "}
                <strong className="text-[#0D1F1B] dark:text-white">
                  {[targetInstansi, targetFormasiName].filter(Boolean).join(" / ")}
                </strong>
                . Estimasi cutoff berbasis simulasi aturan 3x formasi (bukan angka resmi BKN).
              </>
            ) : (
              <>
                Belum mengatur target instansi di Profil. Estimasi cutoff di bawah menggunakan
                simulasi aturan 3x formasi (bukan angka resmi BKN).
              </>
            )}
          </p>
        </div>

        {!targetInstansi && !targetFormasiName && (
          <Link
            href="/profile"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#C3D2C8] dark:border-[#2d423c] bg-[#F8FAF9] dark:bg-[#182723] hover:border-[#117560] text-xs font-bold text-[#117560] dark:text-[#5EEAD4] transition-colors shrink-0"
          >
            Atur Target Instansi
          </Link>
        )}
      </div>

      {/* Interactive Tier Selector (Sliding Segmented Control) */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-[#49605a] dark:text-[#95ADA5]">
          Pilih tingkat persaingan formasi incaran:
        </p>
        <SlidingSegmentedControl
          ariaLabel="Pilih tingkat persaingan formasi incaran"
          value={tierId}
          onChange={setTierId}
          options={SKD_COMPETITION_TIERS.map((tier) => ({
            id: tier.id,
            label: tier.label,
            shortLabel: tier.shortLabel,
          }))}
        />
        <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">{activeTier.description}</p>
      </div>

      {/* Visual Score Progress vs PG & Cutoff */}
      <div className="rounded-xl bg-[#F8FAF9] dark:bg-[#08110F] border border-[#DDE6E0] dark:border-[#223630] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
              {isScaled ? "Proyeksi Skala 550 (dari paket ringkas)" : "Skor SKD Kamu vs Estimasi Cutoff"}
            </p>
            <p className="text-lg sm:text-xl font-extrabold tabular-nums text-[#0D1F1B] dark:text-white">
              {projected550}{" "}
              <span className="text-xs sm:text-sm font-semibold text-[#49605a] dark:text-[#95ADA5]">
                / estimasi aman {activeTier.cutoffSkd} (PG dasar 311)
              </span>
            </p>
          </div>
          <span className={`px-3 py-1 rounded-lg border text-xs font-extrabold tabular-nums ${statusTone}`}>
            {statusTitle}
          </span>
        </div>

        <div className="relative pt-1 pb-5">
          <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                !isPassed
                  ? "bg-[#B91C1C] dark:bg-[#F87171]"
                  : gapToCutoff >= 0
                    ? "bg-[#15803D] dark:bg-[#4ADE80]"
                    : "bg-[#117560] dark:bg-[#5EEAD4]"
              }`}
              style={{ width: `${scorePct}%` }}
            />
          </div>
          {/* PG Marker (311/550) */}
          <div
            className="absolute top-0 bottom-0 flex flex-col items-center pointer-events-none"
            style={{ left: `${pgMarkerPct}%`, transform: "translateX(-50%)" }}
          >
            <span className="w-0.5 h-4 bg-[#49605a] dark:bg-slate-400" />
            <span className="text-[10px] font-bold text-[#49605a] dark:text-[#95ADA5] tabular-nums mt-0.5 whitespace-nowrap">
              PG 311
            </span>
          </div>
          {/* Target Cutoff Marker */}
          <div
            className="absolute top-0 bottom-0 flex flex-col items-center pointer-events-none"
            style={{ left: `${cutoffMarkerPct}%`, transform: "translateX(-50%)" }}
          >
            <span className="w-0.5 h-4 bg-[#117560] dark:bg-[#5EEAD4]" />
            <span className="text-[10px] font-extrabold text-[#0A5042] dark:text-[#5EEAD4] tabular-nums mt-0.5 whitespace-nowrap">
              Est. {activeTier.cutoffSkd}
            </span>
          </div>
        </div>
      </div>

      {/* 2-Column Actionable Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {priority && (
          <div className="rounded-xl bg-[#E6F4F0] dark:bg-[#102b25]/60 border border-[#B8DDD2] dark:border-[#1F473E] p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-extrabold text-[#0A5042] dark:text-[#5EEAD4]">
                Prioritas Dongkrak Skor Tercepat: {priority.code}
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#0D1F1B] dark:text-slate-100 leading-relaxed">
                {priority.reason === "failed-pg" ? (
                  <>
                    Subtes <strong>{priority.code}</strong> masih kurang{" "}
                    <strong className="tabular-nums">{priority.deficitToPg} poin</strong> (sekitar{" "}
                    <strong className="tabular-nums">{priority.questionsToPg} soal benar</strong>{" "}
                    lagi) untuk mengamankan ambang batas {priority.passingGrade}.
                  </>
                ) : (
                  <>
                    Seluruh PG sudah aman. Subtes <strong>{priority.code}</strong> punya ruang
                    kenaikan terbesar (<strong className="tabular-nums">+{priority.headroom} poin</strong>{" "}
                    dari skor {priority.score}/{priority.maxScore}) untuk{" "}
                    {gapToCutoff >= 0
                      ? `memperlebar jarak aman di atas estimasi ${activeTier.cutoffSkd}.`
                      : `mempercepat tembus estimasi target ${activeTier.cutoffSkd}.`}
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link
                href={priorityDrillHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0A5042] active:bg-[#0A5042] text-white text-xs font-bold transition-colors text-center"
              >
                <IconExam className="w-4 h-4 shrink-0" />
                <span>Latih 10 Soal {priority.code}</span>
              </Link>
              {priority.code === "TIU" && (
                <Link
                  href="/trik-tiu"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#101b18] border border-[#C3D2C8] dark:border-[#2d423c] text-[#0D1F1B] dark:text-slate-100 hover:border-[#117560] text-xs font-bold transition-colors text-center"
                >
                  <IconBook className="w-4 h-4 shrink-0" />
                  <span>Buka Trik Cepat TIU</span>
                </Link>
              )}
            </div>
          </div>
        )}

        <div className="rounded-xl bg-[#F8FAF9] dark:bg-[#08110F] border border-[#DDE6E0] dark:border-[#223630] p-4 flex flex-col justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-extrabold text-[#0D1F1B] dark:text-white flex items-center gap-1.5">
              <IconCheckCircle className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80] shrink-0" />
              <span>Rekomendasi Langkah Selanjutnya</span>
            </p>
            <p className="text-xs sm:text-sm text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
              {recommendedNextPackageTitle ? (
                <>
                  Simulasikan skor ini terhadap kuota &amp; jumlah pelamar formasi incaran, atau
                  uji konsistensi di paket berikutnya:{" "}
                  <strong className="text-[#0D1F1B] dark:text-white">
                    {recommendedNextPackageTitle}
                  </strong>
                  .
                </>
              ) : (
                <>
                  Lanjutkan simulasi bobot 40% SKD + 60% SKB dengan angka percobaan ini yang sudah
                  terisi otomatis di Kalkulator.
                </>
              )}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Link
              href={calculatorHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#0a1f1b] dark:bg-[#182723] hover:bg-[#182723] dark:hover:bg-[#1F473E] text-[#5EEAD4] border border-[#0a1f1b] dark:border-[#5EEAD4]/60 text-xs font-extrabold transition-colors text-center"
            >
              <IconChart className="w-4 h-4 shrink-0" />
              <span>Simulasi di Kalkulator</span>
            </Link>
            <Link
              href="/tryouts/skd"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#C3D2C8] dark:border-[#2d423c] bg-white dark:bg-[#101b18] hover:border-[#117560] text-[#0D1F1B] dark:text-slate-100 text-xs font-semibold transition-colors text-center"
            >
              Pilih Paket Berikutnya
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
