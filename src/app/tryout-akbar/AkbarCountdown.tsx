"use client";

import React, { useEffect, useState } from "react";
import { IconClock } from "@/components/Icons";

export function AkbarCountdown({ endsAtIso }: { endsAtIso: string }) {
  const [label, setLabel] = useState<string>("Menghitung...");

  useEffect(() => {
    const endMs = new Date(endsAtIso).getTime();
    const tick = () => {
      const diff = Math.max(0, endMs - Date.now());
      const days = Math.floor(diff / (24 * 60 * 60 * 1000));
      const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
      const mins = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
      const secs = Math.floor((diff % (60 * 1000)) / 1000);
      setLabel(
        `${days}h ${String(hours).padStart(2, "0")}j ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}d`
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAtIso]);

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold text-[#5EEAD4] tabular-nums">
      <IconClock className="w-3.5 h-3.5 shrink-0" />
      <span>Tutup dalam {label}</span>
    </span>
  );
}
