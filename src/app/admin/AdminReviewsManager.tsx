"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { IconSearch } from "@/components/Icons";
import { REVIEW_TAG_MAP } from "@/lib/tryout-review";

export interface AdminReviewItem {
  id: string;
  attemptId: string;
  userName: string;
  userEmail: string;
  targetInstansi: string | null;
  packageTitle: string;
  packageType: string;
  totalScore: number;
  isPassed: boolean;
  rating: number;
  tags: string[];
  comment: string;
  allowPublic: boolean;
  isApproved: boolean;
  createdAtLabel: string;
}

interface AdminReviewsManagerProps {
  initialItems: AdminReviewItem[];
}

export function AdminReviewsManager({ initialItems }: AdminReviewsManagerProps) {
  const router = useRouter();
  const [items, setItems] = useState<AdminReviewItem[]>(initialItems);
  const [filterMode, setFilterMode] = useState<"all" | "attention" | "approved" | "eligible">("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<{ tone: "ok" | "err"; text: string } | null>(null);

  const avgRating = useMemo(() => {
    if (items.length === 0) return 0;
    const sum = items.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / items.length) * 10) / 10;
  }, [items]);

  const attentionCount = useMemo(
    () => items.filter((r) => r.rating <= 3 || r.tags.includes("ada-typo-bug")).length,
    [items]
  );

  const approvedCount = useMemo(() => items.filter((r) => r.isApproved).length, [items]);
  const eligibleCount = useMemo(
    () => items.filter((r) => r.allowPublic && r.comment.length > 0).length,
    [items]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filterMode === "attention" && !(item.rating <= 3 || item.tags.includes("ada-typo-bug"))) {
        return false;
      }
      if (filterMode === "approved" && !item.isApproved) return false;
      if (filterMode === "eligible" && !(item.allowPublic && item.comment.length > 0)) return false;
      if (!q) return true;
      return (
        item.userName.toLowerCase().includes(q) ||
        item.userEmail.toLowerCase().includes(q) ||
        item.packageTitle.toLowerCase().includes(q) ||
        item.comment.toLowerCase().includes(q)
      );
    });
  }, [items, filterMode, query]);

  const toggleApprove = async (item: AdminReviewItem) => {
    setBusyId(item.id);
    setStatusNote(null);
    try {
      const nextApproved = !item.isApproved;
      const res = await fetch("/api/admin/reviews", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, isApproved: nextApproved }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatusNote({ tone: "err", text: data.error || "Gagal memperbarui status publikasi." });
      } else {
        setItems((prev) =>
          prev.map((r) => (r.id === item.id ? { ...r, isApproved: nextApproved } : r))
        );
        setStatusNote({
          tone: "ok",
          text: nextApproved
            ? "Ulasan disetujui dan langsung tampil di Beranda."
            : "Ulasan disembunyikan dari Beranda.",
        });
        router.refresh();
      }
    } catch {
      setStatusNote({ tone: "err", text: "Gagal menghubungi server." });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item: AdminReviewItem) => {
    if (!window.confirm(`Hapus permanen ulasan dari ${item.userName} (${item.packageTitle})?`)) {
      return;
    }
    setBusyId(item.id);
    setStatusNote(null);
    try {
      const res = await fetch("/api/admin/reviews", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setStatusNote({ tone: "err", text: data.error || "Gagal menghapus ulasan." });
      } else {
        setItems((prev) => prev.filter((r) => r.id !== item.id));
        setStatusNote({ tone: "ok", text: "Ulasan berhasil dihapus." });
        router.refresh();
      }
    } catch {
      setStatusNote({ tone: "err", text: "Gagal menghubungi server." });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section
      id="reviews"
      className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4 scroll-mt-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold text-base tabular-nums">
              Review &amp; Kuesioner Peserta ({items.length})
            </h3>
            {items.length > 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-extrabold tabular-nums">
                Rata-rata {avgRating.toFixed(1)}/5
              </span>
            )}
            {attentionCount > 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#FEE2E2] dark:bg-red-950/60 text-[#B91C1C] dark:text-[#F87171] text-xs font-extrabold tabular-nums">
                {attentionCount} Perlu Perhatian
              </span>
            )}
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold tabular-nums">
              {approvedCount} Tampil di Beranda
            </span>
          </div>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
            Pantau masukan pasca-tryout, tangkap laporan bug/typo lebih cepat, dan pilih ulasan terverifikasi untuk tampil di halaman Beranda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all" as const, label: `Semua (${items.length})` },
            { id: "attention" as const, label: `Perlu Perhatian (${attentionCount})` },
            { id: "eligible" as const, label: `Siap Tayang (${eligibleCount})` },
            { id: "approved" as const, label: `Tampil Beranda (${approvedCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterMode(tab.id)}
              aria-pressed={filterMode === tab.id}
              className={`inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg text-xs font-bold border tabular-nums transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.96] ${
                filterMode === tab.id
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
          <label htmlFor="admin-review-search" className="sr-only">
            Cari ulasan berdasarkan nama, paket, atau komentar
          </label>
          <IconSearch className="w-4 h-4 text-[#3B4A45] dark:text-[#9FB2AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="admin-review-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama, email, paket, atau isi komentar..."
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
          <p className="text-sm font-semibold">Belum ada ulasan pada filter ini.</p>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
            Ulasan akan masuk otomatis ketika peserta mengisi kuesioner di halaman Hasil Tryout.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const isIssue = item.rating <= 3 || item.tags.includes("ada-typo-bug");
            const isBusy = busyId === item.id;
            return (
              <article
                key={item.id}
                className={`rounded-xl border p-4 space-y-3 ${
                  isIssue
                    ? "border-rose-300 dark:border-rose-900/80 bg-rose-50/40 dark:bg-rose-950/15"
                    : "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F]"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-extrabold tabular-nums ${
                          item.rating >= 4
                            ? "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300"
                            : "bg-[#FEE2E2] dark:bg-red-950/70 text-[#B91C1C] dark:text-[#F87171]"
                        }`}
                      >
                        {item.rating}/5 Bintang
                      </span>
                      <span className="font-bold text-sm text-[#101A17] dark:text-white">
                        {item.userName}
                      </span>
                      <span className="text-xs text-[#525E59] dark:text-[#9FB2AA] truncate">{item.userEmail}</span>
                      {item.isApproved && (
                        <span className="px-2 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80] text-[11px] font-extrabold">
                          TAYANG DI BERANDA
                        </span>
                      )}
                      {!item.allowPublic && (
                        <span className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#B3C3BC] text-[11px] font-bold">
                          Privat
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] tabular-nums">
                      <span className="font-semibold text-[#117560] dark:text-[#5EEAD4]">
                        {item.packageTitle}
                      </span>{" "}
                      ({item.packageType}) | Skor {item.totalScore} (
                      {item.isPassed ? "Lulus PG" : "Belum PG"}) | {item.createdAtLabel}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {item.allowPublic ? (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => toggleApprove(item)}
                        className={`inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg text-xs font-bold border transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50 ${
                          item.isApproved
                            ? "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#B91C1C]"
                            : "bg-[#117560] border-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:border-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F]"
                        }`}
                      >
                        {item.isApproved ? "Sembunyikan" : "Tampilkan di Beranda"}
                      </button>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] bg-[#F3F2EC] dark:bg-[#1B2320]">
                        Privat (tidak publik)
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(item)}
                      className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg border border-red-200 dark:border-red-900 bg-white dark:bg-[#131917] text-xs font-bold text-[#B91C1C] dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-red-950/40 transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                    >
                      {isBusy ? "Memproses..." : "Hapus"}
                    </button>
                  </div>
                </div>

                {item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tagId) => {
                      const meta = REVIEW_TAG_MAP.get(tagId);
                      const isBugTag = meta?.tone === "issue";
                      return (
                        <span
                          key={tagId}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                            isBugTag
                              ? "bg-[#FEE2E2] dark:bg-red-950/70 text-[#B91C1C] dark:text-[#F87171]"
                              : "bg-white dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD]"
                          }`}
                        >
                          {meta?.label || tagId}
                        </span>
                      );
                    })}
                  </div>
                )}

                {item.comment ? (
                  <p className="text-sm text-[#101A17] dark:text-[#F2F7F4] leading-relaxed">
                    &ldquo;{item.comment}&rdquo;
                  </p>
                ) : (
                  <p className="text-xs italic text-[#525E59] dark:text-[#9FB2AA]">
                    Tanpa komentar tertulis (hanya rating &amp; tag).
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
