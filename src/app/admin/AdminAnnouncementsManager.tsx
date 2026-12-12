"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  badge: string;
  ctaLabel: string | null;
  ctaHref: string | null;
  isActive: boolean;
  createdAtLabel: string;
}

export function AdminAnnouncementsManager({
  initialItems,
}: {
  initialItems: AnnouncementItem[];
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [badge, setBadge] = useState<"INFO" | "TRYOUT" | "JADWAL">("INFO");
  const [ctaLabel, setCtaLabel] = useState("");
  const [ctaHref, setCtaHref] = useState("/tryouts/skd");
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body, badge, ctaLabel, ctaHref }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg({ type: "err", text: data.error || "Gagal menyimpan pengumuman." });
        return;
      }
      setItems((prev) => [
        {
          id: data.announcement.id,
          title: data.announcement.title,
          body: data.announcement.body,
          badge: data.announcement.badge,
          ctaLabel: data.announcement.ctaLabel,
          ctaHref: data.announcement.ctaHref,
          isActive: data.announcement.isActive,
          createdAtLabel: "Baru saja",
        },
        ...prev,
      ]);
      setTitle("");
      setBody("");
      setCtaLabel("");
      setMsg({ type: "ok", text: "Pengumuman aktif dan tampil di Dashboard semua peserta." });
      router.refresh();
    } catch {
      setMsg({ type: "err", text: "Koneksi bermasalah saat menyimpan pengumuman." });
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(item: AnnouncementItem) {
    setBusyId(item.id);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/announcements", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, isActive: !item.isActive }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMsg({ type: "err", text: data.error || "Gagal mengubah status pengumuman." });
        return;
      }
      setItems((prev) =>
        prev.map((x) => (x.id === item.id ? { ...x, isActive: !item.isActive } : x))
      );
      router.refresh();
    } catch {
      setMsg({ type: "err", text: "Koneksi bermasalah saat mengubah status pengumuman." });
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(item: AnnouncementItem) {
    if (!window.confirm(`Hapus permanen pengumuman "${item.title}"?`)) {
      return;
    }
    setBusyId(item.id);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/announcements", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMsg({ type: "err", text: data.error || "Gagal menghapus pengumuman." });
        return;
      }
      setItems((prev) => prev.filter((x) => x.id !== item.id));
      setMsg({ type: "ok", text: "Pengumuman berhasil dihapus." });
      router.refresh();
    } catch {
      setMsg({ type: "err", text: "Koneksi bermasalah saat menghapus pengumuman." });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-5">
      <div>
        <h3 className="font-bold text-base">Pengumuman &amp; Jadwal Tryout Akbar</h3>
        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
          Pengumuman berstatus Aktif otomatis tampil sebagai banner di bagian atas Dashboard seluruh peserta.
        </p>
      </div>

      <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 rounded-xl bg-[#F3F2EC] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C]">
        <div className="md:col-span-3 space-y-1">
          <label htmlFor="ann-badge" className="text-xs font-bold block">Label</label>
          <select
            id="ann-badge"
            value={badge}
            onChange={(e) => setBadge(e.target.value as "INFO" | "TRYOUT" | "JADWAL")}
            className="w-full min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-xs font-bold"
          >
            <option value="INFO">INFO</option>
            <option value="TRYOUT">TRYOUT AKBAR</option>
            <option value="JADWAL">JADWAL CPNS</option>
          </select>
        </div>
        <div className="md:col-span-9 space-y-1">
          <label htmlFor="ann-title" className="text-xs font-bold block">Judul Pengumuman</label>
          <input
            id="ann-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Tryout Akbar SKD Paket 2 & 3 (110 Soal) Kini Tersedia!"
            className="w-full min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>
        <div className="md:col-span-12 space-y-1">
          <label htmlFor="ann-body" className="text-xs font-bold block">Isi Singkat</label>
          <textarea
            id="ann-body"
            rows={2}
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Jelaskan jadwal, instruksi, atau info penting untuk peserta..."
            className="w-full p-3 rounded-lg bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>
        <div className="md:col-span-4 space-y-1">
          <label htmlFor="ann-cta-label" className="text-xs font-bold block">Teks Tombol (opsional)</label>
          <input
            id="ann-cta-label"
            type="text"
            value={ctaLabel}
            onChange={(e) => setCtaLabel(e.target.value)}
            placeholder="Contoh: Kerjakan Sekarang"
            className="w-full min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>
        <div className="md:col-span-5 space-y-1">
          <label htmlFor="ann-cta-href" className="text-xs font-bold block">Link Tujuan (opsional)</label>
          <input
            id="ann-cta-href"
            type="text"
            value={ctaHref}
            onChange={(e) => setCtaHref(e.target.value)}
            placeholder="/tryouts/skd"
            className="w-full min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm font-mono text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>
        <div className="md:col-span-3 flex items-end">
          <button
            type="submit"
            disabled={saving}
            className="w-full min-h-[44px] px-4 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
          >
            {saving ? "Menyimpan..." : "Terbitkan Pengumuman"}
          </button>
        </div>
      </form>

      {msg && (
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
      )}

      {items.length > 0 && (
        <div className="space-y-2.5">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-[11px] font-bold">
                    {item.badge}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      item.isActive
                        ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                        : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA]"
                    }`}
                  >
                    {item.isActive ? "Aktif" : "Nonaktif"}
                  </span>
                  <span className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] tabular-nums">
                    {item.createdAtLabel}
                  </span>
                </div>
                <p className="font-bold text-sm">{item.title}</p>
                <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">{item.body}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={busyId === item.id}
                  onClick={() => handleToggle(item)}
                  className="min-h-[44px] px-3.5 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold hover:border-[#117560] transition-[transform,border-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                >
                  {item.isActive ? "Nonaktifkan" : "Aktifkan"}
                </button>
                <button
                  type="button"
                  disabled={busyId === item.id}
                  onClick={() => handleDelete(item)}
                  className="min-h-[44px] px-3.5 rounded-lg bg-[#FEE2E2] dark:bg-red-950/60 text-[#B91C1C] dark:text-[#F87171] hover:bg-red-200/80 dark:hover:bg-red-950 text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
