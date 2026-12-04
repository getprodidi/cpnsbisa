"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShareChallengeButton } from "@/components/ShareChallengeButton";
import { AiQuestionHelper } from "@/components/AiQuestionHelper";
import { canRenderVisualOptions, QuestionStem, VisualOptionContent } from "@/components/FiguralDisplay";

export interface DailyQuestionView {
  id: string;
  subtestCode: string;
  topicName: string;
  sourceNote: string;
  content: string;
  explanation?: string;
  options: Array<{
    id: string;
    label: string;
    content: string;
    scoreWeight?: number;
  }>;
}

export interface DailyLeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  maxScore: number;
  correctCount: number;
  isMe: boolean;
}

interface DailyQuizClientProps {
  quizDateLabel: string;
  questions: DailyQuestionView[];
  completedAttempt: {
    score: number;
    maxScore: number;
    correctCount: number;
    answers: Record<string, string | null>;
  } | null;
  todayRanking: DailyLeaderboardEntry[];
}

export function DailyQuizClient({
  quizDateLabel,
  questions,
  completedAttempt,
  todayRanking,
}: DailyQuizClientProps) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;

  async function handleSubmit() {
    if (answeredCount < questions.length) {
      setError(`Jawab semua ${questions.length} soal dulu sebelum submit (${answeredCount}/${questions.length}).`);
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/daily", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan Kuis Harian.");
        return;
      }
      router.refresh();
    } catch {
      setError("Koneksi terganggu. Coba klik submit lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 space-y-5">
        {/* Header Card */}
        <section className="rounded-2xl bg-[#121728] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#D9FA4D] text-[#111318] text-xs font-extrabold">
              KUIS HARIAN • {quizDateLabel}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              Tantangan 5 Soal Hari Ini (2 TWK, 2 TIU, 1 TKP)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Selesaikan 5 soal singkat setiap hari untuk menjaga Streak belajarmu tetap menyala!
            </p>
          </div>
          {completedAttempt && (
            <div className="rounded-2xl bg-white/10 px-5 py-3 text-center shrink-0 space-y-2">
              <div>
                <p className="text-xs text-slate-300">Skor Hari Ini</p>
                <p className="text-3xl font-extrabold text-[#D9FA4D] tabular-nums">
                  {completedAttempt.score} / {completedAttempt.maxScore}
                </p>
                <p className="text-[11px] text-slate-300">
                  Poin Penuh: {completedAttempt.correctCount}/{questions.length}
                </p>
              </div>
              <ShareChallengeButton
                compact
                title="Tantangan Kuis Harian CPNSbisa!"
                message={`Skor Kuis Harian CPNS aku hari ini (${quizDateLabel}) ${completedAttempt.score}/${completedAttempt.maxScore} di CPNSbisa! Berani kalahin skor aku?`}
                url="https://cpnsbisa.web.id/daily"
              />
            </div>
          )}
        </section>

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-[#FEE2E2] dark:bg-red-950/50 border border-red-300 dark:border-red-800 text-sm font-semibold text-[#B91C1C] dark:text-[#F87171]"
          >
            {error}
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const pickedId = completedAttempt
              ? completedAttempt.answers[q.id] ?? null
              : answers[q.id] ?? null;

            return (
              <article
                key={q.id}
                className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#1D5CE5] text-white text-xs font-extrabold inline-flex items-center justify-center tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] text-xs font-bold">
                      {q.subtestCode}: {q.topicName}
                    </span>
                  </div>
                </div>

                <QuestionStem
                  content={q.content}
                  textClassName="text-sm sm:text-base font-semibold leading-relaxed whitespace-pre-line"
                />

                {(() => {
                  const visualOpts = canRenderVisualOptions(q.content, q.options);
                  if (visualOpts) {
                    return (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                        {q.options.map((opt, oIdx) => {
                          const isPicked = pickedId === opt.id;
                          let cls =
                            "border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#0B1120] hover:border-[#1D5CE5]";
                          let tone: "default" | "selected" | "correct" | "wrong" = "default";
                          if (completedAttempt) {
                            const isBest = opt.scoreWeight === 5;
                            if (isBest) {
                              cls = "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 ring-1 ring-[#15803D]";
                              tone = "correct";
                            } else if (isPicked) {
                              cls = "border-[#B91C1C] bg-[#FEE2E2] dark:bg-red-950/50 ring-1 ring-[#B91C1C]";
                              tone = "wrong";
                            }
                          } else if (isPicked) {
                            cls = "border-[#1D5CE5] bg-[#E8F1FD] dark:bg-[#172554] ring-2 ring-[#1D5CE5]";
                            tone = "selected";
                          }
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={Boolean(completedAttempt)}
                              aria-label={`Opsi ${opt.label}: ${opt.content}`}
                              onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt.id }))}
                              className={`p-2.5 rounded-xl border transition-all ${cls}`}
                            >
                              <VisualOptionContent
                                cell={visualOpts.cells[oIdx]}
                                label={opt.label}
                                caption={visualOpts.showCaption ? opt.content : undefined}
                                badge={
                                  completedAttempt && typeof opt.scoreWeight === "number" ? (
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
                    <div className="space-y-2">
                      {q.options.map((opt) => {
                        const isPicked = pickedId === opt.id;
                        let cls =
                          "border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#0B1120] hover:border-[#1D5CE5]";
                        if (completedAttempt) {
                          const isBest = opt.scoreWeight === 5;
                          if (isBest) {
                            cls =
                              "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 text-[#14532D] dark:text-[#4ADE80] font-semibold";
                          } else if (isPicked) {
                            cls =
                              "border-[#B91C1C] bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]";
                          }
                        } else if (isPicked) {
                          cls =
                            "border-[#1D5CE5] bg-[#E8F1FD] dark:bg-[#172554] ring-1 ring-[#1D5CE5] font-semibold";
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={Boolean(completedAttempt)}
                            onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt.id }))}
                            className={`w-full text-left min-h-[46px] px-4 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-3 transition-colors ${cls}`}
                          >
                            <span>
                              <strong className="mr-1.5">{opt.label}.</strong>
                              {opt.content}
                            </span>
                            {completedAttempt && typeof opt.scoreWeight === "number" && (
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

                {completedAttempt && q.explanation && (
                  <div className="rounded-xl bg-[#EEF4FF] dark:bg-[#172554]/70 border border-[#C7DCFC] dark:border-[#263E7A] p-3.5 text-xs sm:text-sm leading-relaxed text-[#1E293B] dark:text-slate-200">
                    <strong className="text-[#174AC0] dark:text-[#93C5FD]">Pembahasan: </strong>
                    {q.explanation}
                  </div>
                )}

                {completedAttempt && (
                  <AiQuestionHelper
                    questionId={q.id}
                    mode="explain"
                    selectedOptionId={pickedId}
                  />
                )}
              </article>
            );
          })}
        </div>

        {!completedAttempt && (
          <div className="flex items-center justify-between gap-3 bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-4">
            <span className="text-xs sm:text-sm font-semibold text-[#475569] dark:text-[#94A3B8] tabular-nums">
              Terjawab: {answeredCount} / {questions.length} soal
            </span>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              className="min-h-[46px] px-6 rounded-xl bg-[#1D5CE5] hover:bg-[#174AC0] disabled:opacity-60 text-white text-sm font-bold transition-colors"
            >
              {submitting ? "Menilai Jawaban..." : "Kumpulkan Kuis Harian"}
            </button>
          </div>
        )}
      </div>

      {/* Right Column: Today's Daily Leaderboard */}
      <aside className="lg:col-span-4 bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-4">
        <div>
          <h3 className="font-extrabold text-base">Papan Skor Hari Ini</h3>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
            Peserta dengan skor Kuis Harian tertinggi pada {quizDateLabel}.
          </p>
        </div>

        {todayRanking.length === 0 ? (
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1120] text-center">
            Jadilah peserta pertama yang menyelesaikan Kuis Harian hari ini!
          </p>
        ) : (
          <ol className="space-y-2">
            {todayRanking.map((row) => (
              <li
                key={`${row.rank}-${row.name}`}
                className={`p-3 rounded-xl border flex items-center justify-between gap-2 text-xs sm:text-sm ${
                  row.isMe
                    ? "bg-[#E8F1FD] dark:bg-[#172554] border-[#1D5CE5]"
                    : "bg-[#F8FAFC] dark:bg-[#0B1120] border-[#DCE4F0] dark:border-[#263348]"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-[#121728] dark:bg-[#D9FA4D] text-white dark:text-[#111318] text-xs font-extrabold inline-flex items-center justify-center shrink-0 tabular-nums">
                    {row.rank}
                  </span>
                  <span className="font-bold truncate">
                    {row.name} {row.isMe && "(Kamu)"}
                  </span>
                </div>
                <span className="font-extrabold tabular-nums text-[#1D5CE5] dark:text-[#93B4FF] shrink-0">
                  {row.score}/{row.maxScore}
                </span>
              </li>
            ))}
          </ol>
        )}
      </aside>
    </div>
  );
}
