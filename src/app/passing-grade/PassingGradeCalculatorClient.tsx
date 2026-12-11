"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type JalurId = "umum" | "cumlaude" | "diaspora" | "disabilitas" | "papua" | "daerah_tertinggal";

interface JalurRule {
  id: JalurId;
  label: string;
  shortLabel: string;
  twkMin: number | null;
  tiuMin: number;
  tkpMin: number | null;
  totalMin: number;
  note: string;
}

const JALUR_RULES: readonly JalurRule[] = [
  {
    id: "umum",
    label: "Formasi Umum & Putra/Putri Kalimantan",
    shortLabel: "Umum",
    twkMin: 65,
    tiuMin: 80,
    tkpMin: 166,
    totalMin: 311,
    note: "Wajib memenuhi ketiga ambang batas subtes secara bersamaan (TWK 65, TIU 80, TKP 166).",
  },
  {
    id: "cumlaude",
    label: "Lulusan Terbaik (Cumlaude)",
    shortLabel: "Cumlaude",
    twkMin: null,
    tiuMin: 85,
    tkpMin: null,
    totalMin: 311,
    note: "Nilai kumulatif SKD minimal 311 dengan syarat skor TIU minimal 85 (tanpa batas minimal khusus TWK & TKP).",
  },
  {
    id: "diaspora",
    label: "Diaspora",
    shortLabel: "Diaspora",
    twkMin: null,
    tiuMin: 85,
    tkpMin: null,
    totalMin: 311,
    note: "Nilai kumulatif SKD minimal 311 dengan skor TIU minimal 85.",
  },
  {
    id: "disabilitas",
    label: "Penyandang Disabilitas",
    shortLabel: "Disabilitas",
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    totalMin: 286,
    note: "Nilai kumulatif SKD minimal 286 dengan skor TIU minimal 60 (waktu ujian 130 menit khusus disabilitas sensorik netra).",
  },
  {
    id: "papua",
    label: "Putra/Putri Papua",
    shortLabel: "Papua",
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    totalMin: 286,
    note: "Nilai kumulatif SKD minimal 286 dengan skor TIU minimal 60.",
  },
  {
    id: "daerah_tertinggal",
    label: "Putra/Putri Daerah Tertinggal",
    shortLabel: "Daerah Tertinggal",
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    totalMin: 286,
    note: "Nilai kumulatif SKD minimal 286 dengan skor TIU minimal 60.",
  },
];

