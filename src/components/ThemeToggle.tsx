"use client";

import React, { useEffect, useState } from "react";
import { IconMoon, IconSun } from "./Icons";

interface ThemeToggleProps {
  compact?: boolean;
}

export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains("dark"));
    sync();
    setMounted(true);
    window.addEventListener("cpnsbisa-theme-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("cpnsbisa-theme-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("cpnsbisa-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("cpnsbisa-theme", "light");
    }
    window.dispatchEvent(new Event("cpnsbisa-theme-change"));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
      aria-pressed={dark}
      className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3 rounded-lg border border-[#DDE6E0] dark:border-[#223630] bg-white dark:bg-[#182723] text-[#2D423C] dark:text-[#F2FAF7] hover:bg-[#F5F8F6] dark:hover:bg-[#1F332D] transition-colors text-sm font-medium"
    >
      {mounted && dark ? (
        <>
          <IconSun className="w-5 h-5 text-amber-400" />
          {!compact && <span className="hidden sm:inline">Mode Terang</span>}
        </>
      ) : (
        <>
          <IconMoon className="w-5 h-5 text-[#117560]" />
          {!compact && <span className="hidden sm:inline">Mode Gelap</span>}
        </>
      )}
    </button>
  );
}
