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
  const [dailyTargetQuestions, setDailyTargetQuestions] = useState(initialDailyTarget);
  const [emailDigestEnabled, setEmailDigestEnabled] = useState(initialEmailDigestEnabled);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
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
          dailyTargetQuestions,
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
      className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 max-w-2xl space-y-5"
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
          className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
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
          className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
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
            className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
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
            min={5}
            max={110}
            value={dailyTargetQuestions}
            onChange={(e) => setDailyTargetQuestions(Number(e.target.value))}
            className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
          />
        </div>
      </div>

      <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] p-4 flex items-start justify-between gap-4">
        <div className="space-y-1">
          <label htmlFor="prof-digest" className="block text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] cursor-pointer">
            Pengingat Email Mingguan &amp; Info Jadwal BKN
          </label>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
            Terima ringkasan Tryout Akbar, pengingat deadline pendaftaran 21 Des 2026, dan evaluasi
            topik lemah lewat email. Bisa dimatikan kapan saja.
          </p>
        </div>
        <input
          id="prof-digest"
          type="checkbox"
          checked={emailDigestEnabled}
          onChange={(e) => setEmailDigestEnabled(e.target.checked)}
          className="mt-1 h-5 w-5 rounded border-[#7B8C84] accent-[#117560] cursor-pointer shrink-0"
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
      >
        {saving ? "Menyimpan..." : "Simpan Perubahan"}
      </button>
    </form>
  );
}
