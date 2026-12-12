"use client";

import React, { useState } from "react";
import { CopyMorphIcon, DownloadRingIcon } from "@/components/UiMoments";

interface SubtestBreakdownItem {
  code: string;
  score: number;
  maxScore: number;
  passingGrade: number;
  passed: boolean;
}

interface ScoreCardExporterProps {
  userName: string;
  packageTitle: string;
  attemptNumber: number;
  totalScore: number;
  maxTotal: number;
  isPassed: boolean;
  submittedDateLabel: string;
  subtests: SubtestBreakdownItem[];
  strictMode?: boolean;
  isProctorVerified?: boolean;
  violationCount?: number;
  durationLabel?: string;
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

export function ScoreCardExporter({
  userName,
  packageTitle,
  attemptNumber,
  totalScore,
  maxTotal,
  isPassed,
  submittedDateLabel,
  subtests,
  strictMode = false,
  isProctorVerified = false,
  violationCount = 0,
  durationLabel,
}: ScoreCardExporterProps) {
  const [downloadingFormat, setDownloadingFormat] = useState<"story" | "feed" | null>(null);
  const [doneFormat, setDoneFormat] = useState<"story" | "feed" | null>(null);
  const [copied, setCopied] = useState(false);

  function handleDownloadStory9x16() {
    setDownloadingFormat("story");
    try {
      const W = 1080;
      const H = 1920;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Deep editorial dark gradient background (IG Story / TikTok 9:16)
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#08110F");
      bg.addColorStop(0.45, "#0A1A17");
      bg.addColorStop(1, "#050B09");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle background grid
      ctx.strokeStyle = "rgba(148,163,184,0.06)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 60) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = 0; gy < H; gy += 60) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      // Soft top accent glow
      const glow = ctx.createRadialGradient(W / 2, 380, 40, W / 2, 380, 580);
      glow.addColorStop(0, isPassed ? "rgba(16, 185, 129, 0.34)" : "rgba(15, 106, 87, 0.36)");
      glow.addColorStop(1, "rgba(6, 10, 21, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, 1000);

      // Top Brand Pill
      drawRoundedRect(ctx, 72, 104, 326, 68, 34);
      ctx.fillStyle = "rgba(255,255,255,0.09)";
      ctx.fill();
      ctx.strokeStyle = "rgba(94, 234, 212,0.5)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.textAlign = "left";
      ctx.fillStyle = "#5EEAD4";
      ctx.font = "900 32px system-ui, -apple-system, sans-serif";
      ctx.fillText("CPNSbisa!", 106, 149);
      ctx.fillStyle = "#C3D2C8";
      ctx.font = "700 22px system-ui, -apple-system, sans-serif";
      ctx.fillText("CAT 2026", 274, 147);

      // Date Pill
      drawRoundedRect(ctx, W - 310, 112, 238, 54, 27);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fill();
      ctx.textAlign = "center";
      ctx.fillStyle = "#DDE6E0";
      ctx.font = "700 24px system-ui, -apple-system, sans-serif";
      ctx.fillText(submittedDateLabel, W - 191, 147);

      // Main Score Card
      const heroH = strictMode ? 620 : 560;
      drawRoundedRect(ctx, 72, 220, W - 144, heroH, 44);
      ctx.fillStyle = "#0A1A17";
      ctx.fill();
      ctx.strokeStyle = isPassed ? "#34D399" : "#F87171";
      ctx.lineWidth = 4;
      ctx.stroke();

      // Status Pill centered
      const statusText = isPassed ? "✓ LULUS AMBANG BATAS (PG)" : "BELUM MEMENUHI PG";
      drawRoundedRect(ctx, 210, 270, W - 420, 62, 31);
      ctx.fillStyle = isPassed ? "#5EEAD4" : "#FEE2E2";
      ctx.fill();
      ctx.textAlign = "center";
      ctx.fillStyle = isPassed ? "#08110F" : "#B91C1C";
      ctx.font = "900 28px system-ui, -apple-system, sans-serif";
      ctx.fillText(statusText, W / 2, 311);

      let yOffset = 0;
      if (strictMode) {
        drawRoundedRect(ctx, 176, 352, W - 352, 56, 28);
        ctx.fillStyle = isProctorVerified
          ? "rgba(16, 185, 129, 0.22)"
          : "rgba(244, 63, 94, 0.22)";
        ctx.fill();
        ctx.strokeStyle = isProctorVerified ? "#34D399" : "#FB7185";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = isProctorVerified ? "#6EE7B7" : "#FDA4AF";
        ctx.font = "800 22px system-ui, -apple-system, sans-serif";
        ctx.fillText(
          isProctorVerified
            ? "TERVERIFIKASI MODE KETAT BKN • 0 PELANGGARAN"
            : `MODE KETAT BKN • ${violationCount} PELANGGARAN`,
          W / 2,
          388
        );
        yOffset = 62;
      }

      // Package Title & Participant
      ctx.fillStyle = "#95ADA5";
      ctx.font = "700 28px system-ui, -apple-system, sans-serif";
      const safeName = userName.length > 26 ? userName.slice(0, 24) + "..." : userName;
      ctx.fillText(
        `${safeName} • Percobaan #${attemptNumber}${isProctorVerified ? " • Mode Ketat Terverifikasi" : ""}`,
        W / 2,
        406 + yOffset
      );

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 36px system-ui, -apple-system, sans-serif";
      const shortTitle =
        packageTitle.length > 38 ? packageTitle.slice(0, 35) + "..." : packageTitle;
      ctx.fillText(shortTitle, W / 2, 460 + yOffset);

      // Giant Score Number
      ctx.fillStyle = "#5EEAD4";
      ctx.font = "900 184px system-ui, -apple-system, sans-serif";
      ctx.fillText(String(totalScore), W / 2, 656 + yOffset);

      ctx.fillStyle = "#C3D2C8";
      ctx.font = "700 34px system-ui, -apple-system, sans-serif";
      ctx.fillText(`dari maksimal ${maxTotal} poin`, W / 2, 720 + yOffset);

      // Subtest Breakdown Header
      const subHeaderY = strictMode ? 918 : 872;
      ctx.textAlign = "left";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 34px system-ui, -apple-system, sans-serif";
      ctx.fillText("Rincian Skor per Subtes", 78, subHeaderY);

      const startY = subHeaderY + 38;
      const rowH = strictMode && subtests.length <= 3 ? 148 : 136;
      subtests.slice(0, 4).forEach((s, idx) => {
        const y = startY + idx * (rowH + 22);
        drawRoundedRect(ctx, 72, y, W - 144, rowH, 28);
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fill();
        ctx.strokeStyle = s.passed ? "rgba(52,211,153,0.45)" : "rgba(248,113,113,0.45)";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "900 36px system-ui, -apple-system, sans-serif";
        ctx.fillText(s.code, 110, y + 58);

        ctx.fillStyle = s.passed ? "#6EE7B7" : "#FDA4AF";
        ctx.font = "700 24px system-ui, -apple-system, sans-serif";
        ctx.fillText(
          `${s.passed ? "✓ Lulus PG" : "✕ Di bawah PG"} (Min. ${s.passingGrade})`,
          224,
          y + 56
        );

        ctx.textAlign = "right";
        ctx.fillStyle = "#5EEAD4";
        ctx.font = "900 40px system-ui, -apple-system, sans-serif";
        ctx.fillText(`${s.score} / ${s.maxScore}`, W - 110, y + 58);

        const barX = 110;
        const barY = y + 88;
        const barW = W - 220;
        const barH = 26;
        drawRoundedRect(ctx, barX, barY, barW, barH, 13);
        ctx.fillStyle = "rgba(255,255,255,0.12)";
        ctx.fill();

        const pct = Math.max(0.05, Math.min(1, s.score / Math.max(1, s.maxScore)));
        drawRoundedRect(ctx, barX, barY, barW * pct, barH, 13);
        ctx.fillStyle = s.passed ? "#34D399" : "#F43F5E";
        ctx.fill();
      });

      // Integrity summary bar for Strict Mode
      if (strictMode) {
        drawRoundedRect(ctx, 72, 1492, W - 144, 92, 24);
        ctx.fillStyle = "rgba(15, 106, 87, 0.2)";
        ctx.fill();
        ctx.strokeStyle = "rgba(94, 234, 212, 0.45)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.fillStyle = "#DDE6E0";
        ctx.font = "700 24px system-ui, -apple-system, sans-serif";
        ctx.fillText(
          `Durasi: ${durationLabel || "Selesai"}   •   ${isProctorVerified ? "Mode Ketat Terverifikasi" : "Mode Ketat"}   •   ${violationCount} Pelanggaran`,
          W / 2,
          1546
        );
      }

      // Bottom Viral CTA Strip
      const ctaY = H - 280;
      drawRoundedRect(ctx, 72, ctaY, W - 144, 152, 34);
      ctx.fillStyle = "#5EEAD4";
      ctx.fill();

      ctx.textAlign = "center";
      ctx.fillStyle = "#08110F";
      ctx.font = "800 30px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        strictMode
          ? "Berani adu skor di Mode Ujian Ketat BKN?"
          : "Berani adu skor tryout SKD CPNS 2026?",
        W / 2,
        ctaY + 58
      );
      ctx.font = "900 44px system-ui, -apple-system, sans-serif";
      ctx.fillStyle = "#117560";
      ctx.fillText("cpnsbisa.com", W / 2, ctaY + 118);

      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `story-skor-cpnsbisa-${totalScore}.png`;
      link.href = url;
      link.click();
      setDoneFormat("story");
      setTimeout(() => setDoneFormat((curr) => (curr === "story" ? null : curr)), 2000);
    } finally {
      setDownloadingFormat(null);
    }
  }

  function handleDownloadFeed4x5() {
    setDownloadingFormat("feed");
    try {
      const W = 1080;
      const H = 1350;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#ECF8F4");
      bg.addColorStop(0.55, "#D8EFE7");
      bg.addColorStop(1, "#CBEAE0");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 44);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();

      drawRoundedRect(ctx, 100, 106, 72, 72, 20);
      ctx.fillStyle = "#0a1f1b";
      ctx.fill();
      ctx.fillStyle = "#5EEAD4";
      ctx.font = "900 34px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("C!", 136, 154);

      ctx.textAlign = "left";
      ctx.fillStyle = "#0d1f1b";
      ctx.font = "900 40px system-ui, -apple-system, sans-serif";
      ctx.fillText("CPNSbisa!", 192, 146);
      ctx.fillStyle = "#49605a";
      ctx.font = "600 22px system-ui, -apple-system, sans-serif";
      ctx.fillText("Kartu Hasil Simulasi CAT Resmi", 192, 176);

      drawRoundedRect(ctx, W - 330, 114, 230, 52, 26);
      ctx.fillStyle = "#E6F4F0";
      ctx.fill();
      ctx.fillStyle = "#117560";
      ctx.font = "700 22px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(submittedDateLabel, W - 215, 148);

      drawRoundedRect(ctx, 100, 224, W - 200, 340, 36);
      ctx.fillStyle = "#0a1f1b";
      ctx.fill();

      const statusText = isPassed ? "LULUS AMBANG BATAS (PG)" : "BELUM MEMENUHI PG";
      drawRoundedRect(ctx, 140, 264, isPassed ? 370 : 310, 48, 24);
      ctx.fillStyle = isPassed ? "#5EEAD4" : "#FEE2E2";
      ctx.fill();
      ctx.fillStyle = isPassed ? "#0d1f1b" : "#B91C1C";
      ctx.font = "800 22px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(statusText, 166, 296);

      ctx.fillStyle = "#95ADA5";
      ctx.font = "600 24px system-ui, -apple-system, sans-serif";
      ctx.fillText(`Peserta: ${userName} • Percobaan #${attemptNumber}`, 140, 358);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 32px system-ui, -apple-system, sans-serif";
      const truncatedTitle =
        packageTitle.length > 44 ? packageTitle.slice(0, 41) + "..." : packageTitle;
      ctx.fillText(truncatedTitle, 140, 404);

      ctx.fillStyle = "#5EEAD4";
      ctx.font = "900 108px system-ui, -apple-system, sans-serif";
      ctx.fillText(String(totalScore), 140, 520);

      const scoreWidth = ctx.measureText(String(totalScore)).width;
      ctx.fillStyle = "#C3D2C8";
      ctx.font = "700 38px system-ui, -apple-system, sans-serif";
      ctx.fillText(`/ ${maxTotal} Poin`, 156 + scoreWidth, 514);

      ctx.fillStyle = "#0d1f1b";
      ctx.font = "800 28px system-ui, -apple-system, sans-serif";
      ctx.fillText("Rincian Skor per Subtes", 100, 636);

      const startY = 668;
      const rowH = 128;
      subtests.slice(0, 4).forEach((s, idx) => {
        const y = startY + idx * (rowH + 18);
        drawRoundedRect(ctx, 100, y, W - 200, rowH, 24);
        ctx.fillStyle = "#E6F4F0";
        ctx.fill();

        ctx.fillStyle = "#0d1f1b";
        ctx.font = "800 30px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(s.code, 134, y + 48);

        ctx.fillStyle = s.passed ? "#15803D" : "#B91C1C";
        ctx.font = "700 22px system-ui, -apple-system, sans-serif";
        ctx.fillText(
          `${s.passed ? "Lulus PG" : "Di bawah PG"} (Min. ${s.passingGrade})`,
          230,
          y + 46
        );

        ctx.fillStyle = "#0d1f1b";
        ctx.font = "900 34px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(`${s.score} / ${s.maxScore}`, W - 134, y + 48);

        const barX = 134;
        const barY = y + 74;
        const barW = W - 268;
        const barH = 22;
        drawRoundedRect(ctx, barX, barY, barW, barH, 11);
        ctx.fillStyle = "#DDE6E0";
        ctx.fill();

        const fillPct = Math.max(0.05, Math.min(1, s.score / Math.max(1, s.maxScore)));
        drawRoundedRect(ctx, barX, barY, barW * fillPct, barH, 11);
        ctx.fillStyle = s.passed ? "#117560" : "#DC2626";
        ctx.fill();
      });

      drawRoundedRect(ctx, 100, H - 196, W - 200, 96, 28);
      ctx.fillStyle = "#5EEAD4";
      ctx.fill();

      ctx.textAlign = "left";
      ctx.fillStyle = "#0d1f1b";
      ctx.font = "800 26px system-ui, -apple-system, sans-serif";
      ctx.fillText("Uji skormu gratis sekarang di:", 138, H - 154);
      ctx.font = "900 30px system-ui, -apple-system, sans-serif";
      ctx.fillStyle = "#117560";
      ctx.fillText("https://cpnsbisa.com", 138, H - 118);

      ctx.textAlign = "right";
      ctx.fillStyle = "#0a1f1b";
      ctx.font = "800 24px system-ui, -apple-system, sans-serif";
      ctx.fillText("TWK • TIU • TKP • SKB", W - 138, H - 138);

      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `skor-cpnsbisa-${totalScore}.png`;
      link.href = url;
      link.click();
      setDoneFormat("feed");
      setTimeout(() => setDoneFormat((curr) => (curr === "feed" ? null : curr)), 2000);
    } finally {
      setDownloadingFormat(null);
    }
  }

