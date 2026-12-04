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
      <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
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
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl text-xs font-bold transition-colors ${
                  isSelected
                    ? "bg-[#121728] dark:bg-[#D9FA4D] text-white dark:text-[#111318]"
                    : "bg-[#F4F7FB] dark:bg-[#1E293B] text-[#334155] dark:text-[#CBD5E1] hover:border-[#3445C2]"
                }`}
              >
                <span>{t.label}</span>
                <span className="px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/10 text-[11px] tabular-nums">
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
            className="w-full min-h-[40px] px-3.5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] text-xs sm:text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-8 text-center space-y-3">
          <p className="font-bold">Tidak ada rangkuman yang cocok dengan pencarian.</p>
          <button
            type="button"
            onClick={() => {
              setActive("ALL");
              setQuery("");
            }}
            className="min-h-[40px] px-4 rounded-xl bg-[#3445C2] text-white text-xs font-bold"
          >
            Lihat Semua {items.length} Kisi-kisi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((m) => (
            <article
              key={m.id}
              className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] hover:border-[#3445C2] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#E8EEFE] dark:bg-[#1E2B58] text-[#3445C2] dark:text-[#93B4FF] text-xs font-bold">
                    {m.subtestCode}: {m.topicName}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#475569] dark:text-[#94A3B8] shrink-0">
                    <IconClock className="w-3.5 h-3.5" />
                    {m.estimatedReadMin} mnt
                  </span>
                </div>
                <h2 className="font-extrabold text-base leading-snug">{m.title}</h2>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {m.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#DCE4F0] dark:border-[#263348] flex items-center justify-between gap-2">
                <Link
                  href={`/kisi-kisi/${m.slug}`}
                  prefetch={false}
                  className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-full bg-[#121728] dark:bg-[#D9FA4D] text-white dark:text-[#111318] text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  Baca Rangkuman Gratis →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
