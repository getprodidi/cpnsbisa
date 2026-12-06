"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  DUEL_SUBTEST_LABELS,
  type DuelSubtestFilter,
} from "@/lib/duel-constants";
import {
  IconArrowRight,
  IconClock,
  IconDuel,
  IconLink,
  IconTrophy,
  IconUser,
} from "@/components/Icons";

export interface StudyRoomHistoryItem {
  code: string;
  title: string;
  status: string;
  subtestFilter: string;
  questionCount: number;
  durationSec: number;
  maxParticipants: number;
  participantCount: number;
  hostName: string;
  isHost: boolean;
  myScore: number;
  maxScore: number;
  finished: boolean;
  createdAtIso: string;
}

interface RuangBelajarLobbyClientProps {
  history: StudyRoomHistoryItem[];
}

const SUBTEST_CHOICES: Array<{ code: DuelSubtestFilter; title: string; subtitle: string }> = [
  { code: "ALL", title: "Campuran SKD", subtitle: "TWK + TIU + TKP" },
  { code: "TIU", title: "TIU", subtitle: "Hitungan & Logika" },
  { code: "TWK", title: "TWK", subtitle: "Pilar & Kebangsaan" },
  { code: "TKP", title: "TKP", subtitle: "Bobot Skor 5-1" },
  { code: "SKB", title: "SKB", subtitle: "Bidang Formasi" },
];

const QUESTION_COUNTS = [10, 15, 20, 30] as const;
const DURATION_OPTIONS = [
  { sec: 300, label: "5 Menit" },
  { sec: 600, label: "10 Menit" },
  { sec: 900, label: "15 Menit" },
  { sec: 1200, label: "20 Menit" },
] as const;
const CAPACITY_OPTIONS = [5, 10, 15, 20] as const;

