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
      className="fixed bottom-4 left-4 z-40 w-[calc(100vw-2rem)] sm:w-[340px] rounded-2xl bg-white dark:bg-[#131917] border-2 border-[#117560]/60 shadow-2xl overflow-hidden"
    >
      <div className="bg-[#EBF3EF] dark:bg-[#172420] border-b border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] px-3.5 py-1.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] min-w-0 truncate">
          <IconExam className="w-4 h-4 shrink-0" />
          <span className="truncate">Kertas Buram Digital (TIU)</span>
        </span>
        <div className="flex items-center gap-1 shrink-0">
          {value.length > 0 && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="min-h-[44px] px-2.5 rounded-lg bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] hover:bg-[#F3F2EC] text-[#24322D] dark:text-[#D8E2DD] text-xs font-semibold"
            >
              Hapus
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup kertas buram"
            className="min-h-[44px] min-w-[44px] rounded-lg bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] hover:bg-[#F3F2EC] text-[#24322D] dark:text-[#D8E2DD] inline-flex items-center justify-center"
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
          className="w-full resize-none rounded-xl bg-[#FEFCE8] dark:bg-[#131917] border border-amber-200 dark:border-[#62786F] p-2.5 text-xs sm:text-sm font-mono text-[#101A17] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#117560]"
        />
      </div>
    </div>
  );
}
