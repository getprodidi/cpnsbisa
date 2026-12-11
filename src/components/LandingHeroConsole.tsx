"use client";

import React, { useMemo, useState } from "react";
import { IconAnimatedCheckAll, IconAnimatedSpeedometer, IconShield } from "./Icons";
import { EditorialCta } from "./EditorialCta";
import { CHANGELOG_RELEASES } from "@/lib/changelog-data";

export interface LandingHeroBknRow {
  shortName: string;
  kuota: number;
  pelamar: number;
  ratio: number;
  kind: "ketat" | "longgar";
}

export interface LandingHeroBknRadar {
  totalPelamar: number;
  totalSubmit: number;
  submitPct: number;
  instansiCount: number;
  shortAsOf: string;
  highlights: LandingHeroBknRow[];
}

interface LandingHeroConsoleProps {
  questionCount: number;
  totalPackages: number;
  skdAkbarCount: number;
  skdDrillCount: number;
  formasiCount: number;
  subtestTotals: Record<string, number>;
  ctaHref: string;
  bknRadar?: LandingHeroBknRadar | null;
}

type ConsoleTabId = "distribusi" | "radar" | "proktor";

function buildSubtestMeta(formasiCount: number): Array<{
  code: "TWK" | "TIU" | "TKP" | "SKB";
  name: string;
  target: string;
}> {
  return [
    { code: "TWK", name: "Wawasan Kebangsaan", target: "PG 65 / 150" },
    { code: "TIU", name: "Intelegensia Umum", target: "PG 80 / 175" },
    { code: "TKP", name: "Karakteristik Pribadi", target: "PG 166 / 225" },
    { code: "SKB", name: `${formasiCount} Rumpun Jabatan`, target: "Bobot 60%" },
  ];
}

