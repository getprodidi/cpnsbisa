"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CpnsLogoMark } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";

interface LoginClientProps {
  nextPath: string;
}

export function LoginClient({ nextPath }: LoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const hasCustomNext = nextPath !== "/dashboard";
  const registerHref = hasCustomNext ? `/register?next=${encodeURIComponent(nextPath)}` : "/register";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal masuk. Periksa kembali email dan kata sandi.");
        return;
      }
      if (hasCustomNext) {
        router.push(nextPath);
      } else if (data.user?.role === "ADMIN") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
      router.refresh();
    } catch {
      setError("Koneksi bermasalah. Silakan coba beberapa saat lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]">
      <header className="px-4 sm:px-6 h-16 flex items-center justify-between max-w-5xl w-full mx-auto">
        <Link href="/" className="flex items-center gap-2 min-h-[44px] text-[#1D5CE5] dark:text-[#60A5FA]">
          <CpnsLogoMark className="w-8 h-8" />
          <span className="font-extrabold text-lg text-[#0F172A] dark:text-white">
            CPNS<span className="text-[#1D5CE5] dark:text-[#60A5FA]">bisa!</span>
          </span>
        </Link>
        <ThemeToggle />
      </header>

      <main id="main-content" className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            {nextPath.startsWith("/duel/") && (
              <span className="inline-block mb-2 px-3 py-1 rounded-full bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] text-xs font-extrabold">
                Undangan Duel 1v1 • Masuk untuk Gabung
              </span>
            )}
            <h1 className="text-2xl font-extrabold tracking-tight">Masuk ke CPNSbisa!</h1>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-1">
              Lanjutkan progres latihan SKD, SKB, dan pantau peringkatmu.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-[#FEE2E2] dark:bg-red-950/50 border border-red-300 dark:border-red-800 text-sm font-medium text-[#B91C1C] dark:text-[#F87171]"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="block text-sm font-semibold">
                Alamat Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="block text-sm font-semibold">
                Kata Sandi
              </label>
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[46px] rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
            >
              {loading ? "Memverifikasi akun..." : "Masuk Sekarang"}
            </button>
          </form>

          <p className="text-sm text-center text-[#475569] dark:text-[#94A3B8]">
            Belum punya akun?{" "}
            <Link href={registerHref} className="font-semibold text-[#1D5CE5] dark:text-[#60A5FA] hover:underline">
              Daftar akun gratis
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
