"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  evaluateTmsAudit,
  TMS_AUDIT_CHECKS,
  type TmsAnswerState,
} from "@/lib/cek-tms-audit";

const STORAGE_KEY = "cpnsbisa_cek_tms_v1";

interface CekTmsClientProps {
  initialInstansi?: string;
  isLoggedIn?: boolean;
}

type CardAspect = "story" | "feed";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function renderStatusCardCanvas(opts: {
  aspect: CardAspect;
  score: number;
  status: "SIAP_SUBMIT" | "PERLU_CEK_ULANG" | "RISIKO_TINGGI_TMS";
  safeCount: number;
  unsureCount: number;
  riskCount: number;
  totalCount: number;
  instansi: string;
  nickname: string;
}): HTMLCanvasElement {
  const width = 1080;
  const height = opts.aspect === "story" ? 1920 : 1350;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const isStory = opts.aspect === "story";

  // Obsidian Pine editorial backdrop
  ctx.fillStyle = "#0C1412";
  ctx.fillRect(0, 0, width, height);

  // Subtle top pine bar
  ctx.fillStyle = "#117560";
  ctx.fillRect(0, 0, width, 16);

  // Top brand header
  const padX = 76;
  const topY = isStory ? 112 : 76;
  ctx.fillStyle = "#6EE0CC";
  ctx.font = "700 26px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("AUDIT PRA-SUBMIT SSCASN 2026", padX, topY);

  ctx.fillStyle = "#F2F7F4";
  ctx.font = "800 50px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillText("CPNSbisa!", padX, topY + 62);

  // Date stamp right aligned
  const todayStr = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  ctx.textAlign = "right";
  ctx.fillStyle = "#9FB2AA";
  ctx.font = "600 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(todayStr.toUpperCase(), width - padX, topY + 56);
  ctx.textAlign = "left";

  // Main warm ivory report card
  const cardX = 60;
  const cardY = isStory ? 240 : 184;
  const cardW = width - 120;
  const cardH = isStory ? 1420 : 980;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = "#FAF9F5";
  ctx.fill();

  const innerX = cardX + 56;
  const innerW = cardW - 112;

  // Status color accents
  const statusPalette =
    opts.status === "SIAP_SUBMIT"
      ? { bg: "#DCFCE7", border: "#15803D", text: "#14532D", label: "SIAP SUBMIT SSCASN" }
      : opts.status === "PERLU_CEK_ULANG"
        ? { bg: "#FEF3C7", border: "#B45309", text: "#92400E", label: "PERLU VERIFIKASI ULANG" }
        : { bg: "#FEE2E2", border: "#B91C1C", text: "#991B1B", label: "RISIKO TINGGI TMS" };

  // Status stamp pill
  const stampY = cardY + 56;
  drawRoundedRect(ctx, innerX, stampY, 440, 56, 14);
  ctx.fillStyle = statusPalette.bg;
  ctx.fill();
  ctx.strokeStyle = statusPalette.border;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = statusPalette.text;
  ctx.font = "800 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(statusPalette.label, innerX + 24, stampY + 37);

  // Target instansi & candidate nickname
  const titleY = stampY + 114;
  ctx.fillStyle = "#101A17";
  ctx.font = "800 44px Georgia, 'Times New Roman', serif";
  const headingText = opts.nickname
    ? `Audit Berkas: ${opts.nickname}`
    : "Hasil Cek Risiko TMS 2026";
  const headingLines = wrapCanvasText(ctx, headingText, innerW).slice(0, 2);
  headingLines.forEach((line, i) => {
    ctx.fillText(line, innerX, titleY + i * 54);
  });

  const instansiText = opts.instansi.trim()
    ? `Target: ${opts.instansi.trim()}`
    : "Target: Seleksi CPNS Nasional 2026";
  ctx.fillStyle = "#3B4A45";
  ctx.font = "600 28px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  const instLines = wrapCanvasText(ctx, instansiText, innerW).slice(0, 2);
  const instStartY = titleY + headingLines.length * 54 + 16;
  instLines.forEach((line, i) => {
    ctx.fillText(line, innerX, instStartY + i * 38);
  });

  // Radial score ring centered in card
  const ringCenterX = width / 2;
  const ringCenterY = isStory ? cardY + 540 : cardY + 465;
  const ringRadius = isStory ? 175 : 140;

  ctx.beginPath();
  ctx.arc(ringCenterX, ringCenterY, ringRadius, 0, Math.PI * 2);
  ctx.strokeStyle = "#E5E3DB";
  ctx.lineWidth = 28;
  ctx.stroke();

  const startAngle = -Math.PI / 2;
  const endAngle = startAngle + (Math.max(0, Math.min(100, opts.score)) / 100) * Math.PI * 2;
  ctx.beginPath();
  ctx.arc(ringCenterX, ringCenterY, ringRadius, startAngle, endAngle);
  ctx.strokeStyle = statusPalette.border;
  ctx.lineWidth = 28;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#101A17";
  ctx.font = isStory
    ? "800 108px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    : "800 88px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillText(`${opts.score}%`, ringCenterX, ringCenterY + 24);

  ctx.fillStyle = "#525E59";
  ctx.font = "700 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("SKOR KESIAPAN SUBMIT", ringCenterX, ringCenterY + 70);
  ctx.textAlign = "left";

  // 3 KPI tiles (Aman / Perlu Cek / Berisiko)
  const kpiY = isStory ? cardY + 800 : cardY + 675;
  const kpiGap = 24;
  const kpiW = (innerW - kpiGap * 2) / 3;
  const kpiH = 160;
  const kpis = [
    { label: "POIN AMAN", value: `${opts.safeCount}/${opts.totalCount}`, bg: "#EBF3EF", color: "#0F6855" },
    { label: "BELUM YAKIN", value: String(opts.unsureCount), bg: "#FEF3C7", color: "#92400E" },
    { label: "BERISIKO TMS", value: String(opts.riskCount), bg: "#FEE2E2", color: "#B91C1C" },
  ];
  kpis.forEach((k, idx) => {
    const x = innerX + idx * (kpiW + kpiGap);
    drawRoundedRect(ctx, x, kpiY, kpiW, kpiH, 22);
    ctx.fillStyle = k.bg;
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = k.color;
    ctx.font = "800 54px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText(k.value, x + kpiW / 2, kpiY + 86);
    ctx.font = "700 20px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(k.label, x + kpiW / 2, kpiY + 128);
    ctx.textAlign = "left";
  });

  // Checklist highlights box for Story aspect or concise footer note for Feed
  if (isStory) {
    const noteY = kpiY + 206;
    drawRoundedRect(ctx, innerX, noteY, innerW, 330, 24);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.strokeStyle = "#E5E3DB";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#0F6855";
    ctx.font = "700 23px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("10 TITIK AUDIT PRA-SUBMIT SSCASN 2026", innerX + 34, noteY + 54);

    const bullets = [
      "Prodi Ijazah & Transkrip Asli Berwarna",
      "Akreditasi Sesuai Tanggal Kelulusan & IPK",
      "Batas Usia, Meterai Rp10.000 & Posisi QR/TTD",
      "Redaksi Surat 2026, PDF Anti-Korup & Syarat Khusus",
      "Skema SKB Instansi & Cek Ulang Resume SSCASN",
    ];
    ctx.fillStyle = "#24322D";
    ctx.font = "600 26px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    bullets.forEach((b, i) => {
      ctx.fillText(`•  ${b}`, innerX + 34, noteY + 108 + i * 44);
    });
  } else {
    const noteY = kpiY + 194;
    ctx.fillStyle = "#3B4A45";
    ctx.font = "600 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText(
      "Audit mencakup: Prodi, Akreditasi tgl lulus, IPK, Usia, e-Meterai, Surat & PDF.",
      innerX,
      noteY + 34
    );
  }

  // Footer CTA bar
  const footerY = height - (isStory ? 148 : 104);
  ctx.fillStyle = "#6EE0CC";
  ctx.font = "800 32px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("cpnsbisa.com/cek-tms", padX, footerY);

  ctx.fillStyle = "#9FB2AA";
  ctx.font = "600 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillText("Uji kesiapan berkasmu gratis dalam 60 detik sebelum 21 Des 2026", padX, footerY + 42);

  return canvas;
}

