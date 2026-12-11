"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { canRenderVisualOptions, QuestionStem, VisualOptionContent } from "@/components/FiguralDisplay";

export interface WrongDrillQuestion {
  id: string;
  subtestCode: string;
  topicName: string;
  sourceNote: string;
  content: string;
  explanation: string;
  origin: "WRONG" | "BOOKMARK";
  srsStage: number;
  consecutiveCorrect: number;
  reviewCount: number;
  nextReviewAtIso: string | null;
  isDue: boolean;
  isMastered: boolean;
  options: Array<{
    id: string;
    label: string;
    content: string;
    scoreWeight: number;
  }>;
}

interface SrsStateMapItem {
  srsStage: number;
  consecutiveCorrect: number;
  reviewCount: number;
  nextReviewAtIso: string | null;
  isDue: boolean;
  isMastered: boolean;
  intervalLabel?: string;
}

function formatDueBadge(srs: SrsStateMapItem): { label: string; cls: string } {
  if (srs.isMastered && !srs.isDue) {
    return {
      label: `Dikuasai (${srs.consecutiveCorrect}x benar • ${srs.srsStage >= 3 ? "H+7" : "H+3"})`,
      cls: "bg-[#DCFCE7] dark:bg-green-950/60 text-[#14532D] dark:text-[#4ADE80]",
    };
  }
  if (!srs.isDue && srs.srsStage === 1) {
    return {
      label: "Terjadwal H+1 (1/2 benar)",
      cls: "bg-[#E0F2FE] dark:bg-sky-950/60 text-[#0369A1] dark:text-[#38BDF8]",
    };
  }
  if (srs.reviewCount === 0) {
    return {
      label: "Jatuh Tempo • Baru",
      cls: "bg-[#FEE2E2] dark:bg-red-950/60 text-[#B91C1C] dark:text-[#F87171]",
    };
  }
  return {
    label: "Jatuh Tempo Hari Ini",
    cls: "bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15]",
  };
}

