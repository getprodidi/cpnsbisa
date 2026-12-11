"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { PublicSampleQuestion } from "@/lib/contoh-soal";

interface Props {
  subtestCode: "TWK" | "TIU" | "TKP" | "SKB";
  questions: PublicSampleQuestion[];
}

export function ContohSoalInteractiveList({ subtestCode, questions }: Props) {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [revealAll, setRevealAll] = useState(false);

  const isTkp = subtestCode === "TKP";

  const stats = useMemo(() => {
    let answered = 0;
    let totalScore = 0;
    let maxPossible = 0;
    for (const q of questions) {
      const best = Math.max(...q.options.map((o) => o.scoreWeight), 5);
      maxPossible += best;
      const pick = selected[q.id];
      if (pick) {
        answered++;
        const opt = q.options.find((o) => o.label === pick);
        totalScore += opt?.scoreWeight ?? 0;
      }
    }
    return { answered, totalScore, maxPossible };
  }, [questions, selected]);

  return (
    <div className="space-y-6">
      {/* Live Score & Controls Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
            Mode Latihan Cepat (Klik opsi A-E untuk cek jawaban &amp; pembahasan)
          </p>
          <p className="text-sm sm:text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
            Terjawab: {stats.answered}/{questions.length} soal &middot; Skor sementara:{" "}
            <span className="text-[#0F6855] dark:text-[#6EE0CC]">
              {stats.totalScore} / {stats.maxPossible}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRevealAll((v) => !v)}
            className="min-h-[40px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#2A3733] hover:border-[#117560] text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
          >
            {revealAll ? "Tutup Kunci Massal" : "Tampilkan Semua Kunci"}
          </button>
          {stats.answered > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelected({});
                setRevealAll(false);
              }}
              className="min-h-[40px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#2A3733] text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Question Cards */}
      <ol className="space-y-5">
        {questions.map((q, idx) => {
          const picked = selected[q.id];
          const showKey = Boolean(picked) || revealAll;
          const bestWeight = Math.max(...q.options.map((o) => o.scoreWeight), 5);
          const bestOption = q.options.find((o) => o.scoreWeight === bestWeight);
          const pickedOption = picked ? q.options.find((o) => o.label === picked) : null;

          return (
            <li
              key={q.id}
              className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] text-xs font-extrabold tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                    {subtestCode} &middot; {q.topicName}
                  </span>
                </div>
                {pickedOption && (
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg tabular-nums ${
                      pickedOption.scoreWeight === bestWeight
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : isTkp && pickedOption.scoreWeight >= 4
                          ? "bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200"
                          : "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300"
                    }`}
                  >
                    {isTkp
                      ? `Pilihanmu ${pickedOption.label}: Skor ${pickedOption.scoreWeight}/5`
                      : pickedOption.scoreWeight === bestWeight
                        ? `Benar (+${pickedOption.scoreWeight})`
                        : `Belum tepat (Kunci: ${bestOption?.label ?? "-"})`}
                  </span>
                )}
              </div>

              <h3 className="text-[15.5px] sm:text-base font-bold text-[#101A17] dark:text-[#F2F7F4] leading-relaxed whitespace-pre-line">
                {q.content}
              </h3>

              {/* Options A-E */}
              <div className="space-y-2">
                {q.options.map((opt) => {
                  const isPicked = picked === opt.label;
                  const isBest = opt.scoreWeight === bestWeight;

                  let stateCls =
                    "bg-[#FAF9F5] dark:bg-[#18211E] border-[#E5E3DB] dark:border-[#26332E] hover:border-[#117560]";
                  if (showKey && isBest) {
                    stateCls =
                      "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 dark:border-emerald-500/70";
                  } else if (showKey && isPicked && !isBest) {
                    stateCls =
                      isTkp && opt.scoreWeight >= 4
                        ? "bg-amber-50 dark:bg-amber-950/35 border-amber-400"
                        : "bg-red-50 dark:bg-red-950/35 border-red-400";
                  }

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSelected((prev) => ({ ...prev, [q.id]: opt.label }))}
                      className={`w-full text-left rounded-xl border p-3.5 transition-colors flex items-start justify-between gap-3 ${stateCls}`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-extrabold shrink-0 ${
                            showKey && isBest
                              ? "bg-emerald-600 text-white"
                              : isPicked
                                ? "bg-[#117560] text-white"
                                : "bg-white dark:bg-[#101715] border border-[#DDDAD0] dark:border-[#2A3733] text-[#24322D] dark:text-[#D8E2DD]"
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="text-sm text-[#1F2D28] dark:text-[#DCE6E1] leading-relaxed pt-0.5">
                          {opt.content}
                        </span>
                      </div>

                      {showKey && (
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-md shrink-0 tabular-nums ${
                            isBest
                              ? "bg-emerald-600 text-white"
                              : "bg-white/80 dark:bg-black/30 text-[#525E59] dark:text-[#9FB2AA]"
                          }`}
                        >
                          {isTkp ? `Poin ${opt.scoreWeight}` : isBest ? "Kunci" : "0"}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Semantic Explanation Disclosure (visible on answer click or manual expand; crawlable in HTML) */}
              <details
                open={showKey}
                className="rounded-xl bg-[#FAF9F5] dark:bg-[#17201D] border border-[#E5E3DB] dark:border-[#26332E] p-4"
              >
                <summary className="cursor-pointer text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] list-none flex items-center justify-between gap-2">
                  <span>
                    Pembahasan &amp; Kunci Jawaban (Opsi {bestOption?.label ?? "-"})
                  </span>
                  <span className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                    Buka / tutup
                  </span>
                </summary>
                <div className="mt-3 pt-3 border-t border-[#E5E3DB] dark:border-[#26332E] space-y-2 text-sm text-[#24322D] dark:text-[#D3DFDA] leading-relaxed">
                  <p className="whitespace-pre-line">{q.explanation}</p>
                  <p className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">
                    Referensi: {q.sourceNote}
                  </p>
                </div>
              </details>
            </li>
          );
        })}
      </ol>

      {/* Bottom CTA Strip */}
      <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
            Mau latihan dengan timer CAT BKN asli?
          </p>
          <p className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
            Lanjutkan ke Bank Soal {subtestCode} &amp; Simulasi Tryout Penuh
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Link
            href="/diagnostik"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#CADED5] dark:border-[#2B433B] text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
          >
            Tes Diagnostik 10 Menit
          </Link>
          <Link
            href={subtestCode === "SKB" ? "/tryouts/skb" : "/tryout-akbar"}
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:text-[#0C100F] text-white text-xs font-bold transition-colors"
          >
            Mulai Tryout {subtestCode === "SKB" ? "SKB" : "SKD"} Gratis
          </Link>
        </div>
      </div>
    </div>
  );
}
