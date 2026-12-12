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
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("cpnsbisa-theme-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      observer.disconnect();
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

  const showSun = mounted && dark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
      aria-pressed={dark}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] ${
        compact ? "px-2.5" : "pl-3 pr-3.5"
      } rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#24322D] dark:text-[#F2FAF7] hover:bg-[#F3F2EC] dark:hover:bg-[#1F332D] transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.96] text-sm font-medium`}
    >
      <span className="relative w-5 h-5 inline-flex items-center justify-center shrink-0" aria-hidden="true">
        <span
          className={`absolute inset-0 inline-flex items-center justify-center transition-[opacity,filter,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
            showSun ? "scale-100 opacity-100 blur-0" : "scale-[0.25] opacity-0 blur-[4px]"
          }`}
        >
          <IconSun className="w-5 h-5 text-amber-400" />
        </span>
        <span
          className={`inline-flex items-center justify-center transition-[opacity,filter,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
            showSun ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-0"
          }`}
        >
          <IconMoon className="w-5 h-5 text-[#117560]" />
        </span>
      </span>
      {!compact && <span className="hidden sm:inline">{showSun ? "Mode Terang" : "Mode Gelap"}</span>}
    </button>
  );
}
