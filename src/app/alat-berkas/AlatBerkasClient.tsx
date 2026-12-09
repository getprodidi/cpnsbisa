"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { IconBook, IconShield, IconUpload } from "@/components/Icons";
import { PasfotoBgTool } from "./PasfotoBgTool";
import { SuratCpnsGenerator } from "./SuratCpnsGenerator";
import { EMeteraiOverlayTool } from "./EMeteraiOverlayTool";

export type AlatBerkasTabId = "image" | "pdf" | "bg-foto" | "surat-pdf" | "emeterai";

type ImagePresetId = "pasfoto-3x4" | "pasfoto-4x6" | "ktp-swafoto" | "scan-jpg";

interface ImagePreset {
  id: ImagePresetId;
  label: string;
  desc: string;
  maxKb: number;
  aspectRatio: number | null; // width / height, null = keep original
  targetWidth: number;
  targetHeight: number | null;
}

const IMAGE_PRESETS: ImagePreset[] = [
  {
    id: "pasfoto-3x4",
    label: "Pasfoto 3x4 SSCASN",
    desc: "Rasio 3:4 • maks 200 KB (JPG)",
    maxKb: 200,
    aspectRatio: 3 / 4,
    targetWidth: 472,
    targetHeight: 630,
  },
  {
    id: "pasfoto-4x6",
    label: "Pasfoto 4x6 SSCASN",
    desc: "Rasio 4:6 • maks 200 KB (JPG)",
    maxKb: 200,
    aspectRatio: 4 / 6,
    targetWidth: 472,
    targetHeight: 708,
  },
  {
    id: "ktp-swafoto",
    label: "Scan KTP / Swafoto",
    desc: "Rasio asli • maks 200 KB (JPG)",
    maxKb: 200,
    aspectRatio: null,
    targetWidth: 1200,
    targetHeight: null,
  },
  {
    id: "scan-jpg",
    label: "Dokumen Scan JPG",
    desc: "Rasio asli • maks 500 KB (JPG)",
    maxKb: 500,
    aspectRatio: null,
    targetWidth: 1600,
    targetHeight: null,
  },
];

interface PdfRule {
  id: string;
  label: string;
  maxKb: number;
  note: string;
}

const PDF_RULES: PdfRule[] = [
  {
    id: "ijazah",
    label: "Ijazah & Akreditasi / Serdik",
    maxKb: 1000,
    note: "Batas umum SSCASN: maksimal 1.000 KB (1 MB), format PDF asli bukan foto buram.",
  },
  {
    id: "transkrip",
    label: "Transkrip Nilai Asli",
    maxKb: 1000,
    note: "Gabungkan seluruh halaman transkrip dalam 1 file PDF, maksimal 1.000 KB.",
  },
  {
    id: "surat",
    label: "Surat Lamaran & Surat Pernyataan (e-Meterai)",
    maxKb: 1000,
    note: "Pastikan e-Meterai menempel rapi dan tidak menimpa tanda tangan, maks 1.000 KB.",
  },
  {
    id: "pendukung",
    label: "Dokumen Syarat Khusus (STR / TOEFL / Akreditasi)",
    maxKb: 800,
    note: "Beberapa instansi membatasi dokumen pendukung maksimal 800 KB.",
  },
];

interface PdfCheckResult {
  name: string;
  sizeBytes: number;
  sizeKb: number;
  isValidPdfHeader: boolean;
  pdfVersion: string | null;
  isEncrypted: boolean;
  hasDigitalSignature: boolean;
  estimatedPages: number | null;
  isPassSize: boolean;
  maxKb: number;
  ruleLabel: string;
}

function formatKb(bytes: number): string {
  const kb = bytes / 1024;
  if (kb >= 1024) {
    return `${(kb / 1024).toFixed(2)} MB (${Math.round(kb)} KB)`;
  }
  return `${Math.round(kb)} KB`;
}

