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
        <div className="min-h-screen flex flex-col bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
          <header className="px-4 sm:px-6 h-16 flex items-center justify-between max-w-4xl w-full mx-auto">
            <Link href="/" className="flex items-center gap-2 min-h-[44px] text-[#117560] dark:text-[#5EEAD4]">
              <CpnsLogoMark className="w-8 h-8" />
              <span className="font-extrabold text-lg text-[#101A17] dark:text-white">
                CPNS<span className="text-[#117560] dark:text-[#5EEAD4]">bisa!</span>
              </span>
            </Link>
            <ThemeToggle compact />
          </header>
          <main className="flex-1 flex items-center justify-center p-4">
            <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-6 text-center space-y-4">
              <h1 className="text-xl font-extrabold">Room Duel Tidak Ditemukan</h1>
              <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
                Kode room <strong className="font-mono">{cleanCode}</strong> tidak terdaftar atau
                sudah kedaluwarsa.
              </p>
              <Link
                href="/login?next=/duel"
                className="inline-flex items-center justify-center w-full min-h-[46px] rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-sm font-bold"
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
        <div className="max-w-lg mx-auto rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-6 text-center space-y-4">
          <h2 className="text-xl font-extrabold">Room Duel Tidak Ditemukan</h2>
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            Periksa kembali kode undangan <strong className="font-mono">{cleanCode}</strong> atau
            buat room baru.
          </p>
          <Link
            href="/duel"
            className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-sm font-bold"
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
      <div className="min-h-screen flex flex-col bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
        <header className="px-4 sm:px-6 h-16 flex items-center justify-between max-w-4xl w-full mx-auto">
          <Link href="/" className="flex items-center gap-2 min-h-[44px] text-[#117560] dark:text-[#5EEAD4]">
            <CpnsLogoMark className="w-8 h-8" />
            <span className="font-extrabold text-lg text-[#101A17] dark:text-white">
              CPNS<span className="text-[#117560] dark:text-[#5EEAD4]">bisa!</span>
            </span>
          </Link>
          <ThemeToggle compact />
        </header>

        <main id="main-content" className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold">
                <IconDuel className="w-3.5 h-3.5" />
                <span>UNDANGAN DUEL 1V1 • ROOM {room.code}</span>
              </span>
              <h1 className="font-editorial text-2xl font-semibold tracking-tight pt-1">
                {room.status === "WAITING"
                  ? `${room.host.name} Menantangmu Tryout Cepat!`
                  : "Undangan Duel Tryout Cepat 1v1"}
              </h1>
              <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
                {isJoinable
                  ? "Masuk atau buat akun gratis dalam beberapa detik untuk langsung tanding 1 lawan 1."
                  : "Status room: " + (room.status === "COMPLETED" ? "Duel sudah selesai" : "Duel sedang berjalan")}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320]">
                <p className="text-[11px] font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">Mode</p>
                <p className="text-xs sm:text-sm font-extrabold mt-0.5">{subtestLabel}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320]">
                <p className="text-[11px] font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">Jumlah</p>
                <p className="text-xs sm:text-sm font-extrabold mt-0.5">{room.questionCount} Soal</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320]">
                <p className="text-[11px] font-semibold text-[#3B4A45] dark:text-[#9FB2AA] flex items-center justify-center gap-1">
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
                className="flex items-center justify-center w-full min-h-[48px] rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-sm font-extrabold transition-colors"
              >
                Daftar Gratis &amp; Gabung Duel
              </Link>
              <Link
                href={`/login?next=${encodeURIComponent(nextUrl)}`}
                className="flex items-center justify-center w-full min-h-[46px] rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] hover:border-[#117560] text-sm font-bold transition-colors"
              >
                Sudah Punya Akun? Masuk Sekarang
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const initialState = await buildDuelStateDto(room, user.id, user.role === "ADMIN");

  return (
    <AppShell user={user} mode="member" title={`Duel Room ${room.code}`}>
      <DuelRoomClient initialState={initialState} currentUserId={user.id} />
    </AppShell>
  );
}
