"use client";

import React, { useCallback, useEffect, useState } from "react";
import { VoteBurstIndicator } from "@/components/UiMoments";

interface SkbRequestItem {
  id: string;
  title: string;
  instansi: string;
  notes: string;
  status: "OPEN" | "IN_PROGRESS" | "DONE" | string;
  createdAt: string;
  authorName: string;
  isMine: boolean;
  voteCount: number;
  hasVoted: boolean;
}

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  OPEN: {
    label: "Terbuka (Vote)",
    cls: "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4]",
  },
  IN_PROGRESS: {
    label: "Sedang Disusun",
    cls: "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300",
  },
  DONE: {
    label: "✓ Sudah Tersedia",
    cls: "bg-[#DCFCE7] dark:bg-emerald-950/60 text-[#15803D] dark:text-emerald-300",
  },
};

export function SkbRequestBoard() {
  const [items, setItems] = useState<SkbRequestItem[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [instansi, setInstansi] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [burstById, setBurstById] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);

  const loadItems = useCallback(async () => {
    try {
      const res = await fetch("/api/skb-requests", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
      setIsAdmin(Boolean(data.isAdmin));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (title.trim().length < 4) {
      setError("Tulis nama jabatan/formasi minimal 4 karakter.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/skb-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          instansi: instansi.trim(),
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mengirim request.");
        return;
      }
      setTitle("");
      setInstansi("");
      setNotes("");
      setShowForm(false);
      await loadItems();
    } catch {
      setError("Koneksi bermasalah. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVote(id: string) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch("/api/skb-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "vote" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal melakukan vote.");
        return;
      }
      setBurstById((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
      setItems((prev) =>
        prev
          .map((item) =>
            item.id === id
              ? { ...item, hasVoted: Boolean(data.hasVoted), voteCount: Number(data.voteCount) }
              : item
          )
          .sort((a, b) => {
            if (a.status === "DONE" && b.status !== "DONE") return 1;
            if (a.status !== "DONE" && b.status === "DONE") return -1;
            return b.voteCount - a.voteCount;
          })
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleStatusChange(id: string, status: "OPEN" | "IN_PROGRESS" | "DONE") {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch("/api/skb-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "status", status }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Gagal memperbarui status request SKB.");
        return;
      }
      await loadItems();
    } catch {
      setError("Koneksi bermasalah saat memperbarui status request SKB.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(item: SkbRequestItem) {
    if (!window.confirm(`Hapus request formasi "${item.title}"?`)) {
      return;
    }
    setBusyId(item.id);
    setError(null);
    try {
      const res = await fetch(`/api/skb-requests?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Gagal menghapus request SKB.");
        return;
      }
      setItems((prev) => prev.filter((row) => row.id !== item.id));
    } catch {
      setError("Koneksi bermasalah saat menghapus request SKB.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section
      id="request-skb"
      className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-bold">
            BOARD REQUEST SOAL SKB
          </span>
          <h2 className="text-lg font-extrabold mt-1">
            Formasi SKB Kamu Belum Ada? Request &amp; Upvote di Sini!
          </h2>
          <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
            Formasi dengan vote terbanyak akan diprioritaskan tim CPNSbisa untuk dibuatkan paket soal
            SKB lengkap + pembahasannya.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] active:scale-[0.98] text-white dark:text-[#0C100F] text-xs sm:text-sm font-extrabold shrink-0 transition-[transform,background-color]"
        >
          {showForm ? "Tutup Form" : "+ Request Formasi SKB Baru"}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="px-4 py-2.5 rounded-xl bg-[#FEE2E2] dark:bg-red-950/50 border border-red-200 dark:border-red-900/70 text-xs font-bold text-[#B91C1C] dark:text-[#F87171]"
        >
          {error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="skb-req-title" className="text-xs font-extrabold block">
                Nama Jabatan / Formasi SKB *
              </label>
              <input
                id="skb-req-title"
                type="text"
                required
                maxLength={90}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Penyuluh Pertanian Ahli Pertama"
                className="w-full min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="skb-req-instansi" className="text-xs font-extrabold block">
                Instansi Target (Opsional)
              </label>
              <input
                id="skb-req-instansi"
                type="text"
                maxLength={60}
                value={instansi}
                onChange={(e) => setInstansi(e.target.value)}
                placeholder="Contoh: Kementan / Pemda / Kemenkumham"
                className="w-full min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label htmlFor="skb-req-notes" className="text-xs font-extrabold block">
              Materi / Kisi-kisi yang Diharapkan (Opsional)
            </label>
            <input
              id="skb-req-notes"
              type="text"
              maxLength={220}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: UU terkait, studi kasus teknis, atau kisi-kisi PermenPANRB"
              className="w-full min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-50 text-white dark:text-[#0C100F] text-xs sm:text-sm font-semibold transition-colors"
            >
              {submitting ? "Mengirim..." : "Kirim Request & Vote"}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] text-center py-6">Memuat daftar request SKB...</p>
      ) : items.length === 0 ? (
        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] text-center py-6">Belum ada request formasi SKB.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {items.map((item) => {
            const st = STATUS_BADGE[item.status] ?? STATUS_BADGE.OPEN;
            return (
              <div
                key={item.id}
                className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4 flex items-start gap-3.5"
              >
                <button
                  type="button"
                  disabled={busyId === item.id}
                  onClick={() => handleVote(item.id)}
                  aria-pressed={item.hasVoted}
                  aria-label={`${item.hasVoted ? "Batalkan vote" : "Vote"} untuk ${item.title} (${item.voteCount} suara)`}
                  className={`min-w-[56px] min-h-[54px] py-2 px-2 rounded-xl border flex flex-col items-center justify-center transition-colors shrink-0 active:scale-[0.97] ${
                    item.hasVoted
                      ? "bg-[#117560] border-[#117560] text-white dark:bg-[#5EEAD4] dark:border-[#5EEAD4] dark:text-[#0C100F]"
                      : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#D8E2DD] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                  }`}
                >
                  <VoteBurstIndicator
                    voted={item.hasVoted}
                    burstKey={burstById[item.id] || 0}
                    count={item.voteCount}
                    layout="column"
                  />
                </button>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${st.cls}`}>
                      {st.label}
                    </span>
                    {item.instansi && (
                      <span className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[10px] font-bold text-[#3B4A45] dark:text-[#C7D4CE]">
                        {item.instansi}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                    {item.title}
                  </h3>
                  {item.notes && (
                    <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                      {item.notes}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                    <span>Oleh {item.authorName}</span>
                    {(item.isMine || isAdmin) && (
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleDelete(item)}
                        className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-2.5 rounded-lg border border-transparent hover:border-red-300 dark:hover:border-red-800 text-xs font-bold text-[#B91C1C] dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors disabled:opacity-50"
                      >
                        Hapus
                      </button>
                    )}
                    {isAdmin && (
                      <select
                        aria-label="Ubah status request SKB"
                        disabled={busyId === item.id}
                        value={item.status}
                        onChange={(e) =>
                          handleStatusChange(
                            item.id,
                            e.target.value as "OPEN" | "IN_PROGRESS" | "DONE"
                          )
                        }
                        className="min-h-[44px] rounded-lg bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] px-2.5 py-1.5 text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] disabled:opacity-50"
                      >
                        <option value="OPEN">Terbuka (Vote)</option>
                        <option value="IN_PROGRESS">Sedang Disusun</option>
                        <option value="DONE">Sudah Tersedia</option>
                      </select>
                    )}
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
