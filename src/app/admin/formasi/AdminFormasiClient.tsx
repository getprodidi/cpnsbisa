"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { IconSearch } from "@/components/Icons";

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
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return formasiList;
    return formasiList.filter((f) =>
      `${f.name} ${f.slug} ${f.description}`.toLowerCase().includes(q)
    );
  }, [formasiList, query]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/formasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMsg({ type: "err", text: data.error || "Gagal menambah formasi." });
        return;
      }
      setName("");
      setDescription("");
      setMsg({ type: "ok", text: "Formasi SKB baru berhasil ditambahkan!" });
      router.refresh();
    } catch {
      setMsg({ type: "err", text: "Koneksi bermasalah saat menambah formasi SKB." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <h2 className="text-base font-extrabold">Tambah Formasi SKB Baru</h2>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="formasi-desc" className="block text-sm font-semibold">
              Cakupan Kompetensi Teknis
            </label>
            <input
              id="formasi-desc"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ringkasan kisi-kisi materi SKB formasi ini..."
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
        >
          {saving ? "Menyimpan..." : "Tambah Formasi"}
        </button>
      </form>

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-base font-extrabold tabular-nums">
            Daftar Formasi SKB ({filtered.length}
            {filtered.length !== formasiList.length ? ` / ${formasiList.length}` : ""})
          </h2>
          <div className="relative w-full sm:w-64">
            <label htmlFor="admin-formasi-search" className="sr-only">
              Cari formasi SKB
            </label>
            <IconSearch
              aria-hidden="true"
              className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id="admin-formasi-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama atau slug..."
              className="w-full min-h-[44px] pl-9 pr-3 rounded-xl bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-6 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] text-center">
            <p className="text-sm font-semibold">Tidak ada formasi SKB yang cocok.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((f) => (
              <article
                key={f.id}
                className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-base min-w-0 text-[#101A17] dark:text-[#F2F7F4]">
                    {f.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320] text-xs font-mono text-[#3B4A45] dark:text-[#9FB2AA] break-all">
                    {f.slug}
                  </span>
                </div>
                <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">{f.description}</p>
                <p className="text-xs font-semibold text-[#117560] dark:text-[#5EEAD4] tabular-nums pt-1">
                  {f.packageCount} paket SKB • {f.userCount} peserta menargetkan formasi ini
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
