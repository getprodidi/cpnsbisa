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
        className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 sm:p-6 space-y-4"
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
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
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
              className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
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
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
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
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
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
            className="w-full p-3 rounded-lg text-sm font-mono bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[44px] px-5 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] disabled:opacity-60 text-white text-sm font-semibold"
        >
          {saving ? "Menerbitkan..." : "Terbitkan Materi"}
        </button>
      </form>

      <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 overflow-x-auto">
        <h2 className="text-base font-extrabold mb-4">Daftar Modul Materi ({materials.length})</h2>
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-[#475569] dark:text-[#94A3B8] border-b border-[#DCE4F0] dark:border-[#263348]">
            <tr>
              <th className="py-2 pr-3">Judul Materi</th>
              <th className="py-2 px-2">Topik</th>
              <th className="py-2 px-2 text-right">Durasi</th>
              <th className="py-2 pl-2 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE4F0] dark:divide-[#263348]">
            {materials.map((m) => (
              <tr key={m.id}>
                <td className="py-3 pr-3 font-semibold">{m.title}</td>
                <td className="py-3 px-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                  {m.subtestCode}: {m.topicName}
                </td>
                <td className="py-3 px-2 text-right text-xs tabular-nums">{m.estimatedReadMin} mnt</td>
                <td className="py-3 pl-2 text-right">
                  <button
                    type="button"
                    onClick={() => togglePublish(m.id, m.isPublished)}
                    className={`min-h-[36px] px-3 rounded-lg text-xs font-bold ${
                      m.isPublished
                        ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                        : "bg-slate-100 dark:bg-slate-800 text-[#475569] dark:text-[#94A3B8]"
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
