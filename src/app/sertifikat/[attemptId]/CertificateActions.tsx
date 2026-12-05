"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  IconArrowLeft,
  IconCheckCircle,
  IconDownload,
  IconLink,
  IconPrinter,
} from "@/components/Icons";

interface CertificateActionsProps {
  attemptId: string;
  fileName: string;
  verifyUrl: string;
}

export function CertificateActions({
  attemptId,
  fileName,
  verifyUrl,
}: CertificateActionsProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyVerifyLink() {
    try {
      await navigator.clipboard.writeText(verifyUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="no-print sm:sticky sm:top-0 z-30 bg-white/95 dark:bg-[#131917]/95 border-b border-[#E5E3DB] dark:border-[#25302C] backdrop-blur-xs">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full sm:w-auto">
          <Link
            href={`/history/${attemptId}/result`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl sm:rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs sm:text-sm font-semibold text-[#101A17] dark:text-slate-100 hover:border-[#117560] transition-colors"
          >
            <IconArrowLeft className="w-4 h-4 shrink-0" />
            <span>Kembali</span>
          </Link>

          <a
            href={`/api/sertifikat/${attemptId}/pdf`}
            download={fileName}
            className="sm:hidden w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs font-bold transition-colors"
          >
            <IconDownload className="w-4 h-4 shrink-0" />
            <span>Unduh PDF (A4)</span>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
          <a
            href={`/api/sertifikat/${attemptId}/pdf`}
            download={fileName}
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] text-white text-sm font-bold transition-colors"
          >
            <IconDownload className="w-4 h-4 shrink-0" />
            <span>Unduh PDF (A4)</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-xl sm:rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-slate-100 hover:border-[#117560] text-xs sm:text-sm font-semibold transition-colors"
          >
            <IconPrinter className="w-4 h-4 shrink-0" />
            <span>Cetak</span>
          </button>

          <button
            type="button"
            onClick={handleCopyVerifyLink}
            aria-live="polite"
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-xl sm:rounded-lg border text-xs sm:text-sm font-semibold transition-colors ${
              copied
                ? "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                : "border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-slate-100 hover:border-[#117560]"
            }`}
          >
            {copied ? (
              <>
                <IconCheckCircle className="w-4 h-4 shrink-0" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <IconLink className="w-4 h-4 shrink-0" />
                <span>Salin Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
