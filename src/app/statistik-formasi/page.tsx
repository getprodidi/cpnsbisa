import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { getCasnEvents, getCasnFormasiStats } from "@/lib/casn-formasi";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { InstansiLogo } from "@/components/InstansiLogo";
import { BknPelamarBoard } from "@/components/BknPelamarBoard";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { PreSubmitToolsStrip } from "@/components/PreSubmitToolsStrip";
import { SkdConversionStrip } from "@/components/SkdConversionStrip";
import { GuestHotsPreviewWidget } from "@/components/GuestHotsPreviewWidget";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/statistik-formasi",
  title: "Statistik Formasi & Top Gaji CPNS 2026",
  description:
    "Lihat Top 15 formasi CPNS 2026 dengan estimasi gaji tertinggi, ranking instansi berkuota terbanyak, dan 15 jurusan paling dicari di CASN 2026.",
});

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
              className={`shrink-0 inline-flex items-center min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                active
                  ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-transparent"
                  : "bg-white dark:bg-[#131917] text-[#3B4A45] dark:text-[#D8E2DD] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
              }`}
            >
              {ev.nama_event}
            </a>
          );
        })}
      </div>

      {/* 4 Summary KPI Cards (unified calm neutral cards) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5">
          <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Total Formasi</p>
          <p className="text-2xl sm:text-3xl font-extrabold tabular-nums mt-1 text-[#101A17] dark:text-[#F2F7F4]">
            {fmtNum(stats.totalFormasi)}
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] mt-1">
            {stats.instansiCount} instansi aktif
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5">
          <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Total Kebutuhan Kuota</p>
          <p className="text-2xl sm:text-3xl font-extrabold tabular-nums mt-1 text-[#101A17] dark:text-[#F2F7F4]">
            {fmtNum(stats.totalKebutuhan)}
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] mt-1">Posisi tersedia</p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5">
          <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Gaji Tertinggi Tercatat</p>
          <p className="text-xl sm:text-2xl font-extrabold tabular-nums mt-1 text-[#101A17] dark:text-[#F2F7F4]">
            {fmtRp(stats.highestSalaryMax)}
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] mt-1">Batas atas estimasi</p>
        </div>
        <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-5">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">Rata-rata Batas Atas Gaji</p>
          <p className="text-xl sm:text-2xl font-extrabold tabular-nums mt-1 text-[#101A17] dark:text-[#F2F7F4]">
            {fmtRp(stats.avgSalaryMax)}
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] mt-1">Dari formasi yang mencantumkan gaji</p>
        </div>
      </section>

      {/* Rekap Pelamar & Submit Resmi BKN (23 Instansi CASN Nasional 2026) */}
      {stats.pelamarSnapshot && (
        <BknPelamarBoard
          rows={stats.pelamarSnapshot.rows}
          defaultExpanded
          collapsible={false}
        />
      )}

      <PreSubmitToolsStrip />

      <SkdConversionStrip
        isLoggedIn={Boolean(user)}
        contextLabel="Sambil pantau rasio pelamar 23 instansi, cek skor aman SKD 2026"
      />

      {/* High-traffic guest conversion banner (Statistik Formasi is #3 most visited page) */}
      {!user && (
        <>
          <GuestHotsPreviewWidget
            nextPath="/tryouts/skd"
            contextLabel="Sambil Cek Statistik Pelamar, Uji Dulu 3 Soal HOTS SKD 2026"
          />
          <GoogleOneClickBanner
            nextPath="/onboarding"
            title="Sudah incar instansi dari statistik di atas? Simpan targetmu dalam 1 klik"
            description="Masuk gratis dengan Google untuk mengunci target instansi & formasi SKB, unduh Kartu Target PNG otomatis, dan mulai latihan CAT SKD ber-timer."
          />
        </>
      )}

      {/* Top 15 Gaji Tertinggi */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold">
              Top 15 Formasi dengan Estimasi Gaji Tertinggi
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
              Dikelompokkan per kombinasi instansi dan jabatan agar variasi posisi terlihat jelas.
            </p>
          </div>
          <Link
            href="/formasi"
            className="inline-flex items-center min-h-[44px] text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline"
          >
            Jelajahi semua di Cari Formasi
          </Link>
        </div>

        {stats.topSalaryPositions.length === 0 ? (
          <p className="text-sm text-[#525E59] dark:text-[#9FB2AA]">
            Data estimasi penghasilan tidak dicantumkan pada event seleksi ini.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-[#525E59] dark:text-[#9FB2AA] border-b border-[#E5E3DB] dark:border-[#25302C]">
                <tr>
                  <th className="py-2.5 pr-3 w-10">#</th>
                  <th className="py-2.5 px-2">Jabatan &amp; Instansi</th>
                  <th className="py-2.5 px-2">Jenis</th>
                  <th className="py-2.5 px-2 text-right">Kuota</th>
                  <th className="py-2.5 pl-2 text-right">Estimasi Penghasilan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                {stats.topSalaryPositions.map((row, idx) => (
                  <tr key={`${row.instansi}-${row.namaJabatan}`}>
                    <td className="py-3 pr-3 font-semibold tabular-nums text-[#525E59] dark:text-[#9FB2AA]">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-2">
                      <p className="font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                        {row.namaJabatan}
                      </p>
                      <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">{row.instansi}</p>
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-lg bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] text-[11px] font-semibold">
                        {row.jenisPengadaan}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right font-semibold tabular-nums whitespace-nowrap">
                      {fmtNum(row.jumlah)}
                    </td>
                    <td className="py-3 pl-2 text-right font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] whitespace-nowrap">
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
        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-extrabold">Instansi dengan Kuota Terbanyak</h2>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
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
                    <span className="font-extrabold tabular-nums text-[#117560] dark:text-[#5EEAD4] shrink-0">
                      {fmtNum(ins.kebutuhan)} kuota
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#117560] dark:bg-[#6EE0CC]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                    <span>
                      {fmtNum(ins.formasiCount)} titik formasi
                      {ins.avgSalaryMax ? ` • Rata-rata atas: ${fmtRp(ins.avgSalaryMax)}` : ""}
                    </span>
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/kartu-target?instansi=${encodeURIComponent(ins.name)}`}
                        className="font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
                      >
                        Kartu Target PNG
                      </Link>
                      <Link
                        href={`/formasi?instansi=${encodeURIComponent(ins.name)}`}
                        className="font-semibold text-[#3B4A45] dark:text-[#C5D3CD] hover:underline"
                      >
                        Lihat Formasi
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-extrabold">15 Jurusan Pendidikan Paling Banyak Dicari</h2>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              Jumlah formasi yang menerima kualifikasi pendidikan tersebut.
            </p>
          </div>
          {stats.topPendidikan.length === 0 ? (
            <p className="text-sm text-[#525E59] dark:text-[#9FB2AA]">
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
                      <span className="font-bold tabular-nums text-[#0F6855] dark:text-[#7FD9C8] shrink-0">
                        {fmtNum(p.formasiCount)} formasi
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#528C7E] dark:bg-[#49A594]"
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
      <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] uppercase tracking-wider">
            Distribusi Jenis Formasi ({stats.namaEvent})
          </p>
          <div className="flex flex-wrap gap-2">
            {stats.jenisFormasiDist.map((jf) => (
              <span
                key={jf.name}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] text-xs font-semibold text-[#3B4A45] dark:text-[#D8E2DD]"
              >
                {jf.name}: <span className="text-[#101A17] dark:text-[#F2F7F4] font-bold">{fmtNum(jf.kebutuhan)}</span> kuota
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/passing-grade"
            className="inline-flex items-center justify-center min-h-[46px] px-4 rounded-xl bg-white hover:bg-[#FAF9F5] dark:bg-[#131917] dark:hover:bg-[#1B2320] border border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] text-sm font-semibold transition-colors"
          >
            Cek Passing Grade 2026
          </Link>
          <Link
            href="/contoh-soal"
            className="inline-flex items-center justify-center min-h-[46px] px-4 rounded-xl bg-white hover:bg-[#FAF9F5] dark:bg-[#131917] dark:hover:bg-[#1B2320] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] text-sm font-semibold transition-colors"
          >
            40 Contoh Soal SKD
          </Link>
          <Link
            href={user ? "/tryouts/skd" : "/register"}
            className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
          >
            {user ? "Mulai Latihan CAT Sekarang" : "Daftar Gratis & Latihan CAT"}
          </Link>
        </div>
      </section>
    </div>
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Statistik & Top Gaji">
        <div className="space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
                Analitik live BKN 2026
              </p>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold tracking-[-0.015em]">
                Statistik Formasi, Top Gaji &amp; Jurusan Terbanyak 2026
              </h2>
              <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
                Ringkasan {fmtNum(stats.totalFormasi)} formasi dan {fmtNum(stats.totalKebutuhan)}{" "}
                kebutuhan kuota untuk strategi pemilihan instansi dan jabatan.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                href="/kuadran-emas"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
              >
                Peta Kuadran Emas 2D
              </Link>
              <Link
                href="/formasi"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] text-xs font-semibold transition-colors"
              >
                Cari Formasi
              </Link>
              <Link
                href="/checklist"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] text-xs font-semibold transition-colors"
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
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Statistik Formasi, Top Gaji & Pelamar CPNS CASN 2026",
            description:
              "Ringkasan statistik live BKN 2026: Top 15 formasi gaji tertinggi, ranking instansi kuota terbanyak, rekap pelamar 23 instansi, dan 15 jurusan paling banyak dicari.",
            path: "/statistik-formasi",
            category: "ReferenceApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Statistik Formasi 2026", path: "/statistik-formasi" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Analitik publik CASN 2026 • Data live BKN
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
                Statistik Formasi, Top Gaji &amp; Jurusan Terbanyak 2026
              </h1>
              <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
                Ringkasan data {fmtNum(stats.totalFormasi)} formasi dan {fmtNum(stats.totalKebutuhan)}{" "}
                kebutuhan kuota untuk membantu kamu menentukan strategi pemilihan instansi dan jabatan.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                href="/kuadran-emas"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
              >
                Peta Kuadran Emas 2D
              </Link>
              <Link
                href="/formasi"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-sm font-semibold border border-[#DDDAD0] dark:border-[#25302C] transition-colors"
              >
                Cari &amp; Bandingkan Formasi
              </Link>
              <Link
                href="/checklist"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-sm font-semibold border border-[#DDDAD0] dark:border-[#25302C] transition-colors"
              >
                Checklist Berkas
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-14">
        {statsBody}
      </main>
      <SiteFooter />
    </div>
  );
}
