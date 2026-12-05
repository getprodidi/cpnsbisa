"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AiQuestionHelper } from "@/components/AiQuestionHelper";
import { canRenderVisualOptions, QuestionStem, VisualOptionContent } from "@/components/FiguralDisplay";
import { IconClock, IconDuel, IconTrophy } from "@/components/Icons";
import { CopyMorphIcon } from "@/components/UiMoments";
import { DuelScoreCardExporter } from "@/components/DuelScoreCardExporter";
import { ShareChallengeButton } from "@/components/ShareChallengeButton";
import type { DuelStateDto } from "@/lib/duel";
import { getInitials } from "@/lib/scoring";

interface DuelRoomClientProps {
  initialState: DuelStateDto;
  currentUserId: string;
}

function formatClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function DuelRoomClient({ initialState, currentUserId }: DuelRoomClientProps) {
  const router = useRouter();
  const [state, setState] = useState<DuelStateDto>(initialState);
  const [answers, setAnswers] = useState<Record<string, string>>(initialState.myAnswers || {});
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  // Client-side smooth ticking counters calibrated from server responses
  const [displayCountdownMs, setDisplayCountdownMs] = useState(initialState.countdownRemainingMs);
  const [displayRemainingSec, setDisplayRemainingSec] = useState(initialState.remainingSec);
  const lastSyncRef = useRef<number>(Date.now());
  const autoSubmittedRef = useRef(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/duel/${state.code}`
      : `https://cpnsbisa.web.id/duel/${state.code}`;

  const isHost = state.viewerRole === "HOST";
  const isOpponent = state.viewerRole === "OPPONENT";
  const isParticipant = isHost || isOpponent;
  const me = isHost ? state.host : isOpponent ? state.opponent : null;
  const rival = isHost ? state.opponent : isOpponent ? state.host : null;
  const iFinished = Boolean(me?.finished) || state.status === "COMPLETED";

  const syncFromServer = useCallback(async () => {
    try {
      const res = await fetch(`/api/duels/${state.code}`, { cache: "no-store" });
      if (!res.ok) return;
      const next: DuelStateDto = await res.json();
      lastSyncRef.current = Date.now();
      setState(next);
      setDisplayCountdownMs(next.countdownRemainingMs);
      setDisplayRemainingSec(next.remainingSec);
      if (Object.keys(next.myAnswers || {}).length > 0 && !iFinished) {
        setAnswers((prev) => ({ ...next.myAnswers, ...prev }));
      } else if (next.status === "COMPLETED") {
        setAnswers(next.myAnswers || {});
      }
    } catch {
      // Transient network hiccup; next poll recovers cleanly
    }
  }, [state.code, iFinished]);

  // Poll every 1.2s while Waiting / Countdown / Active (and until completed or rematch clicked)
  useEffect(() => {
    if (state.status === "CANCELLED") return;
    if (state.status === "COMPLETED" && state.rematchCode) return;

    const intervalMs = state.status === "COMPLETED" ? 3000 : 1200;
    const id = setInterval(() => {
      void syncFromServer();
    }, intervalMs);

    return () => clearInterval(id);
  }, [state.status, state.rematchCode, syncFromServer]);

  // Fast 100ms timer during 3..2..1 countdown + immediate sync once countdown expires
  useEffect(() => {
    if (state.status !== "COUNTDOWN") return;
    const id = setInterval(() => {
      const elapsed = Date.now() - lastSyncRef.current;
      const left = Math.max(0, state.countdownRemainingMs - elapsed);
      setDisplayCountdownMs(left);
      if (left === 0) {
        void syncFromServer();
      }
    }, 100);
    return () => clearInterval(id);
  }, [state.status, state.countdownRemainingMs, syncFromServer]);

  const handleSubmitDuel = useCallback(
    async (force = false) => {
      const total = state.questions.length;
      const answeredCount = state.questions.filter((q) => Boolean(answers[q.id])).length;
      if (!force && answeredCount < total && !confirmSubmit) {
        setConfirmSubmit(true);
        return;
      }

      setConfirmSubmit(false);
      setActionBusy(true);
      setError("");
      try {
        const res = await fetch(`/api/duels/${state.code}/submit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Gagal mengumpulkan jawaban duel.");
          return;
        }
        setState(data);
        setAnswers(data.myAnswers || answers);
      } catch {
        setError("Koneksi terganggu saat mengirim hasil. Coba lagi.");
      } finally {
        setActionBusy(false);
      }
    },
    [state.code, state.questions, answers, confirmSubmit]
  );

  // Live 1s race countdown clock while IN_PROGRESS
  useEffect(() => {
    if (state.status !== "IN_PROGRESS") return;
    const id = setInterval(() => {
      const elapsedSec = Math.floor((Date.now() - lastSyncRef.current) / 1000);
      const left = Math.max(0, state.remainingSec - elapsedSec);
      setDisplayRemainingSec(left);

      if (left === 0 && isParticipant && !iFinished && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        void handleSubmitDuel(true);
      } else if (left === 0) {
        void syncFromServer();
      }
    }, 250);
    return () => clearInterval(id);
  }, [
    state.status,
    state.remainingSec,
    isParticipant,
    iFinished,
    handleSubmitDuel,
    syncFromServer,
  ]);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setError("Gagal menyalin link. Salin manual dari address bar.");
    }
  }

  async function handleJoinRoom() {
    setActionBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/duels/${state.code}/join`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal bergabung ke room.");
        return;
      }
      await syncFromServer();
    } catch {
      setError("Gagal menghubungi server.");
    } finally {
      setActionBusy(false);
    }
  }

  async function handleStartDuel() {
    setActionBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/duels/${state.code}/start`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal memulai duel.");
        return;
      }
      await syncFromServer();
    } catch {
      setError("Koneksi bermasalah saat memulai duel.");
    } finally {
      setActionBusy(false);
    }
  }

  async function handleCancelRoom() {
    setActionBusy(true);
    try {
      const res = await fetch(`/api/duels/${state.code}`, { method: "DELETE" });
      if (res.ok) {
        router.push("/duel");
        router.refresh();
      }
    } finally {
      setActionBusy(false);
    }
  }

  async function handleSelectAnswer(questionId: string, optionId: string) {
    if (iFinished || state.status !== "IN_PROGRESS") return;
    setConfirmSubmit(false);
    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);

    try {
      await fetch(`/api/duels/${state.code}/answer`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId, optionId }),
      });
    } catch {
      // Saved locally in state; submit endpoint sends full answers map cleanly
    }
  }

  async function handleRematch() {
    setActionBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/duels/${state.code}/rematch`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal membuat room rematch.");
        return;
      }
      router.push(`/duel/${data.code}`);
    } catch {
      setError("Gagal membuat room rematch.");
    } finally {
      setActionBusy(false);
    }
  }

  // ==================== VIEW: CANCELLED ====================
  if (state.status === "CANCELLED") {
    return (
      <div className="max-w-lg mx-auto rounded-2xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-6 text-center space-y-4">
        <h2 className="text-xl font-extrabold">Room Duel Dibatalkan</h2>
        <p className="text-sm text-[#49605a] dark:text-[#95ADA5]">
          Pembuat room membatalkan sesi sebelum duel dimulai.
        </p>
        <Link
          href="/duel"
          className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-xl bg-[#117560] hover:bg-[#0A5042] text-white text-sm font-bold"
        >
          Kembali ke Lobby Duel
        </Link>
      </div>
    );
  }

  // ==================== VIEW: WAITING LOBBY ====================
  if (state.status === "WAITING") {
    const canStart = isHost && Boolean(state.opponent);
    const canJoin = state.viewerRole === "SPECTATOR" && !state.opponent;

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <section className="rounded-2xl bg-[#0a1f1b] text-white p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-xs font-extrabold">
                <IconDuel className="w-3.5 h-3.5" />
                <span>LOBBY DUEL 1V1</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                {state.subtestLabel} • {state.questionCount} Soal • {Math.round(state.durationSec / 60)} Menit
              </h2>
            </div>

            <div className="px-4 py-2.5 rounded-xl bg-white/10 text-center shrink-0">
              <p className="text-[11px] font-semibold text-slate-300">KODE ROOM</p>
              <p className="font-mono text-2xl font-extrabold tracking-[0.18em] text-[#5EEAD4]">
                {state.code}
              </p>
            </div>
          </div>

          {/* Share Bar */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/15">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-white text-[#0d1f1b] hover:bg-slate-100 text-xs sm:text-sm font-extrabold transition-colors"
            >
              <CopyMorphIcon
                copied={copiedLink}
                className={`w-4 h-4 ${copiedLink ? "text-[#15803D]" : "text-[#0d1f1b]"}`}
              />
              <span>{copiedLink ? "Link Disalin!" : "Salin Link Undangan"}</span>
            </button>

            <ShareChallengeButton
              title={`Duel CPNSbisa! Room ${state.code}`}
              message={`Ayo mabar adu cepat ${state.questionCount} soal ${state.subtestLabel} lawan aku di CPNSbisa! Kode Room: ${state.code}`}
              url={shareUrl}
              label="Bagikan ke WA / Discord"
            />
          </div>
        </section>

        {/* VS Split Board */}
        <section className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-stretch">
          <div className="sm:col-span-5 rounded-2xl bg-white dark:bg-[#101b18] border-2 border-[#117560] p-5 flex items-center gap-3.5">
            <span className="w-12 h-12 rounded-full bg-[#117560] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
              {getInitials(state.host.name)}
            </span>
            <div className="min-w-0">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4]">
                PEMBUAT ROOM {isHost ? "(KAMU)" : ""}
              </span>
              <p className="font-extrabold text-base text-[#0D1F1B] dark:text-white truncate mt-0.5">
                {state.host.name}
              </p>
              <p className="text-xs text-[#15803D] dark:text-[#4ADE80] font-semibold">
                Siap bertanding
              </p>
            </div>
          </div>

          <div className="sm:col-span-1 flex items-center justify-center py-1">
            <span className="w-10 h-10 rounded-full bg-[#0a1f1b] dark:bg-slate-800 text-[#5EEAD4] font-extrabold text-xs flex items-center justify-center">
              VS
            </span>
          </div>

          <div
            className={`sm:col-span-5 rounded-2xl bg-white dark:bg-[#101b18] border-2 p-5 flex items-center gap-3.5 ${
              state.opponent
                ? "border-[#15803D]"
                : "border-dashed border-[#C3D2C8] dark:border-[#2d423c]"
            }`}
          >
            {state.opponent ? (
              <>
                <span className="w-12 h-12 rounded-full bg-[#15803D] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                  {getInitials(state.opponent.name)}
                </span>
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80]">
                    PENANTANG {isOpponent ? "(KAMU)" : ""}
                  </span>
                  <p className="font-extrabold text-base text-[#0D1F1B] dark:text-white truncate mt-0.5">
                    {state.opponent.name}
                  </p>
                  <p className="text-xs text-[#15803D] dark:text-[#4ADE80] font-semibold">
                    Sudah masuk lobby!
                  </p>
                </div>
              </>
            ) : (
              <div className="w-full text-center sm:text-left space-y-1">
                <p className="text-sm font-extrabold text-[#49605a] dark:text-[#95ADA5]">
                  Menunggu Lawan Gabung...
                </p>
                <p className="text-xs text-[#536B64] dark:text-slate-400">
                  Bagikan link atau kode di atas agar temanmu masuk otomatis ke sini.
                </p>
              </div>
            )}
          </div>
        </section>

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-[#FEE2E2] dark:bg-red-950/50 border border-red-300 dark:border-red-800 text-sm font-semibold text-[#B91C1C] dark:text-red-300"
          >
            {error}
          </div>
        )}

        {/* Role Action Footer */}
        <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          {canJoin ? (
            <button
              type="button"
              disabled={actionBusy}
              onClick={handleJoinRoom}
              className="w-full min-h-[48px] rounded-xl bg-[#117560] hover:bg-[#0A5042] disabled:opacity-60 text-white text-sm sm:text-base font-extrabold transition-colors"
            >
              {actionBusy ? "Bergabung ke room..." : "Gabung Duel Sekarang!"}
            </button>
          ) : canStart ? (
            <>
              <p className="text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
                {state.opponent?.name} sudah siap! Tekan tombol di samping saat kamu juga siap.
              </p>
              <button
                type="button"
                disabled={actionBusy}
                onClick={handleStartDuel}
                className="w-full sm:w-auto shrink-0 min-h-[48px] px-7 rounded-xl bg-[#15803D] hover:bg-[#166534] disabled:opacity-60 text-white text-sm sm:text-base font-extrabold transition-colors"
              >
                {actionBusy ? "Memulai..." : "MULAI DUEL (3..2..1)"}
              </button>
            </>
          ) : isOpponent ? (
            <p className="text-sm font-semibold text-[#0A5042] dark:text-[#5EEAD4] text-center w-full">
              Kamu sudah siap di lobby! Menunggu {state.host.name} menekan Mulai Duel...
            </p>
          ) : isHost ? (
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#49605a] dark:text-[#95ADA5]">
                Halaman ini ter-update otomatis setiap detik begitu lawan masuk.
              </p>
              <button
                type="button"
                disabled={actionBusy}
                onClick={handleCancelRoom}
                className="min-h-[44px] px-4 rounded-xl border border-[#DDE6E0] dark:border-[#223630] text-xs font-bold text-[#B91C1C] dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
              >
                Batalkan Room
              </button>
            </div>
          ) : (
            <p className="text-sm text-[#49605a] dark:text-[#95ADA5] text-center w-full">
              Room ini sudah terisi penuh oleh 2 peserta.
            </p>
          )}
        </div>
      </div>
    );
  }

  // ==================== VIEW: 3..2..1 COUNTDOWN ====================
  if (state.status === "COUNTDOWN") {
    const countNum = Math.max(1, Math.ceil(displayCountdownMs / 1000));
    return (
      <div className="max-w-lg mx-auto rounded-2xl bg-[#0a1f1b] text-white p-10 text-center space-y-4">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5EEAD4]">
          {state.host.name} VS {state.opponent?.name}
        </p>
        <p className="text-7xl font-extrabold text-[#5EEAD4] tabular-nums leading-none">
          {displayCountdownMs <= 150 ? "GAS!" : countNum}
        </p>
        <p className="text-sm text-slate-300">
          Bersiap... {state.questionCount} soal {state.subtestLabel} dimulai serentak!
        </p>
      </div>
    );
  }

  // ==================== VIEW: IN_PROGRESS ARENA (while viewer still solving) ====================
  if (state.status === "IN_PROGRESS" && isParticipant && !iFinished) {
    const questions = state.questions;
    const currentQ = questions[activeIndex] ?? questions[0];
    const myAnsweredCount = questions.filter((q) => Boolean(answers[q.id])).length;
    const total = Math.max(1, questions.length);
    const myPct = Math.round((myAnsweredCount / total) * 100);
    const rivalAnswered = rival?.answeredCount ?? 0;
    const rivalPct = Math.round((rivalAnswered / total) * 100);
    const urgent = displayRemainingSec <= 30;

    return (
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Sticky Dual-Race HUD */}
        <section className="sticky top-16 z-20 rounded-2xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-3.5 sm:p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-2.5 py-1 rounded-lg bg-[#0a1f1b] text-[#5EEAD4] font-mono text-xs font-extrabold shrink-0">
                {state.code}
              </span>
              <span className="text-xs sm:text-sm font-extrabold truncate">
                {state.subtestLabel}
              </span>
            </div>

            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-sm font-extrabold tabular-nums shrink-0 ${
                urgent
                  ? "bg-[#FEE2E2] text-[#B91C1C] border border-[#B91C1C]/40 dark:bg-red-950/70 dark:text-red-300 dark:border-red-500/40"
                  : "bg-[#E6F4F0] text-[#0A5042] dark:bg-[#102b25] dark:text-[#5EEAD4]"
              }`}
            >
              <IconClock className="w-4 h-4" />
              <span>{formatClock(displayRemainingSec)}</span>
            </div>
          </div>

          {/* Live Race Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="space-y-1">
              <div className="flex items-center justify-between font-bold">
                <span className="text-[#117560] dark:text-[#5EEAD4] truncate">
                  Kamu ({me?.name})
                </span>
                <span className="tabular-nums">
                  {myAnsweredCount}/{total}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#DDE6E0] dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#117560] transition-all duration-300"
                  style={{ width: `${myPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between font-bold">
                <span className="text-rose-600 dark:text-rose-400 truncate">
                  {rival ? rival.name : "Lawan"} {rival?.finished ? "(Sudah Submit!)" : ""}
                </span>
                <span className="tabular-nums">
                  {rivalAnswered}/{total}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#DDE6E0] dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-rose-500 transition-all duration-300"
                  style={{ width: `${rivalPct}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Compact Number Pills */}
        <div className="flex flex-wrap gap-1.5" aria-label="Navigasi nomor soal">
          {questions.map((q, idx) => {
            const isCurrent = idx === activeIndex;
            const isDone = Boolean(answers[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`min-w-[40px] min-h-[40px] px-2.5 rounded-xl text-xs font-extrabold tabular-nums border transition-colors ${
                  isCurrent
                    ? "border-[#117560] bg-[#117560] text-white"
                    : isDone
                      ? "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80]"
                      : "border-[#DDE6E0] dark:border-[#223630] bg-white dark:bg-[#101b18] text-[#49605a] dark:text-[#95ADA5]"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Active Question Card */}
        {currentQ && (
          <article className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4] text-xs font-extrabold">
                  Soal {activeIndex + 1}/{total} • {currentQ.subtestCode}
                </span>
                <span className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                  {currentQ.topicName}
                </span>
              </div>
            </div>

            <QuestionStem
              content={currentQ.content}
              textClassName="text-sm sm:text-base font-semibold leading-relaxed whitespace-pre-line"
            />

            {(() => {
              const pickedId = answers[currentQ.id] || null;
              const visualOpts = canRenderVisualOptions(currentQ.content, currentQ.options);
              if (visualOpts) {
                return (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                    {currentQ.options.map((opt, oIdx) => {
                      const isPicked = pickedId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectAnswer(currentQ.id, opt.id)}
                          aria-label={`Opsi ${opt.label}: ${opt.content}`}
                          className={`p-2.5 rounded-xl border transition-all ${
                            isPicked
                              ? "border-[#117560] bg-[#E6F4F0] dark:bg-[#102b25] ring-2 ring-[#117560]"
                              : "border-[#DDE6E0] dark:border-[#223630] bg-[#F8FAF9] dark:bg-[#08110F] hover:border-[#117560]"
                          }`}
                        >
                          <VisualOptionContent
                            cell={visualOpts.cells[oIdx]}
                            label={opt.label}
                            caption={visualOpts.showCaption ? opt.content : undefined}
                            tone={isPicked ? "selected" : "default"}
                          />
                        </button>
                      );
                    })}
                  </div>
                );
              }

              return (
                <div className="space-y-2">
                  {currentQ.options.map((opt) => {
                    const isPicked = pickedId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectAnswer(currentQ.id, opt.id)}
                        className={`w-full text-left min-h-[48px] px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors ${
                          isPicked
                            ? "border-[#117560] bg-[#E6F4F0] dark:bg-[#102b25] ring-1 ring-[#117560] font-semibold"
                            : "border-[#DDE6E0] dark:border-[#223630] bg-[#F8FAF9] dark:bg-[#08110F] hover:border-[#117560]"
                        }`}
                      >
                        <strong className="mr-1.5">{opt.label}.</strong>
                        {opt.content}
                      </button>
                    );
                  })}
                </div>
              );
            })()}
          </article>
        )}

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-[#FEE2E2] dark:bg-red-950/50 border border-red-300 dark:border-red-800 text-xs sm:text-sm font-semibold text-[#B91C1C] dark:text-red-300"
          >
            {error}
          </div>
        )}

        {confirmSubmit && (
          <div
            role="alert"
            className="p-4 rounded-xl bg-[#FEF3C7] dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <p className="text-xs sm:text-sm font-bold text-[#92400E] dark:text-[#FACC15]">
              Baru {myAnsweredCount} dari {total} soal dijawab. Yakin langsung kumpulkan?
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="min-h-[44px] px-4 rounded-lg bg-white dark:bg-slate-800 border border-[#DDE6E0] dark:border-slate-700 text-xs font-bold"
              >
                Lanjut Jawab
              </button>
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => handleSubmitDuel(true)}
                className="min-h-[44px] px-4 rounded-lg bg-[#15803D] text-white text-xs font-extrabold"
              >
                Ya, Kumpulkan!
              </button>
            </div>
          </div>
        )}

        {/* Bottom Prev / Next / Submit */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            className="min-h-[46px] px-5 rounded-xl border border-[#DDE6E0] dark:border-[#223630] bg-white dark:bg-[#101b18] disabled:opacity-45 text-xs sm:text-sm font-bold"
          >
            Sebelumnya
          </button>

          {activeIndex < total - 1 ? (
            <button
              type="button"
              onClick={() => setActiveIndex((i) => Math.min(total - 1, i + 1))}
              className="min-h-[46px] px-6 rounded-xl bg-[#117560] hover:bg-[#0A5042] text-white text-xs sm:text-sm font-extrabold"
            >
              Soal Berikutnya
            </button>
          ) : (
            <button
              type="button"
              disabled={actionBusy}
              onClick={() => handleSubmitDuel(false)}
              className="min-h-[46px] px-6 rounded-xl bg-[#15803D] hover:bg-[#166534] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold"
            >
              {actionBusy ? "Mengunci Jawaban..." : "Selesai & Kunci Skor"}
            </button>
          )}
        </div>
      </div>
    );
  }

  // ==================== VIEW: WAITING FOR OPPONENT OR COMPLETED RESULTS ====================
  const isCompleted = state.status === "COMPLETED";
  const isDraw = isCompleted && state.winnerId === "DRAW";
  const iWon = isCompleted && state.winnerId === currentUserId;
  const iLost = isCompleted && isParticipant && !isDraw && !iWon;

  const myDisplay = me ?? state.host;
  const oppDisplay = rival ?? state.opponent;

  const outcomeBannerCls = !isCompleted
    ? "bg-[#0a1f1b] text-white"
    : iWon
      ? "bg-[#14532D] text-white"
      : isDraw
        ? "bg-[#182723] text-white"
        : iLost
          ? "bg-[#7F1D1D] text-white"
          : "bg-[#0a1f1b] text-white";

  const outcomeBadge = !isCompleted
    ? "JAWABANMU SUDAH DIKUNCI"
    : iWon
      ? "PEMENANG DUEL 1V1!"
      : isDraw
        ? "DUEL SERI!"
        : iLost
          ? "KALAH TIPIS • COBA REMATCH!"
          : "HASIL DUEL 1V1";

  const outcomeHeading = !isCompleted
    ? `Menunggu ${oppDisplay?.name ?? "lawan"} menyelesaikan duel...`
    : iWon
      ? `Kamu Mengalahkan ${oppDisplay?.name ?? "Lawan"}!`
      : isDraw
        ? `Imbang Sama Kuat dengan ${oppDisplay?.name ?? "Lawan"}!`
        : iLost
          ? `${oppDisplay?.name ?? "Lawan"} Menang Kali Ini!`
          : `${state.host.name} vs ${state.opponent?.name ?? "Lawan"}`;

  const shareMessage = isCompleted
    ? `Skor Duel CPNSbisa! (${state.subtestLabel} ${state.questionCount} soal): ${myDisplay.name} ${myDisplay.score ?? 0} vs ${oppDisplay?.name ?? "Lawan"} ${oppDisplay?.score ?? 0}. Tantang balik di sini!`
    : `Aku baru menyelesaikan Duel CPNSbisa! (${state.subtestLabel} ${state.questionCount} soal) dengan skor ${myDisplay.score ?? 0}!`;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Rematch Banner when opponent already spawned next room */}
      {state.rematchCode && (
        <div className="rounded-2xl bg-[#5EEAD4] text-[#0d1f1b] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm font-extrabold">
            Tantang Ulang tersedia! Room Rematch <span className="font-mono">{state.rematchCode}</span> sudah siap.
          </p>
          <Link
            href={`/duel/${state.rematchCode}`}
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#0a1f1b] text-white text-xs sm:text-sm font-extrabold shrink-0"
          >
            Masuk Room Rematch
          </Link>
        </div>
      )}

      {/* Result Banner + Side-by-Side VS Cards */}
      <section className={`rounded-2xl p-6 sm:p-7 space-y-5 ${outcomeBannerCls}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-xs font-extrabold">
              <IconTrophy className="w-3.5 h-3.5" />
              <span>{outcomeBadge}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{outcomeHeading}</h2>
            <p className="text-xs sm:text-sm text-white/80">
              {state.subtestLabel} • {state.questionCount} Soal • Kode Room{" "}
              <span className="font-mono font-bold">{state.code}</span>
            </p>
          </div>

          {!isCompleted && oppDisplay && (
            <div className="rounded-xl bg-white/10 px-4 py-3 text-xs shrink-0">
              <p className="text-white/80">Progres {oppDisplay.name}:</p>
              <p className="text-lg font-extrabold text-[#5EEAD4] tabular-nums">
                {oppDisplay.answeredCount}/{state.questionCount} soal
              </p>
            </div>
          )}
        </div>

        {/* VS Score Comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#5EEAD4]">
                {isParticipant ? "SKOR KAMU" : "HOST"}
              </p>
              <p className="text-base font-extrabold truncate">{myDisplay.name}</p>
              <p className="text-xs text-white/75 mt-1 tabular-nums">
                Poin penuh: {myDisplay.correctCount ?? 0}/{state.questionCount} • Waktu:{" "}
                {myDisplay.elapsedSec ?? 0}d
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-3xl font-extrabold tabular-nums">{myDisplay.score ?? 0}</p>
              <p className="text-[11px] text-white/70">/ {myDisplay.maxScore ?? state.questionCount * 5}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-300">LAWAN</p>
              <p className="text-base font-extrabold truncate">{oppDisplay?.name ?? "Belum ada"}</p>
              <p className="text-xs text-white/75 mt-1 tabular-nums">
                {isCompleted
                  ? `Poin penuh: ${oppDisplay?.correctCount ?? 0}/${state.questionCount} • Waktu: ${oppDisplay?.elapsedSec ?? 0}d`
                  : "Sedang mengerjakan soal..."}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-3xl font-extrabold tabular-nums">
                {isCompleted ? (oppDisplay?.score ?? 0) : "--"}
              </p>
              <p className="text-[11px] text-white/70">
                / {oppDisplay?.maxScore || myDisplay.maxScore || state.questionCount * 5}
              </p>
            </div>
          </div>
        </div>

        {/* Result CTAs (balanced full-width grid on mobile, inline flex on sm+) */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 pt-1">
          {isCompleted && isParticipant && (
            <button
              type="button"
              disabled={actionBusy}
              onClick={handleRematch}
              className="col-span-2 sm:col-span-1 w-full sm:w-auto min-h-[46px] sm:min-h-[44px] px-5 rounded-xl bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-xs sm:text-sm font-extrabold transition-colors"
            >
              {actionBusy ? "Menyiapkan..." : "Tantang Ulang (Rematch)"}
            </button>
          )}

          <ShareChallengeButton
            fullWidthMobile
            title={`Hasil Duel CPNSbisa Room ${state.code}`}
            message={shareMessage}
            url="https://cpnsbisa.web.id/duel"
            label="Bagikan Link"
          />

          <Link
            href="/duel"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold transition-colors text-center"
          >
            Buat Room Baru
          </Link>
        </div>

        {/* Shareable PNG Scorecard Export */}
        {isCompleted && (
          <div className="pt-4 border-t border-white/15 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-white/80">
              Kartu Skor Duel (PNG Siap Kirim ke WA / IG Story)
            </p>
            <DuelScoreCardExporter
              roomCode={state.code}
              subtestLabel={state.subtestLabel}
              questionCount={state.questionCount}
              durationSec={state.durationSec}
              outcome={iWon ? "WIN" : isDraw ? "DRAW" : iLost ? "LOSS" : "PENDING"}
              myName={myDisplay.name}
              myScore={myDisplay.score ?? 0}
              myMaxScore={myDisplay.maxScore ?? state.questionCount * 5}
              myCorrectCount={myDisplay.correctCount ?? 0}
              myElapsedSec={myDisplay.elapsedSec ?? 0}
              oppName={oppDisplay?.name ?? "Lawan"}
              oppScore={oppDisplay?.score ?? null}
              oppMaxScore={oppDisplay?.maxScore ?? null}
              oppCorrectCount={oppDisplay?.correctCount ?? null}
              oppElapsedSec={oppDisplay?.elapsedSec ?? null}
              questionOutcomes={state.questions.map((q, qIdx) => {
                const myOptId = state.myAnswers?.[q.id] ?? null;
                const oppOptId = state.opponentAnswers?.[q.id] ?? null;
                const maxWeight = Math.max(...q.options.map((o) => o.scoreWeight ?? 0), 5);
                const myWeight = q.options.find((o) => o.id === myOptId)?.scoreWeight ?? 0;
                const oppWeight = oppOptId
                  ? (q.options.find((o) => o.id === oppOptId)?.scoreWeight ?? 0)
                  : null;
                return {
                  number: qIdx + 1,
                  subtestCode: q.subtestCode,
                  myWeight,
                  maxWeight,
                  oppWeight,
                };
              })}
              shareUrl={shareUrl}
            />
          </div>
        )}
      </section>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-[#FEE2E2] dark:bg-red-950/50 border border-red-300 dark:border-red-800 text-xs sm:text-sm font-semibold text-[#B91C1C] dark:text-red-300"
        >
          {error}
        </div>
      )}

      {/* Full Answer Breakdown & Pembahasan */}
      {state.questions.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-lg font-extrabold text-[#0D1F1B] dark:text-white">
            Pembahasan Soal ({state.questions.length} Butir)
          </h3>

          {state.questions.map((q, idx) => {
            const myOptId = state.myAnswers?.[q.id] ?? null;
            const oppOptId = state.opponentAnswers?.[q.id] ?? null;
            const maxWeight = Math.max(...q.options.map((o) => o.scoreWeight ?? 0), 5);
            const myWeight = q.options.find((o) => o.id === myOptId)?.scoreWeight ?? 0;
            const myRight = myWeight === maxWeight;
            const oppOpt = q.options.find((o) => o.id === oppOptId);
            const visualOpts = canRenderVisualOptions(q.content, q.options);

            return (
              <article
                key={q.id}
                className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4] text-xs font-extrabold">
                      No. {idx + 1} • {q.subtestCode}
                    </span>
                    <span className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                      {q.topicName}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                        myRight
                          ? "bg-[#DCFCE7] text-[#15803D] dark:bg-green-950/60 dark:text-[#4ADE80]"
                          : "bg-[#FEE2E2] text-[#B91C1C] dark:bg-red-950/60 dark:text-[#F87171]"
                      }`}
                    >
                      Kamu: {myOptId ? `+${myWeight}` : "Kosong (+0)"}
                    </span>
                    {isCompleted && state.opponent && (
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-[#2d423c] dark:text-slate-200">
                        {oppDisplay?.name}: {oppOpt ? `${oppOpt.label} (+${oppOpt.scoreWeight ?? 0})` : "Kosong"}
                      </span>
                    )}
                  </div>
                </div>

                <QuestionStem
                  content={q.content}
                  textClassName="text-sm sm:text-base font-semibold leading-relaxed whitespace-pre-line"
                />

                {visualOpts ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isBest = opt.scoreWeight === maxWeight;
                      const isMine = myOptId === opt.id;
                      let cls =
                        "border-[#DDE6E0] dark:border-[#223630] bg-[#F8FAF9] dark:bg-[#08110F]";
                      let tone: "default" | "selected" | "correct" | "wrong" = "default";
                      if (isBest) {
                        cls = "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 ring-1 ring-[#15803D]";
                        tone = "correct";
                      } else if (isMine) {
                        cls = "border-[#B91C1C] bg-[#FEE2E2] dark:bg-red-950/50 ring-1 ring-[#B91C1C]";
                        tone = "wrong";
                      }
                      return (
                        <div key={opt.id} className={`p-2.5 rounded-xl border ${cls}`}>
                          <VisualOptionContent
                            cell={visualOpts.cells[oIdx]}
                            label={opt.label}
                            caption={visualOpts.showCaption ? opt.content : undefined}
                            badge={<span className="text-[10px] font-bold">+{opt.scoreWeight ?? 0}</span>}
                            tone={tone}
                          />
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {q.options.map((opt) => {
                      const isBest = opt.scoreWeight === maxWeight;
                      const isMine = myOptId === opt.id;
                      const isOpp = isCompleted && oppOptId === opt.id;
                      let cls =
                        "border-[#DDE6E0] dark:border-[#223630] bg-[#F8FAF9] dark:bg-[#08110F]";
                      if (isBest) {
                        cls =
                          "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 text-[#14532D] dark:text-[#4ADE80] font-semibold";
                      } else if (isMine) {
                        cls =
                          "border-[#B91C1C] bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]";
                      }
                      return (
                        <div
                          key={opt.id}
                          className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>
                            <strong className="mr-1.5">{opt.label}.</strong>
                            {opt.content}
                            {isMine && (
                              <span className="ml-2 text-[11px] font-extrabold underline">
                                (Pilihanmu)
                              </span>
                            )}
                            {isOpp && !isMine && (
                              <span className="ml-2 text-[11px] font-bold opacity-80">
                                (Lawan)
                              </span>
                            )}
                          </span>
                          <span className="text-xs font-bold shrink-0 tabular-nums">
                            +{opt.scoreWeight ?? 0}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {q.explanation && (
                  <div className="rounded-xl bg-[#E6F4F0] dark:bg-[#102b25]/70 border border-[#E4F5EF] dark:border-[#153830] p-3.5 text-xs sm:text-sm leading-relaxed text-[#182723] dark:text-slate-200">
                    <strong className="text-[#0A5042] dark:text-[#5EEAD4]">Pembahasan: </strong>
                    {q.explanation}
                  </div>
                )}

                <AiQuestionHelper
                  questionId={q.id}
                  mode="explain"
                  selectedOptionId={myOptId}
                />
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
