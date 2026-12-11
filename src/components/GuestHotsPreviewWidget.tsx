"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const GuestHotsPreviewWidgetInner = dynamic(
  () => import("./GuestHotsPreviewWidgetInner").then((m) => m.GuestHotsPreviewWidget),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-6 sm:p-7 min-h-[340px] flex items-center justify-center text-sm text-[#525E59] dark:text-[#9FB2AA]">
        Memuat 3 soal HOTS SKD 2026...
      </div>
    ),
  }
);

interface GuestHotsPreviewWidgetProps {
  nextPath?: string;
  contextLabel?: string;
}

export function GuestHotsPreviewWidget({
  nextPath = "/tryouts/skd",
  contextLabel = "Pemanasan SKD 2026 Tanpa Login",
}: GuestHotsPreviewWidgetProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }
    const el = hostRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "360px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  if (shouldLoad) {
    return <GuestHotsPreviewWidgetInner nextPath={nextPath} contextLabel={contextLabel} />;
  }

  return (
    <div
      ref={hostRef}
      className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-6 sm:p-7 min-h-[340px] flex flex-col justify-between gap-4"
    >
      <div>
        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-bold uppercase tracking-wide">
          {contextLabel}
        </span>
        <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4] mt-3">
          Coba 3 Soal HOTS SKD 2026
        </h3>
        <p className="text-sm text-[#525E59] dark:text-[#9FB2AA] mt-1.5">
          Uji refleks TWK, TIU Figural, dan TKP langsung di sini tanpa perlu login terlebih dahulu.
        </p>
      </div>
      <div>
        <button
          type="button"
          onClick={() => setShouldLoad(true)}
          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-sm font-semibold transition-colors"
        >
          Muat 3 Soal HOTS
        </button>
      </div>
    </div>
  );
}
