"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CpnsLogoMark } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";

interface ResetPasswordClientProps {
  token: string;
}

function utf8ByteLength(str: string): number {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(str).length;
  }
  return str.length;
}

export function ResetPasswordClient({ token: initialToken }: ResetPasswordClientProps) {
  const [token] = useState(initialToken);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  // Scrub secret reset token from browser address bar and session history immediately on mount.
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.search.includes("token=")) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  const bytes = useMemo(() => utf8ByteLength(newPassword), [newPassword]);
  const tooLong = bytes > 72;
  const tooShort = newPassword.length > 0 && newPassword.length < 8;
  const mismatch = confirmPassword.length > 0 && confirmPassword !== newPassword;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!token) {
      setError("Tautan reset kata sandi tidak lengkap. Ajukan ulang dari halaman Masuk.");
      return;
    }
    if (newPassword.length < 8 || !newPassword.trim()) {
      setError("Kata sandi baru minimal 8 karakter dan tidak boleh hanya spasi.");
      return;
    }
    if (bytes > 72) {
      setError("Kata sandi baru maksimal 72 byte (sekitar 72 karakter).");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Konfirmasi kata sandi baru tidak cocok.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword, confirmPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Gagal mereset kata sandi. Tautan mungkin sudah kedaluwarsa.");
        return;
      }
      setDone(true);
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setError("Koneksi bermasalah. Silakan coba lagi.");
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
            <h1 className="font-editorial text-2xl sm:text-[28px] font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Buat Kata Sandi Baru
            </h1>
            <p className="text-sm text-[#525E59] dark:text-[#9FB2AA]">
              Setelah kata sandi diperbarui, semua sesi lama di perangkat lain otomatis keluar demi keamanan akunmu.
            </p>
          </div>

          {done ? (
            <div className="space-y-4">
              <div
                role="status"
                className="p-4 rounded-xl bg-[#DCFCE7] dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-sm font-semibold text-emerald-900 dark:text-emerald-200"
              >
                Kata sandi berhasil diperbarui! Kamu sekarang bisa masuk menggunakan kata sandi barumu.
              </div>
              <Link
                href="/login"
                className="w-full min-h-[46px] inline-flex items-center justify-center rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
              >
                Masuk ke Akun Sekarang
              </Link>
            </div>
          ) : !token ? (
            <div className="space-y-4">
              <div
                role="alert"
                className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 text-sm font-medium text-rose-700 dark:text-rose-300"
              >
                Tautan reset kata sandi tidak ditemukan. Silakan klik tombol Lupa kata sandi di halaman Masuk untuk meminta tautan baru.
              </div>
              <Link
                href="/login"
                className="w-full min-h-[46px] inline-flex items-center justify-center rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
              >
                Kembali ke Halaman Masuk
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 text-sm font-medium text-rose-700 dark:text-rose-300"
                >
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="reset-new-pwd" className="block text-sm font-semibold">
                  Kata Sandi Baru
                </label>
                <div className="relative">
                  <input
                    id="reset-new-pwd"
                    type={showNew ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimal 8 karakter"
                    className="w-full min-h-[44px] pl-3.5 pr-12 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((v) => !v)}
                    aria-label={showNew ? "Sembunyikan kata sandi baru" : "Tampilkan kata sandi baru"}
                    aria-pressed={showNew}
                    className="absolute right-0 top-0 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]"
                  >
                    {showNew ? "Tutup" : "Lihat"}
                  </button>
                </div>
                {(tooLong || tooShort) && (
                  <p className="text-xs text-rose-700 dark:text-rose-300 font-medium">
                    {tooLong
                      ? `Terlalu panjang (${bytes}/72 byte). Kurangi karakter.`
                      : `Kurang ${8 - newPassword.length} karakter lagi (minimal 8 karakter).`}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reset-confirm-pwd" className="block text-sm font-semibold">
                  Konfirmasi Kata Sandi Baru
                </label>
                <div className="relative">
                  <input
                    id="reset-confirm-pwd"
                    type={showConfirm ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ulangi kata sandi baru"
                    className="w-full min-h-[44px] pl-3.5 pr-12 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? "Sembunyikan konfirmasi sandi" : "Tampilkan konfirmasi sandi"}
                    aria-pressed={showConfirm}
                    className="absolute right-0 top-0 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]"
                  >
                    {showConfirm ? "Tutup" : "Lihat"}
                  </button>
                </div>
                {mismatch && (
                  <p className="text-xs text-rose-700 dark:text-rose-300 font-medium">
                    Konfirmasi kata sandi belum cocok.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || tooLong || tooShort || mismatch}
                className="w-full min-h-[46px] rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
              >
                {loading ? "Menyimpan kata sandi..." : "Simpan Kata Sandi Baru"}
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
