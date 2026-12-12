"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconSearch } from "@/components/Icons";

interface MaterialRow {
  id: string;
  title: string;
  slug: string;
  topicName: string;
  subtestCode: string;
  estimatedReadMin: number;
  isPublished: boolean;
}

interface AdminMaterialsClientProps {
  materials: MaterialRow[];
  topics: Array<{ id: string; name: string; subtestCode: string }>;
}

export function AdminMaterialsClient({ materials, topics }: AdminMaterialsClientProps) {
  const router = useRouter();
  const [topicId, setTopicId] = useState(topics[0]?.id || "");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [readMinInput, setReadMinInput] = useState("5");
  const [contentMarkdown, setContentMarkdown] = useState("");
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [query, setQuery] = useState("");
  const [subtestFilter, setSubtestFilter] = useState<string>("ALL");

  const subtestOptions = useMemo(() => {
    const codes = new Set<string>();
    for (const m of materials) codes.add(m.subtestCode);
    return Array.from(codes).sort();
  }, [materials]);

  const filteredMaterials = useMemo(() => {
    const q = query.trim().toLowerCase();
    return materials.filter((m) => {
      if (subtestFilter !== "ALL" && m.subtestCode !== subtestFilter) return false;
      if (!q) return true;
      return `${m.title} ${m.topicName} ${m.subtestCode} ${m.slug}`.toLowerCase().includes(q);
    });
  }, [materials, query, subtestFilter]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const parsedMin = Number(readMinInput);
    const estimatedReadMin = Number.isFinite(parsedMin)
      ? Math.min(60, Math.max(1, Math.round(parsedMin)))
      : 5;
    setReadMinInput(String(estimatedReadMin));
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topicId, title, summary, estimatedReadMin, contentMarkdown }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMsg({ type: "err", text: data.error || "Gagal menyimpan materi." });
        return;
      }
      setTitle("");
      setSummary("");
      setContentMarkdown("");
      setMsg({ type: "ok", text: "Materi bacaan berhasil diterbitkan!" });
      router.refresh();
    } catch {
      setMsg({ type: "err", text: "Koneksi bermasalah saat menerbitkan materi." });
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(m: MaterialRow) {
    if (
      m.isPublished &&
      !window.confirm(`Ubah modul "${m.title}" ke status Draf? Modul tidak akan tampil di katalog peserta.`)
    ) {
      return;
    }
    setBusyId(m.id);
    setMsg(null);
    try {
      const nextPub = !m.isPublished;
      const res = await fetch("/api/admin/materials", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: m.id, isPublished: nextPub }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMsg({ type: "err", text: data.error || "Gagal memperbarui status materi." });
        return;
      }
      setMsg({
        type: "ok",
        text: `Status "${m.title}" diubah menjadi ${nextPub ? "Terbit" : "Draf"}.`,
      });
      router.refresh();
    } catch {
      setMsg({ type: "err", text: "Koneksi bermasalah saat memperbarui status materi." });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <h2 className="text-base font-extrabold">Terbitkan Modul Rangkuman Materi Baru</h2>
        {msg && (
          <div
            role={msg.type === "err" ? "alert" : "status"}
            className={`p-3 rounded-lg text-xs sm:text-sm font-semibold ${
              msg.type === "ok"
                ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
            }`}
          >
            {msg.text}
          </div>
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
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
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
              className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4]"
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
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mat-min" className="block text-sm font-semibold">
              Estimasi (menit)
            </label>
            <input
              id="mat-min"
              type="number"
              inputMode="numeric"
              min={1}
              max={60}
              value={readMinInput}
              onChange={(e) => setReadMinInput(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] tabular-nums"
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
            className="w-full p-3 rounded-lg text-sm font-mono bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
        >
          {saving ? "Menerbitkan..." : "Terbitkan Materi"}
        </button>
      </form>

      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <h2 className="text-base font-extrabold tabular-nums">
            Daftar Modul Materi ({filteredMaterials.length}
            {filteredMaterials.length !== materials.length ? ` / ${materials.length}` : ""})
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-none sm:w-64">
              <label htmlFor="admin-mat-search" className="sr-only">
                Cari modul materi
              </label>
              <IconSearch
                aria-hidden="true"
                className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="admin-mat-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul atau topik..."
                className="w-full min-h-[44px] pl-9 pr-3 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
              />
            </div>

            <select
              aria-label="Filter subtes materi"
              value={subtestFilter}
              onChange={(e) => setSubtestFilter(e.target.value)}
              className="min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4]"
            >
              <option value="ALL">Semua Subtes</option>
              {subtestOptions.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredMaterials.length === 0 ? (
          <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center">
            <p className="text-sm font-semibold">Tidak ada modul materi yang cocok dengan filter.</p>
          </div>
        ) : (
          <>
            {/* Mobile Stacked Cards (< md) */}
            <ul className="md:hidden space-y-2.5">
              {filteredMaterials.map((m) => (
                <li
                  key={`mm-${m.id}`}
                  className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-2.5"
                >
                  <div className="space-y-0.5">
                    <p className="font-bold text-sm text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                      {m.title}
                    </p>
                    <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      {m.subtestCode}: {m.topicName} • {m.estimatedReadMin} mnt
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
                    <Link
                      href={`/materials/${m.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-xs font-semibold text-[#0F6855] dark:text-[#5EEAD4]"
                    >
                      Pratinjau
                    </Link>
                    <button
                      type="button"
                      disabled={busyId === m.id}
                      onClick={() => togglePublish(m)}
                      className={`min-h-[44px] px-3.5 rounded-lg text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50 ${
                        m.isPublished
                          ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                          : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA]"
                      }`}
                    >
                      {busyId === m.id ? "Memproses..." : m.isPublished ? "Terbit" : "Draf"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            {/* Desktop Table (md+) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] border-b border-[#E5E3DB] dark:border-[#25302C]">
                  <tr>
                    <th className="py-2 pr-3">Judul Materi</th>
                    <th className="py-2 px-2">Topik</th>
                    <th className="py-2 px-2 text-right">Durasi</th>
                    <th className="py-2 pl-2 text-right">Status &amp; Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                  {filteredMaterials.map((m) => (
                    <tr key={m.id} className="hover:bg-[#FAF9F5] dark:hover:bg-[#171E1C] transition-colors">
                      <td className="py-3 pr-3 font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                        {m.title}
                      </td>
                      <td className="py-3 px-2 text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                        {m.subtestCode}: {m.topicName}
                      </td>
                      <td className="py-3 px-2 text-right text-xs tabular-nums whitespace-nowrap">
                        {m.estimatedReadMin} mnt
                      </td>
                      <td className="py-2 pl-2 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-2">
                          <Link
                            href={`/materials/${m.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-xs font-semibold text-[#0F6855] dark:text-[#5EEAD4] transition-colors"
                          >
                            Pratinjau
                          </Link>
                          <button
                            type="button"
                            disabled={busyId === m.id}
                            onClick={() => togglePublish(m)}
                            className={`min-h-[44px] px-3.5 rounded-lg text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50 ${
                              m.isPublished
                                ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                                : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA]"
                            }`}
                          >
                            {busyId === m.id ? "Memproses..." : m.isPublished ? "Terbit" : "Draf"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
