import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import {
  getCasnEvents,
  getCasnFormasiDetail,
  queryCasnFormasi,
} from "@/lib/casn-formasi";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { FormasiExplorer } from "./FormasiExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Daftar Formasi CPNS & CASN 2026 (Cari Jabatan, Gaji & Syarat)",
  description:
    "Cari ribuan formasi CPNS dan PPPK 2026 berdasarkan instansi, jabatan, lokasi penempatan, jenis formasi, dan jurusan pendidikan lengkap dengan estimasi gaji serta syarat administrasi.",
  alternates: { canonical: "/formasi" },
};

export default async function PublicFormasiPage({
  searchParams,
}: {
  searchParams: Promise<{ instansi?: string }>;
}) {
  const [{ instansi: rawInstansi }, user, events] = await Promise.all([
    searchParams,
    getSessionUser(),
    getCasnEvents(),
  ]);
  const defaultEventId = events[0]?.event_id ?? "01a1f6d0-b9de-7098-8ffc-ea929f5ad285";
  const requestedInstansi = typeof rawInstansi === "string" ? rawInstansi.trim().slice(0, 160) : "";

  let initialQuery = {
    eventId: defaultEventId,
    total: 0,
    totalKebutuhan: 0,
    hasMore: false,
    items: [] as Awaited<ReturnType<typeof queryCasnFormasi>>["items"],
    facets: {
      totalRows: 0,
      totalKebutuhan: 0,
      instansi: [] as NonNullable<Awaited<ReturnType<typeof queryCasnFormasi>>["facets"]>["instansi"],
      jenisFormasi: [] as NonNullable<Awaited<ReturnType<typeof queryCasnFormasi>>["facets"]>["jenisFormasi"],
      groupPendidikan: [] as string[],
      jabatanCount: 0,
      lokasiCount: 0,
      pendidikanCount: 0,
    },
  };

  let initialDetail = null;
  let initialInstansi = "";

  try {
    const q = await queryCasnFormasi({
      eventId: defaultEventId,
      instansi: requestedInstansi || undefined,
      page: 1,
      limit: 20,
      includeFacets: true,
    });
    const matchedInst = requestedInstansi
      ? q.facets?.instansi.find((f) => f.name.toLowerCase() === requestedInstansi.toLowerCase())
      : undefined;
    initialInstansi = matchedInst?.name ?? "";

    initialQuery = {
      eventId: q.eventId,
      total: q.total,
      totalKebutuhan: q.totalKebutuhan,
      hasMore: q.hasMore,
      items: q.items,
      facets: q.facets ?? initialQuery.facets,
    };
    if (q.items.length > 0) {
      initialDetail = await getCasnFormasiDetail(q.eventId, q.items[0].id);
    }
  } catch (err) {
    console.error("[/formasi] initial load fallback:", err);
  }

  const explorer = (
    <FormasiExplorer
      initialEvents={events}
      initialEventId={initialQuery.eventId}
      initialInstansi={initialInstansi}
      initialItems={initialQuery.items}
      initialTotal={initialQuery.total}
      initialTotalKebutuhan={initialQuery.totalKebutuhan}
      initialHasMore={initialQuery.hasMore}
      initialFacets={initialQuery.facets}
      initialDetail={initialDetail}
      isLoggedIn={Boolean(user)}
    />
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Cari Formasi 2026">
        <div className="space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
                Data terkini CASN 2026
              </p>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold tracking-[-0.015em]">
                Cari &amp; Bandingkan Formasi CPNS / CASN 2026
              </h2>
              <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
                Filter berdasarkan instansi, jabatan, lokasi penempatan, dan jurusan pendidikan.
                Cek estimasi gaji serta impor syarat berkas langsung ke Checklist Berkas.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 w-full lg:w-auto lg:shrink-0">
              <Link
                href="/peluang-jurusan"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors text-center"
              >
                Peluang Jurusan
              </Link>
              <Link
                href="/statistik-formasi"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] text-xs font-semibold transition-colors text-center"
              >
                Statistik &amp; Top Gaji
              </Link>
            </div>
          </section>
          {explorer}
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • Data terkini CASN 2026
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
                Daftar Formasi CPNS &amp; CASN 2026
              </h1>
              <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[62ch]">
                Cari dan bandingkan hingga 3 formasi berdasarkan instansi, nama jabatan, lokasi
                penempatan, dan kualifikasi pendidikan. Cek estimasi gaji, impor syarat berkas ke
                checklist, lalu mulai latihan CAT gratis.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                href="/peluang-jurusan"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-semibold transition-colors"
              >
                Cek Peluang Jurusan
              </Link>
              <Link
                href="/statistik-formasi"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-semibold border border-[#DDDAD0] dark:border-[#25302C] transition-colors"
              >
                Top Gaji &amp; Statistik 2026
              </Link>
              <Link
                href="/checklist"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-semibold border border-[#DDDAD0] dark:border-[#25302C] transition-colors"
              >
                Checklist Berkas
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-14">
        {explorer}
      </main>
    </div>
  );
}
