import React from "react";
import { TAKO_SUPPORT_URL } from "@/lib/support-config";

export function IconCoffeeCup({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <line x1="6" y1="2" x2="6" y2="4" />
      <line x1="10" y1="2" x2="10" y2="4" />
      <line x1="14" y1="2" x2="14" y2="4" />
    </svg>
  );
}

interface SupportTakoButtonProps {
  variant?: "footer" | "primary" | "subtle";
  label?: string;
  className?: string;
}

export function SupportTakoButton({
  variant = "primary",
  label = "Donate",
  className = "",
}: SupportTakoButtonProps) {
  const variantCls =
    variant === "footer"
      ? "bg-[#D9FA4D] hover:bg-[#CBEF36] text-[#0C100F] border border-[#D9FA4D] font-extrabold"
      : variant === "subtle"
        ? "bg-[#FAF9F5] hover:bg-[#F3F2EC] dark:bg-[#192220] dark:hover:bg-[#212E2A] text-[#0F6855] dark:text-[#6EE0CC] border border-[#C6DED4] dark:border-[#2B4E44] font-bold"
        : "bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] border border-[#117560] dark:border-[#5EEAD4] font-bold";

  return (
    <a
      href={TAKO_SUPPORT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Donate untuk mendukung CPNSbisa!"
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl text-xs sm:text-sm transition-colors whitespace-nowrap ${variantCls} ${className}`}
    >
      <IconCoffeeCup className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}

export function SupportTakoStrip() {
  return (
    <section
      aria-label="Dukungan sukarela CPNSbisa"
      className="rounded-2xl bg-[#FAF9F5] dark:bg-[#101614] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div className="flex items-start gap-3 min-w-0">
        <span
          aria-hidden="true"
          className="w-10 h-10 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#28443C] text-[#0F6855] dark:text-[#6EE0CC] inline-flex items-center justify-center shrink-0"
        >
          <IconCoffeeCup className="w-5 h-5" />
        </span>
        <div className="space-y-0.5 min-w-0">
          <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
            Merasa terbantu? Seluruh fitur CPNSbisa! tetap 100% gratis
          </p>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
            Dukung biaya operasional server secara sukarela agar seluruh simulasi CAT tetap terbuka gratis.
          </p>
        </div>
      </div>

      <div className="shrink-0">
        <SupportTakoButton variant="primary" label="Donate" />
      </div>
    </section>
  );
}
