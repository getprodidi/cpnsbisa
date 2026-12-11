"use client";

import React, { useState } from "react";
import { IconAnimatedCheckAll, IconChat, IconCheckCircle, IconClock, IconTrophy } from "./Icons";
import { EditorialCta } from "./EditorialCta";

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

  function handleSlideKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    let next: 0 | 1 | 2 | null = null;
    if (e.key === "ArrowRight") next = ((slide + 1) % 3) as 0 | 1 | 2;
    else if (e.key === "ArrowLeft") next = ((slide + 2) % 3) as 0 | 1 | 2;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 2;
    if (next === null) return;
    e.preventDefault();
    setSlide(next);
    document.getElementById(`cat-preview-tab-${next}`)?.focus();
  }

  return (
    <div className="space-y-5">
      {/* Unified Mode Switcher Tabs */}
      <div
        className="flex flex-wrap items-center justify-between gap-3"
        role="tablist"
        aria-label="Pilih tampilan pratinjau CAT"
        onKeyDown={handleSlideKeyDown}
      >
        <div className="flex flex-wrap gap-2">
          {slides.map((s) => {
            const active = slide === s.id;
            return (
              <button
                id={`cat-preview-tab-${s.id}`}
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => setSlide(s.id)}
                className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.96] ${
                  active
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                    : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#D8E2DD] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]/50"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold tabular-nums px-3 py-1.5 rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD]">
          <IconClock className="w-4 h-4 text-[#0F6855] dark:text-[#6EE0CC]" />
          Timer Standar BKN: 100 Menit (110 Soal)
        </span>
      </div>

      {/* Main Preview Card (Warm Paper Stone Frame) */}
      <div className="rounded-2xl bg-[#F3F2EC] dark:bg-[#101514] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-6 xl:p-7">
        {slide === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-left">
            <div className="lg:col-span-8 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-semibold">
                    {sampleQuestion?.subtestCode || "TWK"}
                  </span>
                  <span className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                    {sampleQuestion?.topicName || "Empat Konsensus Kebangsaan"}
                  </span>
                </div>
                <span className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                  Klik salah satu opsi untuk menguji langsung
                </span>
              </div>

              <p className="text-[15.5px] sm:text-base xl:text-[17px] font-medium leading-[1.7] text-[#101A17] dark:text-[#F2F7F4]">
                {sampleQuestion?.content ||
                  "Daftar gratis untuk mulai mengerjakan simulasi CAT SKD & SKB."}
              </p>

              {sampleQuestion && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {sampleQuestion.options.slice(0, 4).map((opt) => {
                    const isPicked = pickedLabel === opt.label;
                    const isRight = opt.scoreWeight === 5;
                    let style =
                      "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560]";
                    if (pickedLabel && isRight) {
                      style =
                        "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-300 font-semibold";
                    } else if (isPicked && !isRight) {
                      style =
                        "border-rose-600 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300";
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
                          <span className="inline-flex items-center gap-1 text-xs font-bold shrink-0">
                            <IconAnimatedCheckAll className="w-4 h-4" />
                            <span>Benar (+5)</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {pickedLabel && sampleQuestion ? (
                <div className="text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD] bg-[#EBF3EF] dark:bg-[#172420] border-l-[3px] border-[#117560] dark:border-[#6EE0CC] px-4 py-3 rounded-r-xl leading-[1.72]">
                  <strong className="text-[#101A17] dark:text-[#F2F7F4]">Pembahasan Resmi:</strong>{" "}
                  {sampleQuestion.explanation}
                </div>
              ) : (
                <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                  <span>Di ruang ujian penuh mendukung pintasan keyboard:</span>
                  <div className="flex flex-wrap items-center gap-2 font-mono">
                    <span>[A-E] Pilih</span>
                    <span>[R] Ragu</span>
                    <span>[Z] Undo</span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 bg-white dark:bg-[#131917] text-[#101A17] dark:text-[#F2F7F4] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold">Navigasi Nomor CAT</p>
                <span className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
                  Autosave aktif
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2" aria-hidden="true">
                {Array.from({ length: 15 }, (_, i) => {
                  const n = i + 1;
                  const hideOnSmall = n > 10 ? "hidden sm:flex" : "flex";
                  let cls =
                    "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#525E59] dark:text-[#9FB2AA]";
                  if (n === 1) {
                    cls = pickedLabel
                      ? "bg-[#0369A1] border-[#0369A1] text-white"
                      : "bg-[#117560] border-[#117560] dark:bg-[#5EEAD4] dark:border-[#5EEAD4] text-white dark:text-[#0C100F]";
                  } else if (n === 2 || n === 3) {
                    cls = "bg-[#0369A1] border-[#0369A1] text-white";
                  } else if (n === 4) {
                    cls =
                      "bg-amber-100 dark:bg-amber-950/60 border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-300";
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
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                Mendukung pintasan keyboard (A sampai E, R untuk ragu-ragu, panah kiri/kanan) dan
                penilaian otomatis Passing Grade.
              </p>
              <EditorialCta href={ctaHref} variant="primary" size="md" fullWidth>
                Buka Ruang Ujian Penuh
              </EditorialCta>
            </div>
          </div>
        )}

        {slide === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                <IconCheckCircle className="w-4 h-4" />
                <span>Pembahasan Resmi Terverifikasi</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-[#101A17] dark:text-[#F2F7F4]">
                {correctOption
                  ? `Kunci (+5): ${correctOption.label}. ${correctOption.content}`
                  : "Pembahasan Rinci per Nomor"}
              </p>
              <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.7]">
                {sampleQuestion?.explanation}
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
                <IconChat className="w-4 h-4" />
                <span>Forum Diskusi Tiap Soal</span>
              </div>
              <p className="text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD] leading-[1.7]">
                Berdiskusi langsung di bawah tiap nomor pembahasan untuk bertukar trik cepat TIU,
                membedah bobot TKP 1 sampai 5, upvote jawaban terbaik, dan menyimpan Bookmark.
              </p>
              <EditorialCta href={ctaHref} variant="primary" size="md">
                Mulai Latihan &amp; Diskusi
              </EditorialCta>
            </div>
          </div>
        )}

        {slide === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] space-y-1.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">Bank Soal Aktif</p>
              <p className="font-editorial text-3xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                {totalQuestions.toLocaleString("id-ID")} Soal
              </p>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                Tersebar di {totalPackages} paket Tryout Akbar, Mini Drill, dan SKB.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] space-y-1.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">Modul Rangkuman</p>
              <p className="font-editorial text-3xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                {totalMaterials} Modul
              </p>
              <p className="text-xs text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
                Tandai selesai dibaca sebelum latihan agar streak dan progres belajarmu tercatat.
              </p>
            </div>
            <div className="sm:col-span-2 lg:col-span-1 p-5 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                <IconTrophy className="w-4 h-4" />
                <span>Leaderboard Nasional</span>
              </div>
              <p className="font-editorial text-3xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                Attempt #1
              </p>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                Ranking adil berbasis percobaan pertama dengan urutan tie-breaker BKN.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
