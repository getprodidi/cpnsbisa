"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { IconCheckCircle, IconShield, IconUpload } from "@/components/Icons";

type MeteraiMode = "emeterai" | "tempel";

interface BoxPos {
  x: number; // % from left (0..100)
  y: number; // % from top (0..100)
}

// Proportions on A4 (210mm x 297mm):
// e-Meterai QR box ~ 34mm x 34mm => 16.2% W x 11.4% H
// Meterai Tempel box ~ 36mm x 24mm => 17.1% W x 8.1% H
// Signature area ~ 58mm x 28mm => 27.6% W x 9.4% H
const A4_W_MM = 210;
const A4_H_MM = 297;

const BOX_DIMS = {
  emeterai: { wPct: 16.2, hPct: 11.4 },
  tempel: { wPct: 17.1, hPct: 8.1 },
  ttd: { wPct: 27.6, hPct: 9.4 },
};

const IDEAL_POSITIONS: Record<MeteraiMode, { meterai: BoxPos; ttd: BoxPos }> = {
  emeterai: {
    meterai: { x: 46, y: 75.5 },
    ttd: { x: 66, y: 76.5 },
  },
  tempel: {
    meterai: { x: 52, y: 77 },
    ttd: { x: 61, y: 76.5 },
  },
};

const WRONG_POSITIONS: Record<MeteraiMode, { meterai: BoxPos; ttd: BoxPos }> = {
  emeterai: {
    meterai: { x: 52, y: 75.5 },
    ttd: { x: 56, y: 76.5 },
  },
  tempel: {
    meterai: { x: 42, y: 77 },
    ttd: { x: 66, y: 76.5 },
  },
};

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function EMeteraiOverlayTool() {
  const [mode, setMode] = useState<MeteraiMode>("emeterai");
  const [meteraiPos, setMeteraiPos] = useState<BoxPos>(IDEAL_POSITIONS.emeterai.meterai);
  const [ttdPos, setTtdPos] = useState<BoxPos>(IDEAL_POSITIONS.emeterai.ttd);

  // Uploaded scan preview (image or PDF metadata)
  const [docFileName, setDocFileName] = useState<string | null>(null);
  const [docImageUrl, setDocImageUrl] = useState<string | null>(null);
  const [docPdfUrl, setDocPdfUrl] = useState<string | null>(null);
  const [docError, setDocError] = useState<string | null>(null);
  const docUrlRef = useRef<string | null>(null);

  // Dragging state
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState<null | {
    target: "meterai" | "ttd";
    offsetX: number;
    offsetY: number;
  }>(null);

  // Pre-submit anti-invalid checklist
  const [checks, setChecks] = useState<Record<string, boolean>>({
    signedFirst: false,
    scannedAndCompressed: false,
    stampedLast: false,
    noRecompress: false,
  });

  useEffect(() => {
    return () => {
      if (docUrlRef.current) URL.revokeObjectURL(docUrlRef.current);
    };
  }, []);

  const meteraiDim = BOX_DIMS[mode];
  const ttdDim = BOX_DIMS.ttd;

  function handleModeChange(nextMode: MeteraiMode) {
    setMode(nextMode);
    setMeteraiPos(IDEAL_POSITIONS[nextMode].meterai);
    setTtdPos(IDEAL_POSITIONS[nextMode].ttd);
  }

  function handleApplyIdeal() {
    setMeteraiPos(IDEAL_POSITIONS[mode].meterai);
    setTtdPos(IDEAL_POSITIONS[mode].ttd);
  }

  function handleApplyWrongDemo() {
    setMeteraiPos(WRONG_POSITIONS[mode].meterai);
    setTtdPos(WRONG_POSITIONS[mode].ttd);
  }

  function handleFileUpload(file: File | null) {
    if (!file) return;
    setDocError(null);
    if (file.size > 20 * 1024 * 1024) {
      setDocError("Ukuran file terlalu besar (maksimal 20 MB).");
      return;
    }

    const isImg = file.type.startsWith("image/");
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isImg && !isPdf) {
      setDocError("Pilih foto/scan surat (JPG, PNG, WEBP) atau file PDF.");
      return;
    }

    if (docUrlRef.current) {
      URL.revokeObjectURL(docUrlRef.current);
      docUrlRef.current = null;
    }

    const url = URL.createObjectURL(file);
    docUrlRef.current = url;
    setDocFileName(file.name);
    if (isImg) {
      setDocImageUrl(url);
      setDocPdfUrl(null);
    } else {
      setDocPdfUrl(url);
      setDocImageUrl(null);
    }
  }

  function clearUploadedDoc() {
    if (docUrlRef.current) {
      URL.revokeObjectURL(docUrlRef.current);
      docUrlRef.current = null;
    }
    setDocFileName(null);
    setDocImageUrl(null);
    setDocPdfUrl(null);
    setDocError(null);
  }

  // Pointer drag handlers on A4 sheet
  function startDrag(target: "meterai" | "ttd", e: React.PointerEvent<HTMLDivElement>) {
    const rect = sheetRef.current?.getBoundingClientRect();
    if (!rect) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pointerXPct = ((e.clientX - rect.left) / rect.width) * 100;
    const pointerYPct = ((e.clientY - rect.top) / rect.height) * 100;
    const cur = target === "meterai" ? meteraiPos : ttdPos;
    setDragging({
      target,
      offsetX: pointerXPct - cur.x,
      offsetY: pointerYPct - cur.y,
    });
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    const rect = sheetRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pointerXPct = ((e.clientX - rect.left) / rect.width) * 100;
    const pointerYPct = ((e.clientY - rect.top) / rect.height) * 100;
    const dim = dragging.target === "meterai" ? meteraiDim : ttdDim;
    const nextX = clamp(pointerXPct - dragging.offsetX, 2, 98 - dim.wPct);
    const nextY = clamp(pointerYPct - dragging.offsetY, 4, 96 - dim.hPct);
    const rounded = { x: Math.round(nextX * 10) / 10, y: Math.round(nextY * 10) / 10 };
    if (dragging.target === "meterai") setMeteraiPos(rounded);
    else setTtdPos(rounded);
  }

  function stopDrag() {
    setDragging(null);
  }

  // Real geometric compliance calculation in millimeters on A4
  const evaluation = useMemo(() => {
    const mLeft = (meteraiPos.x / 100) * A4_W_MM;
    const mRight = ((meteraiPos.x + meteraiDim.wPct) / 100) * A4_W_MM;
    const mTop = (meteraiPos.y / 100) * A4_H_MM;
    const mBottom = ((meteraiPos.y + meteraiDim.hPct) / 100) * A4_H_MM;

    const tLeft = (ttdPos.x / 100) * A4_W_MM;
    const tRight = ((ttdPos.x + ttdDim.wPct) / 100) * A4_W_MM;
    const tTop = (ttdPos.y / 100) * A4_H_MM;
    const tBottom = ((ttdPos.y + ttdDim.hPct) / 100) * A4_H_MM;

    const overlapW = Math.max(0, Math.min(mRight, tRight) - Math.max(mLeft, tLeft));
    const overlapH = Math.max(0, Math.min(mBottom, tBottom) - Math.max(mTop, tTop));
    const overlapAreaMm2 = overlapW * overlapH;
    const meteraiAreaMm2 = (mRight - mLeft) * (mBottom - mTop);
    const overlapPctOfMeterai = meteraiAreaMm2 > 0 ? (overlapAreaMm2 / meteraiAreaMm2) * 100 : 0;

    // Minimum distance between boxes (0 if touching/overlapping)
    const dx = Math.max(0, mLeft - tRight, tLeft - mRight);
    const dy = Math.max(0, mTop - tBottom, tTop - mBottom);
    const gapMm = Math.hypot(dx, dy);

    const meteraiIsLeft = mLeft + (mRight - mLeft) / 2 < tLeft + (tRight - tLeft) / 2;

    if (mode === "emeterai") {
      if (overlapAreaMm2 > 0) {
        return {
          status: "danger" as const,
          badge: "BAHAYA TMS: MENYENTUH QR",
          title: "Tanda tangan menimpa kotak e-Meterai / QR Code!",
          detail:
            "Untuk e-Meterai, tanda tangan (baik basah hasil scan maupun e-Sign resmi) dilarang menyentuh kotak atau QR Code e-Meterai agar verifikasi Peruri tidak gagal.",
          gapMm: 0,
          overlapPct: Math.round(overlapPctOfMeterai),
        };
      }
      if (gapMm < 3) {
        return {
          status: "warn" as const,
          badge: "TERLALU MEPET",
          title: `Jarak masih terlalu rapat (${gapMm.toFixed(1)} mm)`,
          detail:
            "Beri jarak aman minimal 3 sampai 8 mm antara kotak e-Meterai di kiri dan tanda tangan di kanan agar tidak terserempet saat pembubuhan.",
          gapMm: Number(gapMm.toFixed(1)),
          overlapPct: 0,
        };
      }
      if (!meteraiIsLeft) {
        return {
          status: "warn" as const,
          badge: "AMAN, DISARANKAN KIRI",
          title: `Tidak menimpa QR (jarak ${gapMm.toFixed(1)} mm), posisi terbalik`,
          detail:
            "Kotak e-Meterai sudah bebas dari tanda tangan, namun penempatan paling rapi dan standar di SSCASN adalah e-Meterai di kiri dan tanda tangan di kanan.",
          gapMm: Number(gapMm.toFixed(1)),
          overlapPct: 0,
        };
      }
      return {
        status: "pass" as const,
        badge: "POSISI AMAN ANTI-TMS",
        title: `Sampingan rapi: jarak aman ${gapMm.toFixed(1)} mm dari QR`,
        detail:
          "e-Meterai berada bersih di sisi kiri dan tanda tangan di sisi kanan tanpa menyentuh kotak QR. Pastikan e-Meterai dipasang paling akhir setelah PDF selesai dikompres.",
        gapMm: Number(gapMm.toFixed(1)),
        overlapPct: 0,
      };
    }

    // Mode: Meterai Tempel Fisik
    if (overlapPctOfMeterai < 15) {
      return {
        status: "danger" as const,
        badge: "BELUM SAH (TEMPEL FISIK)",
        title: "Tanda tangan belum mengenai permukaan meterai tempel",
        detail:
          "Aturan meterai tempel fisik berkebalikan dengan e-Meterai: goresan tanda tangan basah wajib mengenai sebagian permukaan meterai tempel dan sebagian kertas surat.",
        gapMm: Number(gapMm.toFixed(1)),
        overlapPct: Math.round(overlapPctOfMeterai),
      };
    }
    if (overlapPctOfMeterai > 88) {
      return {
        status: "warn" as const,
        badge: "TERLALU PENUH DI METERAI",
        title: "Tanda tangan hampir seluruhnya di dalam kotak meterai",
        detail:
          "Geser tanda tangan sedikit ke kanan agar sebagian goresan mengenai meterai dan sebagian besar tetap tampak jelas di atas kertas surat.",
        gapMm: 0,
        overlapPct: Math.round(overlapPctOfMeterai),
      };
    }
    return {
      status: "pass" as const,
      badge: "POSISI SAH METERAI TEMPEL",
      title: `Tanda tangan mengenai ${Math.round(overlapPctOfMeterai)}% meterai & lanjut ke kertas`,
      detail:
        "Posisi tepat untuk meterai tempel fisik Rp10.000. Gunakan pulpen tinta hitam agar hasil scan tajam dan mudah dibaca verifikator instansi.",
      gapMm: 0,
      overlapPct: Math.round(overlapPctOfMeterai),
    };
  }, [meteraiPos, ttdPos, meteraiDim, ttdDim, mode]);

  const completedCheckCount = Object.values(checks).filter(Boolean).length;

  return (
    <div className="space-y-5">
      {/* Mode Switcher + Quick Actions */}
      <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Simulasi &amp; Cek Posisi e-Meterai vs Meterai Tempel (Anti-TMS)
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
              Geser kotak meterai dan tanda tangan langsung di kertas A4 (atau unggah scan suratmu
              sendiri secara lokal) untuk cek apakah posisinya sudah lolos aturan SSCASN 2026.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={handleApplyIdeal}
              className="min-h-[44px] px-3.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors"
            >
              Atur Posisi Ideal
            </button>
            <button
              type="button"
              onClick={handleApplyWrongDemo}
              className="min-h-[44px] px-3.5 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] dark:bg-rose-950/50 dark:hover:bg-rose-950 border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs font-bold transition-colors"
            >
              Lihat Contoh Salah
            </button>
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => handleModeChange("emeterai")}
            aria-pressed={mode === "emeterai"}
            className={`min-h-[48px] text-left p-3.5 rounded-xl border transition-colors ${
              mode === "emeterai"
                ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                Mode e-Meterai Elektronik (Rp10.000)
              </span>
              <span className="px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950/60 text-purple-800 dark:text-purple-200 text-[11px] font-bold">
                Dilarang Menimpa QR
              </span>
            </div>
            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
              Berlaku untuk TTD basah hasil scan maupun e-Sign resmi. e-Meterai di kiri, TTD di kanan.
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleModeChange("tempel")}
            aria-pressed={mode === "tempel"}
            className={`min-h-[48px] text-left p-3.5 rounded-xl border transition-colors ${
              mode === "tempel"
                ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                Mode Meterai Tempel Fisik (Rp10.000)
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 text-[11px] font-bold">
                Wajib Kena Meterai
              </span>
            </div>
            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
              Kebalikan dari e-Meterai: goresan pulpen wajib mengenai sebagian meterai &amp; sebagian kertas.
            </p>
          </button>
        </div>
      </div>

      {/* Main Workspace: Interactive A4 Preview + Live Verdict & Sliders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Interactive A4 Canvas */}
        <section className="lg:col-span-7 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                Pratinjau Kertas A4 (Seret kotak untuk menguji posisi)
              </p>
              <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
                {docFileName
                  ? `Menampilkan berkas lokal: ${docFileName}`
                  : "Menggunakan simulasi Surat Lamaran CPNS 2026 A4"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label
                htmlFor="emeterai-doc-upload"
                className="cursor-pointer inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] hover:border-[#117560] border border-[#D4D8D2] dark:border-[#34433E] text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
              >
                <IconUpload className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#5EEAD4]" />
                <span>{docFileName ? "Ganti Surat" : "Unggah Scan / PDF"}</span>
                <input
                  id="emeterai-doc-upload"
                  type="file"
                  accept="image/*,application/pdf,.pdf"
                  onChange={(e) => handleFileUpload(e.target.files?.[0] ?? null)}
                  className="sr-only"
                />
              </label>
              {docFileName && (
                <button
                  type="button"
                  onClick={clearUploadedDoc}
                  className="min-h-[44px] px-3 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] hover:text-rose-600"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {docError && (
            <p className="text-xs font-bold text-rose-600 dark:text-rose-400">{docError}</p>
          )}

          {/* A4 Sheet Container */}
          <div
            ref={sheetRef}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
            className="relative w-full max-w-[560px] mx-auto aspect-[210/297] rounded-xl border-2 border-[#CFCBC0] dark:border-[#34433E] bg-white text-[#17171A] shadow-sm overflow-hidden select-none touch-none"
          >
            {/* Background layer: Uploaded scan OR Uploaded PDF OR Simulated A4 Surat Lamaran */}
            {docImageUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={docImageUrl}
                width={560}
                height={792}
                alt="Pratinjau dokumen surat lamaran milik peserta"
                className="absolute inset-0 w-full h-full object-contain bg-white pointer-events-none"
              />
            ) : docPdfUrl ? (
              <div className="absolute inset-0 bg-white">
                <object
                  data={`${docPdfUrl}#toolbar=0&navpanes=0&view=Fit`}
                  type="application/pdf"
                  aria-label="Pratinjau PDF surat lamaran"
                  className="w-full h-full pointer-events-none"
                >
                  <div className="p-6 text-center text-xs text-slate-600 space-y-2 mt-12">
                    <p className="font-bold">PDF lokal dimuat: {docFileName}</p>
                    <p>
                      Browser HP tidak menampilkan embed PDF secara langsung. Kamu tetap bisa
                      menguji tata letak proporsional A4 di kotak panduan ini.
                    </p>
                  </div>
                </object>
              </div>
            ) : (
              /* Crisp Simulated A4 Surat Lamaran CPNS 2026 */
              <div className="absolute inset-0 p-[7%] text-[9px] sm:text-[10.5px] leading-[1.45] text-[#1F2937] pointer-events-none">
                <div className="space-y-2.5">
                  <div className="text-right font-medium text-[#4B5563]">
                    Jakarta, 9 Desember 2026
                  </div>
                  <div>
                    <p className="font-bold">Perihal : Lamaran Seleksi CPNS Tahun Anggaran 2026</p>
                    <p className="mt-1">Kepada Yth. Pejabat Pembina Kepegawaian</p>
                    <p>Instansi Tujuan CPNS 2026 di Jakarta</p>
                  </div>
                  <p>
                    Dengan hormat, saya yang bertanda tangan di bawah ini mengajukan permohonan
                    untuk mengikuti seleksi pengadaan CPNS Tahun Anggaran 2026:
                  </p>
                  <div className="pl-2 space-y-0.5 text-[#374151]">
                    <p>Nama Lengkap : [Nama Pelamar Sesuai Ijazah]</p>
                    <p>Tempat, Tgl Lahir : [Kota, Tanggal Lahir]</p>
                    <p>Pendidikan : [S-1 / D-III / SLTA Sesuai Kualifikasi]</p>
                    <p>Jabatan Dilamar : [Formasi Pilihan SSCASN 2026]</p>
                  </div>
                  <p>
                    Sebagai bahan pertimbangan, bersama ini saya lampirkan dokumen persyaratan
                    administrasi yang diunggah melalui portal SSCASN BKN.
                  </p>
                  <p>
                    Demikian surat lamaran ini saya buat dengan sebenarnya. Atas perhatian Bapak/Ibu
                    saya ucapkan terima kasih.
                  </p>
                </div>

                {/* Percentage-locked Signature Block Area (zero overlap across mobile & desktop) */}
                <p
                  style={{ top: "68.5%", left: "44%", width: "50%" }}
                  className="absolute text-center font-semibold"
                >
                  Hormat saya,
                </p>
                <p
                  style={{ top: "89.5%", left: "44%", width: "50%" }}
                  className="absolute text-center font-bold underline"
                >
                  [Nama Lengkap Pelamar]
                </p>
              </div>
            )}

            {/* Draggable Meterai Box */}
            <div
              role="group"
              aria-label={mode === "emeterai" ? "Kotak e-Meterai QR" : "Kotak Meterai Tempel"}
              onPointerDown={(e) => startDrag("meterai", e)}
              style={{
                left: `${meteraiPos.x}%`,
                top: `${meteraiPos.y}%`,
                width: `${meteraiDim.wPct}%`,
                height: `${meteraiDim.hPct}%`,
              }}
              className={`absolute cursor-grab active:cursor-grabbing rounded-md border-2 flex flex-col items-center justify-center p-1 text-center shadow-sm transition-shadow ${
                mode === "emeterai"
                  ? evaluation.status === "danger"
                    ? "bg-rose-100/90 border-rose-600 text-rose-900"
                    : "bg-purple-100/90 border-purple-700 text-purple-950"
                  : "bg-emerald-100/90 border-dashed border-emerald-700 text-emerald-950"
              }`}
            >
              <span className="text-[8px] sm:text-[9px] font-black leading-none tracking-tight">
                {mode === "emeterai" ? "e-METERAI" : "METERAI"}
              </span>
              <span className="text-[10px] sm:text-[12px] font-black leading-tight tabular-nums">
                10000
              </span>
              <span className="text-[7px] sm:text-[8px] font-bold leading-none opacity-80">
                {mode === "emeterai" ? "QR PERURI" : "TEMPEL"}
              </span>
            </div>

            {/* Draggable TTD Box */}
            <div
              role="group"
              aria-label="Area Tanda Tangan Pelamar"
              onPointerDown={(e) => startDrag("ttd", e)}
              style={{
                left: `${ttdPos.x}%`,
                top: `${ttdPos.y}%`,
                width: `${ttdDim.wPct}%`,
                height: `${ttdDim.hPct}%`,
              }}
              className={`absolute cursor-grab active:cursor-grabbing rounded-md border-2 border-dashed flex flex-col items-center justify-center p-1 transition-shadow ${
                evaluation.status === "danger"
                  ? "bg-rose-50/75 border-rose-600"
                  : "bg-[#FFFDF7]/75 border-[#0F6855]"
              }`}
            >
              <svg
                viewBox="0 0 180 62"
                className="w-[88%] h-[72%] pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 10 46 C 22 14, 42 8, 46 30 C 50 50, 32 54, 42 38 C 52 22, 68 12, 76 32 C 84 48, 94 26, 108 24 C 122 22, 118 42, 134 34 C 148 26, 160 18, 170 28 M 24 54 Q 94 44, 164 50"
                  stroke={evaluation.status === "danger" ? "#DC2626" : "#111827"}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[7px] sm:text-[8px] font-extrabold text-[#111827] leading-none">
                AREA TTD
              </span>
            </div>
          </div>
        </section>

        {/* Right Side: Live Verdict + Keyboard Sliders + Anti-Invalid Checklist */}
        <aside className="lg:col-span-5 space-y-4">
          {/* Live Compliance Verdict Card */}
          <div
            role="status"
            aria-live="polite"
            className={`rounded-2xl p-5 border-2 space-y-2 ${
              evaluation.status === "pass"
                ? "bg-[#ECFDF5] dark:bg-emerald-950/35 border-emerald-500 dark:border-emerald-700"
                : evaluation.status === "warn"
                  ? "bg-amber-50 dark:bg-amber-950/35 border-amber-500 dark:border-amber-700"
                  : "bg-rose-50 dark:bg-rose-950/35 border-rose-500 dark:border-rose-700"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${
                  evaluation.status === "pass"
                    ? "bg-[#15803D] text-white"
                    : evaluation.status === "warn"
                      ? "bg-amber-600 text-white"
                      : "bg-rose-600 text-white"
                }`}
              >
                {evaluation.badge}
              </span>
              <span className="text-xs font-bold tabular-nums text-[#3B4A45] dark:text-[#D8E2DD]">
                {mode === "emeterai"
                  ? `Jarak ke QR: ${evaluation.gapMm} mm`
                  : `Overlap meterai: ${evaluation.overlapPct}%`}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              {evaluation.title}
            </h3>
            <p className="text-xs text-[#3B4A45] dark:text-[#C5D3CD] leading-relaxed">
              {evaluation.detail}
            </p>
          </div>

          {/* Precision Keyboard Controls */}
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-4">
            <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Geser Presisi (Ramah Keyboard &amp; HP)
            </h3>

            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <label htmlFor="meterai-x">
                    Posisi Kiri-Kanan {mode === "emeterai" ? "e-Meterai" : "Meterai Tempel"}
                  </label>
                  <span className="tabular-nums text-[#0F6855] dark:text-[#5EEAD4]">
                    {Math.round(meteraiPos.x)}%
                  </span>
                </div>
                <input
                  id="meterai-x"
                  type="range"
                  min={4}
                  max={Math.round(96 - meteraiDim.wPct)}
                  value={Math.round(meteraiPos.x)}
                  onChange={(e) => setMeteraiPos((p) => ({ ...p, x: Number(e.target.value) }))}
                  className="w-full accent-[#117560]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <label htmlFor="ttd-x">Posisi Kiri-Kanan Tanda Tangan</label>
                  <span className="tabular-nums text-[#0F6855] dark:text-[#5EEAD4]">
                    {Math.round(ttdPos.x)}%
                  </span>
                </div>
                <input
                  id="ttd-x"
                  type="range"
                  min={4}
                  max={Math.round(96 - ttdDim.wPct)}
                  value={Math.round(ttdPos.x)}
                  onChange={(e) => setTtdPos((p) => ({ ...p, x: Number(e.target.value) }))}
                  className="w-full accent-[#117560]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <label htmlFor="both-y">Posisi Atas-Bawah Area TTD &amp; Meterai</label>
                  <span className="tabular-nums text-[#0F6855] dark:text-[#5EEAD4]">
                    {Math.round(meteraiPos.y)}%
                  </span>
                </div>
                <input
                  id="both-y"
                  type="range"
                  min={15}
                  max={84}
                  value={Math.round(meteraiPos.y)}
                  onChange={(e) => {
                    const y = Number(e.target.value);
                    setMeteraiPos((p) => ({ ...p, y }));
                    setTtdPos((p) => ({ ...p, y: clamp(y + 0.5, 15, 86) }));
                  }}
                  className="w-full accent-[#117560]"
                />
              </div>
            </div>
          </div>

          {/* 4 Urutan Keramat Anti-Invalid */}
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <IconShield className="w-4 h-4 text-[#0F6855] dark:text-[#5EEAD4]" />
                <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                  Urutan Wajib Anti-Invalid e-Meterai
                </h3>
              </div>
              <span className="text-xs font-bold tabular-nums text-[#0F6855] dark:text-[#5EEAD4]">
                {completedCheckCount}/4
              </span>
            </div>

            <div className="space-y-2">
              {[
                {
                  key: "signedFirst",
                  label: "1. Tanda tangan dulu (basah tinta hitam atau e-Sign resmi Peruri/Privy)",
                },
                {
                  key: "scannedAndCompressed",
                  label: "2. Scan rapi & kompres PDF ke bawah batas SSCASN dulu",
                },
                {
                  key: "stampedLast",
                  label: "3. Baru terakhir tempel e-Meterai di sisi kiri TTD",
                },
                {
                  key: "noRecompress",
                  label: "4. Setelah e-Meterai menempel, JANGAN diedit atau dikompres lagi",
                },
              ].map((item) => {
                const checked = Boolean(checks[item.key]);
                return (
                  <label
                    key={item.key}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? "bg-[#EBF3EF]/70 dark:bg-[#172420] border-[#117560]/50 dark:border-[#5EEAD4]/50"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        setChecks((prev) => ({ ...prev, [item.key]: e.target.checked }))
                      }
                      className="mt-0.5 w-4 h-4 accent-[#117560] shrink-0"
                    />
                    <span className="text-xs font-semibold text-[#101A17] dark:text-[#E5ECE9] leading-snug">
                      {item.label}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3 text-[11.5px] text-[#3B4A45] dark:text-[#B3C3BC] space-y-1">
              <p className="font-extrabold text-[#101A17] dark:text-[#F2F7F4] flex items-center gap-1.5">
                <IconCheckCircle className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#5EEAD4] shrink-0" />
                Catatan TTD Basah vs e-Sign Resmi vs PNG Canva
              </p>
              <p className="leading-relaxed">
                e-Sign resmi bersertifikat elektronik (seperti Peruri Sign atau Privy) berbeda
                dengan asal menempel gambar PNG tanda tangan dari Canva. Jika ragu atau instansi
                tidak menjelaskan e-Sign, tanda tangan basah pulpen tinta hitam adalah pilihan
                paling aman.
              </p>
              <p className="pt-1">
                Butuh surat dengan spasi TTD &amp; e-Meterai rapi?{" "}
                <Link
                  href="/generator-surat"
                  className="font-bold text-[#0F6855] dark:text-[#5EEAD4] hover:underline"
                >
                  Buat di Generator Surat CPNS 2026
                </Link>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
