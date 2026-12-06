"use client";

import React, { useState } from "react";
import {
  evaluateSkdKepmen674,
  KEBUTUHAN_SPECS,
  type KebutuhanCategory,
} from "@/lib/kepmen-674-2026";

interface BestSkdPreset {
  twk: number;
  tiu: number;
  tkp: number;
  total: number;
  packageTitle: string;
}

interface InitialScoreOverride {
  twk: number;
  tiu: number;
  tkp: number;
}

export function CalculatorClient({
  bestSkd,
  initialOverride = null,
}: {
  bestSkd: BestSkdPreset | null;
  initialOverride?: InitialScoreOverride | null;
}) {
  const [kebutuhan, setKebutuhan] = useState<KebutuhanCategory>("umum");
  const [twk, setTwk] = useState(initialOverride?.twk ?? bestSkd?.twk ?? 105);
  const [tiu, setTiu] = useState(initialOverride?.tiu ?? bestSkd?.tiu ?? 130);
  const [tkp, setTkp] = useState(initialOverride?.tkp ?? bestSkd?.tkp ?? 185);
  const [skbCat, setSkbCat] = useState(76);
  const [useAdditionalSkb, setUseAdditionalSkb] = useState(false);
  const [skbCatWeightPct, setSkbCatWeightPct] = useState(75);
  const [skbExtra, setSkbExtra] = useState(80);
  const [useKdkmpBonus, setUseKdkmpBonus] = useState(false);
  const [rivalSkdTotal, setRivalSkdTotal] = useState(445);
  const [rivalSkbScore, setRivalSkbScore] = useState(74);
  // 3x Formasi SKD -> SKB simulator inputs
  const [formasiKuota, setFormasiKuota] = useState(3);
  const [totalPelamarMs, setTotalPelamarMs] = useState(120);
  const [pgPassRatePct, setPgPassRatePct] = useState(55);

  const safeTwk = Math.max(0, Math.min(150, Number(twk) || 0));
  const safeTiu = Math.max(0, Math.min(175, Number(tiu) || 0));
  const safeTkp = Math.max(0, Math.min(225, Number(tkp) || 0));
  const skdTotal = safeTwk + safeTiu + safeTkp;

  const skdEval = evaluateSkdKepmen674(kebutuhan, {
    twk: safeTwk,
    tiu: safeTiu,
    tkp: safeTkp,
  });
  const skdPassed = skdEval.passed;
  const skdScaled = (skdTotal / 550) * 100;
  const skdWeighted = skdScaled * 0.4;

  const safeSkbCat = Math.max(0, Math.min(100, Number(skbCat) || 0));
  const safeSkbExtra = Math.max(0, Math.min(100, Number(skbExtra) || 0));
  const catPct = Math.max(50, Math.min(100, Number(skbCatWeightPct) || 75));
  const skbBase100 = useAdditionalSkb
    ? (safeSkbCat * catPct + safeSkbExtra * (100 - catPct)) / 100
    : safeSkbCat;
  // KepmenPANRB 674/2026 Bagian G.6-7: Pelamar SDM KDKMP/KNMP dengan TPK >= 120 mendapat +10% nilai maks SKB (maks 100)
  const skbFinal100 = useKdkmpBonus ? Math.min(100, skbBase100 + 10) : skbBase100;
  const skbWeighted = skbFinal100 * 0.6;

  const finalScore = skdWeighted + skbWeighted;

  // Rival comparison
  const safeRivalSkd = Math.max(0, Math.min(550, Number(rivalSkdTotal) || 0));
  const safeRivalSkb = Math.max(0, Math.min(100, Number(rivalSkbScore) || 0));
  const rivalFinal = ((safeRivalSkd / 550) * 100) * 0.4 + safeRivalSkb * 0.6;
  const neededSkbToBeatRival = (rivalFinal - skdWeighted) / 0.6;
  const diffPoints = finalScore - rivalFinal;

  // Simulasi Aturan 3x Formasi PermenPANRB (SKD -> SKB)
  const safeKuota = Math.max(1, Math.min(5000, Math.round(Number(formasiKuota) || 1)));
  const safePelamar = Math.max(safeKuota, Math.min(200000, Math.round(Number(totalPelamarMs) || 1)));
  const safePgPct = Math.max(10, Math.min(95, Number(pgPassRatePct) || 55));
  const skbSlots = safeKuota * 3;
  const estPgPassers = Math.max(1, Math.round((safePelamar * safePgPct) / 100));
  const ratioPerSeat = safePelamar / safeKuota;
  const ratioPerSkbSlot = estPgPassers / skbSlots;
  const topFractionNeeded = Math.min(1, skbSlots / Math.max(1, estPgPassers));

  // Heuristic safe SKD cutoff estimate based on tightness of top-3x competition among PG passers
  // (Baseline PG sum = 311, average PG passer ~360, top 10% ~425, top 2% ~455)
  const estimatedCutoffSkd =
    estPgPassers <= skbSlots
      ? 315
      : Math.min(
          485,
          Math.max(
            325,
            Math.round(338 + Math.log10(Math.max(1, ratioPerSkbSlot)) * 68)
          )
        );
  const marginVsCutoff = skdTotal - estimatedCutoffSkd;
  const skbChancePct = !skdPassed
    ? 0
    : estPgPassers <= skbSlots
    ? 95
    : Math.max(
        5,
        Math.min(
          97,
          Math.round(50 + marginVsCutoff * 1.45)
        )
      );

  return (
    <div className="max-w-5xl space-y-6">
      <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-xl sm:text-2xl font-semibold">Kalkulator Integrasi Nilai Akhir CPNS (40% SKD + 60% SKB)</h2>
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
            Hitung skor akhir sesuai rumus resmi PermenPANRB dan simulasikan target skor SKB untuk menyalip pesaing formasi.
          </p>
          {initialOverride && (
            <p className="mt-2 inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] px-3 py-1.5 text-xs font-semibold text-[#0F6855] dark:text-[#5EEAD4]">
              Terisi otomatis dari hasil Tryout SKD kamu (TWK {initialOverride.twk}, TIU {initialOverride.tiu}, TKP {initialOverride.tkp}).
            </p>
          )}
        </div>
        {bestSkd && (
          <button
            type="button"
            onClick={() => {
              setTwk(bestSkd.twk);
              setTiu(bestSkd.tiu);
              setTkp(bestSkd.tkp);
            }}
            className="min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold shrink-0 transition-colors cursor-pointer"
          >
            Isi dari SKD Terbaik Saya ({bestSkd.total})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Input Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* SKD Inputs */}
          <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold text-base">1. Skor SKD (Bobot 40%)</h3>
              <span
                className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                  skdEval.isDynamic
                    ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                    : skdPassed
                      ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                      : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
                }`}
              >
                {skdEval.statusLabel}
              </span>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="calc-kebutuhan" className="text-xs font-bold block">
                Jenis Penetapan Kebutuhan (Lampiran II KepmenPANRB 674/2026)
              </label>
              <select
                id="calc-kebutuhan"
                value={kebutuhan}
                onChange={(e) => setKebutuhan(e.target.value as KebutuhanCategory)}
                className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]"
              >
                {KEBUTUHAN_SPECS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label} ({s.scope})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label htmlFor="calc-twk" className="text-xs font-bold block">
                  TWK ({skdEval.spec.minTwk !== null ? `PG ${skdEval.spec.minTwk}` : "Tanpa PG subtes"} / Maks 150)
                </label>
                <input
                  id="calc-twk"
                  type="number"
                  min={0}
                  max={150}
                  value={twk}
                  onChange={(e) => setTwk(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="calc-tiu" className="text-xs font-bold block">
                  TIU ({skdEval.spec.minTiu !== null ? `PG ${skdEval.spec.minTiu}` : "Menyesuaikan"} / Maks 175)
                </label>
                <input
                  id="calc-tiu"
                  type="number"
                  min={0}
                  max={175}
                  value={tiu}
                  onChange={(e) => setTiu(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="calc-tkp" className="text-xs font-bold block">
                  TKP ({skdEval.spec.minTkp !== null ? `PG ${skdEval.spec.minTkp}` : "Tanpa PG subtes"} / Maks 225)
                </label>
                <input
                  id="calc-tkp"
                  type="number"
                  min={0}
                  max={225}
                  value={tkp}
                  onChange={(e) => setTkp(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
                />
              </div>
            </div>

            {skdEval.checks.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {skdEval.checks.map((c) => (
                  <span
                    key={c.label}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold tabular-nums border ${
                      c.passed
                        ? "bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300"
                        : "bg-rose-50 dark:bg-rose-950/35 border-rose-200 dark:border-rose-800/60 text-rose-800 dark:text-rose-300"
                    }`}
                  >
                    {c.label}: {c.actual} / min. {c.required} {c.passed ? "(Lulus)" : "(Kurang)"}
                  </span>
                ))}
              </div>
            )}

            <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] px-3.5 py-2.5 text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
              <strong className="text-[#101A17] dark:text-[#F2F7F4]">{skdEval.spec.label}:</strong>{" "}
              {skdEval.spec.note}
            </div>
          </section>

          {/* SKB Inputs */}
          <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold text-base">2. Skor SKB (Bobot 60%)</h3>
              <label className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={useAdditionalSkb}
                  onChange={(e) => setUseAdditionalSkb(e.target.checked)}
                  className="w-4 h-4 cursor-pointer"
                />
                Ada SKB Tambahan (Wawancara/Praktik)
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="calc-skb-cat" className="text-xs font-bold block">
                  Nilai CAT SKB (Skala 0-100)
                </label>
                <input
                  id="calc-skb-cat"
                  type="number"
                  min={0}
                  max={100}
                  step="0.5"
                  value={skbCat}
                  onChange={(e) => setSkbCat(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
                />
              </div>

              {useAdditionalSkb && (
                <>
                  <div className="space-y-1">
                    <label htmlFor="calc-skb-weight" className="text-xs font-bold block">
                      Bobot CAT SKB (Min 50%, contoh 75%)
                    </label>
                    <input
                      id="calc-skb-weight"
                      type="number"
                      min={50}
                      max={100}
                      value={skbCatWeightPct}
                      onChange={(e) => setSkbCatWeightPct(Number(e.target.value))}
                      className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label htmlFor="calc-skb-extra" className="text-xs font-bold block">
                      Nilai SKB Non-CAT / Wawancara / Praktik (Skala 0-100, bobot {100 - catPct}%)
                    </label>
                    <input
                      id="calc-skb-extra"
                      type="number"
                      min={0}
                      max={100}
                      step="0.5"
                      value={skbExtra}
                      onChange={(e) => setSkbExtra(Number(e.target.value))}
                      className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
                    />
                  </div>
                </>
              )}
            </div>

            <label className="flex items-start gap-2.5 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C] text-xs text-[#3B4A45] dark:text-[#9FB2AA] cursor-pointer">
              <input
                type="checkbox"
                checked={useKdkmpBonus}
                onChange={(e) => setUseKdkmpBonus(e.target.checked)}
                className="w-4 h-4 mt-0.5 accent-[#117560] cursor-pointer shrink-0"
              />
              <span>
                <strong className="text-[#101A17] dark:text-[#F2F7F4]">
                  Tambahan Nilai +10% Maks. SKB (SDM KDKMP / KNMP, TPK &ge; 120):
                </strong>{" "}
                sesuai Bagian G angka 6-7 KepmenPANRB 674/2026, nilai SKB ditambah +10 poin (maksimal tetap 100).
              </span>
            </label>
          </section>

          {/* Rival Simulator */}
          <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
            <h3 className="font-bold text-base">3. Simulasi Kejar Pesaing Formasi</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="calc-rival-skd" className="text-xs font-bold block">
                  Skor SKD Pesaing (Maks 550)
                </label>
                <input
                  id="calc-rival-skd"
                  type="number"
                  min={0}
                  max={550}
                  value={rivalSkdTotal}
                  onChange={(e) => setRivalSkdTotal(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="calc-rival-skb" className="text-xs font-bold block">
                  Estimasi SKB Pesaing (Skala 100)
                </label>
                <input
                  id="calc-rival-skb"
                  type="number"
                  min={0}
                  max={100}
                  step="0.5"
                  value={rivalSkbScore}
                  onChange={(e) => setRivalSkbScore(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Live Result Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] p-6 space-y-5">
            <div>
              <p className="text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">NILAI AKHIR INTEGRASI</p>
              <p className="font-editorial text-5xl font-semibold tabular-nums mt-1">{finalScore.toFixed(2)}</p>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">Skala 100 (Standar Pengumuman BKN)</p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[#C6DED4] dark:border-[#2A423A] text-sm">
              <div className="flex justify-between">
                <span className="text-[#3B4A45] dark:text-[#9FB2AA]">SKD Skala 100 ({skdTotal}/550)</span>
                <span className="font-bold tabular-nums">{skdScaled.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#3B4A45] dark:text-[#9FB2AA]">Kontribusi SKD (40%)</span>
                <span className="font-bold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums">{skdWeighted.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#3B4A45] dark:text-[#9FB2AA]">SKB Gabungan (Skala 100)</span>
                <span className="font-bold tabular-nums">{skbFinal100.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#3B4A45] dark:text-[#9FB2AA]">Kontribusi SKB (60%)</span>
                <span className="font-bold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums">{skbWeighted.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-3">
            <h3 className="font-bold text-sm">Perbandingan vs Pesaing</h3>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#3B4A45] dark:text-[#9FB2AA]">Nilai Akhir Pesaing</span>
              <span className="font-extrabold tabular-nums">{rivalFinal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#3B4A45] dark:text-[#9FB2AA]">Selisih Skor Kamu</span>
              <span
                className={`font-extrabold tabular-nums ${
                  diffPoints >= 0
                    ? "text-[#15803D] dark:text-[#4ADE80]"
                    : "text-[#B91C1C] dark:text-[#F87171]"
                }`}
              >
                {diffPoints >= 0 ? `+${diffPoints.toFixed(2)} (Unggul)` : `${diffPoints.toFixed(2)} (Tertinggal)`}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#EBF3EF] dark:bg-[#172420]/70 text-xs leading-relaxed text-[#24322D] dark:text-slate-200">
              {neededSkbToBeatRival <= 100 ? (
                <>
                  Untuk menyamai/mengungguli pesaing tersebut, kamu butuh nilai SKB minimal{" "}
                  <strong className="text-[#0F6855] dark:text-[#5EEAD4] tabular-nums">
                    {Math.max(0, neededSkbToBeatRival).toFixed(2)}
                  </strong>{" "}
                  (skala 100). Setiap selisih 10 poin SKD hanya setara 1,21 poin di SKB!
                </>
              ) : (
                <>
                  Selisih SKD cukup jauh sehingga nilai SKB yang dibutuhkan melebihi 100 ({neededSkbToBeatRival.toFixed(1)}). Fokuskan peningkatan skor SKD lewat Tryout Akbar &amp; Mini Drill.
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Simulasi Peluang Lolos SKD -> SKB (Aturan 3x Formasi PermenPANRB) */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-bold">
              SIMULASI ATURAN 3× FORMASI BKN
            </span>
            <h3 className="text-lg font-extrabold mt-1">
              Simulasi Peluang Lolos SKD ke Tahap SKB
            </h3>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
              Sesuai PermenPANRB, hanya peringkat terbaik maksimal <strong>3× kuota formasi</strong>{" "}
              dari pelamar yang lulus Passing Grade yang berhak melaju ke SKB.
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] text-xs font-bold shrink-0">
            Skor SKD Kamu: <span className="text-[#0F6855] dark:text-[#5EEAD4] tabular-nums">{skdTotal}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="space-y-1">
            <label htmlFor="sim-kuota" className="text-xs font-bold block">
              Kuota Formasi Incaran
            </label>
            <input
              id="sim-kuota"
              type="number"
              min={1}
              max={5000}
              value={formasiKuota}
              onChange={(e) => setFormasiKuota(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="sim-pelamar" className="text-xs font-bold block">
              Estimasi Total Pelamar (MS)
            </label>
            <input
              id="sim-pelamar"
              type="number"
              min={1}
              max={200000}
              value={totalPelamarMs}
              onChange={(e) => setTotalPelamarMs(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="sim-pg-rate" className="text-xs font-bold block">
              Perkiraan Lulus PG SKD (%)
            </label>
            <input
              id="sim-pg-rate"
              type="number"
              min={10}
              max={95}
              value={pgPassRatePct}
              onChange={(e) => setPgPassRatePct(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold tabular-nums"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5">
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4">
            <p className="text-[11px] font-bold text-[#3B4A45] dark:text-slate-400">Tiket Lolos SKB (3×)</p>
            <p className="text-2xl font-extrabold tabular-nums mt-1 text-[#117560] dark:text-[#5EEAD4]">
              Top {skbSlots}
            </p>
            <p className="text-[11px] text-[#3B4A45] dark:text-slate-400 mt-0.5">
              dari ~{estPgPassers} pelamar lulus PG
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4">
            <p className="text-[11px] font-bold text-[#3B4A45] dark:text-slate-400">Rasio Persaingan</p>
            <p className="text-2xl font-extrabold tabular-nums mt-1">
              1 : {ratioPerSeat >= 10 ? Math.round(ratioPerSeat) : ratioPerSeat.toFixed(1)}
            </p>
            <p className="text-[11px] text-[#3B4A45] dark:text-slate-400 mt-0.5">
              Butuh Top {Math.max(1, Math.round(topFractionNeeded * 100))}% pelamar PG
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4">
            <p className="text-[11px] font-bold text-[#3B4A45] dark:text-slate-400">Estimasi Cutoff Aman</p>
            <p className="text-2xl font-extrabold tabular-nums mt-1 text-amber-600 dark:text-amber-300">
              {estimatedCutoffSkd}
            </p>
            <p className="text-[11px] text-[#3B4A45] dark:text-slate-400 mt-0.5 tabular-nums">
              {marginVsCutoff >= 0
                ? `+${marginVsCutoff} poin di atas estimasi`
                : `${marginVsCutoff} poin di bawah estimasi`}
            </p>
          </div>
          <div
            className={`rounded-xl p-4 border ${
              !skdPassed
                ? "bg-[#FEE2E2]/70 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800"
                : skbChancePct >= 70
                ? "bg-[#DCFCE7]/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800"
                : "bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800"
            }`}
          >
            <p className="text-[11px] font-bold text-[#3B4A45] dark:text-slate-300">Indeks Peluang SKB</p>
            <p className="text-2xl font-extrabold tabular-nums mt-1">
              {skbChancePct}%
            </p>
            <p className="text-[11px] font-extrabold mt-0.5">
              {!skdPassed
                ? "Wajib lulus PG TWK/TIU/TKP dulu"
                : skbChancePct >= 70
                ? "Zona Aman Lolos SKB!"
                : skbChancePct >= 45
                ? "Persaingan Ketat, Kejar +20 Poin"
                : "Perlu Genjot Skor SKD"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
