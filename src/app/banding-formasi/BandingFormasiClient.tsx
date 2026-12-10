"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { InstansiLogo } from "@/components/InstansiLogo";
import { SkbStatusBadge } from "@/components/SkbBadge";
import { findInstansiSkbProfile } from "@/lib/bkn-skb-matrix-2026";
import {
  IconArrowRight,
  IconCheckCircle,
  IconClose,
  IconLink,
  IconSearch,
  IconShield,
  IconTarget,
} from "@/components/Icons";
import type { FormasiDetailItem, FormasiSummaryItem } from "@/lib/casn-formasi";

interface BandingFormasiClientProps {
  initialDetails: FormasiDetailItem[];
  initialSuggestions: FormasiSummaryItem[];
}

const MAX_COMPARE = 3;

const QUICK_KEYWORDS = [
  "Analis",
  "Pranata Komputer",
  "Auditor",
  "Perawat",
  "Guru",
  "Penjaga Tahanan",
];

function formatRupiah(val: number | null): string {
  if (!val || val <= 0) return "Belum tersedia di data BKN";
  return `Rp${Math.round(val).toLocaleString("id-ID")}`;
}

function formatSalaryRange(min: number | null, max: number | null): string {
  if (min && max && min > 0 && max > 0) {
    if (min === max) return formatRupiah(max);
    return `${formatRupiah(min)} s.d. ${formatRupiah(max)}`;
  }
  if (max && max > 0) return `Hingga ${formatRupiah(max)}`;
  if (min && min > 0) return `Mulai ${formatRupiah(min)}`;
  return "Belum tersedia di data BKN";
}

function formatAgeRange(min: number | null, max: number | null): string {
  if (min && max) return `${min} s.d. ${max} tahun`;
  if (max) return `Maksimal ${max} tahun`;
  if (min) return `Minimal ${min} tahun`;
  return "Mengikuti ketentuan umum BKN";
}

