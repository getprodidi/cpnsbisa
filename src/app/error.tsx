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
    <main className="min-h-screen flex items-center justify-center bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4] p-6">
      <div
        role="alert"
        className="max-w-md w-full bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 space-y-4 text-center"
      >
        <h1 className="text-xl font-extrabold text-[#B91C1C] dark:text-[#F87171]">
          Terjadi Kendala Saat Memuat Halaman
        </h1>
        <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
          {error?.message || "Permintaan tidak dapat diproses saat ini. Coba muat ulang halaman."}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={reset}
            className="min-h-[44px] px-4 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] text-white text-sm font-semibold"
          >
            Coba Muat Ulang
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-sm font-semibold"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
