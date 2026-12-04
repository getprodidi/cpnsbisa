"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface AdminFormasiClientProps {
  formasiList: Array<{
    id: string;
    name: string;
    slug: string;
    description: string;
    packageCount: number;
    userCount: number;
  }>;
}

export function AdminFormasiClient({ formasiList }: AdminFormasiClientProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/formasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.error || "Gagal menambah formasi.");
        return;
      }
      setName("");
      setDescription("");
      setMsg("Formasi SKB baru berhasil ditambahkan!");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 sm:p-6 space-y-4 max-w-2xl"
      >
        <h2 className="text-base font-extrabold">Tambah Formasi SKB Baru</h2>
        {msg && (
          <p role="status" className="text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
            {msg}
          </p>
        )}

        <div className="space-y-1.5">
          <label htmlFor="formasi-name" className="block text-sm font-semibold">
            Nama Formasi / Jabatan Fungsional
          </label>
          <input
            id="formasi-name"
            type="text"
            required
            minLength={3}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Guru Ahli Pertama"
            className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="formasi-desc" className="block text-sm font-semibold">
            Cakupan Kompetensi Teknis
          </label>
          <textarea
            id="formasi-desc"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ringkasan kisi-kisi materi SKB formasi ini..."
            className="w-full p-3 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[44px] px-5 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] disabled:opacity-60 text-white text-sm font-semibold"
        >
          {saving ? "Menyimpan..." : "Tambah Formasi"}
        </button>
      </form>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {formasiList.map((f) => (
          <article
            key={f.id}
            className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-base">{f.name}</h3>
              <span className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">{f.slug}</span>
            </div>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8]">{f.description}</p>
            <p className="text-xs font-semibold text-[#1D5CE5] dark:text-[#60A5FA] pt-1">
              {f.packageCount} paket SKB • {f.userCount} peserta menargetkan formasi ini
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
