"use client";

import React, { useState } from "react";
import { IconClose, IconLink } from "@/components/Icons";
import { CopyMorphIcon } from "@/components/UiMoments";

interface ShareChallengeButtonProps {
  title: string;
  message: string;
  url?: string;
  compact?: boolean;
  label?: string;
  fullWidthMobile?: boolean;
}

export function ShareChallengeButton({
  title,
  message,
  url = "https://cpnsbisa.web.id",
  compact = false,
  label = "Tantang Teman",
  fullWidthMobile = false,
}: ShareChallengeButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const fullText = `${message}\n${url}`;
  const waHref = `https://wa.me/?text=${encodeURIComponent(fullText)}`;
  const threadsHref = `https://www.threads.net/intent/post?text=${encodeURIComponent(fullText)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(fullText)}`;

  const handleTrigger = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: message, url });
        return;
      } catch {
        // User cancelled or browser rejected; open fallback popover
      }
    }
    setOpen((v) => !v);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className={`relative ${fullWidthMobile ? "w-full sm:w-auto sm:inline-block" : "inline-block"}`}>
      <button
        type="button"
        onClick={handleTrigger}
        aria-expanded={open}
        className={`${fullWidthMobile ? "w-full sm:w-auto " : ""}inline-flex items-center justify-center gap-1.5 rounded-lg font-bold transition-colors border ${
          compact
            ? "min-h-[44px] px-3.5 text-xs bg-white dark:bg-[#1B2320] hover:border-[#117560] text-[#101A17] dark:text-slate-100 border-[#E5E3DB] dark:border-[#25302C]"
            : "min-h-[44px] px-4 text-xs sm:text-sm bg-white dark:bg-[#1B2320] hover:border-[#117560] text-[#101A17] dark:text-slate-100 border-[#E5E3DB] dark:border-[#25302C]"
        }`}
      >
        <IconLink className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </button>

      {open && (
        <div className="absolute left-0 sm:left-0 mt-2 z-40 w-[min(16rem,calc(100vw-2rem))] rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-xl p-3 space-y-2">
          <div className="flex items-center justify-between pb-1.5 border-b border-[#E5E3DB] dark:border-[#25302C]">
            <span className="text-xs font-extrabold text-[#101A17] dark:text-white">
              Bagikan Tantangan
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup menu bagikan"
              className="min-h-[44px] min-w-[44px] -my-2 -mr-2 rounded-lg inline-flex items-center justify-center text-[#3B4A45] dark:text-slate-300 hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320]"
            >
              <IconClose className="w-4 h-4" />
            </button>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between w-full min-h-[44px] px-3 rounded-xl bg-[#ECFDF5] dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100"
          >
            <span>Kirim ke WhatsApp</span>
          </a>
          <a
            href={threadsHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between w-full min-h-[44px] px-3 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-white text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            <span>Bagikan ke Threads</span>
          </a>
          <a
            href={xHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between w-full min-h-[44px] px-3 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-[#101A17] dark:text-white text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            <span>Bagikan ke X / Twitter</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 w-full min-h-[44px] px-3 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
          >
            <CopyMorphIcon
              copied={copied}
              className={`w-4 h-4 ${copied ? "text-white dark:text-[#0C100F]" : "text-white dark:text-[#0C100F]"}`}
            />
            <span>{copied ? "Teks Tantangan Disalin" : "Salin Teks Tantangan"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
