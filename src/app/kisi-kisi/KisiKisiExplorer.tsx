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
      <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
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
                    ? "bg-[#0a1f1b] dark:bg-[#5EEAD4] text-white dark:text-[#0d1f1b]"
                    : "bg-[#F5F8F6] dark:bg-[#182723] text-[#2d423c] dark:text-[#C3D2C8] hover:border-[#117560]"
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
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F8F6] dark:bg-[#08110F] border border-[#DDE6E0] dark:border-[#223630] text-xs sm:text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-8 text-center space-y-3">
          <p className="font-bold">Tidak ada rangkuman yang cocok dengan pencarian.</p>
          <button
            type="button"
            onClick={() => {
              setActive("ALL");
              setQuery("");
            }}
            className="min-h-[44px] px-4 rounded-xl bg-[#117560] text-white text-xs font-bold"
          >
            Lihat Semua {items.length} Kisi-kisi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((m) => (
            <article
              key={m.id}
              className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#E6F4F0] dark:bg-[#102B25] text-[#117560] dark:text-[#5EEAD4] text-xs font-bold">
                    {m.subtestCode}: {m.topicName}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#49605a] dark:text-[#95ADA5] shrink-0">
                    <IconClock className="w-3.5 h-3.5" />
                    {m.estimatedReadMin} mnt
                  </span>
                </div>
                <h2 className="font-extrabold text-base leading-snug">{m.title}</h2>
                <p className="text-xs sm:text-sm text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
                  {m.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#DDE6E0] dark:border-[#223630] flex items-center justify-between gap-2">
                <Link
                  href={`/kisi-kisi/${m.slug}`}
                  prefetch={false}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[#0a1f1b] dark:bg-[#5EEAD4] text-white dark:text-[#0d1f1b] text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  Baca Rangkuman Gratis
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
