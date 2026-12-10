"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CpnsLogoMark, IconCheckCircle, IconSearch } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { inferDefaultTierFromInstansi, SKD_COMPETITION_TIERS } from "@/lib/skd-target";

interface FormasiOption {
  id: string;
  name: string;
  slug: string;
}

interface OnboardingClientProps {
  userName: string;
  initialInstansi: string;
  initialFormasiId: string;
  initialDailyTarget: number;
  formasiList: FormasiOption[];
  nextPath: string;
  prefilledFromFormasi?: boolean;
  prefilledJabatan?: string;
}

const POPULAR_INSTANSI = [
  "Kementerian Keuangan",
  "Kementerian Hukum dan Hak Asasi Manusia",
  "Kejaksaan Agung",
  "Kementerian Kesehatan",
  "Mahkamah Agung RI",
  "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
  "Pemerintah Provinsi DKI Jakarta",
  "Badan Pemeriksa Keuangan",
];

const DAILY_TARGET_OPTIONS = [10, 20, 30, 50];

function markOnboardingSeenCookie() {
  const secure = typeof window !== "undefined" && window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `cpnsbisa_onboarding_seen=1; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}

export function OnboardingClient({
  userName,
  initialInstansi,
  initialFormasiId,
  initialDailyTarget,
  formasiList,
  nextPath,
  prefilledFromFormasi = false,
  prefilledJabatan = "",
}: OnboardingClientProps) {
  const router = useRouter();
  const [targetInstansi, setTargetInstansi] = useState(initialInstansi);
  const [targetFormasiId, setTargetFormasiId] = useState(initialFormasiId);
  const [dailyTargetQuestions, setDailyTargetQuestions] = useState(
    DAILY_TARGET_OPTIONS.includes(initialDailyTarget) ? initialDailyTarget : 20
  );
  const [formasiQuery, setFormasiQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [loadingSuggest, setLoadingSuggest] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const instansiBoxRef = useRef<HTMLDivElement>(null);

  const firstName = useMemo(() => {
    const cleaned = userName.trim();
    if (!cleaned) return "Pejuang CPNS";
    return cleaned.split(/\s+/)[0];
  }, [userName]);

  const filteredFormasi = useMemo(() => {
    const q = formasiQuery.trim().toLowerCase();
    if (!q) return formasiList;
    return formasiList.filter((f) => f.name.toLowerCase().includes(q));
  }, [formasiList, formasiQuery]);

  const selectedFormasi = useMemo(
    () => formasiList.find((f) => f.id === targetFormasiId) || null,
    [formasiList, targetFormasiId]
  );

  const inferredTier = useMemo(() => {
    if (!targetInstansi.trim()) return null;
    const tierId = inferDefaultTierFromInstansi(targetInstansi);
    return SKD_COMPETITION_TIERS.find((t) => t.id === tierId) || null;
  }, [targetInstansi]);

  useEffect(() => {
    const q = targetInstansi.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setLoadingSuggest(false);
      return;
    }

    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      setLoadingSuggest(true);
      try {
        const res = await fetch(
          `/api/casn/suggest?field=instansi&q=${encodeURIComponent(q)}`,
          { signal: ctrl.signal }
        );
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data.suggestions)) {
          setSuggestions(data.suggestions.slice(0, 10));
          setActiveIdx(-1);
        }
      } catch {
        // Aborted or offline: user can still type freely.
      } finally {
        setLoadingSuggest(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [targetInstansi]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (instansiBoxRef.current && !instansiBoxRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  function handleSkip() {
    markOnboardingSeenCookie();
    router.push(nextPath);
    router.refresh();
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: userName,
          targetInstansi: targetInstansi.trim(),
          targetFormasiId: targetFormasiId || null,
          dailyTargetQuestions,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan target belajar. Kamu bisa lewati dulu.");
        return;
      }
      markOnboardingSeenCookie();
      router.push(nextPath);
      router.refresh();
    } catch {
      setError("Koneksi bermasalah. Coba simpan lagi atau klik Lewati dulu.");
    } finally {
      setSaving(false);
    }
  }

  function handleInstansiKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === "Enter" && activeIdx >= 0 && suggestions[activeIdx]) {
      e.preventDefault();
      setTargetInstansi(suggestions[activeIdx]);
      setShowSuggestions(false);
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  }

  const hasSelection = Boolean(targetInstansi.trim() || targetFormasiId);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <header className="w-full bg-white dark:bg-[#131917] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 min-h-[44px] text-[#101A17] dark:text-[#F2F7F4]">
            <span className="w-8 h-8 rounded-lg bg-[#FAF9F5] dark:bg-[#0E1715] border border-[#E5E3DB] dark:border-[#25302C] inline-flex items-center justify-center shrink-0">
              <CpnsLogoMark className="w-6 h-6" />
            </span>
            <span className="font-extrabold text-lg">
              CPNS<span className="text-[#0F6855] dark:text-[#6EE0CC]">bisa!</span>
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleSkip}
              className="min-h-[44px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] transition-colors"
            >
              Lewati dulu
            </button>
            <ThemeToggle compact />
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1 flex items-start sm:items-center justify-center px-4 py-8 sm:py-10">
        <form
          onSubmit={handleSave}
          className="w-full max-w-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-semibold">
              Opsional • Bisa diubah kapan saja di Profil
            </span>
            <h1 className="font-editorial text-2xl sm:text-[30px] font-bold tracking-[-0.015em] leading-tight">
              Halo {firstName}, incar instansi apa tahun ini?
            </h1>
            <p className="text-sm text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
              Pilih target instansi dan formasi SKB agar rekomendasi paket SKB, estimasi skor aman SKD,
              dan filter leaderboard langsung disesuaikan untukmu. Kalau belum yakin, klik Lewati dulu.
            </p>
          </div>

          {prefilledFromFormasi && targetInstansi.trim() && (
            <div className="p-3.5 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-xs sm:text-sm text-[#101A17] dark:text-[#E5ECE8] leading-relaxed">
              <strong className="text-[#0F6855] dark:text-[#6EE0CC]">
                Target dari halaman Formasi sudah terisi otomatis:
              </strong>{" "}
              {targetInstansi.trim()}
              {prefilledJabatan ? ` (${prefilledJabatan})` : ""}. Klik{" "}
              <strong>Simpan Target</strong> di bawah untuk mengunci ke profil dan membuka Dashboard.
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 text-sm font-medium text-rose-700 dark:text-rose-300"
            >
              {error}
            </div>
          )}

          {/* Step 1: Target Instansi */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="onb-instansi" className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                1. Target Instansi{" "}
                <span className="font-normal text-[#525E59] dark:text-[#9FB2AA]">(opsional)</span>
              </label>
              {targetInstansi.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setTargetInstansi("");
                    setSuggestions([]);
                  }}
                  className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4] underline"
                >
                  Hapus pilihan
                </button>
              )}
            </div>

            <div ref={instansiBoxRef} className="relative">
              <div className="relative flex items-center">
                <span className="pointer-events-none absolute left-3.5 text-[#525E59] dark:text-[#9FB2AA]">
                  <IconSearch className="w-4 h-4" />
                </span>
                <input
                  id="onb-instansi"
                  type="text"
                  value={targetInstansi}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setTargetInstansi(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onKeyDown={handleInstansiKeyDown}
                  maxLength={120}
                  autoComplete="off"
                  placeholder="Ketik nama kementerian, lembaga, atau pemda..."
                  className="w-full min-h-[46px] pl-10 pr-4 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA] focus:outline-none focus:ring-2 focus:ring-[#117560] dark:focus:ring-[#5EEAD4]"
                />
              </div>

              {showSuggestions && (suggestions.length > 0 || loadingSuggest) && (
                <div
                  role="listbox"
                  aria-label="Saran instansi BKN"
                  className="absolute z-20 mt-1.5 w-full max-h-56 overflow-y-auto rounded-xl bg-white dark:bg-[#192220] border border-[#D4D8D2] dark:border-[#34433E] shadow-lg py-1"
                >
                  {loadingSuggest && suggestions.length === 0 ? (
                    <p className="px-3.5 py-2.5 text-xs text-[#525E59] dark:text-[#9FB2AA]">
                      Mencari daftar instansi BKN...
                    </p>
                  ) : (
                    suggestions.map((item, idx) => (
                      <button
                        key={item}
                        type="button"
                        role="option"
                        aria-selected={activeIdx === idx}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setTargetInstansi(item);
                          setShowSuggestions(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 text-sm transition-colors ${
                          activeIdx === idx
                            ? "bg-[#EBF3EF] dark:bg-[#20322D] text-[#0F6855] dark:text-[#7FD9C8] font-semibold"
                            : "text-[#101A17] dark:text-[#F2F7F4] hover:bg-[#FAF9F5] dark:hover:bg-[#202C29]"
                        }`}
                      >
                        {item}
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {POPULAR_INSTANSI.map((inst) => {
                const selected = targetInstansi.trim().toLowerCase() === inst.toLowerCase();
                return (
                  <button
                    key={inst}
                    type="button"
                    onClick={() => {
                      setTargetInstansi(selected ? "" : inst);
                      setShowSuggestions(false);
                    }}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      selected
                        ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#7FD9C8]"
                        : "bg-[#FAF9F5] dark:bg-[#192220] border-[#E5E3DB] dark:border-[#2C3A34] text-[#3B4A45] dark:text-[#C4D3CC] hover:border-[#117560] dark:hover:border-[#5EEAD4]/60"
                    }`}
                  >
                    {inst}
                  </button>
                );
              })}
            </div>

            {inferredTier && (
              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#161F1D] border border-[#E5E3DB] dark:border-[#25302C] text-xs text-[#3B4A45] dark:text-[#B3C3BC]">
                <IconCheckCircle className="w-4 h-4 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
                <span>
                  Estimasi persaingan:{" "}
                  <strong className="text-[#101A17] dark:text-[#F2F7F4]">{inferredTier.label}</strong> •
                  Target aman SKD ~{inferredTier.cutoffSkd}
                </span>
              </div>
            )}
          </section>

          {/* Step 2: Target Formasi SKB */}
          <section className="space-y-3 pt-4 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="onb-formasi-filter" className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                2. Target Formasi SKB{" "}
                <span className="font-normal text-[#525E59] dark:text-[#9FB2AA]">(opsional)</span>
              </label>
              {selectedFormasi && (
                <button
                  type="button"
                  onClick={() => setTargetFormasiId("")}
                  className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4] underline"
                >
                  Reset formasi
                </button>
              )}
            </div>

            <input
              id="onb-formasi-filter"
              type="text"
              value={formasiQuery}
              onChange={(e) => setFormasiQuery(e.target.value)}
              placeholder="Filter 23 formasi SKB (misal: Penyuluh Hukum, Pranata Komputer, Analis...)"
              className="w-full min-h-[44px] px-3.5 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#C7D1CA] dark:border-[#34433E] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA] focus:outline-none focus:ring-2 focus:ring-[#117560] dark:focus:ring-[#5EEAD4]"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
              {filteredFormasi.map((f) => {
                const active = targetFormasiId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTargetFormasiId(active ? "" : f.id)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-left text-sm flex items-center justify-between gap-2 transition-colors ${
                      active
                        ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#7FD9C8] font-semibold"
                        : "bg-[#FAF9F5] dark:bg-[#192220] border-[#E5E3DB] dark:border-[#2C3A34] text-[#101A17] dark:text-[#E5ECE8] hover:border-[#117560] dark:hover:border-[#5EEAD4]/60"
                    }`}
                  >
                    <span className="truncate">{f.name}</span>
                    {active && <IconCheckCircle className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
              {filteredFormasi.length === 0 && (
                <p className="col-span-full py-3 text-xs text-center text-[#525E59] dark:text-[#9FB2AA]">
                  Formasi tidak ditemukan di daftar SKB. Kamu tetap bisa lanjut tanpa memilih formasi.
                </p>
              )}
            </div>
          </section>

          {/* Step 3: Target Soal Harian */}
          <section className="space-y-2.5 pt-4 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
              3. Target Latihan Harian
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {DAILY_TARGET_OPTIONS.map((num) => {
                const active = dailyTargetQuestions === num;
                return (
                  <button
                    key={num}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDailyTargetQuestions(num)}
                    className={`min-h-[44px] px-3 rounded-xl border text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#7FD9C8]"
                        : "bg-[#FAF9F5] dark:bg-[#192220] border-[#E5E3DB] dark:border-[#2C3A34] text-[#3B4A45] dark:text-[#C4D3CC] hover:border-[#117560] dark:hover:border-[#5EEAD4]/60"
                    }`}
                  >
                    {num} soal/hari
                  </button>
                );
              })}
            </div>
          </section>

          {/* Actions */}
          <div className="pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <button
              type="button"
              onClick={handleSkip}
              disabled={saving}
              className="w-full sm:w-auto min-h-[46px] px-5 rounded-xl border border-[#D4D8D2] dark:border-[#34433E] bg-white dark:bg-[#192220] hover:bg-[#FAF9F5] dark:hover:bg-[#202C29] text-sm font-semibold text-[#3B4A45] dark:text-[#D8E2DD] transition-colors"
            >
              Lewati dulu
            </button>
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto min-h-[46px] px-6 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
            >
              {saving
                ? "Menyimpan target..."
                : hasSelection
                  ? "Simpan Target & Mulai Belajar"
                  : "Lanjut ke Dashboard"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
