"use client";

import React from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F4F7FB] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC] p-6">
      <div
        role="alert"
        className="max-w-md w-full bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-6 space-y-4 text-center"
      >
        <h1 className="text-xl font-extrabold text-[#B91C1C] dark:text-[#F87171]">
          Terjadi Kendala Saat Memuat Halaman
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
          {error?.message || "Permintaan tidak dapat diproses saat ini. Coba muat ulang halaman."}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={reset}
            className="min-h-[44px] px-4 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-sm font-semibold"
          >
            Coba Muat Ulang
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#DCE4F0] dark:border-[#263348] text-sm font-semibold"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
