"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: string;
  targetInstansi: string | null;
  targetFormasiName: string | null;
  lastIp: string | null;
  attemptsCount: number;
  createdAtLabel: string;
}

interface AdminUsersManagerProps {
  currentAdminId: string;
  initialUsers: AdminUserRow[];
}

export function AdminUsersManager({ currentAdminId, initialUsers }: AdminUsersManagerProps) {
  const router = useRouter();
  const [users, setUsers] = useState(initialUsers);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"ALL" | "USER" | "ADMIN">("ALL");
  const [page, setPage] = useState(1);
  const [resetTarget, setResetTarget] = useState<AdminUserRow | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== "ALL" && u.role !== roleFilter) return false;
      if (!q) return true;
      return `${u.name} ${u.email} ${u.role} ${u.lastIp || ""} ${u.targetFormasiName || ""}`
        .toLowerCase()
        .includes(q);
    });
  }, [users, query, roleFilter]);

  const PAGE_SIZE = 15;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const visibleUsers = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    if (!resetTarget) return;
    setBusyId(resetTarget.id);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: resetTarget.id,
          action: "resetPassword",
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal reset kata sandi." });
        return;
      }
      setFeedback({
        type: "ok",
        text: `Kata sandi untuk ${resetTarget.email} berhasil direset.`,
      });
      setResetTarget(null);
      setNewPassword("");
    } catch {
      setFeedback({ type: "err", text: "Koneksi bermasalah saat reset kata sandi." });
    } finally {
      setBusyId(null);
    }
  }

  async function handleToggleRole(u: AdminUserRow) {
    setBusyId(u.id);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: u.id, action: "toggleRole" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal mengubah role." });
        return;
      }
      setUsers((prev) =>
        prev.map((row) => (row.id === u.id ? { ...row, role: data.user.role } : row))
      );
      setFeedback({
        type: "ok",
        text: `Role ${u.email} diubah menjadi ${data.user.role}.`,
      });
      router.refresh();
    } catch {
      setFeedback({ type: "err", text: "Koneksi bermasalah saat mengubah role." });
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(u: AdminUserRow) {
    if (!window.confirm(`Hapus permanen akun ${u.email} beserta semua riwayat tryoutnya?`)) {
      return;
    }
    setBusyId(u.id);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: u.id }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Gagal menghapus akun." });
        return;
      }
      setUsers((prev) => prev.filter((row) => row.id !== u.id));
      setFeedback({ type: "ok", text: `Akun ${u.email} berhasil dihapus.` });
      router.refresh();
    } catch {
      setFeedback({ type: "err", text: "Koneksi bermasalah saat menghapus akun." });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-base tabular-nums">Daftar Akun Terdaftar ({users.length})</h3>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
            Cari peserta, filter role, reset kata sandi, ubah role, atau hapus akun spam.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Filter role akun"
            className="inline-flex p-1 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C]"
          >
            {(["ALL", "USER", "ADMIN"] as const).map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={roleFilter === r}
                onClick={() => {
                  setRoleFilter(r);
                  setPage(1);
                }}
                className={`min-h-[44px] px-3 rounded-lg text-xs font-semibold transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] ${
                  roleFilter === r
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                    : "text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
                }`}
              >
                {r === "ALL" ? "Semua" : r}
              </button>
            ))}
          </div>
          <div className="w-full sm:w-64">
            <label htmlFor="admin-user-search" className="sr-only">
              Cari nama, email, atau IP
            </label>
            <input
              id="admin-user-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Cari nama, email, IP..."
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] focus:border-[#117560] text-xs sm:text-sm"
            />
          </div>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={`p-3 rounded-lg text-xs font-semibold ${
            feedback.type === "ok"
              ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
              : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {resetTarget && (
        <form
          onSubmit={handleResetPassword}
          className="p-4 rounded-xl bg-[#EBF3EF] dark:bg-[#172420]/70 border border-[#E4F5EF] dark:border-[#2A423A] flex flex-col sm:flex-row sm:items-end gap-3"
        >
          <div className="flex-1 space-y-1">
            <label htmlFor="admin-reset-pw" className="text-xs font-bold block">
              Kata Sandi Baru untuk {resetTarget.email} (min. 8 karakter)
            </label>
            <input
              id="admin-reset-pw"
              type="text"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Contoh: CpnsBaru2026!"
              className="w-full min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={busyId === resetTarget.id}
              className="min-h-[44px] px-4 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
            >
              Simpan Password
            </button>
            <button
              type="button"
              onClick={() => {
                setResetTarget(null);
                setNewPassword("");
              }}
              className="min-h-[44px] px-3.5 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-xs font-semibold transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      {filtered.length === 0 ? (
        <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
          Tidak ada akun yang cocok dengan pencarian.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] border-b border-[#E5E3DB] dark:border-[#25302C]">
              <tr>
                <th className="py-2 pr-3">Nama &amp; Email</th>
                <th className="py-2 px-2">Role</th>
                <th className="py-2 px-2">Target Formasi</th>
                <th className="py-2 px-2">IP Terakhir</th>
                <th className="py-2 px-2 text-right">Tryout</th>
                <th className="py-2 px-2 text-right">Terdaftar</th>
                <th className="py-2 pl-2 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
              {visibleUsers.map((u) => {
                const isSelf = u.id === currentAdminId;
                return (
                  <tr key={u.id} className="hover:bg-[#FAF9F5] dark:hover:bg-[#171E1C] transition-colors">
                    <td className="py-2.5 pr-3">
                      <p className="font-semibold text-[#101A17] dark:text-white">{u.name}</p>
                      <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">{u.email}</p>
                    </td>
                    <td className="py-2.5 px-2">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-bold ${
                          u.role === "ADMIN"
                            ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                            : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-2.5 px-2 text-xs text-[#24322D] dark:text-[#D8E2DD]">
                      <p className="font-medium">{u.targetFormasiName || "-"}</p>
                      {u.targetInstansi && (
                        <p className="text-[#3B4A45] dark:text-[#9FB2AA]">{u.targetInstansi}</p>
                      )}
                    </td>
                    <td className="py-2.5 px-2 font-mono text-xs tabular-nums text-[#24322D] dark:text-[#D8E2DD]">
                      {u.lastIp || "-"}
                    </td>
                    <td className="py-2.5 px-2 text-right font-bold tabular-nums">
                      {u.attemptsCount}
                    </td>
                    <td className="py-2.5 px-2 text-right text-xs tabular-nums text-[#3B4A45] dark:text-[#9FB2AA] whitespace-nowrap">
                      {u.createdAtLabel}
                    </td>
                    <td className="py-2.5 pl-2 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setResetTarget(u);
                            setNewPassword("");
                          }}
                          disabled={busyId === u.id}
                          className="min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold hover:border-[#117560] transition-[transform,border-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                        >
                          Reset PW
                        </button>
                        {!isSelf && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleToggleRole(u)}
                              disabled={busyId === u.id}
                              className="min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold hover:border-[#117560] transition-[transform,border-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                            >
                              {u.role === "ADMIN" ? "Jadikan User" : "Jadikan Admin"}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(u)}
                              disabled={busyId === u.id}
                              className="min-h-[44px] px-3 rounded-lg bg-[#FEE2E2] dark:bg-red-950/60 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50"
                            >
                              Hapus
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > PAGE_SIZE && (
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E5E3DB] dark:border-[#25302C]">
          <span className="font-mono text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
            {startIdx + 1}-{Math.min(startIdx + PAGE_SIZE, filtered.length)} dari {filtered.length} akun · Hal {safePage}/{totalPages}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold disabled:opacity-40 hover:border-[#117560] transition-[transform,border-color] duration-150 ease-out active:scale-[0.96]"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold disabled:opacity-40 hover:border-[#117560] transition-[transform,border-color] duration-150 ease-out active:scale-[0.96]"
            >
              Berikutnya
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
