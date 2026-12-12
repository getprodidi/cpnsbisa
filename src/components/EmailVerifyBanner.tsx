"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SmilEmailCheckIcon, SmilSpinnerRingIcon } from "@/components/ThinkUiIcons";

interface EmailVerifyBannerProps {
  email: string;
  emailServiceReady: boolean;
  returnPath?: string;
  initialSent?: boolean;
  initialCooldownSec?: number;
}

export function EmailVerifyBanner({
  email,
  emailServiceReady,
  returnPath = "/dashboard",
  initialSent = false,
  initialCooldownSec = 0,
}: EmailVerifyBannerProps) {
  const router = useRouter();
  const isGmail = email.trim().toLowerCase().endsWith("@gmail.com");

  const [code, setCode] = useState("");
  const [sending, setSending] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [cooldown, setCooldown] = useState(Math.max(0, Math.floor(initialCooldownSec)));
  const [verified, setVerified] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(
    initialSent
      ? {
          type: "ok",
          msg: `Email verifikasi berisi kode 6 digit sudah dikirim ke ${email}. Cek Inbox atau folder Spam.`,
        }
      : null
  );

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  // If Resend is not configured yet and email is not Gmail, hide banner cleanly to avoid a dead CTA.
  if (!emailServiceReady && !isGmail) {
    return null;
  }

  if (verified) {
    return (
      <div
        role="status"
        className="rounded-2xl bg-[#DCFCE7] dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 p-4 text-sm font-semibold text-emerald-900 dark:text-emerald-200 flex items-center gap-2.5"
      >
        <SmilEmailCheckIcon className="w-5 h-5 shrink-0" />
        <span>
          Email {email} berhasil diverifikasi! Akun CPNSbisa! kamu sekarang terlindungi penuh.
        </span>
      </div>
    );
  }

  async function handleSendCode() {
    setSending(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/auth/verify-email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const retryHeader = Number(res.headers.get("Retry-After") || "0");
        if (res.status === 429 && Number.isFinite(retryHeader) && retryHeader > 0) {
          setCooldown(Math.min(180, Math.ceil(retryHeader)));
        }
        setFeedback({
          type: "err",
          msg: data.error || "Gagal mengirim ulang email verifikasi. Coba lagi sebentar lagi.",
        });
        return;
      }
      if (data.alreadyVerified) {
        setVerified(true);
        router.refresh();
        return;
      }
      setCooldown(60);
      setFeedback({
        type: "ok",
        msg:
          data.message ||
          `Kode verifikasi 6 digit sudah dikirim ke ${email}. Cek Inbox atau folder Spam.`,
      });
    } catch {
      setFeedback({ type: "err", msg: "Koneksi bermasalah. Coba ulangi sebentar lagi." });
    } finally {
      setSending(false);
    }
  }

  async function handleConfirmCode(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = code.replace(/\D/g, "");
    if (cleaned.length !== 6) {
      setFeedback({ type: "err", msg: "Masukkan tepat 6 digit angka kode verifikasi." });
      return;
    }
    setConfirming(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/auth/verify-email/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: cleaned }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({
          type: "err",
          msg: data.error || "Kode verifikasi tidak valid atau sudah kedaluwarsa.",
        });
        return;
      }
      setVerified(true);
      router.refresh();
    } catch {
      setFeedback({ type: "err", msg: "Koneksi bermasalah. Coba ulangi sebentar lagi." });
    } finally {
      setConfirming(false);
    }
  }

  const googleVerifyHref = `/api/auth/google?from=login&next=${encodeURIComponent(returnPath)}`;

  return (
    <section
      aria-label="Verifikasi alamat email"
      className="rounded-2xl bg-[#FFFBEB] dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800/80 shadow-[var(--shadow-border)] p-4 sm:p-5 space-y-3.5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            Verifikasi Email Akun
          </p>
          <p className="text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]">
            Email <span className="font-mono text-xs sm:text-sm">{email}</span> belum terverifikasi.
          </p>
          <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
            Kamu tetap bisa latihan CAT seperti biasa. Verifikasi email untuk mengamankan akun dan mengaktifkan fitur reset sandi mandiri.
          </p>
        </div>

        {isGmail && (
          <a
            href={googleVerifyHref}
            className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] border border-amber-300 dark:border-amber-700 text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] shrink-0"
          >
            Verifikasi Instan via Google
          </a>
        )}
      </div>

      {emailServiceReady && (
        <form onSubmit={handleConfirmCode} className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="verify-otp-input" className="sr-only">
            Kode OTP 6 digit
          </label>
          <input
            id="verify-otp-input"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="Kode 6 digit"
            className="w-36 min-h-[44px] px-3.5 rounded-xl text-sm font-mono tabular-nums tracking-[0.2em] text-center bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4]"
          />
          <button
            type="submit"
            disabled={confirming || code.length !== 6}
            className="btn-cpns-tactile inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl disabled:bg-[#D5E2DD] dark:disabled:bg-[#1E2C28] disabled:text-[#3A4D46] dark:disabled:text-[#93A8A0] disabled:border-[#C6DED4] dark:disabled:border-[#2A423A] disabled:shadow-none text-xs font-bold"
          >
            {confirming && <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />}
            <span>{confirming ? "Memeriksa..." : "Verifikasi Kode"}</span>
          </button>
          <button
            type="button"
            onClick={handleSendCode}
            disabled={sending || cooldown > 0}
            className="btn-cpns-tactile-ghost inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl disabled:opacity-60 text-xs font-semibold"
          >
            {sending && <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />}
            <span className="tabular-nums">
              {sending
                ? "Mengirim ulang..."
                : cooldown > 0
                  ? `Kirim Ulang Email (${cooldown} dtk)`
                  : "Kirim Ulang Email"}
            </span>
          </button>
        </form>
      )}

      {feedback && (
        <p
          role={feedback.type === "err" ? "alert" : "status"}
          className={`flex items-start gap-2 text-xs font-medium px-3 py-2 rounded-xl border ${
            feedback.type === "ok"
              ? "bg-[#DCFCE7] dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
              : "bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300"
          }`}
        >
          {feedback.type === "ok" && <SmilEmailCheckIcon className="w-4 h-4 shrink-0 mt-0.5" />}
          <span>{feedback.msg}</span>
        </p>
      )}
    </section>
  );
}
