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
        <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-block px-3 py-0.5 rounded-lg bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold">
              KUIS HARIAN • {quizDateLabel}
            </span>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#101A17] dark:text-[#F2F7F4]">
              Tantangan 5 Soal Hari Ini (2 TWK, 2 TIU, 1 TKP)
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
              Selesaikan 5 soal singkat setiap hari untuk menjaga Streak belajarmu tetap menyala!
            </p>
          </div>
          {completedAttempt && (
            <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] px-5 py-3 text-center shrink-0 space-y-2">
              <div>
                <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">Skor Hari Ini</p>
                <p className="font-editorial text-3xl font-semibold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums">
                  {completedAttempt.score} / {completedAttempt.maxScore}
                </p>
                <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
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
                className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#117560] text-white text-xs font-extrabold inline-flex items-center justify-center tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold">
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
                            "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-[#117560]";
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
                            cls = "border-[#117560] bg-[#EBF3EF] dark:bg-[#172420] ring-2 ring-[#117560]";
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
                          "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-[#117560]";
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
                            "border-[#117560] bg-[#EBF3EF] dark:bg-[#172420] ring-1 ring-[#117560] font-semibold";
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
                  <div className="rounded-xl bg-[#EBF3EF] dark:bg-[#172420]/70 border border-[#E4F5EF] dark:border-[#2A423A] p-3.5 text-xs sm:text-sm leading-relaxed text-[#24322D] dark:text-slate-200">
                    <strong className="text-[#0F6855] dark:text-[#5EEAD4]">Pembahasan: </strong>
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
          <div className="flex items-center justify-between gap-3 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4">
            <span className="text-xs sm:text-sm font-semibold text-[#3B4A45] dark:text-[#9FB2AA] tabular-nums">
              Terjawab: {answeredCount} / {questions.length} soal
            </span>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              className="min-h-[46px] px-6 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] disabled:opacity-60 text-white text-sm font-bold transition-colors"
            >
              {submitting ? "Menilai Jawaban..." : "Kumpulkan Kuis Harian"}
            </button>
          </div>
        )}
      </div>

      {/* Right Column: Today's Daily Leaderboard */}
      <aside className="lg:col-span-4 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
        <div>
          <h3 className="font-extrabold text-base">Papan Skor Hari Ini</h3>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
            Peserta dengan skor Kuis Harian tertinggi pada {quizDateLabel}.
          </p>
        </div>

        {todayRanking.length === 0 ? (
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] p-4 rounded-xl bg-[#F3F2EC] dark:bg-[#0C100F] text-center">
            Jadilah peserta pertama yang menyelesaikan Kuis Harian hari ini!
          </p>
        ) : (
          <ol className="space-y-2">
            {todayRanking.map((row) => (
              <li
                key={`${row.rank}-${row.name}`}
                className={`p-3 rounded-xl border flex items-center justify-between gap-2 text-xs sm:text-sm ${
                  row.isMe
                    ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560]"
                    : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                    {row.rank}
                  </span>
                  <span className="font-bold truncate">
                    {row.name} {row.isMe && "(Kamu)"}
                  </span>
                </div>
                <span className="font-extrabold tabular-nums text-[#117560] dark:text-[#5EEAD4] shrink-0">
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
