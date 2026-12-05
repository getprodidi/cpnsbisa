"use client";

import React, { useEffect, useRef, useState } from "react";
import { IconShield } from "@/components/Icons";
import { AnimatedCheckIcon, BreathCalmWidget, StrictStepTrack } from "@/components/UiMoments";

interface StrictPreFlightModalProps {
  packageTitle: string;
  /** False when the user already submitted this package, so no badge can be earned here. */
  strictBadgeEligible: boolean;
  cameraStream: MediaStream | null;
  cameraError: string | null;
  isFullscreen: boolean;
  fullscreenSupported: boolean;
  onRequestCamera: () => Promise<void>;
  onRequestFullscreen: () => Promise<void>;
  onConfirmStart: () => Promise<void> | void;
  onCancelExit: () => Promise<void> | void;
  starting?: boolean;
  startError?: string;
}

export function StrictPreFlightModal({
  packageTitle,
  strictBadgeEligible,
  cameraStream,
  cameraError,
  isFullscreen,
  fullscreenSupported,
  onRequestCamera,
  onRequestFullscreen,
  onConfirmStart,
  onCancelExit,
  starting = false,
  startError = "",
}: StrictPreFlightModalProps) {
  const [pledged, setPledged] = useState(false);
  const [requestingCam, setRequestingCam] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream]);

  const camReady = Boolean(cameraStream);
  const fsReady = !fullscreenSupported || isFullscreen;
  const allReady = camReady && fsReady && pledged;

  async function handleCamClick() {
    setRequestingCam(true);
    try {
      await onRequestCamera();
    } finally {
      setRequestingCam(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#0C100F]/95 backdrop-blur-sm overflow-y-auto flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-2xl overflow-hidden my-4">
        {/* Header */}
        <div className="bg-[#EBF3EF] dark:bg-[#172420] border-b border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] p-5 sm:p-6 space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold">
            <IconShield className="w-3.5 h-3.5 shrink-0" />
            <span>PERSIAPAN MODE UJIAN KETAT BKN</span>
          </span>
          <h2 className="font-editorial text-lg sm:text-xl font-semibold">{packageTitle}</h2>
          <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            {strictBadgeEligible
              ? "Selesaikan 3 verifikasi singkat di bawah untuk memulai ujian terverifikasi anti-curang."
              : "Selesaikan 3 verifikasi singkat di bawah untuk memulai ujian dengan pengawasan penuh."}
          </p>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* 3-Step Animated Verification Track */}
          <StrictStepTrack
            steps={[
              { label: "Kamera Lokal", done: camReady },
              { label: "Layar Penuh", done: fsReady },
              { label: "Pakta Integritas", done: pledged },
            ]}
          />

          {/* Privacy assurance */}
          <div className="rounded-xl bg-[#DCFCE7] dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 px-4 py-3 text-xs font-bold text-[#14532D] dark:text-emerald-200">
            Privasi 100% Terjamin: Kamera hanya berjalan secara lokal di browser kamu sebagai
            pengawas mandiri. Tidak ada foto atau video yang direkam maupun dikirim ke server.
          </div>

          {/* Badge rule */}
          <div
            className={`rounded-xl border px-4 py-3 text-xs font-bold ${
              strictBadgeEligible
                ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560]/30 text-[#0F6855] dark:text-[#5EEAD4]"
                : "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-200"
            }`}
          >
            {strictBadgeEligible
              ? "Info: Ini pengumpulan pertama kamu di paket ini, jadi badge Terverifikasi masih bisa kamu dapat. Badge hanya diberikan sekali per paket: kalau kamera terputus atau kamu keluar layar penuh, badge tidak bisa diambil lagi di paket ini."
              : "Info: Kamu sudah pernah mengumpulkan paket ini. Sesi Mode Ketat ini tetap berjalan dengan pengawasan kamera & layar penuh, tetapi tidak lagi mendapat badge Terverifikasi karena pembahasan soalnya sudah terbuka."}
          </div>

          {/* Step 1: Camera */}
          <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-extrabold">1. Aktifkan Kamera Pengawas Lokal</p>
                <p className="text-xs text-[#3B4A45] dark:text-slate-400">
                  Kamera wajib tetap menyala dan tidak tertutup selama sesi ujian berlangsung.
                </p>
              </div>
              {camReady ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-xs font-extrabold">
                  <AnimatedCheckIcon checked className="w-3.5 h-3.5" />
                  <span>Kamera Aktif</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleCamClick}
                  disabled={requestingCam}
                  className="min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs font-extrabold disabled:opacity-50 transition-colors"
                >
                  {requestingCam ? "Meminta Izin..." : "Nyalakan Kamera"}
                </button>
              )}
            </div>

            {cameraError && (
              <p className="text-xs font-bold text-rose-600 dark:text-rose-400">{cameraError}</p>
            )}

            {camReady && (
              <div className="flex items-center gap-4 pt-1">
                <div className="w-36 h-24 rounded-xl overflow-hidden bg-slate-900 border-2 border-emerald-500 shrink-0">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover scale-x-[-1]"
                  />
                </div>
                <p className="text-xs text-[#3B4A45] dark:text-slate-300 leading-relaxed">
                  Pastikan wajahmu terlihat jelas dan ruangan cukup terang agar tidak terdeteksi
                  kamera tertutup.
                </p>
              </div>
            )}
          </div>

          {/* Step 2: Fullscreen */}
          <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-extrabold">2. Masuk Layar Penuh (Fullscreen)</p>
              <p className="text-xs text-[#3B4A45] dark:text-slate-400">
                {fullscreenSupported
                  ? "Keluar layar penuh atau pindah tab browser akan tercatat sebagai pelanggaran (maks 3x)."
                  : "Perangkat ini menggunakan mode layar penuh otomatis berbasis fokus tab."}
              </p>
            </div>
            {fsReady ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-xs font-extrabold">
                <AnimatedCheckIcon checked className="w-3.5 h-3.5" />
                <span>Siap Fokus</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={onRequestFullscreen}
                className="min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
              >
                Aktifkan Layar Penuh
              </button>
            )}
          </div>

          {/* Step 3: Digital Integrity Pledge */}
          <label className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] p-4 flex items-start gap-3 cursor-pointer hover:border-[#117560]">
            <input
              type="checkbox"
              checked={pledged}
              onChange={(e) => setPledged(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#117560] shrink-0"
            />
            <span className="text-xs sm:text-sm text-[#101A17] dark:text-slate-200 leading-relaxed">
              <strong>3. Pakta Integritas:</strong> Saya berjanji mengerjakan simulasi ini secara
              jujur tanpa membuka tab lain, tanpa bantuan AI/catatan, dan memahami bahwa{" "}
              <strong>3 kali pelanggaran akan otomatis mengumpulkan ujian</strong>.
            </span>
          </label>

          {/* Optional 4-second calm breathing focus aid */}
          <BreathCalmWidget />

          {startError && (
            <p role="alert" className="text-xs font-bold text-rose-600 dark:text-rose-400">
              {startError}
            </p>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={cancelling || starting}
              onClick={async () => {
                setCancelling(true);
                try {
                  await onCancelExit();
                } finally {
                  setCancelling(false);
                }
              }}
              className="min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-xs sm:text-sm font-bold text-[#3B4A45] dark:text-slate-300 hover:border-rose-400 disabled:opacity-50"
            >
              {cancelling ? "Membatalkan sesi..." : "Kembali"}
            </button>
            <button
              type="button"
              disabled={!allReady || starting || cancelling}
              onClick={onConfirmStart}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-40 text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
            >
              <IconShield className="w-4 h-4 shrink-0" />
              <span>{starting ? "Memuat soal ujian..." : "Mulai Ujian Ketat Sekarang"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
