"use client";

import React, { useCallback, useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";
import {
  generateMatrixPuzzle,
  MATRIX_RULE_LIST,
  type CellRenderSpec,
  type GeneratedMatrixPuzzle,
  type MatrixRuleId,
} from "@/lib/matriks-3x3-generator";
import {
  IconArrowRight,
  IconCheckCircle,
  IconClock,
  IconCompass,
  IconFlame,
  IconTarget,
} from "@/components/Icons";

interface LatihanMatriksClientProps {
  isLoggedIn: boolean;
}

const STORAGE_KEY = "cpnsbisa_matriks_3x3_stats_v1";

interface LocalStats {
  answered: number;
  correct: number;
  streak: number;
  bestStreak: number;
}

const DEFAULT_STATS: LocalStats = {
  answered: 0,
  correct: 0,
  streak: 0,
  bestStreak: 0,
};

function MatrixCellSvg({ spec, size = 76 }: { spec: CellRenderSpec; size?: number }) {
  const patternId = useId();

  const renderBody = () => {
    if (spec.kind === "pointer") {
      const isSolid = spec.fillStyle === "solid";
      const isStriped = spec.fillStyle === "striped";
      const fillCol = isSolid ? "currentColor" : isStriped ? `url(#${patternId})` : "none";
      return (
        <g>
          {isStriped && (
            <defs>
              <pattern
                id={patternId}
                width="9"
                height="9"
                patternTransform="rotate(45 0 0)"
                patternUnits="userSpaceOnUse"
              >
                <line x1="0" y1="0" x2="0" y2="9" stroke="currentColor" strokeWidth="3.6" />
              </pattern>
            </defs>
          )}
          <g transform={`rotate(${spec.angle} 50 50)`}>
            {spec.motif === "arrow" && (
              <path
                d="M 50 14 L 74 44 L 60 44 L 60 82 L 40 82 L 40 44 L 26 44 Z"
                fill={fillCol}
                stroke="currentColor"
                strokeWidth="4.2"
                strokeLinejoin="round"
              />
            )}
            {spec.motif === "flag" && (
              <>
                <line x1="34" y1="84" x2="34" y2="18" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                <path
                  d="M 34 18 L 78 33 L 34 50 Z"
                  fill={fillCol}
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
              </>
            )}
            {spec.motif === "notchBox" && (
              <>
                <rect
                  x="22"
                  y="22"
                  width="56"
                  height="56"
                  rx="8"
                  fill={fillCol}
                  stroke="currentColor"
                  strokeWidth="4.2"
                />
                <circle
                  cx="50"
                  cy="33"
                  r="7"
                  fill={isSolid ? "var(--cell-bg, #FFFFFF)" : "currentColor"}
                  stroke={isStriped ? "var(--cell-bg, #FFFFFF)" : "none"}
                  strokeWidth={isStriped ? "2.5" : "0"}
                />
              </>
            )}
            {spec.motif === "kite" && (
              <>
                <polygon
                  points="50,14 74,44 50,86 26,44"
                  fill={fillCol}
                  stroke="currentColor"
                  strokeWidth="4.2"
                  strokeLinejoin="round"
                />
                <line x1="26" y1="44" x2="74" y2="44" stroke="currentColor" strokeWidth="3" />
              </>
            )}
          </g>
        </g>
      );
    }

    if (spec.kind === "shape") {
      const fillVal =
        spec.fillStyle === "solid"
          ? "currentColor"
          : spec.fillStyle === "striped"
            ? `url(#${patternId})`
            : "none";
      return (
        <g>
          <defs>
            <pattern
              id={patternId}
              width="9"
              height="9"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="9" stroke="currentColor" strokeWidth="3.5" />
            </pattern>
          </defs>
          {spec.shape === "circle" && (
            <circle cx="50" cy="50" r="30" fill={fillVal} stroke="currentColor" strokeWidth="4.5" />
          )}
          {spec.shape === "square" && (
            <rect x="22" y="22" width="56" height="56" rx="5" fill={fillVal} stroke="currentColor" strokeWidth="4.5" />
          )}
          {spec.shape === "triangle" && (
            <polygon points="50,18 82,78 18,78" fill={fillVal} stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" />
          )}
          {spec.shape === "diamond" && (
            <polygon points="50,16 84,50 50,84 16,50" fill={fillVal} stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" />
          )}
          {spec.shape === "hex" && (
            <polygon
              points="50,17 78,33 78,67 50,83 22,67 22,33"
              fill={fillVal}
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
          )}
          {spec.shape === "plus" && (
            <path
              d="M 40 18 H 60 V 40 H 82 V 60 H 60 V 82 H 40 V 60 H 18 V 40 H 40 Z"
              fill={fillVal}
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          )}
        </g>
      );
    }

    if (spec.kind === "pips") {
      // Deterministic neat dice/grid layouts for 1..9 pips
      const coordsMap: Record<number, Array<[number, number]>> = {
        1: [[50, 50]],
        2: [[32, 34], [68, 66]],
        3: [[28, 28], [50, 50], [72, 72]],
        4: [[32, 32], [68, 32], [32, 68], [68, 68]],
        5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
        6: [[32, 24], [68, 24], [32, 50], [68, 50], [32, 76], [68, 76]],
        7: [[26, 24], [74, 24], [26, 50], [50, 50], [74, 50], [26, 76], [74, 76]],
        8: [[24, 24], [50, 24], [76, 24], [24, 50], [76, 50], [24, 76], [50, 76], [76, 76]],
        9: [[24, 24], [50, 24], [76, 24], [24, 50], [50, 50], [76, 50], [24, 76], [50, 76], [76, 76]],
      };
      const pts = coordsMap[spec.count] ?? coordsMap[1];
      return (
        <g>
          {pts.map(([cx, cy], idx) =>
            spec.pipShape === "dot" ? (
              <circle key={idx} cx={cx} cy={cy} r="7.5" fill="currentColor" />
            ) : spec.pipShape === "diamond" ? (
              <polygon
                key={idx}
                points={`${cx},${cy - 8.5} ${cx + 8.5},${cy} ${cx},${cy + 8.5} ${cx - 8.5},${cy}`}
                fill="currentColor"
              />
            ) : (
              <rect key={idx} x={cx - 8} y={cy - 4.5} width="16" height="9" rx="3" fill="currentColor" />
            )
          )}
        </g>
      );
    }

    if (spec.kind === "segments") {
      // 8 clean geometric lines toggled by bitmask 0..7
      const segs: Array<[number, number, number, number]> =
        spec.layout === "radial8"
          ? [
              [50, 50, 50, 14], // 0: N
              [50, 50, 78, 22], // 1: NE
              [50, 50, 86, 50], // 2: E
              [50, 50, 78, 78], // 3: SE
              [50, 50, 50, 86], // 4: S
              [50, 50, 22, 78], // 5: SW
              [50, 50, 14, 50], // 6: W
              [50, 50, 22, 22], // 7: NW
            ]
          : [
              [20, 20, 80, 20], // 0: top
              [80, 20, 80, 80], // 1: right
              [80, 80, 20, 80], // 2: bottom
              [20, 80, 20, 20], // 3: left
              [20, 20, 80, 80], // 4: diag1
              [80, 20, 20, 80], // 5: diag2
              [50, 20, 50, 80], // 6: mid-v
              [20, 50, 80, 50], // 7: mid-h
            ];
      return (
        <g>
          {/* Faint anchor reference dots so orientation reads cleanly */}
          <circle cx="50" cy="50" r="3.5" fill="currentColor" opacity="0.35" />
          {segs.map(([x1, y1, x2, y2], bit) =>
            (spec.mask & (1 << bit)) !== 0 ? (
              <line
                key={bit}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
            ) : null
          )}
        </g>
      );
    }

    // Mini 3x3 grid shifting token
    const gridPos = (idx: number) => {
      const r = Math.floor(idx / 3);
      const c = idx % 3;
      return { cx: 24 + c * 26, cy: 24 + r * 26 };
    };
    const p1 = gridPos(spec.primaryPos);
    const p2 = spec.secondaryPos !== undefined ? gridPos(spec.secondaryPos) : null;
    return (
      <g>
        <rect x="11" y="11" width="78" height="78" rx="6" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.35" />
        <line x1="37" y1="11" x2="37" y2="89" stroke="currentColor" strokeWidth="1.8" opacity="0.25" />
        <line x1="63" y1="11" x2="63" y2="89" stroke="currentColor" strokeWidth="1.8" opacity="0.25" />
        <line x1="11" y1="37" x2="89" y2="37" stroke="currentColor" strokeWidth="1.8" opacity="0.25" />
        <line x1="11" y1="63" x2="89" y2="63" stroke="currentColor" strokeWidth="1.8" opacity="0.25" />
        {p2 && (
          <circle
            cx={p2.cx}
            cy={p2.cy}
            r="8.5"
            fill="none"
            stroke="#D97706"
            strokeWidth="3.5"
          />
        )}
        <circle cx={p1.cx} cy={p1.cy} r="9" fill="currentColor" />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="w-full h-full max-w-full max-h-full text-[#0F6855] dark:text-[#6EE0CC]"
      aria-hidden="true"
    >
      {renderBody()}
    </svg>
  );
}

export function LatihanMatriksClient({ isLoggedIn }: LatihanMatriksClientProps) {
  const [filterRule, setFilterRule] = useState<MatrixRuleId | "all">("all");
  const [seed, setSeed] = useState<number>(202601);
  const [selectedLabel, setSelectedLabel] = useState<"A" | "B" | "C" | "D" | "E" | null>(null);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [sprintMode, setSprintMode] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(45);
  const [stats, setStats] = useState<LocalStats>(DEFAULT_STATS);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<LocalStats>;
        setStats({
          answered: Number(parsed.answered) || 0,
          correct: Number(parsed.correct) || 0,
          streak: Number(parsed.streak) || 0,
          bestStreak: Number(parsed.bestStreak) || 0,
        });
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  const puzzle: GeneratedMatrixPuzzle = useMemo(
    () => generateMatrixPuzzle(seed, filterRule),
    [seed, filterRule]
  );

  const isAnswered = selectedLabel !== null;
  const isCorrect = selectedLabel === puzzle.correctLabel;

  const nextPuzzle = useCallback((nextFilter?: MatrixRuleId | "all") => {
    if (nextFilter !== undefined) {
      setFilterRule(nextFilter);
    }
    setSeed((prev) => ((prev * 1664525 + 1013904223) >>> 0) % 9000000 + 100000);
    setSelectedLabel(null);
    setActiveStepIdx(0);
    setSecondsLeft(45);
  }, []);

  const handleChoose = useCallback(
    (label: "A" | "B" | "C" | "D" | "E") => {
      if (selectedLabel !== null) return;
      setSelectedLabel(label);
      setActiveStepIdx(0);
      const right = label === puzzle.correctLabel;
      setStats((prev) => {
        const nextStreak = right ? prev.streak + 1 : 0;
        const updated: LocalStats = {
          answered: prev.answered + 1,
          correct: prev.correct + (right ? 1 : 0),
          streak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage error
        }
        return updated;
      });
    },
    [puzzle.correctLabel, selectedLabel]
  );

  // Sprint 45s countdown timer (stops automatically once answered or disabled)
  useEffect(() => {
    if (!sprintMode || isAnswered) return;
    if (secondsLeft <= 0) {
      setSelectedLabel(puzzle.correctLabel === "A" ? "B" : "A"); // Marks timeout cleanly
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [sprintMode, isAnswered, secondsLeft, puzzle.correctLabel]);

  // Keyboard shortcuts: A-E / 1-5 to answer, Enter for next puzzle
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toUpperCase();
      const map: Record<string, "A" | "B" | "C" | "D" | "E"> = {
        A: "A",
        B: "B",
        C: "C",
        D: "D",
        E: "E",
        "1": "A",
        "2": "B",
        "3": "C",
        "4": "D",
        "5": "E",
      };
      if (!isAnswered && map[key]) {
        e.preventDefault();
        handleChoose(map[key]);
      } else if (isAnswered && e.key === "Enter") {
        e.preventDefault();
        nextPuzzle();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleChoose, isAnswered, nextPuzzle]);

  const highlightedSet = useMemo(() => {
    if (!isAnswered) return new Set<number>();
    const step = puzzle.steps[activeStepIdx];
    return new Set<number>(step ? step.highlightCells : []);
  }, [activeStepIdx, isAnswered, puzzle.steps]);

  const accuracyPct = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Control Bar: Rule Filter + Sprint Mode + Local Session Stats */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Pilih pola matriks 3x3">
            <button
              type="button"
              onClick={() => nextPuzzle("all")}
              className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold transition-colors ${
                filterRule === "all"
                  ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                  : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#354540] dark:text-[#C5D3CD] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
              }`}
            >
              Semua Pola (6)
            </button>
            {MATRIX_RULE_LIST.map((rule) => (
              <button
                key={rule.id}
                type="button"
                onClick={() => nextPuzzle(rule.id)}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold transition-colors ${
                  filterRule === rule.id
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                    : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#354540] dark:text-[#C5D3CD] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                }`}
              >
                {rule.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSprintMode((v) => !v);
                setSecondsLeft(45);
              }}
              aria-pressed={sprintMode}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl text-xs font-bold border transition-colors ${
                sprintMode
                  ? "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700"
                  : "bg-white dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] border-[#DDDAD0] dark:border-[#2C3A35] hover:bg-[#F3F2EC] dark:hover:bg-[#222C28]"
              }`}
            >
              <IconClock className="w-4 h-4 shrink-0" />
              <span>{sprintMode ? "Mode Timer 45 dtk Aktif" : "Aktifkan Timer 45 dtk"}</span>
            </button>

            <button
              type="button"
              onClick={() => nextPuzzle()}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl text-xs font-bold bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#2C3A35] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560]"
            >
              <IconCompass className="w-4 h-4 shrink-0" />
              <span>Acak Soal Baru</span>
            </button>
          </div>
        </div>

        {/* Session telemetry strip (honest local session counter) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-[#E5E3DB] dark:border-[#25302C]">
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] px-3 py-2">
            <p className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">Dijawab (Sesi Ini)</p>
            <p className="font-editorial text-lg font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
              {stats.answered} soal
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] px-3 py-2">
            <p className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">Akurasi</p>
            <p className="font-editorial text-lg font-bold tabular-nums text-[#0F6855] dark:text-[#6EE0CC]">
              {stats.answered > 0 ? `${accuracyPct}%` : "Belum ada"}
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] px-3 py-2">
            <p className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">Streak Benar</p>
            <p className="font-editorial text-lg font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] inline-flex items-center gap-1">
              <IconFlame className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>{stats.streak}</span>
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] px-3 py-2">
            <p className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">Rekor Terbaik</p>
            <p className="font-editorial text-lg font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
              {stats.bestStreak} beruntun
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Stage: 3x3 Matrix Board (left 7 cols) + Options & Interactive Stepper (right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: 3x3 Matrix Canvas */}
        <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] font-mono text-[11px] font-bold">
                TIU Figural • Matriks 3x3
              </span>
              <span
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold ${
                  puzzle.difficulty === "HOTS 2 Aturan"
                    ? "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60"
                    : "bg-[#FAF9F5] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#B3C3BC] border border-[#E5E3DB] dark:border-[#25302C]"
                }`}
              >
                {puzzle.difficulty}
              </span>
            </div>

            {sprintMode ? (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-xs font-bold tabular-nums ${
                  secondsLeft <= 10
                    ? "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800"
                    : "bg-[#FAF9F5] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] border border-[#E5E3DB] dark:border-[#25302C]"
                }`}
              >
                <IconClock className="w-3.5 h-3.5" />
                <span>00:{String(secondsLeft).padStart(2, "0")}</span>
              </span>
            ) : (
              <span className="font-mono text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                Seed #{puzzle.seed}
              </span>
            )}
          </div>

          <p className="text-sm font-medium text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
            {puzzle.prompt}
          </p>

          {/* 3x3 Matrix Grid */}
          <div className="max-w-[460px] mx-auto pt-1">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {Array.from({ length: 9 }, (_, idx) => {
                const isQuestionSlot = idx === 8;
                const isHighlighted = highlightedSet.has(idx);
                const revealCorrect = isQuestionSlot && isAnswered;
                const correctSpec = puzzle.options.find((o) => o.isCorrect)?.spec;

                return (
                  <div
                    key={idx}
                    className={`relative aspect-square rounded-2xl border-2 p-2.5 sm:p-3.5 flex items-center justify-center transition-colors ${
                      isQuestionSlot
                        ? revealCorrect
                          ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                          : "bg-amber-50/70 dark:bg-amber-950/20 border-dashed border-amber-500 dark:border-amber-400"
                        : isHighlighted
                          ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                          : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C]"
                    }`}
                    style={
                      {
                        "--cell-bg": isHighlighted || revealCorrect ? "#EBF3EF" : "#FAF9F5",
                      } as React.CSSProperties
                    }
                  >
                    <span className="absolute top-1.5 left-2 font-mono text-[10px] font-bold text-[#525E59] dark:text-[#9FB2AA]">
                      #{idx + 1}
                    </span>

                    {isQuestionSlot ? (
                      revealCorrect && correctSpec ? (
                        <MatrixCellSvg spec={correctSpec} />
                      ) : (
                        <span className="font-editorial text-4xl sm:text-5xl font-bold text-amber-700 dark:text-amber-300">
                          ?
                        </span>
                      )
                    ) : (
                      <MatrixCellSvg spec={puzzle.cells[idx]} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[11px] text-center text-[#525E59] dark:text-[#9FB2AA]">
            Pintasan keyboard: tekan <kbd className="font-mono font-bold px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C]">A</kbd>-<kbd className="font-mono font-bold px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C]">E</kbd> untuk menjawab, <kbd className="font-mono font-bold px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C]">Enter</kbd> untuk soal berikutnya.
          </p>
        </section>

        {/* Right: 5 Choices + Step-by-Step Visual Rule Breakdown */}
        <section className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                Pilih Jawaban Kotak #9
              </h2>
              {isAnswered && (
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    isCorrect
                      ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                      : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800"
                  }`}
                >
                  {isCorrect ? `Tepat! Jawaban ${puzzle.correctLabel}` : `Kunci: Opsi ${puzzle.correctLabel}`}
                </span>
              )}
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-5 lg:grid-cols-3 gap-2.5">
              {puzzle.options.map((opt) => {
                const chosen = selectedLabel === opt.label;
                let cardCls =
                  "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4]";
                if (isAnswered) {
                  if (opt.isCorrect) {
                    cardCls =
                      "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 dark:border-emerald-400 ring-2 ring-emerald-500/25";
                  } else if (chosen && !opt.isCorrect) {
                    cardCls =
                      "bg-rose-50 dark:bg-rose-950/40 border-rose-500 dark:border-rose-400";
                  } else {
                    cardCls =
                      "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] opacity-55";
                  }
                }

                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleChoose(opt.label)}
                    aria-label={`Pilih opsi ${opt.label}`}
                    className={`relative rounded-xl border-2 p-2 sm:p-2.5 flex flex-col items-center gap-1.5 min-h-[84px] transition-colors disabled:cursor-default ${cardCls}`}
                  >
                    <span className="self-start font-mono text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                      {opt.label}
                    </span>
                    <div className="w-12 h-12 sm:w-14 sm:h-14">
                      <MatrixCellSvg spec={opt.spec} size={56} />
                    </div>
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <button
                type="button"
                onClick={() => nextPuzzle()}
                className="w-full min-h-[46px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Lanjut Soal Matriks Berikutnya</span>
                <IconArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Interactive Step-by-Step Rule Breakdown (appears after answering) */}
          {isAnswered ? (
            <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                  <IconCheckCircle className="w-4 h-4 shrink-0" />
                  <span>Bedah Pola: {puzzle.ruleLabel}</span>
                </div>
                <span className="font-mono text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                  Langkah {activeStepIdx + 1}/{puzzle.steps.length}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD] leading-relaxed font-medium">
                {puzzle.summaryRule}
              </p>

              {/* Step selector buttons that illuminate corresponding cells on the 3x3 matrix */}
              <div className="space-y-2">
                {puzzle.steps.map((step, idx) => {
                  const active = activeStepIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      className={`w-full text-left rounded-xl border p-3 transition-colors ${
                        active
                          ? "bg-white dark:bg-[#131917] border-[#117560] dark:border-[#5EEAD4]"
                          : "bg-white/60 dark:bg-[#131917]/60 border-[#CADED5] dark:border-[#28443C] hover:bg-white dark:hover:bg-[#131917]"
                      }`}
                    >
                      <p className="text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                        {idx + 1}. {step.title}
                      </p>
                      <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] mt-1 leading-relaxed">
                        {step.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                <IconTarget className="w-4 h-4 shrink-0" />
                <span>Tips Cepat Matriks 3x3 (KepmenPANRB 674/2026)</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed list-disc pl-4">
                <li>Baca Baris 1 dari kiri ke kanan, lalu cocokkan apakah Baris 2 memakai pola identik.</li>
                <li>Cek 3 hal berurutan: jenis bentuk, arah rotasi/posisi, lalu jumlah elemen atau arsiran.</li>
                <li>Jika jawaban sudah dipilih, kamu bisa klik tiap langkah pembahasan untuk menyorot kotak kunci di matriks.</li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-3 text-xs font-semibold">
                <Link href="/sprint-tiu" className="text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
                  Coba Sprint TIU 60 Detik
                </Link>
                <Link
                  href={isLoggedIn ? "/tryout-akbar" : "/register"}
                  className="text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
                >
                  {isLoggedIn ? "Lanjut Tryout Akbar HOTS 110 Soal" : "Daftar Gratis untuk Tryout 110 Soal"}
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
