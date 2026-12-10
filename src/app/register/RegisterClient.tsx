"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CpnsLogoMark } from "@/components/Icons";
import { SmilSpinnerRingIcon } from "@/components/ThinkUiIcons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PasswordStrengthField } from "@/components/UiMoments";
import { GoogleAuthSection, getGoogleOAuthErrorMessage } from "@/components/GoogleAuthButton";
import { suggestEmailTypo } from "@/lib/email-typo";

interface RegisterClientProps {
  nextPath: string;
  initialOAuthError?: string;
}

export function RegisterClient({ nextPath, initialOAuthError }: RegisterClientProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(() => getGoogleOAuthErrorMessage(initialOAuthError));
  const [loading, setLoading] = useState(false);

  const hasCustomNext = nextPath !== "/dashboard";
  const loginHref = hasCustomNext ? `/login?next=${encodeURIComponent(nextPath)}` : "/login";
  const emailTypoSuggestion = suggestEmailTypo(email);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mendaftarkan akun.");
        return;
      }
      const onboardingHref = nextPath.startsWith("/onboarding")
        ? nextPath
        : hasCustomNext
          ? `/onboarding?next=${encodeURIComponent(nextPath)}`
          : "/onboarding";
      router.push(onboardingHref);
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server. Coba lagi.");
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
            {nextPath.startsWith("/onboarding") && (() => {
              const idx = nextPath.indexOf("?");
              const inst = idx >= 0 ? new URLSearchParams(nextPath.slice(idx + 1)).get("instansi") : null;
              if (!inst) return null;
              return (
                <span className="inline-block mb-1.5 px-2.5 py-1 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-semibold">
                  Target otomatis: {inst}
                </span>
              );
            })()}
            {nextPath.startsWith("/duel/") && (
              <span className="inline-block mb-1.5 px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-semibold">
                Undangan Duel 1v1 • Daftar Gratis &amp; Gabung
              </span>
            )}
            <h1 className="font-editorial text-2xl sm:text-[28px] font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Daftar Akun Peserta Gratis
            </h1>
            <p className="text-sm text-[#525E59] dark:text-[#9FB2AA]">
              Simpan progres belajar, streak harian, bookmark soal, dan skor leaderboard kamu.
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

          <GoogleAuthSection from="register" nextPath={nextPath} dividerLabel="atau daftar dengan email" />

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="reg-name" className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                Nama Lengkap
              </label>
              <input
                id="reg-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap kamu"
                className="w-full min-h-[44px] px-3.5 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="reg-email" className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                Alamat Email
              </label>
              <input
                id="reg-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@contoh.com"
                className="w-full min-h-[44px] px-3.5 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
              />
              {emailTypoSuggestion && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FFFBEB] dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
                  <span>
                    Maksudmu <strong className="font-mono">{emailTypoSuggestion}</strong>?
                  </span>
                  <button
                    type="button"
                    onClick={() => setEmail(emailTypoSuggestion)}
                    className="min-h-[44px] px-3 rounded-lg bg-[#117560] text-white font-semibold hover:bg-[#0D5D4C] transition-colors"
                  >
                    Perbaiki Email
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="reg-password" className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                Kata Sandi (min. 8 karakter)
              </label>
              <PasswordStrengthField
                id="reg-password"
                value={password}
                onChange={setPassword}
                minLength={8}
                required
                placeholder="Minimal 8 karakter"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-cpns-tactile w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl disabled:opacity-60 text-sm font-semibold"
            >
              {loading && <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />}
              <span>{loading ? "Membuat akun..." : "Buat Akun & Lanjut"}</span>
            </button>
          </form>

          <p className="text-sm text-center text-[#525E59] dark:text-[#9FB2AA]">
            Sudah punya akun?{" "}
            <Link href={loginHref} className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
              Masuk di sini
            </Link>
          </p>

          <p className="text-[11.5px] text-center text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
            Dengan mendaftar, kamu menyetujui{" "}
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
