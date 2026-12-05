"use client";

import React, { useCallback, useState } from "react";
import { IconCheckCircle, IconLink } from "@/components/Icons";
import { DownloadRingIcon } from "@/components/UiMoments";
import { getInitials } from "@/lib/scoring";

export interface DuelQuestionOutcomeItem {
  number: number;
  subtestCode: string;
  myWeight: number;
  maxWeight: number;
  oppWeight: number | null;
}

export interface DuelScoreCardProps {
  roomCode: string;
  subtestLabel: string;
  questionCount: number;
  durationSec: number;
  outcome: "WIN" | "LOSS" | "DRAW" | "PENDING";
  myName: string;
  myScore: number;
  myMaxScore: number;
  myCorrectCount: number;
  myElapsedSec: number;
  oppName: string;
  oppScore: number | null;
  oppMaxScore: number | null;
  oppCorrectCount: number | null;
  oppElapsedSec: number | null;
  questionOutcomes: DuelQuestionOutcomeItem[];
  shareUrl: string;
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

function truncateText(value: string, maxLen: number): string {
  if (value.length <= maxLen) return value;
  return `${value.slice(0, maxLen - 2)}..`;
}

function renderDuelCanvas(
  props: DuelScoreCardProps,
  format: "story" | "feed"
): HTMLCanvasElement {
  const isStory = format === "story";
  const W = 1080;
  const H = isStory ? 1920 : 1350;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  // Deep CPNSbisa Navy Editorial Backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#08110F");
  bg.addColorStop(0.48, "#0A1A17");
  bg.addColorStop(1, "#050B09");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Focal Accent Radial Spotlight
  const glowColor =
    props.outcome === "WIN"
      ? "rgba(16, 185, 129, 0.32)"
      : props.outcome === "LOSS"
        ? "rgba(239, 68, 68, 0.28)"
        : "rgba(15, 106, 87, 0.32)";
  const glow = ctx.createRadialGradient(W / 2, isStory ? 440 : 350, 40, W / 2, isStory ? 440 : 350, 620);
  glow.addColorStop(0, glowColor);
  glow.addColorStop(1, "rgba(6, 10, 21, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Header Row
  const padX = 68;
  const topY = isStory ? 96 : 64;

  drawRoundedRect(ctx, padX, topY, 370, 64, 32);
  ctx.fillStyle = "rgba(255,255,255,0.09)";
  ctx.fill();
  ctx.strokeStyle = "rgba(94, 234, 212,0.55)";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#5EEAD4";
  ctx.font = "900 30px system-ui, -apple-system, sans-serif";
  ctx.fillText("CPNSbisa!", padX + 28, topY + 43);
  ctx.fillStyle = "#DDE6E0";
  ctx.font = "800 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("DUEL 1V1", padX + 204, topY + 42);

  // Room Code Pill
  drawRoundedRect(ctx, W - padX - 280, topY, 280, 64, 32);
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = "#F8FAF9";
  ctx.font = "800 22px system-ui, -apple-system, sans-serif";
  ctx.fillText(`ROOM ${props.roomCode}`, W - padX - 140, topY + 41);

  // Hero Outcome Banner
  const cardTop = topY + (isStory ? 104 : 88);
  const heroH = isStory ? 650 : 540;
  const heroBorder =
    props.outcome === "WIN"
      ? "#34D399"
      : props.outcome === "LOSS"
        ? "#F87171"
        : "#5EEAD4";

  drawRoundedRect(ctx, padX, cardTop, W - padX * 2, heroH, 40);
  ctx.fillStyle = "#0A1A17";
  ctx.fill();
  ctx.strokeStyle = heroBorder;
  ctx.lineWidth = 4;
  ctx.stroke();

  const statusText =
    props.outcome === "WIN"
      ? "PEMENANG DUEL 1V1!"
      : props.outcome === "DRAW"
        ? "HASIL SERI SAMA KUAT!"
        : props.outcome === "LOSS"
          ? "KALAH TIPIS • SIAP REMATCH!"
          : "SKOR DUEL 1V1";
  const statusBg =
    props.outcome === "WIN"
      ? "#5EEAD4"
      : props.outcome === "LOSS"
        ? "#FEE2E2"
        : "#E6F4F0";
  const statusFg =
    props.outcome === "WIN"
      ? "#08110F"
      : props.outcome === "LOSS"
        ? "#991B1B"
        : "#0A5042";

  drawRoundedRect(ctx, 180, cardTop + 36, W - 360, 60, 30);
  ctx.fillStyle = statusBg;
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = statusFg;
  ctx.font = "900 27px system-ui, -apple-system, sans-serif";
  ctx.fillText(statusText, W / 2, cardTop + 76);

  ctx.fillStyle = "#C3D2C8";
  ctx.font = "700 26px system-ui, -apple-system, sans-serif";
  ctx.fillText(
    `${props.subtestLabel}  •  ${props.questionCount} Soal  •  ${Math.round(props.durationSec / 60)} Menit`,
    W / 2,
    cardTop + 142
  );

  // Side-by-Side VS Boxes
  const vsTop = cardTop + (isStory ? 182 : 168);
  const vsBoxH = isStory ? 390 : 326;
  const colW = 414;
  const leftX = padX + 32;
  const rightX = W - padX - 32 - colW;

  const oppScoreDisplay = props.oppScore ?? 0;
  const oppMaxDisplay = props.oppMaxScore ?? props.myMaxScore;
  const myWinsBar = props.myScore >= oppScoreDisplay;

  const players = [
    {
      x: leftX,
      tag: "KAMU",
      name: props.myName,
      score: props.myScore,
      maxScore: props.myMaxScore,
      correct: props.myCorrectCount,
      elapsed: props.myElapsedSec,
      isWinner: props.outcome === "WIN" || (props.outcome === "DRAW" && myWinsBar),
      accent: "#117560",
    },
    {
      x: rightX,
      tag: "LAWAN",
      name: props.oppName,
      score: oppScoreDisplay,
      maxScore: oppMaxDisplay,
      correct: props.oppCorrectCount ?? 0,
      elapsed: props.oppElapsedSec ?? 0,
      isWinner: props.outcome === "LOSS",
      accent: "#E11D48",
    },
  ];

  for (const p of players) {
    drawRoundedRect(ctx, p.x, vsTop, colW, vsBoxH, 28);
    ctx.fillStyle = p.isWinner ? "rgba(16, 185, 129, 0.14)" : "rgba(255,255,255,0.06)";
    ctx.fill();
    ctx.strokeStyle = p.isWinner ? "#34D399" : "rgba(255,255,255,0.16)";
    ctx.lineWidth = p.isWinner ? 3.5 : 2;
    ctx.stroke();

    // Avatar Initial Circle
    const avCx = p.x + colW / 2;
    const avCy = vsTop + (isStory ? 62 : 52);
    ctx.beginPath();
    ctx.arc(avCx, avCy, isStory ? 34 : 28, 0, Math.PI * 2);
    ctx.fillStyle = p.accent;
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `900 ${isStory ? 26 : 22}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(getInitials(p.name), avCx, avCy + (isStory ? 9 : 8));

    // Tag pill
    ctx.fillStyle = p.isWinner ? "#5EEAD4" : "#95ADA5";
    ctx.font = "800 20px system-ui, -apple-system, sans-serif";
    ctx.fillText(p.isWinner && props.outcome !== "DRAW" ? `${p.tag} • JUARA` : p.tag, avCx, avCy + (isStory ? 56 : 48));

    // Name
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 28px system-ui, -apple-system, sans-serif";
    ctx.fillText(truncateText(p.name, 18), avCx, avCy + (isStory ? 96 : 84));

    // Score Number
    ctx.fillStyle = p.isWinner ? "#5EEAD4" : "#F8FAF9";
    ctx.font = `900 ${isStory ? 112 : 90}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(String(p.score), avCx, vsTop + (isStory ? 286 : 236));

    // Sub-stats
    ctx.fillStyle = "#C3D2C8";
    ctx.font = "700 22px system-ui, -apple-system, sans-serif";
    ctx.fillText(
      `/${p.maxScore}  •  Benar ${p.correct}/${props.questionCount}`,
      avCx,
      vsTop + (isStory ? 330 : 274)
    );
    ctx.fillStyle = "#95ADA5";
    ctx.font = "700 20px system-ui, -apple-system, sans-serif";
    ctx.fillText(`Waktu ${p.elapsed} detik`, avCx, vsTop + (isStory ? 364 : 304));
  }

  // Center VS Emblem
  const vsCy = vsTop + vsBoxH / 2;
  ctx.beginPath();
  ctx.arc(W / 2, vsCy, 34, 0, Math.PI * 2);
  ctx.fillStyle = "#0a1f1b";
  ctx.fill();
  ctx.strokeStyle = "#5EEAD4";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#5EEAD4";
  ctx.font = "900 26px system-ui, -apple-system, sans-serif";
  ctx.fillText("VS", W / 2, vsCy + 9);

  // Head-to-Head Comparison Metrics Box
  const compTop = cardTop + heroH + (isStory ? 44 : 30);
  const compH = isStory ? 268 : 226;

  drawRoundedRect(ctx, padX, compTop, W - padX * 2, compH, 32);
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 2;
  ctx.stroke();

  const scoreDiff = Math.abs(props.myScore - oppScoreDisplay);
  const timeDiff = Math.abs(props.myElapsedSec - (props.oppElapsedSec ?? props.myElapsedSec));
  const summaryLine =
    props.outcome === "WIN"
      ? scoreDiff > 0
        ? `Unggul +${scoreDiff} poin${props.myElapsedSec < (props.oppElapsedSec ?? 9999) ? ` & ${timeDiff}d lebih cepat!` : " atas lawan!"}`
        : `Skor sama, menang lebih cepat ${timeDiff} detik!`
      : props.outcome === "LOSS"
        ? scoreDiff > 0
          ? `Selisih tipis ${scoreDiff} poin saja. Saatnya balas!`
          : `Skor sama, cuma kalah ${timeDiff} detik lebih lambat!`
        : "Skor & kecepatan imbang sempurna!";

  ctx.textAlign = "left";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "800 30px system-ui, -apple-system, sans-serif";
  ctx.fillText("Perbandingan Performa", padX + 34, compTop + 54);

  ctx.fillStyle = "#5EEAD4";
  ctx.font = "700 24px system-ui, -apple-system, sans-serif";
  ctx.fillText(summaryLine, padX + 34, compTop + 94);

  // Dual Progress Comparison Bar (Akurasi Skor)
  const barX = padX + 34;
  const barW = W - (padX + 34) * 2;
  const barY = compTop + (isStory ? 136 : 122);
  const myPct = Math.round((props.myScore / Math.max(1, props.myMaxScore)) * 100);
  const oppPct = Math.round((oppScoreDisplay / Math.max(1, oppMaxDisplay)) * 100);

  ctx.fillStyle = "#5EEAD4";
  ctx.font = "700 22px system-ui, -apple-system, sans-serif";
  ctx.fillText(`Kamu: ${myPct}%`, barX, barY);
  ctx.textAlign = "right";
  ctx.fillStyle = "#FDA4AF";
  ctx.fillText(`Lawan: ${oppPct}%`, barX + barW, barY);

  const trackY = barY + 18;
  drawRoundedRect(ctx, barX, trackY, barW, 24, 12);
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fill();

  const halfW = (barW - 16) / 2;
  // Left bar (Kamu)
  const myFillW = Math.max(12, Math.round(halfW * (myPct / 100)));
  drawRoundedRect(ctx, barX, trackY, myFillW, 24, 12);
  ctx.fillStyle = "#3B82F6";
  ctx.fill();
  // Right bar (Lawan)
  const oppFillW = Math.max(12, Math.round(halfW * (oppPct / 100)));
  drawRoundedRect(ctx, barX + halfW + 16, trackY, oppFillW, 24, 12);
  ctx.fillStyle = "#F43F5E";
  ctx.fill();

  // Bottom insight line inside comparison box
  ctx.textAlign = "center";
  ctx.fillStyle = "#95ADA5";
  ctx.font = "700 21px system-ui, -apple-system, sans-serif";
  ctx.fillText(
    `Kecepatan: Kamu ${props.myElapsedSec} detik  •  Lawan ${props.oppElapsedSec ?? "--"} detik`,
    W / 2,
    compTop + compH - 28
  );

  // Story 9:16 extra section: Visual Grid of Questions 1..N
  if (isStory && props.questionOutcomes.length > 0) {
    const qTop = compTop + compH + 44;
    ctx.textAlign = "left";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 30px system-ui, -apple-system, sans-serif";
    ctx.fillText(`Jejak Jawaban (${props.questionOutcomes.length} Soal)`, padX, qTop + 34);

    const items = props.questionOutcomes.slice(0, 15);
    const cols = 5;
    const gap = 16;
    const cellW = Math.floor((W - padX * 2 - gap * (cols - 1)) / cols);
    const cellH = 88;
    const gridStartY = qTop + 62;

    items.forEach((item, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const cx = padX + c * (cellW + gap);
      const cy = gridStartY + r * (cellH + 16);
      const fullRight = item.myWeight >= item.maxWeight;
      const partial = !fullRight && item.myWeight > 0;

      drawRoundedRect(ctx, cx, cy, cellW, cellH, 18);
      ctx.fillStyle = fullRight
        ? "rgba(16, 185, 129, 0.2)"
        : partial
          ? "rgba(245, 158, 11, 0.22)"
          : "rgba(239, 68, 68, 0.2)";
      ctx.fill();
      ctx.strokeStyle = fullRight ? "#34D399" : partial ? "#FBBF24" : "#F87171";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 22px system-ui, -apple-system, sans-serif";
      ctx.fillText(`#${item.number} ${item.subtestCode}`, cx + cellW / 2, cy + 36);

      ctx.fillStyle = fullRight ? "#6EE7B7" : partial ? "#FDE68A" : "#FCA5A5";
      ctx.font = "800 20px system-ui, -apple-system, sans-serif";
      ctx.fillText(`+${item.myWeight}`, cx + cellW / 2, cy + 68);
    });

    const rowsUsed = Math.ceil(items.length / cols);
    const gridBottomY = gridStartY + rowsUsed * (cellH + 16);
    const storyCtaY = H - 236;
    if (storyCtaY - gridBottomY >= 150) {
      const midStripY = gridBottomY + Math.floor((storyCtaY - gridBottomY - 108) / 2);
      drawRoundedRect(ctx, padX, midStripY, W - padX * 2, 108, 24);
      ctx.fillStyle = "rgba(15, 106, 87, 0.16)";
      ctx.fill();
      ctx.strokeStyle = "rgba(94, 234, 212, 0.45)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 24px system-ui, -apple-system, sans-serif";
      ctx.fillText("Tantang teman via link room tanpa batas & gratis!", W / 2, midStripY + 44);
      ctx.fillStyle = "#5EEAD4";
      ctx.font = "700 21px system-ui, -apple-system, sans-serif";
      ctx.fillText("TWK  •  TIU  •  TKP  •  SKB  •  5 / 10 / 15 Soal", W / 2, midStripY + 80);
    }
  }

  // Viral Footer CTA Bar
  const ctaH = isStory ? 168 : 138;
  const ctaY = H - (isStory ? 236 : 186);

  drawRoundedRect(ctx, padX, ctaY, W - padX * 2, ctaH, 32);
  ctx.fillStyle = "#5EEAD4";
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#08110F";
  ctx.font = `800 ${isStory ? 30 : 27}px system-ui, -apple-system, sans-serif`;
  ctx.fillText("Berani duel cepat CPNS 1v1 lawan aku?", W / 2, ctaY + (isStory ? 60 : 52));

  ctx.fillStyle = "#117560";
  ctx.font = `900 ${isStory ? 44 : 38}px system-ui, -apple-system, sans-serif`;
  ctx.fillText("cpnsbisa.web.id/duel", W / 2, ctaY + (isStory ? 122 : 104));

  return canvas;
}

export function DuelScoreCardExporter(props: DuelScoreCardProps) {
  const [busyMode, setBusyMode] = useState<"share" | "story" | "feed" | null>(null);
  const [doneMode, setDoneMode] = useState<"story" | "feed" | null>(null);
  const [previewFormat, setPreviewFormat] = useState<"feed" | "story">("feed");
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string>("");

  const buildShareText = useCallback(() => {
    const opp = props.oppScore !== null ? ` vs ${props.oppName} (${props.oppScore})` : "";
    return `Hasil Duel 1v1 CPNSbisa! (${props.subtestLabel}, ${props.questionCount} soal): ${props.myName} (${props.myScore}/${props.myMaxScore})${opp}. Berani adu cepat? Buka https://cpnsbisa.web.id/duel`;
  }, [props]);

  const generatePreview = useCallback(
    (fmt: "feed" | "story") => {
      const canvas = renderDuelCanvas(props, fmt);
      setPreviewFormat(fmt);
      setPreviewDataUrl(canvas.toDataURL("image/png"));
    },
    [props]
  );

  async function handleSharePng() {
    setBusyMode("share");
    setFeedback("");
    try {
      const canvas = renderDuelCanvas(props, "feed");
      const dataUrl = canvas.toDataURL("image/png");
      setPreviewFormat("feed");
      setPreviewDataUrl(dataUrl);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (!blob) return;

      const file = new File([blob], `duel-cpnsbisa-${props.roomCode}.png`, {
        type: "image/png",
      });
      const shareText = buildShareText();

      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            title: `Hasil Duel CPNSbisa! Room ${props.roomCode}`,
            text: shareText,
            files: [file],
          });
          setFeedback("Kartu PNG berhasil dibagikan!");
          return;
        } catch (err) {
          if (err instanceof DOMException && err.name === "AbortError") {
            return;
          }
        }
      }

