"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { LowCompetitionResult } from "@/lib/casn-formasi";
import { IconArrowRight, IconSearch, IconTarget } from "@/components/Icons";
import { SkbStatusBadge } from "@/components/SkbBadge";

interface FormasiSepiClientProps {
  initialData: LowCompetitionResult;
}

const POPULAR_MAJORS = [
  "Teknik Informatika",
  "Akuntansi",
  "Ilmu Hukum",
  "Manajemen",
  "Keperawatan",
  "Pendidikan",
  "Administrasi Publik",
  "Kesehatan Masyarakat",
];

function formatRupiahShort(val: number | null): string {
  if (!val || val <= 0) return "Tidak dicantumkan";
  return `Rp ${(val / 1_000_000).toFixed(1).replace(".", ",")} jt`;
}

function tierBadgeClass(tier: LowCompetitionResult["items"][number]["tier"]): string {
  if (tier === "Sangat Longgar" || tier === "Longgar") {
    return "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60";
  }
  if (tier === "Menengah") {
    return "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60";
  }
  if (tier === "Ketat") {
    return "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/60";
  }
  return "bg-[#FAF9F5] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA] border-[#E5E3DB] dark:border-[#25302C]";
}

export function FormasiSepiClient({ initialData }: FormasiSepiClientProps) {
  const [jurusan, setJurusan] = useState<string>(initialData.jurusan);
  const [jenis, setJenis] = useState<string>(initialData.jenis || "semua");
  const [skbMode, setSkbMode] = useState<string>("");
  const [sort, setSort] = useState<string>(initialData.sort || "peluang");
  const [data, setData] = useState<LowCompetitionResult>(initialData);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function runQuery(nextJurusan: string, nextJenis: string, nextSort: string, nextSkbMode: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const qs = new URLSearchParams({
        jurusan: nextJurusan.trim(),
        jenis: nextJenis,
        sort: nextSort,
        limit: "20",
      });
      if (nextSkbMode) qs.set("skbMode", nextSkbMode);
      const res = await fetch(`/api/casn/formasi-sepi?${qs.toString()}`);
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal memuat data formasi.");
      }
      setData(json as LowCompetitionResult);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan saat mencari formasi.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runQuery(jurusan, jenis, sort, skbMode);
  }

  // Trigger auto-fetch when filter selects change
  useEffect(() => {
    if (
      jenis === initialData.jenis &&
      sort === initialData.sort &&
      jurusan === initialData.jurusan &&
      skbMode === ""
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      runQuery(jurusan, jenis, sort, skbMode);
    }, 220);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jenis, sort, skbMode]);

  return (
    <div className="space-y-6">
      {/* Search & Filter Controls */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
          <div className="md:col-span-4 space-y-1.5">
            <label htmlFor="fs-jurusan" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
              Jurusan / Pendidikan atau Nama Jabatan
            </label>
            <div className="relative">
              <input
                id="fs-jurusan"
                type="text"
                value={jurusan}
                onChange={(e) => setJurusan(e.target.value)}
                placeholder="Ketik jurusan (mis. Teknik Informatika, Akuntansi, Hukum)..."
                className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              />
              <IconSearch className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label htmlFor="fs-jenis" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
              Jenis Kebutuhan
            </label>
            <select
              id="fs-jenis"
              value={jenis}
              onChange={(e) => setJenis(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
            >
              <option value="semua">Semua</option>
              <option value="umum">Umum</option>
              <option value="cumlaude">Cum Laude</option>
              <option value="disabilitas">Disabilitas</option>
              <option value="papua">Putra/Putri Papua</option>
            </select>
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label htmlFor="fs-skb" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
              Skema SKB 2026
            </label>
            <select
              id="fs-skb"
              value={skbMode}
              onChange={(e) => setSkbMode(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
            >
              <option value="">Semua SKB</option>
              <option value="full_cat">Full CAT 100%</option>
              <option value="non_gugur">Bebas Tes Gugur</option>
              <option value="tambahan_non_gugur">Tambahan Non-Gugur</option>
              <option value="tambahan_gugur">Ada Tahap Gugur</option>
            </select>
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label htmlFor="fs-sort" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
              Urutkan
            </label>
            <select
              id="fs-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
            >
              <option value="peluang">Rasio Paling Longgar</option>
              <option value="kuota">Kuota Terbanyak</option>
              <option value="gaji">Estimasi Gaji Tertinggi</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-bold transition-colors disabled:opacity-60"
            >
              {loading ? "Mencari..." : "Cari Peluang"}
            </button>
          </div>
        </form>

        {/* Quick-Pick Real Majors */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] mr-1">
            Jurusan populer:
          </span>
          {POPULAR_MAJORS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setJurusan(m);
                runQuery(m, jenis, sort, skbMode);
              }}
              className={`min-h-[44px] px-3 rounded-lg text-xs font-medium border transition-colors ${
                jurusan.toLowerCase() === m.toLowerCase()
                  ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#7FD9C8] font-bold"
                  : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#B3C3BC] hover:border-[#117560]"
              }`}
            >
              {m}
            </button>
          ))}
          {(jurusan || skbMode) && (
            <button
              type="button"
              onClick={() => {
                setJurusan("");
                setSkbMode("");
                runQuery("", jenis, sort, "");
              }}
              className="min-h-[44px] px-3 rounded-lg text-xs font-semibold text-rose-700 dark:text-rose-300 hover:underline"
            >
              Reset
            </button>
          )}
        </div>
      </section>

      {/* Summary Telemetry Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-4">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
            Formasi Cocok Ditemukan
          </p>
          <p className="font-editorial text-2xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
            {data.totalMatched.toLocaleString("id-ID")} formasi
          </p>
          <p className="text-[11px] text-[#3B4A45] dark:text-[#B3C3BC] mt-0.5 tabular-nums">
            Total kuota {data.totalKebutuhan.toLocaleString("id-ID")} kursi
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4">
          <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
            Terpantau Rasio Pelamar BKN
          </p>
          <p className="font-editorial text-2xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
            {data.trackedInstansiMatched.toLocaleString("id-ID")} formasi
          </p>
          <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] mt-0.5">
            Snapshot resmi BKN ({data.asOf})
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
              Menampilkan Peringkat Teratas
            </p>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
              Top {data.items.length} Peluang
            </p>
          </div>
          <Link
            href="/simulasi-ranking"
            className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline inline-flex items-center gap-1 mt-1"
          >
            <span>Simulasikan Ranking 3x Formasi</span>
            <IconArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Loading / Error / Empty / Results States (R-27) */}
      {errorMsg && (
        <div
          role="alert"
          className="rounded-2xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800/60 p-5 text-sm text-rose-800 dark:text-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => runQuery(jurusan, jenis, sort, skbMode)}
            className="min-h-[44px] px-4 rounded-xl bg-rose-700 text-white text-xs font-bold shrink-0"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {loading && (
        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-8 text-center text-sm font-medium text-[#525E59] dark:text-[#9FB2AA]">
          Menyaring 21.429 formasi BKN dan menghitung rasio pelamar terendah...
        </div>
      )}

      {!loading && !errorMsg && data.items.length === 0 && (
        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-8 text-center space-y-3">
          <IconTarget className="w-7 h-7 mx-auto text-[#525E59] dark:text-[#9FB2AA]" />
          <h2 className="text-base font-bold text-[#101A17] dark:text-[#F2F7F4]">
            Belum ada formasi yang cocok untuk filter ini
          </h2>
          <p className="text-xs sm:text-sm text-[#525E59] dark:text-[#9FB2AA] max-w-md mx-auto">
            Coba gunakan kata kunci jurusan yang lebih umum (misalnya &ldquo;Informatika&rdquo;,
            &ldquo;Hukum&rdquo;, atau &ldquo;Akuntansi&rdquo;) atau ubah Jenis Kebutuhan ke Semua.
          </p>
          <button
            type="button"
            onClick={() => {
              setJurusan("");
              setJenis("semua");
              setSkbMode("");
              runQuery("", "semua", sort, "");
            }}
            className="min-h-[44px] px-4 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold"
          >
            Tampilkan Semua Formasi Paling Longgar
          </button>
        </div>
      )}

      {!loading && !errorMsg && data.items.length > 0 && (
        <div className="space-y-3">
          {data.items.map((item, idx) => {
            const suratHref = `/generator-surat?instansi=${encodeURIComponent(
              item.instansi
            )}&jabatan=${encodeURIComponent(item.namaJabatan)}&lokasi=${encodeURIComponent(
              item.lokasiFormasi
            )}`;
            return (
              <article
                key={item.id}
                className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-extrabold text-[#0F6855] dark:text-[#7FD9C8] tabular-nums">
                      #{idx + 1}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${tierBadgeClass(
                        item.tier
                      )}`}
                    >
                      {item.tier}
                      {item.pelamarPerKuota !== null ? ` • 1 : ${item.pelamarPerKuota}` : ""}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[11px] font-semibold text-[#3B4A45] dark:text-[#B3C3BC]">
                      {item.jenisFormasi}
                    </span>
                    <SkbStatusBadge instansi={item.instansi} />
                  </div>

                  <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                    {item.namaJabatan}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                    {item.instansi}
                  </p>
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                    Penempatan: {item.lokasiFormasi}
                  </p>
                </div>

                {/* Metrics & Direct Tool Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
                  <div className="grid grid-cols-2 gap-2 min-w-[210px]">
                    <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-3 py-2">
                      <span className="block text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                        Kuota Formasi
                      </span>
                      <span className="font-mono text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
                        {item.jumlah} kursi
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-3 py-2">
                      <span className="block text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                        Gaji Maks
                      </span>
                      <span className="font-mono text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
                        {formatRupiahShort(item.penghasilanMax)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                    <Link
                      href={`/banding-formasi?ids=${encodeURIComponent(item.id)}`}
                      className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#1B2320] hover:bg-[#F3F2EC] dark:hover:bg-[#222C28] border border-[#DDDAD0] dark:border-[#2C3A35] text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] whitespace-nowrap"
                    >
                      Bandingkan
                    </Link>
                    <Link
                      href={suratHref}
                      className="inline-flex items-center justify-center gap-1 min-h-[44px] px-3.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold whitespace-nowrap"
                    >
                      <span>Buat Surat</span>
                      <IconArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
