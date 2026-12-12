"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

// Official BKN CASN Nasional 2026 registration deadline: 21 Desember 2026 23:59 WIB
const SSCASN_DEADLINE_ISO = "2026-12-21T23:59:59+07:00";
const SSCASN_DEADLINE_MS = Date.parse(SSCASN_DEADLINE_ISO);

interface RemainingTime {
  closed: boolean;
  days: number;
  hours: number;
}

function computeRemaining(nowMs: number): RemainingTime {
  const diff = SSCASN_DEADLINE_MS - nowMs;
  if (diff <= 0) {
    return { closed: true, days: 0, hours: 0 };
  }
  const totalHours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  return { closed: false, days, hours };
}

interface SscasnCountdownBarProps {
  isLoggedIn: boolean;
  contextInstansi?: string;
}

export function SscasnCountdownBar({
  isLoggedIn,
  contextInstansi,
}: SscasnCountdownBarProps) {
  const [remaining, setRemaining] = useState<RemainingTime | null>(null);

  useEffect(() => {
    const update = () => setRemaining(computeRemaining(Date.now()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  const onboardingNext = contextInstansi
    ? `/onboarding?instansi=${encodeURIComponent(contextInstansi)}&next=${encodeURIComponent("/dashboard")}`
    : "/onboarding";
  const googleHref = `/api/auth/google?from=register&next=${encodeURIComponent(onboardingNext)}`;

  const isClosed = remaining?.closed ?? false;
  const badgeLabel = remaining
    ? isClosed
      ? "SKD 2027"
      : `H-${Math.max(1, remaining.days)}`
    : "21 Des 2026";

  return (
    <aside
      aria-label="Jadwal penutupan pendaftaran SSCASN 2026"
      className="rounded-xl sm:rounded-2xl bg-[#FFFDF7] dark:bg-[#131917] border border-[#DDD4BC] dark:border-[#2C3A35] px-3.5 py-2.5 sm:px-5 sm:py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3"
    >
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <span
          className={`shrink-0 inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-extrabold tabular-nums ${
            isClosed
              ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC]"
              : "bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-300/80 dark:border-amber-800/70"
          }`}
        >
          {badgeLabel}
        </span>
        <div className="min-w-0">
          {isClosed ? (
            <p className="text-xs sm:text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
              Pendaftaran SSCASN 2026 telah berakhir. Fokuskan persiapanmu ke SKD CAT (2 - 21 Februari 2027).
            </p>
          ) : (
            <>
              <p className="text-xs sm:text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                Batas submit SSCASN 2026: 21 Des 2026 (23.59 WIB)
              </p>
              <p className="hidden sm:block text-xs text-[#525E59] dark:text-[#9FB2AA] mt-0.5 tabular-nums">
                {remaining
                  ? `Tersisa ${remaining.days} hari ${remaining.hours} jam. Pastikan syarat berkas dan target instansimu sudah aman sebelum klik akhiri pendaftaran.`
                  : "Pastikan syarat berkas dan target instansimu sudah aman sebelum klik akhiri pendaftaran."}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 shrink-0">
        <Link
          href="/checklist"
          className="inline-flex items-center justify-center min-h-[44px] px-3 sm:px-3.5 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#192220] dark:hover:bg-[#202C29] border border-[#DDDAD0] dark:border-[#2C3A35] text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] transition-colors cursor-pointer"
        >
          Checklist Berkas
        </Link>
        {isLoggedIn ? (
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center min-h-[44px] px-3 sm:px-3.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors cursor-pointer"
          >
            Dashboard Target
          </Link>
        ) : (
          <a
            href={googleHref}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-3 sm:px-3.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z"
              />
            </svg>
            <span className="sm:hidden">Simpan Target</span>
            <span className="hidden sm:inline">Simpan via Google</span>
          </a>
        )}
      </div>
    </aside>
  );
}
