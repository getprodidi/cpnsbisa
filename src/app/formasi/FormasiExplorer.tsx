"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { InstansiLogo } from "@/components/InstansiLogo";
import { IconBook } from "@/components/Icons";
import {
  BknPelamarBoard,
  getTightnessBadge,
  type BknPelamarBoardRow,
} from "@/components/BknPelamarBoard";
import { BKN_PELAMAR_2026_SHORT_AS_OF } from "@/lib/bkn-pelamar-2026";
import { CHECKLIST_STORAGE_KEY, type ChecklistItem } from "@/app/checklist/ChecklistClient";
import type {
  CasnEvent,
  EventFacets,
  FormasiDetailItem,
  FormasiSummaryItem,
  InstansiFacet,
} from "@/lib/casn-formasi";

interface FormasiExplorerProps {
  initialEvents: CasnEvent[];
  initialEventId: string;
  initialInstansi?: string;
  initialItems: FormasiSummaryItem[];
  initialTotal: number;
  initialTotalKebutuhan: number;
  initialHasMore: boolean;
  initialFacets: EventFacets;
  initialDetail: FormasiDetailItem | null;
  isLoggedIn: boolean;
}

const BOOKMARK_STORAGE_KEY = "cpnsbisa_saved_formasi_v1";

function formatRupiah(val: number | null): string {
  if (!val || val <= 0) return "";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(val);
}

function formatSalaryRange(min: number | null, max: number | null): string {
  if (min && max && min !== max) {
    return `${formatRupiah(min)} - ${formatRupiah(max)}`;
  }
  if (max && max > 0) return formatRupiah(max);
  if (min && min > 0) return formatRupiah(min);
  return "Sesuai ketentuan instansi";
}

function formatSalaryShort(min: number | null, max: number | null): string | null {
  const ref = max || min;
  if (!ref || ref <= 0) return null;
  if (min && max && min !== max) {
    return `Rp ${(min / 1_000_000).toFixed(1)} - ${(max / 1_000_000).toFixed(1)} jt`;
  }
  return `Rp ${(ref / 1_000_000).toFixed(1)} jt`;
}

function formatNumber(n: number): string {
  return new Intl.NumberFormat("id-ID").format(n);
}

function formatRatio(n: number): string {
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(n);
}

interface AsyncComboboxProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  eventId: string;
  field: "jabatan" | "lokasi" | "pendidikan";
  countHint?: number;
}