function clampScore(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function PassingGradeCalculatorClient() {
  const [jalurId, setJalurId] = useState<JalurId>("umum");
  const [twk, setTwk] = useState<number>(85);
  const [tiu, setTiu] = useState<number>(115);
  const [tkp, setTkp] = useState<number>(192);

  const rule = useMemo(
    () => JALUR_RULES.find((j) => j.id === jalurId) ?? JALUR_RULES[0],
    [jalurId]
  );

  const total = twk + tiu + tkp;
  const twkOk = rule.twkMin === null ? true : twk >= rule.twkMin;
  const tiuOk = tiu >= rule.tiuMin;
  const tkpOk = rule.tkpMin === null ? true : tkp >= rule.tkpMin;
  const totalOk = total >= rule.totalMin;
  const isPassed = twkOk && tiuOk && tkpOk && totalOk;

  const rankingZone = useMemo(() => {
    if (!isPassed) {
      return {
        label: "Belum Lolos Ambang Batas",
        tone: "bg-red-50 dark:bg-red-950/35 border-red-200 dark:border-red-900/60 text-red-800 dark:text-red-200",
        desc: "Skor belum memenuhi syarat minimal kelulusan SKD. Kejar terlebih dahulu subtes yang masih merah di bawah.",
      };
    }
    if (total >= 425) {
      return {
        label: "Zona Sangat Aman (Kandidat Kuat 3x Formasi Pusat)",
        tone: "bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200",
        desc: "Skor berada di papan atas nasional dan punya modal besar (bobot 40% SKD) untuk melaju ke tahap SKB.",
      };
    }
    if (total >= 385) {
      return {
        label: "Zona Kompetitif (Peluang Besar Lolos Perangkingan)",
        tone: "bg-teal-50 dark:bg-teal-950/35 border-teal-200 dark:border-teal-800/60 text-teal-900 dark:text-teal-200",
        desc: "Sudah aman untuk banyak formasi kementerian/daerah. Naikkan 15-25 poin lagi di TIU/TKP jika mengincar instansi favorit.",
      };
    }
    return {
      label: "Lulus PG, Namun Rawan Tergeser Perangkingan 3x Formasi",
      tone: "bg-amber-50 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200",
      desc: "Secara resmi kamu lulus passing grade, tetapi di instansi ramai peserta sering butuh skor minimal 390-420+ untuk masuk 3 besar per kursi.",
    };
  }, [isPassed, total]);

  return (
    <section
      aria-labelledby="calc-pg-heading"
      className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-6"
    >
      <div className="space-y-1.5">
        <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
          Kalkulator Cek Lolos Instan • Gratis Tanpa Login
        </p>
        <h2 id="calc-pg-heading" className="font-editorial text-2xl sm:text-[28px] font-bold tracking-[-0.015em]">
          Simulasi Kelulusan Passing Grade SKD 2026
        </h2>
        <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
          Pilih jalur formasimu lalu geser atau ketik skor TWK, TIU, dan TKP untuk melihat status
          ambang batas resmi sekaligus estimasi keamanan perangkingan 3x formasi.
        </p>
      </div>

      {/* Jalur selector */}
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
          1. Pilih Jalur Formasi
        </p>
        <div className="flex flex-wrap gap-2">
          {JALUR_RULES.map((item) => {
            const active = item.id === jalurId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setJalurId(item.id)}
                className={`min-h-[42px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                  active
                    ? "bg-[#117560] text-white border-[#117560] dark:bg-[#5EEAD4] dark:text-[#0C100F] dark:border-[#5EEAD4]"
                    : "bg-[#FAF9F5] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] border-[#E5E3DB] dark:border-[#2A3733] hover:border-[#117560]"
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
          <strong className="text-[#101A17] dark:text-[#F2F7F4]">{rule.label}:</strong> {rule.note}
        </p>
      </div>

      {/* Score Inputs + Live Result */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {/* TWK */}
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#18211E] border border-[#E5E3DB] dark:border-[#26332E] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="pg-twk" className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4]">
                TWK (Maks 150)
              </label>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                  twkOk
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300"
                }`}
              >
                {rule.twkMin === null ? "Kumulatif" : `Min ${rule.twkMin}`}
              </span>
            </div>
            <input
              id="pg-twk"
              type="number"
              min={0}
              max={150}
              step={5}
              value={twk}
              onChange={(e) => setTwk(clampScore(Number(e.target.value), 0, 150))}
              className="w-full min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#0F1513] border border-[#DDDAD0] dark:border-[#2A3733] text-lg font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4]"
            />
            <input
              aria-label="Geser skor TWK"
              type="range"
              min={0}
              max={150}
              step={5}
              value={twk}
              onChange={(e) => setTwk(Number(e.target.value))}
              className="w-full accent-[#117560]"
            />
            <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
              Benar {Math.round(twk / 5)} dari 30 soal
            </p>
          </div>

          {/* TIU */}
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#18211E] border border-[#E5E3DB] dark:border-[#26332E] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="pg-tiu" className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4]">
                TIU (Maks 175)
              </label>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                  tiuOk
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300"
                }`}
              >
                Min {rule.tiuMin}
              </span>
            </div>
            <input
              id="pg-tiu"
              type="number"
              min={0}
              max={175}
              step={5}
              value={tiu}
              onChange={(e) => setTiu(clampScore(Number(e.target.value), 0, 175))}
              className="w-full min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#0F1513] border border-[#DDDAD0] dark:border-[#2A3733] text-lg font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4]"
            />
            <input
              aria-label="Geser skor TIU"
              type="range"
              min={0}
              max={175}
              step={5}
              value={tiu}
              onChange={(e) => setTiu(Number(e.target.value))}
              className="w-full accent-[#117560]"
            />
            <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
              Benar {Math.round(tiu / 5)} dari 35 soal
            </p>
          </div>

          {/* TKP */}
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#18211E] border border-[#E5E3DB] dark:border-[#26332E] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="pg-tkp" className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4]">
                TKP (Maks 225)
              </label>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                  tkpOk
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300"
                }`}
              >
                {rule.tkpMin === null ? "Kumulatif" : `Min ${rule.tkpMin}`}
              </span>
            </div>
            <input
              id="pg-tkp"
              type="number"
              min={0}
              max={225}
              step={1}
              value={tkp}
              onChange={(e) => setTkp(clampScore(Number(e.target.value), 0, 225))}
              className="w-full min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#0F1513] border border-[#DDDAD0] dark:border-[#2A3733] text-lg font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4]"
            />
            <input
              aria-label="Geser skor TKP"
              type="range"
              min={0}
              max={225}
              step={1}
              value={tkp}
              onChange={(e) => setTkp(Number(e.target.value))}
              className="w-full accent-[#117560]"
            />
            <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
              Rata-rata {(tkp / 45).toFixed(2)} / 5,00 per soal
            </p>
          </div>
        </div>

        {/* Live Result Summary Card */}
        <div className={`lg:col-span-5 rounded-2xl border p-5 space-y-3.5 ${rankingZone.tone}`}>
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-80">
                Total Skor SKD
              </p>
              <p className="font-editorial text-4xl font-bold tabular-nums leading-tight">
                {total} <span className="text-base font-semibold opacity-75">/ 550</span>
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white/75 dark:bg-black/30 tabular-nums">
              Min Kumulatif: {rule.totalMin}
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-extrabold">{rankingZone.label}</p>
            <p className="text-xs sm:text-[13px] leading-relaxed opacity-90">{rankingZone.desc}</p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              href="/diagnostik"
              className="inline-flex items-center justify-center min-h-[40px] px-3.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:text-[#0C100F] text-white text-xs font-bold transition-colors"
            >
              Ukur Skor Aslimu (10 Menit)
            </Link>
            <Link
              href="/simulasi-ranking"
              className="inline-flex items-center justify-center min-h-[40px] px-3.5 rounded-xl bg-white/85 dark:bg-[#131917] border border-current/20 text-xs font-bold transition-colors hover:underline"
            >
              Hitung Integrasi SKD+SKB
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
