"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CpnsLogoMark } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";

interface VerifyEmailClientProps {
  token: string;
  isLoggedIn: boolean;
}

export function VerifyEmailClient({ token, isLoggedIn }: VerifyEmailClientProps) {
  const [state, setState] = useState<"loading" | "ok" | "err">(token ? "loading" : "err");
  const [message, setMessage] = useState(
    token
      ? "Sedang memverifikasi tautan email kamu..."
      : "Tautan verifikasi tidak lengkap. Gunakan tautan dari email terbaru atau masukkan kode 6 digit di Dashboard."
  );

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.search.includes("token=")) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    if (!token) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/auth/verify-email/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (!res.ok) {
          setState("err");
          setMessage(
            data.error ||
              "Tautan verifikasi tidak valid atau sudah kedaluwarsa. Minta kode baru di Dashboard atau Profil."
          );
          return;
        }
        setState("ok");
        setMessage(
          data.message || "Alamat email berhasil diverifikasi! Akun CPNSbisa! kamu sekarang makin aman."
        );
      } catch {
        if (cancelled) return;
        setState("err");
        setMessage("Koneksi bermasalah saat memverifikasi tautan. Muat ulang halaman ini untuk mencoba lagi.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <header className="w-full bg-white dark:bg-[#131917] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 min-h-[44px] text-[#101A17] dark:text-[#F2F7F4]">
            <span className="w-8 h-8 rounded-lg bg-[#FAF9F5] dark:bg-[#0E1715] border border-[#E5E3DB] dark:border-[#25302C] inline-flex items-center justify-center shrink-0">
              <CpnsLogoMark className="w-6 h-6" />
            </span>
            <span className="font-extrabold text-lg">
              CPNS<span className="text-[#0F6855] dark:text-[#6EE0CC]">bisa!</span>
            </span>
          </Link>
          <ThemeToggle compact />
        </div>
      </header>

      <main id="main-content" className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 sm:p-8 shadow-xs space-y-5 text-center">
          <div className="space-y-2">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${
                state === "ok"
                  ? "bg-[#DCFCE7] dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800"
                  : state === "err"
                    ? "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800"
                    : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] border-[#C6DED4] dark:border-[#2A423A]"
              }`}
            >
              {state === "ok"
                ? "Email Terverifikasi"
                : state === "err"
                  ? "Verifikasi Gagal"
                  : "Memverifikasi..."}
            </span>
            <h1 className="font-editorial text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              {state === "ok"
                ? "Alamat Email Berhasil Diverifikasi!"
                : state === "err"
                  ? "Tautan Tidak Berlaku"
                  : "Memeriksa Tautan Verifikasi"}
            </h1>
            <p
              role={state === "err" ? "alert" : "status"}
              className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed"
            >
              {message}
            </p>
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <Link
              href={isLoggedIn ? "/dashboard" : "/login"}
              className="w-full min-h-[46px] inline-flex items-center justify-center rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
            >
              {isLoggedIn ? "Lanjut ke Dashboard" : "Masuk ke Akun"}
            </Link>
            <Link
              href="/"
              className="w-full min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#DDDAD0] dark:border-[#25302C] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
