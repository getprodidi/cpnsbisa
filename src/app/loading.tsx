import React from "react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen flex items-center justify-center bg-[#F5F8F6] dark:bg-[#08110F] text-[#0D1F1B] dark:text-[#F8FAF9] p-6"
    >
      <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl px-6 py-5 text-center space-y-2 shadow-sm">
        <div
          className="w-8 h-8 mx-auto rounded-full border-2 border-[#DDE6E0] dark:border-[#223630] border-t-[#117560] animate-spin"
          aria-hidden="true"
        />
        <p className="text-sm font-bold">Memuat halaman CPNSbisa!...</p>
        <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">
          Menyiapkan data bank soal dan progres belajar kamu.
        </p>
      </div>
    </div>
  );
}
