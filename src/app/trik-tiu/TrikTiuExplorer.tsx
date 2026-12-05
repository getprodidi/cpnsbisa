"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  TIU_QUICK_TABLES,
  TIU_TRICK_CATEGORIES,
  TIU_TRICKS,
  type TiuTrickCategory,
} from "@/lib/tiu-tricks";
import { IconBook, IconCheckCircle, IconClock, IconExam, IconSearch } from "@/components/Icons";

interface TrikTiuExplorerProps {
  isLoggedIn: boolean;
  totalTiuQuestions: number;
  topicIdByName: Record<string, string>;
}

export function TrikTiuExplorer({
  isLoggedIn,
  totalTiuQuestions,
  topicIdByName,
}: TrikTiuExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | TiuTrickCategory>("all");
  const [query, setQuery] = useState("");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  const normalizedQuery = query.trim().toLowerCase();

  const categoryCounts = useMemo(() => {
    const counts: Record<"all" | TiuTrickCategory, number> = {
      all: TIU_TRICKS.length,
      "hitung-deret": 0,
      "soal-cerita": 0,
      verbal: 0,
      figural: 0,
    };
    for (const item of TIU_TRICKS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    return TIU_TRICKS.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        item.title,
        item.categoryLabel,
        item.topicName,
        item.episodeLabel,
        item.formulaCode,
        item.trapWarning,
        item.practice.question,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);

  const triedCount = Object.keys(selectedAnswers).length;
  const correctCount = TIU_TRICKS.filter(
    (t) => selectedAnswers[t.id] && selectedAnswers[t.id] === t.practice.correctLabel
  ).length;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Quick Reference Strip: 3 Most-Saved TIU Cheat Tables */}
      <section aria-label="Tabel patokan cepat TIU" className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 sm:gap-4">
        <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-[#0F6855] dark:text-[#7FD9C8]">Patokan Huruf E-J-O-T-Y</h2>
            <span className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Kelipatan 5</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5 text-center">
            {TIU_QUICK_TABLES.ejoty.map((cell) => (
              <div
                key={cell.letter}
                className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] py-2 px-1"
              >
                <span className="block text-base font-extrabold text-[#0F6855] dark:text-[#5EEAD4] leading-none">
                  {cell.letter}
                </span>
                <span className="block text-xs font-bold text-[#24322D] dark:text-[#D8E2DD] tabular-nums mt-1">
                  {cell.num}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
            Hafalkan 5 jangkar ini untuk mengubah deret huruf menjadi angka dalam hitungan detik.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-[#101A17] dark:text-white">
              Pecahan Istimewa TIU
            </h2>
            <span className="text-[11px] font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
              Hitung Cepat
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            {TIU_QUICK_TABLES.pecahanPer8.map((cell) => (
              <div
                key={cell.pct}
                className="rounded-lg bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] py-2 px-1.5 tabular-nums"
              >
                <span className="block text-xs font-extrabold text-[#0F6855] dark:text-[#5EEAD4]">
                  {cell.pct}
                </span>
                <span className="block text-xs font-bold text-[#101A17] dark:text-white mt-0.5">
                  {cell.frac}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-2.5">
          <h2 className="text-sm font-extrabold text-[#101A17] dark:text-white">
            Berpapasan vs Menyusul
          </h2>
          <div className="space-y-2">
            {TIU_QUICK_TABLES.kecepatan.map((row) => (
              <div
                key={row.label}
                className="rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-3 py-2"
              >
                <p className="text-xs font-extrabold text-[#101A17] dark:text-white">{row.label}</p>
                <p className="text-xs font-bold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums mt-0.5">
                  {row.rule}
                </p>
                <p className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">{row.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search, Category Filter & Interactive Progress Bar */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5">
          <div className="flex-1 space-y-1.5">
            <label
              htmlFor="trik-tiu-search"
              className="block text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA]"
            >
              Cari rumus, topik, atau jebakan TIU
            </label>
            <div className="relative">
              <IconSearch className="w-4 h-4 text-[#3B4A45] dark:text-[#9FB2AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="trik-tiu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Contoh: Kecukupan data, matriks, setara, induktif, EJOTY, De Morgan..."
                className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-white placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] px-4 py-2.5 shrink-0">
            <div className="text-xs">
              <p className="font-bold text-[#0F6855] dark:text-[#5EEAD4]">Uji Coba Interaktif</p>
              <p className="text-[#101A17] dark:text-white font-extrabold tabular-nums">
                {triedCount}/{TIU_TRICKS.length} dicoba ({correctCount} benar)
              </p>
            </div>
            {triedCount > 0 && (
              <button
                type="button"
                onClick={() => setSelectedAnswers({})}
                className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold text-[#101A17] dark:text-slate-100 hover:border-[#117560] active:scale-[0.98] transition-all"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <nav
          aria-label="Filter kategori trik TIU"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0 pt-3 border-t border-[#E5E3DB] dark:border-[#25302C]"
        >
          {TIU_TRICK_CATEGORIES.map((cat) => {
            const isAct = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isAct}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl text-xs font-semibold transition-colors ${
                  isAct
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                    : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                }`}
              >
                {cat.label} ({categoryCounts[cat.id]})
              </button>
            );
          })}
        </nav>
      </section>

      {/* Trick Cards List or Honest Empty State */}
      {filtered.length === 0 ? (
        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-6 sm:p-10 text-center space-y-3">
          <p className="text-base font-extrabold text-[#101A17] dark:text-white">
            Tidak ada trik yang cocok dengan &ldquo;{query}&rdquo;.
          </p>
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            Coba kata kunci lain seperti kuadrat, pecahan, EJOTY, diskon, silogisme, atau kubus.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] active:bg-[#0D5D4C] text-white text-sm font-bold transition-colors"
          >
            Tampilkan Semua {TIU_TRICKS.length} Trik
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {filtered.map((item) => {
            const chosen = selectedAnswers[item.id] || null;
            const isCorrect = chosen === item.practice.correctLabel;
            const topicId = topicIdByName[item.topicName];
            const drillTarget = topicId
              ? `/drill/custom?subtest=TIU&topicId=${encodeURIComponent(topicId)}&count=10`
              : "/drill/custom?subtest=TIU&count=10";
            const drillHref = isLoggedIn
              ? drillTarget
              : `/register?next=${encodeURIComponent(drillTarget)}`;

            return (
              <article
                key={item.id}
                id={item.id}
                className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  {/* Card Meta Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold">
                        {item.categoryLabel}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA] text-xs font-semibold">
                        {item.episodeLabel}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#15803D] dark:text-[#4ADE80] tabular-nums">
                      <IconClock className="w-3.5 h-3.5 shrink-0" />
                      <span>Target {item.solveTime}</span>
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#101A17] dark:text-white leading-snug">
                    {item.title}
                  </h3>

                  {/* Formula Box */}
                  <div className="rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#3B4A45] dark:text-[#9FB2AA]">
                      {item.formulaTitle}
                    </p>
                    <p className="text-sm font-extrabold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums break-words">
                      {item.formulaCode}
                    </p>
                  </div>

                  {/* Trap Warning (Not Color-Only: explicit label) */}
                  <div className="rounded-xl bg-[#FEF3C7] dark:bg-[#451A03] border border-amber-300 dark:border-amber-800 px-3.5 py-2.5 text-xs text-[#92400E] dark:text-[#FDE68A] leading-relaxed">
                    <span className="font-extrabold">Awas Jebakan: </span>
                    <span>{item.trapWarning}</span>
                  </div>

                  {/* 3 Steps */}
                  <ol className="space-y-1.5 text-xs sm:text-sm text-[#101A17] dark:text-slate-200 leading-relaxed list-decimal pl-5">
                    {item.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>

                  {/* Interactive Real Question Drill Box */}
                  <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-xs font-extrabold text-[#101A17] dark:text-white">
                        Uji 1 Soal Asli
                      </span>
                      <span className="text-[11px] font-medium text-[#3B4A45] dark:text-[#9FB2AA]">
                        {item.practice.source}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-[#101A17] dark:text-slate-100 leading-relaxed">
                      {item.practice.question}
                    </p>

                    {item.practice.image && (
                      <div className="rounded-xl bg-white p-2.5 border border-[#E5E3DB] overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.practice.image.src}
                          alt={item.practice.image.alt}
                          width={item.practice.image.width}
                          height={item.practice.image.height}
                          className="w-full h-auto max-h-[260px] object-contain mx-auto"
                        />
                      </div>
                    )}

                    <fieldset className="space-y-2">
                      <legend className="sr-only">Pilihan jawaban untuk {item.title}</legend>
                      {item.practice.options.map((opt) => {
                        const isPicked = chosen === opt.label;
                        const isKey = opt.label === item.practice.correctLabel;
                        let optClass =
                          "border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-[#101A17] dark:text-slate-100 hover:border-[#117560]";
                        if (chosen) {
                          if (isKey) {
                            optClass =
                              "border-[#15803D] dark:border-[#4ADE80] bg-[#DCFCE7] dark:bg-[#052E16] text-[#15803D] dark:text-[#4ADE80] font-bold";
                          } else if (isPicked && !isKey) {
                            optClass =
                              "border-[#B91C1C] dark:border-[#FCA5A5] bg-[#FEE2E2] dark:bg-[#450A0A] text-[#B91C1C] dark:text-[#FCA5A5] font-bold";
                          }
                        }

                        return (
                          <button
                            key={opt.label}
                            type="button"
                            aria-pressed={isPicked}
                            onClick={() =>
                              setSelectedAnswers((prev) => ({ ...prev, [item.id]: opt.label }))
                            }
                            className={`w-full text-left min-h-[44px] px-3 py-2 rounded-xl border flex items-center gap-2.5 text-xs sm:text-sm transition-colors active:scale-[0.99] ${optClass}`}
                          >
                            <span className="w-6 h-6 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-white inline-flex items-center justify-center text-xs font-extrabold shrink-0">
                              {opt.label}
                            </span>
                            <span className="leading-snug flex-1">{opt.text}</span>
                          </button>
                        );
                      })}
                    </fieldset>

                    {chosen && (
                      <div
                        role="status"
                        className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed border ${
                          isCorrect
                            ? "bg-[#DCFCE7] dark:bg-[#052E16] border-emerald-300 dark:border-emerald-800 text-[#15803D] dark:text-[#4ADE80]"
                            : "bg-[#FEE2E2] dark:bg-[#450A0A] border-rose-300 dark:border-rose-800 text-[#B91C1C] dark:text-[#FCA5A5]"
                        }`}
                      >
                        <p className="font-extrabold">
                          {isCorrect
                            ? `Benar! Kunci ${item.practice.correctLabel}.`
                            : `Belum tepat. Kunci benar: ${item.practice.correctLabel}.`}
                        </p>
                        <p className="mt-0.5 font-medium">{item.practice.rationale}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-3.5 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <Link
                    href={drillHref}
                    className="w-full sm:flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] active:bg-[#0D5D4C] active:scale-[0.99] text-white text-xs sm:text-sm font-bold transition-all text-center"
                  >
                    <IconExam className="w-4 h-4 shrink-0" />
                    <span>Drill 10 Soal Topik Ini</span>
                  </Link>
                  <Link
                    href={isLoggedIn ? "/materials" : "/kisi-kisi"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] hover:border-[#117560] active:bg-[#EBF3EF] dark:active:bg-[#172420] text-[#101A17] dark:text-slate-100 text-xs sm:text-sm font-semibold transition-colors text-center"
                  >
                    <IconBook className="w-4 h-4 shrink-0" />
                    <span>Rangkuman</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Conversion Strip */}
      <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
            <IconCheckCircle className="w-4 h-4 shrink-0" />
            <span>BANK SOAL TIU TERVERIFIKASI</span>
          </div>
          <h2 className="font-editorial text-lg sm:text-xl font-semibold leading-snug text-[#101A17] dark:text-[#F2F7F4]">
            Siap uji kecepatan di {totalTiuQuestions.toLocaleString("id-ID")} soal TIU asli CAT BKN?
          </h2>
          <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
            Lanjutkan dengan simulasi timer 54 detik/soal, Mode Ketat BKN, dan analisis skor target instansi secara gratis.
          </p>
        </div>
        <Link
          href={isLoggedIn ? "/tryouts/skd?tab=tiu" : "/register?next=%2Ftryouts%2Fskd%3Ftab%3Dtiu"}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors shrink-0 text-center"
        >
          {isLoggedIn ? "Buka Mini Drill TIU" : "Daftar Gratis & Latihan CAT"}
        </Link>
      </section>
    </div>
  );
}
