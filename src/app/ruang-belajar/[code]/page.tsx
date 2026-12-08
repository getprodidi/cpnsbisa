import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { getStudyRoomStateForUser } from "@/lib/study-room";
import { RuangBelajarRoomClient } from "./RuangBelajarRoomClient";

export const dynamic = "force-dynamic";

interface RoomPageProps {
  params: Promise<{ code: string }>;
}

export default async function RuangBelajarRoomPage({ params }: RoomPageProps) {
  const { code } = await params;
  const user = await getSessionUser();

  if (!user) {
    redirect(`/login?next=${encodeURIComponent(`/ruang-belajar/${code}`)}`);
  }

  const state = await getStudyRoomStateForUser(code, user.id, user.role === "ADMIN");

  if (!state) {
    return (
      <AppShell user={user} mode="member" title="Ruang Mabar Tidak Ditemukan">
        <div className="max-w-xl mx-auto bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 text-center space-y-3">
          <h1 className="font-editorial text-2xl font-bold">Kode Ruang Tidak Ditemukan</h1>
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            Periksa kembali kode ruang dari temanmu atau buat ruang mabar grup baru.
          </p>
          <Link
            href="/ruang-belajar"
            className="inline-flex items-center min-h-[44px] px-5 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-sm font-bold"
          >
            Kembali ke Lobi Ruang Mabar
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell user={user} mode="member" title={`Ruang Mabar ${state.code}`}>
      <div className="max-w-5xl">
        <RuangBelajarRoomClient initialState={state} />
      </div>
    </AppShell>
  );
}
