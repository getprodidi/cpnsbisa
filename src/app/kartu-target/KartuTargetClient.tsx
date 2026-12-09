"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { IconCheckCircle, IconLink, IconTarget } from "@/components/Icons";
import { InstansiLogo } from "@/components/InstansiLogo";

export interface TargetInstansiMetric {
  canonicalInstansi: string;
  shortName: string;
  slug: string;
  rank: number;
  pelamar: number;
  submit: number;
  kuota: number;
  formasiCount: number;
}

type CardFormat = "story" | "feed";
type CardTheme = "cream" | "emerald";

const MOTTO_PRESETS = [
  "Bismillah NIP 2026, satu kali tes langsung lulus!",
  "Konsisten latihan tiap hari, tembus Top 3x kuota SKB.",
  "Berkas rapi anti-TMS, skor SKD aman di atas target.",
  "Fokus proses, disiplin belajar, siap mengabdi untuk negeri.",
];

const PG_TWK = 65;
const PG_TIU = 80;
const PG_TKP = 166;

function fmtNum(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) break;
    }
  }
  lines.push(current);
  if (lines.length > maxLines) lines.length = maxLines;

  // Truncate final line with ellipsis if still too wide
  const lastIdx = lines.length - 1;
  while (lines[lastIdx].length > 4 && ctx.measureText(lines[lastIdx]).width > maxWidth) {
    lines[lastIdx] = `${lines[lastIdx].slice(0, -3)}..`;
  }
  return lines;
}

interface DrawCardParams {
  canvas: HTMLCanvasElement;
  format: CardFormat;
  theme: CardTheme;
  displayName: string;
  instansi: TargetInstansiMetric;
  jurusan: string;
  twk: number;
  tiu: number;
  tkp: number;
  motto: string;
  asOfLabel: string;
}

