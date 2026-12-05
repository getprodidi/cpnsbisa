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
          <section className="rounded-2xl bg-[#0a1f1b] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-[11px] font-extrabold">
                DATA TERKINI CASN 2026
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Cari &amp; Bandingkan Formasi CPNS / CASN 2026
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Filter berdasarkan instansi, jabatan, lokasi penempatan, dan jurusan pendidikan.
                Cek estimasi gaji serta impor syarat berkas langsung ke Checklist Berkas.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 w-full lg:w-auto lg:shrink-0">
              <Link
                href="/peluang-jurusan"
                className="inline-flex items-center justify-center min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-xs font-extrabold transition-colors text-center"
              >
                Peluang Jurusan
              </Link>
              <Link
                href="/statistik-formasi"
                className="inline-flex items-center justify-center min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors text-center"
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
    <div className="min-h-screen bg-[#F8FAF9] dark:bg-[#08110F] text-[#0d1f1b] dark:text-[#F8FAF9]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-14 space-y-6">
        <div>
          <LandingNavbar isLoggedIn={false} isAdmin={false} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#E4F5EF] via-[#D8EFE7] to-[#CBEAE0] dark:from-[#0c211d] dark:via-[#102B25] dark:to-[#14342D] border-b border-x border-[#BFE0D4] dark:border-[#1F473E] px-5 sm:px-10 py-7 sm:py-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-3xl space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-xs font-extrabold">
                  GRATIS TANPA LOGIN • DATA TERKINI CASN 2026
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#0d1f1b] dark:text-white">
                  Daftar Formasi CPNS &amp; CASN 2026
                </h1>
                <p className="text-sm sm:text-base text-[#182723] dark:text-[#C3D2C8] leading-relaxed">
                  Cari dan bandingkan hingga 3 formasi berdasarkan instansi, nama jabatan, lokasi
                  penempatan, dan kualifikasi pendidikan. Cek estimasi gaji, impor syarat berkas ke
                  checklist, lalu mulai latihan CAT gratis.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Link
                  href="/peluang-jurusan"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-xs sm:text-sm font-extrabold transition-colors"
                >
                  Cek Peluang Jurusan
                </Link>
                <Link
                  href="/statistik-formasi"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[#0a1f1b] hover:bg-[#182723] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  Top Gaji &amp; Statistik 2026
                </Link>
                <Link
                  href="/checklist"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-white/85 dark:bg-[#0D1F1B] text-[#0d1f1b] dark:text-white text-xs sm:text-sm font-bold border border-white dark:border-slate-700"
                >
                  Checklist Berkas
                </Link>
              </div>
            </div>
          </section>
        </div>

        <main id="main-content">{explorer}</main>
      </div>
    </div>
  );
}
