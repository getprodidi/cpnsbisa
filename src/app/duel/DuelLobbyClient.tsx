"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconClock, IconDuel, IconLink, IconTrophy } from "@/components/Icons";
import { RoomCodeShakeInput } from "@/components/UiMoments";
import {
  DUEL_COUNTS,
  DUEL_DURATIONS_SEC,
  DUEL_SUBTEST_LABELS,
  type DuelSubtestFilter,
} from "@/lib/duel-constants";

export interface DuelHistoryItem {
  code: string;
  status: string;
  subtestFilter: string;
  questionCount: number;
  durationSec: number;
  isHost: boolean;
  opponentName: string | null;
  myScore: number;
  oppScore: number;
  maxScore: number;
  outcome: "WIN" | "LOSS" | "DRAW" | "PENDING";
  createdAtIso: string;
}

interface DuelLobbyClientProps {
  countsByCode: Record<string, number>;
  stats: {
    totalCompleted: number;
    wins: number;
    draws: number;
    losses: number;
  };
  history: DuelHistoryItem[];
}

const SUBTEST_OPTIONS: Array<{ code: DuelSubtestFilter; title: string; subtitle: string }> = [
  { code: "ALL", title: "Campuran SKD", subtitle: "TWK + TIU + TKP" },
  { code: "TIU", title: "TIU Cepat", subtitle: "Hitungan & Logika" },
  { code: "TWK", title: "TWK Cepat", subtitle: "Pilar & Sejarah" },
  { code: "TKP", title: "TKP Cepat", subtitle: "Bobot Skor 5-1" },
  { code: "SKB", title: "SKB Cepat", subtitle: "Bidang Formasi" },
];