  async function handleCopySummary() {
    const lines = [
      `Hasil Simulasi CAT CPNSbisa!`,
      `Paket: ${packageTitle}`,
      `Total Skor: ${totalScore} / ${maxTotal} (${isPassed ? "LULUS PG" : "Belum Lulus PG"})`,
      ...subtests.map(
        (s) => `- ${s.code}: ${s.score}/${s.maxScore} (PG ${s.passingGrade}, ${s.passed ? "Lulus" : "Belum"})`
      ),
      ``,
      `Coba latihan CAT CPNS gratis di https://cpnsbisa.com`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  }

  return (
    <div className="contents">
      <button
        type="button"
        onClick={handleDownloadStory9x16}
        disabled={downloadingFormat !== null}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl sm:rounded-lg bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-xs sm:text-sm font-extrabold transition-colors"
      >
        <DownloadRingIcon
          state={
            downloadingFormat === "story"
              ? "loading"
              : doneFormat === "story"
                ? "done"
                : "idle"
          }
          className="w-4 h-4 shrink-0"
        />
        <span>
          {downloadingFormat === "story"
            ? "Membuat Story..."
            : doneFormat === "story"
              ? "Story Terunduh"
              : "Story 9:16 (PNG)"}
        </span>
      </button>
      <button
        type="button"
        onClick={handleDownloadFeed4x5}
        disabled={downloadingFormat !== null}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl sm:rounded-lg bg-[#0a1f1b] hover:bg-[#182723] text-white text-xs sm:text-sm font-bold transition-colors"
      >
        <DownloadRingIcon
          state={
            downloadingFormat === "feed"
              ? "loading"
              : doneFormat === "feed"
                ? "done"
                : "idle"
          }
          className={`w-4 h-4 shrink-0 ${doneFormat === "feed" ? "text-[#4ADE80]" : ""}`}
        />
        <span>
          {downloadingFormat === "feed"
            ? "Membuat Kartu..."
            : doneFormat === "feed"
              ? "Kartu Terunduh"
              : "Kartu 4:5 (PNG)"}
        </span>
      </button>
      <button
        type="button"
        onClick={handleCopySummary}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl sm:rounded-lg border border-[#DDE6E0] dark:border-[#223630] bg-white dark:bg-[#182723] text-[#0D1F1B] dark:text-slate-100 hover:border-[#117560] text-xs sm:text-sm font-semibold transition-colors"
      >
        <CopyMorphIcon
          copied={copied}
          className={`w-4 h-4 ${copied ? "text-[#15803D] dark:text-[#4ADE80]" : ""}`}
        />
        <span>{copied ? "Tersalin" : "Salin Teks WA"}</span>
      </button>
    </div>
  );
}
