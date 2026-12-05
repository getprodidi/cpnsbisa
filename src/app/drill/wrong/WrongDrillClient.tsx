"use client";

import React, { useEffect, useState } from "react";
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
  options: Array<{
    id: string;
    label: string;
    content: string;
    scoreWeight: number;
  }>;
}

export function WrongDrillClient({ questions }: { questions: WrongDrillQuestion[] }) {
  const [idx, setIdx] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, string>>({});
  const [filterSubtest, setFilterSubtest] = useState<string>("ALL");

  const filtered =
    filterSubtest === "ALL"
      ? questions
      : questions.filter((q) => q.subtestCode === filterSubtest);

  const safeIdx = Math.min(idx, Math.max(0, filtered.length - 1));
  const current = filtered[safeIdx];
  const pickedId = current ? selectedMap[current.id] : undefined;

  const answeredCount = filtered.filter((q) => Boolean(selectedMap[q.id])).length;
  const perfectCount = filtered.filter((q) => {
    const sel = selectedMap[q.id];
    if (!sel) return false;
    const opt = q.options.find((o) => o.id === sel);
    return opt?.scoreWeight === 5;
  }).length;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!current) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toUpperCase();
      if (["A", "B", "C", "D", "E"].includes(key) && !selectedMap[current.id]) {
        const opt = current.options.find((o) => o.label === key);
        if (opt) setSelectedMap((p) => ({ ...p, [current.id]: opt.id }));
      } else if (e.key === "ArrowRight" && safeIdx < filtered.length - 1) {
        setIdx(safeIdx + 1);
      } else if (e.key === "ArrowLeft" && safeIdx > 0) {
        setIdx(safeIdx - 1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current, filtered.length, safeIdx, selectedMap]);

  if (questions.length === 0) {
    return (
      <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-8 text-center space-y-4">
        <h2 className="text-xl font-extrabold">Belum Ada Soal Salah atau Bookmark</h2>
        <p className="text-sm text-[#49605a] dark:text-[#95ADA5] max-w-md mx-auto">
          Kerjakan minimal 1 paket Tryout SKD/SKB atau simpan soal penting ke Bookmark terlebih
          dahulu agar Smart Drill bisa menyusun latihan khusus untukmu.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/tryouts/skd"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0A5042] text-white text-sm font-semibold"
          >
            Mulai Tryout SKD
          </Link>
          <Link
            href="/tryouts/skb"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg border border-[#DDE6E0] dark:border-[#223630] text-sm font-semibold"
          >
            Latihan SKB Formasi
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-4xl">
      {/* Top Stats + Filter */}
      <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-lg font-extrabold">Smart Review Drill (Soal Salah &amp; Bookmark)</h2>
          <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">
            Terjawab sesi ini: <strong className="tabular-nums">{answeredCount}/{filtered.length}</strong> •
            Poin Penuh (+5): <strong className="tabular-nums text-[#15803D] dark:text-[#4ADE80]">{perfectCount}</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["ALL", "TWK", "TIU", "TKP", "SKB"].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                setFilterSubtest(code);
                setIdx(0);
              }}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-bold transition-colors ${
                filterSubtest === code
                  ? "bg-[#117560] text-white"
                  : "bg-[#F5F8F6] dark:bg-[#182723] text-[#49605a] dark:text-[#95ADA5]"
              }`}
            >
              {code === "ALL" ? `Semua (${questions.length})` : code}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-6 text-center text-sm">
          Tidak ada soal salah/bookmark pada subtes <strong>{filterSubtest}</strong>.
        </div>
      ) : (
        current && (
          <article className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DDE6E0] dark:border-[#223630]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4] text-xs font-bold">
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
              </div>
              <span className="text-xs font-bold tabular-nums text-[#49605a] dark:text-[#95ADA5]">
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
                        "border-[#DDE6E0] dark:border-[#223630] bg-[#F8FAF9] dark:bg-[#08110F] hover:border-[#117560]";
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
                          onClick={() => setSelectedMap((p) => ({ ...p, [current.id]: opt.id }))}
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
                      "border-[#DDE6E0] dark:border-[#223630] bg-[#F8FAF9] dark:bg-[#08110F] hover:border-[#117560]";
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
                        onClick={() => setSelectedMap((p) => ({ ...p, [current.id]: opt.id }))}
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
              <div className="rounded-xl bg-[#E6F4F0] dark:bg-[#102b25]/70 border border-[#E4F5EF] dark:border-[#153830] p-4 space-y-1.5 text-sm leading-relaxed">
                <p className="font-bold text-[#0A5042] dark:text-[#5EEAD4]">
                  Pembahasan Resmi ({current.sourceNote})
                </p>
                <p className="text-[#182723] dark:text-slate-200 whitespace-pre-line">
                  {current.explanation}
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-[#DDE6E0] dark:border-[#223630] flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
                className="min-h-[44px] px-4 rounded-lg border border-[#DDE6E0] dark:border-[#223630] text-sm font-semibold disabled:opacity-40"
              >
                ← Sebelumnya
              </button>
              <button
                type="button"
                disabled={safeIdx >= filtered.length - 1}
                onClick={() => setIdx((i) => Math.min(filtered.length - 1, i + 1))}
                className="min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0A5042] text-white text-sm font-semibold disabled:opacity-40"
              >
                Soal Berikutnya →
              </button>
            </div>
          </article>
        )
      )}
    </div>
  );
}
