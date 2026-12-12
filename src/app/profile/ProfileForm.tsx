"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface ProfileFormProps {
  initialName: string;
  email: string;
  emailVerified?: boolean;
  initialInstansi: string;
  initialFormasiId: string;
  initialDailyTarget: number;
  initialEmailDigestEnabled?: boolean;
  formasiList: Array<{ id: string; name: string }>;
}

export function ProfileForm({
  initialName,
  email,
  emailVerified = false,
  initialInstansi,
  initialFormasiId,
  initialDailyTarget,
  initialEmailDigestEnabled = true,
  formasiList,
}: ProfileFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [targetInstansi, setTargetInstansi] = useState(initialInstansi);
  const [targetFormasiId, setTargetFormasiId] = useState(initialFormasiId);
  const [dailyTargetInput, setDailyTargetInput] = useState(String(initialDailyTarget));
  const [emailDigestEnabled, setEmailDigestEnabled] = useState(initialEmailDigestEnabled);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsedTarget = Number(dailyTargetInput);
    const clampedTarget = Number.isFinite(parsedTarget)
      ? Math.min(110, Math.max(5, Math.round(parsedTarget)))
      : initialDailyTarget;
    setDailyTargetInput(String(clampedTarget));
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          targetInstansi,
          targetFormasiId: targetFormasiId || null,
          dailyTargetQuestions: clampedTarget,
          emailDigestEnabled,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", msg: data.error || "Gagal memperbarui profil." });
        return;
      }
      setFeedback({ type: "ok", msg: "Profil dan target belajar berhasil disimpan." });
      router.refresh();
    } catch {
      setFeedback({ type: "err", msg: "Koneksi bermasalah. Coba lagi." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 max-w-2xl space-y-5"
    >
      <div>
        <h2 className="text-lg font-extrabold">Pengaturan Akun &amp; Target CPNS</h2>
        <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
          Target formasi digunakan untuk menyaring rekomendasi SKB dan filter Leaderboard.
        </p>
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

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="prof-email" className="block text-sm font-semibold">
            Email Akun
          </label>
          {emailVerified ? (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] border border-[#C6DED4] dark:border-[#2A423A]">
              Terverifikasi
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFFBEB] dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
              Belum Terverifikasi
            </span>
          )}
        </div>
        <input
          id="prof-email"
          type="email"
          value={email}
          disabled
          className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#EBF0EC] dark:bg-[#1B2320] border border-[#C7D1CA] dark:border-[#2C3A34] text-[#3B4A45] dark:text-[#9FB2AA]"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="prof-name" className="block text-sm font-semibold">
          Nama Lengkap
        </label>
        <input
          id="prof-name"
          type="text"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="prof-instansi" className="block text-sm font-semibold">
          Target Instansi
        </label>
        <input
          id="prof-instansi"
          type="text"
          value={targetInstansi}
          onChange={(e) => setTargetInstansi(e.target.value)}
          placeholder="Contoh: Kementerian Keuangan"
          className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="prof-formasi" className="block text-sm font-semibold">
            Target Formasi SKB
          </label>
          <select
            id="prof-formasi"
            value={targetFormasiId}
            onChange={(e) => setTargetFormasiId(e.target.value)}
            className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4]"
          >
            <option value="">Belum memilih formasi</option>
            {formasiList.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="prof-daily" className="block text-sm font-semibold">
            Target Soal Harian
          </label>
          <input
            id="prof-daily"
            type="number"
            inputMode="numeric"
            min={5}
            max={110}
            value={dailyTargetInput}
            onChange={(e) => setDailyTargetInput(e.target.value)}
            className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] tabular-nums"
          />
        </div>
      </div>

      <label
        htmlFor="prof-digest"
        className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4 flex items-start justify-between gap-4 cursor-pointer"
      >
        <div className="space-y-1">
          <span className="block text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
            Pengingat Email Mingguan &amp; Info Jadwal BKN
          </span>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
            Terima ringkasan Tryout Akbar, pengingat jadwal tahapan BKN, dan evaluasi topik lemah
            lewat email. Bisa dimatikan kapan saja.
          </p>
        </div>
        <span className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 inline-flex items-center justify-center shrink-0">
          <input
            id="prof-digest"
            type="checkbox"
            checked={emailDigestEnabled}
            onChange={(e) => setEmailDigestEnabled(e.target.checked)}
            className="h-5 w-5 rounded border-[#7B8C84] accent-[#117560] dark:accent-[#5EEAD4] cursor-pointer"
          />
        </span>
      </label>

      <button
        type="submit"
        disabled={saving}
        className="min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
      >
        {saving ? "Menyimpan..." : "Simpan Perubahan"}
      </button>
    </form>
  );
}
