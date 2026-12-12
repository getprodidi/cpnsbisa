"use client";

import React from "react";

export interface RadarTopicPoint {
  topicId: string;
  label: string;
  subtestCode: string;
  pct: number; // 0..100
  count: number;
}

function truncateLabel(text: string, max = 16): string {
  return text.length > max ? text.slice(0, max - 1) + "…" : text;
}

export function TopicRadarChart({ topics }: { topics: RadarTopicPoint[] }) {
  // Show 3..6 representative axes (weakest + strongest mix for balanced diagnostic radar)
  if (topics.length < 3) {
    return (
      <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-6 text-center text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
        Kerjakan minimal 3 topik berbeda untuk menampilkan grafik Radar Penguasaan Topik.
      </div>
    );
  }

  const axes = topics.slice(0, 6);
  const n = axes.length;
  const cx = 220;
  const cy = 175;
  const maxR = 104;
  const levels = [25, 50, 75, 100];

  const pointAt = (index: number, pct: number) => {
    const angle = (Math.PI * 2 * index) / n - Math.PI / 2;
    const r = (Math.max(8, Math.min(100, pct)) / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const labelAt = (index: number) => {
    const angle = (Math.PI * 2 * index) / n - Math.PI / 2;
    const r = maxR + 28;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    const cos = Math.cos(angle);
    const anchor: "start" | "middle" | "end" =
      cos > 0.25 ? "start" : cos < -0.25 ? "end" : "middle";
    return { x, y, anchor };
  };

  const dataPolygon = axes
    .map((t, i) => {
      const pt = pointAt(i, t.pct);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="w-full flex flex-col items-center">
      <svg
        viewBox="0 0 440 350"
        className="w-full max-w-[420px] h-auto"
        role="img"
        aria-label="Grafik Radar Penguasaan Topik CPNS"
      >
        {/* Concentric polygon grid rings */}
        {levels.map((lv) => {
          const ringPts = axes
            .map((_, i) => {
              const p = pointAt(i, lv);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(" ");
          return (
            <polygon
              key={lv}
              points={ringPts}
              fill={lv === 100 ? "rgba(15, 106, 87, 0.04)" : "none"}
              stroke="currentColor"
              strokeOpacity={lv === 100 ? 0.28 : 0.16}
              strokeWidth="1.2"
              className="text-[#525E59] dark:text-[#7F948B]"
            />
          );
        })}

        {/* Axis spokes */}
        {axes.map((t, i) => {
          const end = pointAt(i, 100);
          return (
            <line
              key={`spoke-${t.topicId}`}
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeWidth="1"
              className="text-[#525E59] dark:text-[#7F948B]"
            />
          );
        })}

        {/* User mastery filled radar polygon (theme-aware via currentColor) */}
        <polygon
          points={dataPolygon}
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
          className="text-[#117560] dark:text-[#5EEAD4]"
        />

        {/* Vertex dots colored by mastery level */}
        {axes.map((t, i) => {
          const pt = pointAt(i, t.pct);
          const dotCls =
            t.pct < 60
              ? "fill-[#DC2626] dark:fill-[#F87171]"
              : t.pct >= 80
                ? "fill-[#15803D] dark:fill-[#4ADE80]"
                : "fill-[#117560] dark:fill-[#5EEAD4]";
          return (
            <g key={`dot-${t.topicId}`}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r="5.5"
                strokeWidth="2"
                className={`${dotCls} stroke-white dark:stroke-[#131917]`}
              />
              <title>{`${t.subtestCode} • ${t.label}: ${t.pct}% (${t.count} soal)`}</title>
            </g>
          );
        })}

        {/* Axis labels */}
        {axes.map((t, i) => {
          const pos = labelAt(i);
          return (
            <text
              key={`lbl-${t.topicId}`}
              x={pos.x}
              y={pos.y}
              textAnchor={pos.anchor}
              dominantBaseline="middle"
              className="fill-[#101A17] dark:fill-[#F2F7F4] text-[10px] font-bold"
            >
              <tspan x={pos.x} dy="-4">
                {truncateLabel(t.label, 15)}
              </tspan>
              <tspan
                x={pos.x}
                dy="13"
                className={
                  t.pct < 60
                    ? "fill-rose-600 dark:fill-rose-400 font-extrabold"
                    : t.pct >= 80
                    ? "fill-emerald-600 dark:fill-emerald-400 font-extrabold"
                    : "fill-[#117560] dark:fill-[#5EEAD4] font-extrabold"
                }
              >
                {t.subtestCode} {t.pct}%
              </tspan>
            </text>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-semibold text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] dark:bg-[#F87171]" /> Perlu Dikejar (&lt;60%)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#117560] dark:bg-[#5EEAD4]" /> Cukup (60-79%)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#15803D] dark:bg-[#4ADE80]" /> Kuat (&ge;80%)
        </span>
      </div>
    </div>
  );
}
