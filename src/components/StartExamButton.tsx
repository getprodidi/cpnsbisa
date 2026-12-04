"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { IconShield } from "@/components/Icons";

interface StartExamButtonProps {
  packageId: string;
  label?: string;
  forceNew?: boolean;
  variant?: "primary" | "secondary";
  allowStrictMode?: boolean;
  strictRemaining?: number;
  strictLimit?: number;
  /** False once the user already submitted this package: only its first submission earns the badge. */
  strictBadgeEligible?: boolean;
}

export function StartExamButton({
  packageId,
  label = "Mulai Simulasi CAT",
  forceNew = false,
  variant = "primary",
  allowStrictMode = false,
  strictRemaining,
  strictLimit = 3,
  strictBadgeEligible,
}: StartExamButtonProps) {
  const router = useRouter();
  const [loadingMode, setLoadingMode] = useState<"standard" | "strict" | null>(null);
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
        body: JSON.stringify({ packageId, forceNew, strictMode }),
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
      ? "inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
      : "inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#DCE4F0] dark:border-[#263348] bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-100 hover:border-[#1D5CE5] disabled:opacity-60 text-sm font-semibold transition-colors";

  return (
    <div className="inline-flex flex-col items-start gap-1.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleStart(false)}
          disabled={loadingMode !== null}
          className={cls}
        >
          {loadingMode === "standard" ? "Menyiapkan ujian..." : label}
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
            className={
              strictExhausted
                ? "inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-bold cursor-not-allowed"
                : "inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-[#121728] hover:bg-[#1E293B] disabled:opacity-60 text-[#D9FA4D] border border-[#D9FA4D]/40 text-xs sm:text-sm font-extrabold transition-colors"
            }
          >
            <IconShield className="w-4 h-4 shrink-0" />
            <span>
              {loadingMode === "strict"
                ? "Menyiapkan Mode Ketat..."
                : strictExhausted
                  ? `Kuota Ketat Habis (0/${strictLimit})`
                  : typeof strictRemaining === "number"
                    ? `Mode Ketat BKN (${strictRemaining}/${strictLimit})`
                    : "Mode Ketat BKN"}
            </span>
          </button>
        )}
      </div>

      {allowStrictMode && strictBadgeEligible === false && (
        <span className="text-xs text-[#475569] dark:text-slate-400">
          Sudah pernah dikumpulkan: Mode Ketat di paket ini tidak lagi memberi badge Terverifikasi.
        </span>
      )}

      {error && (
        <span role="alert" className="text-xs font-medium text-[#B91C1C] dark:text-[#F87171]">
          {error}
        </span>
      )}
    </div>
  );
}
