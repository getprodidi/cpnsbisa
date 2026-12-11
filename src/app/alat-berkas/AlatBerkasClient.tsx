"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { IconShield } from "@/components/Icons";
import { SmilDownloadIcon, SmilSpinnerRingIcon, SmilUploadIcon } from "@/components/ThinkUiIcons";

const TabToolSkeleton = () => (
  <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-8 text-center text-sm text-[#525E59] dark:text-[#9FB2AA]">
    Memuat alat berkas...
  </div>
);

const PasfotoBgTool = dynamic(() => import("./PasfotoBgTool").then((m) => m.PasfotoBgTool), {
  ssr: false,
  loading: TabToolSkeleton,
});
const SuratCpnsGenerator = dynamic(
  () => import("./SuratCpnsGenerator").then((m) => m.SuratCpnsGenerator),
  { ssr: false, loading: TabToolSkeleton }
);
const EMeteraiOverlayTool = dynamic(
  () => import("./EMeteraiOverlayTool").then((m) => m.EMeteraiOverlayTool),
  { ssr: false, loading: TabToolSkeleton }
);

export type AlatBerkasTabId = "image" | "bg-foto" | "surat-pdf" | "emeterai";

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

  const preset = useMemo(
    () => IMAGE_PRESETS.find((p) => p.id === presetId) ?? IMAGE_PRESETS[0],
    [presetId]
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

  const isOutputUnderLimit = outSize !== null && outSize <= preset.maxKb * 1024;

  return (
    <div className="space-y-6">
      {/* Privacy Assurance Banner */}
      <div className="rounded-2xl bg-[#DCFCE7] dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="text-xs sm:text-sm font-bold text-[#14532D] dark:text-emerald-200">
          100% Privat &amp; Aman: Seluruh kompresi pasfoto, ganti latar, generator surat, dan
          simulasi e-Meterai berjalan langsung di browser kamu. File pribadi TIDAK pernah diunggah
          ke server mana pun.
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
          aria-selected={activeTab === "bg-foto"}
          onClick={() => setActiveTab("bg-foto")}
          className={`w-full sm:w-auto min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors text-left sm:text-center border ${
            activeTab === "bg-foto"
              ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
              : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
          }`}
        >
          2. Ganti Background Pasfoto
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
          3. Generator Surat CPNS (PDF)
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
          4. Cek Posisi e-Meterai &amp; TTD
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
                  <SmilUploadIcon key={origFile ? origFile.name : "idle"} className="w-5 h-5" />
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
                    className="btn-cpns-tactile inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl disabled:opacity-50 text-sm font-semibold shrink-0"
                  >
                    {processingImg ? (
                      <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />
                    ) : (
                      <SmilDownloadIcon key={outUrl ?? "idle"} className="w-4 h-4 shrink-0" />
                    )}
                    <span>{processingImg ? "Memproses..." : "Unduh JPG Siap Upload"}</span>
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: GANTI BACKGROUND PASFOTO MERAH / BIRU / PUTIH */}
      {activeTab === "bg-foto" && <PasfotoBgTool />}

      {/* TAB 3: GENERATOR SURAT LAMARAN & PERNYATAAN 5 POIN CPNS (PDF A4) */}
      {activeTab === "surat-pdf" && <SuratCpnsGenerator />}

      {/* TAB 4: SIMULASI & CEK POSISI e-METERAI & TTD ANTI-TMS */}
      {activeTab === "emeterai" && <EMeteraiOverlayTool />}
    </div>
  );
}
