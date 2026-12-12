"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { CasnQuadrantItem, CasnQuadrantResult } from "@/lib/casn-formasi";
import { IconSearch } from "@/components/Icons";

interface KuadranEmasClientProps {
  initialData: CasnQuadrantResult;
}

type SalaryMetric = "avg" | "max";
type SkbFilter = "all" | "full_cat" | "non_gugur" | "gugur";
type QuadrantKey = "emas" | "sultan" | "realistis" | "hardcore";

const POPULAR_JURUSAN = [
  { label: "Semua Jurusan", value: "" },
  { label: "S-1 Manajemen", value: "S-1 MANAJEMEN" },
  { label: "S-1 Akuntansi", value: "S-1 AKUNTANSI" },
  { label: "S-1 Hukum", value: "S-1 HUKUM" },
  { label: "S-1 Informatika", value: "TEKNIK INFORMATIKA" },
  { label: "S-1 Ilmu Komunikasi", value: "ILMU KOMUNIKASI" },
  { label: "D-III Keperawatan", value: "KEPERAWATAN" },
  { label: "SMA / SMK", value: "SMA/SMK" },
] as const;

const QUADRANT_META: Record<
  QuadrantKey,
  {
    label: string;
    shortLabel: string;
    desc: string;
    badgeCls: string;
    dotBorder: string;
    ringCls: string;
  }
> = {
  emas: {
    label: "Kuadran Emas (Sweet Spot)",
    shortLabel: "Kuadran Emas",
    desc: "Estimasi gaji di atas median dengan rasio persaingan lebih longgar.",
    badgeCls:
      "bg-[#DCFCE7] dark:bg-emerald-950/70 text-[#15803D] dark:text-[#4ADE80] border-[#BBF7D0] dark:border-emerald-800",
    dotBorder: "border-[#117560] dark:border-[#5EEAD4]",
    ringCls: "ring-[#117560]/35 dark:ring-[#5EEAD4]/40",
  },
  sultan: {
    label: "Gaji Sultan, Saingan Ketat",
    shortLabel: "Gaji Sultan",
    desc: "Estimasi penghasilan tinggi, namun rasio pelamar di atas median nasional.",
    badgeCls:
      "bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-800",
    dotBorder: "border-amber-600 dark:border-amber-400",
    ringCls: "ring-amber-500/35",
  },
  realistis: {
    label: "Peluang Realistis",
    shortLabel: "Peluang Realistis",
    desc: "Rasio persaingan lebih longgar atau kuota besar dengan gaji standar instansi.",
    badgeCls:
      "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] border-[#C6DED4] dark:border-[#2A423A]",
    dotBorder: "border-[#52796F] dark:border-[#7FD9C8]",
    ringCls: "ring-[#52796F]/30",
  },
  hardcore: {
    label: "Zona Hardcore",
    shortLabel: "Zona Hardcore",
    desc: "Persaingan super ketat (rasio di atas median) dengan gaji di bawah median.",
    badgeCls:
      "bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-800",
    dotBorder: "border-rose-600 dark:border-rose-400",
    ringCls: "ring-rose-500/35",
  },
};

