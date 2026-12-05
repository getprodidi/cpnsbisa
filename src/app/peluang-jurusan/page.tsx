import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { getCasnFormasiStats, getCasnMajorOpportunity } from "@/lib/casn-formasi";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { PeluangJurusanClient } from "./PeluangJurusanClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cek Peluang Jurusan CPNS & CASN 2026 | CPNSbisa!",
  description:
    "Pilih jurusan kuliah atau pendidikanmu untuk melihat jumlah formasi CASN 2026 yang terbuka, estimasi gaji tertinggi, dan instansi dengan kuota terbanyak secara real-time.",
  alternates: { canonical: "/peluang-jurusan" },
};

export default async function PeluangJurusanPage({
  searchParams,
}: {
  searchParams: Promise<{ jurusan?: string }>;
}) {
  const [{ jurusan }, user, stats] = await Promise.all([
    searchParams,
    getSessionUser(),
    getCasnFormasiStats(),
  ]);

  const popularMajors = stats.topPendidikan.slice(0, 10).map((p) => p.name);
  const initialJurusan = (jurusan || popularMajors[0] || "S-1 AKUNTANSI").trim();
  const initialData = await getCasnMajorOpportunity(initialJurusan);

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Peluang Jurusan">
        <div className="space-y-5">
          <section className="rounded-2xl bg-[#0a1f1b] text-white p-5 sm:p-6 space-y-1.5">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-[11px] font-extrabold">
              DATA LIVE BKN 2026
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Cek Peluang Jurusanmu di CASN 2026
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Ketik atau pilih jurusan pendidikanmu untuk melihat jumlah formasi terbuka, estimasi
              gaji tertinggi, dan instansi dengan kuota terbanyak.
            </p>
          </section>
          <PeluangJurusanClient popularMajors={popularMajors} initialData={initialData} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF9] dark:bg-[#08110F] text-[#0d1f1b] dark:text-[#F8FAF9]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-16 space-y-6">
        <div>
          <LandingNavbar isLoggedIn={false} isAdmin={false} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#E4F5EF] via-[#D8EFE7] to-[#CBEAE0] dark:from-[#0c211d] dark:via-[#102B25] dark:to-[#14342D] border-b border-x border-[#BFE0D4] dark:border-[#1F473E] px-5 sm:px-10 py-8 sm:py-10">
            <div className="max-w-3xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-xs font-extrabold">
                GRATIS TANPA LOGIN • DATA LIVE BKN 2026
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#0d1f1b] dark:text-white">
                Cek Peluang Jurusanmu di CASN 2026
              </h1>
              <p className="text-sm sm:text-base text-[#182723] dark:text-[#C3D2C8] leading-relaxed">
                Ketik atau pilih jurusan pendidikanmu untuk langsung melihat berapa banyak formasi
                terbuka, estimasi gaji tertinggi, dan instansi mana yang paling banyak membuka kuota.
              </p>
            </div>
          </section>
        </div>

        <main id="main-content">
          <PeluangJurusanClient
            popularMajors={popularMajors}
            initialData={initialData}
          />
        </main>
      </div>
    </div>
  );
}
