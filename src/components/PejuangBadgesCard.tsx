import React from "react";
import Link from "next/link";
import type { BadgeIconKind, PejuangBadge } from "@/lib/pejuang-badges";

function BadgeGlyph({ kind, unlocked }: { kind: BadgeIconKind; unlocked: boolean }) {
  const cls = unlocked
    ? "w-4 h-4 text-[#0F6855] dark:text-[#6EE0CC]"
    : "w-4 h-4 text-[#6B7A74] dark:text-[#7E928A]";

  switch (kind) {
    case "shield":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "target":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
        </svg>
      );
    case "flag":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 4v16" />
          <path d="M5 5h12l-2.5 4L17 13H5" />
        </svg>
      );
    case "trophy":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
          <path d="M12 14v5M8 19h8M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
        </svg>
      );
    case "flame":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 18h16M6 14l4-8 4 5 4-7" />
        </svg>
      );
    case "calendar":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M3 10h18M9 15l2 2 4-4" />
        </svg>
      );
    case "book":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5z" />
          <path d="M8 7h8M8 11h6" />
        </svg>
      );
    case "duel":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 19L19 5M14 5h5v5M5 5l14 14M10 5H5v5" />
        </svg>
      );
  }
}

interface PejuangBadgesCardProps {
  badges: PejuangBadge[];
  compact?: boolean;
}

export function PejuangBadgesCard({ badges, compact = false }: PejuangBadgesCardProps) {
  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const pct = badges.length > 0 ? Math.round((unlockedCount / badges.length) * 100) : 0;

  return (
    <section
      aria-label="Lencana Pejuang CPNS"
      className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4]">
            Lencana Pejuang CPNS 2026
          </h3>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
            Terbuka otomatis dari progres nyata tryout, streak, dan persiapanmu.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] font-mono text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
          {unlockedCount}/{badges.length} terbuka ({pct}%)
        </span>
      </div>

      <div className="h-1.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4] transition-[width] duration-300 ease-out"
          style={{ width: `${Math.max(unlockedCount > 0 ? 8 : 0, pct)}%` }}
        />
      </div>

      <div
        className={`grid gap-2.5 ${
          compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
        }`}
      >
        {badges.map((badge) => (
          <div
            key={badge.id}
            className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition-colors ${
              badge.unlocked
                ? "bg-[#EBF3EF]/75 dark:bg-[#15241F] border-[#A7D5C5] dark:border-[#2A4E43]"
                : "bg-[#FAF9F5] dark:bg-[#18201E] border-[#E5E3DB] dark:border-[#25302C]"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${
                    badge.unlocked
                      ? "bg-white dark:bg-[#101C18] border-[#C6DED4] dark:border-[#2C5248]"
                      : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C]"
                  }`}
                >
                  <BadgeGlyph kind={badge.icon} unlocked={badge.unlocked} />
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                    badge.unlocked
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                      : "bg-[#EAE8DF] dark:bg-[#232E2A] text-[#525E59] dark:text-[#9FB2AA]"
                  }`}
                >
                  {badge.unlocked ? "TERBUKA" : "TERKUNCI"}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                {badge.title}
              </p>
              <p className="text-[11.5px] text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                {badge.description}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5E3DB]/80 dark:border-[#25302C]">
              <span className="font-mono text-[10.5px] font-semibold text-[#3B4A45] dark:text-[#B3C3BC] tabular-nums truncate">
                {badge.progressLabel}
              </span>
              {!badge.unlocked && (
                <Link
                  href={badge.actionHref}
                  className="inline-flex items-center min-h-[44px] -my-2.5 px-1 text-[11px] font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline shrink-0"
                >
                  {badge.actionLabel}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