function fmtNum(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

function fmtJuta(n: number): string {
  if (!n || n <= 0) return "-";
  const jt = n / 1_000_000;
  return `Rp${jt.toFixed(jt >= 10 ? 1 : 2).replace(".", ",")} jt`;
}

function fmtRp(n: number | null | undefined): string {
  if (!n || n <= 0) return "-";
  return "Rp" + new Intl.NumberFormat("id-ID").format(Math.round(n));
}

function classifyQuadrant(
  ratio: number,
  salary: number,
  medianRatio: number,
  medianSalary: number
): QuadrantKey {
  const isLoose = ratio <= medianRatio;
  const isHighPay = salary >= medianSalary;
  if (isLoose && isHighPay) return "emas";
  if (!isLoose && isHighPay) return "sultan";
  if (isLoose && !isHighPay) return "realistis";
  return "hardcore";
}

interface PositionedNode {
  item: CasnQuadrantItem;
  quadrant: QuadrantKey;
  active: boolean;
  salaryValue: number;
  displayKuota: number;
  xPct: number;
  yPct: number;
  sizePx: number;
}

const LOG_MIN = Math.log10(1.8);
const LOG_MAX = Math.log10(125);
const X_TICKS = [2, 5, 10, 25, 50, 100];

function ratioToXPct(ratio: number): number {
  const clamped = Math.min(120, Math.max(1.8, ratio));
  const norm = (Math.log10(clamped) - LOG_MIN) / (LOG_MAX - LOG_MIN);
  return 6 + norm * 88;
}

export function KuadranEmasClient({ initialData }: KuadranEmasClientProps) {
  const [data, setData] = useState<CasnQuadrantResult>(initialData);
  const [jurusanInput, setJurusanInput] = useState(initialData.jurusan || "");
  const [salaryMetric, setSalaryMetric] = useState<SalaryMetric>("avg");
  const [skbFilter, setSkbFilter] = useState<SkbFilter>("all");
  const [quadrantFilter, setQuadrantFilter] = useState<"all" | QuadrantKey>("all");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string>("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  const activeSecondaryFilterCount =
    (salaryMetric !== "avg" ? 1 : 0) +
    (skbFilter !== "all" ? 1 : 0) +
    (quadrantFilter !== "all" ? 1 : 0);

  const activePillCls =
    "bg-[#117560] border-[#117560] text-white dark:bg-[#5EEAD4] dark:border-[#5EEAD4] dark:text-[#0C100F]";
  const inactivePillCls =
    "bg-[#FAF9F5] dark:bg-[#192220] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#C5D3CD] hover:border-[#117560] dark:hover:border-[#5EEAD4]";

  const fetchByJurusan = useCallback(async (nextJurusan: string) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const qs = nextJurusan.trim() ? `?jurusan=${encodeURIComponent(nextJurusan.trim())}` : "";
      const res = await fetch(`/api/casn/kuadran${qs}`, { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Gagal memuat data peta kuadran.");
        return;
      }
      setData(json as CasnQuadrantResult);
    } catch {
      setErrorMsg("Koneksi bermasalah saat memuat filter jurusan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }, []);

  const hasJurusanFilter = data.jurusan.trim().length >= 2;

  const { nodes, medianXPct, medianYPct, yTicks, activeCount, countsByQuadrant, yMin, yMax } =
    useMemo(() => {
      const medianSalary =
        salaryMetric === "avg" ? data.medianAvgSalary : data.medianMaxSalary;

      const rawSalaries = data.items
        .map((it) => {
          if (hasJurusanFilter && it.matchesJurusan) {
            return salaryMetric === "avg" ? it.matchedAvgSalaryMax : it.matchedHighestSalaryMax;
          }
          return salaryMetric === "avg" ? it.avgSalaryMax : it.highestSalaryMax;
        })
        .filter((s) => s > 0);

      const rawMin = rawSalaries.length > 0 ? Math.min(...rawSalaries) : 5_000_000;
      const rawMax = rawSalaries.length > 0 ? Math.max(...rawSalaries) : 20_000_000;
      const padMin = Math.max(4_000_000, Math.floor((rawMin - 1_200_000) / 1_000_000) * 1_000_000);
      const padMax = Math.ceil((rawMax + 1_500_000) / 2_000_000) * 2_000_000;
      const safeSpan = Math.max(4_000_000, padMax - padMin);

      const salaryToYPct = (sal: number) => {
        const clamped = Math.min(padMax, Math.max(padMin, sal));
        const norm = (clamped - padMin) / safeSpan;
        return 91 - norm * 82; // top = high salary (9%), bottom = low salary (91%)
      };

      const counts: Record<QuadrantKey, number> = {
        emas: 0,
        sultan: 0,
        realistis: 0,
        hardcore: 0,
      };

      const built: PositionedNode[] = data.items.map((item) => {
        const salaryValue =
          hasJurusanFilter && item.matchesJurusan
            ? salaryMetric === "avg"
              ? item.matchedAvgSalaryMax
              : item.matchedHighestSalaryMax
            : salaryMetric === "avg"
              ? item.avgSalaryMax
              : item.highestSalaryMax;

        const displayKuota = hasJurusanFilter ? item.matchedKuota : item.totalKuota;
        const quadrant = classifyQuadrant(
          item.pelamarPerKuota,
          salaryValue,
          data.medianRatio,
          medianSalary
        );

        let skbOk = true;
        if (skbFilter === "full_cat") skbOk = item.skbMode === "full_cat";
        else if (skbFilter === "non_gugur") skbOk = !item.hasDisqualifyingStage;
        else if (skbFilter === "gugur") skbOk = item.hasDisqualifyingStage;

        const quadOk = quadrantFilter === "all" || quadrant === quadrantFilter;
        const active = item.matchesJurusan && skbOk && quadOk;

        if (item.matchesJurusan && skbOk) {
          counts[quadrant] += 1;
        }

        // Bubble diameter proportional to sqrt(kuota), kept crisp 36..58px
        const kuotaBasis = Math.max(200, displayKuota || item.totalKuota);
        const sizePx = Math.round(
          36 + Math.min(22, (Math.sqrt(kuotaBasis) / Math.sqrt(70000)) * 24)
        );

        return {
          item,
          quadrant,
          active,
          salaryValue,
          displayKuota,
          xPct: ratioToXPct(item.pelamarPerKuota),
          yPct: salaryToYPct(salaryValue),
          sizePx,
        };
      });

      // Deterministic aspect-aware anti-overlap relaxation so logos stay well separated
      for (let iter = 0; iter < 20; iter++) {
        for (let i = 0; i < built.length; i++) {
          for (let j = i + 1; j < built.length; j++) {
            const a = built[i];
            const b = built[j];
            const avgSize = (a.sizePx + b.sizePx) * 0.5;
            const minX = Math.max(7.6, (avgSize / 680) * 100 + 1.8);
            const minY = Math.max(10.4, (avgSize / 470) * 100 + 2.2);
            const nx = (b.xPct - a.xPct) / minX;
            const ny = (b.yPct - a.yPct) / minY;
            const normDist = Math.hypot(nx, ny);
            if (normDist < 1) {
              const angle =
                normDist > 0.001
                  ? Math.atan2(ny, nx)
                  : ((i * 37 + j * 73) % 360) * (Math.PI / 180);
              const overlap = (1 - normDist) * 0.44;
              const pushX = Math.cos(angle) * overlap * minX;
              const pushY = Math.sin(angle) * overlap * minY;
              a.xPct = Math.min(93, Math.max(7, a.xPct - pushX));
              a.yPct = Math.min(89, Math.max(13, a.yPct - pushY));
              b.xPct = Math.min(93, Math.max(7, b.xPct + pushX));
              b.yPct = Math.min(89, Math.max(13, b.yPct + pushY));
            }
          }
        }
      }

      const tickStep = safeSpan <= 8_000_000 ? 2_000_000 : safeSpan <= 16_000_000 ? 4_000_000 : 5_000_000;
      const ticks: Array<{ val: number; yPct: number }> = [];
      for (let v = padMin; v <= padMax; v += tickStep) {
        ticks.push({ val: v, yPct: salaryToYPct(v) });
      }

      return {
        nodes: built,
        medianXPct: ratioToXPct(data.medianRatio),
        medianYPct: salaryToYPct(medianSalary),
        yTicks: ticks,
        activeCount: built.filter((n) => n.active).length,
        countsByQuadrant: counts,
        yMin: padMin,
        yMax: padMax,
      };
    }, [data, hasJurusanFilter, salaryMetric, skbFilter, quadrantFilter]);

  // Keep selected instansi aligned with active filter (default to #1 Kuadran Emas winner!)
  const bestDefaultNode = useMemo(() => {
    const activeNodes = nodes.filter((n) => n.active);
    const pool = activeNodes.length > 0 ? activeNodes : nodes;
    const emasPool = pool.filter((n) => n.quadrant === "emas");
    const target = emasPool.length > 0 ? emasPool : pool;
    return [...target].sort(
      (a, b) => a.item.pelamarPerKuota - b.item.pelamarPerKuota || b.salaryValue - a.salaryValue
    )[0];
  }, [nodes]);

  useEffect(() => {
    if (!selectedSlug || !nodes.some((n) => n.item.slug === selectedSlug && n.active)) {
      if (bestDefaultNode) {
        setSelectedSlug(bestDefaultNode.item.slug);
      }
    }
  }, [bestDefaultNode, nodes, selectedSlug]);

  const selectedNode =
    nodes.find((n) => n.item.slug === selectedSlug) ?? bestDefaultNode ?? nodes[0];

  const sortedTableNodes = useMemo(() => {
    const order: Record<QuadrantKey, number> = { emas: 0, realistis: 1, sultan: 2, hardcore: 3 };
    return [...nodes]
      .filter((n) => n.active)
      .sort(
        (a, b) =>
          order[a.quadrant] - order[b.quadrant] ||
          a.item.pelamarPerKuota - b.item.pelamarPerKuota ||
          b.salaryValue - a.salaryValue
      );
  }, [nodes]);

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    fetchByJurusan(jurusanInput);
  }

  function handleChipClick(val: string) {
    setJurusanInput(val);
    fetchByJurusan(val);
  }

  function handleResetFilters() {
    setJurusanInput("");
    setSkbFilter("all");
    setQuadrantFilter("all");
    if (data.jurusan) fetchByJurusan("");
  }

  const medianSalaryDisplay =
    salaryMetric === "avg" ? data.medianAvgSalary : data.medianMaxSalary;

  // 4 well-spaced corner landmarks always display compact short label on desktop
  const landmarkSlugs = useMemo(() => {
    const set = new Set<string>([
      "kementerian-kesehatan",
      "kementerian-kehutanan",
      "badan-pemeriksa-keuangan",
      "bssn",
    ]);
    if (selectedNode) set.add(selectedNode.item.slug);
    return set;
  }, [selectedNode]);

  return (
    <div className="space-y-6">
      {/* Controls & Filter Strip */}
      <section
        aria-label="Filter peta Kuadran Emas CPNS 2026"
        className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 sm:p-5 space-y-3 sm:space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-2.5 sm:gap-3">
          <form onSubmit={handleFormSubmit} className="flex-1 flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <label htmlFor="kuadran-jurusan-input" className="sr-only">
                Filter berdasarkan jurusan pendidikan atau jabatan
              </label>
              <IconSearch className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="kuadran-jurusan-input"
                type="search"
                value={jurusanInput}
                onChange={(e) => setJurusanInput(e.target.value)}
                placeholder="Filter jurusanmu (mis. S-1 Manajemen, S-1 Hukum, SMA/SMK)..."
                className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
              />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 sm:flex-none inline-flex items-center justify-center min-h-[44px] px-4 sm:px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-bold transition-colors disabled:opacity-60 shrink-0"
              >
                {loading ? "Memuat..." : "Terapkan Jurusan"}
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                aria-controls="kuadran-secondary-filters"
                className={`sm:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border text-xs font-bold transition-colors shrink-0 ${
                  mobileFiltersOpen || activeSecondaryFilterCount > 0
                    ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#6EE0CC]"
                    : "bg-[#FAF9F5] dark:bg-[#192220] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#C5D3CD]"
                }`}
              >
                <span>Filter</span>
                {activeSecondaryFilterCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-[10px] font-mono tabular-nums">
                    {activeSecondaryFilterCount}
                  </span>
                )}
                <span aria-hidden="true" className="text-[10px]">
                  {mobileFiltersOpen ? "▲" : "▼"}
                </span>
              </button>
            </div>
          </form>

          {/* Y-Axis Metric Segmented Control (Desktop inline) */}
          <div
            role="group"
            aria-label="Pilih metrik sumbu gaji"
            className="hidden sm:inline-flex items-center p-1 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] self-start shrink-0"
          >
            <button
              type="button"
              onClick={() => setSalaryMetric("avg")}
              aria-pressed={salaryMetric === "avg"}
              className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold transition-colors ${
                salaryMetric === "avg"
                  ? "bg-[#117560] text-white dark:bg-[#5EEAD4] dark:text-[#0C100F]"
                  : "text-[#3B4A45] dark:text-[#B3C3BC] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
              }`}
            >
              Rata-rata Gaji Atas
            </button>
            <button
              type="button"
              onClick={() => setSalaryMetric("max")}
              aria-pressed={salaryMetric === "max"}
              className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold transition-colors ${
                salaryMetric === "max"
                  ? "bg-[#117560] text-white dark:bg-[#5EEAD4] dark:text-[#0C100F]"
                  : "text-[#3B4A45] dark:text-[#B3C3BC] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
              }`}
            >
              Gaji Tertinggi (Max)
            </button>
          </div>
        </div>

        {/* Collapsible Secondary Filters on Mobile (< sm), always visible on sm+ */}
        <div
          id="kuadran-secondary-filters"
          className={`${mobileFiltersOpen ? "block" : "hidden"} sm:block space-y-3.5`}
        >
          {/* Mobile-only Y-Axis Metric Switcher */}
          <div className="sm:hidden flex flex-col gap-1.5">
            <span className="text-[11px] font-bold text-[#525E59] dark:text-[#9FB2AA]">
              Metrik Sumbu Gaji:
            </span>
            <div
              role="group"
              aria-label="Pilih metrik sumbu gaji mobile"
              className="grid grid-cols-2 p-1 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C]"
            >
              <button
                type="button"
                onClick={() => setSalaryMetric("avg")}
                aria-pressed={salaryMetric === "avg"}
                className={`min-h-[40px] px-2.5 rounded-lg text-xs font-bold transition-colors ${
                  salaryMetric === "avg"
                    ? "bg-[#117560] text-white dark:bg-[#5EEAD4] dark:text-[#0C100F]"
                    : "text-[#3B4A45] dark:text-[#B3C3BC]"
                }`}
              >
                Rata-rata Gaji
              </button>
              <button
                type="button"
                onClick={() => setSalaryMetric("max")}
                aria-pressed={salaryMetric === "max"}
                className={`min-h-[40px] px-2.5 rounded-lg text-xs font-bold transition-colors ${
                  salaryMetric === "max"
                    ? "bg-[#117560] text-white dark:bg-[#5EEAD4] dark:text-[#0C100F]"
                    : "text-[#3B4A45] dark:text-[#B3C3BC]"
                }`}
              >
                Gaji Tertinggi
              </button>
            </div>
          </div>

          {/* Popular Major Quick Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-[#525E59] dark:text-[#9FB2AA] mr-1">
              Jurusan cepat:
            </span>
            {POPULAR_JURUSAN.map((chip) => {
              const isCurrent = data.jurusan.toUpperCase() === chip.value.toUpperCase();
              return (
                <button
                  key={chip.label}
                  type="button"
                  disabled={loading}
                  onClick={() => handleChipClick(chip.value)}
                  aria-pressed={isCurrent}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold border transition-colors ${
                    isCurrent ? activePillCls : inactivePillCls
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* SKB Filter + Quadrant Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-[#525E59] dark:text-[#9FB2AA] mr-1">
                Skema SKB:
              </span>
              {(
                [
                  { id: "all", label: "Semua SKB" },
                  { id: "full_cat", label: "Full CAT 100%" },
                  { id: "non_gugur", label: "Tidak Menggugurkan" },
                  { id: "gugur", label: "Ada Tahap Gugur" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSkbFilter(opt.id)}
                  aria-pressed={skbFilter === opt.id}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold border transition-colors ${
                    skbFilter === opt.id ? activePillCls : inactivePillCls
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: `Semua (${activeCount})` },
                  { id: "emas", label: `Kuadran Emas (${countsByQuadrant.emas})` },
                  { id: "sultan", label: `Gaji Sultan (${countsByQuadrant.sultan})` },
                  { id: "realistis", label: `Realistis (${countsByQuadrant.realistis})` },
                  { id: "hardcore", label: `Hardcore (${countsByQuadrant.hardcore})` },
                ] as const
              ).map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setQuadrantFilter(q.id)}
                  aria-pressed={quadrantFilter === q.id}
                  className={`min-h-[36px] px-2.5 rounded-lg text-[11px] font-bold border tabular-nums transition-colors ${
                    quadrantFilter === q.id ? activePillCls : inactivePillCls
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 px-4 py-3 text-sm font-semibold text-rose-800 dark:text-rose-200"
        >
          {errorMsg}
        </div>
      )}

      {/* Main Split Stage: 2D Quadrant Plot + Sticky Detail Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* 2D Quadrant Plot (8 cols) */}
        <section
          ref={mapRef}
          aria-label="Peta Kuadran 2D Gaji vs Rasio Persaingan 23 Instansi CPNS 2026"
          className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-editorial text-lg sm:text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
                Peta Kuadran 23 Instansi Nasional 2026
                {hasJurusanFilter ? ` (${data.jurusan})` : ""}
              </h2>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                Klik logo instansi untuk lihat rincian rasio, gaji, dan skema SKB. Ukuran lingkaran
                mewakili besar kuota kursi.
              </p>
            </div>
            <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#B3C3BC] tabular-nums">
              Data BKN {data.asOf}
            </span>
          </div>

          {/* Interactive Scatter Canvas */}
          <div className="relative w-full pl-11 sm:pl-14 pb-9 pt-2">
            {/* Y-Axis Label */}
            <div className="hidden sm:flex items-center justify-center absolute left-0 top-2 bottom-9 w-5 pointer-events-none">
              <span className="-rotate-90 whitespace-nowrap font-mono text-[10px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                {salaryMetric === "avg" ? "Rata-rata Gaji Atas" : "Gaji Tertinggi BKN"}
              </span>
            </div>

            <div className="relative w-full aspect-[5/6] sm:aspect-[16/11] min-h-[370px] sm:min-h-[420px] rounded-xl border border-[#DDDAD0] dark:border-[#25302C] overflow-hidden bg-[#FAF9F5] dark:bg-[#0C100F]">
              {/* 4 Quadrant Background Regions anchored to exact statistical median */}
              {/* Top-Left: Kuadran Emas */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 bg-[#EBF3EF]/85 dark:bg-[#122620]/70 transition-all duration-300"
                style={{ width: `${medianXPct}%`, height: `${medianYPct}%` }}
              />
              {/* Top-Right: Gaji Sultan */}
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 bg-amber-50/75 dark:bg-amber-950/20 transition-all duration-300"
                style={{ width: `${100 - medianXPct}%`, height: `${medianYPct}%` }}
              />
              {/* Bottom-Left: Peluang Realistis */}
              <div
                aria-hidden="true"
                className="absolute left-0 bottom-0 bg-[#F7F6F0]/80 dark:bg-[#131917]/65 transition-all duration-300"
                style={{ width: `${medianXPct}%`, height: `${100 - medianYPct}%` }}
              />
              {/* Bottom-Right: Zona Hardcore */}
              <div
                aria-hidden="true"
                className="absolute right-0 bottom-0 bg-rose-50/65 dark:bg-rose-950/20 transition-all duration-300"
                style={{ width: `${100 - medianXPct}%`, height: `${100 - medianYPct}%` }}
              />

              {/* Subtle SVG Gridlines + Median Crosshairs */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {X_TICKS.map((tick) => {
                  const x = ratioToXPct(tick);
                  return (
                    <line
                      key={`gx-${tick}`}
                      x1={x}
                      y1={0}
                      x2={x}
                      y2={100}
                      stroke="currentColor"
                      strokeOpacity="0.08"
                      strokeWidth="0.3"
                      className="text-[#101A17] dark:text-[#F2F7F4]"
                    />
                  );
                })}
                {yTicks.map((t) => (
                  <line
                    key={`gy-${t.val}`}
                    x1={0}
                    y1={t.yPct}
                    x2={100}
                    y2={t.yPct}
                    stroke="currentColor"
                    strokeOpacity="0.08"
                    strokeWidth="0.3"
                    className="text-[#101A17] dark:text-[#F2F7F4]"
                  />
                ))}
                {/* Median Vertical Divider */}
                <line
                  x1={medianXPct}
                  y1={0}
                  x2={medianXPct}
                  y2={100}
                  stroke="#117560"
                  strokeOpacity="0.45"
                  strokeWidth="0.45"
                  strokeDasharray="1.8 1.5"
                />
                {/* Median Horizontal Divider */}
                <line
                  x1={0}
                  y1={medianYPct}
                  x2={100}
                  y2={medianYPct}
                  stroke="#117560"
                  strokeOpacity="0.45"
                  strokeWidth="0.45"
                  strokeDasharray="1.8 1.5"
                />
              </svg>

              {/* Corner Quadrant Watermark Labels */}
              <div className="pointer-events-none absolute left-2 sm:left-2.5 top-2 z-10">
                <span className="inline-block px-1.5 sm:px-2 py-0.5 rounded-md bg-white/90 dark:bg-[#0C100F]/90 border border-[#C6DED4] dark:border-[#2A423A] font-mono text-[9px] sm:text-[10px] font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                  KUADRAN EMAS<span className="hidden sm:inline"> • LONGGAR &amp; GAJI TINGGI</span>
                </span>
              </div>
              <div className="pointer-events-none absolute right-2 sm:right-2.5 top-2 z-10 text-right">
                <span className="inline-block px-1.5 sm:px-2 py-0.5 rounded-md bg-white/90 dark:bg-[#0C100F]/90 border border-amber-200 dark:border-amber-900 font-mono text-[9px] sm:text-[10px] font-bold text-amber-800 dark:text-amber-300">
                  GAJI SULTAN<span className="hidden sm:inline"> • KETAT</span>
                </span>
              </div>
              <div className="pointer-events-none absolute left-2 sm:left-2.5 bottom-2 z-10">
                <span className="inline-block px-1.5 sm:px-2 py-0.5 rounded-md bg-white/85 dark:bg-[#0C100F]/85 border border-[#E5E3DB] dark:border-[#25302C] font-mono text-[9px] sm:text-[10px] font-bold text-[#525E59] dark:text-[#9FB2AA]">
                  PELUANG REALISTIS
                </span>
              </div>
              <div className="pointer-events-none absolute right-2 sm:right-2.5 bottom-2 z-10 text-right">
                <span className="inline-block px-1.5 sm:px-2 py-0.5 rounded-md bg-white/90 dark:bg-[#0C100F]/90 border border-rose-200 dark:border-rose-900 font-mono text-[9px] sm:text-[10px] font-bold text-rose-700 dark:text-rose-300">
                  ZONA HARDCORE
                </span>
              </div>

              {/* Loading Overlay */}
              {loading && (
                <div className="absolute inset-0 z-30 bg-white/60 dark:bg-[#0C100F]/60 flex items-center justify-center">
                  <span className="px-4 py-2 rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold text-[#0F6855] dark:text-[#5EEAD4]">
                    Menghitung posisi 23 instansi...
                  </span>
                </div>
              )}

              {/* Interactive Institution Logo Bubbles */}
              {nodes.map((node) => {
                const isSelected = selectedNode?.item.slug === node.item.slug;
                const qMeta = QUADRANT_META[node.quadrant];
                const showLabel = isSelected || (node.active && landmarkSlugs.has(node.item.slug));

                return (
                  <button
                    key={node.item.slug}
                    type="button"
                    onClick={() => setSelectedSlug(node.item.slug)}
                    onMouseEnter={() => {
                      if (node.active) setSelectedSlug(node.item.slug);
                    }}
                    aria-label={`${node.item.shortName}: ${qMeta.shortLabel}, rasio 1 banding ${node.item.pelamarPerKuota}, gaji ${fmtJuta(node.salaryValue)}`}
                    aria-pressed={isSelected}
                    style={{
                      left: `${node.xPct}%`,
                      top: `${node.yPct}%`,
                      zIndex: isSelected ? 40 : node.active ? 20 : 10,
                    }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus-visible:outline-none transition-[transform,opacity] duration-200 ${
                      node.active ? "opacity-100 hover:scale-110" : "opacity-20 hover:opacity-55"
                    } ${isSelected ? "scale-105 sm:scale-115" : ""}`}
                  >
                    <span
                      style={{ "--sz": `${node.sizePx}px` } as React.CSSProperties}
                      className={`w-[calc(var(--sz)*0.68)] h-[calc(var(--sz)*0.68)] sm:w-[var(--sz)] sm:h-[var(--sz)] rounded-full bg-white dark:bg-[#F2F6F4] border-2 p-1 sm:p-1.5 flex items-center justify-center shadow-sm dark:shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition-shadow ${
                        qMeta.dotBorder
                      } ${
                        isSelected
                          ? `ring-4 ${qMeta.ringCls} shadow-md`
                          : "group-focus-visible:ring-4 group-focus-visible:ring-[#117560]/50"
                      }`}
                    >
                      {node.item.logoPath ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={node.item.logoPath}
                          alt=""
                          width={40}
                          height={40}
                          className="w-full h-full object-contain pointer-events-none"
                        />
                      ) : (
                        <span className="text-[10px] font-extrabold text-[#101A17]">
                          {node.item.shortName.slice(0, 3)}
                        </span>
                      )}
                    </span>
                    {showLabel && (
                      <span
                        className={`pointer-events-none absolute px-1.5 py-0.5 rounded text-[10px] font-bold leading-none whitespace-nowrap border shadow-sm ${
                          node.xPct < 16
                            ? "left-0"
                            : node.xPct > 84
                              ? "right-0"
                              : "left-1/2 -translate-x-1/2"
                        } ${
                          node.yPct > 30 ? "bottom-[calc(100%+4px)]" : "top-[calc(100%+4px)]"
                        } ${
                          isSelected
                            ? "inline-block bg-[#101A17] dark:bg-[#F2F7F4] text-white dark:text-[#0C100F] border-transparent"
                            : "hidden sm:inline-block bg-white/95 dark:bg-[#131917]/95 text-[#101A17] dark:text-[#F2F7F4] border-[#E5E3DB] dark:border-[#25302C]"
                        }`}
                      >
                        {node.item.shortName}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Y-Axis Tick Labels (Left) */}
            <div className="absolute left-0 sm:left-5 top-2 bottom-9 w-10 sm:w-9 pointer-events-none">
              {yTicks.map((t) => (
                <span
                  key={`yl-${t.val}`}
                  style={{ top: `${t.yPct}%` }}
                  className="absolute right-1.5 -translate-y-1/2 font-mono text-[10px] font-bold text-[#525E59] dark:text-[#9FB2AA] tabular-nums whitespace-nowrap"
                >
                  {Math.round(t.val / 1_000_000)}jt
                </span>
              ))}
            </div>

            {/* X-Axis Tick Labels (Bottom, Log Scale) */}
            <div className="relative h-8 mt-1.5">
              {X_TICKS.map((tick) => (
                <span
                  key={`xl-${tick}`}
                  style={{ left: `${ratioToXPct(tick)}%` }}
                  className="absolute top-0 -translate-x-1/2 font-mono text-[10px] font-bold text-[#525E59] dark:text-[#9FB2AA] tabular-nums whitespace-nowrap"
                >
                  1:{tick}
                </span>
              ))}
              <p className="absolute inset-x-0 bottom-0 text-center font-mono text-[10px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                ← Lebih Longgar (Skala Log Rasio Pelamar : Kuota) Lebih Ketat →
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#525E59] dark:text-[#9FB2AA] pt-1 border-t border-[#E5E3DB] dark:border-[#25302C] tabular-nums">
            <span>
              Garis median: Rasio <strong>1 : {data.medianRatio}</strong> | Gaji{" "}
              <strong>{fmtJuta(medianSalaryDisplay)}</strong> (rentang peta {fmtJuta(yMin)} -{" "}
              {fmtJuta(yMax)})
            </span>
            <span>
              Menampilkan <strong>{activeCount}</strong> dari {data.totalInstansi} instansi
            </span>
          </div>
        </section>

        {/* Sticky Inspector Card (4 cols) */}
        <aside
          aria-label="Detail instansi terpilih"
          className="lg:col-span-4 lg:sticky lg:top-20 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-4"
        >
          {activeCount === 0 ? (
            <div className="py-8 text-center space-y-3">
              <p className="font-editorial text-lg font-bold text-[#101A17] dark:text-[#F2F7F4]">
                Belum ada instansi yang cocok dengan kombinasi filter ini
              </p>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                Coba ubah kata kunci jurusan atau longgarkan filter skema SKB / zona kuadran.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold"
              >
                Reset Semua Filter
              </button>
            </div>
          ) : (
            selectedNode && (
              <>
                <div className="flex items-start gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#F5F7F6] border border-[#E5E3DB] dark:border-[#25302C] p-2 flex items-center justify-center shrink-0 shadow-2xs">
                    {selectedNode.item.logoPath ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={selectedNode.item.logoPath}
                        alt={`Logo ${selectedNode.item.canonicalInstansi}`}
                        width={48}
                        height={48}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="font-bold text-xs">{selectedNode.item.shortName}</span>
                    )}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-md border text-[11px] font-extrabold ${
                        QUADRANT_META[selectedNode.quadrant].badgeCls
                      }`}
                    >
                      {QUADRANT_META[selectedNode.quadrant].label}
                    </span>
                    <h3 className="font-editorial text-lg font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                      {selectedNode.item.canonicalInstansi}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  {QUADRANT_META[selectedNode.quadrant].desc} Peringkat pelamar{" "}
                  <strong className="text-[#101A17] dark:text-[#F2F7F4]">
                    #{selectedNode.item.pelamarRank} dari 23 instansi
                  </strong>{" "}
                  ({selectedNode.item.submitPct}% pelamar sudah submit).
                </p>

                {/* 4 Crisp KPI Boxes */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] p-3">
                    <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                      Rasio Pelamar
                    </p>
                    <p className="font-editorial text-xl font-bold tabular-nums text-[#0F6855] dark:text-[#6EE0CC] mt-0.5">
                      1 : {selectedNode.item.pelamarPerKuota}
                    </p>
                    <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      {fmtNum(selectedNode.item.pelamar)} pelamar
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] p-3">
                    <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                      {hasJurusanFilter ? "Kuota Jurusanmu" : "Total Kuota Kursi"}
                    </p>
                    <p className="font-editorial text-xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                      {fmtNum(selectedNode.displayKuota)}
                    </p>
                    <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      {fmtNum(
                        hasJurusanFilter
                          ? selectedNode.item.matchedFormasiCount
                          : selectedNode.item.totalFormasi
                      )}{" "}
                      titik formasi
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] p-3">
                    <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                      Rata-rata Gaji Atas
                    </p>
                    <p className="font-editorial text-lg font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                      {fmtJuta(
                        hasJurusanFilter && selectedNode.item.matchesJurusan
                          ? selectedNode.item.matchedAvgSalaryMax
                          : selectedNode.item.avgSalaryMax
                      )}
                    </p>
                    <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      Maks{" "}
                      {fmtJuta(
                        hasJurusanFilter && selectedNode.item.matchesJurusan
                          ? selectedNode.item.matchedHighestSalaryMax
                          : selectedNode.item.highestSalaryMax
                      )}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] p-3">
                    <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                      Skema SKB 2026
                    </p>
                    <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-1 leading-snug">
                      {selectedNode.item.skbShortBadge}
                    </p>
                    <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] mt-0.5 line-clamp-1">
                      {selectedNode.item.hasDisqualifyingStage ? "Ada tahap gugur" : "Non-gugur"}
                    </p>
                  </div>
                </div>

                {/* Top Position Highlight */}
                <div className="rounded-xl bg-[#EBF3EF]/75 dark:bg-[#15221E] border border-[#C6DED4] dark:border-[#28443C] p-3.5 space-y-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                    {hasJurusanFilter ? "Contoh Jabatan Cocok Jurusanmu" : "Jabatan Gaji Tertinggi"}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                    {hasJurusanFilter
                      ? selectedNode.item.matchedTopJabatan
                      : selectedNode.item.topJabatan}
                  </p>
                  <p className="text-[11px] text-[#3B4A45] dark:text-[#B3C3BC]">
                    Estimasi batas atas:{" "}
                    <strong>
                      {fmtRp(
                        hasJurusanFilter
                          ? selectedNode.item.matchedHighestSalaryMax
                          : selectedNode.item.highestSalaryMax
                      )}
                    </strong>
                  </p>
                </div>

                {/* Direct Action Links */}
                <div className="flex flex-col gap-2">
                  <Link
                    href={
                      hasJurusanFilter
                        ? `/formasi?instansi=${encodeURIComponent(selectedNode.item.canonicalInstansi)}&pendidikan=${encodeURIComponent(data.jurusan)}`
                        : `/formasi?instansi=${encodeURIComponent(selectedNode.item.canonicalInstansi)}`
                    }
                    className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-bold transition-colors text-center"
                  >
                    Lihat Formasi {selectedNode.item.shortName}
                  </Link>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/formasi/${selectedNode.item.slug}`}
                      className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] hover:border-[#117560] border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors text-center"
                    >
                      Profil &amp; Jadwal
                    </Link>
                    <Link
                      href={`/kartu-target?instansi=${encodeURIComponent(selectedNode.item.canonicalInstansi)}`}
                      className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] hover:border-[#117560] border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] transition-colors text-center"
                    >
                      Kartu Target PNG
                    </Link>
                  </div>
                </div>
              </>
            )
          )}
        </aside>
      </div>

      {/* Interactive Table List of Filtered Instansi (Great for Mobile Scanning) */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Daftar Lengkap per Zona Kuadran ({sortedTableNodes.length} Instansi)
            </h2>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              Klik baris mana saja untuk menyorot posisinya pada peta kuadran di atas.
            </p>
          </div>
          {(hasJurusanFilter || skbFilter !== "all" || quadrantFilter !== "all") && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="min-h-[38px] px-3 rounded-lg border border-[#DDDAD0] dark:border-[#25302C] text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:border-[#117560]"
            >
              Reset Filter
            </button>
          )}
        </div>

        {sortedTableNodes.length === 0 ? (
          <p className="text-sm text-[#525E59] dark:text-[#9FB2AA] py-4 text-center">
            Tidak ada instansi pada kombinasi filter saat ini.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E5E3DB] dark:border-[#25302C] text-xs text-[#525E59] dark:text-[#9FB2AA]">
                  <th className="py-2.5 pr-3 font-semibold">Instansi</th>
                  <th className="py-2.5 px-2.5 font-semibold whitespace-nowrap">Zona Kuadran</th>
                  <th className="py-2.5 px-2.5 font-semibold text-right whitespace-nowrap">Rasio</th>
                  <th className="py-2.5 px-2.5 font-semibold text-right whitespace-nowrap">
                    {hasJurusanFilter ? "Kuota Jurusan" : "Kuota"}
                  </th>
                  <th className="py-2.5 px-2.5 font-semibold text-right whitespace-nowrap">
                    {salaryMetric === "avg" ? "Rata-rata Gaji" : "Gaji Maks"}
                  </th>
                  <th className="py-2.5 pl-2.5 font-semibold whitespace-nowrap">Skema SKB</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                {sortedTableNodes.map((n) => {
                  const isSel = selectedNode?.item.slug === n.item.slug;
                  return (
                    <tr
                      key={n.item.slug}
                      className={`transition-colors ${
                        isSel
                          ? "bg-[#EBF3EF]/70 dark:bg-[#172420]"
                          : "hover:bg-[#FAF9F5] dark:hover:bg-[#192220]/70"
                      }`}
                    >
                      <td className="py-2.5 pr-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSlug(n.item.slug);
                            mapRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                          }}
                          className="flex items-center gap-2.5 text-left w-full min-h-[40px]"
                        >
                          {n.item.logoPath && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={n.item.logoPath}
                              alt=""
                              width={28}
                              height={28}
                              className="w-7 h-7 object-contain shrink-0 rounded bg-white dark:bg-[#F5F7F6] p-0.5 border border-[#E5E3DB] dark:border-[#25302C]"
                            />
                          )}
                          <span className="min-w-0">
                            <span className="block font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                              {n.item.shortName}
                            </span>
                            <span className="block text-[11px] text-[#525E59] dark:text-[#9FB2AA] truncate max-w-[230px]">
                              {n.item.canonicalInstansi}
                            </span>
                          </span>
                        </button>
                      </td>
                      <td className="py-2.5 px-2.5 whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md border text-[11px] font-bold ${
                            QUADRANT_META[n.quadrant].badgeCls
                          }`}
                        >
                          {QUADRANT_META[n.quadrant].shortLabel}
                        </span>
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-extrabold tabular-nums text-[#0F6855] dark:text-[#6EE0CC] whitespace-nowrap">
                        1 : {n.item.pelamarPerKuota}
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-semibold tabular-nums whitespace-nowrap">
                        {fmtNum(n.displayKuota)}
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-bold tabular-nums whitespace-nowrap">
                        {fmtJuta(n.salaryValue)}
                      </td>
                      <td className="py-2.5 pl-2.5 text-xs font-semibold text-[#3B4A45] dark:text-[#B3C3BC] whitespace-nowrap">
                        {n.item.skbShortBadge}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
