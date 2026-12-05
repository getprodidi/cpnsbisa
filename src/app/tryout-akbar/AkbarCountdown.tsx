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
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] tabular-nums">
      <IconClock className="w-3.5 h-3.5 shrink-0" />
      <span>Tutup dalam {label}</span>
    </span>
  );
}
