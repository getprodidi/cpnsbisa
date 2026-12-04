"use client";

import React from "react";
import { useRouter } from "next/navigation";

export function LeaderboardFormasiFilter({
  packageSlug,
  activeFormasi,
  formasiList,
  targetFormasi,
}: {
  packageSlug: string;
  activeFormasi: string;
  formasiList: Array<{ id: string; slug: string; name: string }>;
  targetFormasi: { slug: string; name: string } | null;
}) {
  const router = useRouter();

  const navigateFormasi = (slug: string) => {
    const base = packageSlug ? `/leaderboard?package=${encodeURIComponent(packageSlug)}` : "/leaderboard";
    if (!slug || slug === "all") {
      router.push(base);
    } else {
      router.push(`${base}${base.includes("?") ? "&" : "?"}formasi=${encodeURIComponent(slug)}`);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
      <div className="flex-1 sm:max-w-xs">
        <label htmlFor="leaderboard-formasi-select" className="sr-only">
          Filter Target Formasi
        </label>
        <select
          id="leaderboard-formasi-select"
          value={activeFormasi}
          onChange={(e) => navigateFormasi(e.target.value)}
          className="w-full min-h-[42px] pl-3.5 pr-9 rounded-xl text-xs sm:text-sm font-semibold bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348] text-[#0F172A] dark:text-white focus:outline-none focus:border-[#1D5CE5] cursor-pointer"
        >
          <option value="all">Semua Peserta ({formasiList.length} formasi)</option>
          {formasiList.map((f) => (
            <option key={f.id} value={f.slug}>
              {f.name}
              {targetFormasi?.slug === f.slug ? " (Targetmu)" : ""}
            </option>
          ))}
        </select>
      </div>

      {targetFormasi && activeFormasi !== targetFormasi.slug && (
        <button
          type="button"
          onClick={() => navigateFormasi(targetFormasi.slug)}
          className="inline-flex items-center justify-center min-h-[42px] px-3.5 rounded-xl bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] hover:bg-[#DCEAFE] dark:hover:bg-[#1E3A8A] text-xs font-bold transition-colors shrink-0"
        >
          Targetmu: {targetFormasi.name}
        </button>
      )}

      {activeFormasi !== "all" && (
        <button
          type="button"
          onClick={() => navigateFormasi("all")}
          className="inline-flex items-center justify-center min-h-[42px] px-3.5 rounded-xl border border-[#DCE4F0] dark:border-[#263348] text-xs font-semibold text-[#475569] dark:text-[#94A3B8] hover:border-[#1D5CE5] hover:text-[#1D5CE5] transition-colors shrink-0"
        >
          Reset
        </button>
      )}
    </div>
  );
}
