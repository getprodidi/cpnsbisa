"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { IconCheckCircle, IconClock, IconSearch } from "@/components/Icons";

export interface MaterialCardItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  estimatedReadMin: number;
  subtestCode: string;
  topicName: string;
  searchText: string;
  isCompleted: boolean;
}

interface MaterialsExplorerProps {
  items: MaterialCardItem[];
  initialSubtest: string;
  initialQuery: string;
}

const TABS = [
  { code: "ALL", label: "Semua Materi" },
  { code: "TWK", label: "TWK" },
  { code: "TIU", label: "TIU" },
  { code: "TKP", label: "TKP" },
  { code: "SKB", label: "SKB Formasi" },
] as const;

export function MaterialsExplorer({
  items,
  initialSubtest,
  initialQuery,
}: MaterialsExplorerProps) {
  const validCodes = new Set<string>(TABS.map((t) => t.code));
  const normalizedInitial = validCodes.has(initialSubtest.toUpperCase())
    ? initialSubtest.toUpperCase()
    : "ALL";

  const [activeFilter, setActiveFilter] = useState<string>(normalizedInitial);
  const [topicFilter, setTopicFilter] = useState<string>("ALL");
  const [readStatus, setReadStatus] = useState<"all" | "unread" | "completed">("all");
  const [sortBy, setSortBy] = useState<"default" | "fastest" | "title">("default");
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      ALL: items.length,
      TWK: 0,
      TIU: 0,
      TKP: 0,
      SKB: 0,
    };
    for (const item of items) {
      if (item.subtestCode in map) map[item.subtestCode]++;
    }
    return map;
  }, [items]);

  const availableTopics = useMemo(() => {
    const list = items
      .filter((item) => activeFilter === "ALL" || item.subtestCode === activeFilter)
      .map((item) => item.topicName);
    return Array.from(new Set(list)).sort((a, b) => a.localeCompare(b, "id"));
  }, [items, activeFilter]);

  const completedCount = useMemo(
    () => items.filter((item) => item.isCompleted).length,
    [items]
  );
  const progressPct =
    items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  const filtered = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase();
    const matched = items.filter((item) => {
      if (activeFilter !== "ALL" && item.subtestCode !== activeFilter) return false;
      if (topicFilter !== "ALL" && item.topicName !== topicFilter) return false;
      if (readStatus === "unread" && item.isCompleted) return false;
      if (readStatus === "completed" && !item.isCompleted) return false;
      if (needle && !item.searchText.includes(needle)) return false;
      return true;
    });

    if (sortBy === "fastest") {
      return [...matched].sort((a, b) => a.estimatedReadMin - b.estimatedReadMin);
    }
    if (sortBy === "title") {
      return [...matched].sort((a, b) => a.title.localeCompare(b.title, "id"));
    }
    return matched;
  }, [items, activeFilter, topicFilter, readStatus, sortBy, searchQuery]);

  const hasExtraFilters =
    activeFilter !== "ALL" ||
    topicFilter !== "ALL" ||
    readStatus !== "all" ||
    sortBy !== "default" ||
    searchQuery.trim().length > 0;

  function syncUrl(nextSubtest: string, nextQuery: string) {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (nextSubtest !== "ALL") params.set("subtest", nextSubtest);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const qs = params.toString();
    const nextUrl = qs ? `/materials?${qs}` : "/materials";
    window.history.replaceState(null, "", nextUrl);
  }

  function handleSelectTab(code: string) {
    setActiveFilter(code);
    setTopicFilter("ALL");
    syncUrl(code, searchQuery);
  }

  function handleSearchChange(value: string) {
    setSearchQuery(value);
    syncUrl(activeFilter, value);
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    syncUrl(activeFilter, searchQuery);
  }

  function handleReset() {
    setActiveFilter("ALL");
    setTopicFilter("ALL");
    setReadStatus("all");
    setSortBy("default");
    setSearchQuery("");
    syncUrl("ALL", "");
  }

  return (
    <div className="space-y-6">
      {/* Header + Reading Progress + Multi-Filter Explorer */}
      <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold">Rangkuman Lengkap Sebelum Latihan CAT</h2>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
              {items.length} modul rangkuman mendalam sesuai kisi-kisi resmi PermenPANRB, lengkap
              dengan tabel hafalan, rumus cepat, jebakan soal, dan contoh pembahasan.
            </p>
          </div>

          <div className="min-w-[220px] space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#475569] dark:text-[#94A3B8]">Progres Bacaan</span>
              <span className="tabular-nums text-[#1D5CE5] dark:text-[#60A5FA]">
                {completedCount} / {items.length} modul ({progressPct}%)
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[#E8F1FD] dark:bg-[#1E293B] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1D5CE5] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] px-3.5 py-2.5">
          <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#E2E8F0]">
            Butuh rumus instan sebelum drill TIU? Buka{" "}
            <strong>Cheat Sheet &amp; 12 Trik Cepat TIU</strong> lengkap dengan latihan 1 soal per kartu.
          </p>
          <Link
            href="/trik-tiu"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#D9FA4D] hover:bg-[#C8F03A] active:scale-[0.99] text-[#111318] text-xs font-extrabold transition-colors shrink-0"
          >
            Buka Trik Cepat TIU
          </Link>
        </div>

        {/* Subtest Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#DCE4F0] dark:border-[#263348]" role="tablist" aria-label="Filter kategori materi">
          {TABS.map((t) => {
            const isActive = activeFilter === t.code;
            return (
              <button
                key={t.code}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectTab(t.code)}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg text-xs font-bold transition-colors ${
                  isActive
                    ? "bg-[#1D5CE5] text-white"
                    : "bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348] text-[#334155] dark:text-[#CBD5E1] hover:border-[#1D5CE5]"
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[11px] tabular-nums ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white dark:bg-[#111827] text-[#475569] dark:text-[#94A3B8]"
                  }`}
                >
                  {counts[t.code] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search + Topic + Read Status + Sort Row */}
        <form
          onSubmit={handleSearchSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5"
        >
          <div className="sm:col-span-2 lg:col-span-5 relative">
            <label htmlFor="materials-search" className="sr-only">
              Cari topik, pasal, rumus, atau judul materi
            </label>
            <IconSearch className="w-4 h-4 text-[#475569] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="materials-search"
              type="search"
              name="q"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Cari pasal, rumus, kata kunci materi..."
              className="min-h-[44px] w-full pl-10 pr-3 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] text-xs sm:text-sm text-[#0F172A] dark:text-white"
            />
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="materials-topic" className="sr-only">
              Filter topik kisi-kisi
            </label>
            <select
              id="materials-topic"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="min-h-[44px] w-full px-3 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-white"
            >
              <option value="ALL">Semua Topik ({availableTopics.length})</option>
              {availableTopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="materials-status" className="sr-only">
              Filter status baca
            </label>
            <select
              id="materials-status"
              value={readStatus}
              onChange={(e) =>
                setReadStatus(e.target.value as "all" | "unread" | "completed")
              }
              className="min-h-[44px] w-full px-3 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-white"
            >
              <option value="all">Semua Status</option>
              <option value="unread">Belum Dibaca</option>
              <option value="completed">Sudah Selesai</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="materials-sort" className="sr-only">
              Urutkan materi
            </label>
            <select
              id="materials-sort"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "default" | "fastest" | "title")
              }
              className="min-h-[44px] w-full px-3 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-white"
            >
              <option value="default">Urutan Kisi-kisi</option>
              <option value="fastest">Tercepat Dibaca</option>
              <option value="title">Judul A-Z</option>
            </select>
          </div>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#94A3B8] tabular-nums">
          <span>
            Menampilkan <strong>{filtered.length}</strong> dari {items.length} modul
          </span>
          {hasExtraFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[44px] -my-2 px-2 text-xs font-bold text-[#1D5CE5] dark:text-[#60A5FA] hover:underline"
            >
              Reset Filter
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-8 text-center space-y-3">
          <p className="font-bold">Tidak ada materi yang cocok dengan filter tersebut.</p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-xs font-semibold transition-colors"
          >
            Reset filter &amp; lihat semua {items.length} materi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((m) => (
            <article
              key={m.id}
              className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#1D5CE5]/60 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] text-xs font-bold">
                    {m.subtestCode}: {m.topicName}
                  </span>
                  {m.isCompleted ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#15803D] dark:text-[#4ADE80] shrink-0">
                      <IconCheckCircle className="w-4 h-4" />
                      Selesai
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] dark:text-[#94A3B8] shrink-0 tabular-nums">
                      <IconClock className="w-4 h-4" />
                      {m.estimatedReadMin} mnt
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-base leading-snug">{m.title}</h3>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {m.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#DCE4F0] dark:border-[#263348] flex items-center justify-between gap-2">
                <Link
                  href={`/materials/${m.slug}`}
                  prefetch={false}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-xs font-semibold transition-colors"
                >
                  {m.isCompleted ? "Baca Ulang Materi" : "Baca Rangkuman"}
                </Link>
                <Link
                  href={m.subtestCode === "SKB" ? "/tryouts/skb" : "/tryouts/skd"}
                  prefetch={false}
                  className="inline-flex items-center min-h-[44px] px-2 text-xs font-semibold text-[#1D5CE5] dark:text-[#60A5FA] hover:underline"
                >
                  Latihan Soal
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
