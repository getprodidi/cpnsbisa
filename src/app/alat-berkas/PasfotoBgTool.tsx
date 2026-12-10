"use client";

import React, { useEffect, useRef, useState } from "react";
import { IconCheckCircle } from "@/components/Icons";
import { SmilDownloadIcon, SmilSpinnerRingIcon, SmilUploadIcon } from "@/components/ThinkUiIcons";

type BgColorKey = "merah" | "biru" | "putih";
type RatioKey = "3x4" | "4x6";

interface BgOption {
  key: BgColorKey;
  label: string;
  hex: string;
  rgb: [number, number, number];
  note: string;
}

const BG_OPTIONS: BgOption[] = [
  {
    key: "merah",
    label: "Merah SSCASN",
    hex: "#DB1514",
    rgb: [219, 21, 20],
    note: "Standar umum pasfoto CPNS",
  },
  {
    key: "biru",
    label: "Biru Resmi",
    hex: "#0B4EA2",
    rgb: [11, 78, 162],
    note: "Alternatif instansi / tahun lahir genap",
  },
  {
    key: "putih",
    label: "Putih Polos",
    hex: "#FFFFFF",
    rgb: [255, 255, 255],
    note: "Untuk dokumen tambahan tertentu",
  },
];

const RATIO_SPECS: Record<RatioKey, { label: string; width: number; height: number; maxKb: number }> = {
  "3x4": { label: "3x4 (472 x 630 px)", width: 472, height: 630, maxKb: 200 },
  "4x6": { label: "4x6 (472 x 708 px)", width: 472, height: 708, maxKb: 200 },
};

