"use client";

import React from "react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0A5042] text-white text-sm font-semibold transition-colors"
    >
      🖨️ Cetak Sertifikat (PDF)
    </button>
  );
}
