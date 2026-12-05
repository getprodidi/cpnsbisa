"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { IconShield } from "@/components/Icons";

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
      ? "w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1D5CE5] hover:bg-[#174AC0] active:bg-[#143FA6] active:scale-[0.99] disabled:opacity-60 text-white text-sm font-semibold transition-all"
      : "w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-100 hover:border-[#1D5CE5] hover:bg-[#F8FAFC] dark:hover:bg-[#27354A] active:bg-[#F1F5F9] dark:active:bg-[#334155] active:scale-[0.99] disabled:opacity-60 text-sm font-semibold transition-all";

  const strictActiveCls =
    surface === "dark"
      ? "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1E293B] hover:bg-[#27354A] active:bg-[#334155] active:scale-[0.99] disabled:opacity-60 text-[#D9FA4D] border border-[#D9FA4D]/70 text-sm font-extrabold transition-all"
      : "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl bg-[#121728] dark:bg-[#1E293B] hover:bg-[#1E293B] dark:hover:bg-[#27354A] active:bg-[#0B0F1C] dark:active:bg-[#334155] active:scale-[0.99] disabled:opacity-60 text-[#D9FA4D] border border-[#121728] dark:border-[#D9FA4D]/65 text-sm font-extrabold transition-all";

  const strictDisabledCls =
    surface === "dark"
      ? "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1E293B] text-[#CBD5E1] border border-[#334155] text-sm font-bold cursor-not-allowed"
      : "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl bg-[#E2E8F0] dark:bg-[#1E293B] text-[#334155] dark:text-[#CBD5E1] border border-[#CBD5E1] dark:border-[#334155] text-sm font-bold cursor-not-allowed";

  const noteCls =
    surface === "dark"
      ? "text-xs text-slate-300 leading-relaxed"
      : "text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed";

  const errorCls =
    surface === "dark"
      ? "text-xs font-semibold text-rose-300 leading-relaxed"
      : "text-xs font-semibold text-[#B91C1C] dark:text-[#F87171] leading-relaxed";

  return (
    <div className="w-full sm:w-auto flex flex-col items-stretch sm:items-start gap-2">
      <div className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center gap-2.5 w-full sm:w-auto">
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
            className={strictExhausted ? strictDisabledCls : strictActiveCls}
          >
            <IconShield aria-hidden="true" className="w-4 h-4 shrink-0" />
            <span>
              {loadingMode === "strict"
                ? "Menyiapkan Mode Ketat..."
                : strictExhausted
                  ? "Kuota Ketat Habis"
                  : "Mode Ketat BKN"}
            </span>
            {loadingMode !== "strict" && typeof strictRemaining === "number" && (
              <span
                className={`px-1.5 py-0.5 rounded-md text-[11px] font-extrabold tabular-nums leading-none ${
                  strictExhausted
                    ? surface === "dark"
                      ? "bg-[#0F172A] text-[#CBD5E1]"
                      : "bg-[#CBD5E1] dark:bg-[#0F172A] text-[#334155] dark:text-[#CBD5E1]"
                    : "bg-[#D9FA4D]/15 text-[#D9FA4D]"
                }`}
              >
                {strictRemaining}/{strictLimit}
              </span>
            )}
          </button>
        )}
      </div>

      {allowStrictMode && strictBadgeEligible === false && (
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
