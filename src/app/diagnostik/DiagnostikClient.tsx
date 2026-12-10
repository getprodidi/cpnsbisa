"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { EditorialCta } from "@/components/EditorialCta";
import { QuestionStem } from "@/components/FiguralDisplay";
import {
  IconBook,
  IconChart,
  IconCheckCircle,
  IconClock,
  IconExam,
  IconFlag,
} from "@/components/Icons";

interface DiagOption {
  id: string;
  label: string;
  content: string;
}

interface DiagQuestion {
  number: number;
  id: string;
  subtestCode: string;
  subtestName: string;
  topicName: string;
  content: string;
  options: DiagOption[];
}

interface SubtestReport {
  code: "TWK" | "TIU" | "TKP";
  count: number;
  rawScore: number;
  maxRaw: number;
  fullScoreCount: number;
  projectedScore: number;
  fullMax: number;
  passingGrade: number;
  passesProjection: boolean;
}

interface WeakTopicItem {
  topicName: string;
  subtestCode: string;
  earned: number;
  max: number;
  count: number;
  pct: number;
}

interface ReviewItem {
  number: number;
  questionId: string;
  subtestCode: string;
  topicName: string;
  content: string;
  chosenLabel: string | null;
  chosenContent: string | null;
  bestLabel: string;
  bestContent: string;
  earnedPoints: number;
  maxPoints: number;
  isFullScore: boolean;
  explanation: string;
}

interface DiagnosticResult {
  totalRaw: number;
  totalMaxRaw: number;
  totalProjected: number;
  allPassProjection: boolean;
  subtests: SubtestReport[];
  weakTopics: WeakTopicItem[];
  reviews: ReviewItem[];
}

type Phase = "intro" | "loading" | "active" | "paused" | "submitting" | "result";

