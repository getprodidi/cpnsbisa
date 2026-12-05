"use client";

import React, { useEffect, useState } from "react";
import { ShareChallengeButton } from "@/components/ShareChallengeButton";
import { AiQuestionHelper } from "@/components/AiQuestionHelper";
import { canRenderVisualOptions, QuestionStem, VisualOptionContent } from "@/components/FiguralDisplay";
import { OdometerStepper } from "@/components/UiMoments";

export interface DrillTopicOption {
  id: string;
  name: string;
  subtestCode: string;
  questionCount: number;
}

interface DrillQuestion {
  id: string;
  subtestCode: string;
  topicName: string;
  sourceNote: string | null;
  content: string;
  explanation: string;
  options: Array<{
    id: string;
    label: string;
    content: string;
    scoreWeight: number;
  }>;
}

export function CustomDrillClient({
  topics,
  initialSubtest = "ALL",
  initialTopicId,
  initialTimerMin = 0,
  initialCount = 10,
}: {
  topics: DrillTopicOption[];
  initialSubtest?: string;
  initialTopicId?: string;
  initialTimerMin?: number;
  initialCount?: number;
}) {
  const [subtest, setSubtest] = useState<string>(initialSubtest);
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>(
    initialTopicId ? [initialTopicId] : []
  );
  const [count, setCount] = useState<number>(initialCount);
  const [timerMin, setTimerMin] = useState<number>(initialTimerMin);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<DrillQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [startedAt, setStartedAt] = useState<number>(0);

  const visibleTopics =
    subtest === "ALL" ? topics : topics.filter((t) => t.subtestCode === subtest);

  const toggleTopic = (id: string) => {
    setSelectedTopicIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleStart = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/drill/custom", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subtestCode: subtest === "ALL" ? null : subtest,
          topicIds: selectedTopicIds,
          count,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal memuat soal latihan.");
        return;
      }
      setQuestions(data.questions || []);
      setAnswers({});
      setSubmitted(false);
      setStartedAt(Date.now());
      setSecondsLeft(timerMin > 0 ? timerMin * 60 : null);
    } catch {
      setError("Koneksi bermasalah saat menyiapkan soal.");
    } finally {
      setLoading(false);
    }
  };

  const finishDrill = async () => {
    if (submitted) return;
    setSubmitted(true);
    const elapsedMin = Math.max(1, Math.round((Date.now() - startedAt) / 60000));
    try {
      await fetch("/api/drill/custom", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answeredCount: Object.keys(answers).length || questions.length,
          minutesStudied: elapsedMin,
        }),
      });
    } catch {
      // non-fatal
    }
  };

  useEffect(() => {
    if (secondsLeft === null || submitted || questions.length === 0) return;
    if (secondsLeft <= 0) {
      finishDrill();
      return;
    }
    const id = setTimeout(() => setSecondsLeft((s) => (s !== null ? s - 1 : null)), 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, submitted, questions.length]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  // Compute score on submit
  let score = 0;
  let fullPoints = 0;
  if (submitted) {
    for (const q of questions) {
      const picked = answers[q.id];
      const opt = q.options.find((o) => o.id === picked);
      const w = opt?.scoreWeight ?? 0;
      score += w;
      if (w === 5) fullPoints += 1;
    }
  }
  const maxScore = questions.length * 5;

  // STEP 1: Builder View
  if (questions.length === 0) {
    return (
      <div className="max-w-4xl space-y-6">
        <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] p-6 space-y-2">
          <span className="inline-block px-3 py-0.5 rounded-lg bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold">
            LATIHAN CUSTOM • PILIH TOPIK SENDIRI
          </span>
          <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#101A17] dark:text-[#F2F7F4]">
            Rancang Sesi Latihan Cepat Sesuai Topik Lemahmu
          </h2>
          <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            Pilih subtes, topik spesifik, jumlah soal (5 sampai 30), dan timer opsional langsung
            dari bank soal aktif. Tersedia juga bantuan Hint AI bertahap jika menemui soal
            sulit.
          </p>
        </section>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 text-sm font-semibold text-rose-700 dark:text-rose-300">
            {error}
          </div>
        )}

        <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-6">
          {/* 1. Subtest */}
          <div className="space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#3B4A45] dark:text-[#9FB2AA]">
              1. Pilih Subtes
            </p>
            <div className="flex flex-wrap gap-2">
              {["ALL", "TWK", "TIU", "TKP", "SKB"].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setSubtest(code);
                    setSelectedTopicIds([]);
                  }}
                  className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
                    subtest === code
                      ? "bg-[#117560] text-white border-[#117560]"
                      : "bg-[#FAF9F5] dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                  }`}
                >
                  {code === "ALL" ? "Semua Subtes" : code}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Topics compact selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#3B4A45] dark:text-[#9FB2AA]">
                2. Filter Topik Spesifik (Opsional)
              </p>
              {selectedTopicIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedTopicIds([])}
                  className="inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline"
                >
                  Reset pilihan ({selectedTopicIds.length})
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <div className="flex-1 sm:max-w-md">
                <label htmlFor="drill-topic-select" className="sr-only">
                  Pilih Topik Spesifik
                </label>
                <select
                  id="drill-topic-select"
                  value=""
                  onChange={(e) => {
                    const id = e.target.value;
                    if (id && !selectedTopicIds.includes(id)) {
                      toggleTopic(id);
                    }
                  }}
                  className="w-full min-h-[44px] pl-3.5 pr-9 rounded-xl text-sm font-semibold bg-[#FAF9F5] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4] focus-visible:border-[#117560] cursor-pointer"
                >
                  <option value="">
                    {selectedTopicIds.length === 0
                      ? `Semua Topik (${visibleTopics.length} topik tersedia, klik untuk pilih)`
                      : `+ Tambah topik lain (${selectedTopicIds.length} dipilih)`}
                  </option>
                  {visibleTopics
                    .filter((t) => !selectedTopicIds.includes(t.id))
                    .map((t) => (
                      <option key={t.id} value={t.id}>
                        [{t.subtestCode}] {t.name} ({t.questionCount} soal)
                      </option>
                    ))}
                </select>
              </div>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                Kosongkan untuk acak semua topik {subtest === "ALL" ? "" : subtest}.
              </p>
            </div>

            {selectedTopicIds.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {selectedTopicIds.map((id) => {
                  const t = topics.find((item) => item.id === id);
                  if (!t) return null;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTopic(t.id)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
                      title="Klik untuk hapus topik"
                    >
                      <span className="opacity-70">[{t.subtestCode}]</span>
                      <span>{t.name}</span>
                      <span className="ml-0.5 text-sm leading-none">×</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. Count & Timer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#3B4A45] dark:text-[#9FB2AA]">
                3. Jumlah Soal (5 sampai 30)
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <OdometerStepper
                  id="drill-question-count"
                  label="Jumlah soal latihan"
                  value={count}
                  min={5}
                  max={30}
                  step={1}
                  unit="soal"
                  onChange={setCount}
                />
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih cepat jumlah soal">
                  {[5, 10, 20, 30].map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={count === n}
                      onClick={() => setCount(n)}
                      className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold border tabular-nums transition-colors ${
                        count === n
                          ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-transparent"
                          : "bg-[#FAF9F5] dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#3B4A45] dark:text-[#9FB2AA]">
                4. Batas Waktu (Opsional)
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { min: 0, label: "Santai (Tanpa Timer)" },
                  { min: 10, label: "10 Menit" },
                  { min: 20, label: "20 Menit" },
                  { min: 30, label: "30 Menit" },
                ].map((opt) => (
                  <button
                    key={opt.min}
                    type="button"
                    onClick={() => setTimerMin(opt.min)}
                    className={`min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border transition-colors ${
                      timerMin === opt.min
                        ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-transparent"
                        : "bg-[#FAF9F5] dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleStart}
              disabled={loading}
              className="w-full sm:w-auto min-h-[48px] px-7 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
            >
              {loading ? "Menyiapkan Soal..." : `Mulai Latihan Custom (${count} Soal)`}
            </button>
          </div>
        </section>
      </div>
    );
  }

  // STEP 2: Active Drill / Results View
  return (
    <div className="max-w-4xl space-y-5">
      <div className="sticky top-2 z-20 rounded-2xl bg-white/95 dark:bg-[#131917]/95 backdrop-blur-sm border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div>
          <p className="text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
            LATIHAN CUSTOM • {subtest === "ALL" ? "CAMPURAN" : subtest}
          </p>
          <p className="text-sm sm:text-base font-extrabold tabular-nums">
            Terjawab {Object.keys(answers).length} / {questions.length} soal
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {secondsLeft !== null && !submitted && (
            <span className="px-3 py-1.5 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] font-mono text-sm font-bold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums">
              {formatTimer(secondsLeft)}
            </span>
          )}
          {!submitted ? (
            <button
              type="button"
              onClick={finishDrill}
              className="min-h-[40px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-semibold transition-colors"
            >
              Selesai &amp; Lihat Pembahasan
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setQuestions([]);
                setSubmitted(false);
                setAnswers({});
              }}
              className="min-h-[40px] px-4 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] hover:bg-[#E5E3DB] dark:hover:bg-[#25302C] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] text-xs sm:text-sm font-semibold transition-colors"
            >
              Buat Sesi Baru
            </button>
          )}
        </div>
      </div>

      {submitted && (
        <section className="rounded-2xl bg-[#DCFCE7] dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase text-emerald-800 dark:text-emerald-300">
              Latihan Custom Selesai • Streak Harian Tercatat
            </p>
            <h3 className="text-2xl font-extrabold text-[#101A17] dark:text-white tabular-nums mt-0.5">
              Skor: {score} / {maxScore} ({fullPoints} dari {questions.length} poin penuh)
            </h3>
          </div>
          <ShareChallengeButton
            title="Skor Latihan Custom CPNSbisa!"
            message={`Baru kelar latihan custom ${questions.length} soal CPNS di CPNSbisa! Skor aku ${score}/${maxScore} (${fullPoints}/${questions.length} poin penuh). Berani coba kalahin?`}
            url="https://cpnsbisa.web.id/drill/custom"
          />
        </section>
      )}

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const pickedId = answers[q.id];
          return (
            <article
              key={q.id}
              className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4"
            >
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#117560] text-white text-xs font-extrabold inline-flex items-center justify-center tabular-nums">
                  {idx + 1}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold">
                  {q.subtestCode}: {q.topicName}
                </span>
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
                        if (submitted) {
                          if (opt.scoreWeight === 5) {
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
                            disabled={submitted}
                            aria-label={`Opsi ${opt.label}: ${opt.content}`}
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                            className={`p-2.5 rounded-xl border transition-all ${cls}`}
                          >
                            <VisualOptionContent
                              cell={visualOpts.cells[oIdx]}
                              label={opt.label}
                              caption={visualOpts.showCaption ? opt.content : undefined}
                              badge={
                                submitted ? (
                                  <span className="text-[10px] font-extrabold tabular-nums">
                                    +{opt.scoreWeight}
                                  </span>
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
                      if (submitted) {
                        if (opt.scoreWeight === 5) {
                          cls =
                            "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 text-[#14532D] dark:text-[#4ADE80] font-semibold";
                        } else if (isPicked) {
                          cls =
                            "border-[#B91C1C] bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]";
                        }
                      } else if (isPicked) {
                        cls =
                          "border-[#117560] bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-white font-semibold";
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                          className={`w-full text-left p-3.5 rounded-xl border text-sm transition-colors flex items-start justify-between gap-3 ${cls}`}
                        >
                          <span>
                            <strong className="mr-2">{opt.label}.</strong>
                            {opt.content}
                          </span>
                          {submitted && (
                            <span className="text-xs font-extrabold shrink-0 tabular-nums">
                              +{opt.scoreWeight}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                );
              })()}

              {submitted && q.explanation && (
                <div className="rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] p-4 text-xs sm:text-sm leading-relaxed space-y-1">
                  <p className="font-extrabold text-[#117560] dark:text-[#5EEAD4]">Pembahasan:</p>
                  <p className="text-[#24322D] dark:text-slate-200 whitespace-pre-line">
                    {q.explanation}
                  </p>
                </div>
              )}

              <AiQuestionHelper
                key={`${q.id}-${submitted ? "explain" : "hint"}`}
                questionId={q.id}
                mode={submitted ? "explain" : "hint"}
                selectedOptionId={pickedId ?? null}
              />
            </article>
          );
        })}
      </div>
    </div>
  );
}
