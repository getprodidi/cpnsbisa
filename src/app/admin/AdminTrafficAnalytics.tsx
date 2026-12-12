"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { IconChart, IconExam, IconFlag, IconUser } from "@/components/Icons";

export interface DailyTrafficPoint {
  label: string;
  views: number;
  visitors: number;
}

export interface AdminTrafficAnalyticsProps {
  days: number;
  uniqueVisitors: number;
  totalPageviews: number;
  attemptsInPeriod: number;
  newUsersCount: number;
  openReportsCount: number;
  unreadInboxCount: number;
  dailySeries: DailyTrafficPoint[];
  topReferrers: Array<[string, number]>;
  desktopPct: number;
  mobilePct: number;
  topPaths: Array<[string, number]>;
  onJumpTab?: (tab: string) => void;
}

const PROPORTION_SHADES = [
  "#117560",
  "#1D937A",
  "#38B296",
  "#66CCB4",
  "#9CE0CF",
];

export function AdminTrafficAnalytics({
  days,
  uniqueVisitors,
  totalPageviews,
  attemptsInPeriod,
  newUsersCount,
  openReportsCount,
  unreadInboxCount,
  dailySeries,
  topReferrers,
  desktopPct,
  mobilePct,
  topPaths,
  onJumpTab,
}: AdminTrafficAnalyticsProps) {
  const [chartMetric, setChartMetric] = useState<"views" | "visitors">("views");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const pagesPerSession =
    uniqueVisitors > 0 ? (totalPageviews / uniqueVisitors).toFixed(1).replace(".", ",") : "0";

  const chartStats = useMemo(() => {
    const values = dailySeries.map((d) => (chartMetric === "views" ? d.views : d.visitors));
    const rawMax = Math.max(...values, 1);
    const niceMax = Math.max(4, Math.ceil(rawMax / 4) * 4);
    const width = 640;
    const height = 210;
    const padLeft = 40;
    const padRight = 26;
    const padTop = 14;
    const padBottom = 28;
    const innerW = width - padLeft - padRight;
    const innerH = height - padTop - padBottom;

    const coords = dailySeries.map((d, i) => {
      const val = chartMetric === "views" ? d.views : d.visitors;
      const x =
        dailySeries.length <= 1
          ? padLeft + innerW / 2
          : padLeft + (i / (dailySeries.length - 1)) * innerW;
      const y = padTop + innerH - (val / niceMax) * innerH;
      return { ...d, val, x, y };
    });

    const linePath = coords
      .map((pt, idx) => `${idx === 0 ? "M" : "L"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
      .join(" ");

    const areaPath =
      coords.length > 0
        ? `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(padTop + innerH).toFixed(1)} L${coords[0].x.toFixed(1)},${(padTop + innerH).toFixed(1)} Z`
        : "";

    const gridTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
      val: Math.round(niceMax * t),
      y: padTop + innerH - t * innerH,
    }));

    return { width, height, padLeft, padRight, padTop, padBottom, innerW, innerH, coords, linePath, areaPath, gridTicks };
  }, [dailySeries, chartMetric]);

  const activePoint =
    hoveredIdx !== null && chartStats.coords[hoveredIdx]
      ? chartStats.coords[hoveredIdx]
      : chartStats.coords[chartStats.coords.length - 1] ?? null;

  const referrerTotal = topReferrers.reduce((sum, [, cnt]) => sum + cnt, 0);
  const moderationTotal = openReportsCount + unreadInboxCount;

  return (
    <div className="space-y-5">
      <section aria-label="Ringkasan metrik admin" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-xl p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">Unique Visitors</p>
            <IconUser aria-hidden="true" className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] shrink-0" />
          </div>
          <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
            {uniqueVisitors.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">{days} hari terakhir</p>
        </div>

        <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-xl p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">Total Pageviews</p>
            <IconChart aria-hidden="true" className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] shrink-0" />
          </div>
          <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
            {totalPageviews.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
            {uniqueVisitors > 0 ? `${pagesPerSession} halaman/sesi` : "Belum ada sesi"}
          </p>
        </div>

        <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-xl p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">Sesi Tryout Dimulai</p>
            <IconExam aria-hidden="true" className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] shrink-0" />
          </div>
          <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
            {attemptsInPeriod.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-[#0F6855] dark:text-[#5EEAD4] font-medium tabular-nums">
            +{newUsersCount.toLocaleString("id-ID")} pendaftar baru
          </p>
        </div>

        <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-xl p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">Antrean Moderasi</p>
            <IconFlag
              aria-hidden="true"
              className={`w-4 h-4 shrink-0 ${
                moderationTotal > 0 ? "text-[#B91C1C] dark:text-[#FCA5A5]" : "text-[#525E59] dark:text-[#9FB2AA]"
              }`}
            />
          </div>
          <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
            {moderationTotal.toLocaleString("id-ID")}
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
            <Link
              href="/admin/reports"
              className="inline-flex items-center min-h-[44px] -my-2.5 font-semibold text-[#0F6855] dark:text-[#5EEAD4] hover:underline tabular-nums"
            >
              {openReportsCount} laporan
            </Link>
            <span className="text-[#C6DED4] dark:text-[#2A423A]">·</span>
            <button
              type="button"
              onClick={() => {
                if (onJumpTab) {
                  onJumpTab("inbox");
                } else if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("cpnsbisa:admintab", { detail: "inbox" }));
                }
              }}
              className="inline-flex items-center min-h-[44px] -my-2.5 font-semibold text-[#0F6855] dark:text-[#5EEAD4] hover:underline tabular-nums"
            >
              {unreadInboxCount} inbox baru
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-5 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4]">
                Sumber Traffic
              </h3>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                Distribusi {totalPageviews.toLocaleString("id-ID")} kunjungan ({days} hari terakhir)
              </p>
            </div>

            {topReferrers.length === 0 ? (
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                Belum ada data sumber kunjungan.
              </p>
            ) : (
              <>
                <div className="h-7 rounded-lg overflow-hidden flex bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C]">
                  {topReferrers.map(([ref, cnt], idx) => {
                    const share = referrerTotal > 0 ? (cnt / referrerTotal) * 100 : 0;
                    return (
                      <div
                        key={ref}
                        style={{
                          width: `${Math.max(4, share)}%`,
                          backgroundColor: PROPORTION_SHADES[idx % PROPORTION_SHADES.length],
                        }}
                        title={`${ref}: ${cnt.toLocaleString("id-ID")} (${Math.round(share)}%)`}
                        className="h-full transition-[width] duration-300 ease-out"
                      />
                    );
                  })}
                </div>

                {/* Clean dot legend rows */}
                <ul className="space-y-2.5 text-xs">
                  {topReferrers.map(([ref, cnt], idx) => {
                    const pct = Math.round((cnt / Math.max(1, totalPageviews)) * 100);
                    return (
                      <li key={ref} className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: PROPORTION_SHADES[idx % PROPORTION_SHADES.length] }}
                            aria-hidden="true"
                          />
                          <span className="font-medium text-[#24322D] dark:text-[#D8E2DD] truncate">
                            {ref}
                          </span>
                        </span>
                        <span className="font-mono font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] shrink-0">
                          {pct}%{" "}
                          <span className="font-normal text-[#525E59] dark:text-[#9FB2AA]">
                            ({cnt.toLocaleString("id-ID")})
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>

          <div className="pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#101A17] dark:text-[#F2F7F4]">Rasio Perangkat</span>
              <span className="font-mono tabular-nums text-[#525E59] dark:text-[#9FB2AA]">
                {desktopPct}% Desktop · {mobilePct}% Mobile
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden flex">
              <div className="bg-[#117560] h-full" style={{ width: `${desktopPct}%` }} />
              <div className="bg-[#66CCB4] h-full" style={{ width: `${mobilePct}%` }} />
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4]">
                Tren Kunjungan Harian ({days} Hari)
              </h3>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                {activePoint
                  ? `${activePoint.label}: ${activePoint.views.toLocaleString("id-ID")} pageviews · ${activePoint.visitors.toLocaleString("id-ID")} unique`
                  : "Setiap perpindahan halaman pengguna terekam otomatis."}
              </p>
            </div>

            <div
              role="group"
              aria-label="Pilih metrik grafik"
              className="inline-flex p-1 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] self-start"
            >
              <button
                type="button"
                aria-pressed={chartMetric === "views"}
                onClick={() => setChartMetric("views")}
                className={`min-h-[44px] px-3.5 rounded-lg text-xs font-semibold transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] ${
                  chartMetric === "views"
                    ? "bg-white dark:bg-[#131917] text-[#0F6855] dark:text-[#5EEAD4] shadow-xs"
                    : "text-[#525E59] dark:text-[#9FB2AA]"
                }`}
              >
                Pageviews
              </button>
              <button
                type="button"
                aria-pressed={chartMetric === "visitors"}
                onClick={() => setChartMetric("visitors")}
                className={`min-h-[44px] px-3.5 rounded-lg text-xs font-semibold transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] ${
                  chartMetric === "visitors"
                    ? "bg-white dark:bg-[#131917] text-[#0F6855] dark:text-[#5EEAD4] shadow-xs"
                    : "text-[#525E59] dark:text-[#9FB2AA]"
                }`}
              >
                Unique
              </button>
            </div>
          </div>

          {totalPageviews === 0 ? (
            <div className="p-8 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] text-center text-sm text-[#525E59] dark:text-[#9FB2AA]">
              Belum ada catatan pageview pada rentang ini.
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartStats.width} ${chartStats.height}`}
                className="w-full h-52 min-w-[420px] text-[#117560] dark:text-[#5EEAD4]"
                role="img"
                aria-label={`Grafik ${chartMetric === "views" ? "pageviews" : "unique visitors"} harian`}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <defs>
                  <linearGradient id="adminTrafficAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal hairline gridlines & Y ticks */}
                {chartStats.gridTicks.map((tick) => (
                  <g key={tick.val}>
                    <line
                      x1={chartStats.padLeft}
                      x2={chartStats.width - chartStats.padRight}
                      y1={tick.y}
                      y2={tick.y}
                      stroke="currentColor"
                      strokeDasharray={tick.val === 0 ? undefined : "3 3"}
                      className="text-[#E5E3DB] dark:text-[#25302C]"
                      strokeWidth="1"
                    />
                    <text
                      x={chartStats.padLeft - 8}
                      y={tick.y + 3.5}
                      textAnchor="end"
                      className="fill-[#525E59] dark:fill-[#8CA098] font-mono text-[10px]"
                    >
                      {tick.val}
                    </text>
                  </g>
                ))}

                {/* Area fill & crisp botanical line (theme-aware via currentColor) */}
                <path d={chartStats.areaPath} fill="url(#adminTrafficAreaGrad)" />
                <path
                  d={chartStats.linePath}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Data nodes + interactive hover columns + sparse X labels */}
                {chartStats.coords.map((pt, idx) => {
                  const isActive =
                    hoveredIdx !== null ? hoveredIdx === idx : idx === chartStats.coords.length - 1;
                  const step = days > 10 ? 5 : 1;
                  const showLabel = idx === 0 || idx === chartStats.coords.length - 1 || idx % step === 0;
                  const colW =
                    chartStats.coords.length > 1
                      ? chartStats.innerW / (chartStats.coords.length - 1)
                      : chartStats.innerW;
                  return (
                    <g key={pt.label}>
                      {isActive && (
                        <line
                          x1={pt.x}
                          x2={pt.x}
                          y1={chartStats.padTop}
                          y2={chartStats.padTop + chartStats.innerH}
                          stroke="currentColor"
                          strokeDasharray="2 2"
                          strokeOpacity="0.45"
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 4.5 : days <= 7 ? 3 : 2}
                        className={
                          isActive
                            ? "fill-[#117560] dark:fill-[#5EEAD4] stroke-white dark:stroke-[#131917]"
                            : "fill-[#117560]/70 dark:fill-[#5EEAD4]/75"
                        }
                        strokeWidth={isActive ? 2 : 0}
                      />
                      {showLabel && (
                        <text
                          x={pt.x}
                          y={chartStats.height - 8}
                          textAnchor="middle"
                          className="fill-[#525E59] dark:fill-[#8CA098] font-mono text-[10px]"
                        >
                          {pt.label}
                        </text>
                      )}
                      <rect
                        x={Math.max(chartStats.padLeft, pt.x - colW / 2)}
                        y={chartStats.padTop}
                        width={colW}
                        height={chartStats.innerH}
                        fill="transparent"
                        role="button"
                        tabIndex={0}
                        aria-label={`${pt.label}: ${pt.views.toLocaleString("id-ID")} pageviews, ${pt.visitors.toLocaleString("id-ID")} unique`}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onFocus={() => setHoveredIdx(idx)}
                        onClick={() => setHoveredIdx(idx)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setHoveredIdx(idx);
                          }
                        }}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </section>
      </div>

      {/* Top Pages Table + Quick Admin Actions */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4]">
              Halaman Paling Sering Dikunjungi
            </h3>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              8 rute teratas berdasarkan jumlah pageviews
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/questions/import"
              className="inline-flex items-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
            >
              Import Bank Soal (CSV)
            </Link>
            <Link
              href="/admin/packages"
              className="inline-flex items-center min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] text-xs font-semibold hover:border-[#117560] transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
            >
              Kelola Paket Tryout
            </Link>
          </div>
        </div>

        {topPaths.length === 0 ? (
          <p className="text-sm text-[#525E59] dark:text-[#9FB2AA]">Belum ada halaman tercatat.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-[11px] font-mono uppercase tracking-wider text-[#525E59] dark:text-[#8CA098] border-b border-[#E5E3DB] dark:border-[#25302C]">
                <tr>
                  <th className="py-2.5 pr-3">Path Halaman</th>
                  <th className="py-2.5 px-3 hidden sm:table-cell w-44">Distribusi</th>
                  <th className="py-2.5 px-2 text-right">Views</th>
                  <th className="py-2.5 pl-2 text-right">Porsi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                {topPaths.map(([path, count]) => {
                  const pct = Math.round((count / Math.max(1, totalPageviews)) * 100);
                  return (
                    <tr key={path} className="hover:bg-[#FAF9F5] dark:hover:bg-[#171E1C] transition-colors">
                      <td className="py-2.5 pr-3 font-mono text-xs sm:text-[13px] font-medium text-[#101A17] dark:text-[#F2F7F4]">
                        {path}
                      </td>
                      <td className="py-2.5 px-3 hidden sm:table-cell">
                        <div className="h-1.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4]"
                            style={{ width: `${Math.max(4, pct)}%` }}
                          />
                        </div>
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono font-bold tabular-nums">
                        {count.toLocaleString("id-ID")}
                      </td>
                      <td className="py-2.5 pl-2 text-right font-mono text-xs tabular-nums text-[#525E59] dark:text-[#9FB2AA]">
                        {pct}%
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
