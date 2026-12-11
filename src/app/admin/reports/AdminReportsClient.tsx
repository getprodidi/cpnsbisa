"use client";

import React from "react";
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

export function AdminReportsClient({ reports, comments }: AdminReportsClientProps) {
  const router = useRouter();

  async function toggleReportStatus(id: string, current: string) {
    await fetch("/api/admin/reports", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: current === "OPEN" ? "RESOLVED" : "OPEN" }),
    });
    router.refresh();
  }

  async function togglePinComment(id: string, current: boolean) {
    await fetch("/api/admin/comments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isPinned: !current }),
    });
    router.refresh();
  }

  async function deleteComment(id: string) {
    await fetch("/api/admin/comments", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-8">
      {/* Reported Questions */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
        <h2 className="text-base font-extrabold tabular-nums">Laporan Soal dari Peserta ({reports.length})</h2>
        {reports.length === 0 ? (
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            Belum ada laporan soal masuk. Semua soal dalam kondisi bersih.
          </p>
        ) : (
          <div className="space-y-3">
            {reports.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-bold ${
                        r.status === "OPEN"
                          ? "bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15]"
                          : "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                      }`}
                    >
                      {r.status}
                    </span>
                    <span className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                      Pelapor: {r.reporterName}
                    </span>
                  </div>
                  <p className="text-sm font-bold">{r.reason}</p>
                  <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] line-clamp-1">
                    Soal: {r.questionSnippet}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleReportStatus(r.id, r.status)}
                  className="min-h-[44px] px-4 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] shrink-0"
                >
                  {r.status === "OPEN" ? "Tandai Selesai" : "Buka Kembali"}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Forum Discussion Moderation */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
        <h2 className="text-base font-extrabold tabular-nums">Moderasi Komentar Forum Diskusi ({comments.length})</h2>
        {comments.length === 0 ? (
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">Belum ada komentar forum.</p>
        ) : (
          <div className="space-y-3">
            {comments.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{c.authorName}</span>
                    {c.isPinned && (
                      <span className="px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold">
                        Disematkan
                      </span>
                    )}
                  </div>
                  <p className="text-sm">{c.body}</p>
                  <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] line-clamp-1">
                    Pada soal: {c.questionSnippet}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => togglePinComment(c.id, c.isPinned)}
                    className="min-h-[44px] px-3.5 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-xs font-semibold hover:border-[#117560] transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
                  >
                    {c.isPinned ? "Lepas Pin" : "Pin Komentar"}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteComment(c.id)}
                    className="min-h-[44px] px-3.5 rounded-lg bg-[#FEE2E2] dark:bg-red-950/60 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
