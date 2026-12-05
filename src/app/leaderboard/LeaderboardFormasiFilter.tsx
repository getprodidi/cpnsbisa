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
          className="w-full min-h-[44px] py-2.5 pl-3.5 pr-9 rounded-xl text-xs sm:text-sm font-semibold bg-[#F5F8F6] dark:bg-[#182723] border border-[#DDE6E0] dark:border-[#223630] text-[#0D1F1B] dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4] focus-visible:border-[#117560] cursor-pointer"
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
          className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4] hover:bg-[#D4ECE5] dark:hover:bg-[#153830] text-xs font-bold transition-colors shrink-0"
        >
          Targetmu: {targetFormasi.name}
        </button>
      )}

      {activeFormasi !== "all" && (
        <button
          type="button"
          onClick={() => navigateFormasi("all")}
          className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-[#DDE6E0] dark:border-[#223630] text-xs font-semibold text-[#49605a] dark:text-[#95ADA5] hover:border-[#117560] hover:text-[#117560] transition-colors shrink-0"
        >
          Reset
        </button>
      )}
    </div>
  );
}
