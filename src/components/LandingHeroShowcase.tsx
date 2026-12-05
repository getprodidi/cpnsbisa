"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IconCheckCircle, IconClock, IconChat, IconTrophy } from "./Icons";

interface SampleQuestionData {
  subtestCode: string;
  topicName: string;
  sourceNote: string;
  content: string;
  explanation: string;
  options: Array<{
    id: string;
    label: string;
    content: string;
    scoreWeight: number;
  }>;
}

interface LandingHeroShowcaseProps {
  sampleQuestion: SampleQuestionData | null;
  totalQuestions: number;
  totalPackages: number;
  totalMaterials: number;
  ctaHref: string;
}

export function LandingHeroShowcase({
  sampleQuestion,
  totalQuestions,
  totalPackages,
  totalMaterials,
  ctaHref,
}: LandingHeroShowcaseProps) {
  const [slide, setSlide] = useState<0 | 1 | 2>(0);
  const [pickedLabel, setPickedLabel] = useState<string | null>(null);

  const slides = [
    { id: 0 as const, label: "Simulasi CAT SKD" },
    { id: 1 as const, label: "Pembahasan & Forum" },
    { id: 2 as const, label: "Progres & Peringkat" },
  ];

  const correctOption = sampleQuestion?.options.find((o) => o.scoreWeight === 5);

  return (
    <div className="space-y-5">
      {/* Mode Switcher Pills */}
      <div
        className="flex flex-wrap items-center justify-between gap-3"
        role="tablist"
        aria-label="Pilih tampilan pratinjau CAT"
      >
        <div className="flex flex-wrap gap-2">
          {slides.map((s) => {
            const active = slide === s.id;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSlide(s.id)}
                className={`min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                  active
                    ? "bg-[#0a1f1b] dark:bg-[#5EEAD4] text-white dark:text-[#0d1f1b]"
                    : "bg-[#E6F4F0] dark:bg-[#182723] text-[#2d423c] dark:text-[#C3D2C8] hover:bg-[#E5E9F9] dark:hover:bg-[#2d423c]"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tabular-nums px-3 py-1.5 rounded-full bg-[#E6F4F0] dark:bg-[#182723] text-[#117560] dark:text-[#5EEAD4]">
          <IconClock className="w-4 h-4" />
          Timer Standar BKN: 100 Menit (110 Soal)
        </span>
      </div>

      {/* Main Preview Card */}
      <div className="rounded-3xl bg-[#E6F4F0] dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-4 sm:p-6 xl:p-8">
        {slide === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-left">
            <div className="lg:col-span-8 bg-white dark:bg-[#08110F] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#E6F4F0] dark:bg-[#102B25] text-[#117560] dark:text-[#5EEAD4] text-xs font-bold">
                    {sampleQuestion?.subtestCode || "TWK"}
                  </span>
                  <span className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                    {sampleQuestion?.topicName || "Empat Konsensus Negara"}
                  </span>
                </div>
                <span className="text-xs text-[#49605a] dark:text-[#95ADA5]">
                  Klik salah satu opsi untuk menguji langsung
                </span>
              </div>

              <p className="text-sm sm:text-base xl:text-lg font-semibold leading-relaxed text-[#0d1f1b] dark:text-white">
                {sampleQuestion?.content ||
                  "Daftar gratis untuk mulai mengerjakan simulasi CAT SKD & SKB."}
              </p>

              {sampleQuestion && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {sampleQuestion.options.slice(0, 4).map((opt) => {
                    const isPicked = pickedLabel === opt.label;
                    const isRight = opt.scoreWeight === 5;
                    let style =
                      "border-[#DDE6E0] dark:border-[#223630] bg-[#F8FAF9] dark:bg-[#101b18] hover:border-[#117560]";
                    if (pickedLabel && isRight) {
                      style =
                        "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 text-[#14532D] dark:text-[#4ADE80] font-semibold";
                    } else if (isPicked && !isRight) {
                      style =
                        "border-[#B91C1C] bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]";
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPickedLabel(opt.label)}
                        className={`w-full text-left min-h-[48px] px-4 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors ${style}`}
                      >
                        <span className="leading-snug">
                          <strong className="mr-1.5">{opt.label}.</strong>
                          {opt.content}
                        </span>
                        {pickedLabel && isRight && (
                          <span className="text-xs font-bold shrink-0">Benar (+5)</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {pickedLabel && sampleQuestion && (
                <div className="text-xs sm:text-sm text-[#182723] dark:text-[#C3D2C8] bg-[#E6F4F0] dark:bg-[#102B25] p-3.5 rounded-xl leading-relaxed">
                  <strong>Pembahasan Resmi:</strong> {sampleQuestion.explanation}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 bg-[#0a1f1b] text-white rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold">Navigasi Nomor CAT</p>
                <span className="text-xs font-semibold text-[#5EEAD4]">Autosave aktif</span>
              </div>
              <div className="grid grid-cols-5 gap-2" aria-hidden="true">
                {Array.from({ length: 15 }, (_, i) => {
                  const n = i + 1;
                  const hideOnSmall = n > 10 ? "hidden sm:flex" : "flex";
                  let cls = "bg-white/10 border-white/15 text-slate-300";
                  if (n === 1) {
                    cls = pickedLabel
                      ? "bg-[#15803D] border-[#15803D] text-white"
                      : "bg-[#5EEAD4] border-[#5EEAD4] text-[#0d1f1b]";
                  } else if (n === 2 || n === 3) {
                    cls = "bg-[#15803D] border-[#15803D] text-white";
                  } else if (n === 4) {
                    cls = "bg-[#FACC15] border-[#FACC15] text-[#0d1f1b]";
                  }
                  return (
                    <span
                      key={n}
                      className={`${hideOnSmall} h-9 rounded-lg border text-xs font-bold items-center justify-center tabular-nums ${cls}`}
                    >
                      {n}
                    </span>
                  );
                })}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Mendukung pintasan keyboard (A sampai E, R untuk ragu-ragu, panah kiri/kanan) dan
                penilaian otomatis Passing Grade.
              </p>
              <Link
                href={ctaHref}
                className="w-full inline-flex items-center justify-center min-h-[44px] rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-xs sm:text-sm font-bold transition-colors"
              >
                Buka Ruang Ujian Penuh
              </Link>
            </div>
          </div>
        )}

        {slide === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#08110F] border border-[#DDE6E0] dark:border-[#223630] space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#117560] dark:text-[#5EEAD4]">
                <IconCheckCircle className="w-4 h-4" />
                <span>Pembahasan Resmi Terverifikasi</span>
              </div>
              <p className="text-sm sm:text-base font-bold">
                {correctOption
                  ? `Kunci (+5): ${correctOption.label}. ${correctOption.content}`
                  : "Pembahasan Rinci per Nomor"}
              </p>
              <p className="text-xs sm:text-sm text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
                {sampleQuestion?.explanation}
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0a1f1b] text-white space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#5EEAD4]">
                <IconChat className="w-4 h-4" />
                <span>Forum Diskusi Tiap Soal</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Berdiskusi langsung di bawah tiap nomor pembahasan untuk bertukar trik cepat TIU,
                membedah bobot TKP 1 sampai 5, upvote jawaban terbaik, dan menyimpan Bookmark.
              </p>
              <Link
                href={ctaHref}
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-xs font-bold"
              >
                Mulai Latihan &amp; Diskusi
              </Link>
            </div>
          </div>
        )}

        {slide === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#08110F] border border-[#DDE6E0] dark:border-[#223630] space-y-1.5">
              <p className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4]">Bank Soal Aktif</p>
              <p className="text-3xl font-extrabold tabular-nums">{totalQuestions} Soal</p>
              <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">
                Tersebar di {totalPackages} paket Tryout Akbar, Mini Drill 100 soal, dan SKB.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#5EEAD4] text-[#0d1f1b] space-y-1.5">
              <p className="text-xs font-bold">Modul Rangkuman</p>
              <p className="text-3xl font-extrabold tabular-nums">{totalMaterials} Modul</p>
              <p className="text-xs leading-relaxed">
                Tandai selesai dibaca sebelum latihan agar streak dan progres belajarmu tercatat.
              </p>
            </div>
            <div className="sm:col-span-2 lg:col-span-1 p-5 rounded-2xl bg-[#0a1f1b] text-white space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#5EEAD4]">
                <IconTrophy className="w-4 h-4" />
                <span>Leaderboard Nasional</span>
              </div>
              <p className="text-3xl font-extrabold">Attempt #1</p>
              <p className="text-xs text-slate-300">
                Ranking adil berbasis percobaan pertama dengan urutan tie-breaker BKN.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
