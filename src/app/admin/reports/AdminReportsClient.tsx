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
      <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-4">
        <h2 className="text-base font-extrabold">Laporan Soal dari Peserta ({reports.length})</h2>
        {reports.length === 0 ? (
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
            Belum ada laporan soal masuk. Semua soal dalam kondisi bersih.
          </p>
        ) : (
          <div className="space-y-3">
            {reports.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
                    <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                      Pelapor: {r.reporterName}
                    </span>
                  </div>
                  <p className="text-sm font-bold">{r.reason}</p>
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8] line-clamp-1">
                    Soal: {r.questionSnippet}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleReportStatus(r.id, r.status)}
                  className="min-h-[40px] px-4 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-xs font-semibold shrink-0"
                >
                  {r.status === "OPEN" ? "Tandai Selesai" : "Buka Kembali"}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Forum Discussion Moderation */}
      <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-4">
        <h2 className="text-base font-extrabold">Moderasi Komentar Forum Diskusi ({comments.length})</h2>
        {comments.length === 0 ? (
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">Belum ada komentar forum.</p>
        ) : (
          <div className="space-y-3">
            {comments.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{c.authorName}</span>
                    {c.isPinned && (
                      <span className="px-2 py-0.5 rounded bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] text-xs font-bold">
                        Disematkan
                      </span>
                    )}
                  </div>
                  <p className="text-sm">{c.body}</p>
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8] line-clamp-1">
                    Pada soal: {c.questionSnippet}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => togglePinComment(c.id, c.isPinned)}
                    className="min-h-[38px] px-3 rounded-lg border border-[#DCE4F0] dark:border-[#263348] bg-white dark:bg-[#111827] text-xs font-semibold hover:border-[#1D5CE5]"
                  >
                    {c.isPinned ? "Lepas Pin" : "Pin Komentar"}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteComment(c.id)}
                    className="min-h-[38px] px-3 rounded-lg bg-[#FEE2E2] dark:bg-red-950/60 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold"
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
