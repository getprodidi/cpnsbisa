import React from "react";
import Link from "next/link";

interface GoogleOneClickBannerProps {
  nextPath: string;
  title: string;
  description: string;
}

export function GoogleOneClickBanner({
  nextPath,
  title,
  description,
}: GoogleOneClickBannerProps) {
  const params = new URLSearchParams({ from: "register" });
  if (nextPath && nextPath !== "/dashboard") {
    params.set("next", nextPath);
  }
  const googleHref = `/api/auth/google?${params.toString()}`;
  const registerHref =
    nextPath && nextPath !== "/dashboard"
      ? `/register?next=${encodeURIComponent(nextPath)}`
      : "/register";

  return (
    <section
      aria-label="Daftar cepat dengan Google"
      className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
    >
      <div className="space-y-1.5 max-w-2xl">
        <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
          Akun Gratis CPNSbisa! • Masuk 1 Klik
        </p>
        <h2 className="font-editorial text-xl sm:text-2xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
          {description}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
        <a
          href={googleHref}
          className="min-h-[46px] px-5 rounded-xl inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#FAF9F5] dark:bg-[#131917] dark:hover:bg-[#1E2A26] border border-[#C8D4CE] hover:border-[#0F6855] dark:border-[#34433E] dark:hover:border-[#5EEAD4] text-[#101A17] dark:text-[#F2F7F4] text-sm font-bold shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4]"
        >
          <svg className="w-[18px] h-[18px] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span>Lanjut dengan Google</span>
        </a>
        <Link
          href={registerHref}
          className="min-h-[46px] px-4 rounded-xl inline-flex items-center justify-center bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-bold transition-colors"
        >
          Daftar via Email
        </Link>
      </div>
    </section>
  );
}
