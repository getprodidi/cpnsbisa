"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { IconCheckCircle, IconLink, IconTarget } from "@/components/Icons";
import { InstansiLogo } from "@/components/InstansiLogo";
import { getInstansiLogoPath } from "@/lib/instansi-logos";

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
type CardTheme = "kandidat" | "midnight" | "spidol";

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
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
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

  const lastIdx = lines.length - 1;
  while (lines[lastIdx].length > 4 && ctx.measureText(lines[lastIdx]).width > maxWidth) {
    lines[lastIdx] = `${lines[lastIdx].slice(0, -3)}..`;
  }
  return lines;
}

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawContainedImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cx: number,
  cy: number,
  maxSize: number
) {
  const nw = img.naturalWidth || maxSize;
  const nh = img.naturalHeight || maxSize;
  const scale = Math.min(maxSize / nw, maxSize / nh);
  const dw = nw * scale;
  const dh = nh * scale;
  ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
}

function drawRingGauge(
  ctx: CanvasRenderingContext2D,
  opts: {
    cx: number;
    cy: number;
    radius: number;
    strokeW: number;
    value: number;
    max: number;
    pg: number;
    label: string;
    trackColor: string;
    fillColor: string;
    failColor: string;
    textColor: string;
    subColor: string;
    sansFont: string;
    serifFont: string;
  }
) {
  const {
    cx,
    cy,
    radius,
    strokeW,
    value,
    max,
    pg,
    label,
    trackColor,
    fillColor,
    failColor,
    textColor,
    subColor,
    sansFont,
    serifFont,
  } = opts;
  const startAngle = -Math.PI / 2;
  const pct = Math.max(0.03, Math.min(1, value / max));
  const pass = value >= pg;

  // Track circle
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = trackColor;
  ctx.lineWidth = strokeW;
  ctx.stroke();

  // Value arc
  ctx.beginPath();
  ctx.arc(cx, cy, radius, startAngle, startAngle + Math.PI * 2 * pct);
  ctx.strokeStyle = pass ? fillColor : failColor;
  ctx.lineWidth = strokeW;
  ctx.lineCap = "round";
  ctx.stroke();

  // Passing grade tick marker on ring
  const pgAngle = startAngle + Math.PI * 2 * (pg / max);
  const mx = cx + Math.cos(pgAngle) * radius;
  const my = cy + Math.sin(pgAngle) * radius;
  ctx.beginPath();
  ctx.arc(mx, my, strokeW * 0.42, 0, Math.PI * 2);
  ctx.fillStyle = textColor;
  ctx.fill();

  // Score number inside ring
  ctx.textAlign = "center";
  ctx.fillStyle = textColor;
  ctx.font = `700 ${Math.round(radius * 0.66)}px ${serifFont}`;
  ctx.fillText(String(value), cx, cy + Math.round(radius * 0.14));

  ctx.fillStyle = subColor;
  ctx.font = `700 ${Math.round(radius * 0.25)}px ${sansFont}`;
  ctx.fillText(`/ ${max}`, cx, cy + Math.round(radius * 0.46));

  // Subtest label & PG below ring
  ctx.fillStyle = textColor;
  ctx.font = `800 ${Math.round(radius * 0.34)}px ${sansFont}`;
  ctx.fillText(label, cx, cy + radius + Math.round(radius * 0.48));

  ctx.fillStyle = pass ? fillColor : failColor;
  ctx.font = `700 ${Math.round(radius * 0.25)}px ${sansFont}`;
  ctx.fillText(pass ? `PG ${pg} ✓` : `PG ${pg}`, cx, cy + radius + Math.round(radius * 0.8));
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
  brandImg: HTMLImageElement | null;
  instansiImg: HTMLImageElement | null;
  serifFont: string;
  sansFont: string;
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
  brandImg,
  instansiImg,
  serifFont,
  sansFont,
}: DrawCardParams) {
  const isStory = format === "story";
  const W = 1080;
  const H = isStory ? 1920 : 1350;

  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isKandidat = theme === "kandidat";
  const isMidnight = theme === "midnight";
  const isSpidol = theme === "spidol";

  const totalScore = twk + tiu + tkp;
  const passAllPg = twk >= PG_TWK && tiu >= PG_TIU && tkp >= PG_TKP;
  const ratio = instansi.kuota > 0 ? Math.max(1, Math.round(instansi.pelamar / instansi.kuota)) : 0;
  const submitPct =
    instansi.pelamar > 0 ? Math.round((instansi.submit / instansi.pelamar) * 100) : 0;
  const safeCutoff = ratio >= 40 ? 430 : ratio >= 15 ? 405 : 375;
  const tierLabel =
    ratio >= 40 ? "Sangat Ketat" : ratio >= 15 ? "Ketat" : ratio > 0 ? "Moderat" : "Data BKN";

  // Palette per crafted theme
  const p = isKandidat
    ? {
        outerTop: "#0B3B30",
        outerBot: "#06231C",
        passBg: "#FAF6EE",
        passBorder: "#C9A14A",
        innerRule: "rgba(201, 161, 74, 0.34)",
        ink: "#11211C",
        inkSoft: "#4C5E58",
        accent: "#0E624F",
        gold: "#B8862D",
        goldBright: "#E6C26E",
        heroPanelBg: "#0B3B30",
        heroPanelBorder: "#C9A14A",
        heroText: "#FAF6EE",
        heroSub: "#B8D0C8",
        ringTrack: "rgba(255,255,255,0.14)",
        ringFill: "#5EEAD4",
        ringFail: "#FB7185",
        pillBg: "#E6F1EC",
        pillFg: "#0B5343",
        tearNotch: "#082E25",
        footerBg: "#0B3B30",
        footerText: "#FAF6EE",
      }
    : isMidnight
      ? {
          outerTop: "#040A08",
          outerBot: "#081713",
          passBg: "#0E1E1A",
          passBorder: "rgba(94, 234, 212, 0.34)",
          innerRule: "rgba(230, 194, 110, 0.24)",
          ink: "#F4F8F6",
          inkSoft: "#9CB4AC",
          accent: "#5EEAD4",
          gold: "#E6C26E",
          goldBright: "#F3D78B",
          heroPanelBg: "#081411",
          heroPanelBorder: "rgba(230, 194, 110, 0.45)",
          heroText: "#F4F8F6",
          heroSub: "#9CB4AC",
          ringTrack: "rgba(255,255,255,0.1)",
          ringFill: "#5EEAD4",
          ringFail: "#FB7185",
          pillBg: "#163029",
          pillFg: "#6EE7D5",
          tearNotch: "#06100D",
          footerBg: "#07120F",
          footerText: "#E6F4F0",
        }
      : {
          // Kertas Spidol (Signature CPNSbisa Paper-Marker Aesthetic!)
          outerTop: "#EDE4D2",
          outerBot: "#E2D5BE",
          passBg: "#FFFDF7",
          passBorder: "#17171A",
          innerRule: "rgba(23, 23, 26, 0.14)",
          ink: "#17171A",
          inkSoft: "#46484E",
          accent: "#0F6855",
          gold: "#CA8A04",
          goldBright: "#FDE047",
          heroPanelBg: "#17171A",
          heroPanelBorder: "#17171A",
          heroText: "#FFFDF7",
          heroSub: "#CBD5E1",
          ringTrack: "rgba(255,255,255,0.16)",
          ringFill: "#D9FA4D",
          ringFail: "#F87171",
          pillBg: "#FDE047",
          pillFg: "#17171A",
          tearNotch: "#E7DCC6",
          footerBg: "#17171A",
          footerText: "#FDE047",
        };

  // 1. OUTER CANVAS BACKDROP
  const outerGrad = ctx.createLinearGradient(0, 0, W, H);
  outerGrad.addColorStop(0, p.outerTop);
  outerGrad.addColorStop(1, p.outerBot);
  ctx.fillStyle = outerGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative geometry on outer backdrop
  if (isSpidol) {
    // Notebook grid lines on outer paper
    ctx.strokeStyle = "rgba(120, 104, 78, 0.16)";
    ctx.lineWidth = 1.5;
    for (let gx = 0; gx < W; gx += 48) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }
    for (let gy = 0; gy < H; gy += 48) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }
  } else {
    // Soft ambient radial glow centered near top emblem
    const glow = ctx.createRadialGradient(
      W / 2,
      isStory ? 340 : 250,
      30,
      W / 2,
      isStory ? 340 : 250,
      620
    );
    glow.addColorStop(0, isMidnight ? "rgba(94, 234, 212, 0.18)" : "rgba(230, 194, 110, 0.16)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
  }

  // 2. INNER COLLECTOR PASS SHEET
  const cardX = 54;
  const cardY = isStory ? 62 : 42;
  const cardW = W - cardX * 2;
  const cardH = H - cardY * 2;
  const cardR = isSpidol ? 28 : 38;

  // Hard offset shadow for Spidol OR refined elevation shadow for Kandidat/Midnight
  if (isSpidol) {
    drawRoundedRect(ctx, cardX + 14, cardY + 14, cardW, cardH, cardR);
    ctx.fillStyle = "#17171A";
    ctx.fill();
  } else {
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.36)";
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 20;
    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.fillStyle = p.passBg;
    ctx.fill();
    ctx.restore();
  }

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.fillStyle = p.passBg;
  ctx.fill();

  // Clip interior textures to card
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.clip();

  if (isSpidol) {
    // Subtle sketchbook grid + classic red notebook margin inside card
    ctx.strokeStyle = "rgba(130, 114, 92, 0.11)";
    ctx.lineWidth = 1.2;
    for (let gx = cardX; gx < cardX + cardW; gx += 44) {
      ctx.beginPath();
      ctx.moveTo(gx, cardY);
      ctx.lineTo(gx, cardY + cardH);
      ctx.stroke();
    }
    for (let gy = cardY; gy < cardY + cardH; gy += 44) {
      ctx.beginPath();
      ctx.moveTo(cardX, gy);
      ctx.lineTo(cardX + cardW, gy);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(217, 38, 38, 0.22)";
    ctx.fillRect(cardX + 54, cardY, 3, cardH);
  } else {
    // Subtle editorial concentric watermark emblem behind top hero
    ctx.strokeStyle = p.innerRule;
    ctx.lineWidth = 1.5;
    for (const r of [185, 250, 315]) {
      ctx.beginPath();
      ctx.arc(W / 2, cardY + (isStory ? 260 : 195), r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Bottom solid dark footer band inside card
  const footerH = isStory ? 118 : 88;
  const footerY = cardY + cardH - footerH;
  ctx.fillStyle = p.footerBg;
  ctx.fillRect(cardX, footerY, cardW, footerH);

  // Subtle top accent bar inside card for Kandidat
  if (isKandidat) {
    ctx.fillStyle = "#C9A14A";
    ctx.fillRect(cardX, cardY, cardW, 8);
  }

  ctx.restore();

  // Card outer stroke
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.strokeStyle = p.passBorder;
  ctx.lineWidth = isSpidol ? 5.5 : 3;
  ctx.stroke();

  // Inner subtle double frame for Kandidat / Midnight
  if (!isSpidol) {
    drawRoundedRect(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - footerH - 32, 26);
    ctx.strokeStyle = p.innerRule;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  const innerX = cardX + 52;
  const innerW = cardW - 104;
  let y = cardY + (isStory ? 56 : 40);

  // 3. TOP MASTHEAD ROW (Real CPNSbisa! Mark + Edition Stamp)
  const markSize = isStory ? 50 : 42;
  if (brandImg) {
    drawRoundedRect(ctx, innerX, y, markSize, markSize, 12);
    ctx.fillStyle = isMidnight ? "#132923" : "#0F6855";
    ctx.fill();
    drawContainedImage(ctx, brandImg, innerX + markSize / 2, y + markSize / 2, markSize * 0.78);
  } else {
    drawRoundedRect(ctx, innerX, y, markSize, markSize, 12);
    ctx.fillStyle = "#0F6855";
    ctx.fill();
  }

  ctx.textAlign = "left";
  ctx.fillStyle = p.ink;
  ctx.font = `800 ${isStory ? 30 : 26}px ${sansFont}`;
  ctx.fillText("CPNSbisa!", innerX + markSize + 14, y + (isStory ? 35 : 30));

  // Right masthead edition stamp
  const tagText = "KARTU TARGET • CASN 2026";
  ctx.font = `800 ${isStory ? 19 : 17}px ${sansFont}`;
  const tagW = ctx.measureText(tagText).width + 34;
  const tagH = isStory ? 44 : 38;
  drawRoundedRect(ctx, innerX + innerW - tagW, y + 3, tagW, tagH, 10);
  ctx.fillStyle = isSpidol ? "#FDE047" : isMidnight ? "rgba(230, 194, 110, 0.14)" : "#F1E9D6";
  ctx.fill();
  ctx.strokeStyle = isSpidol ? "#17171A" : p.gold;
  ctx.lineWidth = isSpidol ? 2.5 : 1.5;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = isSpidol ? "#17171A" : isMidnight ? p.goldBright : "#7C5A16";
  ctx.fillText(tagText, innerX + innerW - tagW / 2, y + (isStory ? 32 : 28));

  y += markSize + (isStory ? 26 : 16);

  // Thin editorial divider rule
  ctx.fillStyle = p.innerRule;
  ctx.fillRect(innerX, y, innerW, 1.5);
  y += isStory ? 36 : 22;

  // 4. HERO CENTERPIECE: OFFICIAL INSTANSI EMBLEM SEAL + EDITORIAL TITLE
  const sealR = isStory ? 66 : 50;
  const sealCy = y + sealR;

  // Outer ornamental ring
  ctx.beginPath();
  ctx.arc(W / 2, sealCy, sealR + 9, 0, Math.PI * 2);
  ctx.strokeStyle = isSpidol ? "#17171A" : p.gold;
  ctx.lineWidth = isSpidol ? 3 : 2;
  ctx.stroke();

  // White circular medallion so every colored official instansi logo pops cleanly
  ctx.save();
  if (!isSpidol) {
    ctx.shadowColor = "rgba(0,0,0,0.14)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
  }
  ctx.beginPath();
  ctx.arc(W / 2, sealCy, sealR, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(W / 2, sealCy, sealR, 0, Math.PI * 2);
  ctx.strokeStyle = isSpidol ? "#17171A" : p.accent;
  ctx.lineWidth = isSpidol ? 4 : 3;
  ctx.stroke();

  if (instansiImg) {
    drawContainedImage(ctx, instansiImg, W / 2, sealCy, sealR * 1.38);
  } else {
    ctx.textAlign = "center";
    ctx.fillStyle = "#0F6855";
    ctx.font = `800 ${Math.round(sealR * 0.56)}px ${sansFont}`;
    ctx.fillText(instansi.shortName.slice(0, 6).toUpperCase(), W / 2, sealCy + 10);
  }

  // Optional Paper-Marker tilted stamp near emblem for Spidol theme
  if (isSpidol) {
    ctx.save();
    ctx.translate(W / 2 + sealR + 132, sealCy - 4);
    ctx.rotate(-0.11);
    drawRoundedRect(ctx, -108, -28, 216, 56, 10);
    ctx.fillStyle = "#FFFDF7";
    ctx.fill();
    ctx.strokeStyle = "#15803D";
    ctx.lineWidth = 4;
    ctx.stroke();
    drawRoundedRect(ctx, -102, -22, 204, 44, 6);
    ctx.strokeStyle = "#15803D";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#15803D";
    ctx.font = `900 22px ${sansFont}`;
    ctx.fillText("SIAP NIP 2026 ✓", 0, 8);
    ctx.restore();
  }

  y = sealCy + sealR + (isStory ? 34 : 24);

  // Candidate Nameplate Eyebrow
  const cleanName = (displayName.trim() || "Pejuang NIP 2026").slice(0, 30);
  ctx.textAlign = "center";
  ctx.fillStyle = isSpidol ? "#D92626" : p.accent;
  ctx.font = `800 ${isStory ? 22 : 19}px ${sansFont}`;
  ctx.fillText(`CALON ASN  •  ${cleanName.toUpperCase()}`, W / 2, y);
  y += isStory ? 24 : 18;

  // Commanding Editorial Serif Instansi Name
  const instFontSize =
    instansi.canonicalInstansi.length > 42
      ? isStory
        ? 40
        : 33
      : instansi.canonicalInstansi.length > 28
        ? isStory
          ? 48
          : 39
        : isStory
          ? 56
          : 44;
  ctx.font = `700 ${instFontSize}px ${serifFont}`;
  const instLines = wrapLines(ctx, instansi.canonicalInstansi, innerW - 24, 2);
  const lineH = Math.round(instFontSize * 1.18);

  // Yellow highlighter swipe behind line 1 on Spidol theme
  if (isSpidol && instLines[0]) {
    const lw = Math.min(innerW - 20, ctx.measureText(instLines[0]).width + 32);
    ctx.fillStyle = "#FDE047";
    drawRoundedRect(ctx, W / 2 - lw / 2, y + 10, lw, Math.round(instFontSize * 0.92), 8);
    ctx.fill();
  }

  ctx.fillStyle = p.ink;
  instLines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, y + instFontSize + idx * lineH);
  });
  y += instLines.length * lineH + (isStory ? 24 : 16);

  // Jurusan / Formasi Pill
  const subtitleChip = jurusan.trim()
    ? `${jurusan.trim().slice(0, 42)}  •  Rank Peminat #${instansi.rank}/23`
    : `Peringkat Peminat #${instansi.rank} dari 23 Instansi BKN 2026`;
  ctx.font = `700 ${isStory ? 22 : 19}px ${sansFont}`;
  const chipW = Math.min(innerW, ctx.measureText(subtitleChip).width + 44);
  const chipH = isStory ? 46 : 40;
  drawRoundedRect(ctx, W / 2 - chipW / 2, y, chipW, chipH, 99);
  ctx.fillStyle = p.pillBg;
  ctx.fill();
  if (isSpidol) {
    ctx.strokeStyle = "#17171A";
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  ctx.fillStyle = p.pillFg;
  ctx.fillText(subtitleChip, W / 2, y + (isStory ? 31 : 27));
  y += chipH + (isStory ? 38 : 24);

  // 5. TARGET SKD 2026 HERO STAGE (Dark Forest / Obsidian / Ink Anchor + 3 Circular Ring Gauges!)
  const stageH = isStory ? 470 : 344;
  if (isSpidol) {
    drawRoundedRect(ctx, innerX + 8, y + 8, innerW, stageH, 24);
    ctx.fillStyle = "#0F6855";
    ctx.fill();
  }
  drawRoundedRect(ctx, innerX, y, innerW, stageH, 26);
  ctx.fillStyle = p.heroPanelBg;
  ctx.fill();
  ctx.strokeStyle = p.heroPanelBorder;
  ctx.lineWidth = isSpidol ? 4 : 2.5;
  ctx.stroke();

  // Stage Top Row: Giant Editorial Score Left + Status Ribbon Right
  const stPadX = 40;
  const stTopY = y + (isStory ? 44 : 32);
  ctx.textAlign = "left";
  ctx.fillStyle = p.heroSub;
  ctx.font = `800 ${isStory ? 19 : 17}px ${sansFont}`;
  ctx.fillText("TARGET SKOR SKD 2026", innerX + stPadX, stTopY);

  const scoreY = stTopY + (isStory ? 84 : 64);
  ctx.fillStyle = isSpidol ? "#FDE047" : p.goldBright;
  ctx.font = `700 ${isStory ? 92 : 70}px ${serifFont}`;
  ctx.fillText(String(totalScore), innerX + stPadX, scoreY);
  const scoreW = ctx.measureText(String(totalScore)).width;

  ctx.fillStyle = p.heroSub;
  ctx.font = `700 ${isStory ? 30 : 24}px ${sansFont}`;
  ctx.fillText("/ 550", innerX + stPadX + scoreW + 12, scoreY - 4);

  // Status badge on right side of stage header
  const badgeText = !passAllPg
    ? "BELUM LOLOS PG"
    : totalScore >= safeCutoff
      ? `ZONA AMAN 3x KUOTA`
      : `LOLOS PG • KEJAR ${safeCutoff}+`;
  ctx.font = `800 ${isStory ? 20 : 17}px ${sansFont}`;
  const bW = ctx.measureText(badgeText).width + 36;
  const bH = isStory ? 46 : 40;
  const bX = innerX + innerW - stPadX - bW;
  const bY = stTopY + (isStory ? 18 : 10);
  drawRoundedRect(ctx, bX, bY, bW, bH, 12);
  ctx.fillStyle = !passAllPg ? "#DC2626" : isSpidol ? "#D9FA4D" : p.goldBright;
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = !passAllPg ? "#FFFFFF" : "#0A1F19";
  ctx.fillText(badgeText, bX + bW / 2, bY + (isStory ? 30 : 26));

  ctx.textAlign = "right";
  ctx.fillStyle = p.heroSub;
  ctx.font = `600 ${isStory ? 18 : 15}px ${sansFont}`;
  ctx.fillText("KepmenPANRB 674/2026", innerX + innerW - stPadX, bY + bH + (isStory ? 28 : 22));

  // Subtle horizontal separator inside stage
  const divStageY = scoreY + (isStory ? 28 : 18);
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(innerX + stPadX, divStageY, innerW - stPadX * 2, 1.5);

  // 3 Sculpted Circular Arc Ring Gauges for TWK / TIU / TKP
  const gaugeRadius = isStory ? 74 : 52;
  const gaugeCy = divStageY + (isStory ? 116 : 82);
  const colStep = innerW / 3;
  const gauges = [
    { label: "TWK", value: twk, max: 150, pg: PG_TWK },
    { label: "TIU", value: tiu, max: 175, pg: PG_TIU },
    { label: "TKP", value: tkp, max: 225, pg: PG_TKP },
  ];
  gauges.forEach((g, idx) => {
    drawRingGauge(ctx, {
      cx: innerX + colStep * idx + colStep / 2,
      cy: gaugeCy,
      radius: gaugeRadius,
      strokeW: isStory ? 13 : 10,
      value: g.value,
      max: g.max,
      pg: g.pg,
      label: g.label,
      trackColor: p.ringTrack,
      fillColor: p.ringFill,
      failColor: p.ringFail,
      textColor: p.heroText,
      subColor: p.heroSub,
      sansFont,
      serifFont,
    });
  });

  y += stageH + (isStory ? 44 : 26);

  // 6. BOARDING-PASS PERFORATED TEAR-LINE & SIDE NOTCHES
  const tearY = y;
  ctx.save();
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = isSpidol ? "rgba(23,23,26,0.38)" : p.innerRule;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 34, tearY);
  ctx.lineTo(cardX + cardW - 34, tearY);
  ctx.stroke();
  ctx.restore();

  // Left & right semicircle cutout punches
  for (const nx of [cardX, cardX + cardW]) {
    ctx.beginPath();
    ctx.arc(nx, tearY, 22, 0, Math.PI * 2);
    ctx.fillStyle = p.tearNotch;
    ctx.fill();
    ctx.strokeStyle = p.passBorder;
    ctx.lineWidth = isSpidol ? 4 : 2.5;
    ctx.stroke();
  }

  y = tearY + (isStory ? 44 : 28);

  // 7. REAL BKN 2026 COMPETITION TICKER (3 Clean Editorial Columns — No Spreadsheet Boxes!)
  const ratioColor =
    ratio >= 40
      ? isMidnight
        ? "#FB7185"
        : "#B91C1C"
      : ratio >= 15
        ? isMidnight
          ? "#FBBF24"
          : "#B45309"
        : p.accent;

  const cols = [
    { label: "PELAMAR BKN", value: fmtNum(instansi.pelamar), sub: `${submitPct}% sudah submit`, color: p.ink },
    {
      label: "KUOTA INSTANSI",
      value: instansi.kuota > 0 ? fmtNum(instansi.kuota) : "-",
      sub: instansi.formasiCount > 0 ? `${fmtNum(instansi.formasiCount)} formasi` : "CASN 2026",
      color: p.ink,
    },
    {
      label: "RASIO SAINGAN",
      value: ratio > 0 ? `1 : ${fmtNum(ratio)}` : "-",
      sub: tierLabel,
      color: ratioColor,
    },
  ];

  const colW = innerW / 3;
  cols.forEach((c, idx) => {
    const cx = innerX + colW * idx + colW / 2;
    if (idx > 0) {
      ctx.fillStyle = p.innerRule;
      ctx.fillRect(innerX + colW * idx, y + 6, 1.5, isStory ? 104 : 84);
    }

    ctx.textAlign = "center";
    ctx.fillStyle = p.inkSoft;
    ctx.font = `800 ${isStory ? 18 : 16}px ${sansFont}`;
    ctx.fillText(c.label, cx, y + 20);

    ctx.fillStyle = c.color;
    ctx.font = `700 ${isStory ? 46 : 36}px ${serifFont}`;
    ctx.fillText(c.value, cx, y + (isStory ? 74 : 58));

    ctx.fillStyle = idx === 2 ? ratioColor : p.inkSoft;
    ctx.font = `700 ${isStory ? 19 : 16}px ${sansFont}`;
    ctx.fillText(c.sub, cx, y + (isStory ? 108 : 86));
  });

  y += isStory ? 148 : 108;

  // 8. EDITORIAL PULL-QUOTE MOTTO (Centered cleanly in remaining breathing room above footer)
  if (motto.trim()) {
    const availH = footerY - y - (isStory ? 24 : 12);
    if (availH >= 58) {
      ctx.textAlign = "center";
      ctx.fillStyle = p.ink;
      const mSize = isStory ? 28 : 22;
      ctx.font = `italic 600 ${mSize}px ${serifFont}`;
      const mLines = wrapLines(ctx, `“${motto.trim()}”`, innerW - 44, 2);
      const totalMH = mLines.length * Math.round(mSize * 1.35);
      const startMY = y + Math.max(24, (availH - totalMH) / 2 + mSize * 0.72);
      mLines.forEach((line, idx) => {
        ctx.fillText(line, W / 2, startMY + idx * Math.round(mSize * 1.35));
      });
    }
  }

  // 9. FOOTER BAR (Minimalist Boarding-Pass Barcode Accent + URL + Official Source)
  const barX = innerX;
  const barY = footerY + (isStory ? 34 : 22);
  const barH = isStory ? 50 : 42;
  const barWidths = [4, 2, 6, 2, 3, 5, 2, 4, 2, 6, 3, 2, 5, 2, 4, 3, 2, 5];
  let curBx = barX;
  ctx.fillStyle = isSpidol ? "rgba(253, 224, 71, 0.75)" : "rgba(255, 255, 255, 0.34)";
  for (const bw of barWidths) {
    ctx.fillRect(curBx, barY, bw, barH);
    curBx += bw + 4;
  }

  ctx.textAlign = "right";
  ctx.fillStyle = p.footerText;
  ctx.font = `800 ${isStory ? 26 : 22}px ${sansFont}`;
  ctx.fillText("cpnsbisa.com/kartu-target", innerX + innerW, footerY + (isStory ? 56 : 42));

  ctx.fillStyle = isSpidol ? "rgba(255, 253, 247, 0.75)" : "rgba(235, 243, 239, 0.74)";
  ctx.font = `600 ${isStory ? 18 : 15}px ${sansFont}`;
  ctx.fillText(
    `Data Pelamar BKN (${asOfLabel}) • Gratis tanpa login`,
    innerX + innerW,
    footerY + (isStory ? 88 : 68)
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
  const [theme, setTheme] = useState<CardTheme>("kandidat");
  const [feedback, setFeedback] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [brandImg, setBrandImg] = useState<HTMLImageElement | null>(null);
  const [instansiImg, setInstansiImg] = useState<HTMLImageElement | null>(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  const activeInstansi = useMemo(
    () =>
      instansiList.find((i) => i.canonicalInstansi === selectedName) ??
      instansiList[0],
    [instansiList, selectedName]
  );

  // Load brand emblem + webfont readiness once
  useEffect(() => {
    let active = true;
    loadImg("/logos/cpnsbisa-mark.png").then((img) => {
      if (active) setBrandImg(img);
    });
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsLoaded(true);
      });
    } else {
      setFontsLoaded(true);
    }
    return () => {
      active = false;
    };
  }, []);

  // Load real colored emblem of selected Instansi whenever instansi changes
  useEffect(() => {
    let active = true;
    const logoPath = activeInstansi ? getInstansiLogoPath(activeInstansi.canonicalInstansi) : null;
    if (!logoPath) {
      setInstansiImg(null);
      return;
    }
    loadImg(logoPath).then((img) => {
      if (active) setInstansiImg(img);
    });
    return () => {
      active = false;
    };
  }, [activeInstansi]);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !activeInstansi) return;

    const styles =
      typeof window !== "undefined" ? window.getComputedStyle(document.body) : null;
    const editorialVar = styles?.getPropertyValue("--font-editorial").trim();
    const jakartaVar = styles?.getPropertyValue("--font-jakarta").trim();
    const serifFont = editorialVar ? `${editorialVar}, Georgia, serif` : "Georgia, serif";
    const sansFont = jakartaVar
      ? `${jakartaVar}, system-ui, sans-serif`
      : "system-ui, -apple-system, sans-serif";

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
      brandImg,
      instansiImg,
      serifFont,
      sansFont,
    });
  }, [
    activeInstansi,
    asOfLabel,
    brandImg,
    displayName,
    format,
    instansiImg,
    jurusan,
    motto,
    theme,
    tiu,
    tkp,
    twk,
  ]);

  useEffect(() => {
    redraw();
  }, [redraw, fontsLoaded]);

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
    link.download = `kartu-target-cpns2026-${activeInstansi.slug}-${theme}-${format}.png`;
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

        {/* Name & Jurusan */}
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

        {/* Motto */}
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

        {/* Format & 3 Crafted Themes */}
        <div className="space-y-3">
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold block">Gaya Desain Kartu (3 Edisi)</span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "kandidat" as const, label: "Kartu Kandidat" },
                { id: "midnight" as const, label: "Midnight Gold" },
                { id: "spidol" as const, label: "Kertas Spidol" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  aria-pressed={theme === t.id}
                  className={`min-h-[44px] px-2.5 rounded-xl text-xs font-bold border transition-colors ${
                    theme === t.id
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                      : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-extrabold block">Ukuran Ekspor</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormat("story")}
                aria-pressed={format === "story"}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border transition-colors ${
                  format === "story"
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                    : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                }`}
              >
                Story 9:16 (IG / TikTok / WA)
              </button>
              <button
                type="button"
                onClick={() => setFormat("feed")}
                aria-pressed={format === "feed"}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border transition-colors ${
                  format === "feed"
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                    : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                }`}
              >
                Feed / X 4:5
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
              Memuat emblem resmi instansi &amp; grafik skor SKD langsung di browser.
            </p>
          </div>
        </div>

        <div className="flex justify-center rounded-2xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3 sm:p-4">
          <canvas
            ref={canvasRef}
            aria-label={`Pratinjau Kartu Target CPNS 2026 untuk ${activeInstansi.canonicalInstansi}`}
            className={`w-full rounded-2xl shadow-lg ${
              format === "story" ? "max-w-[360px] aspect-[9/16]" : "max-w-[400px] aspect-[4/5]"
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
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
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
