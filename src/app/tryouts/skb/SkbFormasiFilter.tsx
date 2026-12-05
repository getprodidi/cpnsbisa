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
          className="w-full min-h-[44px] pl-3.5 pr-9 rounded-xl text-sm font-semibold bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348] text-[#0F172A] dark:text-white focus-visible:outline-2 focus-visible:outline-[#1D5CE5] focus-visible:outline-offset-2 focus-visible:border-[#1D5CE5] transition-colors cursor-pointer"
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
          className="w-full sm:w-auto sm:max-w-[260px] inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] hover:bg-[#DCEAFE] dark:hover:bg-[#1E3A8A] active:scale-[0.99] text-xs font-bold transition-all shrink-0"
        >
          <span className="truncate">Targetmu: {targetFormasi.name}</span>
        </button>
      )}

      {activeSlug !== "all" && (
        <button
          type="button"
          onClick={() => handleSelect("all")}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold text-[#475569] dark:text-[#94A3B8] hover:border-[#1D5CE5] hover:text-[#1D5CE5] active:bg-[#F1F5F9] dark:active:bg-[#1E293B] transition-colors shrink-0"
        >
          Reset
        </button>
      )}
    </div>
  );
}