export function CekTmsClient({ initialInstansi = "", isLoggedIn = false }: CekTmsClientProps) {
  const [answers, setAnswers] = useState<Record<string, TmsAnswerState>>({});
  const [instansi, setInstansi] = useState(initialInstansi);
  const [nickname, setNickname] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [downloadingCard, setDownloadingCard] = useState<CardAspect | null>(null);
  const [cardNotice, setCardNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          answers?: Record<string, TmsAnswerState>;
          instansi?: string;
          nickname?: string;
        };
        if (parsed.answers && typeof parsed.answers === "object") {
          setAnswers(parsed.answers);
        }
        if (!initialInstansi && typeof parsed.instansi === "string") {
          setInstansi(parsed.instansi);
        }
        if (typeof parsed.nickname === "string") {
          setNickname(parsed.nickname);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, [initialInstansi]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ answers, instansi, nickname })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [answers, instansi, nickname, hydrated]);

  const evalResult = useMemo(() => evaluateTmsAudit(answers), [answers]);
  const isComplete = evalResult.answeredCount === evalResult.totalCount;

  function setCheckAnswer(id: string, state: TmsAnswerState) {
    setAnswers((prev) => ({ ...prev, [id]: state }));
  }

  function handleMarkAllSafe() {
    const next: Record<string, TmsAnswerState> = {};
    for (const c of TMS_AUDIT_CHECKS) next[c.id] = "SAFE";
    setAnswers(next);
  }

  function handleReset() {
    setAnswers({});
    setCardNotice(null);
  }

  async function handleCopySummary() {
    const lines = [
      `Hasil Cek Risiko TMS CPNS 2026 (cpnsbisa.com/cek-tms)`,
      instansi.trim() ? `Target Instansi: ${instansi.trim()}` : "",
      `Skor Kesiapan Submit: ${evalResult.score}% (${evalResult.safeCount}/${evalResult.totalCount} poin aman)`,
      `Status: ${evalResult.headline}`,
      evalResult.redFlags.length > 0
        ? `Daftar Merah Perbaikan:\n${evalResult.redFlags.map((r) => `- ${r.title}`).join("\n")}`
        : "",
      evalResult.warnings.length > 0
        ? `Perlu Dicek Ulang:\n${evalResult.warnings.map((w) => `- ${w.title}`).join("\n")}`
        : "",
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(false);
    }
  }

  function handleDownloadPng(aspect: CardAspect) {
    setDownloadingCard(aspect);
    setCardNotice(null);
    try {
      const canvas = renderStatusCardCanvas({
        aspect,
        score: evalResult.score,
        status: evalResult.status,
        safeCount: evalResult.safeCount,
        unsureCount: evalResult.unsureCount,
        riskCount: evalResult.riskCount,
        totalCount: evalResult.totalCount,
        instansi,
        nickname,
      });
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `cpnsbisa-cek-tms-${aspect}-${evalResult.score}persen.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setCardNotice(
        aspect === "story"
          ? "Kartu Story 9:16 (1080x1920) berhasil diunduh."
          : "Kartu Feed/WA 4:5 (1080x1350) berhasil diunduh."
      );
    } catch {
      setCardNotice("Gagal membuat gambar PNG di browser ini. Coba browser Chrome/Safari terbaru.");
    } finally {
      setDownloadingCard(null);
    }
  }

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (Math.min(100, Math.max(0, evalResult.score)) / 100) * ringCircumference;

  const statusStyle =
    !isComplete && evalResult.answeredCount === 0
      ? {
          ringColor: "#117560",
          badgeBg: "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] border-[#C6DED4] dark:border-[#2A423A]",
          badgeText: "BELUM DIMULAI",
        }
      : evalResult.status === "SIAP_SUBMIT"
        ? {
            ringColor: "#15803D",
            badgeBg: "bg-[#DCFCE7] dark:bg-green-950/60 text-[#14532D] dark:text-[#4ADE80] border-green-300 dark:border-green-800",
            badgeText: "SIAP SUBMIT SSCASN",
          }
        : evalResult.status === "PERLU_CEK_ULANG"
          ? {
              ringColor: "#B45309",
              badgeBg: "bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] border-amber-300 dark:border-amber-800",
              badgeText: "PERLU VERIFIKASI ULANG",
            }
          : {
              ringColor: "#B91C1C",
              badgeBg: "bg-[#FEE2E2] dark:bg-red-950/60 text-[#991B1B] dark:text-[#F87171] border-red-300 dark:border-red-800",
              badgeText: "RISIKO TINGGI TMS",
            };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: 10-Checkpoint Interactive Audit (7 cols) */}
      <div className="lg:col-span-7 space-y-4">
        {/* Optional Identity Bar for PNG Card */}
        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                Data Opsional untuk Kartu Status PNG
              </h2>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                Disimpan lokal di perangkatmu saja, tidak dikirim ke server.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleMarkAllSafe}
                className="min-h-[44px] px-3 rounded-xl border border-[#C6DED4] dark:border-[#2A423A] bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold hover:border-[#117560] transition-colors"
              >
                Tandai Semua Aman
              </button>
              {evalResult.answeredCount > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] px-3 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#192220] text-[#3B4A45] dark:text-[#B3C3BC] text-xs font-semibold hover:border-[#B91C1C] transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label
                htmlFor="tms-instansi"
                className="block text-xs font-bold text-[#24322D] dark:text-[#D8E2DD]"
              >
                Instansi Incaran (opsional)
              </label>
              <input
                id="tms-instansi"
                type="text"
                value={instansi}
                onChange={(e) => setInstansi(e.target.value)}
                placeholder="Contoh: Kementerian Keuangan / KKP"
                maxLength={100}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#8CA098]"
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="tms-nickname"
                className="block text-xs font-bold text-[#24322D] dark:text-[#D8E2DD]"
              >
                Nama di Kartu PNG (opsional)
              </label>
              <input
                id="tms-nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Contoh: Pejuang NIP 2026"
                maxLength={40}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#8CA098]"
              />
            </div>
          </div>
        </section>

        {/* Progress Bar */}
        <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] px-4 py-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#3B4A45] dark:text-[#B3C3BC]">
              Progres Audit Pra-Submit
            </span>
            <span className="font-mono font-bold text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
              {evalResult.answeredCount} / {evalResult.totalCount} titik dicek
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4] transition-all duration-300"
              style={{
                width: `${Math.round((evalResult.answeredCount / evalResult.totalCount) * 100)}%`,
              }}
            />
          </div>
        </div>

        {/* 10 Audit Cards */}
        <ol className="space-y-3.5">
          {TMS_AUDIT_CHECKS.map((item) => {
            const picked = answers[item.id];
            return (
              <li
                key={item.id}
                className={`rounded-2xl bg-white dark:bg-[#131917] border p-4 sm:p-5 space-y-3.5 transition-colors ${
                  picked === "RISK"
                    ? "border-red-300 dark:border-red-800/80"
                    : picked === "UNSURE"
                      ? "border-amber-300 dark:border-amber-800/80"
                      : picked === "SAFE"
                        ? "border-[#9DD0BE] dark:border-[#285347]"
                        : "border-[#E5E3DB] dark:border-[#25302C]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
                      {item.number}
                    </span>
                    <span className="text-xs font-bold text-[#525E59] dark:text-[#9FB2AA]">
                      {item.category}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      item.severity === "CRITICAL"
                        ? "bg-[#FEE2E2] dark:bg-red-950/60 text-[#991B1B] dark:text-[#F87171]"
                        : item.severity === "HIGH"
                          ? "bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15]"
                          : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#B3C3BC]"
                    }`}
                  >
                    {item.severity === "CRITICAL"
                      ? "Wajib Fatal"
                      : item.severity === "HIGH"
                        ? "Rawan TMS"
                        : "Perhatian"}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-bold text-[15px] sm:text-base text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                    {item.question}
                  </p>
                </div>

                <div
                  role="radiogroup"
                  aria-label={item.title}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2"
                >
                  {(
                    [
                      {
                        val: "SAFE" as const,
                        label: item.safeLabel,
                        prefix: "✓",
                        activeCls:
                          "bg-[#117560] dark:bg-[#5EEAD4] border-[#117560] dark:border-[#5EEAD4] text-white dark:text-[#0C100F]",
                      },
                      {
                        val: "UNSURE" as const,
                        label: item.unsureLabel,
                        prefix: "?",
                        activeCls:
                          "bg-[#FEF3C7] dark:bg-amber-950/70 border-amber-500 text-[#92400E] dark:text-[#FACC15]",
                      },
                      {
                        val: "RISK" as const,
                        label: item.riskLabel,
                        prefix: "!",
                        activeCls:
                          "bg-[#FEE2E2] dark:bg-red-950/70 border-red-500 text-[#991B1B] dark:text-[#F87171]",
                      },
                    ] as const
                  ).map((opt) => {
                    const active = picked === opt.val;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setCheckAnswer(item.id, opt.val)}
                        className={`min-h-[46px] px-3 py-2.5 rounded-xl border text-left text-xs font-bold flex items-center gap-2 transition-colors ${
                          active
                            ? opt.activeCls
                            : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#DDDAD0] dark:border-[#2C3A34] text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-5 h-5 rounded-md bg-black/10 dark:bg-white/10 flex items-center justify-center text-[11px] font-mono shrink-0"
                        >
                          {opt.prefix}
                        </span>
                        <span className="leading-snug">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                {(picked === "RISK" || picked === "UNSURE") && (
                  <div
                    className={`rounded-xl p-3.5 text-xs leading-relaxed space-y-2 border ${
                      picked === "RISK"
                        ? "bg-[#FEF2F2] dark:bg-red-950/35 border-red-200 dark:border-red-900/60 text-[#7F1D1D] dark:text-red-200"
                        : "bg-[#FFFBEB] dark:bg-amber-950/35 border-amber-200 dark:border-amber-900/60 text-[#78350F] dark:text-amber-200"
                    }`}
                  >
                    <p>
                      <strong className="font-extrabold">Kenapa rawan TMS:</strong> {item.riskReason}
                    </p>
                    <p>
                      <strong className="font-extrabold">Langkah perbaikan:</strong> {item.fixAction}
                    </p>
                    <div className="pt-0.5">
                      <Link
                        href={item.toolHref}
                        className="inline-flex items-center min-h-[36px] px-3 rounded-lg bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#6EE0CC] font-bold hover:border-[#117560] transition-colors"
                      >
                        {item.toolLabel}
                      </Link>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Right: Sticky Live Score & Red Flag Report + PNG Export (5 cols) */}
      <aside className="lg:col-span-5 lg:sticky lg:top-6 space-y-4">
        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Skor Kesiapan Submit
            </h2>
            <span
              className={`px-2.5 py-1 rounded-md border font-mono text-[11px] font-bold ${statusStyle.badgeBg}`}
            >
              {statusStyle.badgeText}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <div className="relative w-28 h-28 shrink-0">
              <svg viewBox="0 0 112 112" className="w-full h-full -rotate-90" aria-hidden="true">
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-[#E5E3DB] dark:text-[#25302C]"
                />
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  fill="none"
                  stroke={statusStyle.ringColor}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                  {evalResult.score}%
                </span>
                <span className="text-[10px] font-mono text-[#525E59] dark:text-[#9FB2AA]">
                  {evalResult.answeredCount}/{evalResult.totalCount} dicek
                </span>
              </div>
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                {evalResult.answeredCount === 0
                  ? "Jawab 10 titik di kiri untuk melihat skor risiko TMS"
                  : evalResult.headline}
              </p>
              <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                {evalResult.answeredCount === 0
                  ? "Hanya butuh sekitar 60 detik sebelum klik Akhiri Proses Pendaftaran di portal SSCASN."
                  : evalResult.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-[#EBF3EF] dark:bg-[#172420] p-3">
              <p className="text-lg font-extrabold tabular-nums text-[#0F6855] dark:text-[#6EE0CC]">
                {evalResult.safeCount}
              </p>
              <p className="text-[11px] font-semibold text-[#0F6855] dark:text-[#7FD9C8]">Aman</p>
            </div>
            <div className="rounded-xl bg-[#FEF3C7] dark:bg-amber-950/50 p-3">
              <p className="text-lg font-extrabold tabular-nums text-[#92400E] dark:text-[#FACC15]">
                {evalResult.unsureCount}
              </p>
              <p className="text-[11px] font-semibold text-[#92400E] dark:text-[#FACC15]">
                Cek Ulang
              </p>
            </div>
            <div className="rounded-xl bg-[#FEE2E2] dark:bg-red-950/50 p-3">
              <p className="text-lg font-extrabold tabular-nums text-[#B91C1C] dark:text-[#F87171]">
                {evalResult.riskCount}
              </p>
              <p className="text-[11px] font-semibold text-[#B91C1C] dark:text-[#F87171]">
                Risiko TMS
              </p>
            </div>
          </div>

          {/* Red Flags & Warnings Summary */}
          {evalResult.redFlags.length > 0 && (
            <div className="rounded-xl bg-[#FEF2F2] dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 p-4 space-y-2.5">
              <p className="text-xs font-extrabold text-[#991B1B] dark:text-[#F87171]">
                Daftar Merah Wajib Dibereskan ({evalResult.redFlags.length})
              </p>
              <ul className="space-y-2">
                {evalResult.redFlags.map((flag) => (
                  <li
                    key={flag.id}
                    className="flex items-start justify-between gap-2 text-xs text-[#7F1D1D] dark:text-red-200"
                  >
                    <span className="font-semibold">
                      {flag.number}. {flag.title}
                    </span>
                    <Link
                      href={flag.toolHref}
                      className="shrink-0 font-bold text-[#0F6855] dark:text-[#6EE0CC] underline"
                    >
                      Buka Alat
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {evalResult.warnings.length > 0 && (
            <div className="rounded-xl bg-[#FFFBEB] dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 p-4 space-y-2">
              <p className="text-xs font-extrabold text-[#92400E] dark:text-[#FACC15]">
                Poin Belum Yakin ({evalResult.warnings.length})
              </p>
              <ul className="space-y-1.5">
                {evalResult.warnings.map((w) => (
                  <li
                    key={w.id}
                    className="flex items-start justify-between gap-2 text-xs text-[#78350F] dark:text-amber-200"
                  >
                    <span>
                      {w.number}. {w.title}
                    </span>
                    <Link
                      href={w.toolHref}
                      className="shrink-0 font-bold text-[#0F6855] dark:text-[#6EE0CC] underline"
                    >
                      Cek
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Export PNG & Share Actions */}
          <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#24322D] dark:text-[#D8E2DD]">
                Unduh Kartu Status Siap Submit (PNG):
              </p>
              {evalResult.answeredCount === 0 && (
                <span className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">
                  Isi min. 1 poin dulu
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                disabled={evalResult.answeredCount === 0 || downloadingCard !== null}
                onClick={() => handleDownloadPng("story")}
                className="min-h-[44px] px-3.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] disabled:bg-[#D5E2DD] dark:disabled:bg-[#1E2C28] disabled:text-[#3A4D46] dark:disabled:text-[#93A8A0] disabled:cursor-not-allowed text-white text-xs font-bold transition-colors"
              >
                {downloadingCard === "story" ? "Menyiapkan..." : "Unduh PNG Story 9:16"}
              </button>
              <button
                type="button"
                disabled={evalResult.answeredCount === 0 || downloadingCard !== null}
                onClick={() => handleDownloadPng("feed")}
                className="min-h-[44px] px-3.5 rounded-xl border border-[#C6DED4] dark:border-[#2A423A] bg-[#EBF3EF] dark:bg-[#172420] hover:border-[#117560] disabled:bg-[#F3F2EC] dark:disabled:bg-[#18211E] disabled:border-[#DDDAD0] dark:disabled:border-[#25302C] disabled:text-[#4B5954] dark:disabled:text-[#93A8A0] disabled:cursor-not-allowed text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold transition-colors"
              >
                {downloadingCard === "feed" ? "Menyiapkan..." : "Unduh PNG WA / Feed 4:5"}
              </button>
            </div>
            <button
              type="button"
              disabled={evalResult.answeredCount === 0}
              onClick={handleCopySummary}
              className="w-full min-h-[44px] px-4 rounded-xl border border-[#DDDAD0] dark:border-[#2C3A34] bg-[#FAF9F5] dark:bg-[#192220] hover:border-[#117560] disabled:bg-[#F3F2EC] dark:disabled:bg-[#18211E] disabled:text-[#4B5954] dark:disabled:text-[#93A8A0] disabled:cursor-not-allowed text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
            >
              {copiedSummary ? "✓ Ringkasan Audit Tersalin" : "Salin Ringkasan Audit (Teks WA)"}
            </button>
            {cardNotice && (
              <p role="status" className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                {cardNotice}
              </p>
            )}
          </div>
        </section>

        {/* Next-step bridge */}
        <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-4 sm:p-5 space-y-3">
          <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Lengkapi Persiapan Anti-TMS &amp; SKD
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Link
              href="/alat-berkas?tab=emeterai"
              className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] text-center transition-colors"
            >
              Simulasi e-Meterai
            </Link>
            <Link
              href="/generator-surat"
              className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] text-center transition-colors"
            >
              Generator Surat 2026
            </Link>
            <Link
              href="/sanggah-administrasi"
              className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] text-center transition-colors"
            >
              Generator Sanggah TMS
            </Link>
            <Link
              href={isLoggedIn ? "/tryouts/skd" : "/diagnostik"}
              className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs font-bold text-center transition-colors"
            >
              {isLoggedIn ? "Latihan HOTS Seri 3" : "Tes Diagnostik 10 Menit"}
            </Link>
          </div>
        </section>
      </aside>
    </div>
  );
}