export function LandingHeroConsole({
  questionCount,
  totalPackages,
  skdAkbarCount,
  skdDrillCount,
  formasiCount,
  subtestTotals,
  ctaHref,
  bknRadar,
}: LandingHeroConsoleProps) {
  const [tab, setTab] = useState<ConsoleTabId>("distribusi");
  const [strictPreview, setStrictPreview] = useState(true);
  const subtestMeta = useMemo(() => buildSubtestMeta(formasiCount), [formasiCount]);
  const latestVersion = CHANGELOG_RELEASES[0]?.version ?? "v3.4";
  const tabOrder: ConsoleTabId[] = bknRadar
    ? ["distribusi", "radar", "proktor"]
    : ["distribusi", "proktor"];

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const idx = tabOrder.indexOf(tab);
    if (idx < 0) return;
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabOrder.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabOrder.length) % tabOrder.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabOrder.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const nextTab = tabOrder[nextIdx];
    setTab(nextTab);
    document.getElementById(`hero-console-tab-${nextTab}`)?.focus();
  }

  const safeTotal = Math.max(1, questionCount);
  const maxVal = Math.max(
    1,
    subtestTotals.TWK || 0,
    subtestTotals.TIU || 0,
    subtestTotals.TKP || 0,
    subtestTotals.SKB || 0
  );
  const maxRadarRatio = Math.max(
    1,
    ...(bknRadar?.highlights.map((h) => h.ratio) ?? [1])
  );
  const belumSubmitPct = bknRadar ? Math.max(0, Math.round((100 - bknRadar.submitPct) * 10) / 10) : 0;

  return (
    <div className="w-full max-w-[540px] lg:max-w-none thinkui-console-glass rounded-2xl border border-[#253530] text-[#F2F7F4] overflow-hidden">
      {/* Console Header */}
      <div className="px-4 sm:px-5 h-12 border-b border-[#22302B] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <IconAnimatedSpeedometer className="w-4 h-4 text-[#5EEAD4] shrink-0" />
          <span className="font-mono text-xs font-bold tracking-tight text-[#F2F7F4] truncate">
            CAT BKN Console
          </span>
          <span className="hidden sm:inline-block font-mono text-[11px] text-[#9FB2AA]">
            {latestVersion} / prod-2026
          </span>
        </div>
        <div className="flex items-center px-2 py-0.5 rounded-md bg-[#172420] border border-[#28443C] shrink-0">
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#5EEAD4]">
            DATA 2026 • GRATIS
          </span>
        </div>
      </div>

      {/* 3-Tab Mode Switcher with WCAG APG keyboard navigation */}
      <div className="px-4 sm:px-5 pt-3.5">
        <div
          role="tablist"
          aria-label="Mode tampilan konsol CAT dan Radar BKN"
          onKeyDown={handleTabKeyDown}
          className={`grid ${bknRadar ? "grid-cols-3" : "grid-cols-2"} gap-1 p-1 rounded-xl bg-[#0A0F0E] border border-[#1F2C28]`}
        >
          <button
            id="hero-console-tab-distribusi"
            type="button"
            role="tab"
            aria-selected={tab === "distribusi"}
            aria-controls="hero-console-panel"
            tabIndex={tab === "distribusi" ? 0 : -1}
            onClick={() => setTab("distribusi")}
            className={`min-h-[44px] sm:min-h-[38px] px-2 rounded-lg text-[11.5px] sm:text-xs font-semibold transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.96] whitespace-nowrap ${
              tab === "distribusi"
                ? "bg-[#172420] text-[#5EEAD4] border border-[#2B4940]"
                : "text-[#9FB2AA] hover:text-[#F2F7F4]"
            }`}
          >
            Distribusi Soal
          </button>
          {bknRadar && (
            <button
              id="hero-console-tab-radar"
              type="button"
              role="tab"
              aria-selected={tab === "radar"}
              aria-controls="hero-console-panel"
              tabIndex={tab === "radar" ? 0 : -1}
              onClick={() => setTab("radar")}
              className={`min-h-[44px] sm:min-h-[38px] px-2 rounded-lg text-[11.5px] sm:text-xs font-semibold transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.96] whitespace-nowrap ${
                tab === "radar"
                  ? "bg-[#172420] text-[#5EEAD4] border border-[#2B4940]"
                  : "text-[#9FB2AA] hover:text-[#F2F7F4]"
              }`}
            >
              Radar BKN
            </button>
          )}
          <button
            id="hero-console-tab-proktor"
            type="button"
            role="tab"
            aria-selected={tab === "proktor"}
            aria-controls="hero-console-panel"
            tabIndex={tab === "proktor" ? 0 : -1}
            onClick={() => setTab("proktor")}
            className={`min-h-[44px] sm:min-h-[38px] px-2 rounded-lg text-[11.5px] sm:text-xs font-semibold transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.96] whitespace-nowrap ${
              tab === "proktor"
                ? "bg-[#172420] text-[#5EEAD4] border border-[#2B4940]"
                : "text-[#9FB2AA] hover:text-[#F2F7F4]"
            }`}
          >
            Mode Ketat
          </button>
        </div>
      </div>

      {tab === "distribusi" ? (
        <div
          id="hero-console-panel"
          key="distribusi"
          role="tabpanel"
          aria-labelledby="hero-console-tab-distribusi"
          className="p-4 sm:p-5 space-y-4 cpns-panel-enter"
        >
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#9FB2AA]">
                Bank Soal Terindeks
              </p>
              <p className="font-editorial text-3xl sm:text-[34px] font-bold tracking-tight text-[#F2F7F4] tabular-nums leading-tight mt-0.5">
                {questionCount.toLocaleString("id-ID")} Soal
              </p>
            </div>
            <div className="text-right font-mono text-[11px] text-[#9FB2AA] tabular-nums">
              <span className="block text-[#5EEAD4] font-bold">{totalPackages} Paket CAT</span>
              <span>{formasiCount} Rumpun SKB</span>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {subtestMeta.map((item) => {
              const count = subtestTotals[item.code] || 0;
              const pctShare = Math.round((count / safeTotal) * 100);
              const widthPct = Math.max(12, Math.round((count / maxVal) * 100));
              return (
                <div key={item.code} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono font-bold text-[#5EEAD4] w-8 shrink-0">
                        {item.code}
                      </span>
                      <span className="text-[#D8E2DD] truncate">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 tabular-nums font-mono text-[11px]">
                      <span className="text-[#9FB2AA]">{item.target}</span>
                      <span className="text-[#F2F7F4] font-bold">{count}</span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#1C2824] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#117560] to-[#5EEAD4] transition-[width] duration-300 ease-out"
                      style={{ width: `${widthPct}%` }}
                      title={`${item.code}: ${count} soal (${pctShare}% total)`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#1F2C28] flex items-center justify-between gap-3">
            <div className="text-xs text-[#9FB2AA] tabular-nums">
              <strong className="text-[#F2F7F4]">{skdAkbarCount} Tryout Akbar</strong> (110 soal) +{" "}
              <strong className="text-[#F2F7F4]">{skdDrillCount} Paket Drill</strong>
            </div>
            <EditorialCta href="#pratinjau-cat" variant="frosted" size="sm">
              Tes Soal
            </EditorialCta>
          </div>
        </div>
      ) : tab === "radar" && bknRadar ? (
        <div
          id="hero-console-panel"
          key="radar"
          role="tabpanel"
          aria-labelledby="hero-console-tab-radar"
          className="p-4 sm:p-5 space-y-4 cpns-panel-enter"
        >
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#9FB2AA]">
                Pelamar CASN 2026 ({bknRadar.instansiCount} Instansi)
              </p>
              <p className="font-editorial text-3xl sm:text-[34px] font-bold tracking-tight text-[#F2F7F4] tabular-nums leading-tight mt-0.5">
                {bknRadar.totalPelamar.toLocaleString("id-ID")}
              </p>
            </div>
            <div className="text-right font-mono text-[11px] text-[#9FB2AA] tabular-nums">
              <span className="block text-[#5EEAD4] font-bold">
                {bknRadar.submitPct.toFixed(1).replace(".", ",")}% Submit
              </span>
              <span>{bknRadar.totalSubmit.toLocaleString("id-ID")} org</span>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {bknRadar.highlights.map((row) => {
              const barPct =
                row.kind === "ketat"
                  ? Math.max(18, Math.round((row.ratio / maxRadarRatio) * 100))
                  : Math.max(8, Math.min(26, Math.round(row.ratio * 8)));
              const isKetat = row.kind === "ketat";
              return (
                <div key={row.shortName} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded shrink-0 ${
                          isKetat
                            ? "bg-[#3B1818] text-[#FCA5A5]"
                            : "bg-[#132E27] text-[#5EEAD4]"
                        }`}
                      >
                        {isKetat ? "KETAT" : "LONGGAR"}
                      </span>
                      <span className="text-[#F2F7F4] font-semibold truncate">{row.shortName}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 tabular-nums font-mono text-[11px]">
                      <span className="text-[#9FB2AA] hidden sm:inline">
                        {row.kuota.toLocaleString("id-ID")} kursi
                      </span>
                      <span
                        className={`font-bold ${
                          isKetat ? "text-[#FCA5A5]" : "text-[#5EEAD4]"
                        }`}
                      >
                        {row.ratio.toFixed(1).replace(".", ",")}:1
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#1C2824] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-[width] duration-300 ease-out ${
                        isKetat
                          ? "bg-gradient-to-r from-[#B91C1C] to-[#FCA5A5]"
                          : "bg-gradient-to-r from-[#117560] to-[#5EEAD4]"
                      }`}
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#1F2C28] flex items-center justify-between gap-3">
            <div className="text-xs text-[#9FB2AA] tabular-nums">
              <strong className="text-[#F2F7F4]">
                {belumSubmitPct.toFixed(1).replace(".", ",")}%
              </strong>{" "}
              pelamar belum submit
            </div>
            <EditorialCta href="/statistik-formasi" variant="frosted" size="sm">
              Peta 23 Instansi
            </EditorialCta>
          </div>
        </div>
      ) : (
        <div
          id="hero-console-panel"
          key="proktor"
          role="tabpanel"
          aria-labelledby="hero-console-tab-proktor"
          className="p-4 sm:p-5 space-y-4 cpns-panel-enter"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#9FB2AA]">
                Integritas Leaderboard &amp; Sertifikat
              </p>
              <p className="font-editorial text-2xl font-bold text-[#F2F7F4] mt-0.5">
                Simulasi Disiplin CAT
              </p>
            </div>
            <span className="icon-squircle-dark w-9 h-9">
              <IconShield className="w-4 h-4" />
            </span>
          </div>

          <div className="rounded-xl bg-[#131C19] border border-[#24352F] p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#F2F7F4]">
                Pengawasan Mandiri {strictPreview ? "Aktif" : "Mode Santai"}
              </p>
              <p className="text-[11px] text-[#9FB2AA] mt-0.5">
                {strictPreview
                  ? "Fullscreen + kamera lokal + kunci skor Attempt #1"
                  : "Latihan bebas tanpa batas pelanggaran layar penuh"}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={strictPreview}
              aria-label="Pratinjau sakelar Mode Ketat"
              onClick={() => setStrictPreview((prev) => !prev)}
              className={`relative w-12 h-7 rounded-full transition-colors shrink-0 border ${
                strictPreview
                  ? "bg-[#5EEAD4] border-[#5EEAD4]"
                  : "bg-[#1C2824] border-[#384B44]"
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full transition-transform ${
                  strictPreview
                    ? "translate-x-6 bg-[#0C100F]"
                    : "translate-x-1 bg-[#9FB2AA]"
                }`}
              />
            </button>
          </div>

          <ul className="space-y-2 text-xs">
            {[
              { label: "Kamera Lokal Browser-Only", status: strictPreview ? "SIAP" : "OPSIONAL" },
              { label: "Timer Server Anti-Reset", status: "AKTIF" },
              { label: "Badge Sertifikat QR A4", status: strictPreview ? "TERVERIFIKASI" : "STANDAR" },
            ].map((row) => (
              <li
                key={row.label}
                className="flex items-center justify-between py-1.5 border-b border-[#1D2824] last:border-b-0"
              >
                <span className="inline-flex items-center gap-2 text-[#D8E2DD]">
                  <IconAnimatedCheckAll className="w-4 h-4 text-[#5EEAD4]" />
                  <span>{row.label}</span>
                </span>
                <span className="font-mono text-[10px] font-bold tracking-wider text-[#5EEAD4]">
                  {row.status}
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex items-center justify-between gap-3">
            <span className="text-[11px] text-[#9FB2AA]">
              Tidak ada rekaman dikirim ke server
            </span>
            <EditorialCta href={ctaHref} variant="frosted" size="sm">
              Coba Mode Ketat
            </EditorialCta>
          </div>
        </div>
      )}

      {/* Bottom Live Telemetry Strip */}
      <div className="min-h-9 py-2 px-4 sm:px-5 bg-[#0A0E0D] border-t border-[#1F2C28] flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[10.5px] sm:text-[11px] text-[#9FB2AA]">
        <span>{bknRadar ? `BKN ${bknRadar.shortAsOf}` : "KepmenPANRB 674/2026"}</span>
        <span className="text-[#5EEAD4]">Autosave • Attempt #1 Fair Rank</span>
      </div>
    </div>
  );
}
