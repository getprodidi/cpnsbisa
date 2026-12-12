"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { IconShield } from "@/components/Icons";
import { SmilSpinnerRingIcon } from "@/components/ThinkUiIcons";

interface StartExamButtonProps {
  packageId: string;
  label?: string;
  forceNew?: boolean;
  variant?: "primary" | "secondary";
  surface?: "default" | "dark";
  allowStrictMode?: boolean;
  strictRemaining?: number;
  strictLimit?: number;
  /** False once the user already submitted this package: only its first submission earns the badge. */
  strictBadgeEligible?: boolean;
  /** Enables optional extended CAT duration for visually impaired candidates (KepmenPANRB 674/2026: 130m SKD / 120m SKB). */
  allowNetraDuration?: boolean;
  netraMinutes?: 130 | 120;
}

export function StartExamButton({
  packageId,
  label = "Mulai Simulasi CAT",
  forceNew = false,
  variant = "primary",
  surface = "default",
  allowStrictMode = false,
  strictRemaining,
  strictLimit = 3,
  strictBadgeEligible,
  allowNetraDuration = false,
  netraMinutes = 130,
}: StartExamButtonProps) {
  const router = useRouter();
  const [loadingMode, setLoadingMode] = useState<"standard" | "strict" | null>(null);
  const [netraDuration, setNetraDuration] = useState(false);
  const [error, setError] = useState("");
  const strictExhausted = typeof strictRemaining === "number" && strictRemaining <= 0;

  async function handleStart(strictMode: boolean) {
    if (strictMode && strictExhausted) {
      setError(
        `Kuota Mode Ujian Ketat BKN untuk paket ini (0/${strictLimit} minggu ini) sudah habis. Reset Senin 00.00 WIB.`
      );
      return;
    }
    setError("");
    setLoadingMode(strictMode ? "strict" : "standard");
    try {
      const res = await fetch("/api/exams/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId,
          forceNew,
          strictMode,
          extendedDurationNetra: !strictMode && allowNetraDuration && netraDuration,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal memulai ujian.");
        return;
      }
      router.push(`/exam/${data.attemptId}`);
    } catch {
      setError("Koneksi bermasalah. Coba lagi.");
    } finally {
      setLoadingMode(null);
    }
  }

  const cls =
    variant === "primary"
      ? "btn-cpns-tactile w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl disabled:opacity-60 text-sm font-semibold"
      : "btn-cpns-tactile-ghost w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl disabled:opacity-60 text-sm font-semibold";

  const strictActiveCls =
    surface === "dark"
      ? "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#172420] hover:bg-[#1F312B] active:scale-[0.99] disabled:opacity-60 text-[#7FD9C8] border border-[#28443C] text-sm font-semibold transition-colors"
      : "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] hover:bg-[#DDECE4] dark:hover:bg-[#1F312B] active:scale-[0.99] disabled:opacity-60 text-[#0F6855] dark:text-[#7FD9C8] border border-[#C6DED4] dark:border-[#2A423A] text-sm font-semibold transition-colors";

  const strictDisabledCls =
    "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA] border border-[#E5E3DB] dark:border-[#25302C] text-sm font-semibold cursor-not-allowed";

  const noteCls =
    surface === "dark"
      ? "text-xs text-[#9FB2AA] leading-relaxed"
      : "text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed";

  const errorCls =
    "text-xs font-semibold text-rose-700 dark:text-rose-300 leading-relaxed";

  return (
    <div className="w-full sm:w-auto flex flex-col items-stretch sm:items-start gap-2">
      <div className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center gap-2.5 w-full sm:w-auto">
        <button
          type="button"
          onClick={() => handleStart(false)}
          disabled={loadingMode !== null}
          className={cls}
        >
          {loadingMode === "standard" && <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />}
          <span>{loadingMode === "standard" ? "Menyiapkan ujian..." : label}</span>
        </button>

        {allowStrictMode && (
          <button
            type="button"
            onClick={() => handleStart(true)}
            disabled={loadingMode !== null || strictExhausted}
            title={
              strictExhausted
                ? `Kuota Mode Ketat (maks ${strictLimit}x/minggu untuk paket ini) sudah habis. Reset otomatis Senin 00.00 WIB.`
                : strictBadgeEligible === false
                  ? "Paket ini sudah pernah kamu kumpulkan, jadi Mode Ketat di sini tidak lagi memberi badge Terverifikasi."
                  : "Wajib Fullscreen, On-Cam 100% lokal, & anti pindah tab. Badge Terverifikasi hanya untuk pengumpulan pertama di paket ini."
            }
            className={strictExhausted ? strictDisabledCls : strictActiveCls}
          >
            {loadingMode === "strict" ? (
              <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />
            ) : (
              <IconShield aria-hidden="true" className="w-4 h-4 shrink-0" />
            )}
            <span>
              {loadingMode === "strict"
                ? "Menyiapkan Mode Ketat..."
                : strictExhausted
                  ? "Kuota Ketat Habis"
                  : "Mode Ketat BKN"}
            </span>
            {loadingMode !== "strict" && typeof strictRemaining === "number" && (
              <span
                className={`px-1.5 py-0.5 rounded-md text-[11px] font-bold tabular-nums leading-none ${
                  strictExhausted
                    ? "bg-[#E5E3DB] dark:bg-[#25302C] text-[#525E59] dark:text-[#9FB2AA]"
                    : "bg-white dark:bg-[#131917] text-[#0F6855] dark:text-[#7FD9C8] border border-[#C6DED4] dark:border-[#2A423A]"
                }`}
              >
                {strictRemaining}/{strictLimit}
              </span>
            )}
          </button>
        )}
      </div>

      {allowNetraDuration && (
        <label className="inline-flex items-center gap-2 min-h-[44px] text-xs text-[#3B4A45] dark:text-[#9FB2AA] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={netraDuration}
            onChange={(e) => setNetraDuration(e.target.checked)}
            className="w-4 h-4 rounded accent-[#117560] dark:accent-[#5EEAD4] cursor-pointer shrink-0"
          />
          <span>
            Durasi akomodasi disabilitas sensorik netra ({netraMinutes} menit, Mode Standar)
          </span>
        </label>
      )}

      {allowStrictMode && strictExhausted && (
        <p className={noteCls}>
          Kuota Mode Ketat paket ini (0/{strictLimit} pekan ini) habis. Reset otomatis Senin 00.00 WIB.
        </p>
      )}

      {allowStrictMode && !strictExhausted && strictBadgeEligible === false && (
        <p className={noteCls}>
          Sudah pernah dikumpulkan: Mode Ketat di paket ini tidak lagi memberi badge Terverifikasi.
        </p>
      )}

      {error && (
        <p role="alert" className={errorCls}>
          {error}
        </p>
      )}
    </div>
  );
}
