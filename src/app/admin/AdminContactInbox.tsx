"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export interface ContactInboxItem {
  id: string;
  name: string;
  contact: string;
  category: string;
  message: string;
  pagePath: string;
  ipAddress: string | null;
  status: string;
  createdAtLabel: string;
}

const CATEGORY_LABEL: Record<string, string> = {
  SARAN: "Saran Fitur",
  BUG: "Lapor Bug",
  PERTANYAAN: "Pertanyaan",
  LAINNYA: "Lainnya",
};

export function AdminContactInbox({ initialItems }: { initialItems: ContactInboxItem[] }) {
  const router = useRouter();
  const [items, setItems] = useState<ContactInboxItem[]>(initialItems);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const unreadCount = items.filter((i) => i.status === "NEW").length;

  async function toggleStatus(item: ContactInboxItem) {
    const nextStatus = item.status === "NEW" ? "RESOLVED" : "NEW";
    setBusyId(item.id);
    setError(null);
    try {
      const res = await fetch("/api/admin/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, status: nextStatus }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Gagal memperbarui status pesan.");
        return;
      }
      setItems((prev) =>
        prev.map((x) => (x.id === item.id ? { ...x, status: nextStatus } : x))
      );
      router.refresh();
    } catch {
      setError("Koneksi bermasalah saat memperbarui status pesan.");
    } finally {
      setBusyId(null);
    }
  }

  async function removeItem(item: ContactInboxItem) {
    if (!window.confirm(`Hapus permanen pesan dari "${item.name}"?`)) {
      return;
    }
    setBusyId(item.id);
    setError(null);
    try {
      const res = await fetch("/api/admin/contact", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Gagal menghapus pesan.");
        return;
      }
      setItems((prev) => prev.filter((x) => x.id !== item.id));
      router.refresh();
    } catch {
      setError("Koneksi bermasalah saat menghapus pesan.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2 tabular-nums">
            <span>Kotak Masuk Contact Us ({items.length})</span>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold tabular-nums">
                {unreadCount} Baru
              </span>
            )}
          </h3>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
            Pesan, saran fitur, dan laporan kendala yang dikirim pengunjung melalui pop-up Contact Us.
          </p>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="p-3 rounded-lg bg-[#FEE2E2] dark:bg-red-950/50 text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]"
        >
          {error}
        </p>
      )}

      {items.length === 0 ? (
        <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
          Belum ada pesan masuk dari pengunjung.
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const isNew = item.status === "NEW";
            return (
              <div
                key={item.id}
                className={`rounded-xl border p-4 space-y-2 ${
                  isNew
                    ? "bg-[#FAF9F5] dark:bg-[#172420] border-[#C6DED4] dark:border-[#2A423A]"
                    : "bg-[#FAF9F5] dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] opacity-80"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#101A17] dark:text-white">
                      {item.name}
                    </span>
                    {item.contact && (
                      <span className="text-xs font-semibold text-[#117560] dark:text-[#5EEAD4]">
                        ({item.contact})
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[11px] font-bold text-[#24322D] dark:text-[#D8E2DD]">
                      {CATEGORY_LABEL[item.category] || item.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                        isNew
                          ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                          : "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {isNew ? "BARU" : "SELESAI"}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA] tabular-nums">
                    {item.createdAtLabel} • <span className="font-mono">{item.pagePath}</span>
                  </span>
                </div>

                <p className="text-sm text-[#24322D] dark:text-[#D8E2DD] whitespace-pre-wrap leading-relaxed">
                  {item.message}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] font-mono text-[#3B4A45] dark:text-[#9FB2AA]">
                    IP: {item.ipAddress || "-"}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => toggleStatus(item)}
                      className="min-h-[44px] px-3.5 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] hover:border-[#117560] text-xs font-bold transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                    >
                      {isNew ? "Tandai Selesai" : "Buka Lagi"}
                    </button>
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => removeItem(item)}
                      className="min-h-[44px] px-3.5 rounded-lg border border-red-200 dark:border-red-900 text-[#B91C1C] dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-bold transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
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
