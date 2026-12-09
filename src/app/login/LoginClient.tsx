"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CpnsLogoMark } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GoogleAuthSection, getGoogleOAuthErrorMessage } from "@/components/GoogleAuthButton";

interface LoginClientProps {
  nextPath: string;
  initialOAuthError?: string;
}

export function LoginClient({ nextPath, initialOAuthError }: LoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(() => getGoogleOAuthErrorMessage(initialOAuthError));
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
      if (data.needsOnboarding) {
        const onboardingHref = hasCustomNext
          ? `/onboarding?next=${encodeURIComponent(nextPath)}`
          : "/onboarding";
        router.push(onboardingHref);
      } else if (hasCustomNext) {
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
        <div className="w-full max-w-md bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-1.5">
            {nextPath.startsWith("/duel/") && (
              <span className="inline-block mb-1.5 px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-semibold">
                Undangan Duel 1v1 • Masuk untuk Gabung
              </span>
            )}
            <h1 className="font-editorial text-2xl sm:text-[28px] font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Masuk ke CPNSbisa!
            </h1>
            <p className="text-sm text-[#525E59] dark:text-[#9FB2AA]">
              Lanjutkan progres latihan SKD, SKB, dan pantau peringkatmu.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 text-sm font-medium text-rose-700 dark:text-rose-300"
            >
              {error}
            </div>
          )}

          <GoogleAuthSection from="login" nextPath={nextPath} dividerLabel="atau masuk dengan email" />

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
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
                className="w-full min-h-[44px] px-3.5 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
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
                className="w-full min-h-[44px] px-3.5 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[46px] rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
            >
              {loading ? "Memverifikasi akun..." : "Masuk Sekarang"}
            </button>
          </form>

          <p className="text-sm text-center text-[#525E59] dark:text-[#9FB2AA]">
            Belum punya akun?{" "}
            <Link href={registerHref} className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
              Daftar akun gratis
            </Link>
          </p>

          <p className="text-[11.5px] text-center text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
            Dengan masuk, kamu menyetujui{" "}
            <Link href="/syarat-ketentuan" className="underline hover:text-[#0F6855] dark:hover:text-[#6EE0CC]">
              Syarat &amp; Ketentuan
            </Link>{" "}
            serta{" "}
            <Link href="/kebijakan-privasi" className="underline hover:text-[#0F6855] dark:hover:text-[#6EE0CC]">
              Kebijakan Privasi
            </Link>{" "}
            CPNSbisa!.
          </p>
        </div>
      </main>
    </div>
  );
}
