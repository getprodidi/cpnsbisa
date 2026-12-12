"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

interface AdminReportsClientProps {
  reports: Array<{
    id: string;
    reason: string;
    status: string;
    createdAt: string;
    reporterName: string;
    questionSnippet: string;
  }>;
  comments: Array<{
    id: string;
    body: string;
    isPinned: boolean;
    authorName: string;
    questionSnippet: string;
    createdAt: string;
  }>;
}

function fmtDateWib(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
}

export function AdminReportsClient({ reports, comments }: AdminReportsClientProps) {
  const router = useRouter();
  const [statusFilter, setStatusFilter] = useState<"ALL" | "OPEN" | "RESOLVED">("ALL");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const openCount = useMemo(() => reports.filter((r) => r.status === "OPEN").length, [reports]);
  const filteredReports = useMemo(() => {
    if (statusFilter === "ALL") return reports;
    return reports.filter((r) => r.status === statusFilter);
  }, [reports, statusFilter]);

  async function toggleReportStatus(id: string, current: string) {
    setBusyId(`rep-${id}`);
    setFeedback(null);
    const nextStatus = current === "OPEN" ? "RESOLVED" : "OPEN";
    try {
      const res = await fetch("/api/admin/reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: nextStatus }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setFeedback({ type: "err", text: data.error || "Gagal memperbarui status laporan." });
        return;
      }
      setFeedback({
        type: "ok",
        text: `Laporan ditandai ${nextStatus === "RESOLVED" ? "Selesai" : "Terbuka"}.`,
      });
      router.refresh();
    } catch {
      setFeedback({ type: "err", text: "Koneksi bermasalah saat memperbarui laporan." });
    } finally {
      setBusyId(null);
    }
  }

  async function togglePinComment(id: string, current: boolean) {
    setBusyId(`pin-${id}`);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/comments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isPinned: !current }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setFeedback({ type: "err", text: data.error || "Gagal memperbarui status pin komentar." });
        return;
      }
      setFeedback({
        type: "ok",
        text: !current ? "Komentar berhasil disematkan." : "Pin komentar dilepas.",
      });
      router.refresh();
    } catch {
      setFeedback({ type: "err", text: "Koneksi bermasalah saat memperbarui komentar." });
    } finally {
      setBusyId(null);
    }
  }

  async function deleteComment(id: string, authorName: string) {
    if (!window.confirm(`Hapus permanen komentar dari "${authorName}"?`)) {
      return;
    }
    setBusyId(`del-${id}`);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/comments", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setFeedback({ type: "err", text: data.error || "Gagal menghapus komentar." });
        return;
      }
      setFeedback({ type: "ok", text: `Komentar dari ${authorName} berhasil dihapus.` });
      router.refresh();
    } catch {
      setFeedback({ type: "err", text: "Koneksi bermasalah saat menghapus komentar." });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          role={feedback.type === "err" ? "alert" : "status"}
          className={`p-3.5 rounded-xl text-xs sm:text-sm font-semibold ${
            feedback.type === "ok"
              ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
              : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Reported Questions */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold tabular-nums">
              Laporan Soal dari Peserta ({reports.length})
            </h2>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              Menampilkan hingga 30 laporan terbaru ({openCount} terbuka).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "ALL", label: `Semua (${reports.length})` },
                { id: "OPEN", label: `Terbuka (${openCount})` },
                { id: "RESOLVED", label: `Selesai (${reports.length - openCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={statusFilter === tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`min-h-[44px] px-3 rounded-lg text-xs font-bold border tabular-nums transition-colors ${
                  statusFilter === tab.id
                    ? "bg-[#117560] border-[#117560] text-white dark:bg-[#5EEAD4] dark:border-[#5EEAD4] dark:text-[#0C100F]"
                    : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredReports.length === 0 ? (
          <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center">
            <p className="text-sm font-semibold">
              {reports.length === 0
                ? "Belum ada laporan soal masuk. Semua soal dalam kondisi bersih."
                : "Tidak ada laporan soal pada filter ini."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredReports.map((r) => {
              const isBusy = busyId === `rep-${r.id}`;
              return (
                <div
                  key={r.id}
                  className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-bold ${
                          r.status === "OPEN"
                            ? "bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15]"
                            : "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                        }`}
                      >
                        {r.status === "OPEN" ? "Terbuka" : "Selesai"}
                      </span>
                      <span className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                        Pelapor: {r.reporterName}
                      </span>
                      {r.createdAt && (
                        <span className="text-[11px] font-mono text-[#525E59] dark:text-[#8CA098] tabular-nums">
                          • {fmtDateWib(r.createdAt)} WIB
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">{r.reason}</p>
                    <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] line-clamp-2">
                      Soal: {r.questionSnippet}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => toggleReportStatus(r.id, r.status)}
                    className="min-h-[44px] px-4 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50 shrink-0"
                  >
                    {isBusy
                      ? "Memproses..."
                      : r.status === "OPEN"
                        ? "Tandai Selesai"
                        : "Buka Kembali"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Forum Discussion Moderation */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
        <div>
          <h2 className="text-base font-extrabold tabular-nums">
            Moderasi Komentar Forum Diskusi ({comments.length})
          </h2>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
            Menampilkan hingga 30 komentar diskusi pembahasan terbaru.
          </p>
        </div>

        {comments.length === 0 ? (
          <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center">
            <p className="text-sm font-semibold">Belum ada komentar forum diskusi.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {comments.map((c) => {
              const isPinBusy = busyId === `pin-${c.id}`;
              const isDelBusy = busyId === `del-${c.id}`;
              return (
                <div
                  key={c.id}
                  className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                        {c.authorName}
                      </span>
                      {c.isPinned && (
                        <span className="px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold">
                          Disematkan
                        </span>
                      )}
                      {c.createdAt && (
                        <span className="text-[11px] font-mono text-[#525E59] dark:text-[#8CA098] tabular-nums">
                          • {fmtDateWib(c.createdAt)} WIB
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#101A17] dark:text-[#F2F7F4]">{c.body}</p>
                    <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] line-clamp-1">
                      Pada soal: {c.questionSnippet}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={isPinBusy || isDelBusy}
                      onClick={() => togglePinComment(c.id, c.isPinned)}
                      className="min-h-[44px] px-3.5 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-xs font-semibold hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                    >
                      {isPinBusy ? "Memproses..." : c.isPinned ? "Lepas Pin" : "Pin Komentar"}
                    </button>
                    <button
                      type="button"
                      disabled={isPinBusy || isDelBusy}
                      onClick={() => deleteComment(c.id, c.authorName)}
                      className="min-h-[44px] px-3.5 rounded-lg border border-red-200 dark:border-red-900 bg-white dark:bg-[#131917] text-[#B91C1C] dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-bold transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                    >
                      {isDelBusy ? "Menghapus..." : "Hapus"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
