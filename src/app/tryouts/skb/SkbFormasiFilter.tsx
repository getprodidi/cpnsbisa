"use client";

import React from "react";
import { useRouter } from "next/navigation";

export interface SkbFormasiOption {
  id: string;
  name: string;
  slug: string;
  packageCount: number;
}

export function SkbFormasiFilter({
  formasiList,
  activeSlug,
  targetFormasi,
}: {
  formasiList: SkbFormasiOption[];
  activeSlug: string;
  targetFormasi: { slug: string; name: string } | null;
}) {
  const router = useRouter();

  const handleSelect = (slug: string) => {
    if (!slug || slug === "all") {
      router.push("/tryouts/skb");
    } else {
      router.push(`/tryouts/skb?formasi=${encodeURIComponent(slug)}`);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 w-full xl:w-auto xl:shrink-0">
      <div className="relative w-full sm:w-72 shrink-0">
        <label htmlFor="skb-formasi-select" className="sr-only">
          Pilih Formasi SKB
        </label>
        <select
          id="skb-formasi-select"
          value={activeSlug}
          onChange={(e) => handleSelect(e.target.value)}
          className="w-full min-h-[44px] py-2.5 pl-3.5 pr-9 rounded-xl text-sm font-semibold bg-[#F5F8F6] dark:bg-[#182723] border border-[#DDE6E0] dark:border-[#223630] text-[#0D1F1B] dark:text-white focus-visible:outline-2 focus-visible:outline-[#117560] focus-visible:outline-offset-2 focus-visible:border-[#117560] transition-colors cursor-pointer"
        >
          <option value="all">Semua Formasi ({formasiList.length})</option>
          {formasiList.map((f) => (
            <option key={f.id} value={f.slug}>
              {f.name}
              {targetFormasi?.slug === f.slug ? " (Targetmu)" : ""}
              {f.packageCount > 0 ? ` · ${f.packageCount} paket` : ""}
            </option>
          ))}
        </select>
      </div>

      {targetFormasi && activeSlug !== targetFormasi.slug && (
        <button
          type="button"
          onClick={() => handleSelect(targetFormasi.slug)}
          title={`Filter ke formasi targetmu: ${targetFormasi.name}`}
          className="w-full sm:w-auto sm:max-w-[260px] inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4] hover:bg-[#D4ECE5] dark:hover:bg-[#153830] active:scale-[0.99] text-xs font-bold transition-all shrink-0"
        >
          <span className="truncate">Targetmu: {targetFormasi.name}</span>
        </button>
      )}

      {activeSlug !== "all" && (
        <button
          type="button"
          onClick={() => handleSelect("all")}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-[#C3D2C8] dark:border-[#2d423c] text-xs font-semibold text-[#49605a] dark:text-[#95ADA5] hover:border-[#117560] hover:text-[#117560] active:bg-[#EDF2EF] dark:active:bg-[#182723] transition-colors shrink-0"
        >
          Reset
        </button>
      )}
    </div>
  );
}
