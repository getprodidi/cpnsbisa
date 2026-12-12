"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

interface PasswordCardProps {
  initialHasPassword: boolean;
}

function utf8ByteLength(str: string): number {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(str).length;
  }
  return str.length;
}

function EyeIcon({ visible }: { visible: boolean }) {
  if (visible) {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    );
  }
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function PasswordCard({ initialHasPassword }: PasswordCardProps) {
  const router = useRouter();
  const [hasPassword, setHasPassword] = useState(initialHasPassword);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const newPasswordBytes = useMemo(() => utf8ByteLength(newPassword), [newPassword]);
  const tooLong = newPasswordBytes > 72;
  const tooShort = newPassword.length > 0 && newPassword.length < 8;
  const mismatch = confirmPassword.length > 0 && confirmPassword !== newPassword;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (hasPassword && !currentPassword) {
      setFeedback({ type: "err", msg: "Kata sandi saat ini wajib diisi." });
      return;
    }
    if (newPassword.length < 8 || !newPassword.trim()) {
      setFeedback({
        type: "err",
        msg: "Kata sandi baru minimal 8 karakter dan tidak boleh hanya spasi.",
      });
      return;
    }
    if (newPasswordBytes > 72) {
      setFeedback({
        type: "err",
        msg: "Kata sandi baru maksimal 72 byte (sekitar 72 karakter).",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedback({ type: "err", msg: "Konfirmasi kata sandi baru tidak cocok." });
      return;
    }
    if (hasPassword && newPassword === currentPassword) {
      setFeedback({
        type: "err",
        msg: "Kata sandi baru harus berbeda dari kata sandi saat ini.",
      });
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: hasPassword ? currentPassword : "",
          newPassword,
          confirmPassword,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({
          type: "err",
          msg: data.error || "Gagal memperbarui kata sandi. Periksa kembali isianmu.",
        });
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
      if (data.hasPassword) {
        setHasPassword(true);
      }
      setFeedback({
        type: "ok",
        msg:
          data.message ||
          "Kata sandi berhasil diperbarui. Sesi di perangkat lain otomatis keluar demi keamanan.",
      });
      router.refresh();
    } catch {
      setFeedback({ type: "err", msg: "Koneksi bermasalah. Coba lagi sebentar lagi." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 max-w-2xl space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <h2 className="text-lg font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            {hasPassword ? "Keamanan & Ganti Kata Sandi" : "Buat Kata Sandi Login"}
          </h2>
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            {hasPassword
              ? "Mengubah kata sandi akan otomatis mengeluarkan sesi akun di perangkat lain, sementara perangkat ini tetap masuk."
              : "Akunmu terdaftar lewat Google. Kamu bisa membuat kata sandi tambahan agar dapat masuk memakai email dan kata sandi (login Google tetap aktif)."}
          </p>
        </div>
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${
            hasPassword
              ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] border-[#C6DED4] dark:border-[#2A423A]"
              : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#B3C3BC] border-[#DDDAD0] dark:border-[#2C3A34]"
          }`}
        >
          {hasPassword ? "Sandi Aktif" : "Login Google"}
        </span>
      </div>

      {feedback && (
        <div
          role={feedback.type === "err" ? "alert" : "status"}
          className={`p-3.5 rounded-lg text-sm font-semibold ${
            feedback.type === "ok"
              ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
              : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
          }`}
        >
          {feedback.msg}
        </div>
      )}

      {hasPassword && (
        <div className="space-y-1.5">
          <label htmlFor="pwd-current" className="block text-sm font-semibold">
            Kata Sandi Saat Ini
          </label>
          <div className="relative">
            <input
              id="pwd-current"
              type={showCurrent ? "text" : "password"}
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Masukkan kata sandi saat ini"
              className="w-full min-h-[44px] pl-3.5 pr-12 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
            />
            <button
              type="button"
              onClick={() => setShowCurrent((v) => !v)}
              aria-label={showCurrent ? "Sembunyikan kata sandi saat ini" : "Tampilkan kata sandi saat ini"}
              aria-pressed={showCurrent}
              className="absolute right-0 top-0 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#3B4A45] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
            >
              <EyeIcon visible={showCurrent} />
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="pwd-new" className="block text-sm font-semibold">
            Kata Sandi Baru
          </label>
          <div className="relative">
            <input
              id="pwd-new"
              type={showNew ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimal 8 karakter"
              aria-describedby="pwd-new-hint"
              className="w-full min-h-[44px] pl-3.5 pr-12 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
            />
            <button
              type="button"
              onClick={() => setShowNew((v) => !v)}
              aria-label={showNew ? "Sembunyikan kata sandi baru" : "Tampilkan kata sandi baru"}
              aria-pressed={showNew}
              className="absolute right-0 top-0 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#3B4A45] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
            >
              <EyeIcon visible={showNew} />
            </button>
          </div>
          <p
            id="pwd-new-hint"
            className={`text-xs ${
              tooLong || tooShort
                ? "text-[#B91C1C] dark:text-[#F87171] font-medium"
                : "text-[#525E59] dark:text-[#9FB2AA]"
            }`}
          >
            {tooLong
              ? `Terlalu panjang (${newPasswordBytes}/72 byte). Kurangi karakter.`
              : tooShort
                ? `Kurang ${8 - newPassword.length} karakter lagi (minimal 8 karakter).`
                : newPasswordBytes >= 55
                  ? `Panjang saat ini ${newPasswordBytes}/72 byte.`
                  : "Minimal 8 karakter (kombinasi huruf dan angka lebih aman)."}
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="pwd-confirm" className="block text-sm font-semibold">
            Konfirmasi Kata Sandi Baru
          </label>
          <div className="relative">
            <input
              id="pwd-confirm"
              type={showConfirm ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi kata sandi baru"
              aria-describedby="pwd-confirm-hint"
              className="w-full min-h-[44px] pl-3.5 pr-12 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              aria-label={showConfirm ? "Sembunyikan konfirmasi kata sandi" : "Tampilkan konfirmasi kata sandi"}
              aria-pressed={showConfirm}
              className="absolute right-0 top-0 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#3B4A45] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
            >
              <EyeIcon visible={showConfirm} />
            </button>
          </div>
          <p
            id="pwd-confirm-hint"
            className={`text-xs ${
              mismatch
                ? "text-[#B91C1C] dark:text-[#F87171] font-medium"
                : "text-[#525E59] dark:text-[#9FB2AA]"
            }`}
          >
            {mismatch
              ? "Konfirmasi kata sandi belum cocok."
              : confirmPassword.length >= 8 && confirmPassword === newPassword
                ? "Konfirmasi kata sandi cocok."
                : "Ketik ulang kata sandi baru untuk verifikasi."}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={saving || tooLong || tooShort || mismatch}
          className="min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
        >
          {saving
            ? "Memproses..."
            : hasPassword
              ? "Perbarui Kata Sandi"
              : "Buat Kata Sandi"}
        </button>

        {hasPassword && (
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
            Lupa sandi saat ini? Akun Gmail tetap bisa masuk lewat Google, atau hubungi tim lewat Contact Us.
          </p>
        )}
      </div>
    </form>
  );
}
