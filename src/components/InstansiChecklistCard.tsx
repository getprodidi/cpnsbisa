"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { InstansiChecklistItem } from "@/lib/instansi-checklist-2026";

interface InstansiChecklistCardProps {
  slug: string;
  shortName: string;
  canonicalName: string;
  items: InstansiChecklistItem[];
}

export function InstansiChecklistCard({
  slug,
  shortName,
  canonicalName,
  items,
}: InstansiChecklistCardProps) {
  const storageKey = `cpnsbisa_instansi_checklist_v1:${slug}`;
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean>;
        if (parsed && typeof parsed === "object") {
          setCheckedMap(parsed);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, [storageKey]);

  function toggleItem(id: string) {
    setCheckedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  function resetAll() {
    setCheckedMap({});
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // ignore storage errors
    }
  }

  const doneCount = items.filter((item) => Boolean(checkedMap[item.id])).length;
  const pct = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;

  return (
    <section
      aria-labelledby="checklist-instansi-heading"
      className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
            Checklist Anti-TMS Khusus {shortName}
          </p>
          <h2
            id="checklist-instansi-heading"
            className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]"
          >
            Verifikasi Berkas Sebelum Klik Akhiri Pendaftaran
          </h2>
          <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            Centang tiap poin untuk memastikan berkas {shortName} aman dari risiko TMS. Progres otomatis tersimpan di browser perangkatmu.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right tabular-nums">
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Kesiapan</p>
            <p className="text-lg font-extrabold text-[#0F6855] dark:text-[#6EE0CC]">
              {hydrated ? `${doneCount}/${items.length}` : `0/${items.length}`} ({hydrated ? pct : 0}%)
            </p>
          </div>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl border border-[#DDDAD0] dark:border-[#25302C] text-xs font-semibold text-[#3B4A45] dark:text-[#B3C3BC] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] transition-colors"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div
        role="progressbar"
        aria-valuenow={hydrated ? pct : 0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progres kesiapan berkas ${shortName}`}
        className="w-full h-2.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden"
      >
        <div
          className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4] transition-[width] duration-200 ease-out"
          style={{ width: `${hydrated ? pct : 0}%` }}
        />
      </div>

      {/* Checklist Rows */}
      <div className="space-y-2.5">
        {items.map((item) => {
          const checked = Boolean(checkedMap[item.id]);
          const tagCls =
            item.riskTag === "Kritis TMS"
              ? "bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-900/60"
              : item.riskTag === "Syarat Khusus"
                ? "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-900/60"
                : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] border-[#C6DED4] dark:border-[#28443C]";

          return (
            <div
              key={item.id}
              className={`rounded-xl border p-3.5 sm:p-4 transition-colors ${
                checked
                  ? "bg-[#EBF3EF]/60 dark:bg-[#15221E] border-[#B6D5C8] dark:border-[#2B4E44]"
                  : "bg-[#FAF9F5] dark:bg-[#0F1513] border-[#E5E3DB] dark:border-[#25302C]"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <label className="flex items-start gap-3 cursor-pointer flex-1 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(item.id)}
                    className="mt-0.5 w-5 h-5 rounded border-[#7B8C84] text-[#117560] focus:ring-[#117560] shrink-0"
                  />
                  <span className="space-y-1 min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm font-bold leading-snug ${
                          checked
                            ? "line-through text-[#525E59] dark:text-[#8CA098]"
                            : "text-[#101A17] dark:text-[#F2F7F4]"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-bold ${tagCls}`}>
                        {item.riskTag}
                      </span>
                    </span>
                    <span className="block text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                      {item.detail}
                    </span>
                  </span>
                </label>

                {item.toolHref && item.toolLabel && (
                  <Link
                    href={item.toolHref}
                    className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[38px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] transition-colors shrink-0 self-start"
                  >
                    {item.toolLabel}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Quick Action Strip */}
      <div className="pt-2 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
          {doneCount === items.length && items.length > 0
            ? `Seluruh poin berkas ${shortName} sudah kamu centang. Lanjutkan uji skor kesiapan di Cek Risiko TMS 60 Detik.`
            : `Belum yakin berkas ${shortName} aman? Jalankan audit cepat 10 titik rawan TMS gratis tanpa login.`}
        </p>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/cek-tms"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors"
          >
            Uji Risiko TMS 60 Detik
          </Link>
          <Link
            href={`/generator-surat?instansi=${encodeURIComponent(canonicalName)}`}
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
          >
            Buat Surat {shortName}
          </Link>
        </div>
      </div>
    </section>
  );
}
