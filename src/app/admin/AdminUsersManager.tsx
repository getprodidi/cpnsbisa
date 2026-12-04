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
  const [resetTarget, setResetTarget] = useState<AdminUserRow | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      `${u.name} ${u.email} ${u.role} ${u.lastIp || ""} ${u.targetFormasiName || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [users, query]);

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
    <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-base">Daftar Akun Terdaftar ({users.length})</h3>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
            Cari peserta, reset kata sandi jika lupa, ubah role, atau hapus akun spam.
          </p>
        </div>
        <div className="w-full sm:w-64">
          <label htmlFor="admin-user-search" className="sr-only">
            Cari nama, email, atau IP
          </label>
          <input
            id="admin-user-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama, email, IP..."
            className="w-full min-h-[44px] px-3 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] text-xs sm:text-sm"
          />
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
          className="p-4 rounded-xl bg-[#EEF4FF] dark:bg-[#172554]/70 border border-[#C7DCFC] dark:border-[#263E7A] flex flex-col sm:flex-row sm:items-end gap-3"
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
              className="w-full min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] text-sm"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={busyId === resetTarget.id}
              className="min-h-[44px] px-4 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-xs font-bold disabled:opacity-50"
            >
              Simpan Password
            </button>
            <button
              type="button"
              onClick={() => {
                setResetTarget(null);
                setNewPassword("");
              }}
              className="min-h-[44px] px-3.5 rounded-lg border border-[#DCE4F0] dark:border-[#263348] bg-white dark:bg-[#111827] text-xs font-semibold"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      {filtered.length === 0 ? (
        <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
          Tidak ada akun yang cocok dengan pencarian.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-[#475569] dark:text-[#94A3B8] border-b border-[#DCE4F0] dark:border-[#263348]">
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
            <tbody className="divide-y divide-[#DCE4F0] dark:divide-[#263348]">
              {filtered.map((u) => {
                const isSelf = u.id === currentAdminId;
                return (
                  <tr key={u.id}>
                    <td className="py-2.5 pr-3">
                      <p className="font-semibold text-[#0F172A] dark:text-white">{u.name}</p>
                      <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{u.email}</p>
                    </td>
                    <td className="py-2.5 px-2">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-bold ${
                          u.role === "ADMIN"
                            ? "bg-[#121728] dark:bg-[#D9FA4D] text-white dark:text-[#111318]"
                            : "bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA]"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-2.5 px-2 text-xs text-[#334155] dark:text-slate-300">
                      <p className="font-medium">{u.targetFormasiName || "-"}</p>
                      {u.targetInstansi && (
                        <p className="text-[#475569] dark:text-[#94A3B8]">{u.targetInstansi}</p>
                      )}
                    </td>
                    <td className="py-2.5 px-2 font-mono text-xs tabular-nums text-[#334155] dark:text-slate-300">
                      {u.lastIp || "-"}
                    </td>
                    <td className="py-2.5 px-2 text-right font-bold tabular-nums">
                      {u.attemptsCount}
                    </td>
                    <td className="py-2.5 px-2 text-right text-xs tabular-nums text-[#475569] dark:text-[#94A3B8] whitespace-nowrap">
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
                          className="min-h-[44px] px-3 rounded-lg border border-[#DCE4F0] dark:border-[#263348] text-xs font-semibold hover:border-[#1D5CE5] disabled:opacity-50"
                        >
                          Reset PW
                        </button>
                        {!isSelf && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleToggleRole(u)}
                              disabled={busyId === u.id}
                              className="min-h-[44px] px-3 rounded-lg border border-[#DCE4F0] dark:border-[#263348] text-xs font-semibold hover:border-[#1D5CE5] disabled:opacity-50"
                            >
                              {u.role === "ADMIN" ? "Jadikan User" : "Jadikan Admin"}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(u)}
                              disabled={busyId === u.id}
                              className="min-h-[44px] px-3 rounded-lg bg-[#FEE2E2] dark:bg-red-950/60 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold disabled:opacity-50"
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
    </section>
  );
}
