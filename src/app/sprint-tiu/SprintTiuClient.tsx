"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { EditorialCta } from "@/components/EditorialCta";
import {
  IconBook,
  IconCheckCircle,
  IconClock,
  IconDownload,
  IconExam,
  IconFlame,
  IconTrophy,
} from "@/components/Icons";
import {
  generateSprintQuestion,
  SPRINT_DECKS,
  type SprintDeckId,
  type SprintQuestion,
} from "@/lib/sprint-tiu";

type Phase = "idle" | "playing" | "paused" | "finished";

interface AnsweredRecord {
  question: SprintQuestion;
  chosenIndex: number;
  isCorrect: boolean;
  elapsedMs: number;
}

interface StoredRecord {
  bestScore: number;
  bestAccuracy: number;
  bestStreak: number;
  sessionsPlayed: number;
}

const STORAGE_KEY = "cpnsbisa_sprint_tiu_records_v1";
const OPTION_LABELS = ["A", "B", "C", "D"] as const;

interface SprintTiuClientProps {
  isLoggedIn: boolean;
  totalTiuBank: number;
}

export function SprintTiuClient({ isLoggedIn, totalTiuBank }: SprintTiuClientProps) {
  const [deck, setDeck] = useState<SprintDeckId>("campuran");
  const [durationSec, setDurationSec] = useState<60 | 90>(60);
  const [phase, setPhase] = useState<Phase>("idle");

  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [questionSeq, setQuestionSeq] = useState<number>(1);
  const [currentQuestion, setCurrentQuestion] = useState<SprintQuestion | null>(null);
  const [history, setHistory] = useState<AnsweredRecord[]>([]);
  const [lastFeedback, setLastFeedback] = useState<{
    isCorrect: boolean;
    trick: string;
    chosenIndex: number;
    correctIndex: number;
  } | null>(null);

  const [records, setRecords] = useState<Record<string, StoredRecord>>({});
  const [exportStatus, setExportStatus] = useState<string>("");

  const questionStartRef = useRef<number>(Date.now());
  const nextTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, StoredRecord>;
        if (parsed && typeof parsed === "object") {
          setRecords(parsed);
        }
      }
    } catch {
      // Ignore unavailable storage in private browsing contexts.
    }
  }, []);

  const persistSessionRecord = useCallback(
    (finalScore: number, finalAccuracy: number, finalMaxStreak: number, activeDeck: SprintDeckId) => {
      setRecords((prev) => {
        const existing = prev[activeDeck] ?? {
          bestScore: 0,
          bestAccuracy: 0,
          bestStreak: 0,
          sessionsPlayed: 0,
        };
        const updated: Record<string, StoredRecord> = {
          ...prev,
          [activeDeck]: {
            bestScore: Math.max(existing.bestScore, finalScore),
            bestAccuracy: Math.max(existing.bestAccuracy, finalAccuracy),
            bestStreak: Math.max(existing.bestStreak, finalMaxStreak),
            sessionsPlayed: existing.sessionsPlayed + 1,
          },
        };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage quota errors.
        }
        return updated;
      });
    },
    []
  );

  const finishSession = useCallback(
    (finalScore: number, finalHistory: AnsweredRecord[], finalMaxStreak: number, activeDeck: SprintDeckId) => {
      if (nextTimerRef.current) {
        clearTimeout(nextTimerRef.current);
        nextTimerRef.current = null;
      }
      setPhase("finished");
      const total = finalHistory.length;
      const correctCount = finalHistory.filter((item) => item.isCorrect).length;
      const acc = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      if (total > 0) {
        persistSessionRecord(finalScore, acc, finalMaxStreak, activeDeck);
      }
    },
    [persistSessionRecord]
  );

  useEffect(() => {
    if (phase !== "playing") return;
    if (timeLeft <= 0) {
      finishSession(score, history, maxStreak, deck);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, timeLeft, score, history, maxStreak, deck, finishSession]);

  useEffect(() => {
    return () => {
      if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
    };
  }, []);

  function startSprint() {
    if (nextTimerRef.current) {
      clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setHistory([]);
    setLastFeedback(null);
    setExportStatus("");
    setTimeLeft(durationSec);
    setQuestionSeq(1);
    setCurrentQuestion(generateSprintQuestion(deck, 1));
    questionStartRef.current = Date.now();
    setPhase("playing");
  }

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (phase !== "playing" || !currentQuestion || lastFeedback) return;
      const elapsedMs = Math.max(100, Date.now() - questionStartRef.current);
      const isCorrect = optionIndex === currentQuestion.correctIndex;
      const nextStreak = isCorrect ? streak + 1 : 0;
      const comboBonus = isCorrect && nextStreak >= 3 ? 5 : 0;
      const pointsEarned = isCorrect ? 10 + comboBonus : 0;

      setScore((s) => s + pointsEarned);
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      setHistory((prev) => [
        ...prev,
        { question: currentQuestion, chosenIndex: optionIndex, isCorrect, elapsedMs },
      ]);
      setLastFeedback({
        isCorrect,
        trick: currentQuestion.trick,
        chosenIndex: optionIndex,
        correctIndex: currentQuestion.correctIndex,
      });

      const delayMs = isCorrect ? 420 : 1200;
      nextTimerRef.current = setTimeout(() => {
        setLastFeedback(null);
        setQuestionSeq((prevSeq) => {
          const next = prevSeq + 1;
          setCurrentQuestion(generateSprintQuestion(deck, next));
          questionStartRef.current = Date.now();
          return next;
        });
      }, delayMs);
    },
    [phase, currentQuestion, lastFeedback, streak, deck]
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (phase === "paused" && e.key === "Escape") {
        setPhase("playing");
        return;
      }
      if (phase !== "playing") return;
      const key = e.key.toLowerCase();
      if (key === "escape" || key === "p") {
        setPhase("paused");
        return;
      }
      const map: Record<string, number> = {
        "1": 0,
        a: 0,
        "2": 1,
        b: 1,
        "3": 2,
        c: 2,
        "4": 3,
        d: 3,
      };
      if (key in map) {
        e.preventDefault();
        handleSelectOption(map[key]);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, handleSelectOption]);

  const summary = useMemo(() => {
    const total = history.length;
    const correct = history.filter((h) => h.isCorrect).length;
    const wrong = total - correct;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const avgSec =
      total > 0
        ? (history.reduce((acc, h) => acc + h.elapsedMs, 0) / total / 1000).toFixed(1)
        : "0.0";
    const wrongs = history.filter((h) => !h.isCorrect);
    return { total, correct, wrong, accuracy, avgSec, wrongs };
  }, [history]);

  const activeDeckMeta = SPRINT_DECKS.find((d) => d.id === deck) ?? SPRINT_DECKS[0];
  const currentBest = records[deck];

  function handleDownloadScoreCard() {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setExportStatus("Browser tidak mendukung ekspor kartu gambar.");
      return;
    }

    ctx.fillStyle = "#FAF9F5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#117560";
    ctx.fillRect(0, 0, canvas.width, 16);

    ctx.fillStyle = "#101A17";
    ctx.font = "800 44px system-ui, sans-serif";
    ctx.fillText("CPNSbisa!", 88, 120);

    ctx.fillStyle = "#0F6855";
    ctx.font = "600 28px system-ui, sans-serif";
    ctx.fillText(`Sprint TIU ${durationSec} Detik • ${activeDeckMeta.label}`, 88, 174);

    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#E5E3DB";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(88, 232, 904, 420, 32);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#525E59";
    ctx.font = "600 30px system-ui, sans-serif";
    ctx.fillText("SKOR SPRINT TIU", 148, 324);

    ctx.fillStyle = "#117560";
    ctx.font = "800 168px Georgia, serif";
    ctx.fillText(String(score), 144, 496);

    ctx.fillStyle = "#24322D";
    ctx.font = "700 32px system-ui, sans-serif";
    ctx.fillText(`${summary.correct} benar dari ${summary.total} soal (${summary.accuracy}%)`, 148, 586);

    const metrics = [
      { label: "Rata-rata", value: `${summary.avgSec} dtk/soal` },
      { label: "Combo Tertinggi", value: `${maxStreak} beruntun` },
      { label: "Durasi", value: `${durationSec} detik` },
    ];
    metrics.forEach((m, idx) => {
      const x = 88 + idx * 312;
      ctx.fillStyle = "#EBF3EF";
      ctx.beginPath();
      ctx.roundRect(x, 700, 280, 176, 24);
      ctx.fill();

      ctx.fillStyle = "#525E59";
      ctx.font = "600 24px system-ui, sans-serif";
      ctx.fillText(m.label, x + 28, 760);

      ctx.fillStyle = "#101A17";
      ctx.font = "800 34px system-ui, sans-serif";
      ctx.fillText(m.value, x + 28, 824);
    });

    ctx.fillStyle = "#101A17";
    ctx.beginPath();
    ctx.roundRect(88, 940, 904, 180, 28);
    ctx.fill();

    ctx.fillStyle = "#5EEAD4";
    ctx.font = "800 44px system-ui, sans-serif";
    ctx.fillText("Bisa kalahin skor ini dalam 60 detik?", 142, 1020);

    ctx.fillStyle = "#F2F7F4";
    ctx.font = "600 30px system-ui, sans-serif";
    ctx.fillText("Coba gratis tanpa login di cpnsbisa.web.id/sprint-tiu", 142, 1076);

    ctx.fillStyle = "#525E59";
    ctx.font = "600 24px system-ui, sans-serif";
    ctx.fillText("Seri Bedah TIU Bareng Mimin • CPNSbisa 2026", 88, 1254);

    const link = document.createElement("a");
    link.download = `sprint-tiu-${deck}-${score}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setExportStatus("Kartu skor PNG berhasil diunduh.");
  }

  return (
    <div className="space-y-6">
      {phase === "idle" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Primary Setup Column */}
          <section className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-6">
            <div className="space-y-1.5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
                Pilih Fokus Refleks TIU
              </h2>
              <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
                Latih kecepatan baca rumus kilat 3 sampai 5 detik per soal. Jawaban benar 3 kali beruntun
                memberi bonus +5 poin per soal.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Pilih topik Sprint TIU">
              {SPRINT_DECKS.map((item) => {
                const selected = deck === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setDeck(item.id)}
                    className={`text-left rounded-xl p-4 border transition-colors min-h-[44px] ${
                      selected
                        ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#7B8C84]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                        {item.label}
                      </span>
                      <span
                        className={`text-xs font-semibold tabular-nums px-2 py-0.5 rounded-md ${
                          selected
                            ? "bg-[#117560] text-white dark:bg-[#5EEAD4] dark:text-[#0C100F]"
                            : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#C5D3CD]"
                        }`}
                      >
                        ~{item.targetSec} dtk
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                      {item.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                  Durasi sesi:
                </span>
                {([60, 90] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setDurationSec(sec)}
                    aria-pressed={durationSec === sec}
                    className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold tabular-nums transition-colors ${
                      durationSec === sec
                        ? "bg-[#117560] text-white dark:bg-[#5EEAD4] dark:text-[#0C100F]"
                        : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#354540] dark:text-[#C5D3CD] border border-[#E5E3DB] dark:border-[#25302C]"
                    }`}
                  >
                    {sec} Detik
                  </button>
                ))}
              </div>

              <EditorialCta onClick={startSprint} variant="primary" size="lg" mobileFullWidth>
                Mulai Sprint {durationSec} Detik
              </EditorialCta>
            </div>
          </section>

          {/* Right Column: Personal Local Records + Shortcut Note */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="icon-squircle-emerald">
                  <IconTrophy className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    Rekor Pribadi ({activeDeckMeta.label})
                  </h3>
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                    Tersimpan lokal di browser ini
                  </p>
                </div>
              </div>

              {currentBest ? (
                <dl className="grid grid-cols-3 gap-2 pt-1">
                  <div className="rounded-xl bg-white dark:bg-[#131917] p-3 border border-[#CADED5] dark:border-[#28443C]">
                    <dt className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">Skor</dt>
                    <dd className="text-xl font-extrabold tabular-nums text-[#0F6855] dark:text-[#6EE0CC]">
                      {currentBest.bestScore}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#131917] p-3 border border-[#CADED5] dark:border-[#28443C]">
                    <dt className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">Akurasi</dt>
                    <dd className="text-xl font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                      {currentBest.bestAccuracy}%
                    </dd>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#131917] p-3 border border-[#CADED5] dark:border-[#28443C]">
                    <dt className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">Combo</dt>
                    <dd className="text-xl font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                      x{currentBest.bestStreak}
                    </dd>
                  </div>
                </dl>
              ) : (
                <p className="text-xs text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
                  Belum ada rekor tersimpan untuk mode ini. Selesaikan 1 sesi sprint untuk mencatat
                  skor terbaikmu.
                </p>
              )}
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-2.5">
              <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                Kontrol Cepat Keyboard
              </h3>
              <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Di laptop, kamu bisa tekan tombol <kbd className="px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] font-mono text-[11px]">A</kbd> sampai{" "}
                <kbd className="px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] font-mono text-[11px]">D</kbd> (atau{" "}
                <kbd className="px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] font-mono text-[11px]">1</kbd>-
                <kbd className="px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] font-mono text-[11px]">4</kbd>) untuk menjawab tanpa klik mouse, dan{" "}
                <kbd className="px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] font-mono text-[11px]">P</kbd> atau{" "}
                <kbd className="px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] font-mono text-[11px]">Esc</kbd> untuk jeda timer.
              </p>
              <div className="pt-1">
                <Link
                  href="/trik-tiu"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
                >
                  <IconBook className="w-4 h-4" />
                  <span>Pelajari 18 Cheat Sheet TIU dulu</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}

      {(phase === "playing" || phase === "paused") && currentQuestion && (
        <div className="max-w-3xl mx-auto space-y-5">
          {/* Active HUD */}
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-extrabold text-base tabular-nums border ${
                  timeLeft <= 10
                    ? "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800"
                    : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] border-[#CADED5] dark:border-[#28443C]"
                }`}
                aria-live="polite"
              >
                <IconClock className="w-5 h-5" />
                <span>{timeLeft} dtk</span>
              </div>

              <div>
                <div className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">Skor</div>
                <div className="text-lg font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                  {score}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">Combo</div>
                <div className="inline-flex items-center gap-1 text-lg font-extrabold tabular-nums text-[#0F6855] dark:text-[#6EE0CC]">
                  <IconFlame className="w-4 h-4" />
                  <span>x{streak}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPhase(phase === "paused" ? "playing" : "paused")}
                className="min-h-[44px] px-4 rounded-xl text-sm font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#7B8C84]"
              >
                {phase === "paused" ? "Lanjutkan" : "Jeda"}
              </button>
              <button
                type="button"
                onClick={() => finishSession(score, history, maxStreak, deck)}
                className="min-h-[44px] px-4 rounded-xl text-sm font-semibold bg-white dark:bg-[#131917] text-[#3B4A45] dark:text-[#C5D3CD] border border-[#E5E3DB] dark:border-[#25302C] hover:border-rose-400"
              >
                Akhiri
              </button>
            </div>
          </div>

          {phase === "paused" ? (
            <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-8 text-center space-y-4">
              <h2 className="font-editorial text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                Sprint Dijeda
              </h2>
              <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
                Timer berhenti di {timeLeft} detik. Tarik napas sebentar lalu lanjutkan saat siap.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <EditorialCta onClick={() => setPhase("playing")} variant="primary">
                  Lanjutkan Sprint
                </EditorialCta>
                <EditorialCta onClick={() => setPhase("idle")} variant="secondary" hideArrow>
                  Ganti Fokus Soal
                </EditorialCta>
              </div>
            </div>
          ) : (
            <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                <span>
                  Soal #{questionSeq} • {currentQuestion.badge}
                </span>
                <span className="tabular-nums">{history.length} terjawab</span>
              </div>

              <div className="space-y-2">
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug text-[#101A17] dark:text-[#F2F7F4]">
                  {currentQuestion.prompt}
                </h2>
                {currentQuestion.subPrompt && (
                  <p className="text-sm font-medium text-[#525E59] dark:text-[#9FB2AA]">
                    {currentQuestion.subPrompt}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((opt, idx) => {
                  let stateStyle =
                    "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] dark:hover:border-[#5EEAD4]";
                  if (lastFeedback) {
                    if (idx === lastFeedback.correctIndex) {
                      stateStyle =
                        "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 dark:border-emerald-400 text-emerald-900 dark:text-emerald-200";
                    } else if (idx === lastFeedback.chosenIndex && !lastFeedback.isCorrect) {
                      stateStyle =
                        "bg-rose-50 dark:bg-rose-950/40 border-rose-600 dark:border-rose-400 text-rose-900 dark:text-rose-200";
                    }
                  }

                  return (
                    <button
                      key={`${currentQuestion.id}-${idx}`}
                      type="button"
                      disabled={Boolean(lastFeedback)}
                      onClick={(e) => {
                        e.currentTarget.blur();
                        handleSelectOption(idx);
                      }}
                      className={`min-h-[56px] p-4 rounded-xl border-2 text-left flex items-center gap-3.5 transition-colors ${stateStyle}`}
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] font-bold text-sm flex items-center justify-center shrink-0">
                        {OPTION_LABELS[idx]}
                      </span>
                      <span className="text-sm sm:text-base font-semibold leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {lastFeedback && (
                <div
                  role="status"
                  className={`rounded-xl p-4 border text-sm ${
                    lastFeedback.isCorrect
                      ? "bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                      : "bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200"
                  }`}
                >
                  <p className="font-bold">
                    {lastFeedback.isCorrect ? "Tepat! Lanjut soal berikutnya." : "Belum tepat. Trik cepatnya:"}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm">{lastFeedback.trick}</p>
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {phase === "finished" && (
        <div className="space-y-6">
          <section className="rounded-2xl bg-[#101A17] text-[#F2F7F4] border border-[#25302C] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#6EE0CC]">
                  Hasil Sprint {durationSec} Detik • {activeDeckMeta.label}
                </p>
                <h2 className="font-editorial text-4xl sm:text-5xl font-bold tabular-nums">
                  {score} Poin
                </h2>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <EditorialCta onClick={startSprint} variant="frosted-accent" size="md">
                  Ulangi Sprint
                </EditorialCta>
                <EditorialCta
                  onClick={handleDownloadScoreCard}
                  variant="frosted"
                  size="md"
                  hideArrow
                  leadingIcon={<IconDownload className="w-4 h-4" />}
                >
                  Unduh Kartu Skor PNG
                </EditorialCta>
              </div>
            </div>

            {exportStatus && (
              <p role="status" className="text-xs font-semibold text-[#6EE0CC]">
                {exportStatus}
              </p>
            )}

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-[#172420] border border-[#28443C] p-4">
                <dt className="text-xs text-[#9FB2AA]">Benar / Total</dt>
                <dd className="mt-1 text-2xl font-extrabold tabular-nums">
                  {summary.correct} / {summary.total}
                </dd>
              </div>
              <div className="rounded-xl bg-[#172420] border border-[#28443C] p-4">
                <dt className="text-xs text-[#9FB2AA]">Akurasi</dt>
                <dd className="mt-1 text-2xl font-extrabold tabular-nums text-[#5EEAD4]">
                  {summary.accuracy}%
                </dd>
              </div>
              <div className="rounded-xl bg-[#172420] border border-[#28443C] p-4">
                <dt className="text-xs text-[#9FB2AA]">Kecepatan</dt>
                <dd className="mt-1 text-2xl font-extrabold tabular-nums">
                  {summary.avgSec} dtk
                </dd>
              </div>
              <div className="rounded-xl bg-[#172420] border border-[#28443C] p-4">
                <dt className="text-xs text-[#9FB2AA]">Combo Tertinggi</dt>
                <dd className="mt-1 text-2xl font-extrabold tabular-nums">x{maxStreak}</dd>
              </div>
            </dl>
          </section>

          {/* Review mistakes */}
          <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                Pembahasan Soal yang Terlewat ({summary.wrongs.length})
              </h3>
              <button
                type="button"
                onClick={() => setPhase("idle")}
                className="min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4]"
              >
                Ganti Fokus Topik
              </button>
            </div>

            {summary.wrongs.length === 0 ? (
              <div className="rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 flex items-center gap-3">
                <IconCheckCircle className="w-6 h-6 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
                <p className="text-sm font-medium text-[#101A17] dark:text-[#F2F7F4]">
                  {summary.total > 0
                    ? "Semua soal yang kamu jawab di sesi ini benar. Coba naikkan tempo atau pilih mode Campuran."
                    : "Belum ada soal yang sempat terjawab di sesi ini."}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {summary.wrongs.map((item) => (
                  <article
                    key={item.question.id}
                    className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-2"
                  >
                    <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                      {item.question.prompt}
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs font-semibold">
                      <span className="text-rose-700 dark:text-rose-300">
                        Jawabanmu: {item.question.options[item.chosenIndex]}
                      </span>
                      <span className="text-emerald-800 dark:text-emerald-300">
                        Kunci: {item.question.options[item.question.correctIndex]}
                      </span>
                    </div>
                    <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                      Trik cepat: {item.question.trick}
                    </p>
                  </article>
                ))}
              </div>
            )}

            <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
                Ingin latihan soal TIU lengkap dari bank {totalTiuBank.toLocaleString("id-ID")} soal?
              </p>
              <div className="flex flex-wrap gap-2.5">
                <EditorialCta href="/diagnostik" variant="secondary" size="sm">
                  Tes Diagnostik 10 Menit
                </EditorialCta>
                <EditorialCta
                  href={isLoggedIn ? "/tryouts/skd" : "/register?next=%2Ftryouts%2Fskd"}
                  variant="primary"
                  size="sm"
                  leadingIcon={<IconExam className="w-4 h-4" />}
                >
                  {isLoggedIn ? "Lanjut Tryout SKD" : "Daftar Gratis untuk Tryout"}
                </EditorialCta>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
