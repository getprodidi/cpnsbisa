"use client";

import React from "react";
import { IconClose, IconExam } from "@/components/Icons";

interface ScratchpadPanelProps {
  open: boolean;
  value: string;
  onChange: (next: string) => void;
  onClose: () => void;
}

export function ScratchpadPanel({ open, value, onChange, onClose }: ScratchpadPanelProps) {
  if (!open) return null;

  return (
    <div
      id="cat-scratchpad-panel"
      role="dialog"
      aria-label="Kertas Buram Digital"
      className="fixed bottom-4 left-4 z-40 w-[calc(100vw-2rem)] sm:w-[340px] rounded-2xl bg-white dark:bg-[#101b18] border-2 border-[#117560]/60 shadow-2xl overflow-hidden"
    >
      <div className="bg-[#0a1f1b] text-white px-3.5 py-1.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#5EEAD4] min-w-0 truncate">
          <IconExam className="w-4 h-4 shrink-0" />
          <span className="truncate">Kertas Buram Digital (TIU)</span>
        </span>
        <div className="flex items-center gap-1 shrink-0">
          {value.length > 0 && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="min-h-[44px] px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold"
            >
              Hapus
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup kertas buram"
            className="min-h-[44px] min-w-[44px] rounded-lg bg-white/10 hover:bg-white/20 inline-flex items-center justify-center"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="p-3">
        <label htmlFor="cat-scratchpad-textarea" className="sr-only">
          Area coretan kertas buram digital
        </label>
        <textarea
          id="cat-scratchpad-textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          data-allow-edit="true"
          rows={6}
          placeholder="Tulis rumus cepat, coretan deret angka, silogisme, atau eliminasi opsi di sini..."
          className="w-full resize-none rounded-xl bg-[#FEFCE8] dark:bg-[#08110F] border border-amber-200 dark:border-[#2d423c] p-2.5 text-xs sm:text-sm font-mono text-[#0D1F1B] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#117560]"
        />
      </div>
    </div>
  );
}
