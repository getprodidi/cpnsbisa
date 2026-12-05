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
      ? "w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl bg-[#117560] hover:bg-[#0A5042] active:bg-[#0A5042] active:scale-[0.99] disabled:opacity-60 text-white text-sm font-semibold transition-all"
      : "w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl border border-[#C3D2C8] dark:border-[#2d423c] bg-white dark:bg-[#182723] text-[#0D1F1B] dark:text-slate-100 hover:border-[#117560] hover:bg-[#F8FAF9] dark:hover:bg-[#1F473E] active:bg-[#EDF2EF] dark:active:bg-[#2d423c] active:scale-[0.99] disabled:opacity-60 text-sm font-semibold transition-all";

  const strictActiveCls =
    surface === "dark"
      ? "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl bg-[#182723] hover:bg-[#1F473E] active:bg-[#2d423c] active:scale-[0.99] disabled:opacity-60 text-[#5EEAD4] border border-[#5EEAD4]/70 text-sm font-extrabold transition-all"
      : "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0a1f1b] dark:bg-[#182723] hover:bg-[#182723] dark:hover:bg-[#1F473E] active:bg-[#08110F] dark:active:bg-[#2d423c] active:scale-[0.99] disabled:opacity-60 text-[#5EEAD4] border border-[#0a1f1b] dark:border-[#5EEAD4]/65 text-sm font-extrabold transition-all";

  const strictDisabledCls =
    surface === "dark"
      ? "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl bg-[#182723] text-[#C3D2C8] border border-[#2d423c] text-sm font-bold cursor-not-allowed"
      : "w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-4 py-2.5 rounded-xl bg-[#DDE6E0] dark:bg-[#182723] text-[#2d423c] dark:text-[#C3D2C8] border border-[#C3D2C8] dark:border-[#2d423c] text-sm font-bold cursor-not-allowed";

  const noteCls =
    surface === "dark"
      ? "text-xs text-slate-300 leading-relaxed"
      : "text-xs text-[#49605a] dark:text-[#95ADA5] leading-relaxed";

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
                      ? "bg-[#0D1F1B] text-[#C3D2C8]"
                      : "bg-[#C3D2C8] dark:bg-[#0D1F1B] text-[#2d423c] dark:text-[#C3D2C8]"
                    : "bg-[#5EEAD4]/15 text-[#5EEAD4]"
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
