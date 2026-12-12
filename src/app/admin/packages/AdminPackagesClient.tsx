"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { IconSearch } from "@/components/Icons";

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
  initialQuery?: string;
  packages: PackageItem[];
  formasiList: Array<{ id: string; name: string }>;
}

const TYPE_LABEL: Record<string, string> = {
  SKD: "SKD Terpadu",
  MINI_DRILL: "Mini Drill",
  SKB: "SKB",
};

export function AdminPackagesClient({
  initialQuery = "",
  packages,
  formasiList,
}: AdminPackagesClientProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"SKD" | "SKB" | "MINI_DRILL">("SKD");
  const [formasiId, setFormasiId] = useState("");
  const [durationInput, setDurationInput] = useState("35");
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [query, setQuery] = useState(initialQuery);
  const [typeFilter, setTypeFilter] = useState<"ALL" | "SKD" | "MINI_DRILL" | "SKB">("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PUBLISHED" | "DRAFT">("ALL");

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return packages.filter((p) => {
      if (typeFilter !== "ALL" && p.type !== typeFilter) return false;
      if (statusFilter === "PUBLISHED" && !p.isPublished) return false;
      if (statusFilter === "DRAFT" && p.isPublished) return false;
      if (!q) return true;
      return `${p.title} ${p.type} ${p.formasiName || ""}`.toLowerCase().includes(q);
    });
  }, [packages, query, typeFilter, statusFilter]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const parsedDur = Number(durationInput);
    const durationMinutes = Number.isFinite(parsedDur)
      ? Math.min(180, Math.max(5, Math.round(parsedDur)))
      : 35;
    setDurationInput(String(durationMinutes));
    setSaving(true);
    setFeedback(null);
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
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal membuat paket." });
        return;
      }
      setTitle("");
      setDescription("");
      setFeedback({
        type: "ok",
        text: "Paket tryout baru berhasil dibuat! Tambahkan soal lewat menu Import Bank Soal.",
      });
      router.refresh();
    } catch {
      setFeedback({ type: "err", text: "Koneksi bermasalah saat membuat paket tryout." });
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(pkg: PackageItem) {
    if (
      pkg.isPublished &&
      pkg.attemptCount > 0 &&
      !window.confirm(
        `Ubah "${pkg.title}" (sudah dikerjakan ${pkg.attemptCount}x) ke status Draf? Paket tidak akan tampil di katalog peserta.`
      )
    ) {
      return;
    }
    setBusyId(pkg.id);
    setFeedback(null);
    try {
      const nextPub = !pkg.isPublished;
      const res = await fetch("/api/admin/packages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: pkg.id, isPublished: nextPub }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setFeedback({ type: "err", text: data.error || "Gagal memperbarui status paket." });
        return;
      }
      setFeedback({
        type: "ok",
        text: `Status "${pkg.title}" diubah menjadi ${nextPub ? "Terbit" : "Draf"}.`,
      });
      router.refresh();
    } catch {
      setFeedback({ type: "err", text: "Koneksi bermasalah saat memperbarui status paket." });
    } finally {
      setBusyId(null);
    }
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
          <div
            role={feedback.type === "err" ? "alert" : "status"}
            className={`p-3 rounded-lg text-xs sm:text-sm font-semibold ${
              feedback.type === "ok"
                ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
            }`}
          >
            {feedback.text}
          </div>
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
              className="w-full min-h-[44px] px-3.5 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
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
                className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4]"
              >
                <option value="SKD">SKD Terpadu</option>
                <option value="MINI_DRILL">Mini Drill</option>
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
                inputMode="numeric"
                min={5}
                max={180}
                value={durationInput}
                onChange={(e) => setDurationInput(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] tabular-nums"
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
              className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4]"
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
            className="w-full p-3 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
        >
          {saving ? "Menyimpan..." : "Buat Paket Tryout"}
        </button>
      </form>

      {/* Packages List & Filters */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <h2 className="text-base font-extrabold tabular-nums">
            Daftar Paket Tryout ({filteredPackages.length}
            {filteredPackages.length !== packages.length ? ` / ${packages.length}` : ""})
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-none sm:w-60">
              <label htmlFor="admin-pkg-search" className="sr-only">
                Cari paket tryout
              </label>
              <IconSearch
                aria-hidden="true"
                className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="admin-pkg-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul atau formasi..."
                className="w-full min-h-[44px] pl-9 pr-3 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
              />
            </div>

            <select
              aria-label="Filter jenis paket"
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as "ALL" | "SKD" | "MINI_DRILL" | "SKB")
              }
              className="min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4]"
            >
              <option value="ALL">Semua Jenis</option>
              <option value="SKD">SKD Terpadu</option>
              <option value="MINI_DRILL">Mini Drill</option>
              <option value="SKB">SKB</option>
            </select>

            <select
              aria-label="Filter status publikasi paket"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "ALL" | "PUBLISHED" | "DRAFT")
              }
              className="min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4]"
            >
              <option value="ALL">Semua Status</option>
              <option value="PUBLISHED">Terbit</option>
              <option value="DRAFT">Draf</option>
            </select>
          </div>
        </div>

        {filteredPackages.length === 0 ? (
          <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center space-y-2">
            <p className="text-sm font-semibold">Tidak ada paket tryout yang cocok dengan filter.</p>
            {(query || typeFilter !== "ALL" || statusFilter !== "ALL") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setTypeFilter("ALL");
                  setStatusFilter("ALL");
                }}
                className="min-h-[44px] px-3 text-xs font-bold text-[#0F6855] dark:text-[#5EEAD4] hover:underline"
              >
                Reset filter
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Mobile Stacked Cards (< md) */}
            <ul className="md:hidden space-y-2.5">
              {filteredPackages.map((p) => (
                <li
                  key={`mp-${p.id}`}
                  className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                        {p.title}
                      </p>
                      {p.formasiName && (
                        <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">{p.formasiName}</p>
                      )}
                    </div>
                    <span className="shrink-0 px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-[11px] font-bold">
                      {TYPE_LABEL[p.type] || p.type}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
                    <span className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      {p.questionCount} soal • {p.durationMinutes} mnt • {p.attemptCount}x
                    </span>
                    <button
                      type="button"
                      disabled={busyId === p.id}
                      onClick={() => togglePublish(p)}
                      className={`min-h-[44px] px-3.5 rounded-lg text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50 ${
                        p.isPublished
                          ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                          : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA]"
                      }`}
                    >
                      {busyId === p.id ? "Memproses..." : p.isPublished ? "Terbit" : "Draf"}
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
                    <th className="py-2 pr-3">Judul Paket</th>
                    <th className="py-2 px-2">Jenis</th>
                    <th className="py-2 px-2 text-right">Soal</th>
                    <th className="py-2 px-2 text-right">Durasi</th>
                    <th className="py-2 px-2 text-right">Dikerjakan</th>
                    <th className="py-2 pl-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                  {filteredPackages.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAF9F5] dark:hover:bg-[#171E1C] transition-colors">
                      <td className="py-3 pr-3">
                        <p className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">{p.title}</p>
                        {p.formasiName && (
                          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">{p.formasiName}</p>
                        )}
                      </td>
                      <td className="py-3 px-2 text-xs font-bold whitespace-nowrap">
                        {TYPE_LABEL[p.type] || p.type}
                      </td>
                      <td className="py-3 px-2 text-right tabular-nums">{p.questionCount}</td>
                      <td className="py-3 px-2 text-right tabular-nums">{p.durationMinutes} mnt</td>
                      <td className="py-3 px-2 text-right tabular-nums">{p.attemptCount}x</td>
                      <td className="py-3 pl-2 text-right">
                        <button
                          type="button"
                          disabled={busyId === p.id}
                          onClick={() => togglePublish(p)}
                          className={`min-h-[44px] px-3.5 rounded-lg text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50 ${
                            p.isPublished
                              ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                              : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA]"
                          }`}
                        >
                          {busyId === p.id ? "Memproses..." : p.isPublished ? "Terbit" : "Draf"}
                        </button>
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
