"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { QuestionStem } from "@/components/FiguralDisplay";
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheckCircle,
  IconClock,
  IconLink,
  IconTrophy,
  IconUser,
} from "@/components/Icons";
import type { StudyRoomStatePayload } from "@/lib/study-room";

interface RuangBelajarRoomClientProps {
  initialState: StudyRoomStatePayload;
}

function formatTimer(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function RuangBelajarRoomClient({ initialState }: RuangBelajarRoomClientProps) {
  const [room, setRoom] = useState<StudyRoomStatePayload>(initialState);
  const [remainingSec, setRemainingSec] = useState<number>(initialState.remainingSec);
  const [localAnswers, setLocalAnswers] = useState<Record<string, string>>(
    initialState.myParticipant?.answers ?? {}
  );
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const refreshRoom = useCallback(async () => {
    try {
      const res = await fetch(`/api/study-rooms/${encodeURIComponent(room.code)}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = (await res.json()) as StudyRoomStatePayload;
      setRoom(data);
      setRemainingSec(data.remainingSec);
      if (data.myParticipant) {
        setLocalAnswers((prev) => ({ ...data.myParticipant!.answers, ...prev }));
      }
    } catch {
      // silent poll retry
    }
  }, [room.code]);

  // Poll live status during WAITING or IN_PROGRESS
  useEffect(() => {
    if (room.status === "COMPLETED" || room.status === "EXPIRED") return;
    const id = window.setInterval(() => {
      void refreshRoom();
    }, 3000);
    return () => window.clearInterval(id);
  }, [room.status, refreshRoom]);

  // Local 1s countdown while IN_PROGRESS
  useEffect(() => {
    if (room.status !== "IN_PROGRESS") return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          void refreshRoom();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [room.status, refreshRoom]);

  const handleCopyInvite = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setErrorMsg("Tidak bisa menyalin link otomatis. Bagikan kode ruang secara manual.");
    }
  };

  const handleJoin = async () => {
    setBusyAction("join");
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/study-rooms/${encodeURIComponent(room.code)}/join`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal bergabung ke ruang.");
      await refreshRoom();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal bergabung.");
    } finally {
      setBusyAction(null);
    }
  };

  const handleStart = async () => {
    setBusyAction("start");
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/study-rooms/${encodeURIComponent(room.code)}/start`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal memulai ruang.");
      await refreshRoom();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal memulai sesi.");
    } finally {
      setBusyAction(null);
    }
  };

  const handleSelectOption = async (questionId: string, optionId: string) => {
    if (room.status !== "IN_PROGRESS" || room.myParticipant?.finished) return;
    setLocalAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    try {
      await fetch(`/api/study-rooms/${encodeURIComponent(room.code)}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId, optionId }),
      });
    } catch {
      // keep optimistic answer
    }
  };

  const handleSubmit = async () => {
    setBusyAction("submit");
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/study-rooms/${encodeURIComponent(room.code)}/submit`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal mengumpulkan jawaban.");
      await refreshRoom();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal mengumpulkan jawaban.");
    } finally {
      setBusyAction(null);
    }
  };

  const answeredCount = useMemo(() => Object.keys(localAnswers).length, [localAnswers]);
  const activeQuestion = room.questions[currentIdx] ?? null;

  return (
    <div className="space-y-5">
      <header className="rounded-2xl border border-[#CADED5] dark:border-[#28443C] bg-[#EBF3EF]/80 dark:bg-[#172420]/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <Link
              href="/ruang-belajar"
              className="inline-flex items-center gap-1 text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
            >
              <IconArrowLeft className="w-3.5 h-3.5" />
              Lobi Mabar
            </Link>
            <span aria-hidden="true">·</span>
            <span className="px-2 py-0.5 rounded bg-white dark:bg-[#131917] border border-[#CADED5] dark:border-[#28443C] tracking-widest uppercase">
              Kode: {room.code}
            </span>
            <span className="text-[#3B4A45] dark:text-[#9FB2AA]">
              {room.subtestLabel} · {room.questionCount} soal
            </span>
          </div>
          <h1 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4] truncate">
            {room.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {room.status === "IN_PROGRESS" && (
            <div
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl font-extrabold text-sm tabular-nums border ${
                remainingSec <= 60
                  ? "bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300"
                  : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C]"
              }`}
            >
              <IconClock className="w-4 h-4" />
              {formatTimer(remainingSec)}
            </div>
          )}
          <button
            type="button"
            onClick={() => void handleCopyInvite()}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold hover:border-[#117560]"
          >
            {copied ? <IconCheckCircle className="w-4 h-4 text-[#0F6855]" /> : <IconLink className="w-4 h-4" />}
            {copied ? "Link Undangan Disalin" : "Salin Link Undangan"}
          </button>
        </div>
      </header>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-bold text-rose-800 dark:text-rose-200"
        >
          {errorMsg}
        </div>
      )}

      {/* PHASE 1: WAITING LOBBY */}
      {room.status === "WAITING" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <section className="lg:col-span-7 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold">
                Peserta di Lobi ({room.participantCount}/{room.maxParticipants})
              </h2>
              <span className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                Menunggu Host memulai sesi
              </span>
            </div>

            {!room.isParticipant ? (
              <p className="rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] p-4 text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                Saat ini ada <strong className="tabular-nums">{room.participantCount}</strong>{" "}
                peserta di ruang ini. Gabung dulu untuk melihat daftar peserta lengkap dan ikut
                mengerjakan soal bersama.
              </p>
            ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {room.participants.map((p) => (
                <li
                  key={p.userId}
                  className="rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <span className="text-sm font-bold truncate inline-flex items-center gap-2">
                    <IconUser className="w-4 h-4 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
                    {p.name}
                    {p.isMe && <span className="text-[11px] text-[#0F6855] dark:text-[#6EE0CC]">(Kamu)</span>}
                  </span>
                  {p.isHost && (
                    <span className="px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] text-[10px] font-extrabold">
                      HOST
                    </span>
                  )}
                </li>
              ))}
            </ul>
            )}
          </section>

          <section className="lg:col-span-5 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
            <h2 className="text-base font-extrabold">Pengaturan &amp; Kontrol Sesi</h2>
            <dl className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-[#F3F2EC] dark:border-[#1B2320]">
                <dt className="text-[#525E59] dark:text-[#9FB2AA]">Host Ruang</dt>
                <dd className="font-bold">{room.hostName}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#F3F2EC] dark:border-[#1B2320]">
                <dt className="text-[#525E59] dark:text-[#9FB2AA]">Subtes &amp; Soal</dt>
                <dd className="font-bold tabular-nums">
                  {room.subtestLabel} ({room.questionCount} soal)
                </dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#F3F2EC] dark:border-[#1B2320]">
                <dt className="text-[#525E59] dark:text-[#9FB2AA]">Waktu Pengerjaan</dt>
                <dd className="font-bold tabular-nums">{Math.round(room.durationSec / 60)} menit</dd>
              </div>
            </dl>

            {room.canJoin && (
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() => void handleJoin()}
                className="w-full min-h-[46px] px-5 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-sm font-bold"
              >
                {busyAction === "join" ? "Bergabung..." : "Gabung ke Ruang Mabar Ini"}
              </button>
            )}

            {room.isHost && (
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() => void handleStart()}
                className="w-full min-h-[46px] px-5 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-sm font-bold hover:bg-[#0D5D4C] transition-colors"
              >
                {busyAction === "start" ? "Memulai Sesi..." : "Mulai Sesi Mabar Sekarang"}
              </button>
            )}

            {room.isParticipant && !room.isHost && (
              <p className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3 text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                Kamu sudah masuk lobi. Halaman ini otomatis berpindah ke layar soal begitu{" "}
                <strong>{room.hostName}</strong> menekan Mulai Sesi.
              </p>
            )}
          </section>
        </div>
      )}

      {/* PHASE 2: ACTIVE EXAM */}
      {room.status === "IN_PROGRESS" && room.isParticipant && !room.myParticipant?.finished && activeQuestion && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Question Card */}
          <section className="lg:col-span-8 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DB] dark:border-[#25302C] pb-3">
              <span className="text-xs font-extrabold text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
                Soal {currentIdx + 1} dari {room.questions.length} · {activeQuestion.subtestCode}
              </span>
              <span className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                {activeQuestion.topicName}
              </span>
            </div>

            <QuestionStem content={activeQuestion.content} />

            <div className="space-y-2.5">
              {activeQuestion.options.map((opt) => {
                const picked = localAnswers[activeQuestion.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => void handleSelectOption(activeQuestion.id, opt.id)}
                    className={`w-full min-h-[48px] text-left p-3.5 rounded-xl border transition-colors flex items-start gap-3 ${
                      picked
                        ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 ${
                        picked
                          ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                          : "bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C]"
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span className="text-sm leading-relaxed pt-0.5">{opt.content}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E5E3DB] dark:border-[#25302C]">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold disabled:opacity-40"
              >
                <IconArrowLeft className="w-4 h-4" />
                Sebelumnya
              </button>

              {currentIdx + 1 < room.questions.length ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(room.questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold"
                >
                  Soal Berikutnya
                  <IconArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={busyAction === "submit"}
                  onClick={() => void handleSubmit()}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold"
                >
                  <IconCheckCircle className="w-4 h-4" />
                  {busyAction === "submit" ? "Mengumpulkan..." : "Kumpulkan Jawaban"}
                </button>
              )}
            </div>
          </section>

          {/* Navigator + Live Group Progress */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span>Navigasi Soal</span>
                <span className="text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
                  {answeredCount}/{room.questions.length} terjawab
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {room.questions.map((q, idx) => {
                  const isAnswered = Boolean(localAnswers[q.id]);
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-10 rounded-lg text-xs font-extrabold tabular-nums border transition-colors ${
                        isCurrent
                          ? "ring-2 ring-[#117560] dark:ring-[#5EEAD4] border-[#117560] dark:border-[#5EEAD4]"
                          : "border-transparent"
                      } ${
                        isAnswered
                          ? "bg-[#0369A1] text-white"
                          : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD]"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                disabled={busyAction === "submit"}
                onClick={() => void handleSubmit()}
                className="w-full min-h-[44px] rounded-xl border border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#6EE0CC] text-xs font-extrabold hover:bg-[#EBF3EF] dark:hover:bg-[#172420]"
              >
                {busyAction === "submit" ? "Menghitung Skor..." : "Selesai & Kumpulkan Sekarang"}
              </button>
            </div>

            <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                Progres Peserta Langsung
              </h3>
              <ul className="space-y-2 text-xs">
                {room.participants.map((p) => (
                  <li key={p.userId} className="flex items-center justify-between gap-2 tabular-nums">
                    <span className="font-bold truncate">
                      {p.name} {p.isMe ? "(Kamu)" : ""}
                    </span>
                    <span className="shrink-0 font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                      {p.finished ? "Selesai" : `${p.answeredCount}/${room.questionCount}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}

      {/* PHASE 2B: FINISHED WAITING FOR OTHERS */}
      {room.status === "IN_PROGRESS" && room.isParticipant && room.myParticipant?.finished && (
        <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 text-center space-y-3">
          <IconCheckCircle className="w-9 h-9 mx-auto text-[#0F6855] dark:text-[#6EE0CC]" />
          <h2 className="font-editorial text-2xl font-bold">Jawabanmu Sudah Dikumpulkan</h2>
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA] tabular-nums">
            Skor sementaramu:{" "}
            <strong className="text-[#101A17] dark:text-[#F2F7F4]">
              {room.myParticipant.score} / {room.myParticipant.maxScore}
            </strong>{" "}
            (Benar penuh: {room.myParticipant.correctCount}/{room.questionCount}). Menunggu peserta
            lain selesai atau timer habis untuk membuka pembahasan lengkap.
          </p>
        </section>
      )}

      {/* PHASE 3: COMPLETED LEADERBOARD & REVIEW */}
      {room.status === "COMPLETED" && (
        <div className="space-y-6">
          <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <IconTrophy className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC]" />
                <h2 className="font-editorial text-xl font-bold">
                  Papan Peringkat Akhir Grup
                </h2>
              </div>
              <Link
                href="/ruang-belajar"
                className="inline-flex items-center min-h-[44px] px-4 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold"
              >
                Buat Ruang Mabar Baru
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E5E3DB] dark:border-[#25302C] text-xs uppercase text-[#525E59] dark:text-[#9FB2AA]">
                    <th className="py-2.5 pr-3">Peringkat</th>
                    <th className="py-2.5 px-3">Peserta</th>
                    <th className="py-2.5 px-3">Skor</th>
                    <th className="py-2.5 px-3">Poin Penuh</th>
                    <th className="py-2.5 pl-3">Waktu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F2EC] dark:divide-[#1B2320] tabular-nums">
                  {room.participants.map((p) => (
                    <tr
                      key={p.userId}
                      className={p.isMe ? "bg-[#EBF3EF]/60 dark:bg-[#172420]/60 font-bold" : ""}
                    >
                      <td className="py-3 pr-3 font-extrabold">#{p.rank}</td>
                      <td className="py-3 px-3">
                        {p.name} {p.isMe ? "(Kamu)" : ""}
                      </td>
                      <td className="py-3 px-3 font-extrabold text-[#0F6855] dark:text-[#6EE0CC]">
                        {p.score} / {p.maxScore}
                      </td>
                      <td className="py-3 px-3">
                        {p.correctCount} / {room.questionCount}
                      </td>
                      <td className="py-3 pl-3 text-[#525E59] dark:text-[#9FB2AA]">
                        {formatTimer(p.elapsedSec)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Full Question Review */}
          {room.isParticipant && room.questions.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold">
                Pembahasan Lengkap ({room.questions.length} Soal)
              </h2>
              {room.questions.map((q, idx) => {
                const myOptId = localAnswers[q.id];
                const bestScore = Math.max(...q.options.map((o) => o.scoreWeight ?? 0), 5);
                return (
                  <article
                    key={q.id}
                    className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-3"
                  >
                    <p className="text-xs font-extrabold text-[#0F6855] dark:text-[#6EE0CC]">
                      Soal {idx + 1} · {q.subtestCode} · {q.topicName}
                    </p>
                    <QuestionStem content={q.content} />
                    <div className="space-y-1.5 text-xs">
                      {q.options.map((opt) => {
                        const isMine = opt.id === myOptId;
                        const isBest = (opt.scoreWeight ?? 0) === bestScore;
                        return (
                          <div
                            key={opt.id}
                            className={`p-2.5 rounded-xl border flex items-start justify-between gap-2 ${
                              isBest
                                ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                                : isMine
                                  ? "bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
                                  : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                            }`}
                          >
                            <span>
                              <strong>{opt.label}.</strong> {opt.content}
                            </span>
                            <span className="shrink-0 font-bold tabular-nums">
                              {isBest ? `Skor ${opt.scoreWeight ?? 5}` : isMine ? `Pilihanmu (${opt.scoreWeight ?? 0})` : ""}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    {q.explanation && (
                      <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 text-xs text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
                        <strong>Pembahasan:</strong> {q.explanation}
                      </div>
                    )}
                  </article>
                );
              })}
            </section>
          )}
        </div>
      )}

      {/* EXPIRED OR NON-PARTICIPANT LATE VISIT */}
      {(room.status === "EXPIRED" ||
        (!room.isParticipant && !room.canJoin && room.status !== "COMPLETED")) && (
        <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 text-center space-y-3">
          <h2 className="font-editorial text-xl font-bold">
            {room.status === "EXPIRED"
              ? "Ruang Mabar Sudah Kedaluwarsa"
              : "Sesi Ruang Ini Sudah Dimulai atau Penuh"}
          </h2>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
            Buat ruang mabar baru atau minta kode ruang lain yang masih berstatus menunggu di lobi.
          </p>
          <Link
            href="/ruang-belajar"
            className="inline-flex items-center min-h-[44px] px-5 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold"
          >
            Kembali ke Lobi Ruang Mabar
          </Link>
        </section>
      )}
    </div>
  );
}
