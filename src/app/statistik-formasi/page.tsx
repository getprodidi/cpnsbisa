import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { getCasnEvents, getCasnFormasiStats } from "@/lib/casn-formasi";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { InstansiLogo } from "@/components/InstansiLogo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Statistik Formasi & Top Gaji CPNS CASN 2026 | CPNSbisa!",
  description:
    "Lihat Top 15 formasi CPNS 2026 dengan estimasi gaji tertinggi, ranking instansi kuota terbanyak, dan 15 jurusan kuliah paling banyak dicari di CASN 2026.",
  alternates: { canonical: "/statistik-formasi" },
};

function fmtNum(n: number): string {
  return new Intl.NumberFormat("id-ID").format(n);
}

function fmtRp(n: number | null): string {
  if (!n || n <= 0) return "-";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default async function StatistikFormasiPage({
  searchParams,
}: {
  searchParams: Promise<{ event?: string }>;
}) {
  const [{ event: requestedEvent }, user, events] = await Promise.all([
    searchParams,
    getSessionUser(),
    getCasnEvents(),
  ]);

  const stats = await getCasnFormasiStats(requestedEvent);
  const maxQuota = Math.max(...stats.topInstansiByQuota.map((i) => i.kebutuhan), 1);
  const maxPend = Math.max(...stats.topPendidikan.map((p) => p.formasiCount), 1);

  const statsBody = (
    <div className="space-y-6">
      {/* Event Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {events.map((ev) => {
          const active = ev.event_id === stats.eventId;
          return (
            <a
              key={ev.event_id}
              href={`/statistik-formasi?event=${ev.event_id}`}
              className={`shrink-0 inline-flex items-center min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-bold border transition-colors ${
                active
                  ? "bg-[#3445C2] text-white border-[#3445C2]"
                  : "bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] border-[#DCE4F0] dark:border-[#263348] hover:border-[#3445C2]"
              }`}
            >
              {ev.nama_event}
            </a>
          );
        })}
      </div>

      {/* 4 Summary KPI Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E9F8] dark:border-[#263348] p-5">
          <p className="text-xs font-bold text-[#64748B] dark:text-[#94A3B8]">Total Formasi</p>
          <p className="text-2xl sm:text-3xl font-extrabold tabular-nums mt-1 text-[#3445C2] dark:text-[#93B4FF]">
            {fmtNum(stats.totalFormasi)}
          </p>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
            {stats.instansiCount} instansi aktif
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E9F8] dark:border-[#263348] p-5">
          <p className="text-xs font-bold text-[#64748B] dark:text-[#94A3B8]">Total Kebutuhan Kuota</p>
          <p className="text-2xl sm:text-3xl font-extrabold tabular-nums mt-1 text-emerald-700 dark:text-emerald-400">
            {fmtNum(stats.totalKebutuhan)}
          </p>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">Posisi tersedia</p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E9F8] dark:border-[#263348] p-5">
          <p className="text-xs font-bold text-[#64748B] dark:text-[#94A3B8]">Gaji Tertinggi Tercatat</p>
          <p className="text-xl sm:text-2xl font-extrabold tabular-nums mt-1 text-[#111318] dark:text-white">
            {fmtRp(stats.highestSalaryMax)}
          </p>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">Batas atas estimasi</p>
        </div>
        <div className="rounded-2xl bg-[#D9FA4D] text-[#111318] p-5">
          <p className="text-xs font-bold">Rata-rata Batas Atas Gaji</p>
          <p className="text-xl sm:text-2xl font-extrabold tabular-nums mt-1">
            {fmtRp(stats.avgSalaryMax)}
          </p>
          <p className="text-xs mt-1">Dari formasi yang mencantumkan gaji</p>
        </div>
      </section>

      {/* Top 15 Gaji Tertinggi */}
      <section className="rounded-3xl bg-white dark:bg-[#111827] border border-[#E5E9F8] dark:border-[#263348] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold">
              Top 15 Formasi dengan Estimasi Gaji Tertinggi
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8]">
              Dikelompokkan per kombinasi instansi dan jabatan agar variasi posisi terlihat jelas.
            </p>
          </div>
          <Link
            href="/formasi"
            className="inline-flex items-center min-h-[44px] text-xs font-bold text-[#3445C2] dark:text-[#93B4FF] hover:underline"
          >
            Jelajahi semua di Cari Formasi
          </Link>
        </div>

        {stats.topSalaryPositions.length === 0 ? (
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
            Data estimasi penghasilan tidak dicantumkan pada event seleksi ini.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-[#64748B] dark:text-[#94A3B8] border-b border-[#E5E9F8] dark:border-[#263348]">
                <tr>
                  <th className="py-2.5 pr-3 w-10">#</th>
                  <th className="py-2.5 px-2">Jabatan &amp; Instansi</th>
                  <th className="py-2.5 px-2">Jenis</th>
                  <th className="py-2.5 px-2 text-right">Kuota</th>
                  <th className="py-2.5 pl-2 text-right">Estimasi Penghasilan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E9F8] dark:divide-[#263348]">
                {stats.topSalaryPositions.map((row, idx) => (
                  <tr key={`${row.instansi}-${row.namaJabatan}`}>
                    <td className="py-3 pr-3 font-extrabold tabular-nums text-[#3445C2] dark:text-[#93B4FF]">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-2">
                      <p className="font-bold text-[#111318] dark:text-white leading-snug">
                        {row.namaJabatan}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{row.instansi}</p>
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[11px] font-bold">
                        {row.jenisPengadaan}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right font-bold tabular-nums whitespace-nowrap">
                      {fmtNum(row.jumlah)}
                    </td>
                    <td className="py-3 pl-2 text-right font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                      {row.penghasilanMin
                        ? `${fmtRp(row.penghasilanMin)} - ${fmtRp(row.penghasilanMax)}`
                        : fmtRp(row.penghasilanMax)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 2-Col: Top Instansi by Quota + Top Pendidikan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-3xl bg-white dark:bg-[#111827] border border-[#E5E9F8] dark:border-[#263348] p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-extrabold">Instansi dengan Kuota Terbanyak</h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Diurutkan berdasarkan total kebutuhan orang terbanyak.
            </p>
          </div>
          <div className="space-y-3.5">
            {stats.topInstansiByQuota.map((ins) => {
              const pct = Math.max(8, Math.round((ins.kebutuhan / maxQuota) * 100));
              return (
                <div key={ins.name} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="flex items-center gap-2.5 min-w-0 font-bold">
                      <InstansiLogo name={ins.name} size="sm" />
                      <span className="truncate">{ins.name}</span>
                    </span>
                    <span className="font-extrabold tabular-nums text-[#3445C2] dark:text-[#93B4FF] shrink-0">
                      {fmtNum(ins.kebutuhan)} kuota
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#F1F5F9] dark:bg-[#1E293B] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#3445C2] dark:bg-[#60A5FA]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    <span>{fmtNum(ins.formasiCount)} titik formasi</span>
                    {ins.avgSalaryMax && <span>Rata-rata atas: {fmtRp(ins.avgSalaryMax)}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl bg-white dark:bg-[#111827] border border-[#E5E9F8] dark:border-[#263348] p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-extrabold">15 Jurusan Pendidikan Paling Banyak Dicari</h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Jumlah formasi yang menerima kualifikasi pendidikan tersebut.
            </p>
          </div>
          {stats.topPendidikan.length === 0 ? (
            <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
              Detail kualifikasi jurusan tidak terpisah pada event seleksi ini.
            </p>
          ) : (
            <div className="space-y-3">
              {stats.topPendidikan.map((p) => {
                const pct = Math.max(8, Math.round((p.formasiCount / maxPend) * 100));
                return (
                  <div key={p.name} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold truncate">{p.name}</span>
                      <span className="font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400 shrink-0">
                        {fmtNum(p.formasiCount)} formasi
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#F1F5F9] dark:bg-[#1E293B] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Distribusi Jenis Formasi + CTA */}
      <section className="rounded-3xl bg-[#121728] text-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-extrabold text-[#D9FA4D] uppercase tracking-wider">
            Distribusi Jenis Formasi ({stats.namaEvent})
          </p>
          <div className="flex flex-wrap gap-2">
            {stats.jenisFormasiDist.map((jf) => (
              <span
                key={jf.name}
                className="px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold"
              >
                {jf.name}: <span className="text-[#D9FA4D]">{fmtNum(jf.kebutuhan)}</span> kuota
              </span>
            ))}
          </div>
        </div>
        <Link
          href={user ? "/tryouts/skd" : "/register"}
          className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[#D9FA4D] hover:bg-[#C8F03A] text-[#111318] text-sm font-extrabold shrink-0"
        >
          {user ? "Mulai Latihan CAT Sekarang →" : "Daftar Gratis & Latihan CAT →"}
        </Link>
      </section>
    </div>
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Statistik & Top Gaji">
        <div className="space-y-5">
          <section className="rounded-2xl bg-[#121728] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9FA4D] text-[#111318] text-[11px] font-extrabold">
                ANALITIK LIVE BKN 2026
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Statistik Formasi, Top Gaji &amp; Jurusan Terbanyak 2026
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Ringkasan {fmtNum(stats.totalFormasi)} formasi dan {fmtNum(stats.totalKebutuhan)}{" "}
                kebutuhan kuota untuk strategi pemilihan instansi dan jabatan.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                href="/formasi"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#D9FA4D] hover:bg-[#C8F03A] text-[#111318] text-xs font-extrabold transition-colors"
              >
                Cari Formasi
              </Link>
              <Link
                href="/checklist"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
              >
                Checklist Berkas
              </Link>
            </div>
          </section>
          {statsBody}
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#111318] dark:text-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-14 space-y-6">
        <div>
          <LandingNavbar isLoggedIn={false} isAdmin={false} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#CBE0FD] via-[#B2D3FC] to-[#8BC0FB] dark:from-[#122346] dark:via-[#162D5B] dark:to-[#1B356B] border-b border-x border-[#C3DBFA] dark:border-[#243B6B] px-5 sm:px-10 py-7 sm:py-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="max-w-3xl space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#D9FA4D] text-[#111318] text-xs font-extrabold">
                  ANALITIK PUBLIK CASN 2026 • DATA LIVE BKN
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#111318] dark:text-white">
                  Statistik Formasi, Top Gaji &amp; Jurusan Terbanyak 2026
                </h1>
                <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                  Ringkasan data {fmtNum(stats.totalFormasi)} formasi dan {fmtNum(stats.totalKebutuhan)}{" "}
                  kebutuhan kuota untuk membantu kamu menentukan strategi pemilihan instansi dan jabatan.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href="/formasi"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#121728] hover:bg-[#1E293B] text-white text-sm font-bold transition-colors"
                >
                  Cari &amp; Bandingkan Formasi →
                </Link>
                <Link
                  href="/checklist"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-white/85 dark:bg-[#0F172A] text-[#111318] dark:text-white text-sm font-bold border border-white dark:border-slate-700"
                >
                  Checklist Berkas
                </Link>
              </div>
            </div>
          </section>
        </div>

        <main id="main-content">{statsBody}</main>
      </div>
    </div>
  );
}
