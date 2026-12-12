"use client";

import React, { useMemo, useState } from "react";
import { IconSearch } from "@/components/Icons";

export interface AdminIpLogRow {
  ip: string;
  countryCode: string | null;
  country: string;
  city: string | null;
  userLabel: string | null;
  deviceType: string;
  lastPath: string;
  hits: number;
  lastSeenLabel: string;
}

interface AdminIpLogTableProps {
  days: number;
  topCountries: Array<[string, number]>;
  rows: AdminIpLogRow[];
}

const PAGE_SIZE = 15;

export function AdminIpLogTable({ days, topCountries, rows }: AdminIpLogTableProps) {
  const [query, setQuery] = useState("");
  const [deviceFilter, setDeviceFilter] = useState<"ALL" | "MOBILE" | "DESKTOP">("ALL");
  const [countryFilter, setCountryFilter] = useState<string>("ALL");
  const [page, setPage] = useState(1);

  const countryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of rows) {
      counts.set(r.country, (counts.get(r.country) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (deviceFilter !== "ALL" && r.deviceType !== deviceFilter) return false;
      if (countryFilter !== "ALL" && r.country !== countryFilter) return false;
      if (!q) return true;
      return `${r.ip} ${r.country} ${r.city || ""} ${r.userLabel || ""} ${r.lastPath}`
        .toLowerCase()
        .includes(q);
    });
  }, [rows, query, deviceFilter, countryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const visibleRows = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  const hasFilter = query.trim().length > 0 || deviceFilter !== "ALL" || countryFilter !== "ALL";

  function resetFilters() {
    setQuery("");
    setDeviceFilter("ALL");
    setCountryFilter("ALL");
    setPage(1);
  }

  return (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
            Log IP Pengunjung ({rows.length} IP Unik · {days} Hari Terakhir)
          </h3>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
            Audit lalu lintas berdasarkan alamat IP, negara, perangkat, akun terkait, dan rute terakhir.
          </p>
        </div>

        {topCountries.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {topCountries.map(([country, cnt]) => {
              const active = countryFilter === country;
              return (
                <button
                  key={country}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCountryFilter(active ? "ALL" : country);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1 min-h-[44px] px-3 rounded-xl border text-xs font-bold transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.96] ${
                    active
                      ? "bg-[#117560] border-[#117560] text-white dark:bg-[#5EEAD4] dark:border-[#5EEAD4] dark:text-[#0C100F]"
                      : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                  }`}
                >
                  <span>{country}</span>
                  <span className={`tabular-nums ${active ? "text-[#ECFDF5] dark:text-[#0C100F]/80" : "text-[#0F6855] dark:text-[#5EEAD4]"}`}>
                    ({cnt})
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 pt-1">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <IconSearch aria-hidden="true" className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Cari IP, path, negara, atau akun..."
              aria-label="Cari log IP pengunjung"
              className="w-full min-h-[44px] pl-9 pr-3 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] focus:border-[#117560] text-xs sm:text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#8CA098]"
            />
          </div>

          <div
            role="group"
            aria-label="Filter perangkat"
            className="inline-flex p-1 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C]"
          >
            {(["ALL", "MOBILE", "DESKTOP"] as const).map((dev) => (
              <button
                key={dev}
                type="button"
                aria-pressed={deviceFilter === dev}
                onClick={() => {
                  setDeviceFilter(dev);
                  setPage(1);
                }}
                className={`min-h-[44px] px-3 rounded-lg text-xs font-semibold transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] ${
                  deviceFilter === dev
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                    : "text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
                }`}
              >
                {dev === "ALL" ? "Semua" : dev}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter negara"
            value={countryFilter}
            onChange={(e) => {
              setCountryFilter(e.target.value);
              setPage(1);
            }}
            className="min-h-[44px] px-3 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4]"
          >
            <option value="ALL">Semua Negara ({rows.length})</option>
            {countryOptions.map(([c, cnt]) => (
              <option key={c} value={c}>
                {c} ({cnt})
              </option>
            ))}
          </select>

          {hasFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] px-3 rounded-xl text-xs font-semibold text-[#0F6855] dark:text-[#5EEAD4] hover:bg-[#EBF3EF] dark:hover:bg-[#172420] transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
            >
              Reset
            </button>
          )}
        </div>

        <p className="font-mono text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums shrink-0">
          {filtered.length === 0
            ? "0 IP cocok"
            : `${startIdx + 1}-${Math.min(startIdx + PAGE_SIZE, filtered.length)} dari ${filtered.length} IP`}
        </p>
      </div>

      {visibleRows.length === 0 ? (
        <div className="p-8 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] text-center text-sm text-[#525E59] dark:text-[#9FB2AA]">
          Tidak ada catatan IP yang sesuai dengan filter saat ini.
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-[11px] font-mono uppercase tracking-wider text-[#525E59] dark:text-[#8CA098] border-b border-[#E5E3DB] dark:border-[#25302C]">
                <tr>
                  <th className="py-2.5 pr-3">Alamat IP</th>
                  <th className="py-2.5 px-2">Lokasi</th>
                  <th className="py-2.5 px-2">Akun Terkait</th>
                  <th className="py-2.5 px-2">Perangkat</th>
                  <th className="py-2.5 px-2">Halaman Terakhir</th>
                  <th className="py-2.5 px-2 text-right">Hits</th>
                  <th className="py-2.5 pl-2 text-right">Aktif (WIB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                {visibleRows.map((row) => (
                  <tr key={row.ip} className="hover:bg-[#FAF9F5] dark:hover:bg-[#171E1C] transition-colors">
                    <td className="py-2.5 pr-3 font-mono text-xs sm:text-[13px] font-semibold tabular-nums whitespace-nowrap text-[#101A17] dark:text-[#F2F7F4]">
                      {row.ip}
                    </td>
                    <td className="py-2.5 px-2 text-xs whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {row.countryCode && (
                          <span className="px-1.5 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] font-mono text-[10px] font-extrabold">
                            {row.countryCode}
                          </span>
                        )}
                        <span className="font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                          {row.country}
                        </span>
                        {row.city && (
                          <span className="text-[#525E59] dark:text-[#9FB2AA]">({row.city})</span>
                        )}
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-xs text-[#24322D] dark:text-[#D8E2DD]">
                      {row.userLabel || (
                        <span className="text-[#525E59] dark:text-[#8CA098]">Pengunjung Tamu</span>
                      )}
                    </td>
                    <td className="py-2.5 px-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] font-mono text-[11px] font-bold text-[#3B4A45] dark:text-[#B3C3BC]">
                        {row.deviceType}
                      </span>
                    </td>
                    <td className="py-2.5 px-2 font-mono text-xs text-[#525E59] dark:text-[#9FB2AA] max-w-[220px] truncate">
                      {row.lastPath}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono font-bold tabular-nums">
                      {row.hits.toLocaleString("id-ID")}
                    </td>
                    <td className="py-2.5 pl-2 text-right font-mono text-xs tabular-nums text-[#525E59] dark:text-[#9FB2AA] whitespace-nowrap">
                      {row.lastSeenLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E5E3DB] dark:border-[#25302C]">
              <span className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                Halaman {safePage} dari {totalPages}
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
        </>
      )}
    </section>
  );
}