export default function BandingFormasiClient({
  initialDetails,
  initialSuggestions,
}: BandingFormasiClientProps) {
  const [selected, setSelected] = useState<FormasiDetailItem[]>(initialDetails);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [slotError, setSlotError] = useState<string | null>(null);

  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<FormasiSummaryItem[]>(initialSuggestions);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const selectedIds = useMemo(() => new Set(selected.map((s) => s.id)), [selected]);

  // Sync URL query ?ids=id1,id2,id3 without full page reload
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (selected.length > 0) {
      url.searchParams.set("ids", selected.map((s) => s.id).join(","));
    } else {
      url.searchParams.delete("ids");
    }
    window.history.replaceState({}, "", url.toString());
  }, [selected]);

  const fetchSearch = useCallback(async (q: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSearching(true);
    setSearchError(null);
    try {
      const params = new URLSearchParams({
        limit: "12",
        sort: q.trim() ? "default" : "kuota_desc",
      });
      if (q.trim()) params.set("q", q.trim());

      const res = await fetch(`/api/casn/formasi?${params.toString()}`, {
        signal: controller.signal,
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Gagal mengambil daftar formasi BKN.");
      }
      const data = await res.json();
      setSearchResults(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setSearchError(
        err instanceof Error ? err.message : "Gagal terhubung ke data formasi BKN."
      );
    } finally {
      setSearching(false);
    }
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed && initialSuggestions.length > 0) {
      setSearchResults(initialSuggestions);
      setSearchError(null);
      return;
    }
    const timer = window.setTimeout(() => {
      void fetchSearch(trimmed);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [query, initialSuggestions, fetchSearch]);

  const addFormasi = useCallback(
    async (item: FormasiSummaryItem) => {
      if (selectedIds.has(item.id)) return;
      if (selected.length >= MAX_COMPARE) {
        setSlotError("Maksimal 3 formasi dapat dibandingkan sekaligus. Hapus salah satu slot dulu.");
        return;
      }

      setSlotError(null);
      setLoadingId(item.id);
      try {
        const res = await fetch(
          `/api/casn/formasi/${encodeURIComponent(item.id)}?eventId=${encodeURIComponent(item.eventId)}`
        );
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error || "Gagal memuat detail formasi.");
        }
        const data = await res.json();
        if (!data.detail) {
          throw new Error("Detail formasi tidak tersedia.");
        }
        setSelected((prev) => {
          if (prev.some((p) => p.id === data.detail.id) || prev.length >= MAX_COMPARE) return prev;
          return [...prev, data.detail as FormasiDetailItem];
        });
      } catch (err) {
        setSlotError(err instanceof Error ? err.message : "Gagal menambahkan formasi.");
      } finally {
        setLoadingId(null);
      }
    },
    [selected.length, selectedIds]
  );

  const removeFormasi = useCallback((id: string) => {
    setSlotError(null);
    setSelected((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleLoadQuickPair = useCallback(async () => {
    const candidates = searchResults.filter((item) => !selectedIds.has(item.id)).slice(0, 2);
    if (candidates.length === 0) {
      await fetchSearch("");
      return;
    }
    for (const candidate of candidates) {
      await addFormasi(candidate);
    }
  }, [searchResults, selectedIds, addFormasi, fetchSearch]);

  const handleCopyShareLink = useCallback(async () => {
    if (typeof window === "undefined" || selected.length === 0) return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setSlotError("Tidak dapat menyalin tautan otomatis. Salin alamat langsung dari address bar.");
    }
  }, [selected.length]);

  const winners = useMemo(() => {
    if (selected.length < 2) {
      return {
        quotaId: null as string | null,
        salaryId: null as string | null,
        ratioId: null as string | null,
      };
    }

    let quotaId: string | null = null;
    let maxQuota = -1;
    let quotaTie = false;
    for (const item of selected) {
      if (item.jumlah > maxQuota) {
        maxQuota = item.jumlah;
        quotaId = item.id;
        quotaTie = false;
      } else if (item.jumlah === maxQuota) {
        quotaTie = true;
      }
    }
    if (quotaTie || maxQuota <= 0) quotaId = null;

    const withSalary = selected.filter((item) => (item.penghasilanMax ?? 0) > 0);
    let salaryId: string | null = null;
    if (withSalary.length >= 2) {
      let maxSal = -1;
      let salTie = false;
      for (const item of withSalary) {
        const val = item.penghasilanMax ?? 0;
        if (val > maxSal) {
          maxSal = val;
          salaryId = item.id;
          salTie = false;
        } else if (val === maxSal) {
          salTie = true;
        }
      }
      if (salTie) salaryId = null;
    }

    const withRatio = selected.filter(
      (item) => item.instansiPelamar && item.instansiPelamar.pelamarPerKuota > 0
    );
    let ratioId: string | null = null;
    if (withRatio.length >= 2) {
      let minRatio = Number.POSITIVE_INFINITY;
      let ratioTie = false;
      for (const item of withRatio) {
        const val = item.instansiPelamar!.pelamarPerKuota;
        if (val < minRatio) {
          minRatio = val;
          ratioId = item.id;
          ratioTie = false;
        } else if (val === minRatio) {
          ratioTie = true;
        }
      }
      if (ratioTie) ratioId = null;
    }

    return { quotaId, salaryId, ratioId };
  }, [selected]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E3DB] dark:border-[#25302C] pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F6855] dark:text-[#6EE0CC]">
            Analisis Formasi SSCASN BKN
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#101A17] dark:text-[#F2F7F4]">
            Banding Formasi Head-to-Head
          </h1>
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
            Bandingkan hingga 3 formasi riil SSCASN BKN berdampingan: kuota, rentang penghasilan,
            batas usia, syarat STR, keketatan instansi, dan kualifikasi pendidikan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/formasi"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-xs font-bold text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors"
          >
            Buka Direktori Formasi
            <IconArrowRight className="w-3.5 h-3.5" />
          </Link>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold hover:bg-[#0D5D4C] dark:hover:bg-[#7AF0DE] transition-colors"
            >
              {copiedLink ? (
                <>
                  <IconCheckCircle className="w-4 h-4" />
                  Link Disalin
                </>
              ) : (
                <>
                  <IconLink className="w-4 h-4" />
                  Salin Link Perbandingan
                </>
              )}
            </button>
          )}
        </div>
      </header>

      <section aria-label="Slot formasi yang dibandingkan" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Slot Perbandingan ({selected.length}/{MAX_COMPARE})
          </h2>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelected([]);
                setSlotError(null);
              }}
              className="min-h-[44px] px-3 rounded-lg text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4] underline"
            >
              Kosongkan semua slot
            </button>
          )}
        </div>

        {slotError && (
          <div
            role="alert"
            className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-semibold text-rose-800 dark:text-rose-200"
          >
            {slotError}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {Array.from({ length: MAX_COMPARE }).map((_, idx) => {
            const item = selected[idx];
            if (!item) {
              return (
                <div
                  key={`empty-slot-${idx}`}
                  className="rounded-2xl border border-dashed border-[#7B8C84]/60 dark:border-[#62786F]/60 bg-[#FAF9F5] dark:bg-[#0C100F] p-4 flex flex-col justify-center min-h-[104px]"
                >
                  <p className="text-xs font-extrabold text-[#3B4A45] dark:text-[#9FB2AA]">
                    Slot Formasi {idx + 1} Kosong
                  </p>
                  <p className="text-xs text-[#525E59] dark:text-[#869B93] mt-1">
                    Cari jabatan atau instansi di bawah, lalu klik Tambah ke Banding.
                  </p>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#CADED5] dark:border-[#28443C] bg-[#EBF3EF]/60 dark:bg-[#172420]/70 p-4 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <InstansiLogo name={item.instansi} size="sm" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#0F6855] dark:text-[#6EE0CC] truncate">
                      Slot {idx + 1} · {item.jenisFormasi}
                    </p>
                    <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug line-clamp-2 mt-0.5">
                      {item.namaJabatan}
                    </p>
                    <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] truncate mt-0.5">
                      {item.instansi}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFormasi(item.id)}
                  aria-label={`Hapus ${item.namaJabatan} di ${item.instansi} dari perbandingan`}
                  className="shrink-0 w-9 h-9 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-rose-400 hover:text-rose-700 dark:hover:text-rose-300 flex items-center justify-center transition-colors"
                >
                  <IconClose className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Comparison Matrix (when >= 1 selected) */}
      {selected.length === 0 ? (
        <section className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-6 sm:p-8 text-center space-y-3">
          <div className="w-11 h-11 mx-auto rounded-xl bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] flex items-center justify-center">
            <IconTarget className="w-5 h-5" />
          </div>
          <h2 className="font-editorial text-xl font-semibold text-[#101A17] dark:text-[#F2F7F4]">
            Belum ada formasi yang dipilih
          </h2>
          <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA] max-w-lg mx-auto">
            Pilih minimal 2 formasi dari pencarian data BKN di bawah untuk melihat perbandingan
            kuota, penghasilan, batas usia, serta keketatan pelamar secara berdampingan.
          </p>
          {searchResults.length >= 2 && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => void handleLoadQuickPair()}
                disabled={loadingId !== null}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-sm font-bold hover:bg-[#0D5D4C] dark:hover:bg-[#7AF0DE] disabled:opacity-60 transition-colors"
              >
                Bandingkan 2 Formasi Kuota Terbesar Sekarang
                <IconArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>
      ) : (
        <section aria-label="Hasil perbandingan formasi" className="space-y-4">
          {selected.length === 1 && (
            <div className="rounded-xl border border-[#CADED5] dark:border-[#28443C] bg-[#EBF3EF] dark:bg-[#172420] px-4 py-3 text-xs font-semibold text-[#101A17] dark:text-[#D8E2DD]">
              Tambahkan 1 atau 2 formasi lagi di bawah untuk mengaktifkan sorotan keunggulan kuota,
              penghasilan, dan rasio keketatan head-to-head.
            </div>
          )}

          {/* Desktop Comparison Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F]">
                  <th scope="col" className="w-52 p-4 text-xs font-extrabold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA] align-top">
                    Aspek Pembanding
                  </th>
                  {selected.map((item) => (
                    <th key={item.id} scope="col" className="p-4 align-top border-l border-[#E5E3DB] dark:border-[#25302C]">
                      <div className="flex items-start gap-3">
                        <InstansiLogo name={item.instansi} size="sm" />
                        <div className="min-w-0">
                          <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                            {item.namaJabatan}
                          </p>
                          <p className="text-xs font-medium text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
                            {item.instansi}
                          </p>
                          <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#869B93] mt-1">
                            {item.jenisPengadaan} · {item.jenisFormasi}
                          </p>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C] text-sm">
                <tr>
                  <th scope="row" className="p-4 text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] bg-[#FAF9F5]/60 dark:bg-[#0C100F]/40">
                    Kuota Kebutuhan
                  </th>
                  {selected.map((item) => {
                    const isBest = winners.quotaId === item.id;
                    return (
                      <td
                        key={item.id}
                        className={`p-4 border-l border-[#E5E3DB] dark:border-[#25302C] tabular-nums ${
                          isBest ? "bg-[#EBF3EF]/55 dark:bg-[#172420]/55" : ""
                        }`}
                      >
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                            {item.jumlah.toLocaleString("id-ID")} formasi
                          </span>
                          {isBest && (
                            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]">
                              Kuota Terbanyak
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] bg-[#FAF9F5]/60 dark:bg-[#0C100F]/40">
                    Rentang Penghasilan (Data BKN)
                  </th>
                  {selected.map((item) => {
                    const isBest = winners.salaryId === item.id;
                    return (
                      <td
                        key={item.id}
                        className={`p-4 border-l border-[#E5E3DB] dark:border-[#25302C] tabular-nums ${
                          isBest ? "bg-[#EBF3EF]/55 dark:bg-[#172420]/55" : ""
                        }`}
                      >
                        <p className="font-bold text-[#101A17] dark:text-[#F2F7F4]">
                          {formatSalaryRange(item.penghasilanMin, item.penghasilanMax)}
                        </p>
                        {isBest && (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]">
                            Batas Atas Tertinggi
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] bg-[#FAF9F5]/60 dark:bg-[#0C100F]/40">
                    Statistik Pelamar Instansi (BKN)
                  </th>
                  {selected.map((item) => {
                    const snap = item.instansiPelamar;
                    const isBest = winners.ratioId === item.id;
                    return (
                      <td
                        key={item.id}
                        className={`p-4 border-l border-[#E5E3DB] dark:border-[#25302C] tabular-nums ${
                          isBest ? "bg-[#EBF3EF]/55 dark:bg-[#172420]/55" : ""
                        }`}
                      >
                        {snap ? (
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                                1 : {snap.pelamarPerKuota.toFixed(1)} pelamar/kuota
                              </span>
                              {isBest && (
                                <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]">
                                  Rasio Lebih Longgar
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
                              Pelamar instansi: {snap.pelamar.toLocaleString("id-ID")} · Submit:{" "}
                              {snap.submit.toLocaleString("id-ID")} ({snap.submitPct}%)
                            </p>
                            <p className="text-[11px] text-[#525E59] dark:text-[#869B93]">
                              Snapshot BKN per {snap.asOf}
                            </p>
                          </div>
                        ) : (
                          <p className="text-xs text-[#525E59] dark:text-[#869B93]">
                            Data pelamar instansi belum tersedia di infografis BKN
                          </p>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] bg-[#FAF9F5]/60 dark:bg-[#0C100F]/40">
                    Skema SKB 2026 &amp; Status Menggugurkan
                  </th>
                  {selected.map((item) => {
                    const skb = findInstansiSkbProfile(item.instansi, item.eventId);
                    return (
                      <td key={item.id} className="p-4 border-l border-[#E5E3DB] dark:border-[#25302C] space-y-1.5">
                        {skb ? (
                          <>
                            <SkbStatusBadge instansi={item.instansi} eventId={item.eventId} variant="detailed" />
                            <p className="text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                              {skb.headline}
                            </p>
                            <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                              {skb.disqualifyingSummary}
                            </p>
                          </>
                        ) : (
                          <p className="text-xs text-[#525E59] dark:text-[#869B93]">
                            Cek lampiran pengumuman resmi instansi
                          </p>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] bg-[#FAF9F5]/60 dark:bg-[#0C100F]/40">
                    Batas Usia &amp; Ketentuan Khusus
                  </th>
                  {selected.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#E5E3DB] dark:border-[#25302C] space-y-1.5">
                      <p className="font-semibold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
                        {formatAgeRange(item.usiaMin, item.usiaMax)}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#F3F2EC] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD]">
                          {item.isButuhStr ? "Wajib STR" : "Tidak wajib STR"}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#F3F2EC] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD]">
                          {item.isDisabilitas ? "Dapat dilamar disabilitas" : "Bukan jalur disabilitas"}
                        </span>
                      </div>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] bg-[#FAF9F5]/60 dark:bg-[#0C100F]/40 align-top">
                    Kualifikasi Pendidikan
                  </th>
                  {selected.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#E5E3DB] dark:border-[#25302C] align-top">
                      {item.pendidikanList.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {item.pendidikanList.slice(0, 6).map((pend) => (
                            <span
                              key={pend}
                              className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD]"
                            >
                              {pend}
                            </span>
                          ))}
                          {item.pendidikanList.length > 6 && (
                            <span className="text-[11px] font-bold text-[#0F6855] dark:text-[#6EE0CC] self-center">
                              +{item.pendidikanList.length - 6} jurusan lain
                            </span>
                          )}
                        </div>
                      ) : (
                        <p className="text-xs text-[#525E59] dark:text-[#869B93]">
                          {item.groupPendidikan || "Belum tersedia di data BKN"}
                        </p>
                      )}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] bg-[#FAF9F5]/60 dark:bg-[#0C100F]/40 align-top">
                    Unit / Lokasi Penempatan
                  </th>
                  {selected.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#E5E3DB] dark:border-[#25302C] align-top text-xs text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
                      {item.lokasiFormasi || "Belum tersedia di data BKN"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] bg-[#FAF9F5]/60 dark:bg-[#0C100F]/40 align-top">
                    Dokumen Persyaratan BKN
                  </th>
                  {selected.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#E5E3DB] dark:border-[#25302C] align-top">
                      {item.persyaratan.length > 0 ? (
                        <ul className="space-y-1 text-xs text-[#24322D] dark:text-[#D8E2DD]">
                          {item.persyaratan.slice(0, 4).map((req) => (
                            <li key={req.id} className="flex items-start gap-1.5">
                              <IconShield className="w-3.5 h-3.5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0 mt-0.5" />
                              <span>{req.nama}</span>
                            </li>
                          ))}
                          {item.persyaratan.length > 4 && (
                            <li className="text-[11px] font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                              +{item.persyaratan.length - 4} persyaratan lainnya
                            </li>
                          )}
                        </ul>
                      ) : (
                        <p className="text-xs text-[#525E59] dark:text-[#869B93]">
                          Mengacu pengumuman instansi terkait
                        </p>
                      )}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] bg-[#FAF9F5]/60 dark:bg-[#0C100F]/40">
                    Langkah Persiapan
                  </th>
                  {selected.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#E5E3DB] dark:border-[#25302C]">
                      <div className="flex flex-wrap gap-2">
                        {item.recommendedSkbSlug ? (
                          <Link
                            href={`/tryouts/skb`}
                            className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-lg bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold hover:bg-[#0D5D4C] transition-colors"
                          >
                            Latihan SKB ({item.recommendedSkbLabel || "Terkait"})
                          </Link>
                        ) : (
                          <Link
                            href="/diagnostik"
                            className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-lg bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold hover:bg-[#0D5D4C] transition-colors"
                          >
                            Cek Kesiapan SKD
                          </Link>
                        )}
                        <Link
                          href="/gaji-pns"
                          className="inline-flex items-center min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560] transition-colors"
                        >
                          Simulasi Gaji PNS
                        </Link>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (Zero horizontal overflow at 375px) */}
          <div className="md:hidden space-y-4">
            {selected.map((item, idx) => {
              const snap = item.instansiPelamar;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-4 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <InstansiLogo name={item.instansi} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                        Formasi {idx + 1} · {item.jenisFormasi}
                      </p>
                      <h3 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                        {item.namaJabatan}
                      </h3>
                      <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
                        {item.instansi}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3">
                      <p className="text-[11px] font-bold text-[#525E59] dark:text-[#9FB2AA]">
                        Kuota Kebutuhan
                      </p>
                      <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-0.5 tabular-nums">
                        {item.jumlah.toLocaleString("id-ID")} formasi
                      </p>
                      {winners.quotaId === item.id && (
                        <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-[10px] font-bold">
                          Terbanyak
                        </span>
                      )}
                    </div>

                    <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3">
                      <p className="text-[11px] font-bold text-[#525E59] dark:text-[#9FB2AA]">
                        Batas Usia
                      </p>
                      <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] mt-0.5 tabular-nums">
                        {formatAgeRange(item.usiaMin, item.usiaMax)}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex flex-col gap-0.5 border-t border-[#E5E3DB] dark:border-[#25302C] pt-2.5">
                      <span className="font-bold text-[#525E59] dark:text-[#9FB2AA]">
                        Rentang Penghasilan (Data BKN)
                      </span>
                      <span className="font-bold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
                        {formatSalaryRange(item.penghasilanMin, item.penghasilanMax)}
                      </span>
                    </div>

                    <div className="flex flex-col gap-0.5 border-t border-[#E5E3DB] dark:border-[#25302C] pt-2.5">
                      <span className="font-bold text-[#525E59] dark:text-[#9FB2AA]">
                        Statistik Pelamar Instansi (BKN)
                      </span>
                      {snap ? (
                        <span className="text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
                          1 : {snap.pelamarPerKuota.toFixed(1)} pelamar/kuota ({snap.pelamar.toLocaleString("id-ID")} pelamar, {snap.submitPct}% submit)
                        </span>
                      ) : (
                        <span className="text-[#525E59] dark:text-[#869B93]">
                          Data pelamar instansi belum tersedia
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1 border-t border-[#E5E3DB] dark:border-[#25302C] pt-2.5">
                      <span className="font-bold text-[#525E59] dark:text-[#9FB2AA]">
                        Skema SKB 2026 &amp; Status Menggugurkan
                      </span>
                      {(() => {
                        const skb = findInstansiSkbProfile(item.instansi, item.eventId);
                        if (!skb) {
                          return (
                            <span className="text-[#525E59] dark:text-[#869B93]">
                              Cek lampiran pengumuman resmi instansi
                            </span>
                          );
                        }
                        return (
                          <div className="space-y-1">
                            <div>
                              <SkbStatusBadge instansi={item.instansi} eventId={item.eventId} variant="detailed" />
                            </div>
                            <p className="text-[#101A17] dark:text-[#F2F7F4] font-semibold leading-snug">
                              {skb.disqualifyingSummary}
                            </p>
                          </div>
                        );
                      })()}
                    </div>

                    <div className="flex flex-col gap-0.5 border-t border-[#E5E3DB] dark:border-[#25302C] pt-2.5">
                      <span className="font-bold text-[#525E59] dark:text-[#9FB2AA]">
                        Lokasi Penempatan
                      </span>
                      <span className="text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
                        {item.lokasiFormasi || "Belum tersedia di data BKN"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <Link
                      href={item.recommendedSkbSlug ? "/tryouts/skb" : "/diagnostik"}
                      className="flex-1 min-h-[44px] px-3 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold flex items-center justify-center text-center"
                    >
                      {item.recommendedSkbSlug ? "Latihan SKB Terkait" : "Cek Kesiapan SKD"}
                    </Link>
                    <Link
                      href="/gaji-pns"
                      className="min-h-[44px] px-3 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold text-[#24322D] dark:text-[#D8E2DD] flex items-center justify-center"
                    >
                      Simulasi Gaji
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      <section
        aria-label="Cari formasi untuk ditambahkan"
        className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="flex-1 space-y-1.5">
            <label
              htmlFor="banding-search"
              className="block text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]"
            >
              Cari &amp; Tambahkan Formasi BKN ke Slot Perbandingan
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#525E59] dark:text-[#9FB2AA]">
                <IconSearch className="w-4 h-4" />
              </span>
              <input
                id="banding-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik jabatan, instansi, lokasi, atau jurusan (misal: Analis Kebijakan, Kemenkeu, S-1 Akuntansi)"
                className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#869B93] focus:outline-none focus:ring-2 focus:ring-[#117560] dark:focus:ring-[#5EEAD4]"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] mr-1">
            Cari cepat:
          </span>
          {QUICK_KEYWORDS.map((kw) => (
            <button
              key={kw}
              type="button"
              onClick={() => setQuery(kw)}
              className={`min-h-[44px] px-3 rounded-lg text-xs font-bold border transition-colors ${
                query.toLowerCase() === kw.toLowerCase()
                  ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                  : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560]"
              }`}
            >
              {kw}
            </button>
          ))}
        </div>

        {searching ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3" aria-busy="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={`skel-${i}`}
                className="h-32 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] motion-safe:animate-pulse"
              />
            ))}
          </div>
        ) : searchError ? (
          <div className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-semibold text-rose-800 dark:text-rose-200">{searchError}</p>
            <button
              type="button"
              onClick={() => void fetchSearch(query)}
              className="min-h-[44px] px-4 rounded-lg bg-rose-700 text-white text-xs font-bold shrink-0"
            >
              Muat Ulang Data BKN
            </button>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] p-6 text-center space-y-2">
            <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Tidak ada formasi yang cocok dengan kata kunci tersebut.
            </p>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
              Coba kata kunci jabatan lebih umum seperti Analis, Auditor, Guru, atau nama kementerian.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {searchResults.map((item) => {
              const alreadyAdded = selectedIds.has(item.id);
              const isBusy = loadingId === item.id;
              const isFull = selected.length >= MAX_COMPARE && !alreadyAdded;

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start gap-2.5">
                      <InstansiLogo name={item.instansi} size="xs" />
                      <p className="text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA] line-clamp-2 leading-snug">
                        {item.instansi}
                      </p>
                    </div>
                    <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug line-clamp-2">
                      {item.namaJabatan}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold tabular-nums">
                      <span className="px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC]">
                        Kuota {item.jumlah.toLocaleString("id-ID")}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD]">
                        {item.jenisFormasi}
                      </span>
                    </div>
                    <p className="text-xs text-[#525E59] dark:text-[#869B93] line-clamp-1">
                      {item.lokasiFormasi}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={alreadyAdded || isBusy || isFull}
                    onClick={() => void addFormasi(item)}
                    className={`w-full min-h-[44px] px-3 rounded-lg text-xs font-bold transition-colors ${
                      alreadyAdded
                        ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] border border-[#CADED5] dark:border-[#28443C]"
                        : isFull
                          ? "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#869B93] cursor-not-allowed"
                          : "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] hover:bg-[#0D5D4C] dark:hover:bg-[#7AF0DE]"
                    }`}
                  >
                    {alreadyAdded
                      ? "Sudah di Slot Banding"
                      : isBusy
                        ? "Memuat Detail BKN..."
                        : isFull
                          ? "Slot Penuh (Maks. 3)"
                          : "+ Tambah ke Banding"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