function formatMmSs(sec: number): string {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function DiagnostikClient({
  isLoggedIn,
  totalPublishedSkd,
}: {
  isLoggedIn: boolean;
  totalPublishedSkd: number;
}) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [diagToken, setDiagToken] = useState<string>("");
  const [questions, setQuestions] = useState<DiagQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(600);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<"all" | "weak" | "correct">("all");

  const startTest = useCallback(async () => {
    setErrorMsg("");
    setPhase("loading");
    try {
      const res = await fetch("/api/diagnostik", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Gagal memuat paket soal diagnostik.");
        setPhase("intro");
        return;
      }
      setDiagToken(typeof data.diagToken === "string" ? data.diagToken : "");
      setQuestions(data.questions ?? []);
      setAnswers({});
      setCurrentIdx(0);
      setTimeLeft(data.durationSec ?? 600);
      setResult(null);
      setPhase("active");
    } catch {
      setErrorMsg("Koneksi gagal saat memuat soal. Silakan coba lagi.");
      setPhase("intro");
    }
  }, []);

  const submitTest = useCallback(async () => {
    if (questions.length === 0) return;
    setErrorMsg("");
    setPhase("submitting");
    try {
      const res = await fetch("/api/diagnostik", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          diagToken,
          answers,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Gagal memproses hasil diagnostik.");
        setPhase("active");
        return;
      }
      setResult(data as DiagnosticResult);
      setReviewFilter("all");
      setPhase("result");
    } catch {
      setErrorMsg("Koneksi bermasalah saat mengirim jawaban. Coba klik Selesai lagi.");
      setPhase("active");
    }
  }, [questions, diagToken, answers]);

  useEffect(() => {
    if (phase !== "active") return;
    if (timeLeft <= 0) {
      submitTest();
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, timeLeft, submitTest]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (phase === "paused" && e.key === "Escape") {
        setPhase("active");
        return;
      }
      if (phase !== "active") return;
      if (e.key === "ArrowRight") {
        setCurrentIdx((idx) => Math.min(questions.length - 1, idx + 1));
      } else if (e.key === "ArrowLeft") {
        setCurrentIdx((idx) => Math.max(0, idx - 1));
      } else if (e.key === "Escape") {
        setPhase("paused");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, questions.length]);

  const currentQ = questions[currentIdx] ?? null;
  const answeredCount = Object.keys(answers).length;

  const filteredReviews = useMemo(() => {
    if (!result) return [];
    if (reviewFilter === "weak") return result.reviews.filter((r) => !r.isFullScore);
    if (reviewFilter === "correct") return result.reviews.filter((r) => r.isFullScore);
    return result.reviews;
  }, [result, reviewFilter]);

  return (
    <div className="space-y-6">
      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl bg-rose-50 dark:bg-rose-950/35 border border-rose-300 dark:border-rose-800 px-4 py-3 text-sm font-semibold text-rose-800 dark:text-rose-200 flex flex-wrap items-center justify-between gap-2"
        >
          <span>{errorMsg}</span>
          {phase === "intro" && (
            <button
              type="button"
              onClick={startTest}
              className="underline font-bold text-rose-900 dark:text-rose-100"
            >
              Coba Lagi
            </button>
          )}
        </div>
      )}

      {phase === "intro" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                Cek Posisi Siap SKD dalam 10 Menit
              </h2>
              <p className="text-sm sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Paket mini ini mengambil 15 soal acak dari bank {totalPublishedSkd.toLocaleString("id-ID")}{" "}
                soal SKD CPNSbisa (5 TWK, 5 TIU, 5 TKP). Setelah selesai, kamu langsung melihat
                proyeksi nilai terhadap passing grade BKN serta topik yang paling perlu diperbaiki.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { code: "TWK", detail: "5 soal • PG penuh 65" },
                { code: "TIU", detail: "5 soal • PG penuh 80" },
                { code: "TKP", detail: "5 soal • PG penuh 166" },
              ].map((item) => (
                <div
                  key={item.code}
                  className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4"
                >
                  <div className="text-base font-extrabold text-[#0F6855] dark:text-[#6EE0CC]">
                    {item.code}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#3B4A45] dark:text-[#9FB2AA]">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <EditorialCta onClick={startTest} variant="primary" size="lg" mobileFullWidth>
                Mulai Tes Diagnostik 10 Menit
              </EditorialCta>
              <EditorialCta href="/sprint-tiu" variant="secondary" size="lg" mobileFullWidth>
                Coba Sprint TIU 60 Detik
              </EditorialCta>
            </div>
          </section>

          <aside className="lg:col-span-5 rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="icon-squircle-emerald">
                <IconChart className="w-5 h-5" />
              </span>
              <h3 className="text-base font-bold text-[#101A17] dark:text-[#F2F7F4]">
                Apa yang Didapat di Rapor?
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-[#24322D] dark:text-[#D8E2DD]">
              <li className="flex items-start gap-2.5">
                <IconCheckCircle className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0 mt-0.5" />
                <span>Skor riil 15 soal beserta proyeksi proporsional terhadap 110 soal CAT BKN.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <IconCheckCircle className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0 mt-0.5" />
                <span>Urutan topik terlemah otomatis supaya kamu tahu materi mana yang harus dipelajari lebih dulu.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <IconCheckCircle className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0 mt-0.5" />
                <span>Pembahasan lengkap seluruh 15 soal langsung terbuka setelah menekan tombol Selesai.</span>
              </li>
            </ul>
          </aside>
        </div>
      )}

      {(phase === "loading" || phase === "submitting") && (
        <div
          role="status"
          className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-10 text-center space-y-2"
        >
          <p className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
            {phase === "loading"
              ? "Menyiapkan 15 soal diagnostik SKD..."
              : "Menghitung skor dan menyusun rapor kesiapan..."}
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
            Proses ini hanya memakan beberapa detik.
          </p>
        </div>
      )}

      {(phase === "active" || phase === "paused") && currentQ && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-extrabold tabular-nums border ${
                    timeLeft <= 90
                      ? "bg-rose-50 dark:bg-rose-950/35 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800"
                      : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] border-[#CADED5] dark:border-[#28443C]"
                  }`}
                >
                  <IconClock className="w-4 h-4" />
                  {formatMmSs(timeLeft)}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#3B4A45] dark:text-[#B3C3BC] tabular-nums">
                  {answeredCount} / {questions.length} terjawab
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPhase(phase === "paused" ? "active" : "paused")}
                  className="min-h-[44px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] border border-[#E5E3DB] dark:border-[#25302C]"
                >
                  {phase === "paused" ? "Lanjut" : "Jeda"}
                </button>
                <EditorialCta onClick={submitTest} variant="primary" size="sm" hideArrow>
                  Selesai &amp; Nilai
                </EditorialCta>
              </div>
            </div>

            {phase === "paused" ? (
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-8 text-center space-y-4">
                <h2 className="font-editorial text-2xl font-bold">Tes Diagnostik Dijeda</h2>
                <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
                  Sisa waktu {formatMmSs(timeLeft)}. Klik Lanjutkan untuk meneruskan soal nomor{" "}
                  {currentQ.number}.
                </p>
                <EditorialCta onClick={() => setPhase("active")} variant="primary">
                  Lanjutkan Tes
                </EditorialCta>
              </div>
            ) : (
              <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                  <span>
                    Soal {currentQ.number} dari {questions.length} • {currentQ.subtestCode} ({currentQ.topicName})
                  </span>
                </div>

                <QuestionStem
                  content={currentQ.content}
                  textClassName="text-sm sm:text-base leading-relaxed font-medium text-[#101A17] dark:text-[#F2F7F4] whitespace-pre-line"
                />

                <div className="space-y-2.5" role="radiogroup" aria-label={`Pilihan soal ${currentQ.number}`}>
                  {currentQ.options.map((opt) => {
                    const checked = answers[currentQ.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [currentQ.id]: opt.id,
                          }))
                        }
                        className={`w-full min-h-[52px] p-3.5 sm:p-4 rounded-xl border-2 text-left flex items-start gap-3 transition-colors ${
                          checked
                            ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4] text-[#101A17] dark:text-[#F2F7F4]"
                            : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] hover:border-[#7B8C84]"
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                            checked
                              ? "bg-[#117560] text-white dark:bg-[#5EEAD4] dark:text-[#0C100F]"
                              : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4]"
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="text-sm leading-relaxed font-medium">{opt.content}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="min-h-[44px] px-4 rounded-xl text-sm font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] disabled:opacity-45"
                  >
                    Sebelumnya
                  </button>

                  {currentIdx < questions.length - 1 ? (
                    <EditorialCta
                      onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                      variant="primary"
                      size="sm"
                    >
                      Soal Berikutnya
                    </EditorialCta>
                  ) : (
                    <EditorialCta onClick={submitTest} variant="primary" size="sm">
                      Lihat Rapor Kesiapan
                    </EditorialCta>
                  )}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Navigasi 15 Soal
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIdx;
                const isAnswered = Boolean(answers[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={`Ke soal ${q.number} (${q.subtestCode})`}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`min-h-[44px] rounded-xl text-xs font-bold tabular-nums border transition-colors ${
                      isCurrent
                        ? "bg-[#117560] text-white dark:bg-[#5EEAD4] dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                        : isAnswered
                          ? "bg-[#0369A1] text-white border-[#0369A1]"
                          : "bg-[#FAF9F5] dark:bg-[#0C100F] text-[#3B4A45] dark:text-[#C5D3CD] border-[#E5E3DB] dark:border-[#25302C]"
                    }`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-3 text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#117560] dark:bg-[#5EEAD4]" /> Sedang dibuka
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#0369A1]" /> Terjawab
              </span>
            </div>
          </aside>
        </div>
      )}

      {phase === "result" && result && (
        <div className="space-y-6">
          <section className="rounded-2xl bg-[#101A17] text-[#F2F7F4] border border-[#25302C] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#6EE0CC]">
                  Rapor Kesiapan SKD (Proyeksi Proporsional dari 15 Soal)
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold tabular-nums">
                  Skor {result.totalRaw} / {result.totalMaxRaw} • Proyeksi SKD {result.totalProjected} / 550
                </h2>
                <p className="text-sm text-[#B3C3BC]">
                  {result.allPassProjection
                    ? "Proyeksi ketiga subtes sudah di atas ambang batas BKN. Lanjutkan dengan simulasi penuh 110 soal untuk menguji ketahanan fokus."
                    : "Masih ada subtes di bawah ambang batas proyeksi. Fokus perbaiki topik terlemah di bawah terlebih dahulu."}
                </p>
              </div>
              <EditorialCta onClick={startTest} variant="frosted-accent" size="md">
                Ulangi Diagnostik Baru
              </EditorialCta>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {result.subtests.map((st) => (
                <div
                  key={st.code}
                  className="rounded-xl bg-[#172420] border border-[#28443C] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#F2F7F4]">{st.code}</span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-md ${
                        st.passesProjection
                          ? "bg-emerald-900/70 text-emerald-200"
                          : "bg-rose-900/70 text-rose-200"
                      }`}
                    >
                      {st.passesProjection ? "Proyeksi Lulus PG" : "Rawan di Bawah PG"}
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold tabular-nums text-[#5EEAD4]">
                    {st.projectedScore}{" "}
                    <span className="text-xs font-medium text-[#9FB2AA]">
                      / {st.fullMax} (PG {st.passingGrade})
                    </span>
                  </div>
                  <p className="text-xs text-[#C5D3CD] tabular-nums">
                    Riil 5 soal: {st.rawScore}/{st.maxRaw} ({st.fullScoreCount} skor penuh)
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Weakest Topics + Action Plan */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="icon-squircle-subtle">
                  <IconFlag className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC]" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    Prioritas Perbaikan Topik
                  </h3>
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                    Diurutkan dari persentase skor terendah
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {result.weakTopics.slice(0, 6).map((t) => (
                  <div key={`${t.subtestCode}-${t.topicName}`} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="text-[#101A17] dark:text-[#F2F7F4]">
                        [{t.subtestCode}] {t.topicName}
                      </span>
                      <span className="tabular-nums text-[#525E59] dark:text-[#9FB2AA]">
                        {t.pct}% ({t.earned}/{t.max})
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          t.pct >= 80
                            ? "bg-emerald-600"
                            : t.pct >= 50
                              ? "bg-amber-500"
                              : "bg-rose-600"
                        }`}
                        style={{ width: `${t.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-col gap-2.5">
                <EditorialCta href="/rencana-belajar" variant="primary" size="sm" fullWidth>
                  Susun Rencana Belajar 30 Hari
                </EditorialCta>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/materials"
                    className="min-h-[44px] px-3 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] flex items-center justify-center gap-1.5"
                  >
                    <IconBook className="w-4 h-4" /> Materi
                  </Link>
                  <Link
                    href={isLoggedIn ? "/tryouts/skd" : "/register?next=%2Ftryouts%2Fskd"}
                    className="min-h-[44px] px-3 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] flex items-center justify-center gap-1.5"
                  >
                    <IconExam className="w-4 h-4" /> {isLoggedIn ? "Tryout 110 Soal" : "Daftar Gratis"}
                  </Link>
                </div>
              </div>
            </section>

            {/* Full 15-Question Explanations */}
            <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  Pembahasan 15 Soal
                </h3>
                <div className="flex gap-1.5" role="tablist" aria-label="Filter pembahasan">
                  {(
                    [
                      { id: "all", label: `Semua (${result.reviews.length})` },
                      {
                        id: "weak",
                        label: `Perlu Diperbaiki (${result.reviews.filter((r) => !r.isFullScore).length})`,
                      },
                      {
                        id: "correct",
                        label: `Skor Penuh (${result.reviews.filter((r) => r.isFullScore).length})`,
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={reviewFilter === tab.id}
                      onClick={() => setReviewFilter(tab.id)}
                      className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold transition-colors ${
                        reviewFilter === tab.id
                          ? "bg-[#117560] text-white dark:bg-[#5EEAD4] dark:text-[#0C100F]"
                          : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#354540] dark:text-[#C5D3CD]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredReviews.length === 0 ? (
                <p className="text-sm text-[#525E59] dark:text-[#9FB2AA] py-4">
                  Tidak ada soal pada filter ini.
                </p>
              ) : (
                <div className="space-y-4">
                  {filteredReviews.map((rev) => (
                    <article
                      key={rev.questionId}
                      className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                        <span className="text-[#525E59] dark:text-[#9FB2AA]">
                          #{rev.number} • {rev.subtestCode} ({rev.topicName})
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md tabular-nums ${
                            rev.isFullScore
                              ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300"
                              : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300"
                          }`}
                        >
                          +{rev.earnedPoints} / {rev.maxPoints} poin
                        </span>
                      </div>

                      <QuestionStem
                        content={rev.content}
                        textClassName="text-sm leading-relaxed font-medium text-[#101A17] dark:text-[#F2F7F4] whitespace-pre-line"
                      />

                      <div className="text-xs space-y-1">
                        <p className="font-semibold text-[#3B4A45] dark:text-[#C5D3CD]">
                          Jawabanmu:{" "}
                          {rev.chosenLabel ? `${rev.chosenLabel}. ${rev.chosenContent}` : "Tidak dijawab"}
                        </p>
                        <p className="font-semibold text-emerald-800 dark:text-emerald-300">
                          Pilihan skor tertinggi: {rev.bestLabel}. {rev.bestContent}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#E5E3DB] dark:border-[#25302C] text-xs text-[#24322D] dark:text-[#D8E2DD] leading-relaxed whitespace-pre-line">
                        {rev.explanation}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
