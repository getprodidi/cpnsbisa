"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface ProfileFormProps {
  initialName: string;
  email: string;
  initialInstansi: string;
  initialFormasiId: string;
  initialDailyTarget: number;
  formasiList: Array<{ id: string; name: string }>;
}

export function ProfileForm({
  initialName,
  email,
  initialInstansi,
  initialFormasiId,
  initialDailyTarget,
  formasiList,
}: ProfileFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [targetInstansi, setTargetInstansi] = useState(initialInstansi);
  const [targetFormasiId, setTargetFormasiId] = useState(initialFormasiId);
  const [dailyTargetQuestions, setDailyTargetQuestions] = useState(initialDailyTarget);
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
      className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-6 max-w-2xl space-y-5"
    >
      <div>
        <h2 className="text-lg font-extrabold">Pengaturan Akun &amp; Target CPNS</h2>
        <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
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
        <label htmlFor="prof-email" className="block text-sm font-semibold">
          Email Akun
        </label>
        <input
          id="prof-email"
          type="email"
          value={email}
          disabled
          className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-slate-100 dark:bg-slate-800 border border-[#DCE4F0] dark:border-[#263348] text-[#475569] dark:text-[#94A3B8]"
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
          className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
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
          className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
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
            className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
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
            className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="min-h-[44px] px-5 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] disabled:opacity-60 text-white text-sm font-semibold"
      >
        {saving ? "Menyimpan..." : "Simpan Perubahan"}
      </button>
    </form>
  );
}