      // Desktop fallback: download PNG immediately + copy share caption to clipboard
      const link = document.createElement("a");
      link.download = `duel-cpnsbisa-${props.roomCode}.png`;
      link.href = dataUrl;
      link.click();

      try {
        await navigator.clipboard.writeText(shareText);
        setFeedback("PNG diunduh & teks tantangan disalin! Tinggal kirim gambarnya ke WA/IG.");
      } catch {
        setFeedback("Kartu PNG berhasil diunduh! Siap dikirim ke WA, IG Story, atau Discord.");
      }
    } finally {
      setBusyMode(null);
    }
  }

  function handleDownload(fmt: "story" | "feed") {
    setBusyMode(fmt);
    setFeedback("");
    try {
      const canvas = renderDuelCanvas(props, fmt);
      const url = canvas.toDataURL("image/png");
      setPreviewFormat(fmt);
      setPreviewDataUrl(url);

      const link = document.createElement("a");
      link.download = `duel-${fmt}-cpnsbisa-${props.roomCode}.png`;
      link.href = url;
      link.click();
      setDoneMode(fmt);
      setTimeout(() => setDoneMode((curr) => (curr === fmt ? null : curr)), 2000);
      setFeedback(
        fmt === "story"
          ? "Kartu Story 9:16 (PNG) terunduh!"
          : "Kartu Feed 4:5 (PNG) terunduh!"
      );
    } finally {
      setBusyMode(null);
    }
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleSharePng}
          disabled={busyMode !== null}
          className="col-span-2 sm:col-span-1 w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-4 rounded-xl bg-[#5EEAD4] hover:bg-[#2DD4BF] disabled:opacity-60 text-[#0d1f1b] text-xs sm:text-sm font-extrabold transition-colors"
        >
          <IconLink className="w-4 h-4 shrink-0" />
          <span>{busyMode === "share" ? "Membuat Gambar..." : "Bagikan Hasil (PNG)"}</span>
        </button>

        <button
          type="button"
          onClick={() => handleDownload("story")}
          disabled={busyMode !== null}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-60 text-white text-xs sm:text-sm font-bold transition-colors"
        >
          <DownloadRingIcon
            state={busyMode === "story" ? "loading" : doneMode === "story" ? "done" : "idle"}
            className={`w-4 h-4 shrink-0 ${doneMode === "story" ? "text-[#5EEAD4]" : ""}`}
          />
          <span>{doneMode === "story" ? "Story Terunduh" : "Story 9:16"}</span>
        </button>

        <button
          type="button"
          onClick={() => handleDownload("feed")}
          disabled={busyMode !== null}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-60 text-white text-xs sm:text-sm font-bold transition-colors"
        >
          <DownloadRingIcon
            state={busyMode === "feed" ? "loading" : doneMode === "feed" ? "done" : "idle"}
            className={`w-4 h-4 shrink-0 ${doneMode === "feed" ? "text-[#5EEAD4]" : ""}`}
          />
          <span>{doneMode === "feed" ? "Kartu Terunduh" : "Kartu 4:5"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (previewDataUrl) {
              setPreviewDataUrl(null);
            } else {
              generatePreview(previewFormat);
            }
          }}
          className="col-span-2 sm:col-span-1 w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-white/25 hover:bg-white/10 text-white text-xs font-bold transition-colors"
        >
          {previewDataUrl ? "Tutup Preview PNG" : "Lihat Preview PNG"}
        </button>
      </div>

      {feedback && (
        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5EEAD4]">
          <IconCheckCircle className="w-4 h-4 shrink-0" />
          <span>{feedback}</span>
        </p>
      )}

      {previewDataUrl && (
        <div className="pt-2 space-y-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => generatePreview("feed")}
              className={`min-h-[44px] px-3.5 rounded-lg text-xs font-extrabold ${
                previewFormat === "feed"
                  ? "bg-[#5EEAD4] text-[#0d1f1b]"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              Format 4:5 (WA / Feed)
            </button>
            <button
              type="button"
              onClick={() => generatePreview("story")}
              className={`min-h-[44px] px-3.5 rounded-lg text-xs font-extrabold ${
                previewFormat === "story"
                  ? "bg-[#5EEAD4] text-[#0d1f1b]"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              Format 9:16 (Story / TikTok)
            </button>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/20 bg-black/30 inline-block max-w-xs sm:max-w-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewDataUrl}
              width={1080}
              height={previewFormat === "story" ? 1920 : 1350}
              alt={`Kartu Hasil Duel CPNSbisa Room ${props.roomCode}`}
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}
    </div>
  );
}
