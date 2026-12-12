"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { extractDirectVideoUrl, extractYoutubeId } from "@/lib/youtube";

export interface AdminVideoItem {
  id: string;
  title: string;
  description: string;
  category: string;
  youtubeId: string;
  duration: string;
  isActive: boolean;
}

const CATEGORIES = [
  { value: "PANDUAN", label: "Panduan Website" },
  { value: "FORMASI", label: "Formasi 2026" },
  { value: "TIU", label: "Trik TIU" },
  { value: "TWK", label: "Bedah TWK" },
  { value: "TKP", label: "Strategi TKP" },
  { value: "SKB", label: "Pembahasan SKB" },
];

export function AdminVideosManager({ initialItems }: { initialItems: AdminVideoItem[] }) {
  const router = useRouter();
  const [items, setItems] = useState<AdminVideoItem[]>(initialItems);
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("PANDUAN");
  const [duration, setDuration] = useState("1 Menit");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ youtubeUrl, title, category, duration, description }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg({ type: "err", text: data.error || "Gagal menyimpan video." });
        return;
      }
      setItems((prev) => [...prev, data.video]);
      setYoutubeUrl("");
      setTitle("");
      setDescription("");
      setMsg({ type: "ok", text: "Video panduan berhasil ditambahkan dan langsung tampil di website!" });
      router.refresh();
    } catch {
      setMsg({ type: "err", text: "Terjadi kesalahan jaringan." });
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleActive(item: AdminVideoItem) {
    setBusyId(item.id);
    setMsg(null);
    try {
      const nextActive = !item.isActive;
      const res = await fetch("/api/admin/videos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, isActive: nextActive }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMsg({ type: "err", text: data.error || "Gagal mengubah status video." });
        return;
      }
      setItems((prev) =>
        prev.map((x) => (x.id === item.id ? { ...x, isActive: nextActive } : x))
      );
      setMsg({
        type: "ok",
        text: nextActive ? `Video "${item.title}" ditampilkan.` : `Video "${item.title}" disembunyikan.`,
      });
      router.refresh();
    } catch {
      setMsg({ type: "err", text: "Koneksi bermasalah saat mengubah status video." });
    } finally {
      setBusyId(null);
    }
  }

  async function removeVideo(item: AdminVideoItem) {
    if (!window.confirm(`Hapus permanen video "${item.title}"?`)) {
      return;
    }
    setBusyId(item.id);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/videos", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMsg({ type: "err", text: data.error || "Gagal menghapus video." });
        return;
      }
      setItems((prev) => prev.filter((x) => x.id !== item.id));
      setMsg({ type: "ok", text: `Video "${item.title}" berhasil dihapus.` });
      router.refresh();
    } catch {
      setMsg({ type: "err", text: "Koneksi bermasalah saat menghapus video." });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-5">
      <div>
        <h3 className="font-bold text-base tabular-nums">Video Panduan &amp; Seri Bedah TIU ({items.length})</h3>
        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
          Tempel link langsung MP4 Cloudflare R2 (mis. https://media.cpnsbisa.com/bedah-tiu/eps-13.mp4) atau link YouTube. Kategori TIU otomatis masuk ke halaman /bedah-tiu.
        </p>
      </div>

      <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C]">
        <div>
          <label htmlFor="video-youtube-url" className="block text-xs font-bold mb-1">
            Link MP4 Cloudflare R2 atau YouTube *
          </label>
          <input
            id="video-youtube-url"
            type="text"
            required
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            placeholder="https://media.cpnsbisa.com/bedah-tiu/eps-13.mp4 atau https://youtu.be/..."
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>
        <div>
          <label htmlFor="video-title" className="block text-xs font-bold mb-1">
            Judul Video *
          </label>
          <input
            id="video-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Panduan Pakai CPNSbisa! dalam 1 Menit"
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="video-category" className="block text-xs font-bold mb-1">
              Kategori
            </label>
            <select
              id="video-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-lg border border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917] text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="video-duration" className="block text-xs font-bold mb-1">
              Durasi
            </label>
            <input
              id="video-duration"
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="1 Menit"
              className="w-full min-h-[44px] px-3 rounded-lg border border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
            />
          </div>
        </div>
        <div>
          <label htmlFor="video-description" className="block text-xs font-bold mb-1">
            Deskripsi Singkat
          </label>
          <input
            id="video-description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Cara cek formasi 2026, checklist berkas, dan mulai Tryout CAT gratis."
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>

        <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
          {msg ? (
            <p
              role={msg.type === "err" ? "alert" : "status"}
              className={`text-xs font-semibold ${
                msg.type === "ok"
                  ? "text-[#15803D] dark:text-[#4ADE80]"
                  : "text-[#B91C1C] dark:text-[#F87171]"
              }`}
            >
              {msg.text}
            </p>
          ) : (
            <span className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA]">
              Mendukung URL MP4 Cloudflare R2 (https://...mp4) dan link YouTube/Shorts.
            </span>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="min-h-[44px] px-4 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] active:scale-[0.96] disabled:opacity-60 text-white dark:text-[#0C100F] text-xs font-bold transition-[transform,background-color] duration-150 ease-out"
          >
            {submitting ? "Menyimpan..." : "+ Tambah Video Panduan"}
          </button>
        </div>
      </form>

      {items.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center">
          <p className="text-sm font-semibold">Belum ada video panduan tersimpan.</p>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
            Tempel tautan MP4 Cloudflare R2 atau YouTube di atas untuk menampilkan video di halaman panduan dan Bedah TIU.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {items.map((v) => {
            const directUrl = extractDirectVideoUrl(v.youtubeId);
            const safeYtId = directUrl ? null : extractYoutubeId(v.youtubeId);
            return (
            <div
              key={v.id}
              className="flex flex-col sm:flex-row gap-3 p-3.5 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F]"
            >
              {directUrl ? (
                <div className="w-full sm:w-28 h-24 sm:h-20 rounded-md shrink-0 bg-[#101A17] outline outline-1 -outline-offset-1 outline-white/10 flex flex-col items-center justify-center text-center px-2">
                  <span className="font-mono text-[10px] font-bold text-[#5EEAD4]">R2 MP4</span>
                  <span className="text-[10px] text-[#9FB2AA] mt-0.5">{v.duration}</span>
                </div>
              ) : safeYtId ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={`https://i.ytimg.com/vi/${safeYtId}/hqdefault.jpg`}
                  alt={v.title}
                  width={224}
                  height={160}
                  loading="lazy"
                  className="w-full sm:w-28 h-32 sm:h-20 object-cover rounded-md shrink-0 bg-[#101A17] outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
                />
              ) : (
                <div className="w-full sm:w-28 h-24 sm:h-20 rounded-md shrink-0 bg-[#101A17] outline outline-1 -outline-offset-1 outline-white/10 flex items-center justify-center text-center px-2">
                  <span className="font-mono text-[10px] font-bold text-[#9FB2AA]">VIDEO</span>
                </div>
              )}
              <div className="min-w-0 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-[10px] font-bold">
                      {v.category}
                    </span>
                    <span className="text-[10px] text-[#3B4A45] dark:text-[#9FB2AA] font-semibold">
                      {v.duration}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold ${
                        v.isActive
                          ? "text-[#15803D] dark:text-[#4ADE80]"
                          : "text-[#3B4A45] dark:text-[#9FB2AA]"
                      }`}
                    >
                      • {v.isActive ? "Aktif" : "Nonaktif"}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] line-clamp-1 mt-1">
                    {v.title}
                  </p>
                  <p className="text-[11px] font-mono text-[#3B4A45] dark:text-[#9FB2AA] truncate">
                    {directUrl ? directUrl : safeYtId ? `youtu.be/${safeYtId}` : v.youtubeId}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={busyId === v.id}
                    onClick={() => toggleActive(v)}
                    className="min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-xs font-bold transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                  >
                    {v.isActive ? "Sembunyikan" : "Tampilkan"}
                  </button>
                  <button
                    type="button"
                    disabled={busyId === v.id}
                    onClick={() => removeVideo(v)}
                    className="min-h-[44px] px-3 rounded-lg border border-red-200 dark:border-red-900 bg-white dark:bg-[#131917] text-[#B91C1C] dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-bold transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