function drawTargetCard({
  canvas,
  format,
  theme,
  displayName,
  instansi,
  jurusan,
  twk,
  tiu,
  tkp,
  motto,
  asOfLabel,
}: DrawCardParams) {
  const isStory = format === "story";
  const isCream = theme === "cream";
  const W = 1080;
  const H = isStory ? 1920 : 1350;

  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const palette = isCream
    ? {
        bgTop: "#FAF9F5",
        bgBottom: "#EFECE2",
        cardBg: "#FFFFFF",
        cardAlt: "#EBF3EF",
        border: "#D5DDD8",
        borderStrong: "#0F6855",
        ink: "#101A17",
        inkSoft: "#44544E",
        accent: "#0F6855",
        accentText: "#FFFFFF",
        barTrack: "#E4ECE8",
        barFill: "#117560",
        barFail: "#DC2626",
        chipBg: "#EBF3EF",
        chipFg: "#0F6855",
      }
    : {
        bgTop: "#091512",
        bgBottom: "#060D0B",
        cardBg: "#11201C",
        cardAlt: "#162A24",
        border: "#253D36",
        borderStrong: "#5EEAD4",
        ink: "#F2F7F4",
        inkSoft: "#A2B7AE",
        accent: "#5EEAD4",
        accentText: "#081411",
        barTrack: "#1F352E",
        barFill: "#5EEAD4",
        barFail: "#F87171",
        chipBg: "#18302A",
        chipFg: "#5EEAD4",
      };

  // Backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, palette.bgTop);
  bg.addColorStop(1, palette.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle top editorial frame stripe
  ctx.fillStyle = palette.accent;
  ctx.fillRect(0, 0, W, 14);

  const padX = 64;
  const contentW = W - padX * 2;
  let y = isStory ? 84 : 52;

  // Header Brand Row
  drawRoundedRect(ctx, padX, y, 252, 58, 16);
  ctx.fillStyle = palette.accent;
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = palette.accentText;
  ctx.font = "900 30px system-ui, -apple-system, sans-serif";
  ctx.fillText("CPNSbisa!", padX + 126, y + 40);

  drawRoundedRect(ctx, W - padX - 350, y, 350, 58, 16);
  ctx.fillStyle = palette.cardBg;
  ctx.fill();
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = palette.inkSoft;
  ctx.font = "800 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("KARTU TARGET CPNS 2026", W - padX - 175, y + 38);

  y += isStory ? 96 : 82;

  // Target Identity Hero Card
  const heroH = isStory ? 350 : 268;
  drawRoundedRect(ctx, padX, y, contentW, heroH, 32);
  ctx.fillStyle = palette.cardBg;
  ctx.fill();
  ctx.strokeStyle = palette.borderStrong;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = palette.accent;
  ctx.font = "800 23px system-ui, -apple-system, sans-serif";
  ctx.fillText(
    `TARGET INSTANSI • ${displayName.trim().toUpperCase().slice(0, 28) || "PEJUANG NIP 2026"}`,
    padX + 40,
    y + (isStory ? 58 : 48)
  );

  ctx.fillStyle = palette.ink;
  ctx.font = isStory
    ? "900 50px Georgia, 'Times New Roman', serif"
    : "900 42px Georgia, 'Times New Roman', serif";
  const instLines = wrapLines(ctx, instansi.canonicalInstansi, contentW - 80, 2);
  let textY = y + (isStory ? 124 : 104);
  for (const line of instLines) {
    ctx.fillText(line, padX + 40, textY);
    textY += isStory ? 62 : 52;
  }

  // Jurusan / Formasi chip inside hero card
  const chipLabel = jurusan.trim()
    ? `Jurusan / Formasi: ${jurusan.trim().slice(0, 44)}`
    : `Peringkat Peminat #${instansi.rank} dari 23 Instansi BKN 2026`;
  const chipY = y + heroH - (isStory ? 84 : 68);
  drawRoundedRect(ctx, padX + 40, chipY, contentW - 80, 52, 14);
  ctx.fillStyle = palette.chipBg;
  ctx.fill();
  ctx.fillStyle = palette.chipFg;
  ctx.font = "800 24px system-ui, -apple-system, sans-serif";
  ctx.fillText(chipLabel, padX + 62, chipY + 34);

  y += heroH + (isStory ? 32 : 24);

  // Real BKN 2026 Competition 2x2 Metrics Grid
  const ratio = instansi.kuota > 0 ? Math.max(1, Math.round(instansi.pelamar / instansi.kuota)) : 0;
  const submitPct =
    instansi.pelamar > 0 ? Math.round((instansi.submit / instansi.pelamar) * 100) : 0;
  const tierLabel =
    ratio >= 40 ? "Sangat Ketat" : ratio >= 15 ? "Ketat" : ratio > 0 ? "Moderat" : "Data BKN";

  const metrics = [
    { label: "PELAMAR BKN 2026", value: fmtNum(instansi.pelamar), sub: `Peringkat #${instansi.rank} nasional` },
    { label: "SUDAH SUBMIT", value: fmtNum(instansi.submit), sub: `${submitPct}% dari pelamar` },
    {
      label: "KUOTA KURSI INSTANSI",
      value: instansi.kuota > 0 ? fmtNum(instansi.kuota) : "-",
      sub: instansi.formasiCount > 0 ? `${fmtNum(instansi.formasiCount)} formasi dibuka` : "CASN Nasional 2026",
    },
    {
      label: "RASIO PERSAINGAN",
      value: ratio > 0 ? `1 : ${fmtNum(ratio)}` : "-",
      sub: `Kategori: ${tierLabel}`,
    },
  ];

  const gap = 22;
  const boxW = (contentW - gap) / 2;
  const boxH = isStory ? 172 : 134;

  metrics.forEach((m, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = padX + col * (boxW + gap);
    const by = y + row * (boxH + gap);

    drawRoundedRect(ctx, bx, by, boxW, boxH, 24);
    ctx.fillStyle = idx === 3 ? palette.cardAlt : palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = idx === 3 ? palette.borderStrong : palette.border;
    ctx.lineWidth = idx === 3 ? 3 : 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = palette.inkSoft;
    ctx.font = "800 20px system-ui, -apple-system, sans-serif";
    ctx.fillText(m.label, bx + 28, by + (isStory ? 44 : 36));

    ctx.fillStyle = idx === 0 || idx === 3 ? palette.accent : palette.ink;
    ctx.font = isStory
      ? "900 48px Georgia, 'Times New Roman', serif"
      : "900 38px Georgia, 'Times New Roman', serif";
    ctx.fillText(m.value, bx + 28, by + (isStory ? 108 : 86));

    ctx.fillStyle = palette.inkSoft;
    ctx.font = "700 20px system-ui, -apple-system, sans-serif";
    ctx.fillText(m.sub, bx + 28, by + (isStory ? 144 : 115));
  });

  y += boxH * 2 + gap + (isStory ? 34 : 24);

  // Target SKD 2026 Score Panel
  const totalScore = twk + tiu + tkp;
  const passAllPg = twk >= PG_TWK && tiu >= PG_TIU && tkp >= PG_TKP;
  const safeCutoff = ratio >= 40 ? 430 : ratio >= 15 ? 405 : 375;
  const scoreStatus = !passAllPg
    ? "PERLU CAPAI AMBANG BATAS SEMUA SUBTES"
    : totalScore >= safeCutoff
      ? `LOLOS PG + ZONA AMAN 3x KUOTA (>= ${safeCutoff})`
      : `LOLOS PG 311 • KEJAR ZONA AMAN (${safeCutoff}+)`;

  const skdH = isStory ? 470 : 352;
  drawRoundedRect(ctx, padX, y, contentW, skdH, 32);
  ctx.fillStyle = palette.cardBg;
  ctx.fill();
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = palette.inkSoft;
  ctx.font = "800 21px system-ui, -apple-system, sans-serif";
  ctx.fillText("TARGET SKOR SKD 2026 (KEPMENPANRB 674/2026)", padX + 40, y + (isStory ? 52 : 42));

  // Score Headline + Status Pill
  ctx.fillStyle = palette.accent;
  ctx.font = isStory
    ? "900 84px Georgia, 'Times New Roman', serif"
    : "900 66px Georgia, 'Times New Roman', serif";
  ctx.fillText(`${totalScore}`, padX + 40, y + (isStory ? 142 : 114));

  const scoreWidth = ctx.measureText(`${totalScore}`).width;
  ctx.fillStyle = palette.inkSoft;
  ctx.font = "700 32px system-ui, -apple-system, sans-serif";
  ctx.fillText("/ 550", padX + 52 + scoreWidth, y + (isStory ? 138 : 110));

  const pillY = y + (isStory ? 166 : 132);
  drawRoundedRect(ctx, padX + 40, pillY, contentW - 80, 48, 12);
  ctx.fillStyle = passAllPg ? palette.chipBg : isCream ? "#FEE2E2" : "#3B1519";
  ctx.fill();
  ctx.fillStyle = passAllPg ? palette.chipFg : isCream ? "#B91C1C" : "#FCA5A5";
  ctx.font = "800 22px system-ui, -apple-system, sans-serif";
  ctx.fillText(scoreStatus, padX + 60, pillY + 32);

  // 3 Subtest Bars
  const subtests = [
    { code: "TWK", val: twk, pg: PG_TWK, max: 150 },
    { code: "TIU", val: tiu, pg: PG_TIU, max: 175 },
    { code: "TKP", val: tkp, pg: PG_TKP, max: 225 },
  ];

  let barY = pillY + (isStory ? 84 : 68);
  const barW = contentW - 80;
  subtests.forEach((s) => {
    const pass = s.val >= s.pg;
    ctx.textAlign = "left";
    ctx.fillStyle = palette.ink;
    ctx.font = "800 24px system-ui, -apple-system, sans-serif";
    ctx.fillText(`${s.code} (PG ${s.pg})`, padX + 40, barY);

    ctx.textAlign = "right";
    ctx.fillStyle = pass ? palette.accent : palette.barFail;
    ctx.font = "900 25px system-ui, -apple-system, sans-serif";
    ctx.fillText(`${s.val} / ${s.max}`, padX + 40 + barW, barY);

    const trackY = barY + 12;
    drawRoundedRect(ctx, padX + 40, trackY, barW, 18, 9);
    ctx.fillStyle = palette.barTrack;
    ctx.fill();

    const fillW = Math.max(18, Math.round((Math.min(s.val, s.max) / s.max) * barW));
    drawRoundedRect(ctx, padX + 40, trackY, fillW, 18, 9);
    ctx.fillStyle = pass ? palette.barFill : palette.barFail;
    ctx.fill();

    // PG marker tick
    const pgX = padX + 40 + Math.round((s.pg / s.max) * barW);
    ctx.fillStyle = palette.ink;
    ctx.fillRect(pgX - 2, trackY - 4, 4, 26);

    barY += isStory ? 70 : 54;
  });

  y += skdH + (isStory ? 34 : 22);

  // Motto Banner (Story gets generous card; Feed stays compact)
  if (motto.trim()) {
    const mottoH = isStory ? 136 : 92;
    drawRoundedRect(ctx, padX, y, contentW, mottoH, 24);
    ctx.fillStyle = palette.cardAlt;
    ctx.fill();
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = palette.ink;
    ctx.font = isStory
      ? "italic 700 28px Georgia, 'Times New Roman', serif"
      : "italic 700 24px Georgia, 'Times New Roman', serif";
    const mLines = wrapLines(ctx, `"${motto.trim()}"`, contentW - 72, 2);
    const startMY = y + (mottoH - mLines.length * 34) / 2 + 26;
    mLines.forEach((line, i) => {
      ctx.fillText(line, W / 2, startMY + i * 36);
    });
    y += mottoH + 22;
  }

  // Footer Attribution + CTA
  const footY = H - (isStory ? 124 : 84);
  ctx.textAlign = "center";
  ctx.fillStyle = palette.accent;
  ctx.font = "900 28px system-ui, -apple-system, sans-serif";
  ctx.fillText("Buat kartu targetmu gratis di cpnsbisa.com/kartu-target", W / 2, footY);

  ctx.fillStyle = palette.inkSoft;
  ctx.font = "600 20px system-ui, -apple-system, sans-serif";
  ctx.fillText(
    `Data Pelamar Resmi BKN (${asOfLabel}) • Ambang Batas KepmenPANRB 674/2026`,
    W / 2,
    footY + 38
  );
}

export function KartuTargetClient({
  instansiList,
  initialInstansiName,
  initialJurusan,
  initialName,
  asOfLabel,
}: {
  instansiList: TargetInstansiMetric[];
  initialInstansiName: string;
  initialJurusan: string;
  initialName: string;
  asOfLabel: string;
}) {
  const [displayName, setDisplayName] = useState(initialName || "Pejuang NIP 2026");
  const [selectedName, setSelectedName] = useState(
    instansiList.find((i) => i.canonicalInstansi.toLowerCase() === initialInstansiName.toLowerCase())
      ?.canonicalInstansi ||
      instansiList[0]?.canonicalInstansi ||
      "Badan Pusat Statistik"
  );
  const [jurusan, setJurusan] = useState(initialJurusan);
  const [twk, setTwk] = useState(105);
  const [tiu, setTiu] = useState(125);
  const [tkp, setTkp] = useState(195);
  const [motto, setMotto] = useState(MOTTO_PRESETS[0]);
  const [format, setFormat] = useState<CardFormat>("story");
  const [theme, setTheme] = useState<CardTheme>("cream");
  const [feedback, setFeedback] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeInstansi = useMemo(
    () =>
      instansiList.find((i) => i.canonicalInstansi === selectedName) ??
      instansiList[0],
    [instansiList, selectedName]
  );

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !activeInstansi) return;
    drawTargetCard({
      canvas,
      format,
      theme,
      displayName,
      instansi: activeInstansi,
      jurusan,
      twk,
      tiu,
      tkp,
      motto,
      asOfLabel,
    });
  }, [activeInstansi, asOfLabel, displayName, format, jurusan, motto, theme, tiu, tkp, twk]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  const totalScore = twk + tiu + tkp;
  const ratio =
    activeInstansi && activeInstansi.kuota > 0
      ? Math.max(1, Math.round(activeInstansi.pelamar / activeInstansi.kuota))
      : 0;

  function showToast(msg: string) {
    setFeedback(msg);
    setTimeout(() => setFeedback((cur) => (cur === msg ? null : cur)), 3200);
  }

  function handleDownloadPng() {
    const canvas = canvasRef.current;
    if (!canvas || !activeInstansi) return;
    redraw();
    const link = document.createElement("a");
    link.download = `kartu-target-cpns2026-${activeInstansi.slug}-${format}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Kartu Target PNG berhasil diunduh.");
  }

  async function handleShareCard() {
    const canvas = canvasRef.current;
    if (!canvas || !activeInstansi) return;
    const shareText = `Target CPNS 2026 saya: ${activeInstansi.canonicalInstansi}${
      jurusan.trim() ? ` (${jurusan.trim()})` : ""
    } | Target SKD ${totalScore}/550 (TWK ${twk}, TIU ${tiu}, TKP ${tkp}). Buat kartu targetmu gratis di https://cpnsbisa.com/kartu-target`;

    try {
      if (navigator.share && typeof canvas.toBlob === "function") {
        const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/png"));
        if (blob) {
          const file = new File([blob], `kartu-target-cpns2026-${activeInstansi.slug}.png`, {
            type: "image/png",
          });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: `Kartu Target CPNS 2026: ${activeInstansi.canonicalInstansi}`,
              text: shareText,
              files: [file],
            });
            showToast("Kartu berhasil dibagikan.");
            return;
          }
        }
        await navigator.share({
          title: `Kartu Target CPNS 2026: ${activeInstansi.canonicalInstansi}`,
          text: shareText,
          url: "https://cpnsbisa.com/kartu-target",
        });
        showToast("Tautan target berhasil dibagikan.");
        return;
      }
      await navigator.clipboard.writeText(shareText);
      showToast("Teks target CPNS 2026 berhasil disalin ke clipboard.");
    } catch {
      try {
        await navigator.clipboard.writeText(shareText);
        showToast("Teks target CPNS 2026 berhasil disalin.");
      } catch {
        showToast("Gunakan tombol Unduh Kartu PNG untuk membagikan ke Story / X.");
      }
    }
  }

  if (!activeInstansi) {
    return (
      <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-6 text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
        Data instansi BKN sedang tidak tersedia. Coba muat ulang halaman beberapa saat lagi.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Customization Form */}
      <section className="lg:col-span-6 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-[#E5E3DB] dark:border-[#25302C]">
          <InstansiLogo name={activeInstansi.canonicalInstansi} size="md" />
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#0F6855] dark:text-[#5EEAD4]">
              Data Resmi BKN • {asOfLabel}
            </p>
            <h2 className="font-editorial text-lg font-bold truncate text-[#101A17] dark:text-[#F2F7F4]">
              {activeInstansi.canonicalInstansi}
            </h2>
          </div>
        </div>

        {/* Name & Instansi */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <label htmlFor="kt-name" className="text-xs font-extrabold block">
              Nama / Panggilan di Kartu
            </label>
            <input
              id="kt-name"
              type="text"
              maxLength={32}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Contoh: Rina • Pejuang NIP"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm font-semibold"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="kt-jurusan" className="text-xs font-extrabold block">
              Jurusan / Formasi Target (Opsional)
            </label>
            <input
              id="kt-jurusan"
              type="text"
              maxLength={50}
              value={jurusan}
              onChange={(e) => setJurusan(e.target.value)}
              placeholder="Contoh: S-1 Akuntansi / Auditor"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm font-semibold"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="kt-instansi" className="text-xs font-extrabold block">
            Instansi Incaran (23 Kementerian &amp; Lembaga CASN 2026)
          </label>
          <select
            id="kt-instansi"
            value={selectedName}
            onChange={(e) => setSelectedName(e.target.value)}
            className="w-full min-h-[46px] px-3.5 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm font-bold"
          >
            {instansiList.map((item) => (
              <option key={item.canonicalInstansi} value={item.canonicalInstansi}>
                #{item.rank} {item.canonicalInstansi} ({fmtNum(item.pelamar)} pelamar)
              </option>
            ))}
          </select>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
            Real-time snapshot: <strong>{fmtNum(activeInstansi.pelamar)}</strong> pelamar •{" "}
            <strong>{fmtNum(activeInstansi.kuota)}</strong> kuota kursi • rasio{" "}
            <strong>{ratio > 0 ? `1 : ${fmtNum(ratio)}` : "-"}</strong>.
          </p>
        </div>

        {/* Target SKD Sliders */}
        <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4] flex items-center gap-1.5">
              <IconTarget className="w-4 h-4 text-[#0F6855] dark:text-[#5EEAD4]" />
              Target Skor SKD 2026 (KepmenPANRB 674/2026)
            </span>
            <span className="font-editorial text-lg font-bold tabular-nums text-[#0F6855] dark:text-[#5EEAD4]">
              {totalScore} / 550
            </span>
          </div>

          <div className="space-y-3">
            {[
              { id: "kt-twk", label: "TWK (PG 65)", val: twk, set: setTwk, max: 150, step: 5, pg: PG_TWK },
              { id: "kt-tiu", label: "TIU (PG 80)", val: tiu, set: setTiu, max: 175, step: 5, pg: PG_TIU },
              { id: "kt-tkp", label: "TKP (PG 166)", val: tkp, set: setTkp, max: 225, step: 1, pg: PG_TKP },
            ].map((s) => (
              <div key={s.id} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <label htmlFor={s.id}>{s.label}</label>
                  <span
                    className={`tabular-nums ${
                      s.val >= s.pg
                        ? "text-[#0F6855] dark:text-[#5EEAD4]"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {s.val} / {s.max} {s.val >= s.pg ? "✓" : "(di bawah PG)"}
                  </span>
                </div>
                <input
                  id={s.id}
                  type="range"
                  min={0}
                  max={s.max}
                  step={s.step}
                  value={s.val}
                  onChange={(e) => s.set(Number(e.target.value))}
                  className="w-full accent-[#117560]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Motto & Theme/Format Controls */}
        <div className="space-y-2">
          <label htmlFor="kt-motto" className="text-xs font-extrabold block">
            Catatan Semangat di Kartu
          </label>
          <input
            id="kt-motto"
            type="text"
            maxLength={90}
            value={motto}
            onChange={(e) => setMotto(e.target.value)}
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-xs sm:text-sm font-semibold"
          />
          <div className="flex flex-wrap gap-1.5">
            {MOTTO_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setMotto(preset)}
                className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-[11px] font-semibold text-[#3B4A45] dark:text-[#C5D3CD]"
              >
                Preset {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold block">Ukuran Kartu</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormat("story")}
                aria-pressed={format === "story"}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border transition-colors ${
                  format === "story"
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                    : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                }`}
              >
                Story 9:16
              </button>
              <button
                type="button"
                onClick={() => setFormat("feed")}
                aria-pressed={format === "feed"}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border transition-colors ${
                  format === "feed"
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                    : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                }`}
              >
                Feed / X 4:5
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-extrabold block">Tema Kartu</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme("cream")}
                aria-pressed={theme === "cream"}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border transition-colors ${
                  theme === "cream"
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                    : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                }`}
              >
                Editorial Cream
              </button>
              <button
                type="button"
                onClick={() => setTheme("emerald")}
                aria-pressed={theme === "emerald"}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border transition-colors ${
                  theme === "emerald"
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                    : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                }`}
              >
                Emerald Gelap
              </button>
            </div>
          </div>
        </div>

        {/* Useful Next Actions */}
        <div className="pt-2 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-wrap gap-2">
          <Link
            href={`/formasi/${activeInstansi.slug}`}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-xs font-bold"
          >
            <IconLink className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#5EEAD4]" />
            Detail Formasi {activeInstansi.shortName}
          </Link>
          <Link
            href="/tryouts/skd"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-xs font-bold"
          >
            <IconCheckCircle className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#5EEAD4]" />
            Uji Target di Tryout SKD
          </Link>
        </div>
      </section>

      {/* Right: Live Preview + Download / Share Buttons */}
      <section className="lg:col-span-6 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Pratinjau Kartu PNG ({format === "story" ? "1080 × 1920" : "1080 × 1350"})
            </h2>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              Dirender langsung di browser dalam resolusi tinggi siap unggah.
            </p>
          </div>
        </div>

        <div className="flex justify-center rounded-2xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3 sm:p-4">
          <canvas
            ref={canvasRef}
            aria-label={`Pratinjau Kartu Target CPNS 2026 untuk ${activeInstansi.canonicalInstansi}`}
            className={`w-full rounded-xl shadow-md border border-[#E5E3DB] dark:border-[#25302C] ${
              format === "story" ? "max-w-[330px] aspect-[9/16]" : "max-w-[380px] aspect-[4/5]"
            }`}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="min-h-[48px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-extrabold transition-colors"
          >
            Unduh Kartu PNG (HD)
          </button>
          <button
            type="button"
            onClick={handleShareCard}
            className="min-h-[48px] px-5 rounded-xl bg-[#FAF9F5] hover:bg-[#EFECE2] dark:bg-[#192220] dark:hover:bg-[#212E2A] border border-[#D4D8D2] dark:border-[#34433E] text-[#101A17] dark:text-[#F2F7F4] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            <span>Bagikan ke Story / X</span>
          </button>
        </div>

        {feedback && (
          <p
            role="status"
            aria-live="polite"
            className="text-xs font-bold text-center text-[#0F6855] dark:text-[#5EEAD4]"
          >
            {feedback}
          </p>
        )}
      </section>
    </div>
  );
}
