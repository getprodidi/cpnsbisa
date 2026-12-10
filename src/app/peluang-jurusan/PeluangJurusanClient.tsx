"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CasnMajorOpportunity } from "@/lib/casn-formasi";
import { ShareChallengeButton } from "@/components/ShareChallengeButton";
import { InstansiLogo } from "@/components/InstansiLogo";
import { SetTargetActionCard } from "@/components/SetTargetActionCard";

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
  isLoggedIn = false,
  initialTargetInstansi = "",
}: {
  popularMajors: string[];
  initialData: CasnMajorOpportunity;
  isLoggedIn?: boolean;
  initialTargetInstansi?: string;
}) {
  const [query, setQuery] = useState(initialData.jurusan);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [data, setData] = useState<CasnMajorOpportunity>(initialData);
  const [selectedInstansi, setSelectedInstansi] = useState<string>(
    initialData.topInstansi[0]?.name || ""
  );
  const [userTargetInstansi, setUserTargetInstansi] = useState(initialTargetInstansi);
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
      setSelectedInstansi(json.topInstansi?.[0]?.name || "");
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
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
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
              className="w-full min-h-[48px] px-4 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#131917] text-sm font-semibold text-[#101A17] dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4] focus-visible:border-[#117560]"
            />
            {showDropdown && suggestions.length > 0 && (
              <ul className="absolute left-0 right-0 top-[52px] z-30 max-h-64 overflow-y-auto rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-xl py-1">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => runCheck(s)}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-[#EBF3EF] dark:hover:bg-[#1B2320] text-[#101A17] dark:text-white"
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
            className="min-h-[48px] px-6 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] active:scale-[0.99] disabled:opacity-60 text-white text-sm font-extrabold transition-colors shrink-0"
          >
            {loading ? "Menganalisis..." : "Cek Peluang Jurusan"}
          </button>
        </form>

        <div className="space-y-2">
          <p className="text-xs font-bold text-[#525E59] dark:text-[#9FB2AA]">
            Jurusan populer di CASN 2026:
          </p>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0">
            {popularMajors.map((m) => {
              const active = data.jurusan.toLowerCase() === m.toLowerCase();
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => runCheck(m)}
                  className={`shrink-0 whitespace-nowrap min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                      : "bg-[#FAF9F5] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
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
      <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] p-4 sm:p-8 space-y-5 sm:space-y-6 border border-[#C6DED4] dark:border-[#2A423A]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
              Ringkasan peluang • {data.namaEvent}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight break-words">
              {data.jurusan}
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
              {data.totalFormasi > 0
                ? `Ditemukan ${fmtNum(data.totalFormasi)} formasi terbuka dengan total ${fmtNum(data.totalKebutuhan)} kebutuhan di ${data.instansiCount} instansi.`
                : "Belum ditemukan formasi pada kata kunci jurusan tersebut. Coba pakai kata kunci lebih singkat (misal 'Akuntansi' atau 'Informatika')."}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 w-full lg:w-auto lg:shrink-0">
            <Link
              href={`/formasi?pendidikan=${encodeURIComponent(data.jurusan)}`}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-semibold transition-colors"
            >
              Lihat Semua di /formasi
            </Link>
            <Link
              href={`/kartu-target?jurusan=${encodeURIComponent(data.jurusan)}${
                data.topInstansi[0]?.name
                  ? `&instansi=${encodeURIComponent(data.topInstansi[0].name)}`
                  : ""
              }`}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#5EEAD4] text-xs sm:text-sm font-bold transition-colors"
            >
              Buat Kartu Target PNG
            </Link>
            <ShareChallengeButton
              fullWidthMobile
              title={`Peluang Jurusan ${data.jurusan} di CASN 2026`}
              message={shareText}
              url={`https://cpnsbisa.com/peluang-jurusan?jurusan=${encodeURIComponent(data.jurusan)}`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
          <div className="min-w-0 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] p-3.5 sm:p-4">
            <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Total Formasi</p>
            <p className="font-editorial text-2xl sm:text-3xl font-semibold tabular-nums mt-1 text-[#0F6855] dark:text-[#5EEAD4] leading-tight">
              {fmtNum(data.totalFormasi)}
            </p>
          </div>
          <div className="min-w-0 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] p-3.5 sm:p-4">
            <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Total Kuota (Kebutuhan)</p>
            <p className="font-editorial text-2xl sm:text-3xl font-semibold tabular-nums mt-1 leading-tight text-[#101A17] dark:text-[#F2F7F4]">
              {fmtNum(data.totalKebutuhan)}
            </p>
          </div>
          <div className="min-w-0 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] p-3.5 sm:p-4">
            <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Instansi Membuka</p>
            <p className="font-editorial text-2xl sm:text-3xl font-semibold tabular-nums mt-1 leading-tight text-[#101A17] dark:text-[#F2F7F4]">
              {fmtNum(data.instansiCount)}
            </p>
          </div>
          <div className="min-w-0 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] p-3.5 sm:p-4">
            <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Estimasi Gaji Tertinggi</p>
            <p className="font-editorial text-[clamp(0.95rem,4.1vw,1.35rem)] sm:text-2xl font-semibold tabular-nums tracking-tight mt-1 text-[#0F6855] dark:text-[#5EEAD4] leading-tight break-words">
              {fmtRp(data.highestSalaryMax)}
            </p>
          </div>
        </div>

        {data.highestSalarySample && (
          <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div>
              <span className="font-bold text-[#0F6855] dark:text-[#5EEAD4] mr-2">GAJI TERTINGGI:</span>
              <span className="font-extrabold text-[#101A17] dark:text-[#F2F7F4]">{data.highestSalarySample.namaJabatan}</span>
              <span className="text-[#525E59] dark:text-[#9FB2AA]">
                {" "}
                di {data.highestSalarySample.instansi} ({data.highestSalarySample.lokasiFormasi})
              </span>
            </div>
            <span className="font-bold text-[#101A17] dark:text-[#D8E2DD] shrink-0 tabular-nums">
              {fmtRp(data.highestSalarySample.penghasilanMin)} -{" "}
              {fmtRp(data.highestSalarySample.penghasilanMax)}
            </span>
          </div>
        )}
      </section>

      {data.totalFormasi > 0 && (selectedInstansi || data.topInstansi[0]?.name) && (
        <SetTargetActionCard
          instansi={selectedInstansi || data.topInstansi[0]?.name || ""}
          jurusan={data.jurusan}
          isLoggedIn={isLoggedIn}
          currentTargetInstansi={userTargetInstansi}
          onTargetSaved={(saved) => setUserTargetInstansi(saved)}
        />
      )}

      {data.totalFormasi > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Top Instansi for this major */}
          <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-base font-extrabold">Instansi Kuota Terbanyak</h3>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                Instansi yang paling banyak menerima lulusan {data.jurusan}.
              </p>
            </div>
            <div className="space-y-3">
              {data.topInstansi.map((inst) => {
                const pct = Math.max(8, Math.round((inst.kebutuhan / maxQuota) * 100));
                const activePick =
                  (selectedInstansi || data.topInstansi[0]?.name || "").toLowerCase() ===
                  inst.name.toLowerCase();
                return (
                  <div
                    key={inst.name}
                    className={`rounded-xl p-2.5 -mx-2.5 transition-colors space-y-1.5 ${
                      activePick ? "bg-[#EBF3EF]/75 dark:bg-[#172420]" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-2 min-w-0 font-bold text-[#101A17] dark:text-white">
                        <InstansiLogo name={inst.name} size="xs" />
                        <span className="truncate">{inst.name}</span>
                      </span>
                      <span className="font-extrabold text-[#117560] dark:text-[#5EEAD4] shrink-0 tabular-nums">
                        {fmtNum(inst.kebutuhan)} kuota
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                        {fmtNum(inst.formasiCount)} formasi jabatan
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedInstansi(inst.name)}
                        className={`inline-flex items-center min-h-[44px] text-xs font-bold px-3 rounded-xl transition-colors cursor-pointer ${
                          activePick
                            ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                            : "text-[#0F6855] dark:text-[#6EE0CC] hover:bg-[#EBF3EF] dark:hover:bg-[#1B2A25]"
                        }`}
                      >
                        {activePick ? "✓ Dipilih untuk Target" : "Pilih Instansi Ini"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Top 8 Formasi Unggulan */}
          <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold">Formasi Unggulan (Gaji &amp; Kuota)</h3>
                <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                  Diurutkan dari estimasi penghasilan tertinggi untuk {data.jurusan}.
                </p>
              </div>
              <Link
                href={`/formasi?pendidikan=${encodeURIComponent(data.jurusan)}`}
                className="inline-flex items-center min-h-[44px] px-3 rounded-xl text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline shrink-0"
              >
                Buka semua
              </Link>
            </div>
            <div className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
              {data.topFormasi.map((f) => (
                <div key={f.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <InstansiLogo name={f.instansi} size="sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[#101A17] dark:text-white truncate">
                        {f.namaJabatan}
                      </p>
                      <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] truncate">
                        {f.instansi} • {f.lokasiFormasi}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4] text-xs font-bold tabular-nums">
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
