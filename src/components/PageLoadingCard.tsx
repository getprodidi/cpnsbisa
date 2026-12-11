import React from "react";

export function PageLoadingCard({
  label = "Memuat halaman CPNSbisa!...",
  sublabel = "Menyiapkan data bank soal dan progres belajar kamu.",
}: {
  label?: string;
  sublabel?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen flex items-center justify-center bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4] p-6"
    >
      <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl px-6 py-5 text-center space-y-2 shadow-sm">
        <div
          className="w-8 h-8 mx-auto rounded-full border-2 border-[#E5E3DB] dark:border-[#25302C] border-t-[#117560] motion-safe:animate-spin"
          aria-hidden="true"
        />
        <p className="text-sm font-bold">{label}</p>
        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">{sublabel}</p>
      </div>
    </div>
  );
}
