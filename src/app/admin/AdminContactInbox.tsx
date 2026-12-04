"use client";

import React, { useState } from "react";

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
    } catch {
      setError("Koneksi bermasalah saat memperbarui status pesan.");
    } finally {
      setBusyId(null);
    }
  }

  async function removeItem(id: string) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch("/api/admin/contact", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Gagal menghapus pesan.");
        return;
      }
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch {
      setError("Koneksi bermasalah saat menghapus pesan.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2">
            <span>Kotak Masuk Contact Us ({items.length})</span>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#D9FA4D] text-[#111318] text-xs font-extrabold">
                {unreadCount} Baru
              </span>
            )}
          </h3>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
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
        <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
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
                    ? "bg-[#F8FAFF] dark:bg-[#162033] border-[#BFDBFE] dark:border-[#1E3A8A]"
                    : "bg-[#F8FAFC] dark:bg-[#0F172A] border-[#DCE4F0] dark:border-[#263348] opacity-80"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#111318] dark:text-white">
                      {item.name}
                    </span>
                    {item.contact && (
                      <span className="text-xs font-semibold text-[#1D5CE5] dark:text-[#60A5FA]">
                        ({item.contact})
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-[11px] font-bold text-[#334155] dark:text-slate-200">
                      {CATEGORY_LABEL[item.category] || item.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                        isNew
                          ? "bg-[#D9FA4D] text-[#111318]"
                          : "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {isNew ? "BARU" : "SELESAI"}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                    {item.createdAtLabel} • <span className="font-mono">{item.pagePath}</span>
                  </span>
                </div>

                <p className="text-sm text-[#334155] dark:text-[#CBD5E1] whitespace-pre-wrap leading-relaxed">
                  {item.message}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                    IP: {item.ipAddress || "-"}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => toggleStatus(item)}
                      className="min-h-[44px] px-3.5 rounded-lg border border-[#DCE4F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:border-[#1D5CE5] text-xs font-bold transition-colors disabled:opacity-50"
                    >
                      {isNew ? "Tandai Selesai" : "Buka Lagi"}
                    </button>
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => removeItem(item.id)}
                      className="min-h-[44px] px-3.5 rounded-lg border border-red-200 dark:border-red-900 text-[#B91C1C] dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-bold transition-colors disabled:opacity-50"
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