function AsyncCombobox({
  label,
  placeholder,
  value,
  onChange,
  eventId,
  field,
  countHint,
}: AsyncComboboxProps) {
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    if (!open) return;
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/casn/suggest?eventId=${encodeURIComponent(eventId)}&field=${field}&q=${encodeURIComponent(value)}`,
          { signal: ctrl.signal }
        );
        if (res.ok) {
          const data = (await res.json()) as { suggestions?: string[] };
          setSuggestions(data.suggestions ?? []);
        }
      } catch {
        // Ignore abort errors
      } finally {
        setLoading(false);
      }
    }, 150);

    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [open, value, eventId, field]);

  return (
    <div ref={wrapRef} className="relative">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-bold text-[#2d423c] dark:text-[#C3D2C8]">{label}</label>
        {typeof countHint === "number" && countHint > 0 && (
          <span className="text-[11px] text-[#536B64] dark:text-[#95ADA5] tabular-nums">
            {formatNumber(countHint)} opsi
          </span>
        )}
      </div>
      <div className="relative">
        <input
          type="text"
          value={value}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape" || e.key === "Enter") {
              setOpen(false);
            }
          }}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          placeholder={placeholder}
          className="w-full min-h-[44px] pl-3.5 pr-9 rounded-xl bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#2d423c] text-sm text-[#0d1f1b] dark:text-white placeholder:text-[#95ADA5] focus:outline-none focus:ring-2 focus:ring-[#117560] dark:focus:ring-[#5EEAD4]"
        />
        {value ? (
          <button
            type="button"
            onClick={() => {
              onChange("");
              setOpen(false);
            }}
            aria-label={`Hapus filter ${label}`}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 flex items-center justify-center text-xs font-bold"
          >
            ✕
          </button>
        ) : (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"
          >
            ▾
          </span>
        )}
      </div>

      {open && (
        <div className="absolute z-40 mt-1.5 w-full max-h-64 overflow-y-auto rounded-2xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#2d423c] shadow-xl py-1.5">
          {loading ? (
            <p className="px-3.5 py-2.5 text-xs text-slate-500 dark:text-slate-400">
              Mencari opsi...
            </p>
          ) : suggestions.length === 0 ? (
            <p className="px-3.5 py-2.5 text-xs text-slate-500 dark:text-slate-400">
              Tidak ada saran cocok. Tetap bisa klik Cari untuk pencarian bebas.
            </p>
          ) : (
            suggestions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className="w-full text-left px-3.5 py-2 text-xs sm:text-sm text-[#182723] dark:text-[#DDE6E0] hover:bg-[#E6F4F0] dark:hover:bg-[#182723] transition-colors truncate"
                title={opt}
              >
                {opt}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export function FormasiExplorer({
  initialEvents,
  initialEventId,
  initialInstansi = "",
  initialItems,
  initialTotal,
  initialTotalKebutuhan,
  initialHasMore,
  initialFacets,
  initialDetail,
  isLoggedIn,
}: FormasiExplorerProps) {
  const [events] = useState<CasnEvent[]>(initialEvents);
  const [eventId, setEventId] = useState(initialEventId);
  const [facets, setFacets] = useState<EventFacets>(initialFacets);

  // Draft filter inputs
  const [instansi, setInstansi] = useState(initialInstansi);
  const [jabatan, setJabatan] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [jenisFormasi, setJenisFormasi] = useState("");
  const [pendidikan, setPendidikan] = useState("");
  const [sort, setSort] = useState("default");
  const [onlySaved, setOnlySaved] = useState(false);

  // Applied filter summary for pills
  const [appliedFilters, setAppliedFilters] = useState({
    instansi: initialInstansi,
    jabatan: "",
    lokasi: "",
    jenisFormasi: "",
    pendidikan: "",
  });

  // List state
  const [items, setItems] = useState<FormasiSummaryItem[]>(initialItems);
  const [total, setTotal] = useState(initialTotal);
  const [totalKebutuhan, setTotalKebutuhan] = useState(initialTotalKebutuhan);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loadingList, setLoadingList] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  // Detail state
  const [selectedId, setSelectedId] = useState<string | null>(initialDetail?.id ?? null);
  const [detail, setDetail] = useState<FormasiDetailItem | null>(initialDetail);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  // Bookmarks in localStorage
  const [savedIds, setSavedIds] = useState<string[]>([]);

  // Side-by-side compare state (max 3 formasi)
  const [compareItems, setCompareItems] = useState<
    Array<{ id: string; eventId: string; namaJabatan: string; instansi: string }>
  >([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareDetails, setCompareDetails] = useState<FormasiDetailItem[]>([]);
  const [loadingCompare, setLoadingCompare] = useState(false);

  const router = useRouter();
  const carouselRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const instansiFacetMap = useMemo(() => {
    const map = new Map<string, InstansiFacet>();
    for (const f of facets.instansi) {
      map.set(f.name, f);
    }
    return map;
  }, [facets.instansi]);

  const pelamarBoardRows = useMemo<BknPelamarBoardRow[]>(() => {
    return facets.instansi
      .filter(
        (f): f is InstansiFacet & {
          bknLabel: string;
          pelamar: number;
          submit: number;
          submitPct: number;
          pelamarRank: number;
          pelamarPerKuota: number;
          submitPerKuota: number;
        } =>
          typeof f.pelamar === "number" &&
          typeof f.submit === "number" &&
          typeof f.pelamarRank === "number" &&
          typeof f.pelamarPerKuota === "number" &&
          typeof f.submitPerKuota === "number"
      )
      .map((f) => ({
        rank: f.pelamarRank,
        name: f.name,
        bknLabel: f.bknLabel,
        formasiCount: f.count,
        kebutuhan: f.kebutuhan,
        pelamar: f.pelamar,
        submit: f.submit,
        submitPct: f.submitPct,
        pelamarPerKuota: f.pelamarPerKuota,
        submitPerKuota: f.submitPerKuota,
      }))
      .sort((a, b) => a.rank - b.rank);
  }, [facets.instansi]);

  const selectedInstansiFacet = appliedFilters.instansi
    ? instansiFacetMap.get(appliedFilters.instansi) ?? null
    : null;

  const toggleCompare = useCallback(
    (item: { id: string; eventId: string; namaJabatan: string; instansi: string }, e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      setCompareItems((prev) => {
        if (prev.some((x) => x.id === item.id)) {
          return prev.filter((x) => x.id !== item.id);
        }
        if (prev.length >= 3) return prev;
        return [...prev, item];
      });
    },
    []
  );

  const openCompareModal = useCallback(async () => {
    if (compareItems.length < 2) return;
    setCompareOpen(true);
    setLoadingCompare(true);
    try {
      const results = await Promise.all(
        compareItems.map(async (ci) => {
          const res = await fetch(
            `/api/casn/formasi/${encodeURIComponent(ci.id)}?eventId=${encodeURIComponent(ci.eventId)}`
          );
          if (!res.ok) return null;
          const d = (await res.json()) as { detail?: FormasiDetailItem };
          return d.detail ?? null;
        })
      );
      setCompareDetails(results.filter((x): x is FormasiDetailItem => x !== null));
    } catch {
      setCompareDetails([]);
    } finally {
      setLoadingCompare(false);
    }
  }, [compareItems]);

  const handleImportChecklist = useCallback(
    (target: FormasiDetailItem) => {
      try {
        const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
        let existingItems: ChecklistItem[] = [];
        if (raw) {
          const parsed = JSON.parse(raw) as { items?: ChecklistItem[] };
          if (Array.isArray(parsed.items)) {
            existingItems = parsed.items.filter((it) => it.group !== "imported");
          }
        }
        const imported: ChecklistItem[] = target.persyaratan.map((p, idx) => ({
          id: `imp-${target.id}-${idx}`,
          label: p.nama,
          mandatory: p.mandatory === 1,
          checked: false,
          group: "imported",
        }));
        localStorage.setItem(
          CHECKLIST_STORAGE_KEY,
          JSON.stringify({
            items: [...imported, ...existingItems],
            importedMeta: {
              formasiId: target.id,
              namaJabatan: target.namaJabatan,
              instansi: target.instansi,
              importedAt: new Date().toISOString(),
            },
          })
        );
      } catch {
        // ignore storage errors
      }
      router.push("/checklist?imported=1");
    },
    [router]
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKMARK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedIds(parsed.filter((s) => typeof s === "string"));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleSave = useCallback((id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const fetchDetail = useCallback(async (targetEventId: string, id: string, openMobile: boolean) => {
    setSelectedId(id);
    if (openMobile) setMobileDetailOpen(true);
    setLoadingDetail(true);
    try {
      const res = await fetch(
        `/api/casn/formasi/${encodeURIComponent(id)}?eventId=${encodeURIComponent(targetEventId)}`
      );
      if (res.ok) {
        const data = (await res.json()) as { detail: FormasiDetailItem };
        setDetail(data.detail);
      }
    } catch {
      // Keep previous or null
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  const fetchList = useCallback(
    async (opts: {
      targetEventId: string;
      instansiVal: string;
      jabatanVal: string;
      lokasiVal: string;
      jenisFormasiVal: string;
      pendidikanVal: string;
      sortVal: string;
      savedMode: boolean;
      savedList: string[];
      targetPage: number;
      append: boolean;
      includeFacets?: boolean;
    }) => {
      if (opts.append) {
        setLoadingMore(true);
      } else {
        setLoadingList(true);
        setListError(null);
      }

      try {
        if (opts.savedMode && opts.savedList.length === 0) {
          setItems([]);
          setTotal(0);
          setTotalKebutuhan(0);
          setHasMore(false);
          setPage(1);
          setLoadingList(false);
          setLoadingMore(false);
          return;
        }

        const qs = new URLSearchParams();
        qs.set("eventId", opts.targetEventId);
        qs.set("page", String(opts.targetPage));
        qs.set("limit", "20");
        qs.set("sort", opts.sortVal);
        if (opts.instansiVal) qs.set("instansi", opts.instansiVal);
        if (opts.jabatanVal) qs.set("jabatan", opts.jabatanVal);
        if (opts.lokasiVal) qs.set("lokasi", opts.lokasiVal);
        if (opts.jenisFormasiVal) qs.set("jenisFormasi", opts.jenisFormasiVal);
        if (opts.pendidikanVal) qs.set("pendidikan", opts.pendidikanVal);
        if (opts.savedMode) qs.set("ids", opts.savedList.join(","));
        if (opts.includeFacets) qs.set("includeFacets", "1");

        const res = await fetch(`/api/casn/formasi?${qs.toString()}`);
        if (!res.ok) throw new Error("Gagal memuat daftar formasi.");
        const data = (await res.json()) as {
          items: FormasiSummaryItem[];
          total: number;
          totalKebutuhan: number;
          hasMore: boolean;
          page: number;
          facets?: EventFacets;
        };

        if (data.facets) {
          setFacets(data.facets);
        }

        setItems((prev) => (opts.append ? [...prev, ...data.items] : data.items));
        setTotal(data.total);
        setTotalKebutuhan(data.totalKebutuhan);
        setHasMore(data.hasMore);
        setPage(data.page);

        setAppliedFilters({
          instansi: opts.instansiVal,
          jabatan: opts.jabatanVal,
          lokasi: opts.lokasiVal,
          jenisFormasi: opts.jenisFormasiVal,
          pendidikan: opts.pendidikanVal,
        });

        // Auto-select first result on desktop when starting a fresh query
        if (!opts.append && data.items.length > 0) {
          fetchDetail(opts.targetEventId, data.items[0].id, false);
        } else if (!opts.append && data.items.length === 0) {
          setSelectedId(null);
          setDetail(null);
        }
      } catch (err) {
        setListError(
          err instanceof Error
            ? err.message
            : "Terjadi gangguan saat memuat data formasi. Silakan coba lagi."
        );
      } finally {
        setLoadingList(false);
        setLoadingMore(false);
      }
    },
    [fetchDetail]
  );

  // Switch Event Tab
  const handleSelectEvent = (newEventId: string) => {
    if (newEventId === eventId) return;
    const nextSort = sort === "ketat_asc" || sort === "pelamar_desc" ? "default" : sort;
    setEventId(newEventId);
    setInstansi("");
    setJabatan("");
    setLokasi("");
    setJenisFormasi("");
    setPendidikan("");
    setSort(nextSort);
    setOnlySaved(false);
    setMobileDetailOpen(false);
    fetchList({
      targetEventId: newEventId,
      instansiVal: "",
      jabatanVal: "",
      lokasiVal: "",
      jenisFormasiVal: "",
      pendidikanVal: "",
      sortVal: nextSort,
      savedMode: false,
      savedList: savedIds,
      targetPage: 1,
      append: false,
      includeFacets: true,
    });
  };

  // Click Instansi Carousel pill or 22-Instansi Pelamar Board row (instant filter like SSCASN)
  const handleSelectInstansi = (name: string, scrollToResults = false) => {
    const nextInst = instansi === name ? "" : name;
    setInstansi(nextInst);
    fetchList({
      targetEventId: eventId,
      instansiVal: nextInst,
      jabatanVal: jabatan,
      lokasiVal: lokasi,
      jenisFormasiVal: jenisFormasi,
      pendidikanVal: pendidikan,
      sortVal: sort,
      savedMode: onlySaved,
      savedList: savedIds,
      targetPage: 1,
      append: false,
    });
    if (scrollToResults && nextInst) {
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchList({
      targetEventId: eventId,
      instansiVal: instansi,
      jabatanVal: jabatan,
      lokasiVal: lokasi,
      jenisFormasiVal: jenisFormasi,
      pendidikanVal: pendidikan,
      sortVal: sort,
      savedMode: onlySaved,
      savedList: savedIds,
      targetPage: 1,
      append: false,
    });
  };

  const handleReset = () => {
    setInstansi("");
    setJabatan("");
    setLokasi("");
    setJenisFormasi("");
    setPendidikan("");
    setSort("default");
    setOnlySaved(false);
    fetchList({
      targetEventId: eventId,
      instansiVal: "",
      jabatanVal: "",
      lokasiVal: "",
      jenisFormasiVal: "",
      pendidikanVal: "",
      sortVal: "default",
      savedMode: false,
      savedList: savedIds,
      targetPage: 1,
      append: false,
    });
  };

  const handleChangeSort = (newSort: string) => {
    setSort(newSort);
    fetchList({
      targetEventId: eventId,
      instansiVal: instansi,
      jabatanVal: jabatan,
      lokasiVal: lokasi,
      jenisFormasiVal: jenisFormasi,
      pendidikanVal: pendidikan,
      sortVal: newSort,
      savedMode: onlySaved,
      savedList: savedIds,
      targetPage: 1,
      append: false,
    });
  };

  const handleToggleSavedMode = () => {
    const next = !onlySaved;
    setOnlySaved(next);
    fetchList({
      targetEventId: eventId,
      instansiVal: instansi,
      jabatanVal: jabatan,
      lokasiVal: lokasi,
      jenisFormasiVal: jenisFormasi,
      pendidikanVal: pendidikan,
      sortVal: sort,
      savedMode: next,
      savedList: savedIds,
      targetPage: 1,
      append: false,
    });
  };

  const handleLoadMore = () => {
    if (!hasMore || loadingMore) return;
    fetchList({
      targetEventId: eventId,
      instansiVal: appliedFilters.instansi,
      jabatanVal: appliedFilters.jabatan,
      lokasiVal: appliedFilters.lokasi,
      jenisFormasiVal: appliedFilters.jenisFormasi,
      pendidikanVal: appliedFilters.pendidikan,
      sortVal: sort,
      savedMode: onlySaved,
      savedList: savedIds,
      targetPage: page + 1,
      append: true,
    });
  };

  const activeFilterCount = [
    appliedFilters.instansi,
    appliedFilters.jabatan,
    appliedFilters.lokasi,
    appliedFilters.jenisFormasi,
    appliedFilters.pendidikan,
    onlySaved ? "saved" : "",
  ].filter(Boolean).length;

  const scrollCarousel = (dir: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const renderDetailContent = () => {
    if (loadingDetail) {
      return (
        <div className="p-6 space-y-5 animate-pulse">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-200 dark:bg-slate-800 shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-5 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="h-20 rounded-2xl bg-slate-100 dark:bg-slate-800" />
            <div className="h-20 rounded-2xl bg-slate-100 dark:bg-slate-800" />
            <div className="h-20 rounded-2xl bg-slate-100 dark:bg-slate-800" />
            <div className="h-20 rounded-2xl bg-slate-100 dark:bg-slate-800" />
          </div>
          <div className="h-32 rounded-2xl bg-slate-100 dark:bg-slate-800" />
        </div>
      );
    }

    if (!detail) {
      return (
        <div className="p-10 text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E6F4F0] dark:bg-[#182723] text-[#117560] dark:text-[#5EEAD4] flex items-center justify-center">
            <IconBook className="w-7 h-7" aria-hidden="true" />
          </div>
          <h3 className="text-base font-extrabold text-[#0d1f1b] dark:text-white">
            Pilih Formasi
          </h3>
          <p className="text-sm text-[#536B64] dark:text-[#95ADA5] max-w-xs mx-auto">
            Klik salah satu kartu formasi di sebelah kiri untuk melihat estimasi gaji, kualifikasi
            pendidikan, uraian tugas, dan persyaratan administrasi lengkap.
          </p>
        </div>
      );
    }

    const isSaved = savedIds.includes(detail.id);

    return (
      <div className="p-5 sm:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#DDE6E0] dark:border-[#223630]">
          <div className="flex items-start gap-3.5 min-w-0">
            <InstansiLogo name={detail.instansi} size="lg" />
            <div className="min-w-0 space-y-1.5">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0d1f1b] dark:text-white leading-snug">
                {detail.namaJabatan}
              </h2>
              <p className="text-sm font-semibold text-[#49605a] dark:text-[#95ADA5]">
                {detail.instansi}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E6F4F0] dark:bg-[#102B25] text-[#117560] dark:text-[#5EEAD4]">
                  {detail.namaEvent}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300">
                  {detail.jenisPengadaan}
                </span>
                {detail.jabatanKode && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {detail.jabatanKode}
                  </span>
                )}
              </div>
            </div>
          </div>

            <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-2 shrink-0">
              <a
                href="https://daftar-sscasn.bkn.go.id/login"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[#117560] hover:bg-[#0A5042] text-white text-xs sm:text-sm font-bold transition-colors shadow-xs whitespace-nowrap"
              >
                <span>Daftar di SSCASN</span>
                <span aria-hidden="true">↗</span>
              </a>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleSave(detail.id)}
                  className={`inline-flex items-center gap-1 min-h-[44px] px-3.5 rounded-full text-xs font-bold border transition-colors whitespace-nowrap ${
                    isSaved
                      ? "bg-[#5EEAD4] border-[#2DD4BF] text-[#0d1f1b]"
                      : "bg-white dark:bg-[#0D1F1B] border-[#DDE6E0] dark:border-[#2d423c] text-[#2d423c] dark:text-[#C3D2C8] hover:border-[#117560]"
                  }`}
                >
                  <span>{isSaved ? "★ Tersimpan" : "☆ Simpan"}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    toggleCompare({
                      id: detail.id,
                      eventId: detail.eventId,
                      namaJabatan: detail.namaJabatan,
                      instansi: detail.instansi,
                    })
                  }
                  disabled={!compareItems.some((c) => c.id === detail.id) && compareItems.length >= 3}
                  className={`inline-flex items-center gap-1 min-h-[44px] px-3.5 rounded-full text-xs font-bold border transition-colors whitespace-nowrap disabled:opacity-45 ${
                    compareItems.some((c) => c.id === detail.id)
                      ? "bg-[#0a1f1b] dark:bg-[#5EEAD4] border-transparent text-white dark:text-[#0D1F1B]"
                      : "bg-white dark:bg-[#0D1F1B] border-[#DDE6E0] dark:border-[#2d423c] text-[#2d423c] dark:text-[#C3D2C8] hover:border-[#117560]"
                  }`}
                >
                  <span>
                    {compareItems.some((c) => c.id === detail.id) ? "✓ Dibandingkan" : "+ Bandingkan"}
                  </span>
                </button>
              </div>
            </div>
        </div>

        {/* 2x2 KPI Summary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#223630] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#536B64] dark:text-[#95ADA5]">
              Kebutuhan Kuota
            </p>
            <p className="text-base font-extrabold text-[#0d1f1b] dark:text-white mt-1 tabular-nums">
              {formatNumber(detail.jumlah)} orang
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#223630] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#536B64] dark:text-[#95ADA5]">
              Jenis Formasi
            </p>
            <p className="text-base font-extrabold text-[#0d1f1b] dark:text-white mt-1">
              {detail.jenisFormasi}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#223630] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#536B64] dark:text-[#95ADA5]">
              Rentang Usia
            </p>
            <p className="text-base font-extrabold text-[#0d1f1b] dark:text-white mt-1 tabular-nums">
              {detail.usiaMin && detail.usiaMax
                ? `${detail.usiaMin} - ${detail.usiaMax} tahun`
                : "Sesuai ketentuan instansi"}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#223630] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#536B64] dark:text-[#95ADA5]">
              Estimasi Penghasilan
            </p>
            <p className="text-sm sm:text-base font-extrabold text-emerald-700 dark:text-emerald-400 mt-1 tabular-nums">
              {formatSalaryRange(detail.penghasilanMin, detail.penghasilanMax)}
            </p>
          </div>
        </div>

        {/* Official BKN Instansi Applicant & Tightness Snapshot */}
        {detail.instansiPelamar && (() => {
          const snap = detail.instansiPelamar;
          const badge = getTightnessBadge(snap.pelamarPerKuota);
          return (
            <div className="rounded-2xl bg-[#E6F4F0]/55 dark:bg-[#102b25]/60 border border-[#BFE0D4] dark:border-[#1F473E] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0A5042] dark:text-[#5EEAD4]">
                    Peminat &amp; Keketatan Instansi (BKN)
                  </h3>
                  <p className="text-[11px] text-[#49605a] dark:text-[#95ADA5] mt-0.5">
                    Peringkat #{snap.rank} submit nasional • Data per {snap.asOf}
                  </p>
                </div>
                <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-extrabold ${badge.className}`}>
                  {badge.label} ({formatRatio(snap.pelamarPerKuota)} : 1)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 tabular-nums">
                <div className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-2.5">
                  <p className="text-[10px] font-bold text-[#49605a] dark:text-[#95ADA5]">Pelamar Instansi</p>
                  <p className="text-sm font-extrabold text-[#0D1F1B] dark:text-white mt-0.5">
                    {formatNumber(snap.pelamar)}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-2.5">
                  <p className="text-[10px] font-bold text-[#49605a] dark:text-[#95ADA5]">
                    Submit ({formatRatio(snap.submitPct)}%)
                  </p>
                  <p className="text-sm font-extrabold text-[#117560] dark:text-[#5EEAD4] mt-0.5">
                    {formatNumber(snap.submit)}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-2.5">
                  <p className="text-[10px] font-bold text-[#49605a] dark:text-[#95ADA5]">Kuota Instansi</p>
                  <p className="text-sm font-extrabold text-[#0D1F1B] dark:text-white mt-0.5">
                    {formatNumber(snap.instansiKuota)}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-2.5">
                  <p className="text-[10px] font-bold text-[#49605a] dark:text-[#95ADA5]">Submit / Kursi</p>
                  <p className="text-sm font-extrabold text-[#0D1F1B] dark:text-white mt-0.5">
                    {formatRatio(snap.submitPerKuota)} : 1
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
                Catatan: angka pelamar &amp; submit di atas merupakan total agregat seluruh formasi di{" "}
                <strong className="text-[#0D1F1B] dark:text-slate-200">{snap.bknLabel}</strong>{" "}
                sesuai rilis resmi BKN (bukan pelamar per titik jabatan).
              </p>
            </div>
          );
        })()}

        {/* Extra flags */}
        {(detail.isDisabilitas || detail.isButuhStr) && (
          <div className="flex flex-wrap gap-2">
            {detail.isDisabilitas && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                Dapat Dilamar Penyandang Disabilitas
              </span>
            )}
            {detail.isButuhStr && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                Memerlukan STR (Surat Tanda Registrasi)
              </span>
            )}
          </div>
        )}

        {/* Lokasi Penempatan */}
        <div className="space-y-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#117560] dark:text-[#5EEAD4]">
            Lokasi Penempatan
          </h3>
          <div className="rounded-2xl bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#223630] p-3.5 flex flex-wrap items-center gap-1.5 text-sm text-[#182723] dark:text-[#DDE6E0]">
            {detail.lokasiParts.length > 0 ? (
              detail.lokasiParts.map((part, idx) => (
                <React.Fragment key={`${part}-${idx}`}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-400 font-bold">
                      /
                    </span>
                  )}
                  <span className="font-medium">{part}</span>
                </React.Fragment>
              ))
            ) : (
              <span>{detail.lokasiFormasi}</span>
            )}
          </div>
        </div>

        {/* Kualifikasi Pendidikan */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#117560] dark:text-[#5EEAD4]">
              Kualifikasi Pendidikan
            </h3>
            {detail.groupPendidikan && (
              <span className="text-[11px] font-semibold text-[#536B64] dark:text-[#95ADA5]">
                {detail.groupPendidikan.replaceAll("|", "•")}
              </span>
            )}
          </div>
          {detail.pendidikanList.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {detail.pendidikanList.map((pend) => (
                <span
                  key={pend}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#E6F4F0] dark:bg-[#182723] text-[#182723] dark:text-[#DDE6E0] border border-[#DDE6E0] dark:border-[#2d423c]"
                >
                  {pend}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#536B64] dark:text-[#95ADA5]">
              Mengikuti ketentuan kualifikasi pada pengumuman resmi instansi.
            </p>
          )}
        </div>

        {/* Deskripsi Pekerjaan */}
        {detail.jobdesc && (
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#117560] dark:text-[#5EEAD4]">
              Uraian Tugas / Deskripsi Pekerjaan
            </h3>
            <p className="text-sm text-[#2d423c] dark:text-[#C3D2C8] leading-relaxed rounded-2xl bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#223630] p-4">
              {detail.jobdesc}
            </p>
          </div>
        )}

        {/* Persyaratan Administrasi */}
        {detail.persyaratan.length > 0 && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#117560] dark:text-[#5EEAD4]">
                  Persyaratan Administrasi
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {detail.persyaratan.length} dokumen
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleImportChecklist(detail)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[11px] font-extrabold hover:bg-emerald-100 transition-colors"
              >
                ✓ Impor ke Checklist Berkas
              </button>
            </div>
            <ol className="space-y-2">
              {detail.persyaratan.map((req, idx) => (
                <li
                  key={req.id}
                  className="rounded-2xl bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#223630] p-3.5 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[#117560]/10 dark:bg-[#5EEAD4]/15 text-[#117560] dark:text-[#5EEAD4] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <p className="text-xs sm:text-sm text-[#2d423c] dark:text-[#C3D2C8] leading-relaxed">
                      {req.nama}
                    </p>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                        req.mandatory === 1
                          ? "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {req.mandatory === 1 ? "Wajib" : "Opsional"}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* CPNSbisa! Study Bridge Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#0a1f1b] to-[#102B25] text-white p-5 space-y-3.5">
          <div className="space-y-1">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-[11px] font-extrabold">
              PERSIAPAN CPNSBISA! • 100% GRATIS
            </span>
            <h3 className="text-base font-extrabold">
              Siap Lolos Formasi Ini? Mulai Latihan CAT Sekarang!
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Latih soal SKD 110 soal standar BKN, baca 43 modul kisi-kisi (termasuk 22 rumpun SKB),
              dan simulasikan peluang nilai SKD 40% + SKB 60%.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={isLoggedIn ? "/tryouts/skd" : "/register"}
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-xs font-extrabold transition-colors"
            >
              {isLoggedIn ? "Mulai Tryout SKD" : "Daftar & Coba CAT Gratis"}
            </Link>
            <Link
              href={
                detail.recommendedSkbSlug
                  ? isLoggedIn
                    ? `/tryouts/skb?formasi=${detail.recommendedSkbSlug}`
                    : detail.recommendedMaterialSlug
                      ? `/kisi-kisi/${detail.recommendedMaterialSlug}`
                      : "/kisi-kisi"
                  : "/kisi-kisi"
              }
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
            >
              {detail.recommendedSkbLabel
                ? `Pelajari ${detail.recommendedSkbLabel}`
                : "Baca 43 Modul Kisi-kisi"}
            </Link>
            <Link
              href={isLoggedIn ? "/calculator" : "/register"}
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
            >
              Kalkulator SKD + SKB
            </Link>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* LAYER 1: Segmented Event Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 -mx-0.5 px-0.5">
        {events.map((ev) => {
          const active = ev.event_id === eventId;
          return (
            <button
              key={ev.event_id}
              type="button"
              onClick={() => handleSelectEvent(ev.event_id)}
              className={`shrink-0 min-h-[44px] px-4 sm:px-5 rounded-full text-xs sm:text-sm font-bold transition-all border ${
                active
                  ? "bg-[#117560] text-white border-[#117560] shadow-sm"
                  : "bg-white dark:bg-[#101b18] text-[#2d423c] dark:text-[#C3D2C8] border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560]"
              }`}
            >
              {ev.nama_event}
            </button>
          );
        })}
      </div>

      {/* LAYER 1B: Official BKN 2026 Applicant & Submit Board (CASN Nasional 2026) */}
      {pelamarBoardRows.length > 0 && (
        <BknPelamarBoard
          rows={pelamarBoardRows}
          selectedInstansi={appliedFilters.instansi}
          onSelectInstansi={(name) => handleSelectInstansi(name, true)}
          defaultExpanded={false}
          collapsible
        />
      )}

      {/* LAYER 2: Horizontal Instansi Carousel */}
      {facets.instansi.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-3 sm:p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#49605a] dark:text-[#95ADA5]">
              Filter Cepat Instansi ({facets.instansi.length} instansi)
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Geser instansi ke kiri"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-[#DDE6E0] dark:border-[#2d423c] text-sm font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Geser instansi ke kanan"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-[#DDE6E0] dark:border-[#2d423c] text-sm font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ›
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 scroll-smooth"
          >
            <button
              type="button"
              onClick={() => handleSelectInstansi("")}
              className={`shrink-0 inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                instansi === ""
                  ? "bg-[#0a1f1b] dark:bg-[#5EEAD4] text-white dark:text-[#0d1f1b] border-transparent"
                  : "bg-[#F8FAF9] dark:bg-[#0D1F1B] text-[#2d423c] dark:text-[#C3D2C8] border-[#DDE6E0] dark:border-[#2d423c] hover:border-[#117560]"
              }`}
            >
              <span>Semua Instansi</span>
              <span className="opacity-75 tabular-nums">{formatNumber(facets.totalRows)}</span>
            </button>

            {facets.instansi.map((ins) => {
              const selected = instansi === ins.name;
              const pelamarHint =
                typeof ins.pelamar === "number"
                  ? `, ${formatNumber(ins.pelamar)} pelamar, ${formatNumber(ins.submit ?? 0)} submit (BKN ${BKN_PELAMAR_2026_SHORT_AS_OF})`
                  : "";
              return (
                <button
                  key={ins.name}
                  type="button"
                  onClick={() => handleSelectInstansi(ins.name)}
                  title={`${ins.name} (${formatNumber(ins.count)} formasi, ${formatNumber(ins.kebutuhan)} kuota${pelamarHint})`}
                  className={`shrink-0 inline-flex items-center gap-2 min-h-[44px] pl-2.5 pr-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                    selected
                      ? "bg-[#E6F4F0] dark:bg-[#153830]/40 border-[#117560] dark:border-[#5EEAD4] text-[#117560] dark:text-white ring-2 ring-[#117560]/25"
                      : "bg-[#F8FAF9] dark:bg-[#0D1F1B] border-[#DDE6E0] dark:border-[#2d423c] text-[#182723] dark:text-[#DDE6E0] hover:border-[#117560]"
                  }`}
                >
                  <InstansiLogo name={ins.name} size="xs" />
                  <span className="max-w-[190px] truncate">{ins.name}</span>
                  <span className="text-[11px] opacity-70 tabular-nums">
                    ({formatNumber(ins.count)})
                  </span>
                </button>
              );
            })}
          </div>

          {selectedInstansiFacet &&
            typeof selectedInstansiFacet.pelamar === "number" &&
            typeof selectedInstansiFacet.submit === "number" &&
            typeof selectedInstansiFacet.pelamarPerKuota === "number" && (() => {
              const badge = getTightnessBadge(selectedInstansiFacet.pelamarPerKuota);
              return (
                <div className="pt-2.5 border-t border-[#DDE6E0] dark:border-[#223630] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
                    <span className="font-extrabold text-[#0D1F1B] dark:text-white">
                      {selectedInstansiFacet.bknLabel || selectedInstansiFacet.name}
                    </span>
                    <span className="text-[#49605a] dark:text-[#95ADA5]">
                      Pelamar:{" "}
                      <strong className="text-[#0D1F1B] dark:text-white">
                        {formatNumber(selectedInstansiFacet.pelamar)}
                      </strong>
                    </span>
                    <span className="text-[#49605a] dark:text-[#95ADA5]">
                      Submit:{" "}
                      <strong className="text-[#117560] dark:text-[#5EEAD4]">
                        {formatNumber(selectedInstansiFacet.submit)} (
                        {formatRatio(selectedInstansiFacet.submitPct ?? 0)}%)
                      </strong>
                    </span>
                    <span className="text-[#49605a] dark:text-[#95ADA5]">
                      Kuota Instansi:{" "}
                      <strong className="text-[#0D1F1B] dark:text-white">
                        {formatNumber(selectedInstansiFacet.kebutuhan)}
                      </strong>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-extrabold tabular-nums ${badge.className}`}>
                      {formatRatio(selectedInstansiFacet.pelamarPerKuota)} pelamar / kursi • {badge.label}
                    </span>
                    <span className="text-[11px] text-[#49605a] dark:text-[#95ADA5]">
                      BKN {BKN_PELAMAR_2026_SHORT_AS_OF}
                    </span>
                  </div>
                </div>
              );
            })()}
        </div>
      )}

      {/* LAYER 3: 4-Column Searchable Combobox Filter Card */}
      <form
        onSubmit={handleSubmitSearch}
        className="rounded-3xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-4 sm:p-5 shadow-xs space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1fr_auto] gap-3.5 items-end">
          <AsyncCombobox
            label="Nama Jabatan"
            placeholder="Ketik jabatan (mis. Analis, Guru)"
            value={jabatan}
            onChange={setJabatan}
            eventId={eventId}
            field="jabatan"
            countHint={facets.jabatanCount}
          />
          <AsyncCombobox
            label="Lokasi Formasi"
            placeholder="Ketik kota / unit kerja"
            value={lokasi}
            onChange={setLokasi}
            eventId={eventId}
            field="lokasi"
            countHint={facets.lokasiCount}
          />
          <div>
            <label
              htmlFor="filter-jenis-formasi"
              className="block text-xs font-bold text-[#2d423c] dark:text-[#C3D2C8] mb-1.5"
            >
              Jenis Formasi
            </label>
            <select
              id="filter-jenis-formasi"
              value={jenisFormasi}
              onChange={(e) => setJenisFormasi(e.target.value)}
              className="w-full min-h-[44px] py-2.5 px-3.5 rounded-xl bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#2d423c] text-sm text-[#0d1f1b] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#117560]"
            >
              <option value="">-- Semua Jenis Formasi --</option>
              {facets.jenisFormasi.map((jf) => (
                <option key={jf.name} value={jf.name}>
                  {jf.name} ({formatNumber(jf.count)})
                </option>
              ))}
            </select>
          </div>
          <AsyncCombobox
            label="Nama Pendidikan"
            placeholder="Ketik jurusan (mis. S-1 Akuntansi)"
            value={pendidikan}
            onChange={setPendidikan}
            eventId={eventId}
            field="pendidikan"
            countHint={facets.pendidikanCount}
          />
          <div className="flex items-center gap-2 sm:col-span-2 xl:col-span-1">
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[44px] px-4 rounded-xl border border-[#DDE6E0] dark:border-[#2d423c] text-xs sm:text-sm font-bold text-[#49605a] dark:text-[#C3D2C8] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={loadingList}
              className="flex-1 xl:flex-none min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0A5042] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold transition-colors shadow-xs whitespace-nowrap"
            >
              {loadingList ? "Mencari..." : "Cari Formasi"}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DDE6E0] dark:border-[#223630]">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="sort-formasi" className="text-xs font-bold text-[#49605a] dark:text-[#95ADA5]">
              Urutkan:
            </label>
            <select
              id="sort-formasi"
              value={sort}
              onChange={(e) => handleChangeSort(e.target.value)}
              className="min-h-[44px] py-2.5 px-3.5 rounded-full bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#2d423c] text-xs font-bold text-[#0d1f1b] dark:text-white"
            >
              <option value="default">Default SSCASN</option>
              <option value="kuota_desc">Kuota Terbanyak</option>
              <option value="gaji_desc">Estimasi Gaji Tertinggi</option>
              {pelamarBoardRows.length > 0 && (
                <>
                  <option value="ketat_asc">Instansi Paling Longgar (Rasio Pelamar)</option>
                  <option value="pelamar_desc">Instansi Pelamar Terbanyak (BKN)</option>
                </>
              )}
              <option value="jabatan_asc">Abjad Nama Jabatan (A-Z)</option>
            </select>

            <button
              type="button"
              onClick={handleToggleSavedMode}
              className={`min-h-[44px] px-4 rounded-full text-xs font-bold border transition-colors ${
                onlySaved
                  ? "bg-[#5EEAD4] border-[#2DD4BF] text-[#0d1f1b]"
                  : "bg-[#F8FAF9] dark:bg-[#0D1F1B] border-[#DDE6E0] dark:border-[#2d423c] text-[#2d423c] dark:text-[#C3D2C8] hover:border-[#117560]"
              }`}
            >
              ★ Tersimpan ({savedIds.length})
            </button>
          </div>
        </div>
      </form>

      {/* Status Bar */}
      <div ref={resultsRef} className="flex flex-wrap items-center justify-between gap-2 px-1 scroll-mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#E6F4F0] dark:bg-[#102B25] text-[#117560] dark:text-[#5EEAD4] text-xs font-extrabold tabular-nums">
            Total {formatNumber(total)} formasi
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold tabular-nums">
            {formatNumber(totalKebutuhan)} total kebutuhan
          </span>
          {activeFilterCount > 0 && (
            <span className="px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-extrabold">
              {activeFilterCount} filter aktif
            </span>
          )}
        </div>
        <p className="text-xs text-[#536B64] dark:text-[#95ADA5]">
          Menampilkan {formatNumber(items.length)} dari {formatNumber(total)} formasi
        </p>
      </div>

      {/* Error banner */}
      {listError && (
        <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 p-4 text-sm text-rose-700 dark:text-rose-200">
          {listError}
        </div>
      )}

      {/* LAYER 4: 2-Column Master-Detail Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Card List */}
        <div className="lg:col-span-5 space-y-3">
          {loadingList ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-4 animate-pulse space-y-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-slate-200 dark:bg-slate-800 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
                  </div>
                </div>
                <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-800" />
              </div>
            ))
          ) : items.length === 0 ? (
            <div className="rounded-3xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-8 text-center space-y-3">
              <p className="text-base font-extrabold text-[#0d1f1b] dark:text-white">
                {onlySaved
                  ? "Belum ada formasi tersimpan di seleksi ini"
                  : "Tidak ada formasi yang cocok dengan filter"}
              </p>
              <p className="text-xs text-[#536B64] dark:text-[#95ADA5]">
                Coba kurangi kata kunci, ganti jurusan pendidikan, atau klik Reset untuk melihat
                semua formasi.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center min-h-[40px] px-5 rounded-full bg-[#117560] text-white text-xs font-bold"
              >
                Reset Semua Filter
              </button>
            </div>
          ) : (
            <>
              {items.map((item) => {
                const isSelected = selectedId === item.id;
                const isSaved = savedIds.includes(item.id);
                const salShort = formatSalaryShort(item.penghasilanMin, item.penghasilanMax);
                const instStat = instansiFacetMap.get(item.instansi);
                const ratioBadge =
                  typeof instStat?.pelamarPerKuota === "number"
                    ? getTightnessBadge(instStat.pelamarPerKuota)
                    : null;

                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => fetchDetail(eventId, item.id, true)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        fetchDetail(eventId, item.id, true);
                      }
                    }}
                    className={`group rounded-2xl p-4 border text-left cursor-pointer transition-all space-y-2.5 ${
                      isSelected
                        ? "bg-[#F4F7FF] dark:bg-[#102b25]/50 border-[#117560] dark:border-[#5EEAD4] shadow-sm ring-1 ring-[#117560]/30"
                        : "bg-white dark:bg-[#101b18] border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560]/60"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-3 min-w-0">
                        <InstansiLogo name={item.instansi} size="md" />
                        <div className="min-w-0">
                          <h3 className="text-sm font-extrabold text-[#0d1f1b] dark:text-white leading-snug line-clamp-2 group-hover:text-[#117560] dark:group-hover:text-[#5EEAD4] transition-colors">
                            {item.namaJabatan}
                          </h3>
                          <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5] truncate mt-0.5">
                            {item.instansi}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => toggleSave(item.id, e)}
                        aria-label={isSaved ? "Hapus dari simpanan" : "Simpan formasi"}
                        className={`w-11 h-11 rounded-full flex items-center justify-center text-base shrink-0 transition-colors ${
                          isSaved
                            ? "bg-[#5EEAD4] text-[#0d1f1b]"
                            : "text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700"
                        }`}
                      >
                        {isSaved ? "★" : "☆"}
                      </button>
                    </div>

                    <p
                      className="text-xs text-[#536B64] dark:text-[#95ADA5] line-clamp-2 leading-relaxed"
                      title={item.lokasiFormasi}
                    >
                      Lokasi: {item.lokasiFormasi}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                        {item.jenisPengadaan}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {item.jenisFormasi}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#E6F4F0] dark:bg-[#102B25] text-[#117560] dark:text-[#5EEAD4] tabular-nums">
                        {formatNumber(item.jumlah)} kebutuhan
                      </span>
                      {salShort && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 tabular-nums">
                          {salShort}
                        </span>
                      )}
                      {instStat &&
                        typeof instStat.pelamar === "number" &&
                        typeof instStat.pelamarPerKuota === "number" &&
                        ratioBadge && (
                          <span
                            title={`Agregat instansi (BKN ${BKN_PELAMAR_2026_SHORT_AS_OF}): ${formatNumber(instStat.pelamar)} pelamar, ${formatNumber(instStat.submit ?? 0)} submit untuk ${formatNumber(instStat.kebutuhan)} kursi`}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tabular-nums ${ratioBadge.className}`}
                          >
                            Instansi {formatRatio(instStat.pelamarPerKuota)}:1
                          </span>
                        )}
                    </div>
                    <div className="pt-1 flex items-center justify-between gap-2 border-t border-[#EDF2EF] dark:border-[#182723]">
                      <span className="text-[11px] font-semibold text-[#536B64] dark:text-[#95ADA5]">
                        Ketuk kartu untuk rincian
                      </span>
                      <button
                        type="button"
                        onClick={(e) =>
                          toggleCompare(
                            {
                              id: item.id,
                              eventId: item.eventId,
                              namaJabatan: item.namaJabatan,
                              instansi: item.instansi,
                            },
                            e
                          )
                        }
                        disabled={!compareItems.some((c) => c.id === item.id) && compareItems.length >= 3}
                        className={`min-h-[44px] px-3.5 rounded-xl text-xs font-extrabold border transition-colors disabled:opacity-40 ${
                          compareItems.some((c) => c.id === item.id)
                            ? "bg-[#0a1f1b] dark:bg-[#5EEAD4] text-white dark:text-[#0d1f1b] border-transparent"
                            : "bg-white dark:bg-[#0D1F1B] border-[#DDE6E0] dark:border-[#2d423c] text-[#49605a] dark:text-[#C3D2C8] hover:border-[#117560]"
                        }`}
                      >
                        {compareItems.some((c) => c.id === item.id) ? "✓ Bandingkan" : "+ Bandingkan"}
                      </button>
                    </div>
                  </div>
                );
              })}

              {hasMore && (
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="w-full min-h-[46px] rounded-2xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#2d423c] hover:border-[#117560] text-sm font-bold text-[#117560] dark:text-[#5EEAD4] transition-colors disabled:opacity-60"
                >
                  {loadingMore
                    ? "Memuat formasi lainnya..."
                    : `Muat 20 Formasi Lainnya (${formatNumber(total - items.length)} tersisa)`}
                </button>
              )}
            </>
          )}
        </div>

        {/* RIGHT COLUMN: Sticky Detail Panel (Desktop) */}
        <div className="hidden lg:block lg:col-span-7 sticky top-5">
          <div className="rounded-3xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] shadow-xs max-h-[calc(100vh-2.5rem)] overflow-y-auto">
            {renderDetailContent()}
          </div>
        </div>
      </div>

      {/* MOBILE DETAIL SLIDE-UP MODAL */}
      {mobileDetailOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end justify-center"
          onClick={() => setMobileDetailOpen(false)}
        >
          <div
            className="w-full max-h-[90vh] rounded-t-3xl bg-white dark:bg-[#101b18] border-t border-[#DDE6E0] dark:border-[#223630] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-3.5 bg-white/95 dark:bg-[#101b18]/95 backdrop-blur-sm border-b border-[#DDE6E0] dark:border-[#223630]">
              <button
                type="button"
                onClick={() => setMobileDetailOpen(false)}
                className="inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-[#117560] dark:text-[#5EEAD4]"
              >
                Kembali ke Daftar
              </button>
              <button
                type="button"
                onClick={() => setMobileDetailOpen(false)}
                aria-label="Tutup detail formasi"
                className="w-11 h-11 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center text-sm font-bold"
              >
                ✕
              </button>
            </div>
            {renderDetailContent()}
          </div>
        </div>
      )}

      {/* FLOATING COMPARE TRAY */}
      {compareItems.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-3xl rounded-2xl bg-[#0a1f1b] text-white border border-slate-700 shadow-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="px-2.5 py-1 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-xs font-extrabold shrink-0">
              Bandingkan ({compareItems.length}/3)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {compareItems.map((ci) => (
                <span
                  key={ci.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-semibold max-w-[180px]"
                >
                  <span className="truncate">{ci.namaJabatan}</span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(ci)}
                    aria-label="Hapus dari perbandingan"
                    className="text-slate-300 hover:text-white font-bold"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <button
              type="button"
              onClick={() => setCompareItems([])}
              className="min-h-[44px] text-xs font-bold text-slate-300 hover:text-white px-3"
            >
              Bersihkan
            </button>
            <button
              type="button"
              onClick={openCompareModal}
              disabled={compareItems.length < 2}
              className="min-h-[44px] px-4 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] disabled:opacity-45 text-[#0d1f1b] text-xs font-extrabold transition-colors"
            >
              {compareItems.length < 2 ? "Pilih min. 2 formasi" : "Lihat Perbandingan →"}
            </button>
          </div>
        </div>
      )}

      {/* SIDE-BY-SIDE COMPARISON MODAL */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="w-full max-w-5xl max-h-[90vh] rounded-3xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 sm:px-6 py-4 border-b border-[#DDE6E0] dark:border-[#223630] flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold">
                  Perbandingan Formasi Side-by-Side ({compareItems.length} Formasi)
                </h2>
                <p className="text-xs text-[#536B64] dark:text-[#95ADA5]">
                  Bandingkan estimasi gaji, kuota, rentang usia, lokasi, dan syarat dokumen secara langsung.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Tutup perbandingan"
                className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-auto">
              {loadingCompare ? (
                <p className="py-12 text-center text-sm text-[#536B64]">
                  Memuat detail perbandingan formasi...
                </p>
              ) : compareDetails.length === 0 ? (
                <p className="py-12 text-center text-sm text-rose-600">
                  Gagal memuat detail perbandingan. Silakan coba lagi.
                </p>
              ) : (() => {
                const maxSalary = Math.max(...compareDetails.map((d) => d.penghasilanMax ?? 0));
                const maxQuota = Math.max(...compareDetails.map((d) => d.jumlah));
                const ratioValues = compareDetails
                  .map((d) => d.instansiPelamar?.pelamarPerKuota)
                  .filter((v): v is number => typeof v === "number");
                const minRatio = ratioValues.length >= 2 ? Math.min(...ratioValues) : null;
                return (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#DDE6E0] dark:border-[#223630]">
                          <th className="py-3 pr-4 text-xs font-bold text-[#536B64] w-36 align-top">
                            Kriteria
                          </th>
                          {compareDetails.map((d) => (
                            <th key={d.id} className="py-3 px-3 align-top min-w-[220px]">
                              <p className="text-sm font-extrabold text-[#0d1f1b] dark:text-white leading-snug">
                                {d.namaJabatan}
                              </p>
                              <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5] mt-0.5">
                                {d.instansi}
                              </p>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DDE6E0] dark:divide-[#223630] text-xs sm:text-sm">
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#536B64]">Estimasi Gaji</td>
                          {compareDetails.map((d) => {
                            const isBest = maxSalary > 0 && (d.penghasilanMax ?? 0) === maxSalary;
                            return (
                              <td key={d.id} className="py-3 px-3 align-top">
                                <p className="font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums">
                                  {formatSalaryRange(d.penghasilanMin, d.penghasilanMax)}
                                </p>
                                {isBest && (
                                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">
                                    Gaji Tertinggi
                                  </span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#536B64]">Kebutuhan Kuota</td>
                          {compareDetails.map((d) => {
                            const isBest = maxQuota > 0 && d.jumlah === maxQuota;
                            return (
                              <td key={d.id} className="py-3 px-3 align-top">
                                <p className="font-extrabold tabular-nums">
                                  {formatNumber(d.jumlah)} orang
                                </p>
                                {isBest && (
                                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#E6F4F0] dark:bg-[#102B25] text-[#117560] dark:text-[#5EEAD4] text-[10px] font-extrabold">
                                    Kuota Terbanyak
                                  </span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                        {compareDetails.some((d) => Boolean(d.instansiPelamar)) && (
                          <tr>
                            <td className="py-3 pr-4 font-bold text-[#536B64]">
                              Pelamar Instansi
                              <span className="block text-[10px] font-medium text-[#536B64]/80">
                                BKN {BKN_PELAMAR_2026_SHORT_AS_OF}
                              </span>
                            </td>
                            {compareDetails.map((d) => {
                              const snap = d.instansiPelamar;
                              const isEasiest =
                                minRatio !== null &&
                                snap !== null &&
                                snap.pelamarPerKuota === minRatio;
                              return (
                                <td key={d.id} className="py-3 px-3 align-top tabular-nums">
                                  {snap ? (
                                    <div className="space-y-0.5">
                                      <p className="font-extrabold text-[#0D1F1B] dark:text-white">
                                        {formatNumber(snap.pelamar)} pelamar
                                      </p>
                                      <p className="text-[11px] text-[#49605a] dark:text-[#95ADA5]">
                                        Submit: {formatNumber(snap.submit)} ({formatRatio(snap.submitPct)}%)
                                      </p>
                                      <p className="text-[11px] font-bold text-[#117560] dark:text-[#5EEAD4]">
                                        Rasio {formatRatio(snap.pelamarPerKuota)} : 1
                                      </p>
                                      {isEasiest && (
                                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#DCFCE7] dark:bg-emerald-950 text-[#15803D] dark:text-[#4ADE80] text-[10px] font-extrabold">
                                          Rasio Terlonggar
                                        </span>
                                      )}
                                    </div>
                                  ) : (
                                    <span className="text-xs text-[#536B64]">-</span>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        )}
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#536B64]">Jenis / Pengadaan</td>
                          {compareDetails.map((d) => (
                            <td key={d.id} className="py-3 px-3 align-top">
                              <span className="font-bold">{d.jenisPengadaan}</span> • {d.jenisFormasi}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#536B64]">Rentang Usia</td>
                          {compareDetails.map((d) => (
                            <td key={d.id} className="py-3 px-3 align-top tabular-nums">
                              {d.usiaMin && d.usiaMax ? `${d.usiaMin} - ${d.usiaMax} tahun` : "-"}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#536B64]">Lokasi Penempatan</td>
                          {compareDetails.map((d) => (
                            <td key={d.id} className="py-3 px-3 align-top text-xs leading-relaxed">
                              {d.lokasiFormasi}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#536B64]">Syarat Dokumen</td>
                          {compareDetails.map((d) => (
                            <td key={d.id} className="py-3 px-3 align-top">
                              <p className="font-bold">{d.persyaratan.length} dokumen</p>
                              <button
                                type="button"
                                onClick={() => handleImportChecklist(d)}
                                className="mt-1.5 inline-flex items-center px-2.5 py-1 rounded-full bg-[#ECFDF5] dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold"
                              >
                                ✓ Impor ke Checklist
                              </button>
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#536B64]">Aksi</td>
                          {compareDetails.map((d) => (
                            <td key={d.id} className="py-3 px-3 align-top">
                              <a
                                href="https://daftar-sscasn.bkn.go.id/login"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center min-h-[38px] px-4 rounded-full bg-[#117560] hover:bg-[#0A5042] text-white text-xs font-bold"
                              >
                                Daftar di SSCASN ↗
                              </a>
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Disclaimer Footer Note */}
      <div className="rounded-2xl bg-[#EDF2EF] dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-4 text-xs text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
        <strong className="text-[#0d1f1b] dark:text-white">Catatan Sumber Data:</strong> Informasi
        daftar formasi di halaman ini disinkronkan secara berkala dari API portal terbuka BKN,
        sedangkan statistik pelamar &amp; submit 22 instansi CASN Nasional 2026 bersumber dari
        infografis resmi BKN per {BKN_PELAMAR_2026_SHORT_AS_OF} (rekap agregat tingkat instansi).
        Seluruh proses pendaftaran resmi tetap dilakukan melalui portal resmi{" "}
        <a
          href="https://sscasn.bkn.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#117560] dark:text-[#5EEAD4] underline"
        >
          sscasn.bkn.go.id
        </a>
        .
      </div>
    </div>
  );
}
