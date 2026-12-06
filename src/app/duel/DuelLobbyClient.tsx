"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconClock, IconDuel, IconLink, IconTrophy, IconUser } from "@/components/Icons";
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
      {/* Mode Switcher: Duel 1v1 vs Ruang Mabar Grup 3-20 Orang */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold">
            <IconDuel className="w-4 h-4" />
            Duel 1v1
          </span>
          <Link
            href="/ruang-belajar"
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors"
          >
            <IconUser className="w-4 h-4" />
            Ruang Mabar Grup (3 sampai 20 Orang)
          </Link>
        </div>
        <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
          Mau mabar satu grup WhatsApp atau kelas belajar? Coba mode Ruang Mabar Grup.
        </p>
      </div>

      {/* Arena Header */}
      <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold">
            <IconDuel className="w-3.5 h-3.5" />
            <span>MABAR TRYOUT CEPAT 1V1</span>
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight leading-tight text-[#101A17] dark:text-[#F2F7F4]">
            Adu Cepat &amp; Akurat Lawan Temanmu
          </h2>
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
            Buat room soal yang sama persis untuk kalian berdua, bagikan link ke WhatsApp atau
            Discord, lalu balapan skor dan waktu secara live.
          </p>
        </div>

        {/* Compact W/L/D stats */}
        <div className="grid grid-cols-3 gap-2.5 shrink-0">
          <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] px-3.5 py-2.5 text-center min-w-[78px]">
            <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Menang</p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#15803D] dark:text-[#4ADE80] tabular-nums">
              {stats.wins}
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] px-3.5 py-2.5 text-center min-w-[78px]">
            <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Seri</p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums">
              {stats.draws}
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] px-3.5 py-2.5 text-center min-w-[78px]">
            <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Kalah</p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#B91C1C] dark:text-[#F87171] tabular-nums">
              {stats.losses}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Create Room Card */}
        <section className="lg:col-span-7 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
          <div>
            <h3 className="text-lg font-extrabold text-[#101A17] dark:text-white">
              1. Buat Room Duel Baru
            </h3>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
              Tentukan kategori soal, jumlah butir, dan durasi balapan.
            </p>
          </div>

          {/* Subtest Picker */}
          <div className="space-y-2">
            <span className="block text-xs font-bold uppercase tracking-wider text-[#3B4A45] dark:text-[#9FB2AA]">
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
                        ? "border-[#117560] bg-[#EBF3EF] dark:bg-[#172420] ring-1 ring-[#117560]"
                        : "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-[#117560]"
                    } disabled:opacity-45`}
                  >
                    <p
                      className={`text-sm font-extrabold ${
                        active ? "text-[#0F6855] dark:text-[#5EEAD4]" : "text-[#101A17] dark:text-white"
                      }`}
                    >
                      {opt.title}
                    </p>
                    <p className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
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
              <span className="block text-xs font-bold uppercase tracking-wider text-[#3B4A45] dark:text-[#9FB2AA]">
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
                          ? "border-[#117560] bg-[#117560] text-white"
                          : "border-[#E5E3DB] dark:border-[#25302C] bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-slate-100 hover:border-[#117560]"
                      }`}
                    >
                      {cnt} Soal
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#3B4A45] dark:text-[#9FB2AA]">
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
                          ? "border-[#117560] bg-[#117560] text-white"
                          : "border-[#E5E3DB] dark:border-[#25302C] bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-slate-100 hover:border-[#117560]"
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
            className="w-full min-h-[48px] rounded-xl bg-[#117560] hover:bg-[#0D5D4C] disabled:opacity-60 text-white text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 transition-colors"
          >
            <IconLink className="w-5 h-5" />
            <span>{creating ? "Menyiapkan Soal & Room..." : "Buat Room & Dapat Link Duel"}</span>
          </button>
        </section>

        {/* Join Room by Code + Rules */}
        <div className="lg:col-span-5 space-y-5">
          <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-[#101A17] dark:text-white">
                2. Punya Kode Room Teman?
              </h3>
              <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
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
                className="w-full min-h-[46px] rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
              >
                {joining ? "Memeriksa Kode Room..." : "Buka Room Duel"}
              </button>
            </form>
          </section>

          <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-2.5 text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            <p className="font-extrabold text-[#101A17] dark:text-white flex items-center gap-2">
              <IconClock className="w-4 h-4 text-[#117560]" />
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
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
            <IconTrophy className="w-5 h-5 text-[#117560]" />
            <span>Riwayat &amp; Room Duel Terbaru</span>
          </h3>
          <span className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
            {history.length} sesi terakhir
          </span>
        </div>

        {history.length === 0 ? (
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA] py-4">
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
                      : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4]";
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
                  className="p-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-[#117560] transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[#101A17] dark:text-white">
                        {item.code}
                      </span>
                      <span className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4]">
                        {DUEL_SUBTEST_LABELS[item.subtestFilter as DuelSubtestFilter] ?? item.subtestFilter}
                      </span>
                      <span className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                        {item.questionCount} soal • {Math.round(item.durationSec / 60)}m
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[#101A17] dark:text-white truncate">
                      {item.opponentName ? `Lawan: ${item.opponentName}` : "Menunggu lawan bergabung"}
                    </p>
                  </div>

                  <div className="text-right shrink-0 space-y-1">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${badgeCls}`}>
                      {badgeLabel}
                    </span>
                    {item.status === "COMPLETED" && (
                      <p className="text-xs font-bold tabular-nums text-[#101A17] dark:text-slate-200">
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
