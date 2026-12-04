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
                    ? "bg-[#121728] dark:bg-[#D9FA4D] text-white dark:text-[#111318]"
                    : "bg-[#F2F4FC] dark:bg-[#1E293B] text-[#334155] dark:text-[#CBD5E1] hover:bg-[#E5E9F9] dark:hover:bg-[#334155]"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tabular-nums px-3 py-1.5 rounded-full bg-[#F2F4FC] dark:bg-[#1E293B] text-[#3445C2] dark:text-[#93B4FF]">
          <IconClock className="w-4 h-4" />
          Timer Standar BKN: 100 Menit (110 Soal)
        </span>
      </div>

      {/* Main Preview Card */}
      <div className="rounded-3xl bg-[#F4F7FD] dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] p-4 sm:p-6 xl:p-8">
        {slide === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-left">
            <div className="lg:col-span-8 bg-white dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#E8EEFE] dark:bg-[#1E2B58] text-[#3445C2] dark:text-[#93B4FF] text-xs font-bold">
                    {sampleQuestion?.subtestCode || "TWK"}
                  </span>
                  <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                    {sampleQuestion?.topicName || "Pilar Negara"}
                  </span>
                </div>
                <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Klik salah satu opsi untuk menguji langsung
                </span>
              </div>

              <p className="text-sm sm:text-base xl:text-lg font-semibold leading-relaxed text-[#111318] dark:text-white">
                {sampleQuestion?.content ||
                  "Daftar gratis untuk mulai mengerjakan simulasi CAT SKD & SKB."}
              </p>

              {sampleQuestion && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {sampleQuestion.options.slice(0, 4).map((opt) => {
                    const isPicked = pickedLabel === opt.label;
                    const isRight = opt.scoreWeight === 5;
                    let style =
                      "border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#111827] hover:border-[#3445C2]";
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
                <div className="text-xs sm:text-sm text-[#1E293B] dark:text-[#CBD5E1] bg-[#E8EEFE] dark:bg-[#1E2B58] p-3.5 rounded-xl leading-relaxed">
                  <strong>Pembahasan Resmi:</strong> {sampleQuestion.explanation}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 bg-[#121728] text-white rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold">Navigasi Nomor CAT</p>
                <span className="text-xs font-semibold text-[#D9FA4D]">Autosave aktif</span>
              </div>
              <div className="grid grid-cols-5 gap-2" aria-hidden="true">
                {Array.from({ length: 15 }, (_, i) => {
                  const n = i + 1;
                  const hideOnSmall = n > 10 ? "hidden sm:flex" : "flex";
                  let cls = "bg-white/10 border-white/15 text-slate-300";
                  if (n === 1) {
                    cls = pickedLabel
                      ? "bg-[#15803D] border-[#15803D] text-white"
                      : "bg-[#D9FA4D] border-[#D9FA4D] text-[#111318]";
                  } else if (n === 2 || n === 3) {
                    cls = "bg-[#15803D] border-[#15803D] text-white";
                  } else if (n === 4) {
                    cls = "bg-[#FACC15] border-[#FACC15] text-[#111318]";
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
                className="w-full inline-flex items-center justify-center min-h-[44px] rounded-full bg-[#D9FA4D] hover:bg-[#C8F03A] text-[#111318] text-xs sm:text-sm font-bold transition-colors"
              >
                Buka Ruang Ujian Penuh
              </Link>
            </div>
          </div>
        )}

        {slide === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#3445C2] dark:text-[#93B4FF]">
                <IconCheckCircle className="w-4 h-4" />
                <span>Pembahasan Resmi Terverifikasi</span>
              </div>
              <p className="text-sm sm:text-base font-bold">
                {correctOption
                  ? `Kunci (+5): ${correctOption.label}. ${correctOption.content}`
                  : "Pembahasan Rinci per Nomor"}
              </p>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {sampleQuestion?.explanation}
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#121728] text-white space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D9FA4D]">
                <IconChat className="w-4 h-4" />
                <span>Forum Diskusi Tiap Soal</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Berdiskusi langsung di bawah tiap nomor pembahasan untuk bertukar trik cepat TIU,
                membedah bobot TKP 1 sampai 5, upvote jawaban terbaik, dan menyimpan Bookmark.
              </p>
              <Link
                href={ctaHref}
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#D9FA4D] text-[#111318] text-xs font-bold"
              >
                Mulai Latihan &amp; Diskusi
              </Link>
            </div>
          </div>
        )}

        {slide === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] space-y-1.5">
              <p className="text-xs font-bold text-[#3445C2] dark:text-[#93B4FF]">Bank Soal Aktif</p>
              <p className="text-3xl font-extrabold tabular-nums">{totalQuestions} Soal</p>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Tersebar di {totalPackages} paket Tryout Akbar, Mini Drill 100 soal, dan SKB.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#D9FA4D] text-[#111318] space-y-1.5">
              <p className="text-xs font-bold">Modul Rangkuman</p>
              <p className="text-3xl font-extrabold tabular-nums">{totalMaterials} Modul</p>
              <p className="text-xs leading-relaxed">
                Tandai selesai dibaca sebelum latihan agar streak dan progres belajarmu tercatat.
              </p>
            </div>
            <div className="sm:col-span-2 lg:col-span-1 p-5 rounded-2xl bg-[#121728] text-white space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#D9FA4D]">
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