export function WrongDrillClient({ questions }: { questions: WrongDrillQuestion[] }) {
  const [idx, setIdx] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, string>>({});
  const [filterSubtest, setFilterSubtest] = useState<string>("ALL");
  const [queueFilter, setQueueFilter] = useState<"DUE" | "ALL">(() =>
    questions.some((q) => q.isDue) ? "DUE" : "ALL"
  );
  const [srsMap, setSrsMap] = useState<Record<string, SrsStateMapItem>>(() => {
    const init: Record<string, SrsStateMapItem> = {};
    for (const q of questions) {
      init[q.id] = {
        srsStage: q.srsStage,
        consecutiveCorrect: q.consecutiveCorrect,
        reviewCount: q.reviewCount,
        nextReviewAtIso: q.nextReviewAtIso,
        isDue: q.isDue,
        isMastered: q.isMastered,
      };
    }
    return init;
  });
  const [savingSrsId, setSavingSrsId] = useState<string | null>(null);

  const summary = useMemo(() => {
    let dueCount = 0;
    let scheduledCount = 0;
    let masteredCount = 0;
    for (const q of questions) {
      const s = srsMap[q.id];
      if (!s) continue;
      if (s.isDue) dueCount += 1;
      else if (s.isMastered) masteredCount += 1;
      else scheduledCount += 1;
    }
    return { dueCount, scheduledCount, masteredCount };
  }, [questions, srsMap]);

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (filterSubtest !== "ALL" && q.subtestCode !== filterSubtest) return false;
      if (queueFilter === "DUE") {
        // Keep a question visible in the current session after answering so user can read explanation
        const s = srsMap[q.id];
        return Boolean(s?.isDue || selectedMap[q.id]);
      }
      return true;
    });
  }, [filterSubtest, queueFilter, questions, selectedMap, srsMap]);

  const safeIdx = Math.min(idx, Math.max(0, filtered.length - 1));
  const current = filtered[safeIdx];
  const pickedId = current ? selectedMap[current.id] : undefined;
  const currentSrs = current ? srsMap[current.id] : undefined;

  const answeredCount = filtered.filter((q) => Boolean(selectedMap[q.id])).length;
  const perfectCount = filtered.filter((q) => {
    const sel = selectedMap[q.id];
    if (!sel) return false;
    const opt = q.options.find((o) => o.id === sel);
    return opt?.scoreWeight === 5;
  }).length;

  const handleAnswer = useCallback(
    async (question: WrongDrillQuestion, optionId: string) => {
      if (selectedMap[question.id]) return;
      setSelectedMap((p) => ({ ...p, [question.id]: optionId }));
      setSavingSrsId(question.id);

      const pickedOpt = question.options.find((o) => o.id === optionId);
      const isPerfect = pickedOpt?.scoreWeight === 5;
      const prev = srsMap[question.id];
      const optimisticConsec = isPerfect ? (prev?.consecutiveCorrect ?? 0) + 1 : 0;
      const optimisticStage = !isPerfect
        ? 0
        : optimisticConsec === 1
          ? 1
          : optimisticConsec === 2
            ? 2
            : 3;

      setSrsMap((prevMap) => ({
        ...prevMap,
        [question.id]: {
          srsStage: optimisticStage,
          consecutiveCorrect: optimisticConsec,
          reviewCount: (prev?.reviewCount ?? 0) + 1,
          nextReviewAtIso: prev?.nextReviewAtIso ?? null,
          isDue: !isPerfect,
          isMastered: optimisticConsec >= 2,
          intervalLabel: !isPerfect
            ? "Tetap di antrean Jatuh Tempo (Ulang Hari Ini)"
            : optimisticConsec === 1
              ? "Jadwal Ulang H+1 (Besok)"
              : optimisticConsec === 2
                ? "Dikuasai! Jadwal Ulang H+3"
                : "Dikuasai Mantap! Jadwal Ulang H+7",
        },
      }));

      try {
        const res = await fetch("/api/drill/wrong-srs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ questionId: question.id, selectedOptionId: optionId }),
        });
        if (res.ok) {
          const data = (await res.json()) as {
            stage: number;
            consecutiveCorrect: number;
            reviewCount: number;
            nextReviewAtIso: string;
            intervalLabel: string;
            isPerfect: boolean;
            mastered: boolean;
          };
          setSrsMap((prevMap) => ({
            ...prevMap,
            [question.id]: {
              srsStage: data.stage,
              consecutiveCorrect: data.consecutiveCorrect,
              reviewCount: data.reviewCount,
              nextReviewAtIso: data.nextReviewAtIso,
              isDue: !data.isPerfect,
              isMastered: data.mastered,
              intervalLabel: data.intervalLabel,
            },
          }));
        }
      } catch {
        // Keep optimistic SRS state on transient network glitch
      } finally {
        setSavingSrsId(null);
      }
    },
    [selectedMap, srsMap]
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!current) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toUpperCase();
      if (["A", "B", "C", "D", "E"].includes(key) && !selectedMap[current.id]) {
        const opt = current.options.find((o) => o.label === key);
        if (opt) void handleAnswer(current, opt.id);
      } else if (e.key === "ArrowRight" && safeIdx < filtered.length - 1) {
        setIdx(safeIdx + 1);
      } else if (e.key === "ArrowLeft" && safeIdx > 0) {
        setIdx(safeIdx - 1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current, filtered.length, handleAnswer, safeIdx, selectedMap]);

  if (questions.length === 0) {
    return (
      <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-8 text-center space-y-4">
        <h2 className="text-xl font-extrabold">Belum Ada Soal Salah atau Bookmark</h2>
        <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA] max-w-md mx-auto">
          Kerjakan minimal 1 paket Tryout SKD/SKB atau simpan soal penting ke Bookmark terlebih
          dahulu agar Smart Spaced Repetition bisa menjadwalkan ulang soal kelemahanmu.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/tryouts/skd"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] text-white text-sm font-semibold"
          >
            Mulai Tryout SKD
          </Link>
          <Link
            href="/tryouts/skb"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-sm font-semibold"
          >
            Latihan SKB Formasi
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-4xl">
      {/* SRS Spaced Repetition KPI Summary */}
      <section
        aria-label="Ringkasan jadwal spaced repetition"
        className="grid grid-cols-3 gap-2.5 sm:gap-3"
      >
        <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 sm:p-4">
          <p className="text-[11px] font-bold text-[#92400E] dark:text-[#FACC15]">
            Jatuh Tempo Hari Ini
          </p>
          <p className="text-xl sm:text-2xl font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
            {summary.dueCount}
          </p>
          <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">Prioritas diulang</p>
        </div>
        <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 sm:p-4">
          <p className="text-[11px] font-bold text-[#0369A1] dark:text-[#38BDF8]">
            Terjadwal H+1
          </p>
          <p className="text-xl sm:text-2xl font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
            {summary.scheduledCount}
          </p>
          <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">1x benar beruntun</p>
        </div>
        <div className="rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-3.5 sm:p-4">
          <p className="text-[11px] font-bold text-[#0F6855] dark:text-[#6EE0CC]">
            Sudah Dikuasai
          </p>
          <p className="text-xl sm:text-2xl font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
            {summary.masteredCount}
          </p>
          <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">2x+ benar (H+3/H+7)</p>
        </div>
      </section>

      {/* Top Stats + Queue & Subtest Filters */}
      <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="text-base sm:text-lg font-extrabold">
              Smart Spaced Repetition (Jadwal Ulang H+1 / H+3 / H+7)
            </h2>
            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
              Terjawab sesi ini: <strong className="tabular-nums">{answeredCount}/{filtered.length}</strong> •
              Poin Penuh (+5):{" "}
              <strong className="tabular-nums text-[#15803D] dark:text-[#4ADE80]">
                {perfectCount}
              </strong>
              {" "}• Benar 2x beruntun otomatis masuk daftar Dikuasai.
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-pressed={queueFilter === "DUE"}
              onClick={() => {
                setQueueFilter("DUE");
                setIdx(0);
              }}
              className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold border transition-colors ${
                queueFilter === "DUE"
                  ? "bg-[#117560] border-[#117560] text-white"
                  : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#9FB2AA]"
              }`}
            >
              Jatuh Tempo ({summary.dueCount})
            </button>
            <button
              type="button"
              aria-pressed={queueFilter === "ALL"}
              onClick={() => {
                setQueueFilter("ALL");
                setIdx(0);
              }}
              className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold border transition-colors ${
                queueFilter === "ALL"
                  ? "bg-[#117560] border-[#117560] text-white"
                  : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#9FB2AA]"
              }`}
            >
              Semua ({questions.length})
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
          {["ALL", "TWK", "TIU", "TKP", "SKB"].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                setFilterSubtest(code);
                setIdx(0);
              }}
              className={`min-h-[44px] px-3 rounded-lg text-xs font-bold transition-colors ${
                filterSubtest === code
                  ? "bg-[#117560] text-white"
                  : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA]"
              }`}
            >
              {code === "ALL" ? "Semua Subtes" : code}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 text-center space-y-3">
          <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
            {queueFilter === "DUE"
              ? "Antrean Jatuh Tempo hari ini sudah beres semua!"
              : `Tidak ada soal salah/bookmark pada subtes ${filterSubtest}.`}
          </p>
          {queueFilter === "DUE" && (
            <button
              type="button"
              onClick={() => {
                setQueueFilter("ALL");
                setIdx(0);
              }}
              className="min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs font-bold"
            >
              Lihat Semua Soal Terjadwal ({questions.length})
            </button>
          )}
        </div>
      ) : (
        current && (
          <article className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5E3DB] dark:border-[#25302C]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold">
                  {current.subtestCode}: {current.topicName}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    current.origin === "WRONG"
                      ? "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
                      : "bg-[#FEF3C7] dark:bg-amber-950/50 text-[#92400E] dark:text-[#FACC15]"
                  }`}
                >
                  {current.origin === "WRONG" ? "Pernah Salah / < 5" : "Dari Bookmark"}
                </span>
                {currentSrs && (() => {
                  const badge = formatDueBadge(currentSrs);
                  return (
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${badge.cls}`}>
                      {badge.label}
                    </span>
                  );
                })()}
              </div>
              <span className="text-xs font-bold tabular-nums text-[#3B4A45] dark:text-[#9FB2AA]">
                Soal {safeIdx + 1} / {filtered.length}
              </span>
            </div>

            <QuestionStem
              content={current.content}
              textClassName="text-sm sm:text-base font-semibold leading-relaxed whitespace-pre-line"
            />

            {(() => {
              const visualOpts = canRenderVisualOptions(current.content, current.options);
              if (visualOpts) {
                return (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                    {current.options.map((opt, oIdx) => {
                      const isPicked = pickedId === opt.id;
                      const isBest = opt.scoreWeight === 5;
                      let cls =
                        "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-[#117560]";
                      let tone: "default" | "selected" | "correct" | "wrong" = "default";
                      if (pickedId) {
                        if (isBest) {
                          cls = "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 ring-1 ring-[#15803D]";
                          tone = "correct";
                        } else if (isPicked) {
                          cls = "border-[#B91C1C] bg-[#FEE2E2] dark:bg-red-950/50 ring-1 ring-[#B91C1C]";
                          tone = "wrong";
                        }
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={Boolean(pickedId)}
                          aria-label={`Opsi ${opt.label}: ${opt.content}`}
                          onClick={() => void handleAnswer(current, opt.id)}
                          className={`p-2.5 rounded-xl border transition-all ${cls}`}
                        >
                          <VisualOptionContent
                            cell={visualOpts.cells[oIdx]}
                            label={opt.label}
                            caption={visualOpts.showCaption ? opt.content : undefined}
                            badge={
                              pickedId ? (
                                <span className="text-[10px] font-bold tabular-nums">+{opt.scoreWeight}</span>
                              ) : undefined
                            }
                            tone={tone}
                          />
                        </button>
                      );
                    })}
                  </div>
                );
              }
              return (
                <div className="space-y-2.5">
                  {current.options.map((opt) => {
                    const isPicked = pickedId === opt.id;
                    const isBest = opt.scoreWeight === 5;
                    let cls =
                      "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-[#117560]";
                    if (pickedId) {
                      if (isBest) {
                        cls =
                          "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 text-[#14532D] dark:text-[#4ADE80] font-semibold";
                      } else if (isPicked) {
                        cls =
                          "border-[#B91C1C] bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]";
                      }
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(pickedId)}
                        onClick={() => void handleAnswer(current, opt.id)}
                        className={`w-full text-left min-h-[48px] px-4 py-3 rounded-xl border text-sm flex items-center justify-between gap-3 transition-colors ${cls}`}
                      >
                        <span>
                          <strong className="mr-2">{opt.label}.</strong>
                          {opt.content}
                        </span>
                        {pickedId && (
                          <span className="text-xs font-bold shrink-0 tabular-nums">
                            +{opt.scoreWeight}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })()}

            {pickedId && (
              <div className="space-y-3">
                {currentSrs?.intervalLabel && (
                  <div
                    role="status"
                    className={`rounded-xl px-4 py-3 border text-xs font-bold flex flex-wrap items-center justify-between gap-2 ${
                      currentSrs.isDue
                        ? "bg-[#FEF2F2] dark:bg-red-950/40 border-red-200 dark:border-red-900 text-[#991B1B] dark:text-[#F87171]"
                        : "bg-[#DCFCE7] dark:bg-green-950/40 border-green-300 dark:border-green-800 text-[#14532D] dark:text-[#4ADE80]"
                    }`}
                  >
                    <span>
                      SRS: {currentSrs.intervalLabel}
                    </span>
                    <span className="font-mono tabular-nums opacity-85">
                      {savingSrsId === current.id
                        ? "Menyimpan jadwal..."
                        : `Streak benar: ${currentSrs.consecutiveCorrect}x`}
                    </span>
                  </div>
                )}

                <div className="rounded-xl bg-[#EBF3EF] dark:bg-[#172420]/70 border border-[#E4F5EF] dark:border-[#2A423A] p-4 space-y-1.5 text-sm leading-relaxed">
                  <p className="font-bold text-[#0F6855] dark:text-[#5EEAD4]">
                    Pembahasan Resmi ({current.sourceNote})
                  </p>
                  <p className="text-[#24322D] dark:text-slate-200 whitespace-pre-line">
                    {current.explanation}
                  </p>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
                className="min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-sm font-semibold disabled:opacity-40"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                disabled={safeIdx >= filtered.length - 1}
                onClick={() => setIdx((i) => Math.min(filtered.length - 1, i + 1))}
                className="min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-sm font-semibold disabled:opacity-40"
              >
                Soal Berikutnya
              </button>
            </div>
          </article>
        )
      )}
    </div>
  );
}
