"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CpnsLogoMark } from "@/components/Icons";
import { SmilEmailCheckIcon, SmilSpinnerRingIcon } from "@/components/ThinkUiIcons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GoogleAuthSection, getGoogleOAuthErrorMessage } from "@/components/GoogleAuthButton";
import { suggestEmailTypo } from "@/lib/email-typo";

interface LoginClientProps {
  nextPath: string;
  initialOAuthError?: string;
  emailResetEnabled?: boolean;
}

export function LoginClient({
  nextPath,
  initialOAuthError,
  emailResetEnabled = false,
}: LoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(() => getGoogleOAuthErrorMessage(initialOAuthError));
  const [loading, setLoading] = useState(false);

  // Self-service "Lupa kata sandi?" recovery state
  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [recoveryContact, setRecoveryContact] = useState("");
  const [recoveryLoading, setRecoveryLoading] = useState(false);
  const [recoveryStatus, setRecoveryStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const hasCustomNext = nextPath !== "/dashboard";
  const registerHref = hasCustomNext ? `/register?next=${encodeURIComponent(nextPath)}` : "/register";
  const emailTypoSuggestion = suggestEmailTypo(email);
  const recoveryEffectiveEmail = (recoveryEmail || email).trim().toLowerCase();
  const isRecoveryGmail = recoveryEffectiveEmail.endsWith("@gmail.com");
  const googleLoginHref = (() => {
    const p = new URLSearchParams({ from: "login" });
    if (hasCustomNext) p.set("next", nextPath);
    return `/api/auth/google?${p.toString()}`;
  })();

  useEffect(() => {
    if (!showRecovery) return;
    function onKeyDown(ev: KeyboardEvent) {
      if (ev.key === "Escape") setShowRecovery(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showRecovery]);

  async function handleRecoverySubmit(e: React.FormEvent) {
    e.preventDefault();
    const targetEmail = (recoveryEmail || email).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(targetEmail)) {
      setRecoveryStatus({ type: "err", text: "Masukkan alamat email akun yang valid." });
      return;
    }
    setRecoveryLoading(true);
    setRecoveryStatus(null);
    try {
      if (emailResetEnabled) {
        const res = await fetch("/api/auth/forgot-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: targetEmail }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          setRecoveryStatus({
            type: "ok",
            text:
              data.message ||
              "Jika email tersebut terdaftar di CPNSbisa!, tautan reset kata sandi telah dikirim ke Inbox atau folder Spam kamu (berlaku 20 menit).",
          });
          return;
        }
        if (data.emailConfigured !== false) {
          setRecoveryStatus({
            type: "err",
            text: data.error || "Gagal mengirim tautan reset kata sandi. Coba lagi sebentar lagi.",
          });
          return;
        }
      }

      const contactInfo = recoveryContact.trim() || targetEmail;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Permintaan Reset Sandi",
          contact: contactInfo.slice(0, 120),
          category: "PERTANYAAN",
          pagePath: "/login",
          message: `[RESET PASSWORD] Mohon bantu reset kata sandi untuk akun email: ${targetEmail} (kontak balasan: ${contactInfo}).`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setRecoveryStatus({
          type: "err",
          text: data.error || "Gagal mengirim permintaan. Kamu bisa langsung email ke raave@cpnsbisa.com.",
        });
        return;
      }
      setRecoveryStatus({
        type: "ok",
        text: "Permintaan reset sandi diterima tim CPNSbisa!. Kami akan kirim sandi sementara ke email/kontakmu secepatnya (atau gunakan tombol Masuk dengan Google jika memakai Gmail).",
      });
      setRecoveryContact("");
    } catch {
      setRecoveryStatus({
        type: "err",
        text: "Koneksi terputus. Coba ulangi atau kirim email ke raave@cpnsbisa.com.",
      });
    } finally {
      setRecoveryLoading(false);
    }
  }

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
        const onboardingHref = nextPath.startsWith("/onboarding")
          ? nextPath
          : hasCustomNext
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
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="login-password" className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                  Kata Sandi
                </label>
                <button
                  type="button"
                  onClick={() => {
                    if (!recoveryEmail && email) setRecoveryEmail(email);
                    setRecoveryStatus(null);
                    setShowRecovery((prev) => !prev);
                  }}
                  aria-expanded={showRecovery}
                  className="inline-flex items-center min-h-[44px] px-1 text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
                >
                  {showRecovery ? "Tutup bantuan sandi" : "Lupa kata sandi?"}
                </button>
              </div>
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
              className="btn-cpns-tactile w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl disabled:opacity-60 text-sm font-semibold"
            >
              {loading && <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />}
              <span>{loading ? "Memverifikasi akun..." : "Masuk Sekarang"}</span>
            </button>
          </form>

          {showRecovery && (
            <section
              aria-label="Pemulihan kata sandi"
              className="rounded-2xl bg-[#FAF9F5] dark:bg-[#161F1D] border border-[#C6DED4] dark:border-[#2A423A] p-4 space-y-3.5"
            >
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                  Pemulihan Akun CPNSbisa!
                </p>
                <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  {isRecoveryGmail ? (
                    <>
                      Email <strong className="text-[#101A17] dark:text-[#F2F7F4]">{recoveryEffectiveEmail}</strong> adalah akun Gmail. Cara tercepat tanpa reset sandi adalah klik tombol Google di bawah:
                    </>
                  ) : (
                    <>
                      Jika email akunmu menggunakan <strong className="text-[#101A17] dark:text-[#F2F7F4]">Gmail</strong>, kamu bisa langsung masuk kembali tanpa reset sandi lewat tombol Google:
                    </>
                  )}
                </p>
                <a
                  href={googleLoginHref}
                  className="mt-2 w-full min-h-[44px] px-4 rounded-xl inline-flex items-center justify-center bg-[#EBF3EF] hover:bg-[#DCEBE4] dark:bg-[#172420] dark:hover:bg-[#1E312B] border border-[#C6DED4] dark:border-[#2A423A] text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] transition-colors"
                >
                  Masuk Instan dengan Akun Google
                </a>
              </div>

              <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-2.5">
                <p className="text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                  {emailResetEnabled
                    ? "Atau kirim tautan reset kata sandi otomatis ke emailmu:"
                    : "Pakai email non-Gmail? Minta reset kata sandi:"}
                </p>
                <form onSubmit={handleRecoverySubmit} className="space-y-2.5">
                  <div>
                    <label htmlFor="recovery-email" className="block text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] mb-1">
                      Email akun terdaftar
                    </label>
                    <input
                      id="recovery-email"
                      type="email"
                      required
                      value={recoveryEmail}
                      onChange={(e) => setRecoveryEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full min-h-[44px] px-3 rounded-xl text-xs bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4]"
                    />
                  </div>
                  {!emailResetEnabled && (
                    <div>
                      <label htmlFor="recovery-contact" className="block text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] mb-1">
                        WhatsApp / Email balasan (opsional)
                      </label>
                      <input
                        id="recovery-contact"
                        type="text"
                        value={recoveryContact}
                        onChange={(e) => setRecoveryContact(e.target.value)}
                        placeholder="08xx atau email aktif"
                        className="w-full min-h-[44px] px-3 rounded-xl text-xs bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4]"
                      />
                    </div>
                  )}

                  {recoveryStatus && (
                    <p
                      role={recoveryStatus.type === "err" ? "alert" : "status"}
                      className={`flex items-start gap-2 text-xs font-medium leading-relaxed p-2.5 rounded-xl border ${
                        recoveryStatus.type === "ok"
                          ? "bg-[#DCFCE7] dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                          : "bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300"
                      }`}
                    >
                      {recoveryStatus.type === "ok" && (
                        <SmilEmailCheckIcon className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <span>{recoveryStatus.text}</span>
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="submit"
                      disabled={recoveryLoading}
                      className="btn-cpns-tactile flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 rounded-xl disabled:opacity-60 text-xs font-bold"
                    >
                      {recoveryLoading && <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />}
                      <span>
                        {recoveryLoading
                          ? "Mengirim..."
                          : emailResetEnabled
                            ? "Kirim Tautan Reset ke Email"
                            : "Kirim Permintaan Reset"}
                      </span>
                    </button>
                    <a
                      href="mailto:raave@cpnsbisa.com?subject=Reset%20Kata%20Sandi%20CPNSbisa"
                      className="inline-flex items-center min-h-[44px] px-2 text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] hover:underline"
                    >
                      Atau email admin
                    </a>
                  </div>
                </form>
              </div>
            </section>
          )}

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
