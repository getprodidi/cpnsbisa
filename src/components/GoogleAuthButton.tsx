"use client";

import React from "react";

export function getGoogleOAuthErrorMessage(code?: string): string {
  switch ((code || "").trim()) {
    case "":
      return "";
    case "cancelled":
      return "Proses masuk dengan Google dibatalkan. Kamu bisa coba lagi atau lanjut menggunakan email.";
    case "state":
      return "Sesi verifikasi Google sudah kedaluwarsa. Silakan klik Lanjut dengan Google sekali lagi.";
    case "unverified":
      return "Email pada akun Google tersebut belum terverifikasi. Gunakan akun Google lain atau daftar via email.";
    case "ratelimit":
      return "Terlalu banyak percobaan masuk dengan Google. Tunggu beberapa menit lalu coba lagi.";
    case "not_configured":
      return "Login Google sedang belum aktif. Silakan gunakan email dan kata sandi untuk sementara.";
    default:
      return "Gagal menghubungkan akun Google. Silakan coba lagi beberapa saat lagi.";
  }
}

interface GoogleAuthSectionProps {
  from: "login" | "register";
  nextPath: string;
  dividerLabel?: string;
}

export function GoogleAuthSection({
  from,
  nextPath,
  dividerLabel = "atau gunakan email",
}: GoogleAuthSectionProps) {
  const params = new URLSearchParams({ from });
  if (nextPath && nextPath !== "/dashboard") {
    params.set("next", nextPath);
  }
  const href = `/api/auth/google?${params.toString()}`;

  return (
    <div className="space-y-4">
      <a
        href={href}
        className="w-full min-h-[46px] px-4 rounded-xl inline-flex items-center justify-center gap-3 bg-white hover:bg-[#FAF9F5] dark:bg-[#192220] dark:hover:bg-[#202C29] border border-[#D4D8D2] hover:border-[#0F6855] dark:border-[#34433E] dark:hover:border-[#5EEAD4] text-[#101A17] dark:text-[#F2F7F4] text-sm font-semibold shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131917]"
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

      <div className="relative flex items-center" aria-hidden="true">
        <div className="flex-1 border-t border-[#E5E3DB] dark:border-[#25302C]" />
        <span className="px-3 text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
          {dividerLabel}
        </span>
        <div className="flex-1 border-t border-[#E5E3DB] dark:border-[#25302C]" />
      </div>
    </div>
  );
}
