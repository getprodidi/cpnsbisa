"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { IconAward, IconDownload, IconSearch, IconShield } from "@/components/Icons";

export interface AdminCertificateItem {
  attemptId: string;
  certificateNo: string;
  userName: string;
  userEmail: string;
  packageTitle: string;
  packageType: string;
  attemptNumber: number;
  totalScore: number;
  maxTotal: number;
  subtestSummary: string;
  strictMode: boolean;
  isProctorVerified: boolean;
  submittedAtLabel: string;
}

interface AdminCertificatesManagerProps {
  items: AdminCertificateItem[];
}

export function AdminCertificatesManager({ items }: AdminCertificatesManagerProps) {
  const [query, setQuery] = useState("");
  const [filterMode, setFilterMode] = useState<"all" | "skd" | "strict">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filterMode === "skd" && item.packageType !== "SKD") return false;
      if (filterMode === "strict" && !item.isProctorVerified) return false;
      if (!q) return true;
      return (
        item.userName.toLowerCase().includes(q) ||
        item.userEmail.toLowerCase().includes(q) ||
        item.packageTitle.toLowerCase().includes(q) ||
        item.certificateNo.toLowerCase().includes(q)
      );
    });
  }, [items, query, filterMode]);

  const verifiedStrictCount = items.filter((i) => i.isProctorVerified).length;

  return (
    <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <IconAward className="w-5 h-5 text-[#1D5CE5] dark:text-[#60A5FA] shrink-0" />
            <h3 className="font-bold text-base">
              Sertifikat Kelulusan Terbit ({items.length})
            </h3>
            {verifiedStrictCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold tabular-nums">
                <IconShield className="w-3.5 h-3.5 shrink-0" />
                <span>{verifiedStrictCount} Mode Ketat</span>
              </span>
            )}
          </div>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5">
            Daftar seluruh peserta yang lulus Passing Grade dan berhak atas Sertifikat PDF A4. Admin dapat mempratinjau, mengunduh PDF, atau membuka halaman verifikasi QR.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all" as const, label: `Semua (${items.length})` },
            {
              id: "skd" as const,
              label: `SKD (${items.filter((i) => i.packageType === "SKD").length})`,
            },
            { id: "strict" as const, label: `Mode Ketat (${verifiedStrictCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterMode(tab.id)}
              aria-pressed={filterMode === tab.id}
              className={`inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg text-xs font-bold border transition-colors ${
                filterMode === tab.id
                  ? "bg-[#1D5CE5] border-[#1D5CE5] text-white"
                  : "bg-[#F4F7FB] dark:bg-[#1E293B] border-[#DCE4F0] dark:border-[#263348] text-[#0F172A] dark:text-slate-200 hover:border-[#1D5CE5]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative max-w-md">
        <label htmlFor="admin-cert-search" className="sr-only">
          Cari nama peserta, email, paket, atau nomor sertifikat
        </label>
        <IconSearch className="w-4 h-4 text-[#475569] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id="admin-cert-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama, email, paket, atau no. sertifikat..."
          className="w-full min-h-[44px] pl-10 pr-3.5 rounded-lg border border-[#DCE4F0] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#0B1120] text-sm text-[#0F172A] dark:text-slate-100 placeholder:text-[#64748B]"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#F4F7FB] dark:bg-[#1E293B] text-center">
          <p className="text-sm font-semibold">Tidak ada sertifikat yang cocok.</p>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-1">
            Ubah kata kunci pencarian atau pilih filter lain untuk melihat daftar sertifikat terbit.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-[#475569] dark:text-[#94A3B8] border-b border-[#DCE4F0] dark:border-[#263348]">
              <tr>
                <th className="py-2.5 pr-2">Sertifikat &amp; Tanggal</th>
                <th className="py-2.5 px-2">Peserta</th>
                <th className="py-2.5 px-2">Paket Tryout</th>
                <th className="py-2.5 px-2 text-right">Skor</th>
                <th className="py-2.5 pl-2 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE4F0] dark:divide-[#263348]">
              {filtered.map((item) => (
                <tr key={item.attemptId}>
                  <td className="py-3 pr-2 whitespace-nowrap">
                    <p className="font-mono text-xs font-bold text-[#1D5CE5] dark:text-[#60A5FA]">
                      {item.certificateNo}
                    </p>
                    <p className="text-[11px] text-[#475569] dark:text-[#94A3B8] tabular-nums mt-0.5">
                      {item.submittedAtLabel}
                    </p>
                  </td>
                  <td className="py-3 px-2">
                    <p className="font-semibold text-[#0F172A] dark:text-white leading-tight">
                      {item.userName}
                    </p>
                    <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{item.userEmail}</p>
                  </td>
                  <td className="py-3 px-2 max-w-[240px]">
                    <p className="font-medium text-[#0F172A] dark:text-slate-100 truncate">
                      {item.packageTitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          item.isProctorVerified
                            ? "bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80]"
                            : "bg-[#E8F1FD] dark:bg-[#172554] text-[#1D5CE5] dark:text-[#60A5FA]"
                        }`}
                      >
                        <IconShield className="w-3 h-3 shrink-0" />
                        <span>{item.isProctorVerified ? "Mode Ketat" : "CAT Standar"}</span>
                      </span>
                      <span className="text-[11px] text-[#475569] dark:text-[#94A3B8] tabular-nums">
                        #{item.attemptNumber}
                        {item.subtestSummary ? ` • ${item.subtestSummary}` : ""}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-right whitespace-nowrap tabular-nums">
                    <span className="font-extrabold text-[#15803D] dark:text-[#4ADE80]">
                      {item.totalScore}
                    </span>
                    {item.maxTotal > 0 && (
                      <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                        {" "}
                        / {item.maxTotal}
                      </span>
                    )}
                  </td>
                  <td className="py-3 pl-2 text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <Link
                        href={`/sertifikat/${item.attemptId}`}
                        className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-xs font-bold transition-colors"
                      >
                        Preview
                      </Link>
                      <a
                        href={`/api/sertifikat/${item.attemptId}/pdf`}
                        download
                        aria-label={`Unduh PDF sertifikat ${item.userName}`}
                        className="inline-flex items-center justify-center gap-1 min-h-[44px] px-3 rounded-lg border border-[#DCE4F0] dark:border-[#263348] bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-100 hover:border-[#1D5CE5] text-xs font-bold transition-colors"
                      >
                        <IconDownload className="w-3.5 h-3.5 shrink-0" />
                        <span>PDF</span>
                      </a>
                      <Link
                        href={`/sertifikat/verifikasi/${item.attemptId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg border border-[#DCE4F0] dark:border-[#263348] text-xs font-semibold text-[#475569] dark:text-slate-300 hover:border-[#1D5CE5] transition-colors"
                      >
                        Verifikasi
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
