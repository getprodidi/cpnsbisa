"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CPNS_FLASHCARDS, FlashcardItem } from "./flashcards-data";

const STORAGE_KEY = "cpnsbisa_flashcards_mastered_v1";

const CATEGORIES = [
  { code: "ALL", label: "Semua Kartu" },
  { code: "UUD", label: "Empat Konsensus & UUD" },
  { code: "BAHASA", label: "EYD V & Kata Baku" },
  { code: "TIU", label: "TIU Rumus & Logika" },
  { code: "INTEGRITAS", label: "Integritas & TKP" },
] as const;

export function FlashcardsClient() {
  const [category, setCategory] = useState<string>("ALL");
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [orderIds, setOrderIds] = useState<string[]>(() => CPNS_FLASHCARDS.map((c) => c.id));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setMasteredIds(parsed);
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  function saveMastered(next: string[]) {
    setMasteredIds(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  }

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);

  const deck: FlashcardItem[] = useMemo(() => {
    const byId = new Map(CPNS_FLASHCARDS.map((c) => [c.id, c]));
    return orderIds
      .map((id) => byId.get(id))
      .filter((c): c is FlashcardItem => Boolean(c))
      .filter((c) => (category === "ALL" ? true : c.category === category))
      .filter((c) => (onlyUnmastered ? !masteredSet.has(c.id) : true));
  }, [orderIds, category, onlyUnmastered, masteredSet]);

  const safeIdx = Math.min(idx, Math.max(0, deck.length - 1));
  const card = deck[safeIdx];

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.key === "ArrowRight" && safeIdx < deck.length - 1) {
        setIdx(safeIdx + 1);
        setFlipped(false);
      } else if (e.key === "ArrowLeft" && safeIdx > 0) {
        setIdx(safeIdx - 1);
        setFlipped(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deck.length, safeIdx]);

  function handleShuffle() {
    const copy = [...orderIds];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setOrderIds(copy);
    setIdx(0);
    setFlipped(false);
  }

  function handleToggleMastered(cardId: string) {
    if (masteredSet.has(cardId)) {
      saveMastered(masteredIds.filter((id) => id !== cardId));
    } else {
      saveMastered([...masteredIds, cardId]);
      if (safeIdx < deck.length - 1) {
        setIdx(safeIdx + 1);
        setFlipped(false);
      }
    }
  }

  const pct = Math.round((masteredIds.length / CPNS_FLASHCARDS.length) * 100);

  return (
    <div className="max-w-3xl space-y-5">
      {/* Header + Progress */}
      <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold">Flashcard Hafalan Cepat CPNS</h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
              Klik kartu atau tekan tombol <kbd className="px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] font-mono text-xs">Space</kbd> untuk membalik jawaban.
            </p>
          </div>
          <div className="min-w-[190px] space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span>Sudah Hafal</span>
              <span className="tabular-nums text-[#15803D] dark:text-[#4ADE80]">
                {masteredIds.length} / {CPNS_FLASHCARDS.length} ({pct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#EBF3EF] dark:bg-[#1B2320] overflow-hidden">
              <div
                className="h-full bg-[#15803D] dark:bg-[#4ADE80] rounded-full transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Category Tabs + Controls (single horizontal swipe strip on mobile so flashcard stays above the fold) */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 pt-3 border-t border-[#E5E3DB] dark:border-[#25302C]">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0">
            {CATEGORIES.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => {
                  setCategory(c.code);
                  setIdx(0);
                  setFlipped(false);
                }}
                className={`shrink-0 whitespace-nowrap min-h-[44px] px-3.5 rounded-lg text-xs font-bold transition-colors ${
                  category === c.code
                    ? "bg-[#117560] text-white"
                    : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                setOnlyUnmastered((v) => !v);
                setIdx(0);
                setFlipped(false);
              }}
              className={`w-full sm:w-auto min-h-[44px] px-3 rounded-xl border text-xs font-semibold transition-colors ${
                onlyUnmastered
                  ? "bg-[#117560] dark:bg-[#5EEAD4] border-[#117560] dark:border-[#5EEAD4] text-white dark:text-[#0C100F]"
                  : "border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#9FB2AA]"
              }`}
            >
              {onlyUnmastered ? "Filter: Belum Hafal" : "Belum Hafal"}
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              className="w-full sm:w-auto min-h-[44px] px-3.5 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold hover:border-[#117560]"
            >
              Acak Kartu
            </button>
          </div>
        </div>
      </div>

      {/* Main Flip Card */}
      {!card ? (
        <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-8 text-center space-y-3">
          <p className="text-lg font-extrabold text-[#15803D] dark:text-[#4ADE80]">
            Semua kartu di kategori ini sudah kamu tandai hafal!
          </p>
          <button
            type="button"
            onClick={() => setOnlyUnmastered(false)}
            className="min-h-[44px] px-4 rounded-lg bg-[#117560] text-white text-sm font-semibold"
          >
            Tampilkan Semua Kartu Lagi
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setFlipped((v) => !v)}
            aria-label={flipped ? "Balik ke pertanyaan" : "Balik untuk lihat jawaban"}
            className={`w-full text-left rounded-2xl border p-6 sm:p-10 min-h-[290px] flex flex-col justify-between gap-6 transition-colors shadow-sm ${
              flipped
                ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#2C5248] text-[#101A17] dark:text-[#F2F7F4]"
                : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 w-full">
              <span
                className={`px-3 py-1 rounded-lg text-xs font-bold ${
                  flipped
                    ? "bg-[#117560] text-white"
                    : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                }`}
              >
                {flipped ? "JAWABAN & KUNCI HAFALAN" : card.categoryLabel}
              </span>
              <span
                className={`text-xs font-bold tabular-nums ${
                  flipped ? "text-[#3B4A45] dark:text-[#9FB2AA]" : "text-[#525E59] dark:text-[#9FB2AA]"
                }`}
              >
                Kartu {safeIdx + 1} / {deck.length}
              </span>
            </div>

            <div className="space-y-3">
              <p
                className="font-editorial text-lg sm:text-xl font-semibold leading-relaxed whitespace-pre-line text-[#101A17] dark:text-[#F2F7F4]"
              >
                {flipped ? card.back : card.front}
              </p>
              {!flipped && card.hint && (
                <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                  Petunjuk: {card.hint}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between w-full text-xs font-semibold">
              <span className="text-[#0F6855] dark:text-[#7FD9C8]">
                {flipped ? "Klik untuk kembali ke pertanyaan" : "Klik kartu untuk melihat kunci hafalan"}
              </span>
              {masteredSet.has(card.id) && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] font-bold">
                  Sudah Hafal
                </span>
              )}
            </div>
          </button>

          {/* Bottom Controls (symmetric grid on mobile, 3-way row on sm+) */}
          <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5">
            <button
              type="button"
              onClick={() => handleToggleMastered(card.id)}
              className={`col-span-2 sm:col-span-1 sm:order-2 w-full sm:w-auto min-h-[44px] px-5 rounded-xl text-sm font-semibold transition-colors ${
                masteredSet.has(card.id)
                  ? "bg-[#DCFCE7] dark:bg-green-950/50 border border-green-300 dark:border-green-800 text-[#15803D] dark:text-[#4ADE80]"
                  : "bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F]"
              }`}
            >
              {masteredSet.has(card.id) ? "Batal Tandai Hafal" : "Tandai Sudah Hafal"}
            </button>

            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => {
                setIdx((i) => Math.max(0, i - 1));
                setFlipped(false);
              }}
              className="sm:order-1 w-full sm:w-auto min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-xs sm:text-sm font-semibold disabled:opacity-40"
            >
              Sebelumnya
            </button>

            <button
              type="button"
              disabled={safeIdx >= deck.length - 1}
              onClick={() => {
                setIdx((i) => Math.min(deck.length - 1, i + 1));
                setFlipped(false);
              }}
              className="sm:order-3 w-full sm:w-auto min-h-[44px] px-4 sm:px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs sm:text-sm font-semibold disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