export function DuelLobbyClient({ countsByCode, stats, history }: DuelLobbyClientProps) {
  const router = useRouter();
  const [subtestFilter, setSubtestFilter] = useState<DuelSubtestFilter>("ALL");
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [durationSec, setDurationSec] = useState<number>(300);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const [joinCode, setJoinCode] = useState("");
  const [joinError, setJoinError] = useState("");
  const [joinShakeKey, setJoinShakeKey] = useState(0);
  const [joining, setJoining] = useState(false);

  async function handleCreateRoom() {
    setCreateError("");
    setCreating(true);
    try {
      const res = await fetch("/api/duels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subtestFilter, questionCount, durationSec }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCreateError(data.error || "Gagal membuat room duel.");
        return;
      }
      router.push(`/duel/${data.code}`);
    } catch {
      setCreateError("Koneksi bermasalah. Coba lagi sebentar.");
    } finally {
      setCreating(false);
    }
  }

  async function handleJoinSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = joinCode.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (cleaned.length < 4) {
      setJoinError("Masukkan kode room minimal 4 karakter (contoh: K7P9M2).");
      setJoinShakeKey((k) => k + 1);
      return;
    }
    setJoinError("");
    setJoining(true);
    try {
      const res = await fetch(`/api/duels/${encodeURIComponent(cleaned)}`, { cache: "no-store" });
      if (res.status === 404) {
        setJoinError(`Kode room ${cleaned} tidak ditemukan. Periksa kembali huruf dan angka dari temanmu.`);
        setJoinShakeKey((k) => k + 1);
        return;
      }
      router.push(`/duel/${cleaned}`);
    } catch {
      router.push(`/duel/${cleaned}`);
    } finally {
      setJoining(false);
    }
  }

  return (
    <div className="max-w-5xl space-y-6">
      {/* Arena Header */}
      <section className="rounded-2xl bg-[#121728] text-white p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9FA4D] text-[#111318] text-xs font-extrabold">
            <IconDuel className="w-3.5 h-3.5" />
            <span>MABAR TRYOUT CEPAT 1V1</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Adu Cepat &amp; Akurat Lawan Temanmu!
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Buat room soal yang sama persis untuk kalian berdua, bagikan link ke WhatsApp atau
            Discord, lalu balapan skor dan waktu secara live.
          </p>
        </div>

        {/* Compact W/L/D stats */}
        <div className="grid grid-cols-3 gap-2.5 shrink-0">
          <div className="rounded-xl bg-white/10 px-3.5 py-2.5 text-center min-w-[78px]">
            <p className="text-[11px] font-semibold text-slate-300">Menang</p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#4ADE80] tabular-nums">
              {stats.wins}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 px-3.5 py-2.5 text-center min-w-[78px]">
            <p className="text-[11px] font-semibold text-slate-300">Seri</p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#D9FA4D] tabular-nums">
              {stats.draws}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 px-3.5 py-2.5 text-center min-w-[78px]">
            <p className="text-[11px] font-semibold text-slate-300">Kalah</p>
            <p className="text-xl sm:text-2xl font-extrabold text-rose-300 tabular-nums">
              {stats.losses}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Create Room Card */}
        <section className="lg:col-span-7 bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
          <div>
            <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
              1. Buat Room Duel Baru
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] mt-0.5">
              Tentukan kategori soal, jumlah butir, dan durasi balapan.
            </p>
          </div>

          {/* Subtest Picker */}
          <div className="space-y-2">
            <span className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
              Pilih Mode Soal
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {SUBTEST_OPTIONS.map((opt) => {
                const count = countsByCode[opt.code] ?? 0;
                const active = subtestFilter === opt.code;
                const disabled = count === 0;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSubtestFilter(opt.code)}
                    className={`min-h-[60px] p-3 rounded-xl border text-left transition-colors ${
                      active
                        ? "border-[#1D5CE5] bg-[#E8F1FD] dark:bg-[#172554] ring-1 ring-[#1D5CE5]"
                        : "border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#0B1120] hover:border-[#1D5CE5]"
                    } disabled:opacity-45`}
                  >
                    <p
                      className={`text-sm font-extrabold ${
                        active ? "text-[#174AC0] dark:text-[#93C5FD]" : "text-[#0F172A] dark:text-white"
                      }`}
                    >
                      {opt.title}
                    </p>
                    <p className="text-[11px] text-[#475569] dark:text-[#94A3B8] mt-0.5">
                      {opt.subtitle} ({count})
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question Count & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                Jumlah Soal
              </span>
              <div className="grid grid-cols-3 gap-2">
                {DUEL_COUNTS.map((cnt) => {
                  const active = questionCount === cnt;
                  return (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setQuestionCount(cnt)}
                      className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-bold tabular-nums transition-colors ${
                        active
                          ? "border-[#1D5CE5] bg-[#1D5CE5] text-white"
                          : "border-[#DCE4F0] dark:border-[#263348] bg-[#F4F7FB] dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-100 hover:border-[#1D5CE5]"
                      }`}
                    >
                      {cnt} Soal
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                Waktu Balapan
              </span>
              <div className="grid grid-cols-4 gap-2">
                {DUEL_DURATIONS_SEC.map((sec) => {
                  const active = durationSec === sec;
                  const mins = Math.round(sec / 60);
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => setDurationSec(sec)}
                      className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-bold tabular-nums transition-colors ${
                        active
                          ? "border-[#1D5CE5] bg-[#1D5CE5] text-white"
                          : "border-[#DCE4F0] dark:border-[#263348] bg-[#F4F7FB] dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-100 hover:border-[#1D5CE5]"
                      }`}
                    >
                      {mins}m
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {createError && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-[#FEE2E2] dark:bg-red-950/50 border border-red-300 dark:border-red-800 text-xs sm:text-sm font-semibold text-[#B91C1C] dark:text-red-300"
            >
              {createError}
            </div>
          )}

          <button
            type="button"
            disabled={creating}
            onClick={handleCreateRoom}
            className="w-full min-h-[48px] rounded-xl bg-[#1D5CE5] hover:bg-[#174AC0] disabled:opacity-60 text-white text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 transition-colors"
          >
            <IconLink className="w-5 h-5" />
            <span>{creating ? "Menyiapkan Soal & Room..." : "Buat Room & Dapat Link Duel"}</span>
          </button>
        </section>

        {/* Join Room by Code + Rules */}
        <div className="lg:col-span-5 space-y-5">
          <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                2. Punya Kode Room Teman?
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] mt-0.5">
                Masukkan 6 karakter kode atau langsung klik link undangan dari temanmu.
              </p>
            </div>

            <form onSubmit={handleJoinSubmit} className="space-y-3">
              <RoomCodeShakeInput
                value={joinCode}
                onChange={(next) => {
                  setJoinCode(next);
                  if (joinError) setJoinError("");
                }}
                shakeKey={joinShakeKey}
                hasError={Boolean(joinError)}
                length={6}
              />

              {joinError && (
                <p role="alert" className="text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
                  {joinError}
                </p>
              )}

              <button
                type="submit"
                disabled={joining}
                className="w-full min-h-[46px] rounded-xl bg-[#121728] dark:bg-slate-800 hover:bg-[#1E293B] dark:hover:bg-slate-700 disabled:opacity-60 text-white text-sm font-bold transition-colors"
              >
                {joining ? "Memeriksa Kode Room..." : "Buka Room Duel"}
              </button>
            </form>
          </section>

          <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-2.5 text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8]">
            <p className="font-extrabold text-[#0F172A] dark:text-white flex items-center gap-2">
              <IconClock className="w-4 h-4 text-[#1D5CE5]" />
              <span>Aturan Adu Cepat 1v1</span>
            </p>
            <ul className="space-y-1.5 list-disc pl-5">
              <li>Kedua pemain mendapat paket soal dan urutan yang 100% sama persis.</li>
              <li>Pemenang ditentukan dari skor tertinggi; jika seri, diadu jumlah benar lalu waktu tercepat.</li>
              <li>Pembahasan &amp; pilihan lawan terbuka penuh begitu duel selesai.</li>
            </ul>
          </section>
        </div>
      </div>

      {/* Duel History */}
      <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
            <IconTrophy className="w-5 h-5 text-[#1D5CE5]" />
            <span>Riwayat &amp; Room Duel Terbaru</span>
          </h3>
          <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
            {history.length} sesi terakhir
          </span>
        </div>

        {history.length === 0 ? (
          <p className="text-sm text-[#475569] dark:text-[#94A3B8] py-4">
            Belum ada riwayat duel. Buat room pertamamu di atas dan tantang teman lewat link!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {history.map((item) => {
              const badgeCls =
                item.outcome === "WIN"
                  ? "bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80]"
                  : item.outcome === "LOSS"
                    ? "bg-[#FEE2E2] dark:bg-red-950/60 text-[#B91C1C] dark:text-[#F87171]"
                    : item.outcome === "DRAW"
                      ? "bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15]"
                      : "bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#93C5FD]";
              const badgeLabel =
                item.outcome === "WIN"
                  ? "MENANG"
                  : item.outcome === "LOSS"
                    ? "KALAH"
                    : item.outcome === "DRAW"
                      ? "SERI"
                      : item.status === "WAITING"
                        ? "MENUNGGU"
                        : "BERJALAN";

              return (
                <Link
                  key={item.code}
                  href={`/duel/${item.code}`}
                  className="p-4 rounded-xl border border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#0B1120] hover:border-[#1D5CE5] transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[#0F172A] dark:text-white">
                        {item.code}
                      </span>
                      <span className="text-xs font-bold text-[#1D5CE5] dark:text-[#60A5FA]">
                        {DUEL_SUBTEST_LABELS[item.subtestFilter as DuelSubtestFilter] ?? item.subtestFilter}
                      </span>
                      <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                        {item.questionCount} soal • {Math.round(item.durationSec / 60)}m
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[#0F172A] dark:text-white truncate">
                      {item.opponentName ? `Lawan: ${item.opponentName}` : "Menunggu lawan bergabung"}
                    </p>
                  </div>

                  <div className="text-right shrink-0 space-y-1">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${badgeCls}`}>
                      {badgeLabel}
                    </span>
                    {item.status === "COMPLETED" && (
                      <p className="text-xs font-bold tabular-nums text-[#0F172A] dark:text-slate-200">
                        {item.myScore} vs {item.oppScore}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
