"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CpnsLogoMark } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";

interface FormasiOption {
  id: string;
  name: string;
}

interface RegisterClientProps {
  nextPath: string;
}

export function RegisterClient({ nextPath }: RegisterClientProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [targetInstansi, setTargetInstansi] = useState("");
  const [targetFormasiId, setTargetFormasiId] = useState("");
  const [dailyTargetQuestions, setDailyTargetQuestions] = useState(20);
  const [formasiList, setFormasiList] = useState<FormasiOption[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const hasCustomNext = nextPath !== "/dashboard";
  const loginHref = hasCustomNext ? `/login?next=${encodeURIComponent(nextPath)}` : "/login";

  useEffect(() => {
    fetch("/api/formasi")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.formasi)) setFormasiList(d.formasi);
      })
      .catch(() => {});
  }, []);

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
          targetInstansi,
          targetFormasiId: targetFormasiId || null,
          dailyTargetQuestions,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mendaftarkan akun.");
        return;
      }
      router.push(hasCustomNext ? nextPath : "/dashboard");
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server. Coba lagi.");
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
        <div className="w-full max-w-lg bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            {nextPath.startsWith("/duel/") && (
              <span className="inline-block mb-2 px-3 py-1 rounded-full bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] text-xs font-extrabold">
                Undangan Duel 1v1 • Daftar Gratis &amp; Gabung
              </span>
            )}
            <h1 className="text-2xl font-extrabold tracking-tight">Daftar Akun Peserta Gratis</h1>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-1">
              Simpan progres belajar, streak harian, bookmark soal, dan skor leaderboard kamu.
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
              <label htmlFor="reg-name" className="block text-sm font-semibold">
                Nama Lengkap
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap kamu"
                className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="reg-email" className="block text-sm font-semibold">
                  Alamat Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@contoh.com"
                  className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-password" className="block text-sm font-semibold">
                  Kata Sandi (min. 8 karakter)
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 8 karakter"
                  className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-[#DCE4F0] dark:border-[#263348] space-y-4">
              <p className="text-xs font-bold text-[#174AC0] dark:text-[#60A5FA]">
                Target Persiapan CPNS (bisa diubah kapan saja di Profil)
              </p>

              <div className="space-y-1.5">
                <label htmlFor="reg-instansi" className="block text-sm font-semibold">
                  Target Instansi (opsional)
                </label>
                <input
                  id="reg-instansi"
                  type="text"
                  value={targetInstansi}
                  onChange={(e) => setTargetInstansi(e.target.value)}
                  placeholder="Contoh: Kementerian Keuangan / Pemprov DKI"
                  className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="reg-formasi" className="block text-sm font-semibold">
                    Target Formasi SKB
                  </label>
                  <select
                    id="reg-formasi"
                    value={targetFormasiId}
                    onChange={(e) => setTargetFormasiId(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
                  >
                    <option value="">Pilih formasi (opsional)</option>
                    {formasiList.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="reg-daily" className="block text-sm font-semibold">
                    Target Soal Harian
                  </label>
                  <select
                    id="reg-daily"
                    value={dailyTargetQuestions}
                    onChange={(e) => setDailyTargetQuestions(Number(e.target.value))}
                    className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
                  >
                    <option value={10}>10 soal / hari</option>
                    <option value={20}>20 soal / hari</option>
                    <option value={30}>30 soal / hari</option>
                    <option value={50}>50 soal / hari</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[46px] rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
            >
              {loading ? "Membuat akun..." : "Buat Akun & Mulai Belajar"}
            </button>
          </form>

          <p className="text-sm text-center text-[#475569] dark:text-[#94A3B8]">
            Sudah punya akun?{" "}
            <Link href={loginHref} className="font-semibold text-[#1D5CE5] dark:text-[#60A5FA] hover:underline">
              Masuk di sini
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
