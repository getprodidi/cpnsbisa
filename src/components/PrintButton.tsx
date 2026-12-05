"use client";

import React from "react";
import { IconDownload } from "@/components/Icons";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0A5042] text-white text-sm font-semibold transition-colors"
    >
      <IconDownload aria-hidden="true" className="w-4 h-4 shrink-0" />
      <span>Cetak Sertifikat (PDF)</span>
    </button>
  );
}
