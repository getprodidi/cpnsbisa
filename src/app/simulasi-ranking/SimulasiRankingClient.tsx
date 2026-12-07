"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  evaluateSkdKepmen674,
  KEBUTUHAN_SPECS,
  KEPMEN_674_PDF_URL,
  type KebutuhanCategory,
} from "@/lib/kepmen-674-2026";
import { BKN_PELAMAR_2026_ROWS, BKN_PELAMAR_2026_SHORT_AS_OF } from "@/lib/bkn-pelamar-2026";
import { IconArrowRight, IconCalculator, IconCheckCircle, IconTarget } from "@/components/Icons";

interface SimulasiRankingClientProps {
  isLoggedIn: boolean;
}

type SkbWeightPreset = "cat100" | "cat75" | "cat50";

const SKB_PRESETS: Record<
  SkbWeightPreset,
  { label: string; desc: string; catWeight: number; nonCatWeight: number }
> = {
  cat100: {
    label: "100% SKB CAT BKN",
    desc: "Umumnya Instansi Daerah & formasi tanpa tes tambahan",
    catWeight: 1.0,
    nonCatWeight: 0,
  },
  cat75: {
    label: "75% CAT + 25% Non-CAT",
    desc: "Instansi Pusat dengan wawancara / psikotes / praktik",
    catWeight: 0.75,
    nonCatWeight: 0.25,
  },
  cat50: {
    label: "50% CAT + 50% Non-CAT",
    desc: "Batas minimal bobot SKB CAT BKN (50%) di Instansi Pusat",
    catWeight: 0.5,
    nonCatWeight: 0.5,
  },
};

