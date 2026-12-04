import React from "react";
import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { CpnsLogoMark, IconClock, IconDuel } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  buildDuelStateDto,
  DUEL_SUBTEST_LABELS,
  type DuelSubtestFilter,
  getDuelRoomWithUsersByCode,
  normalizeDuelCode,
  reconcileDuelRoom,
} from "@/lib/duel";
import { DuelRoomClient } from "./DuelRoomClient";

export const dynamic = "force-dynamic";

export default async function DuelRoomPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const cleanCode = normalizeDuelCode(code);
  const [user, rawRoom] = await Promise.all([
    getSessionUser(),
    getDuelRoomWithUsersByCode(cleanCode),
  ]);

  if (!rawRoom) {
    if (!user) {
      return (
        <div className="min-h-screen flex flex-col bg-[#F4F7FB] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]">
          <header className="px-4 sm:px-6 h-16 flex items-center justify-between max-w-4xl w-full mx-auto">
            <Link href="/" className="flex items-center gap-2 min-h-[44px] text-[#1D5CE5] dark:text-[#60A5FA]">
              <CpnsLogoMark className="w-8 h-8" />
              <span className="font-extrabold text-lg text-[#0F172A] dark:text-white">
                CPNS<span className="text-[#1D5CE5] dark:text-[#60A5FA]">bisa!</span>
              </span>
            </Link>
            <ThemeToggle compact />
          </header>
          <main className="flex-1 flex items-center justify-center p-4">
            <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] p-6 text-center space-y-4">
              <h1 className="text-xl font-extrabold">Room Duel Tidak Ditemukan</h1>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
                Kode room <strong className="font-mono">{cleanCode}</strong> tidak terdaftar atau
                sudah kedaluwarsa.
              </p>
              <Link
                href="/login?next=/duel"
                className="inline-flex items-center justify-center w-full min-h-[46px] rounded-xl bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-sm font-bold"
              >
                Masuk &amp; Buat Room Baru
              </Link>
            </div>
          </main>
        </div>
      );
    }

    return (
      <AppShell user={user} mode="member" title={`Room ${cleanCode}`}>
        <div className="max-w-lg mx-auto rounded-2xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] p-6 text-center space-y-4">
          <h2 className="text-xl font-extrabold">Room Duel Tidak Ditemukan</h2>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
            Periksa kembali kode undangan <strong className="font-mono">{cleanCode}</strong> atau
            buat room baru.
          </p>
          <Link
            href="/duel"
            className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-xl bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-sm font-bold"
          >
            Kembali ke Lobby Duel
          </Link>
        </div>
      </AppShell>
    );
  }

  const room = await reconcileDuelRoom(rawRoom);

  // Guest invite preview (no login required to inspect challenge details!)
  if (!user) {
    const nextUrl = `/duel/${room.code}`;
    const subtestLabel =
      DUEL_SUBTEST_LABELS[room.subtestFilter as DuelSubtestFilter] ?? room.subtestFilter;
    const isJoinable = room.status === "WAITING" && !room.opponentId;

    return (
      <div className="min-h-screen flex flex-col bg-[#F4F7FB] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]">
        <header className="px-4 sm:px-6 h-16 flex items-center justify-between max-w-4xl w-full mx-auto">
          <Link href="/" className="flex items-center gap-2 min-h-[44px] text-[#1D5CE5] dark:text-[#60A5FA]">
            <CpnsLogoMark className="w-8 h-8" />
            <span className="font-extrabold text-lg text-[#0F172A] dark:text-white">
              CPNS<span className="text-[#1D5CE5] dark:text-[#60A5FA]">bisa!</span>
            </span>
          </Link>
          <ThemeToggle compact />
        </header>

        <main id="main-content" className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121728] text-[#D9FA4D] text-xs font-extrabold">
                <IconDuel className="w-3.5 h-3.5" />
                <span>UNDANGAN DUEL 1V1 • ROOM {room.code}</span>
              </span>
              <h1 className="text-2xl font-extrabold tracking-tight pt-1">
                {room.host.name} Menantangmu Tryout Cepat!
              </h1>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
                {isJoinable
                  ? "Masuk atau buat akun gratis dalam beberapa detik untuk langsung tanding 1 lawan 1."
                  : "Status room: " + (room.status === "COMPLETED" ? "Duel sudah selesai" : "Duel sedang berjalan")}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-xl bg-[#F4F7FB] dark:bg-[#1E293B]">
                <p className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">Mode</p>
                <p className="text-xs sm:text-sm font-extrabold mt-0.5">{subtestLabel}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F4F7FB] dark:bg-[#1E293B]">
                <p className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">Jumlah</p>
                <p className="text-xs sm:text-sm font-extrabold mt-0.5">{room.questionCount} Soal</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F4F7FB] dark:bg-[#1E293B]">
                <p className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8] flex items-center justify-center gap-1">
                  <IconClock className="w-3 h-3" />
                  <span>Durasi</span>
                </p>
                <p className="text-xs sm:text-sm font-extrabold mt-0.5">
                  {Math.round(room.durationSec / 60)} Menit
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                href={`/register?next=${encodeURIComponent(nextUrl)}`}
                className="flex items-center justify-center w-full min-h-[48px] rounded-xl bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-sm font-extrabold transition-colors"
              >
                Daftar Gratis &amp; Gabung Duel
              </Link>
              <Link
                href={`/login?next=${encodeURIComponent(nextUrl)}`}
                className="flex items-center justify-center w-full min-h-[46px] rounded-xl border border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#1E293B] hover:border-[#1D5CE5] text-sm font-bold transition-colors"
              >
                Sudah Punya Akun? Masuk Sekarang
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const initialState = await buildDuelStateDto(room, user.id);

  return (
    <AppShell user={user} mode="member" title={`Duel Room ${room.code}`}>
      <DuelRoomClient initialState={initialState} currentUserId={user.id} />
    </AppShell>
  );
}
