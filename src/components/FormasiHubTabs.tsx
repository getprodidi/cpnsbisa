"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const FORMASI_HUB_ITEMS = [
  { href: "/formasi", label: "Cari Formasi", shortLabel: "Cari Formasi" },
  { href: "/kuadran-emas", label: "Kuadran Emas 2D", shortLabel: "Kuadran Emas" },
  { href: "/formasi-sepi", label: "Formasi Sepi", shortLabel: "Formasi Sepi" },
  { href: "/peluang-jurusan", label: "Peluang Jurusan", shortLabel: "Peluang Jurusan" },
  { href: "/statistik-formasi", label: "Statistik & Gaji", shortLabel: "Statistik & Gaji" },
  { href: "/banding-formasi", label: "Bandingkan", shortLabel: "Bandingkan" },
] as const;

export function FormasiHubTabs() {
  const pathname = usePathname() || "/formasi";

  return (
    <div className="relative overflow-hidden">
      <nav
        aria-label="Navigasi fitur riset formasi CPNS 2026"
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 pr-10 sm:pr-0"
      >
        {FORMASI_HUB_ITEMS.map((item) => {
          const active =
            item.href === "/formasi"
              ? pathname === "/formasi"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl text-xs sm:text-[13px] font-semibold border transition-colors whitespace-nowrap ${
                active
                  ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-transparent shadow-sm"
                  : "bg-white dark:bg-[#131917] text-[#3B4A45] dark:text-[#C7D4CE] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
              }`}
            >
              <span className="sm:hidden">{item.shortLabel}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#FAF9F5] via-[#FAF9F5]/80 dark:from-[#0C100F] dark:via-[#0C100F]/80 to-transparent sm:hidden"
      />
    </div>
  );
}
