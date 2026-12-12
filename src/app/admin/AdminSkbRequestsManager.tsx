"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconSearch } from "@/components/Icons";

export interface AdminSkbRequestItem {
  id: string;
  title: string;
  instansi: string;
  notes: string;
  status: "OPEN" | "IN_PROGRESS" | "DONE" | string;
  voteCount: number;
  authorName: string;
  authorEmail: string;
  authorRole: string;
  createdAtLabel: string;
}

interface AdminSkbRequestsManagerProps {
  initialItems: AdminSkbRequestItem[];
}

const STATUS_META: Record<string, { label: string; cls: string }> = {
  OPEN: {
    label: "Terbuka",
    cls: "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4]",
  },
  IN_PROGRESS: {
    label: "Sedang Disusun",
    cls: "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300",
  },
  DONE: {
    label: "Selesai",
    cls: "bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80]",
  },
};

export function AdminSkbRequestsManager({ initialItems }: AdminSkbRequestsManagerProps) {
  const router = useRouter();
  const [items, setItems] = useState<AdminSkbRequestItem[]>(initialItems);
  const [statusFilter, setStatusFilter] = useState<"ALL" | "OPEN" | "IN_PROGRESS" | "DONE">("ALL");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<{ tone: "ok" | "err"; text: string } | null>(null);

  const counts = useMemo(() => {
    let open = 0;
    let inProgress = 0;
    let done = 0;
    for (const item of items) {
      if (item.status === "OPEN") open += 1;
      else if (item.status === "IN_PROGRESS") inProgress += 1;
      else if (item.status === "DONE") done += 1;
    }
    return { open, inProgress, done };
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.instansi.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q) ||
        item.authorName.toLowerCase().includes(q) ||
        item.authorEmail.toLowerCase().includes(q)
      );
    });
  }, [items, statusFilter, query]);

  async function handleStatusChange(id: string, nextStatus: "OPEN" | "IN_PROGRESS" | "DONE") {
    setBusyId(id);
    setStatusNote(null);
    try {
      const res = await fetch("/api/skb-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "status", status: nextStatus }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatusNote({ tone: "err", text: data.error || "Gagal memperbarui status request SKB." });
        return;
      }
      setItems((prev) => prev.map((it) => (it.id === id ? { ...it, status: nextStatus } : it)));
      const label = STATUS_META[nextStatus]?.label || nextStatus;
      setStatusNote({ tone: "ok", text: `Status request diperbarui menjadi ${label}.` });
      router.refresh();
    } catch {
      setStatusNote({ tone: "err", text: "Gagal menghubungi server." });
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(item: AdminSkbRequestItem) {
    if (!window.confirm(`Hapus permanen request "${item.title}"?`)) {
      return;
    }
    setBusyId(item.id);
    setStatusNote(null);
    try {
      const res = await fetch(`/api/skb-requests?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatusNote({ tone: "err", text: data.error || "Gagal menghapus request SKB." });
        return;
      }
      setItems((prev) => prev.filter((it) => it.id !== item.id));
      setStatusNote({ tone: "ok", text: `Request "${item.title}" dihapus.` });
      router.refresh();
    } catch {
      setStatusNote({ tone: "err", text: "Gagal menghubungi server." });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section
      id="skb-requests"
      className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4 scroll-mt-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold text-base tabular-nums">
              Request Soal SKB Peserta ({items.length})
            </h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-extrabold tabular-nums">
              {counts.open} Terbuka
            </span>
            {counts.inProgress > 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-extrabold tabular-nums">
                {counts.inProgress} Sedang Disusun
              </span>
            )}
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold tabular-nums">
              {counts.done} Selesai
            </span>
          </div>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
            Daftar usulan paket SKB dari halaman{" "}
            <Link href="/tryouts/skb#request-skb" className="font-semibold text-[#0F6855] dark:text-[#5EEAD4] hover:underline">
              Latihan SKB
            </Link>
            . Ubah status progres atau hapus entri duplikat langsung dari sini.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "ALL" as const, label: `Semua (${items.length})` },
            { id: "OPEN" as const, label: `Terbuka (${counts.open})` },
            { id: "IN_PROGRESS" as const, label: `Disusun (${counts.inProgress})` },
            { id: "DONE" as const, label: `Selesai (${counts.done})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              aria-pressed={statusFilter === tab.id}
              className={`inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg text-xs font-bold border tabular-nums transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.96] ${
                statusFilter === tab.id
                  ? "bg-[#117560] border-[#117560] text-white dark:bg-[#5EEAD4] dark:border-[#5EEAD4] dark:text-[#0C100F]"
                  : "bg-[#F3F2EC] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#D8E2DD] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative max-w-md w-full">
          <label htmlFor="admin-skb-req-search" className="sr-only">
            Cari request SKB berdasarkan formasi, instansi, atau pengirim
          </label>
          <IconSearch className="w-4 h-4 text-[#3B4A45] dark:text-[#9FB2AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="admin-skb-req-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari formasi, instansi, catatan, atau pengirim..."
            className="w-full min-h-[44px] pl-10 pr-3.5 rounded-lg border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>
        {statusNote && (
          <p
            role={statusNote.tone === "err" ? "alert" : "status"}
            className={`text-xs font-bold ${
              statusNote.tone === "err"
                ? "text-[#B91C1C] dark:text-[#F87171]"
                : "text-[#117560] dark:text-[#5EEAD4]"
            }`}
          >
            {statusNote.text}
          </p>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center">
          <p className="text-sm font-semibold">Tidak ada request SKB pada filter ini.</p>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
            Usulan baru dari peserta di papan Request SKB akan tampil otomatis di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const st = STATUS_META[item.status] ?? STATUS_META.OPEN;
            const isBusy = busyId === item.id;
            const isStarter = item.authorRole === "ADMIN";
            return (
              <article
                key={item.id}
                className="rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] p-4 flex flex-col md:flex-row md:items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  <div
                    aria-label={`${item.voteCount} suara dukungan`}
                    className="min-w-[54px] py-2 px-2 rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] text-center shrink-0"
                  >
                    <span className="block text-base font-extrabold tabular-nums text-[#0F6855] dark:text-[#5EEAD4] leading-none">
                      {item.voteCount}
                    </span>
                    <span className="block text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA] mt-1">
                      vote
                    </span>
                  </div>

                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${st.cls}`}>
                        {st.label}
                      </span>
                      {item.instansi && (
                        <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[11px] font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                          {item.instansi}
                        </span>
                      )}
                      {isStarter && (
                        <span className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[10px] font-bold text-[#525E59] dark:text-[#9FB2AA]">
                          Seed Bawaan Admin
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm sm:text-[15px] font-extrabold text-[#101A17] dark:text-white leading-snug">
                      {item.title}
                    </h4>

                    {item.notes ? (
                      <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                        {item.notes}
                      </p>
                    ) : (
                      <p className="text-xs italic text-[#525E59] dark:text-[#9FB2AA]">
                        Tanpa catatan kisi-kisi tambahan.
                      </p>
                    )}

                    <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      Oleh <span className="font-semibold text-[#101A17] dark:text-[#E5ECE8]">{item.authorName}</span>{" "}
                      ({item.authorEmail}) | {item.createdAtLabel}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <label htmlFor={`skb-status-${item.id}`} className="sr-only">
                    Status request {item.title}
                  </label>
                  <select
                    id={`skb-status-${item.id}`}
                    disabled={isBusy}
                    value={item.status}
                    onChange={(e) =>
                      handleStatusChange(
                        item.id,
                        e.target.value as "OPEN" | "IN_PROGRESS" | "DONE"
                      )
                    }
                    className="min-h-[44px] rounded-lg bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] px-3 py-1.5 text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] disabled:opacity-50"
                  >
                    <option value="OPEN">Terbuka</option>
                    <option value="IN_PROGRESS">Sedang Disusun</option>
                    <option value="DONE">Selesai</option>
                  </select>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleDelete(item)}
                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-white dark:bg-[#131917] text-xs font-bold text-[#B91C1C] dark:text-[#F87171] hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                  >
                    Hapus
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
