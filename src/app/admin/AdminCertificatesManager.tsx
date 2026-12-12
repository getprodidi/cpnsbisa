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
  const [filterMode, setFilterMode] = useState<"all" | "skd" | "skb" | "strict">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filterMode === "skd" && item.packageType !== "SKD") return false;
      if (filterMode === "skb" && item.packageType !== "SKB") return false;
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
  const skdCount = items.filter((i) => i.packageType === "SKD").length;
  const skbCount = items.filter((i) => i.packageType === "SKB").length;

  return (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <IconAward aria-hidden="true" className="w-5 h-5 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
            <h3 className="font-bold text-base tabular-nums">
              Sertifikat Kelulusan Terbit ({items.length})
            </h3>
            {verifiedStrictCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold tabular-nums">
                <IconShield aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                <span>{verifiedStrictCount} Mode Ketat</span>
              </span>
            )}
          </div>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
            Daftar seluruh peserta yang lulus Passing Grade dan berhak atas Sertifikat PDF A4. Admin dapat mempratinjau, mengunduh PDF, atau membuka halaman verifikasi QR.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all" as const, label: `Semua (${items.length})` },
            { id: "skd" as const, label: `SKD (${skdCount})` },
            { id: "skb" as const, label: `SKB (${skbCount})` },
            { id: "strict" as const, label: `Mode Ketat (${verifiedStrictCount})` },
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

      <div className="relative max-w-md">
        <label htmlFor="admin-cert-search" className="sr-only">
          Cari nama peserta, email, paket, atau nomor sertifikat
        </label>
        <IconSearch className="w-4 h-4 text-[#3B4A45] dark:text-[#9FB2AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id="admin-cert-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama, email, paket, atau no. sertifikat..."
          className="w-full min-h-[44px] pl-10 pr-3.5 rounded-lg border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center">
          <p className="text-sm font-semibold">Tidak ada sertifikat yang cocok.</p>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
            Ubah kata kunci pencarian atau pilih filter lain untuk melihat daftar sertifikat terbit.
          </p>
        </div>
      ) : (
        <>
          {/* Mobile Stacked Cards (< md) */}
          <ul className="md:hidden space-y-2.5">
            {filtered.map((item) => (
              <li
                key={`mc-${item.attemptId}`}
                className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-bold text-[#117560] dark:text-[#5EEAD4]">
                      {item.certificateNo}
                    </p>
                    <p className="font-bold text-sm text-[#101A17] dark:text-[#F2F7F4] mt-0.5 truncate">
                      {item.userName}
                    </p>
                    <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] truncate">
                      {item.userEmail}
                    </p>
                  </div>
                  <span className="shrink-0 font-extrabold text-sm tabular-nums text-[#15803D] dark:text-[#4ADE80]">
                    {item.totalScore}
                    {item.maxTotal > 0 ? `/${item.maxTotal}` : ""}
                  </span>
                </div>
                <p className="text-xs font-medium text-[#24322D] dark:text-[#D8E2DD]">
                  {item.packageTitle} • #{item.attemptNumber} • {item.submittedAtLabel}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
                  <Link
                    href={`/sertifikat/${item.attemptId}`}
                    className="flex-1 inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold"
                  >
                    Pratinjau
                  </Link>
                  <a
                    href={`/api/sertifikat/${item.attemptId}/pdf`}
                    download
                    aria-label={`Unduh PDF sertifikat ${item.userName}`}
                    className="inline-flex items-center justify-center gap-1 min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-xs font-bold"
                  >
                    <IconDownload aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                    <span>PDF</span>
                  </a>
                  <Link
                    href={`/sertifikat/verifikasi/${item.attemptId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold text-[#3B4A45] dark:text-[#D8E2DD]"
                  >
                    Verifikasi
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          {/* Desktop Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] border-b border-[#E5E3DB] dark:border-[#25302C]">
                <tr>
                  <th className="py-2.5 pr-2">Sertifikat &amp; Tanggal</th>
                  <th className="py-2.5 px-2">Peserta</th>
                  <th className="py-2.5 px-2">Paket Tryout</th>
                  <th className="py-2.5 px-2 text-right">Skor</th>
                  <th className="py-2.5 pl-2 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                {filtered.map((item) => (
                  <tr key={item.attemptId} className="hover:bg-[#FAF9F5] dark:hover:bg-[#171E1C] transition-colors">
                    <td className="py-3 pr-2 whitespace-nowrap">
                      <p className="font-mono text-xs font-bold text-[#117560] dark:text-[#5EEAD4]">
                        {item.certificateNo}
                      </p>
                      <p className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA] tabular-nums mt-0.5">
                        {item.submittedAtLabel}
                      </p>
                    </td>
                    <td className="py-3 px-2">
                      <p className="font-semibold text-[#101A17] dark:text-[#F2F7F4] leading-tight">
                        {item.userName}
                      </p>
                      <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">{item.userEmail}</p>
                    </td>
                    <td className="py-3 px-2 max-w-[240px]">
                      <p className="font-medium text-[#101A17] dark:text-[#F2F7F4] truncate">
                        {item.packageTitle}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span
                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                            item.isProctorVerified
                              ? "bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80]"
                              : "bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4]"
                          }`}
                        >
                          <IconShield aria-hidden="true" className="w-3 h-3 shrink-0" />
                          <span>{item.isProctorVerified ? "Mode Ketat" : "CAT Standar"}</span>
                        </span>
                        <span className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA] tabular-nums">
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
                        <span className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                          {" "}
                          / {item.maxTotal}
                        </span>
                      )}
                    </td>
                    <td className="py-3 pl-2 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <Link
                          href={`/sertifikat/${item.attemptId}`}
                          className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
                        >
                          Pratinjau
                        </Link>
                        <a
                          href={`/api/sertifikat/${item.attemptId}/pdf`}
                          download
                          aria-label={`Unduh PDF sertifikat ${item.userName}`}
                          className="inline-flex items-center justify-center gap-1 min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-xs font-bold transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
                        >
                          <IconDownload aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                          <span>PDF</span>
                        </a>
                        <Link
                          href={`/sertifikat/verifikasi/${item.attemptId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-[transform,border-color] duration-150 ease-out active:scale-[0.96]"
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
        </>
      )}
    </section>
  );
}
