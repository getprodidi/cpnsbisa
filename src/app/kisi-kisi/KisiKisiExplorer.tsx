"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { IconClock } from "@/components/Icons";

export interface PublicMaterialCard {
  id: string;
  slug: string;
  title: string;
  summary: string;
  estimatedReadMin: number;
  subtestCode: string;
  topicName: string;
  searchText: string;
}

const TABS = [
  { code: "ALL", label: "Semua Kisi-kisi" },
  { code: "TWK", label: "TWK" },
  { code: "TIU", label: "TIU" },
  { code: "TKP", label: "TKP" },
  { code: "SKB", label: "SKB Formasi" },
] as const;

export function KisiKisiExplorer({ items }: { items: PublicMaterialCard[] }) {
  const [active, setActive] = useState<string>("ALL");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<string, number> = { ALL: items.length, TWK: 0, TIU: 0, TKP: 0, SKB: 0 };
    for (const item of items) {
      if (item.subtestCode in map) map[item.subtestCode]++;
    }
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (active !== "ALL" && item.subtestCode !== active) return false;
      if (q && !item.searchText.includes(q)) return false;
      return true;
    });
  }, [items, active, query]);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori kisi-kisi">
          {TABS.map((t) => {
            const isSelected = active === t.code;
            return (
              <button
                key={t.code}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(t.code)}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl text-xs font-bold transition-colors ${
                  isSelected
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                    : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] border border-transparent hover:border-[#117560]/40"
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[11px] tabular-nums ${
                    isSelected
                      ? "bg-black/15 dark:bg-black/15"
                      : "bg-white dark:bg-[#131917] text-[#525E59] dark:text-[#9FB2AA]"
                  }`}
                >
                  {counts[t.code] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="w-full md:w-72">
          <label htmlFor="public-kisi-search" className="sr-only">
            Cari pasal, rumus, atau formasi
          </label>
          <input
            id="public-kisi-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari Pasal 14, Deret, Prakom..."
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-xs sm:text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-8 text-center space-y-3">
          <p className="font-bold text-[#101A17] dark:text-[#F2F7F4]">
            Tidak ada rangkuman yang cocok dengan pencarian.
          </p>
          <button
            type="button"
            onClick={() => {
              setActive("ALL");
              setQuery("");
            }}
            className="min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs font-bold transition-colors"
          >
            Lihat Semua {items.length} Kisi-kisi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((m) => (
            <Link
              key={m.id}
              href={`/kisi-kisi/${m.slug}`}
              prefetch={false}
              className="group bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] truncate">
                    {m.subtestCode} · {m.topicName}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#525E59] dark:text-[#9FB2AA] shrink-0 tabular-nums">
                    <IconClock className="w-3.5 h-3.5" />
                    {m.estimatedReadMin} mnt
                  </span>
                </div>
                <h2 className="font-editorial text-[19px] font-bold leading-[1.3] text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors">
                  {m.title}
                </h2>
                <p className="text-[14px] text-[#3B4A45] dark:text-[#9FB2AA] leading-[1.68] line-clamp-3">
                  {m.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline">
                  Baca rangkuman gratis
                </span>
                <span className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">
                  Gratis tanpa login
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
