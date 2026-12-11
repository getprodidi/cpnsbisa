"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface AdminMaterialsClientProps {
  materials: Array<{
    id: string;
    title: string;
    slug: string;
    topicName: string;
    subtestCode: string;
    estimatedReadMin: number;
    isPublished: boolean;
  }>;
  topics: Array<{ id: string; name: string; subtestCode: string }>;
}

export function AdminMaterialsClient({ materials, topics }: AdminMaterialsClientProps) {
  const router = useRouter();
  const [topicId, setTopicId] = useState(topics[0]?.id || "");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [estimatedReadMin, setEstimatedReadMin] = useState(5);
  const [contentMarkdown, setContentMarkdown] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topicId, title, summary, estimatedReadMin, contentMarkdown }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.error || "Gagal menyimpan materi.");
        return;
      }
      setTitle("");
      setSummary("");
      setContentMarkdown("");
      setMsg("Materi bacaan berhasil diterbitkan!");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(id: string, current: boolean) {
    await fetch("/api/admin/materials", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isPublished: !current }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <h2 className="text-base font-extrabold">Terbitkan Modul Rangkuman Materi Baru</h2>
        {msg && (
          <p role="status" className="text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
            {msg}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-1.5">
            <label htmlFor="mat-title" className="block text-sm font-semibold">
              Judul Materi
            </label>
            <input
              id="mat-title"
              type="text"
              required
              minLength={4}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Rangkuman Pengamalan Butir Pancasila"
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mat-topic" className="block text-sm font-semibold">
              Topik Kisi-kisi
            </label>
            <select
              id="mat-topic"
              value={topicId}
              onChange={(e) => setTopicId(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
            >
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  [{t.subtestCode}] {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3 space-y-1.5">
            <label htmlFor="mat-summary" className="block text-sm font-semibold">
              Ringkasan Singkat
            </label>
            <input
              id="mat-summary"
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Deskripsi 1 kalimat yang tampil di katalog materi"
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mat-min" className="block text-sm font-semibold">
              Estimasi (menit)
            </label>
            <input
              id="mat-min"
              type="number"
              min={1}
              max={60}
              value={estimatedReadMin}
              onChange={(e) => setEstimatedReadMin(Number(e.target.value))}
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="mat-body" className="block text-sm font-semibold">
            Isi Materi (Format Markdown: ## Judul, ### Subjudul, - Poin, **tebal**)
          </label>
          <textarea
            id="mat-body"
            rows={6}
            required
            minLength={20}
            value={contentMarkdown}
            onChange={(e) => setContentMarkdown(e.target.value)}
            placeholder="## Inti Materi&#10;- Poin pertama..."
            className="w-full p-3 rounded-lg text-sm font-mono bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] disabled:opacity-60 text-white text-sm font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
        >
          {saving ? "Menerbitkan..." : "Terbitkan Materi"}
        </button>
      </form>

      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 overflow-x-auto">
        <h2 className="text-base font-extrabold mb-4 tabular-nums">Daftar Modul Materi ({materials.length})</h2>
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] border-b border-[#E5E3DB] dark:border-[#25302C]">
            <tr>
              <th className="py-2 pr-3">Judul Materi</th>
              <th className="py-2 px-2">Topik</th>
              <th className="py-2 px-2 text-right">Durasi</th>
              <th className="py-2 pl-2 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
            {materials.map((m) => (
              <tr key={m.id} className="hover:bg-[#FAF9F5] dark:hover:bg-[#171E1C] transition-colors">
                <td className="py-3 pr-3 font-semibold">{m.title}</td>
                <td className="py-3 px-2 text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                  {m.subtestCode}: {m.topicName}
                </td>
                <td className="py-3 px-2 text-right text-xs tabular-nums">{m.estimatedReadMin} mnt</td>
                <td className="py-3 pl-2 text-right">
                  <button
                    type="button"
                    onClick={() => togglePublish(m.id, m.isPublished)}
                    className={`min-h-[44px] px-3.5 rounded-lg text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] ${
                      m.isPublished
                        ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                        : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA]"
                    }`}
                  >
                    {m.isPublished ? "Published" : "Draft"}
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
