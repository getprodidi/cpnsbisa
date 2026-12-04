import React from "react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen flex items-center justify-center bg-[#F4F7FB] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC] p-6"
    >
      <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl px-6 py-5 text-center space-y-2 shadow-sm">
        <div
          className="w-8 h-8 mx-auto rounded-full border-2 border-[#DCE4F0] dark:border-[#263348] border-t-[#1D5CE5] animate-spin"
          aria-hidden="true"
        />
        <p className="text-sm font-bold">Memuat halaman CPNSbisa!...</p>
        <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
          Menyiapkan data bank soal dan progres belajar kamu.
        </p>
      </div>
    </div>
  );
}