async function compressCanvasToJpeg(
  canvas: HTMLCanvasElement,
  maxBytes: number
): Promise<{ blob: Blob; quality: number }> {
  const toBlob = (q: number) =>
    new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => {
          if (b) resolve(b);
          else reject(new Error("Gagal mengonversi gambar."));
        },
        "image/jpeg",
        q
      );
    });

  // First try high quality 0.92
  const first = await toBlob(0.92);
  if (first.size <= maxBytes) return { blob: first, quality: 0.92 };

  // Binary search quality between 0.25 and 0.90 to keep crispest image under maxBytes
  let low = 0.25;
  let high = 0.9;
  let bestBlob = first;
  let bestQ = 0.25;

  for (let i = 0; i < 8; i++) {
    const mid = (low + high) / 2;
    const candidate = await toBlob(mid);
    if (candidate.size <= maxBytes) {
      bestBlob = candidate;
      bestQ = mid;
      low = mid;
    } else {
      high = mid;
    }
  }

  // If even 0.25 exceeded maxBytes, return lowest try
  if (bestBlob.size > maxBytes) {
    const fallback = await toBlob(0.2);
    return { blob: fallback, quality: 0.2 };
  }

  return { blob: bestBlob, quality: bestQ };
}

export function AlatBerkasClient({
  initialTab = "image",
}: {
  initialTab?: AlatBerkasTabId;
}) {
  const [activeTab, setActiveTab] = useState<AlatBerkasTabId>(initialTab);

  // Image Compressor State
  const [presetId, setPresetId] = useState<ImagePresetId>("pasfoto-3x4");
  const [verticalOffset, setVerticalOffset] = useState<number>(20); // 0=top, 50=center, 100=bottom
  const [origFile, setOrigFile] = useState<File | null>(null);
  const [origPreviewUrl, setOrigPreviewUrl] = useState<string | null>(null);
  const [origDims, setOrigDims] = useState<{ w: number; h: number } | null>(null);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outSize, setOutSize] = useState<number | null>(null);
  const [outDims, setOutDims] = useState<{ w: number; h: number } | null>(null);
  const [outQuality, setOutQuality] = useState<number | null>(null);
  const [processingImg, setProcessingImg] = useState(false);
  const [imgError, setImgError] = useState<string | null>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);
  const origPreviewRef = useRef<string | null>(null);
  const outUrlRef = useRef<string | null>(null);

  // Release any active object URLs on unmount to avoid browser memory leaks
  useEffect(() => {
    return () => {
      if (origPreviewRef.current) URL.revokeObjectURL(origPreviewRef.current);
      if (outUrlRef.current) URL.revokeObjectURL(outUrlRef.current);
    };
  }, []);

  // PDF Checker State
  const [pdfRuleId, setPdfRuleId] = useState<string>("ijazah");
  const [pdfResults, setPdfResults] = useState<PdfCheckResult[]>([]);

  const preset = useMemo(
    () => IMAGE_PRESETS.find((p) => p.id === presetId) ?? IMAGE_PRESETS[0],
    [presetId]
  );

  const activePdfRule = useMemo(
    () => PDF_RULES.find((r) => r.id === pdfRuleId) ?? PDF_RULES[0],
    [pdfRuleId]
  );

  async function processLoadedImage(
    img: HTMLImageElement,
    selectedPreset: ImagePreset,
    vOffsetPct: number
  ) {
    setProcessingImg(true);
    setImgError(null);
    try {
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      let sx = 0;
      let sy = 0;
      let sw = iw;
      let sh = ih;
      let dw = selectedPreset.targetWidth;
      let dh = selectedPreset.targetHeight ?? Math.round((ih / iw) * dw);

      if (selectedPreset.aspectRatio) {
        const targetRatio = selectedPreset.aspectRatio;
        const currentRatio = iw / ih;
        if (currentRatio > targetRatio) {
          // Image is wider than target -> crop left/right centered
          sw = Math.round(ih * targetRatio);
          sx = Math.round((iw - sw) / 2);
        } else {
          // Image is taller than target -> crop top/bottom using user vertical offset slider
          sh = Math.round(iw / targetRatio);
          const extraH = Math.max(0, ih - sh);
          sy = Math.round((extraH * vOffsetPct) / 100);
        }
      } else {
        // Keep original aspect ratio, only downscale if wider than targetWidth
        const scale = Math.min(1, selectedPreset.targetWidth / Math.max(iw, ih));
        dw = Math.max(1, Math.round(iw * scale));
        dh = Math.max(1, Math.round(ih * scale));
      }

      const canvas = document.createElement("canvas");
      canvas.width = dw;
      canvas.height = dh;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Browser tidak mendukung Canvas.");

      // Fill white background in case source is transparent PNG
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, dw, dh);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh);

      const maxBytes = selectedPreset.maxKb * 1024 - 2048; // 2KB safety margin below SSCASN cap
      const { blob, quality } = await compressCanvasToJpeg(canvas, maxBytes);

      setOutUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        const nextUrl = URL.createObjectURL(blob);
        outUrlRef.current = nextUrl;
        return nextUrl;
      });
      setOutSize(blob.size);
      setOutDims({ w: dw, h: dh });
      setOutQuality(Math.round(quality * 100));
    } catch (err) {
      setImgError(err instanceof Error ? err.message : "Gagal memproses gambar.");
    } finally {
      setProcessingImg(false);
    }
  }

  function handleImageSelect(file: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setImgError("Pilih file gambar JPG, JPEG, PNG, atau WEBP.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setImgError("Ukuran file terlalu besar (maksimal 20 MB per gambar).");
      return;
    }
    setImgError(null);
    setOrigFile(file);
    const readerUrl = URL.createObjectURL(file);
    origPreviewRef.current = readerUrl;
    setOrigPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return readerUrl;
    });

    const img = new Image();
    img.onload = () => {
      loadedImageRef.current = img;
      setOrigDims({ w: img.naturalWidth, h: img.naturalHeight });
      processLoadedImage(img, preset, verticalOffset);
    };
    img.onerror = () => {
      setImgError("Gambar tidak bisa dibaca. Pastikan file tidak rusak.");
    };
    img.src = readerUrl;
  }

  function handlePresetChange(nextId: ImagePresetId) {
    setPresetId(nextId);
    const nextPreset = IMAGE_PRESETS.find((p) => p.id === nextId) ?? IMAGE_PRESETS[0];
    if (loadedImageRef.current) {
      processLoadedImage(loadedImageRef.current, nextPreset, verticalOffset);
    }
  }

  function handleOffsetChange(nextOffset: number) {
    setVerticalOffset(nextOffset);
    if (loadedImageRef.current) {
      processLoadedImage(loadedImageRef.current, preset, nextOffset);
    }
  }

  function handleDownloadCompressed() {
    if (!outUrl || !origFile) return;
    const baseName = origFile.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "_");
    const a = document.createElement("a");
    a.href = outUrl;
    a.download = `${baseName}_${preset.id}_sscasn.jpg`;
    a.click();
  }

  async function handlePdfFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const rule = activePdfRule;
    const checks: PdfCheckResult[] = [];

    for (const file of Array.from(files).slice(0, 10)) {
      let isValidPdfHeader = false;
      let pdfVersion: string | null = null;
      let isEncrypted = false;
      let hasDigitalSignature = false;
      let estimatedPages: number | null = null;

      try {
        const inspectBytes = Math.min(file.size, 8 * 1024 * 1024);
        const buf = await file.slice(0, inspectBytes).arrayBuffer();
        const text = new TextDecoder("latin1").decode(buf);
        const headMatch = text.slice(0, 16).match(/^%PDF-(\d+\.\d+)/);
        isValidPdfHeader = Boolean(headMatch);
        pdfVersion = headMatch ? headMatch[1] : null;

        if (isValidPdfHeader) {
          isEncrypted = /\/Encrypt\b/.test(text);
          hasDigitalSignature =
            /\/Type\s*\/Sig\b/.test(text) ||
            (/\/ByteRange\s*\[/.test(text) && /\/Contents\s*</.test(text));
          const pageMatches = text.match(/\/Type\s*\/Page\b(?!s)/g);
          estimatedPages = pageMatches && pageMatches.length > 0 ? pageMatches.length : null;
        }
      } catch {
        isValidPdfHeader = false;
      }

      const sizeKb = Math.ceil(file.size / 1024);
      checks.push({
        name: file.name,
        sizeBytes: file.size,
        sizeKb,
        isValidPdfHeader,
        pdfVersion,
        isEncrypted,
        hasDigitalSignature,
        estimatedPages,
        isPassSize: sizeKb <= rule.maxKb,
        maxKb: rule.maxKb,
        ruleLabel: rule.label,
      });
    }

    setPdfResults((prev) => [...checks, ...prev].slice(0, 15));
  }

  const isOutputUnderLimit = outSize !== null && outSize <= preset.maxKb * 1024;

  return (
    <div className="space-y-6">
      {/* Privacy Assurance Banner */}
      <div className="rounded-2xl bg-[#DCFCE7] dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="text-xs sm:text-sm font-bold text-[#14532D] dark:text-emerald-200">
          100% Privat &amp; Aman: Seluruh kompresi pasfoto dan pengecekan PDF berjalan langsung di
          browser kamu. File KTP/Ijazah TIDAK pernah diunggah ke server mana pun.
        </div>
        <Link
          href="/checklist"
          className="inline-flex items-center min-h-[44px] text-xs font-extrabold text-[#117560] dark:text-[#5EEAD4] hover:underline shrink-0"
        >
          Kembali ke Checklist Anti-TMS
        </Link>
      </div>

      {/* Mode Switcher Tabs (clean full-width stacked buttons on mobile, inline pills on sm+) */}
      <div
        role="tablist"
        aria-label="Pilihan alat berkas SSCASN"
        className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "image"}
          onClick={() => setActiveTab("image")}
          className={`w-full sm:w-auto min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors text-left sm:text-center border ${
            activeTab === "image"
              ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
              : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
          }`}
        >
          1. Kompres &amp; Crop JPG
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "pdf"}
          onClick={() => setActiveTab("pdf")}
          className={`w-full sm:w-auto min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors text-left sm:text-center border ${
            activeTab === "pdf"
              ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
              : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
          }`}
        >
          2. Cek Validitas PDF
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "bg-foto"}
          onClick={() => setActiveTab("bg-foto")}
          className={`w-full sm:w-auto min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors text-left sm:text-center border ${
            activeTab === "bg-foto"
              ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
              : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
          }`}
        >
          3. Ganti Background Pasfoto
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "surat-pdf"}
          onClick={() => setActiveTab("surat-pdf")}
          className={`w-full sm:w-auto min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors text-left sm:text-center border ${
            activeTab === "surat-pdf"
              ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
              : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
          }`}
        >
          4. Generator Surat CPNS (PDF)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "emeterai"}
          onClick={() => setActiveTab("emeterai")}
          className={`w-full sm:w-auto min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors text-left sm:text-center border ${
            activeTab === "emeterai"
              ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
              : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
          }`}
        >
          5. Cek Posisi e-Meterai &amp; TTD
        </button>
      </div>

      {/* TAB 1: IMAGE COMPRESSOR & PASFOTO CROPPER */}
      {activeTab === "image" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Controls */}
          <section className="lg:col-span-5 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-5">
            <div>
              <h2 className="text-base font-extrabold">Pilih Preset Resmi SSCASN</h2>
              <p className="text-xs text-[#3B4A45] dark:text-slate-400 mt-0.5">
                Otomatis atur dimensi, rasio, dan kompresi ke bawah batas maksimal KB SSCASN.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {IMAGE_PRESETS.map((p) => {
                const selected = p.id === presetId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handlePresetChange(p.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all ${
                      selected
                        ? "bg-[#EBF3EF] dark:bg-[#172420]/60 border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold">{p.label}</span>
                      <span className="px-2 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-bold tabular-nums">
                        &le; {p.maxKb} KB
                      </span>
                    </div>
                    <p className="text-xs text-[#3B4A45] dark:text-slate-400 mt-1">{p.desc}</p>
                  </button>
                );
              })}
            </div>

            {/* File Input */}
            <div className="space-y-2">
              <label
                htmlFor="sscasn-img-input"
                className="block w-full cursor-pointer rounded-2xl border-2 border-dashed border-[#117560]/50 hover:border-[#117560] bg-[#FAF9F5] dark:bg-[#0C100F] p-6 text-center transition-colors"
              >
                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4] flex items-center justify-center" aria-hidden="true">
                  <IconUpload className="w-5 h-5" />
                </div>
                <p className="text-sm font-extrabold text-[#117560] dark:text-[#5EEAD4]">
                  {origFile ? "Ganti Foto / Gambar Lain" : "Pilih Pasfoto / Scan KTP dari HP atau Laptop"}
                </p>
                <p className="text-xs text-[#3B4A45] dark:text-slate-400 mt-1">
                  Mendukung JPG, JPEG, PNG, WEBP • Hasil otomatis diubah ke JPG SSCASN
                </p>
                <input
                  id="sscasn-img-input"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageSelect(e.target.files?.[0] ?? null)}
                  className="sr-only"
                />
              </label>
              {imgError && (
                <p className="text-xs font-bold text-red-600 dark:text-red-400">{imgError}</p>
              )}
            </div>

            {/* Crop vertical offset control when aspect ratio preset is active */}
            {preset.aspectRatio && origFile && (
              <div className="space-y-1.5 pt-1 border-t border-[#E5E3DB] dark:border-[#25302C]">
                <div className="flex items-center justify-between text-xs font-bold">
                  <label htmlFor="crop-offset">Posisi Crop Vertikal (Atas / Bawah)</label>
                  <span className="tabular-nums text-[#117560] dark:text-[#5EEAD4]">
                    {verticalOffset}%
                  </span>
                </div>
                <input
                  id="crop-offset"
                  type="range"
                  min={0}
                  max={100}
                  value={verticalOffset}
                  onChange={(e) => handleOffsetChange(Number(e.target.value))}
                  className="w-full accent-[#117560]"
                />
                <p className="text-[11px] text-[#3B4A45] dark:text-slate-400">
                  Geser jika kepala atau bahu terlalu terpotong pada rasio {preset.label}.
                </p>
              </div>
            )}
          </section>

          {/* Preview & Download */}
          <section className="lg:col-span-7 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 flex flex-col justify-between gap-5">
            {!origFile ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4] flex items-center justify-center" aria-hidden="true">
                  <IconShield className="w-8 h-8" />
                </div>
                <h3 className="text-base font-extrabold">Siap Kompres Berkas Anti-TMS</h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-slate-400 max-w-md">
                  Upload pasfoto atau KTP kamu di sebelah kiri untuk langsung melihat perbandingan
                  ukuran sebelum dan sesudah kompresi ke batas resmi SSCASN.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Original */}
                  <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-[#3B4A45] dark:text-slate-400">FILE ASLI</span>
                      <span className="tabular-nums">{formatKb(origFile.size)}</span>
                    </div>
                    {origPreviewUrl && (
                      <div className="aspect-[3/4] max-h-[260px] mx-auto rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={origPreviewUrl}
                          width={origDims?.w ?? 472}
                          height={origDims?.h ?? 630}
                          alt="Preview gambar asli"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    {origDims && (
                      <p className="text-[11px] text-center text-[#3B4A45] dark:text-slate-400 tabular-nums">
                        {origDims.w} × {origDims.h} px
                      </p>
                    )}
                  </div>

                  {/* Compressed Output */}
                  <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border-2 border-[#117560]/50 dark:border-[#5EEAD4]/50 p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span className="text-[#117560] dark:text-[#5EEAD4]">HASIL SIAP SSCASN</span>
                      <span
                        className={`tabular-nums px-2 py-0.5 rounded-md ${
                          isOutputUnderLimit
                            ? "bg-[#DCFCE7] text-[#15803D]"
                            : "bg-[#FEE2E2] text-[#B91C1C]"
                        }`}
                      >
                        {outSize !== null ? formatKb(outSize) : "..."}
                      </span>
                    </div>
                    {outUrl && (
                      <div className="aspect-[3/4] max-h-[260px] mx-auto rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={outUrl}
                          width={outDims?.w ?? 472}
                          height={outDims?.h ?? 630}
                          alt="Preview hasil kompresi SSCASN"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    {outDims && (
                      <p className="text-[11px] text-center text-[#3B4A45] dark:text-slate-400 tabular-nums">
                        {outDims.w} × {outDims.h} px • Kualitas JPG {outQuality}%
                      </p>
                    )}
                  </div>
                </div>

                {/* Result Status & Download Button */}
                <div className="rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                          isOutputUnderLimit
                            ? "bg-[#15803D] text-white"
                            : "bg-rose-600 text-white"
                        }`}
                      >
                        {isOutputUnderLimit ? "LOLOS BATAS SSCASN" : "MASIH DI ATAS BATAS"}
                      </span>
                      {outSize !== null && origFile.size > outSize && (
                        <span className="text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] tabular-nums">
                          Hemat {Math.round(((origFile.size - outSize) / origFile.size) * 100)}%
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
                      Target {preset.label}: maksimal {preset.maxKb} KB format JPG.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={processingImg || !outUrl}
                    onClick={handleDownloadCompressed}
                    className="min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-50 text-white dark:text-[#0C100F] text-sm font-semibold transition-colors shrink-0"
                  >
                    {processingImg ? "Memproses..." : "Unduh JPG Siap Upload"}
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: PDF VALIDATOR SSCASN */}
      {activeTab === "pdf" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <section className="lg:col-span-5 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-extrabold">Cek Validitas &amp; Ukuran PDF SSCASN</h2>
              <p className="text-xs text-[#3B4A45] dark:text-slate-400 mt-0.5">
                Pastikan file PDF tidak korup (header %PDF valid) dan tidak melewati batas KB portal
                SSCASN agar terhindar dari gagal unggah / TMS.
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="pdf-rule-select" className="text-xs font-extrabold block">
                Jenis Dokumen SSCASN
              </label>
              <select
                id="pdf-rule-select"
                value={pdfRuleId}
                onChange={(e) => setPdfRuleId(e.target.value)}
                className="w-full min-h-[44px] py-2.5 px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold"
              >
                {PDF_RULES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label} (Maks {r.maxKb} KB)
                  </option>
                ))}
              </select>
              <p className="text-xs text-[#3B4A45] dark:text-slate-400 leading-relaxed">
                {activePdfRule.note}
              </p>
            </div>

            <label
              htmlFor="sscasn-pdf-input"
              className="block w-full cursor-pointer rounded-2xl border-2 border-dashed border-[#117560]/50 hover:border-[#117560] bg-[#FAF9F5] dark:bg-[#0C100F] p-6 text-center transition-colors"
            >
              <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4] flex items-center justify-center" aria-hidden="true">
                <IconBook className="w-5 h-5" />
              </div>
              <p className="text-sm font-extrabold text-[#117560] dark:text-[#5EEAD4]">
                Pilih 1 atau Beberapa File PDF untuk Dicek
              </p>
              <p className="text-xs text-[#3B4A45] dark:text-slate-400 mt-1">
                Cek instan tanpa upload ke internet (100% lokal di perangkatmu)
              </p>
              <input
                id="sscasn-pdf-input"
                type="file"
                accept="application/pdf,.pdf"
                multiple
                onChange={(e) => handlePdfFiles(e.target.files)}
                className="sr-only"
              />
            </label>
          </section>

          <section className="lg:col-span-7 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold">Hasil Pengecekan Berkas PDF</h3>
              {pdfResults.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPdfResults([])}
                  className="text-xs font-bold text-slate-500 hover:text-red-500"
                >
                  Bersihkan Daftar
                </button>
              )}
            </div>

            {pdfResults.length === 0 ? (
              <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-8 text-center space-y-2">
                <p className="text-sm font-bold">Belum ada file PDF dicek.</p>
                <p className="text-xs text-[#3B4A45] dark:text-slate-400">
                  Pilih file PDF Ijazah, Transkrip, Surat Lamaran, atau Akreditasi kamu untuk cek
                  status kelayakan SSCASN secara instan.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {pdfResults.map((res, idx) => {
                  const ok = res.isValidPdfHeader && res.isPassSize && !res.isEncrypted;
                  return (
                    <div
                      key={`${res.name}-${idx}`}
                      className={`rounded-xl p-4 border space-y-2 ${
                        ok
                          ? "bg-[#DCFCE7]/50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
                          : "bg-[#FEE2E2]/60 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-extrabold break-all">{res.name}</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-xs font-extrabold ${
                            ok ? "bg-[#15803D] text-white" : "bg-[#B91C1C] text-white"
                          }`}
                        >
                          {ok ? "✓ SIAP UPLOAD" : "✕ PERLU PERBAIKAN"}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#3B4A45] dark:text-slate-300">
                        <span>Kategori: {res.ruleLabel}</span>
                        <span className="tabular-nums">
                          Ukuran: <strong>{formatKb(res.sizeBytes)}</strong> (Maks {res.maxKb} KB)
                        </span>
                        <span>
                          Header PDF:{" "}
                          <strong className={res.isValidPdfHeader ? "text-emerald-700 dark:text-emerald-400" : "text-rose-600"}>
                            {res.isValidPdfHeader ? `Valid (%PDF-${res.pdfVersion ?? "?"})` : "Tidak Valid / Bukan PDF Asli"}
                          </strong>
                        </span>
                        {res.estimatedPages !== null && (
                          <span className="tabular-nums">
                            Estimasi Halaman: <strong>{res.estimatedPages} hal.</strong>
                          </span>
                        )}
                        <span>
                          Enkripsi / Password:{" "}
                          <strong className={res.isEncrypted ? "text-rose-600 dark:text-rose-400" : "text-emerald-700 dark:text-emerald-400"}>
                            {res.isEncrypted ? "Terkunci Password" : "Bebas Password"}
                          </strong>
                        </span>
                      </div>
                      {res.hasDigitalSignature && (
                        <div className="rounded-lg bg-purple-100/80 dark:bg-purple-950/50 border border-purple-300 dark:border-purple-800 px-3 py-2 text-xs font-bold text-purple-900 dark:text-purple-200">
                          Terdeteksi Sertifikat Digital / e-Meterai di dalam PDF. Jangan edit atau
                          kompres ulang file ini agar sertifikat elektroniknya tidak menjadi invalid.
                        </div>
                      )}
                      {res.isEncrypted && (
                        <p className="text-xs font-bold text-rose-700 dark:text-rose-300 pt-1">
                          Tips: PDF terenkripsi / terkunci password sering ditolak portal SSCASN dan
                          gagal dibubuhi e-Meterai. Buka file lalu cetak ulang via Print to PDF
                          tanpa password.
                        </p>
                      )}
                      {!res.isPassSize && (
                        <p className="text-xs font-bold text-rose-700 dark:text-rose-300 pt-1">
                          Tips: File kelebihan {res.sizeKb - res.maxKb} KB. Scan ulang di resolusi
                          150 DPI warna/grayscale atau gunakan tab Kompres JPG sebelum digabung ke
                          PDF (lakukan sebelum menempel e-Meterai).
                        </p>
                      )}
                      {!res.isValidPdfHeader && (
                        <p className="text-xs font-bold text-rose-700 dark:text-rose-300 pt-1">
                          Tips: Jangan hanya mengganti ekstensi .jpg menjadi .pdf secara manual.
                          Export lewat Print to PDF agar tidak ditolak sistem SSCASN.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: GANTI BACKGROUND PASFOTO MERAH / BIRU / PUTIH */}
      {activeTab === "bg-foto" && <PasfotoBgTool />}

      {/* TAB 4: GENERATOR SURAT LAMARAN & PERNYATAAN 5 POIN CPNS (PDF A4) */}
      {activeTab === "surat-pdf" && <SuratCpnsGenerator />}

      {/* TAB 5: SIMULASI & CEK POSISI e-METERAI & TTD ANTI-TMS */}
      {activeTab === "emeterai" && <EMeteraiOverlayTool />}
    </div>
  );
}