export function RuangBelajarLobbyClient({ history }: RuangBelajarLobbyClientProps) {
  const router = useRouter();
  const [title, setTitle] = useState("Mabar SKD Grup Pejuang NIP");
  const [subtestFilter, setSubtestFilter] = useState<DuelSubtestFilter>("ALL");
  const [questionCount, setQuestionCount] = useState<number>(15);
  const [durationSec, setDurationSec] = useState<number>(600);
  const [maxParticipants, setMaxParticipants] = useState<number>(10);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const [joinCode, setJoinCode] = useState("");
  const [joining, setJoining] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreateError(null);
    setCreating(true);
    try {
      const res = await fetch("/api/study-rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          subtestFilter,
          questionCount,
          durationSec,
          maxParticipants,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCreateError(data.error || "Gagal membuat ruang mabar.");
        return;
      }
      router.push(`/ruang-belajar/${data.code}`);
    } catch {
      setCreateError("Koneksi bermasalah. Coba lagi sebentar.");
    } finally {
      setCreating(false);
    }
  }

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    setJoinError(null);
    const cleaned = joinCode.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (cleaned.length < 4) {
      setJoinError("Masukkan kode ruang minimal 4 karakter (contoh: G8K2P9).");
      return;
    }

    setJoining(true);
    try {
      const res = await fetch(`/api/study-rooms/${encodeURIComponent(cleaned)}/join`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        setJoinError(data.error || "Gagal bergabung ke ruang.");
        return;
      }
      router.push(`/ruang-belajar/${data.code ?? cleaned}`);
    } catch {
      setJoinError("Koneksi bermasalah. Coba lagi sebentar.");
    } finally {
      setJoining(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Mode Switcher Bar: 1v1 Duel vs Group Room */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/duel"
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
          >
            <IconDuel className="w-4 h-4" />
            Duel 1v1
          </Link>
          <span className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold">
            <IconUser className="w-4 h-4" />
            Ruang Mabar Grup (3 sampai 20 Orang)
          </span>
        </div>
        <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
          1 kode ruang · soal serentak · papan peringkat langsung
        </p>
      </div>

      {/* Main Create + Join Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Create Room Form */}
        <form
          onSubmit={handleCreate}
          className="lg:col-span-7 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-5"
        >
          <div>
            <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Buat Ruang Mabar Grup Baru
            </h2>
            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
              Bagikan 1 kode atau tautan ke grup WhatsApp/Telegram untuk latihan serentak hingga 20
              peserta.
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="room-title" className="block text-xs font-extrabold">
              Nama Ruang Mabar
            </label>
            <input
              id="room-title"
              type="text"
              maxLength={64}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Mabar TIU Grup Belajar Malam"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm font-medium"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-extrabold">Pilih Fokus Subtes</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SUBTEST_CHOICES.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setSubtestFilter(opt.code)}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    subtestFilter === opt.code
                      ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                      : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                  }`}
                >
                  <span className="block text-xs font-extrabold">{opt.title}</span>
                  <span className="block text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                    {opt.subtitle}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <p className="text-xs font-extrabold">Jumlah Soal</p>
              <div className="grid grid-cols-2 gap-1.5">
                {QUESTION_COUNTS.map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`min-h-[40px] rounded-xl border text-xs font-bold tabular-nums ${
                      questionCount === cnt
                        ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-extrabold">Durasi Timer</p>
              <div className="grid grid-cols-2 gap-1.5">
                {DURATION_OPTIONS.map((d) => (
                  <button
                    key={d.sec}
                    type="button"
                    onClick={() => setDurationSec(d.sec)}
                    className={`min-h-[40px] rounded-xl border text-xs font-bold tabular-nums ${
                      durationSec === d.sec
                        ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-extrabold">Maks. Peserta</p>
              <div className="grid grid-cols-2 gap-1.5">
                {CAPACITY_OPTIONS.map((cap) => (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => setMaxParticipants(cap)}
                    className={`min-h-[40px] rounded-xl border text-xs font-bold tabular-nums ${
                      maxParticipants === cap
                        ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                    }`}
                  >
                    {cap} org
                  </button>
                ))}
              </div>
            </div>
          </div>

          {createError && (
            <p role="alert" className="text-xs font-bold text-rose-700 dark:text-rose-300">
              {createError}
            </p>
          )}

          <button
            type="submit"
            disabled={creating}
            className="w-full min-h-[46px] px-5 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-sm font-bold hover:bg-[#0D5D4C] dark:hover:bg-[#7AF0DE] disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2"
          >
            {creating ? "Menyiapkan Ruang Mabar..." : "Buat Ruang & Dapatkan Kode"}
            <IconArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Join Room Panel */}
        <section className="lg:col-span-5 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 flex flex-col justify-between gap-5">
          <form onSubmit={handleJoin} className="space-y-4">
            <div>
              <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                Gabung Pakai Kode Ruang
              </h2>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
                Sudah punya kode dari teman belajar atau mentor? Masukkan kodenya di bawah.
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="join-room-code" className="block text-xs font-extrabold">
                Kode Ruang Mabar
              </label>
              <input
                id="join-room-code"
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="Contoh: G7K4M2"
                maxLength={12}
                className="w-full min-h-[46px] px-4 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-base font-extrabold tracking-widest uppercase"
              />
            </div>

            {joinError && (
              <p role="alert" className="text-xs font-bold text-rose-700 dark:text-rose-300">
                {joinError}
              </p>
            )}

            <button
              type="submit"
              disabled={joining}
              className="w-full min-h-[46px] px-5 rounded-xl border-2 border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#6EE0CC] hover:bg-[#EBF3EF] dark:hover:bg-[#172420] text-sm font-extrabold disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2"
            >
              <IconLink className="w-4 h-4" />
              {joining ? "Menghubungkan..." : "Masuk ke Ruang Mabar"}
            </button>
          </form>

          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-2 text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
            <p className="font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Cara Kerja Ruang Mabar Grup
            </p>
            <ol className="list-decimal pl-4 space-y-1">
              <li>Host membuat ruang dan membagikan kode atau link undangan.</li>
              <li>Seluruh peserta masuk ke lobi (maksimal hingga 20 orang).</li>
              <li>Host menekan Mulai Sesi, semua peserta mengerjakan set soal yang sama serentak.</li>
              <li>Papan peringkat dan pembahasan lengkap terbuka begitu sesi selesai.</li>
            </ol>
          </div>
        </section>
      </div>

      {/* Room History */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Riwayat Ruang Mabar Kamu
          </h2>
          <span className="text-xs font-bold text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
            {history.length} sesi
          </span>
        </div>

        {history.length === 0 ? (
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] py-4 text-center">
            Belum ada riwayat ruang mabar grup. Buat ruang pertama di atas untuk belajar bareng
            teman.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {history.map((item) => (
              <Link
                key={item.code}
                href={`/ruang-belajar/${item.code}`}
                className="rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] p-4 hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                    {item.code}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC]">
                    {item.status === "WAITING"
                      ? "Menunggu Mulai"
                      : item.status === "IN_PROGRESS"
                        ? "Sedang Berjalan"
                        : item.status === "COMPLETED"
                          ? "Selesai"
                          : "Kedaluwarsa"}
                  </span>
                </div>
                <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] truncate">
                  {item.title}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <IconUser className="w-3.5 h-3.5" />
                    {item.participantCount}/{item.maxParticipants} org
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <IconClock className="w-3.5 h-3.5" />
                    {item.questionCount} soal ({Math.round(item.durationSec / 60)}m)
                  </span>
                  <span>
                    {DUEL_SUBTEST_LABELS[item.subtestFilter as DuelSubtestFilter] ??
                      item.subtestFilter}
                  </span>
                  {item.finished && (
                    <span className="inline-flex items-center gap-1 font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                      <IconTrophy className="w-3.5 h-3.5" />
                      {item.myScore}/{item.maxScore}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
