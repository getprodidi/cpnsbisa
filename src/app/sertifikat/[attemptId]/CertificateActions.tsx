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
    <div className="no-print sticky top-0 z-30 bg-white/95 dark:bg-[#101b18]/95 border-b border-[#DDE6E0] dark:border-[#223630] backdrop-blur-xs">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <Link
          href={`/history/${attemptId}/result`}
          className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg border border-[#DDE6E0] dark:border-[#223630] text-xs sm:text-sm font-semibold text-[#0D1F1B] dark:text-slate-100 hover:border-[#117560] transition-colors self-start"
        >
          <IconArrowLeft className="w-4 h-4 shrink-0" />
          <span>Kembali ke Hasil</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`/api/sertifikat/${attemptId}/pdf`}
            download={fileName}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-[#117560] hover:bg-[#0A5042] text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <IconDownload className="w-4 h-4 shrink-0" />
            <span>Unduh PDF (A4)</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border border-[#DDE6E0] dark:border-[#223630] bg-white dark:bg-[#182723] text-[#0D1F1B] dark:text-slate-100 hover:border-[#117560] text-xs sm:text-sm font-semibold transition-colors"
          >
            <IconPrinter className="w-4 h-4 shrink-0" />
            <span>Cetak</span>
          </button>

          <button
            type="button"
            onClick={handleCopyVerifyLink}
            aria-live="polite"
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border text-xs sm:text-sm font-semibold transition-colors ${
              copied
                ? "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                : "border-[#DDE6E0] dark:border-[#223630] bg-white dark:bg-[#182723] text-[#0D1F1B] dark:text-slate-100 hover:border-[#117560]"
            }`}
          >
            {copied ? (
              <>
                <IconCheckCircle className="w-4 h-4 shrink-0" />
                <span>Link Verifikasi Disalin</span>
              </>
            ) : (
              <>
                <IconLink className="w-4 h-4 shrink-0" />
                <span>Salin Link Verifikasi</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