function median(values: number[]): number {
  if (values.length === 0) return 240;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function colorDist(r1: number, g1: number, b1: number, r2: number, g2: number, b2: number): number {
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

function formatKb(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function PasfotoBgTool() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputBytes, setOutputBytes] = useState<number>(0);
  const [bgKey, setBgKey] = useState<BgColorKey>("merah");
  const [ratio, setRatio] = useState<RatioKey>("3x4");
  const [verticalOffset, setVerticalOffset] = useState<number>(22);
  const [tolerance, setTolerance] = useState<number>(48);
  const [feather, setFeather] = useState<number>(3);
  const [processing, setProcessing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const prevSourceUrl = useRef<string | null>(null);
  const prevOutputUrl = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (prevSourceUrl.current) URL.revokeObjectURL(prevSourceUrl.current);
      if (prevOutputUrl.current) URL.revokeObjectURL(prevOutputUrl.current);
    };
  }, []);

  const processPhoto = async (
    img: HTMLImageElement,
    selectedBg: BgColorKey,
    selectedRatio: RatioKey,
    offsetPct: number,
    tol: number,
    featherVal: number
  ) => {
    setProcessing(true);
    setErrorMsg(null);
    try {
      const spec = RATIO_SPECS[selectedRatio];
      const bg = BG_OPTIONS.find((item) => item.key === selectedBg) ?? BG_OPTIONS[0];
      const targetW = spec.width;
      const targetH = spec.height;
      const targetAspect = targetW / targetH;

      const srcW = img.naturalWidth || img.width;
      const srcH = img.naturalHeight || img.height;
      if (!srcW || !srcH) throw new Error("Dimensi gambar tidak terbaca.");

      let cropX = 0;
      let cropY = 0;
      let cropW = srcW;
      let cropH = srcH;

      const srcAspect = srcW / srcH;
      if (srcAspect > targetAspect) {
        cropW = Math.round(srcH * targetAspect);
        cropX = Math.round((srcW - cropW) / 2);
      } else {
        cropH = Math.round(srcW / targetAspect);
        const maxShift = Math.max(0, srcH - cropH);
        cropY = Math.round((maxShift * offsetPct) / 100);
      }

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Browser tidak mendukung pemrosesan Canvas.");

      ctx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, targetW, targetH);
      const imageData = ctx.getImageData(0, 0, targetW, targetH);
      const data = imageData.data;

      // Sample upper border pixels to estimate the plain wall background color
      const sampleR: number[] = [];
      const sampleG: number[] = [];
      const sampleB: number[] = [];

      for (let x = 0; x < targetW; x += 2) {
        const idx = x * 4;
        sampleR.push(data[idx]);
        sampleG.push(data[idx + 1]);
        sampleB.push(data[idx + 2]);
      }
      const sideLimit = Math.floor(targetH * 0.45);
      for (let y = 0; y < sideLimit; y += 2) {
        const leftIdx = y * targetW * 4;
        const rightIdx = (y * targetW + (targetW - 1)) * 4;
        sampleR.push(data[leftIdx], data[rightIdx]);
        sampleG.push(data[leftIdx + 1], data[rightIdx + 1]);
        sampleB.push(data[leftIdx + 2], data[rightIdx + 2]);
      }

      const bgR = median(sampleR);
      const bgG = median(sampleG);
      const bgB = median(sampleB);

      const totalPixels = targetW * targetH;
      const isBg = new Uint8Array(totalPixels);
      const visited = new Uint8Array(totalPixels);
      const queue = new Int32Array(totalPixels);
      let head = 0;
      let tail = 0;

      const strictThresh = tol * 1.45;
      const softThresh = tol * 2.15;
      const neighborStepThresh = Math.max(14, tol * 0.46);

      const trySeed = (px: number, py: number) => {
        const pos = py * targetW + px;
        if (visited[pos]) return;
        const idx = pos * 4;
        const d = colorDist(data[idx], data[idx + 1], data[idx + 2], bgR, bgG, bgB);
        if (d <= strictThresh) {
          visited[pos] = 1;
          isBg[pos] = 1;
          queue[tail++] = pos;
        }
      };

      for (let x = 0; x < targetW; x++) {
        trySeed(x, 0);
      }
      const seedHeight = Math.floor(targetH * 0.85);
      for (let y = 0; y < seedHeight; y++) {
        trySeed(0, y);
        trySeed(targetW - 1, y);
      }

      while (head < tail) {
        const cur = queue[head++];
        const cx = cur % targetW;
        const cy = (cur - cx) / targetW;
        const cIdx = cur * 4;
        const cr = data[cIdx];
        const cg = data[cIdx + 1];
        const cb = data[cIdx + 2];

        const neighbors = [
          cx > 0 ? cur - 1 : -1,
          cx + 1 < targetW ? cur + 1 : -1,
          cy > 0 ? cur - targetW : -1,
          cy + 1 < targetH ? cur + targetW : -1,
        ];

        for (let i = 0; i < 4; i++) {
          const next = neighbors[i];
          if (next < 0 || visited[next]) continue;
          const nIdx = next * 4;
          const nr = data[nIdx];
          const ng = data[nIdx + 1];
          const nb = data[nIdx + 2];
          const distGlobal = colorDist(nr, ng, nb, bgR, bgG, bgB);
          const distLocal = colorDist(nr, ng, nb, cr, cg, cb);

          if (distGlobal <= strictThresh || (distGlobal <= softThresh && distLocal <= neighborStepThresh)) {
            visited[next] = 1;
            isBg[next] = 1;
            queue[tail++] = next;
          }
        }
      }

      // Compute foreground alpha map (1 = keep foreground, 0 = replace with target background)
      const alpha = new Float32Array(totalPixels);
      for (let i = 0; i < totalPixels; i++) {
        alpha[i] = isBg[i] ? 0 : 1;
      }

      if (featherVal > 0) {
        const radius = Math.min(4, Math.max(1, Math.ceil(featherVal / 2.5)));
        const smoothed = new Float32Array(alpha);
        for (let y = radius; y < targetH - radius; y++) {
          for (let x = radius; x < targetW - radius; x++) {
            const p = y * targetW + x;
            // Only blur near boundary pixels to preserve sharpness
            const left = isBg[p - 1];
            const right = isBg[p + 1];
            const up = isBg[p - targetW];
            const down = isBg[p + targetW];
            if (left === right && up === down && left === up && left === isBg[p]) {
              continue;
            }
            let sum = 0;
            let count = 0;
            for (let dy = -radius; dy <= radius; dy++) {
              const row = (y + dy) * targetW;
              for (let dx = -radius; dx <= radius; dx++) {
                sum += alpha[row + x + dx];
                count++;
              }
            }
            smoothed[p] = sum / count;
          }
        }
        alpha.set(smoothed);
      }

      const [tr, tg, tb] = bg.rgb;
      for (let i = 0; i < totalPixels; i++) {
        const a = alpha[i];
        if (a < 1) {
          const idx = i * 4;
          data[idx] = Math.round(data[idx] * a + tr * (1 - a));
          data[idx + 1] = Math.round(data[idx + 1] * a + tg * (1 - a));
          data[idx + 2] = Math.round(data[idx + 2] * a + tb * (1 - a));
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);

      // Export JPG <= 200 KB
      let quality = 0.94;
      let finalBlob: Blob | null = null;
      while (quality >= 0.5) {
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), "image/jpeg", quality)
        );
        if (!blob) break;
        finalBlob = blob;
        if (blob.size <= spec.maxKb * 1024) break;
        quality -= 0.06;
      }

      if (!finalBlob) throw new Error("Gagal membuat file JPG hasil ganti background.");

      if (prevOutputUrl.current) URL.revokeObjectURL(prevOutputUrl.current);
      const nextUrl = URL.createObjectURL(finalBlob);
      prevOutputUrl.current = nextUrl;
      setOutputUrl(nextUrl);
      setOutputBytes(finalBlob.size);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal memproses latar pasfoto.");
    } finally {
      setProcessing(false);
    }
  };

  useEffect(() => {
    if (!imgRef.current) return;
    const timer = window.setTimeout(() => {
      if (imgRef.current) {
        void processPhoto(imgRef.current, bgKey, ratio, verticalOffset, tolerance, feather);
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [bgKey, ratio, verticalOffset, tolerance, feather]);

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Pilih file gambar JPG, PNG, atau WEBP.");
      return;
    }
    setErrorMsg(null);
    setSourceFile(file);

    if (prevSourceUrl.current) URL.revokeObjectURL(prevSourceUrl.current);
    const nextUrl = URL.createObjectURL(file);
    prevSourceUrl.current = nextUrl;
    setSourceUrl(nextUrl);

    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      void processPhoto(img, bgKey, ratio, verticalOffset, tolerance, feather);
    };
    img.onerror = () => {
      setErrorMsg("Gambar tidak dapat dibaca. Coba unggah foto JPG atau PNG lain.");
    };
    img.src = nextUrl;
  };

  const handleDownload = () => {
    if (!outputUrl) return;
    const a = document.createElement("a");
    a.href = outputUrl;
    a.download = `pasfoto-bg-${bgKey}-${ratio}-sscasn.jpg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const spec = RATIO_SPECS[ratio];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <section className="lg:col-span-5 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-5">
        <div>
          <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Ganti Warna Latar Pasfoto SSCASN
          </h2>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1 leading-relaxed">
            Ubah dinding polos di belakang pasfoto menjadi merah, biru, atau putih dan otomatis
            kompres ke JPG &le; 200 KB langsung di browser kamu.
          </p>
        </div>

        <label
          htmlFor="bg-foto-input"
          className="block w-full cursor-pointer rounded-2xl border-2 border-dashed border-[#117560]/50 hover:border-[#117560] bg-[#FAF9F5] dark:bg-[#0C100F] p-5 text-center transition-colors"
        >
          <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4] flex items-center justify-center" aria-hidden="true">
            <SmilUploadIcon key={sourceFile ? sourceFile.name : "idle"} className="w-5 h-5" />
          </div>
          <p className="text-sm font-extrabold text-[#117560] dark:text-[#5EEAD4]">
            {sourceFile ? "Ganti Foto Pasfoto Lain" : "Pilih Foto Wajah Berlatar Polos"}
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] mt-1">
            JPG, PNG, WEBP · Foto tetap privat di perangkat kamu
          </p>
          <input
            id="bg-foto-input"
            type="file"
            accept="image/*"
            onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
            className="sr-only"
          />
        </label>

        {errorMsg && (
          <p role="alert" className="text-xs font-bold text-rose-700 dark:text-rose-300">
            {errorMsg}
          </p>
        )}

        <div className="space-y-2">
          <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            1. Pilih Warna Latar Belakang
          </p>
          <div className="grid grid-cols-3 gap-2">
            {BG_OPTIONS.map((opt) => {
              const active = bgKey === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setBgKey(opt.key)}
                  className={`min-h-[56px] p-2.5 rounded-xl border text-left transition-colors ${
                    active
                      ? "border-[#117560] dark:border-[#5EEAD4] bg-[#EBF3EF] dark:bg-[#172420]"
                      : "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-[#117560]"
                  }`}
                >
                  <span
                    className="block w-full h-4 rounded border border-black/15 mb-1.5"
                    style={{ backgroundColor: opt.hex }}
                    aria-hidden="true"
                  />
                  <span className="block text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            2. Ukuran Pasfoto Output
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(["3x4", "4x6"] as RatioKey[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRatio(r)}
                className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold transition-colors ${
                  ratio === r
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                    : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD]"
                }`}
              >
                {RATIO_SPECS[r].label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-bold">
              <label htmlFor="bg-tolerance">Toleransi Penghapusan Latar</label>
              <span className="tabular-nums text-[#0F6855] dark:text-[#6EE0CC]">{tolerance}</span>
            </div>
            <input
              id="bg-tolerance"
              type="range"
              min={18}
              max={105}
              value={tolerance}
              onChange={(e) => setTolerance(Number(e.target.value))}
              className="w-full accent-[#117560] dark:accent-[#5EEAD4]"
            />
            <p className="text-[11px] text-[#525E59] dark:text-[#869B93]">
              Geser ke kanan jika masih ada bayangan dinding; geser ke kiri jika bagian pakaian ikut
              terganti.
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-bold">
              <label htmlFor="bg-feather">Kehalusan Tepi Rambut &amp; Bahu</label>
              <span className="tabular-nums text-[#0F6855] dark:text-[#6EE0CC]">{feather}</span>
            </div>
            <input
              id="bg-feather"
              type="range"
              min={0}
              max={10}
              value={feather}
              onChange={(e) => setFeather(Number(e.target.value))}
              className="w-full accent-[#117560] dark:accent-[#5EEAD4]"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-bold">
              <label htmlFor="bg-crop-y">Posisi Crop Vertikal</label>
              <span className="tabular-nums text-[#0F6855] dark:text-[#6EE0CC]">
                {verticalOffset}%
              </span>
            </div>
            <input
              id="bg-crop-y"
              type="range"
              min={0}
              max={100}
              value={verticalOffset}
              onChange={(e) => setVerticalOffset(Number(e.target.value))}
              className="w-full accent-[#117560] dark:accent-[#5EEAD4]"
            />
          </div>
        </div>

        <p className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3 text-[11px] text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
          Tips hasil rapi: gunakan foto berlatar dinding polos (putih, abu, atau krem) dengan
          pakaian kemeja putih/gelap yang warnanya tidak menyatu dengan dinding.
        </p>
      </section>

      <section className="lg:col-span-7 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Pratinjau Sebelum &amp; Sesudah
            </h3>
            {outputBytes > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] text-xs font-bold tabular-nums">
                <IconCheckCircle className="w-3.5 h-3.5" />
                {formatKb(outputBytes)} (Maks {spec.maxKb} KB)
              </span>
            )}
          </div>

          {!sourceUrl ? (
            <div className="rounded-2xl border border-dashed border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] p-10 text-center space-y-2">
              <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                Belum ada foto yang dipilih
              </p>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] max-w-md mx-auto">
                Pilih foto pasfoto dari HP atau laptop di panel kiri untuk melihat pratinjau latar
                merah, biru, atau putih secara instan.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#525E59] dark:text-[#9FB2AA]">Foto Asli</p>
                <div className="rounded-xl overflow-hidden border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] aspect-[3/4] flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sourceUrl}
                    alt="Pratinjau foto asli sebelum ganti latar"
                    width={300}
                    height={400}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                  Hasil Latar {BG_OPTIONS.find((b) => b.key === bgKey)?.label} ({ratio})
                </p>
                <div className="rounded-xl overflow-hidden border border-[#CADED5] dark:border-[#28443C] bg-[#FAF9F5] dark:bg-[#0C100F] aspect-[3/4] flex items-center justify-center relative">
                  {processing && (
                    <span className="absolute inset-0 bg-black/30 text-white text-xs font-bold flex items-center justify-center">
                      Memproses latar...
                    </span>
                  )}
                  {outputUrl && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={outputUrl}
                      alt={`Hasil pasfoto berlatar ${bgKey}`}
                      width={300}
                      height={400}
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
            Format output: JPG {spec.width} x {spec.height} px · siap unggah ke SSCASN.
          </p>
          <button
            type="button"
            disabled={!outputUrl || processing}
            onClick={handleDownload}
            className="btn-cpns-tactile inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {processing ? (
              <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />
            ) : (
              <SmilDownloadIcon key={outputUrl ?? "idle"} className="w-4 h-4 shrink-0" />
            )}
            <span>{processing ? "Memproses..." : "Unduh Pasfoto JPG"}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