function clampInt(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function SimulasiRankingClient({ isLoggedIn }: SimulasiRankingClientProps) {
  // Section 1: Head-to-Head SKD 40% + SKB 60% Integration Simulator
  const [category, setCategory] = useState<KebutuhanCategory>("umum");
  const [twk, setTwk] = useState<number>(105);
  const [tiu, setTiu] = useState<number>(125);
  const [tkp, setTkp] = useState<number>(185);

  const [skbPreset, setSkbPreset] = useState<SkbWeightPreset>("cat100");
  const [mySkbCat, setMySkbCat] = useState<number>(76);
  const [mySkbNonCat, setMySkbNonCat] = useState<number>(80);
  const [hasKdkmpBonus, setHasKdkmpBonus] = useState<boolean>(false);
  const [hasSerdik, setHasSerdik] = useState<boolean>(false);

  const [rivalSkd, setRivalSkd] = useState<number>(435);
  const [rivalSkbTotal, setRivalSkbTotal] = useState<number>(72);

  // Section 2: Top 3x Quota Cutoff Calculator
  const [quota, setQuota] = useState<number>(3);
  const [applicants, setApplicants] = useState<number>(85);
  const [selectedInstansiRank, setSelectedInstansiRank] = useState<number>(0);

  const skdEval = useMemo(
    () => evaluateSkdKepmen674(category, { twk, tiu, tkp }),
    [category, twk, tiu, tkp]
  );

  const calc = useMemo(() => {
    const preset = SKB_PRESETS[skbPreset];
    const mySkdTotal = twk + tiu + tkp;
    const mySkd40 = (mySkdTotal / 550) * 100 * 0.4;
    const rivalSkd40 = (rivalSkd / 550) * 100 * 0.4;

    // Effective SKB (0..100) respecting KepmenPANRB 674/2026:
    // Serdik linear for JF Guru grants 100% SKB; KDKMP/KNMP adds +10% to CAT SKB (capped at 100).
    const myCatWithBonus = Math.min(100, mySkbCat + (hasKdkmpBonus ? 10 : 0));
    const mySkbRaw = hasSerdik
      ? 100
      : myCatWithBonus * preset.catWeight + mySkbNonCat * preset.nonCatWeight;
    const mySkbTotal = Math.min(100, Math.max(0, mySkbRaw));
    const mySkb60 = mySkbTotal * 0.6;
    const myFinal = mySkd40 + mySkb60;

    const rivalSkb60 = rivalSkbTotal * 0.6;
    const rivalFinal = rivalSkd40 + rivalSkb60;
    const finalDiff = myFinal - rivalFinal;

    // Exact minimum SKB total (0..100) needed to beat rival (final > rivalFinal by +0.01)
    const neededSkbTotal = Math.max(0, (rivalFinal - mySkd40 + 0.01) / 0.6);
    // If using 100% CAT or partial CAT (holding Non-CAT fixed), what raw SKB CAT score is needed?
    const neededCatWithBonus =
      preset.catWeight > 0
        ? (neededSkbTotal - mySkbNonCat * preset.nonCatWeight) / preset.catWeight
        : 0;
    const neededRawCat = Math.max(0, neededCatWithBonus - (hasKdkmpBonus ? 10 : 0));
    // 100 SKB CAT questions (5 pts each = max 500 -> 100 scale = 1 pt per correct question!)
    const neededCorrectQuestions = Math.min(100, Math.ceil(neededRawCat));

    let verdict: { label: string; tone: "emerald" | "amber" | "rose"; note: string };
    if (!skdEval.passed) {
      verdict = {
        label: "Wajib Lulus Ambang Batas SKD Dulu",
        tone: "rose",
        note: `Skor SKD kamu belum memenuhi syarat ${skdEval.spec.shortLabel}. Peserta tidak dapat maju ke tahap SKB sebelum lulus ambang batas SKD.`,
      };
    } else if (neededSkbTotal <= 70) {
      verdict = {
        label: "Sangat Realistis Dikejar di SKB",
        tone: "emerald",
        note: `Keunggulan bobot 60% SKB memihak kamu. Dengan skor SKB efektif ${neededSkbTotal.toFixed(1)}/100 saja, nilai akhirmu sudah melewati pesaing.`,
      };
    } else if (neededSkbTotal <= 86) {
      verdict = {
        label: "Ketat, Fokus Maksimalkan SKB",
        tone: "amber",
        note: `Kamu tertinggal ${Math.max(0, rivalSkd - mySkdTotal)} poin di SKD, tapi masih sangat mungkin membalik keadaan jika menembus SKB efektif minimal ${neededSkbTotal.toFixed(1)}/100.`,
      };
    } else if (neededSkbTotal <= 100) {
      verdict = {
        label: "Target Tinggi (Wajib SKB Hampir Sempurna)",
        tone: "rose",
        note: `Selisih SKD cukup jauh. Kamu perlu skor SKB efektif ${neededSkbTotal.toFixed(1)}/100 (sekitar ${neededCorrectQuestions} benar dari 100 soal CAT).`,
      };
    } else {
      verdict = {
        label: "Secara Matematis Tidak Terkejar",
        tone: "rose",
        note: `Dengan asumsi SKB pesaing ${rivalSkbTotal}/100, nilai maksimum SKB 100 pun belum melampaui nilai akhir pesaing (${rivalFinal.toFixed(2)}). Naikan target SKD atau pilih formasi lebih longgar.`,
      };
    }

    return {
      mySkdTotal,
      mySkd40,
      rivalSkd40,
      mySkbTotal,
      mySkb60,
      myFinal,
      rivalSkb60,
      rivalFinal,
      finalDiff,
      neededSkbTotal,
      neededRawCat,
      neededCorrectQuestions,
      verdict,
    };
  }, [
    hasKdkmpBonus,
    hasSerdik,
    mySkbCat,
    mySkbNonCat,
    rivalSkbTotal,
    rivalSkd,
    skbPreset,
    skdEval.passed,
    skdEval.spec.shortLabel,
    tiu,
    tkp,
    twk,
  ]);

  const slotSkb = Math.max(1, quota * 3);
  const ratioSkd = applicants > 0 ? (applicants / slotSkb).toFixed(1) : "0";
  const chanceSkdPct =
    applicants > 0 ? Math.min(100, Math.round((slotSkb / applicants) * 1000) / 10) : 100;
  const chanceFinalPct =
    applicants > 0 ? Math.min(100, Math.round((quota / applicants) * 1000) / 10) : 100;

  return (
    <div className="space-y-8">
      {/* Main 2-Column Simulator: Inputs (Left 7 cols) + Live Integration Verdict (Right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-7 space-y-5">
          {/* Card A: Skor SKD Kamu + 6 Kategori Kepmen 674/2026 */}
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#7FD9C8]">
                  Langkah 1 • Bobot 40% SKD
                </p>
                <h2 className="text-base sm:text-lg font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                  Skor SKD Kamu &amp; Kategori Kebutuhan
                </h2>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-bold tabular-nums ${
                  skdEval.passed
                    ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60"
                    : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60"
                }`}
              >
                {skdEval.statusLabel}
              </span>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="sim-category"
                className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
              >
                Kategori Kebutuhan (KepmenPANRB 674/2026)
              </label>
              <select
                id="sim-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as KebutuhanCategory)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm font-medium text-[#101A17] dark:text-[#F2F7F4]"
              >
                {KEBUTUHAN_SPECS.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {sp.label} ({sp.scope})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: "sim-twk", label: "TWK (maks 150)", val: twk, max: 150, set: setTwk },
                { id: "sim-tiu", label: "TIU (maks 175)", val: tiu, max: 175, set: setTiu },
                { id: "sim-tkp", label: "TKP (maks 225)", val: tkp, max: 225, set: setTkp },
              ].map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3 space-y-2"
                >
                  <label
                    htmlFor={item.id}
                    className="block text-xs font-semibold text-[#3B4A45] dark:text-[#B3C3BC]"
                  >
                    {item.label}
                  </label>
                  <input
                    id={item.id}
                    type="number"
                    min={0}
                    max={item.max}
                    value={item.val}
                    onChange={(e) => item.set(clampInt(Number(e.target.value), 0, item.max))}
                    className="w-full min-h-[42px] px-3 rounded-lg bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] font-mono text-base font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Card B: Bobot SKB 60% & Target Skor Pesaing */}
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#7FD9C8]">
                Langkah 2 • Bobot 60% SKB &amp; Skenario Pesaing
              </p>
              <h2 className="text-base sm:text-lg font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                Simulasi SKB Kamu vs Pesaing Terkuat
              </h2>
            </div>

            {/* SKB Composition Preset */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(Object.keys(SKB_PRESETS) as SkbWeightPreset[]).map((key) => {
                const p = SKB_PRESETS[key];
                const active = skbPreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSkbPreset(key)}
                    className={`text-left rounded-xl border p-3 min-h-[44px] transition-colors ${
                      active
                        ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                    }`}
                  >
                    <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                      {p.label}
                    </p>
                    <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] mt-0.5 leading-snug">
                      {p.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* My SKB Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="sim-skb-cat"
                    className="text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                  >
                    Target SKB CAT BKN Kamu (0-100)
                  </label>
                  <span className="font-mono text-sm font-bold text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
                    {mySkbCat}
                  </span>
                </div>
                <input
                  id="sim-skb-cat"
                  type="range"
                  min={0}
                  max={100}
                  disabled={hasSerdik}
                  value={mySkbCat}
                  onChange={(e) => setMySkbCat(clampInt(Number(e.target.value), 0, 100))}
                  className="w-full accent-[#117560] dark:accent-[#5EEAD4]"
                />
              </div>

              {skbPreset !== "cat100" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="sim-skb-noncat"
                      className="text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                    >
                      Target SKB Non-CAT (Wawancara/Praktik)
                    </label>
                    <span className="font-mono text-sm font-bold text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
                      {mySkbNonCat}
                    </span>
                  </div>
                  <input
                    id="sim-skb-noncat"
                    type="range"
                    min={0}
                    max={100}
                    disabled={hasSerdik}
                    value={mySkbNonCat}
                    onChange={(e) => setMySkbNonCat(clampInt(Number(e.target.value), 0, 100))}
                    className="w-full accent-[#117560] dark:accent-[#5EEAD4]"
                  />
                </div>
              )}
            </div>

            {/* Official Kepmen 674/2026 Affirmations */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <label className="flex items-center gap-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-3.5 py-2.5 text-xs font-medium text-[#24322D] dark:text-[#D8E2DD] cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={hasKdkmpBonus}
                  onChange={(e) => setHasKdkmpBonus(e.target.checked)}
                  className="w-4 h-4 accent-[#117560]"
                />
                <span>Bonus +10% SKB KDKMP / KNMP (Kepmen 674/2026)</span>
              </label>

              <label className="flex items-center gap-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-3.5 py-2.5 text-xs font-medium text-[#24322D] dark:text-[#D8E2DD] cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={hasSerdik}
                  onChange={(e) => setHasSerdik(e.target.checked)}
                  className="w-4 h-4 accent-[#117560]"
                />
                <span>Afirmasi Sertifikat Pendidik Linear (SKB = 100)</span>
              </label>
            </div>

            {/* Rival Benchmark */}
            <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="sim-rival-skd"
                  className="block text-xs font-semibold text-[#3B4A45] dark:text-[#B3C3BC]"
                >
                  Skor SKD Pesaing Acuan (mis. Rank #1, maks 550)
                </label>
                <input
                  id="sim-rival-skd"
                  type="number"
                  min={0}
                  max={550}
                  value={rivalSkd}
                  onChange={(e) => setRivalSkd(clampInt(Number(e.target.value), 0, 550))}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] font-mono text-base font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="sim-rival-skb"
                  className="block text-xs font-semibold text-[#3B4A45] dark:text-[#B3C3BC]"
                >
                  Perkiraan Nilai SKB Pesaing (skala 0-100)
                </label>
                <input
                  id="sim-rival-skb"
                  type="number"
                  min={0}
                  max={100}
                  value={rivalSkbTotal}
                  onChange={(e) => setRivalSkbTotal(clampInt(Number(e.target.value), 0, 100))}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] font-mono text-base font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Right Sticky Output Card: Exact Target SKB & Head-to-Head Final Score */}
        <aside className="lg:col-span-5 lg:sticky lg:top-6 space-y-4">
          <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                <IconCalculator className="w-4 h-4" />
                <span>Hasil Integrasi Resmi (40% + 60%)</span>
              </span>
              <span className="font-mono text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                Skala 100
              </span>
            </div>

            {/* Key Decision Number: Minimal SKB Wajib Kejar */}
            <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#CADED5] dark:border-[#28443C] p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                Skor SKB Efektif Minimal untuk Menyalip Pesaing:
              </p>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-editorial text-4xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                  {calc.neededSkbTotal > 100 ? "> 100" : calc.neededSkbTotal.toFixed(1)}
                  <span className="text-lg font-sans font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                    {" "}/ 100
                  </span>
                </p>
                {calc.neededSkbTotal <= 100 && !hasSerdik && (
                  <span className="px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] font-mono text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] tabular-nums">
                    ~{calc.neededCorrectQuestions} / 100 soal CAT
                  </span>
                )}
              </div>
              <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed pt-1">
                {calc.verdict.note}
              </p>
            </div>

            {/* Status Pill */}
            <div
              className={`rounded-xl px-3.5 py-2.5 text-xs font-bold border ${
                calc.verdict.tone === "emerald"
                  ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60"
                  : calc.verdict.tone === "amber"
                    ? "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60"
                    : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/60"
              }`}
            >
              {calc.verdict.label}
            </div>

            {/* Head-to-Head Final Score Breakdown */}
            <div className="space-y-3 pt-1">
              {[
                {
                  label: "Nilai Akhir Kamu",
                  skd: calc.mySkd40,
                  skb: calc.mySkb60,
                  total: calc.myFinal,
                  barCls: "bg-[#117560] dark:bg-[#5EEAD4]",
                },
                {
                  label: "Nilai Akhir Pesaing",
                  skd: calc.rivalSkd40,
                  skb: calc.rivalSkb60,
                  total: calc.rivalFinal,
                  barCls: "bg-[#64748B] dark:bg-[#94A3B8]",
                },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#101A17] dark:text-[#F2F7F4]">{row.label}</span>
                    <span className="font-mono font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                      {row.total.toFixed(2)}{" "}
                      <span className="text-[11px] font-normal text-[#525E59] dark:text-[#9FB2AA]">
                        (SKD {row.skd.toFixed(2)} + SKB {row.skb.toFixed(2)})
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white dark:bg-[#131917] overflow-hidden border border-[#CADED5] dark:border-[#28443C]">
                    <div
                      className={`h-full rounded-full ${row.barCls}`}
                      style={{ width: `${Math.min(100, Math.max(2, row.total))}%` }}
                    />
                  </div>
                </div>
              ))}

              <p className="text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD] pt-1">
                Selisih akhir simulasi:{" "}
                <span
                  className={`font-mono font-bold tabular-nums ${
                    calc.finalDiff >= 0
                      ? "text-[#0F6855] dark:text-[#6EE0CC]"
                      : "text-rose-700 dark:text-rose-300"
                  }`}
                >
                  {calc.finalDiff >= 0 ? `+${calc.finalDiff.toFixed(2)}` : calc.finalDiff.toFixed(2)} poin
                </span>
              </p>
            </div>

            <div className="pt-2 border-t border-[#CADED5] dark:border-[#28443C] flex flex-wrap items-center justify-between gap-2 text-xs">
              <a
                href={KEPMEN_674_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
              >
                Rujukan: KepmenPANRB 674/2026 (PDF)
              </a>
              <Link
                href={isLoggedIn ? "/tryouts/skb" : "/register"}
                className="inline-flex items-center gap-1 font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
              >
                <span>Latihan SKB</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Section 2: Simulasi Lolos Top 3x Kuota Formasi (Aturan Perankingan SKD ke SKB) */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
              <IconTarget className="w-4 h-4" />
              <span>Aturan Perankingan 3x Formasi (KepmenPANRB 674/2026)</span>
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Hitung Kuota Lolos ke SKB &amp; Rasio Persaingan
            </h2>
          </div>
          <Link
            href="/formasi-sepi"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline shrink-0"
          >
            <span>Cari Formasi Paling Longgar per Jurusan</span>
            <IconArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5 space-y-1.5">
            <label
              htmlFor="sim-instansi-ref"
              className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
            >
              Isi Cepat dari Referensi Pelamar BKN ({BKN_PELAMAR_2026_SHORT_AS_OF})
            </label>
            <select
              id="sim-instansi-ref"
              value={selectedInstansiRank}
              onChange={(e) => {
                const rank = Number(e.target.value);
                setSelectedInstansiRank(rank);
                const found = BKN_PELAMAR_2026_ROWS.find((r) => r.rank === rank);
                if (found) {
                  setApplicants(found.submit);
                  setQuota(Math.max(10, Math.round(found.submit / 25)));
                }
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
            >
              <option value={0}>Input manual kuota &amp; pelamar formasimu</option>
              {BKN_PELAMAR_2026_ROWS.map((row) => (
                <option key={row.rank} value={row.rank}>
                  #{row.rank} {row.bknLabel} ({row.submit.toLocaleString("id-ID")} submit)
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 space-y-1.5">
            <label
              htmlFor="sim-quota"
              className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
            >
              Kuota Formasi (Kursi)
            </label>
            <input
              id="sim-quota"
              type="number"
              min={1}
              max={100000}
              value={quota}
              onChange={(e) => setQuota(clampInt(Number(e.target.value), 1, 100000))}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] font-mono text-base font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]"
            />
          </div>

          <div className="md:col-span-4 space-y-1.5">
            <label
              htmlFor="sim-applicants"
              className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
            >
              Jumlah Pelamar Lulus Administrasi
            </label>
            <input
              id="sim-applicants"
              type="number"
              min={1}
              max={500000}
              value={applicants}
              onChange={(e) => setApplicants(clampInt(Number(e.target.value), 1, 500000))}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] font-mono text-base font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          <div className="rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-4">
            <p className="text-[11px] font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Batas Peringkat Lolos SKB
            </p>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-1">
              Top {slotSkb.toLocaleString("id-ID")}
            </p>
            <p className="text-[11px] text-[#3B4A45] dark:text-[#B3C3BC] mt-0.5">
              3 x {quota.toLocaleString("id-ID")} kuota formasi
            </p>
          </div>

          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4">
            <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
              Rasio Menembus SKB
            </p>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-1">
              1 : {ratioSkd}
            </p>
            <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] mt-0.5">
              Peluang masuk 3x: {chanceSkdPct}%
            </p>
          </div>

          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4">
            <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
              Rasio Final Tahap SKB
            </p>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-1">
              1 : 3
            </p>
            <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] mt-0.5">
              33,3% peluang saat sudah di SKB
            </p>
          </div>

          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4">
            <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
              Peluang Total Lolos NIP
            </p>
            <p className="font-editorial text-2xl font-bold tabular-nums text-[#0F6855] dark:text-[#6EE0CC] mt-1">
              {chanceFinalPct}%
            </p>
            <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] mt-0.5 inline-flex items-center gap-1">
              <IconCheckCircle className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#6EE0CC]" />
              <span>Berbasis rasio murni</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
