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
      <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold">Flashcard Hafalan Cepat CPNS</h2>
            <p className="text-xs sm:text-sm text-[#49605a] dark:text-[#95ADA5]">
              Klik kartu atau tekan tombol <kbd className="px-1.5 py-0.5 rounded bg-[#F5F8F6] dark:bg-[#182723] border border-[#DDE6E0] dark:border-[#223630] font-mono text-xs">Space</kbd> untuk membalik jawaban.
            </p>
          </div>
          <div className="min-w-[190px] space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span>Sudah Hafal</span>
              <span className="tabular-nums text-[#15803D] dark:text-[#4ADE80]">
                {masteredIds.length} / {CPNS_FLASHCARDS.length} ({pct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#E6F4F0] dark:bg-[#182723] overflow-hidden">
              <div
                className="h-full bg-[#15803D] dark:bg-[#4ADE80] rounded-full transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Category Tabs + Controls (single horizontal swipe strip on mobile so flashcard stays above the fold) */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 pt-3 border-t border-[#DDE6E0] dark:border-[#223630]">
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
                    : "bg-[#F5F8F6] dark:bg-[#182723] text-[#2d423c] dark:text-[#C3D2C8] hover:border-[#117560]"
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
              className={`w-full sm:w-auto min-h-[44px] px-3 rounded-lg border text-xs font-bold transition-colors ${
                onlyUnmastered
                  ? "bg-[#5EEAD4] border-[#0d1f1b]/20 text-[#0d1f1b]"
                  : "border-[#DDE6E0] dark:border-[#223630] text-[#49605a] dark:text-[#95ADA5]"
              }`}
            >
              {onlyUnmastered ? "Filter: Belum Hafal" : "Belum Hafal"}
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              className="w-full sm:w-auto min-h-[44px] px-3.5 rounded-lg border border-[#DDE6E0] dark:border-[#223630] text-xs font-bold hover:border-[#117560]"
            >
              Acak Kartu
            </button>
          </div>
        </div>
      </div>

      {/* Main Flip Card */}
      {!card ? (
        <div className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-8 text-center space-y-3">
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
            className={`w-full text-left rounded-3xl border p-6 sm:p-10 min-h-[290px] flex flex-col justify-between gap-6 transition-colors shadow-sm ${
              flipped
                ? "bg-[#0a1f1b] border-[#223630] text-white"
                : "bg-white dark:bg-[#101b18] border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 w-full">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  flipped
                    ? "bg-[#5EEAD4] text-[#0d1f1b]"
                    : "bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4]"
                }`}
              >
                {flipped ? "JAWABAN & KUNCI HAFALAN" : card.categoryLabel}
              </span>
              <span
                className={`text-xs font-bold tabular-nums ${
                  flipped ? "text-slate-300" : "text-[#49605a] dark:text-[#95ADA5]"
                }`}
              >
                Kartu {safeIdx + 1} / {deck.length}
              </span>
            </div>

            <div className="space-y-3">
              <p
                className={`text-lg sm:text-xl font-extrabold leading-relaxed whitespace-pre-line ${
                  flipped ? "text-white" : "text-[#0D1F1B] dark:text-white"
                }`}
              >
                {flipped ? card.back : card.front}
              </p>
              {!flipped && card.hint && (
                <p className="text-xs font-medium text-[#49605a] dark:text-[#95ADA5]">
                  Petunjuk: {card.hint}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between w-full text-xs font-semibold">
              <span className={flipped ? "text-[#5EEAD4]" : "text-[#117560] dark:text-[#5EEAD4]"}>
                {flipped ? "Klik untuk kembali ke pertanyaan" : "Klik kartu untuk melihat kunci hafalan →"}
              </span>
              {masteredSet.has(card.id) && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold">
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
              className={`col-span-2 sm:col-span-1 sm:order-2 w-full sm:w-auto min-h-[44px] px-5 rounded-xl text-sm font-bold transition-colors ${
                masteredSet.has(card.id)
                  ? "bg-[#DCFCE7] dark:bg-green-950/50 border border-green-300 dark:border-green-800 text-[#15803D] dark:text-[#4ADE80]"
                  : "bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b]"
              }`}
            >
              {masteredSet.has(card.id) ? "Batal Tandai Hafal" : "Tandai Sudah Hafal ✓"}
            </button>

            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => {
                setIdx((i) => Math.max(0, i - 1));
                setFlipped(false);
              }}
              className="sm:order-1 w-full sm:w-auto min-h-[44px] px-4 rounded-xl border border-[#DDE6E0] dark:border-[#223630] bg-white dark:bg-[#101b18] text-xs sm:text-sm font-semibold disabled:opacity-40"
            >
              ← Sebelumnya
            </button>

            <button
              type="button"
              disabled={safeIdx >= deck.length - 1}
              onClick={() => {
                setIdx((i) => Math.min(deck.length - 1, i + 1));
                setFlipped(false);
              }}
              className="sm:order-3 w-full sm:w-auto min-h-[44px] px-4 sm:px-5 rounded-xl bg-[#117560] hover:bg-[#0A5042] text-white text-xs sm:text-sm font-semibold disabled:opacity-40"
            >
              Berikutnya →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
