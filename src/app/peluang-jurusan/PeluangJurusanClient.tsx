"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CasnMajorOpportunity } from "@/lib/casn-formasi";
import { ShareChallengeButton } from "@/components/ShareChallengeButton";
import { InstansiLogo } from "@/components/InstansiLogo";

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

export function PeluangJurusanClient({
  popularMajors,
  initialData,
}: {
  popularMajors: string[];
  initialData: CasnMajorOpportunity;
}) {
  const [query, setQuery] = useState(initialData.jurusan);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [data, setData] = useState<CasnMajorOpportunity>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/casn/suggest?field=pendidikan&q=${encodeURIComponent(trimmed)}&limit=10`
        );
        if (res.ok) {
          const json = await res.json();
          setSuggestions(json.suggestions || []);
        }
      } catch {
        // ignore autocomplete errors
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [query]);

  async function runCheck(targetJurusan: string) {
    const clean = targetJurusan.trim();
    if (clean.length < 2) {
      setError("Ketik minimal 2 huruf nama jurusan.");
      return;
    }
    setQuery(clean);
    setShowDropdown(false);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/casn/peluang?jurusan=${encodeURIComponent(clean)}`);
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Gagal memuat data jurusan.");
        return;
      }
      setData(json);
    } catch {
      setError("Koneksi bermasalah saat memuat data.");
    } finally {
      setLoading(false);
    }
  }

  const maxQuota = Math.max(...data.topInstansi.map((i) => i.kebutuhan), 1);
  const shareText =
    data.totalFormasi > 0
      ? `Peluang jurusan ${data.jurusan} di CASN 2026: ada ${fmtNum(data.totalFormasi)} formasi (${fmtNum(data.totalKebutuhan)} kuota) di ${data.instansiCount} instansi, estimasi gaji tertinggi ${fmtRp(data.highestSalaryMax)}! Cek jurusanmu gratis di:`
      : `Cek peluang jurusanmu di CASN 2026 gratis di CPNSbisa!:`;

  return (
    <div className="space-y-6">
      {/* Search Box + Popular Major Chips */}
      <section className="rounded-3xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] p-5 sm:p-6 space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCheck(query);
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div ref={wrapRef} className="relative flex-1">
            <label htmlFor="jurusan-input" className="sr-only">
              Cari jurusan pendidikan
            </label>
            <input
              id="jurusan-input"
              type="text"
              value={query}
              onFocus={() => setShowDropdown(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowDropdown(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") setShowDropdown(false);
              }}
              placeholder="Ketik jurusanmu (contoh: S-1 AKUNTANSI, S-1 ILMU HUKUM, D-III KEPERAWATAN)..."
              className="w-full min-h-[48px] px-4 rounded-xl border border-[#DCE4F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0F172A] text-sm font-semibold text-[#111318] dark:text-white focus:outline-none focus:border-[#1D5CE5]"
            />
            {showDropdown && suggestions.length > 0 && (
              <ul className="absolute left-0 right-0 top-[52px] z-30 max-h-64 overflow-y-auto rounded-xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#334155] shadow-xl py-1">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => runCheck(s)}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-[#EEF2FF] dark:hover:bg-[#1E293B] text-[#111318] dark:text-white"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="min-h-[48px] px-6 rounded-xl bg-[#1D5CE5] hover:bg-[#174BBF] disabled:opacity-60 text-white text-sm font-extrabold transition-colors shrink-0"
          >
            {loading ? "Menganalisis..." : "Cek Peluang Jurusan"}
          </button>
        </form>

        <div className="space-y-2">
          <p className="text-xs font-bold text-[#64748B] dark:text-[#94A3B8]">
            Jurusan populer di CASN 2026:
          </p>
          <div className="flex flex-wrap gap-2">
            {popularMajors.map((m) => {
              const active = data.jurusan.toLowerCase() === m.toLowerCase();
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => runCheck(m)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs font-bold border transition-colors ${
                    active
                      ? "bg-[#121728] dark:bg-[#D9FA4D] text-white dark:text-[#111318] border-[#121728] dark:border-[#D9FA4D]"
                      : "bg-[#F4F7FB] dark:bg-[#1E293B] text-[#334155] dark:text-[#CBD5E1] border-[#DCE4F0] dark:border-[#334155] hover:border-[#1D5CE5]"
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>

        {error && <p className="text-xs font-semibold text-red-600 dark:text-red-400">{error}</p>}
      </section>

      {/* Result Summary Hero Card */}
      <section className="rounded-3xl bg-[#121728] text-white p-6 sm:p-8 space-y-6 border border-[#1E293B]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block px-3 py-1 rounded-full bg-[#D9FA4D] text-[#111318] text-[11px] font-extrabold uppercase tracking-wide">
              RINGKASAN PELUANG • {data.namaEvent}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {data.jurusan}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {data.totalFormasi > 0
                ? `Ditemukan ${fmtNum(data.totalFormasi)} formasi terbuka dengan total ${fmtNum(data.totalKebutuhan)} kebutuhan di ${data.instansiCount} instansi.`
                : "Belum ditemukan formasi pada kata kunci jurusan tersebut. Coba pakai kata kunci lebih singkat (misal 'Akuntansi' atau 'Informatika')."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/formasi?pendidikan=${encodeURIComponent(data.jurusan)}`}
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#D9FA4D] hover:bg-[#C8F03A] text-[#111318] text-xs sm:text-sm font-extrabold transition-colors"
            >
              Lihat Semua di /formasi →
            </Link>
            <ShareChallengeButton
              title={`Peluang Jurusan ${data.jurusan} di CASN 2026`}
              message={shareText}
              url={`https://cpnsbisa.web.id/peluang-jurusan?jurusan=${encodeURIComponent(data.jurusan)}`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
            <p className="text-[11px] font-semibold text-slate-300">Total Formasi</p>
            <p className="text-2xl sm:text-3xl font-extrabold tabular-nums mt-1 text-[#D9FA4D]">
              {fmtNum(data.totalFormasi)}
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
            <p className="text-[11px] font-semibold text-slate-300">Total Kuota (Kebutuhan)</p>
            <p className="text-2xl sm:text-3xl font-extrabold tabular-nums mt-1">
              {fmtNum(data.totalKebutuhan)}
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
            <p className="text-[11px] font-semibold text-slate-300">Instansi Membuka</p>
            <p className="text-2xl sm:text-3xl font-extrabold tabular-nums mt-1">
              {fmtNum(data.instansiCount)}
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
            <p className="text-[11px] font-semibold text-slate-300">Estimasi Gaji Tertinggi</p>
            <p className="text-xl sm:text-2xl font-extrabold tabular-nums mt-1 text-[#93B4FF]">
              {fmtRp(data.highestSalaryMax)}
            </p>
          </div>
        </div>

        {data.highestSalarySample && (
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div>
              <span className="font-bold text-[#D9FA4D] mr-2">GAJI TERTINGGI:</span>
              <span className="font-extrabold">{data.highestSalarySample.namaJabatan}</span>
              <span className="text-slate-300">
                {" "}
                di {data.highestSalarySample.instansi} ({data.highestSalarySample.lokasiFormasi})
              </span>
            </div>
            <span className="font-bold text-slate-200 shrink-0 tabular-nums">
              {fmtRp(data.highestSalarySample.penghasilanMin)} -{" "}
              {fmtRp(data.highestSalarySample.penghasilanMax)}
            </span>
          </div>
        )}
      </section>

      {data.totalFormasi > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Top Instansi for this major */}
          <section className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-base font-extrabold">Instansi Kuota Terbanyak</h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Instansi yang paling banyak menerima lulusan {data.jurusan}.
              </p>
            </div>
            <div className="space-y-3">
              {data.topInstansi.map((inst) => {
                const pct = Math.max(8, Math.round((inst.kebutuhan / maxQuota) * 100));
                return (
                  <div key={inst.name} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-2 min-w-0 font-bold text-[#111318] dark:text-white">
                        <InstansiLogo name={inst.name} size="xs" />
                        <span className="truncate">{inst.name}</span>
                      </span>
                      <span className="font-extrabold text-[#1D5CE5] dark:text-[#60A5FA] shrink-0 tabular-nums">
                        {fmtNum(inst.kebutuhan)} kuota
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-[#F1F5F9] dark:bg-[#1E293B] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1D5CE5] dark:bg-[#60A5FA]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      {fmtNum(inst.formasiCount)} formasi jabatan
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Top 8 Formasi Unggulan */}
          <section className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold">Formasi Unggulan (Gaji &amp; Kuota)</h3>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Diurutkan dari estimasi penghasilan tertinggi untuk {data.jurusan}.
                </p>
              </div>
              <Link
                href={`/formasi?pendidikan=${encodeURIComponent(data.jurusan)}`}
                className="inline-flex items-center min-h-[44px] px-3 rounded-xl text-xs font-bold text-[#1D5CE5] dark:text-[#60A5FA] hover:underline shrink-0"
              >
                Buka semua
              </Link>
            </div>
            <div className="divide-y divide-[#E5E9F8] dark:divide-[#263348]">
              {data.topFormasi.map((f) => (
                <div key={f.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <InstansiLogo name={f.instansi} size="sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[#111318] dark:text-white truncate">
                        {f.namaJabatan}
                      </p>
                      <p className="text-xs text-[#475569] dark:text-[#94A3B8] truncate">
                        {f.instansi} • {f.lokasiFormasi}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#1D5CE5] dark:text-blue-300 text-xs font-bold tabular-nums">
                      {fmtNum(f.jumlah)} kuota
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold tabular-nums">
                      {fmtRp(f.penghasilanMax)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
