"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface PackageItem {
  id: string;
  title: string;
  type: string;
  durationMinutes: number;
  isPublished: boolean;
  formasiName: string | null;
  questionCount: number;
  attemptCount: number;
}

interface AdminPackagesClientProps {
  packages: PackageItem[];
  formasiList: Array<{ id: string; name: string }>;
}

export function AdminPackagesClient({ packages, formasiList }: AdminPackagesClientProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"SKD" | "SKB" | "MINI_DRILL">("SKD");
  const [formasiId, setFormasiId] = useState("");
  const [durationMinutes, setDurationMinutes] = useState(35);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback("");
    try {
      const res = await fetch("/api/admin/packages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          type,
          formasiId: type === "SKB" ? formasiId || null : null,
          durationMinutes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || "Gagal membuat paket.");
        return;
      }
      setTitle("");
      setDescription("");
      setFeedback("Paket tryout baru berhasil dibuat! Tambahkan soal lewat menu Import Bank Soal.");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(id: string, current: boolean) {
    await fetch("/api/admin/packages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isPublished: !current }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      {/* Create Package Form */}
      <form
        onSubmit={handleCreate}
        className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <h2 className="text-base font-extrabold">Buat Paket Tryout Baru</h2>
        {feedback && (
          <p role="status" className="text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
            {feedback}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="pkg-title" className="block text-sm font-semibold">
              Judul Paket
            </label>
            <input
              id="pkg-title"
              type="text"
              required
              minLength={4}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Tryout SKD CPNS Paket 2"
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="pkg-type" className="block text-sm font-semibold">
                Jenis Paket
              </label>
              <select
                id="pkg-type"
                value={type}
                onChange={(e) => setType(e.target.value as "SKD" | "SKB" | "MINI_DRILL")}
                className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
              >
                <option value="SKD">SKD</option>
                <option value="MINI_DRILL">MINI_DRILL</option>
                <option value="SKB">SKB</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pkg-dur" className="block text-sm font-semibold">
                Durasi (menit)
              </label>
              <input
                id="pkg-dur"
                type="number"
                min={5}
                max={180}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
              />
            </div>
          </div>
        </div>

        {type === "SKB" && (
          <div className="space-y-1.5">
            <label htmlFor="pkg-formasi" className="block text-sm font-semibold">
              Formasi SKB
            </label>
            <select
              id="pkg-formasi"
              value={formasiId}
              onChange={(e) => setFormasiId(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
            >
              <option value="">Pilih Formasi</option>
              {formasiList.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="pkg-desc" className="block text-sm font-semibold">
            Deskripsi Paket
          </label>
          <textarea
            id="pkg-desc"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ringkasan cakupan soal dan ketentuan passing grade..."
            className="w-full p-3 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] disabled:opacity-60 text-white text-sm font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
        >
          {saving ? "Menyimpan..." : "Buat Paket Tryout"}
        </button>
      </form>

      {/* Packages Table */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 overflow-x-auto">
        <h2 className="text-base font-extrabold mb-4 tabular-nums">Daftar Paket Tryout ({packages.length})</h2>
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] border-b border-[#E5E3DB] dark:border-[#25302C]">
            <tr>
              <th className="py-2 pr-3">Judul Paket</th>
              <th className="py-2 px-2">Jenis</th>
              <th className="py-2 px-2 text-right">Soal</th>
              <th className="py-2 px-2 text-right">Durasi</th>
              <th className="py-2 px-2 text-right">Dikerjakan</th>
              <th className="py-2 pl-2 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
            {packages.map((p) => (
              <tr key={p.id} className="hover:bg-[#FAF9F5] dark:hover:bg-[#171E1C] transition-colors">
                <td className="py-3 pr-3">
                  <p className="font-semibold">{p.title}</p>
                  {p.formasiName && (
                    <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">{p.formasiName}</p>
                  )}
                </td>
                <td className="py-3 px-2 text-xs font-bold">{p.type}</td>
                <td className="py-3 px-2 text-right tabular-nums">{p.questionCount}</td>
                <td className="py-3 px-2 text-right tabular-nums">{p.durationMinutes} mnt</td>
                <td className="py-3 px-2 text-right tabular-nums">{p.attemptCount}x</td>
                <td className="py-3 pl-2 text-right">
                  <button
                    type="button"
                    onClick={() => togglePublish(p.id, p.isPublished)}
                    className={`min-h-[44px] px-3.5 rounded-lg text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] ${
                      p.isPublished
                        ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                        : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA]"
                    }`}
                  >
                    {p.isPublished ? "Published" : "Draft"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
