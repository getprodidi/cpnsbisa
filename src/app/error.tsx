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
    <main className="min-h-screen flex items-center justify-center bg-[#F5F8F6] dark:bg-[#08110F] text-[#0D1F1B] dark:text-[#F8FAF9] p-6">
      <div
        role="alert"
        className="max-w-md w-full bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-6 space-y-4 text-center"
      >
        <h1 className="text-xl font-extrabold text-[#B91C1C] dark:text-[#F87171]">
          Terjadi Kendala Saat Memuat Halaman
        </h1>
        <p className="text-sm text-[#49605a] dark:text-[#95ADA5]">
          {error?.message || "Permintaan tidak dapat diproses saat ini. Coba muat ulang halaman."}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={reset}
            className="min-h-[44px] px-4 rounded-lg bg-[#117560] hover:bg-[#0A5042] text-white text-sm font-semibold"
          >
            Coba Muat Ulang
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#DDE6E0] dark:border-[#223630] text-sm font-semibold"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
