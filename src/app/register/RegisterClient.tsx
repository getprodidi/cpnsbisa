"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CpnsLogoMark } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PasswordStrengthField } from "@/components/UiMoments";
import { GoogleAuthSection, getGoogleOAuthErrorMessage } from "@/components/GoogleAuthButton";

interface FormasiOption {
  id: string;
  name: string;
}

interface RegisterClientProps {
  nextPath: string;
  initialOAuthError?: string;
}

export function RegisterClient({ nextPath, initialOAuthError }: RegisterClientProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [targetInstansi, setTargetInstansi] = useState("");
  const [targetFormasiId, setTargetFormasiId] = useState("");
  const [dailyTargetQuestions, setDailyTargetQuestions] = useState(20);
  const [formasiList, setFormasiList] = useState<FormasiOption[]>([]);
  const [error, setError] = useState(() => getGoogleOAuthErrorMessage(initialOAuthError));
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
        <div className="w-full max-w-lg bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-1.5">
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
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap kamu"
                className="w-full min-h-[44px] px-3.5 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
              />
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="reg-email" className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                  Alamat Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@contoh.com"
                  className="w-full min-h-[44px] px-3.5 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
                />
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
            </div>

            <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-4">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Target Persiapan CPNS (bisa diubah kapan saja di Profil)
              </p>

              <div className="space-y-1.5">
                <label htmlFor="reg-instansi" className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                  Target Instansi (opsional)
                </label>
                <input
                  id="reg-instansi"
                  type="text"
                  value={targetInstansi}
                  onChange={(e) => setTargetInstansi(e.target.value)}
                  placeholder="Contoh: Kementerian Keuangan / Pemprov DKI"
                  className="w-full min-h-[44px] px-3.5 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="reg-formasi" className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                    Target Formasi SKB
                  </label>
                  <select
                    id="reg-formasi"
                    value={targetFormasiId}
                    onChange={(e) => setTargetFormasiId(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4]"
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
                  <label htmlFor="reg-daily" className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                    Target Soal Harian
                  </label>
                  <select
                    id="reg-daily"
                    value={dailyTargetQuestions}
                    onChange={(e) => setDailyTargetQuestions(Number(e.target.value))}
                    className="w-full min-h-[44px] px-3 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4]"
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
              className="w-full min-h-[46px] rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
            >
              {loading ? "Membuat akun..." : "Buat Akun & Mulai Belajar"}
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
