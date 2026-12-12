"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { InstansiLogo } from "@/components/InstansiLogo";
import { IconBook } from "@/components/Icons";
import { SmilArrowRotateIcon, SmilSpinnerRingIcon } from "@/components/ThinkUiIcons";
import { SetTargetActionCard } from "@/components/SetTargetActionCard";
import { SkbBreakdownCard, SkbStatusBadge } from "@/components/SkbBadge";
import {
  findInstansiSkbProfile,
  SKB_MODE_OPTIONS,
} from "@/lib/bkn-skb-matrix-2026";
import {
  BknPelamarBoard,
  getTightnessBadge,
  type BknPelamarBoardRow,
} from "@/components/BknPelamarBoard";
import { BKN_PELAMAR_2026_SHORT_AS_OF, BKN_PELAMAR_2026_TOTALS } from "@/lib/bkn-pelamar-2026";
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
  initialJabatan?: string;
  initialLokasi?: string;
  initialJenisFormasi?: string;
  initialSkbMode?: string;
  initialPendidikan?: string;
  initialSort?: string;
  initialItems: FormasiSummaryItem[];
  initialTotal: number;
  initialTotalKebutuhan: number;
  initialHasMore: boolean;
  initialFacets: EventFacets;
  initialDetail: FormasiDetailItem | null;
  isLoggedIn: boolean;
  initialTargetInstansi?: string;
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
        <label
          htmlFor={`filter-combobox-${field}`}
          className="text-xs font-bold text-[#2C3C37] dark:text-[#D8E2DD]"
        >
          {label}
        </label>
        {typeof countHint === "number" && countHint > 0 && (
          <span className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
            {formatNumber(countHint)} opsi
          </span>
        )}
      </div>
      <div className="relative">
        <input
          id={`filter-combobox-${field}`}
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
          className="w-full min-h-[44px] pl-3.5 pr-9 rounded-xl bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#6EE0CC]"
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
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#525E59] dark:text-[#9FB2AA] text-xs"
          >
            ▾
          </span>
        )}
      </div>

      {open && (
        <div className="absolute z-40 mt-1.5 w-full max-h-64 overflow-y-auto rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-xl py-1.5">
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
                className="w-full text-left px-3.5 py-2 text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD] hover:bg-[#EBF3EF] dark:hover:bg-[#1B2320] transition-colors truncate"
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
  initialJabatan = "",
  initialLokasi = "",
  initialJenisFormasi = "",
  initialSkbMode = "",
  initialPendidikan = "",
  initialSort = "default",
  initialItems,
  initialTotal,
  initialTotalKebutuhan,
  initialHasMore,
  initialFacets,
  initialDetail,
  isLoggedIn,
  initialTargetInstansi = "",
}: FormasiExplorerProps) {
  const [events] = useState<CasnEvent[]>(initialEvents);
  const [userTargetInstansi, setUserTargetInstansi] = useState(initialTargetInstansi);
  const [eventId, setEventId] = useState(initialEventId);
  const [facets, setFacets] = useState<EventFacets>(initialFacets);

  // Draft filter inputs
  const [instansi, setInstansi] = useState(initialInstansi);
  const [jabatan, setJabatan] = useState(initialJabatan);
  const [lokasi, setLokasi] = useState(initialLokasi);
  const [jenisFormasi, setJenisFormasi] = useState(initialJenisFormasi);
  const [skbMode, setSkbMode] = useState(initialSkbMode);
  const [pendidikan, setPendidikan] = useState(initialPendidikan);
  const [sort, setSort] = useState(initialSort);
  const [onlySaved, setOnlySaved] = useState(false);
  const [copiedSearchLink, setCopiedSearchLink] = useState(false);

  // Applied filter summary for pills
  const [appliedFilters, setAppliedFilters] = useState({
    instansi: initialInstansi,
    jabatan: initialJabatan,
    lokasi: initialLokasi,
    jenisFormasi: initialJenisFormasi,
    skbMode: initialSkbMode,
    pendidikan: initialPendidikan,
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

  useEffect(() => {
    if (!mobileDetailOpen && !compareOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (compareOpen) setCompareOpen(false);
        else if (mobileDetailOpen) setMobileDetailOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileDetailOpen, compareOpen]);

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
    let localIds: string[] = [];
    try {
      const raw = localStorage.getItem(BOOKMARK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          localIds = parsed.filter((s): s is string => typeof s === "string").slice(0, 50);
          setSavedIds(localIds);
        }
      }
    } catch {
      // ignore storage errors
    }

    if (!isLoggedIn) return;
    let active = true;
    fetch("/api/user/sync", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { savedFormasiIds?: unknown } | null) => {
        if (!active || !data || !Array.isArray(data.savedFormasiIds)) return;
        const serverIds = data.savedFormasiIds.filter((s): s is string => typeof s === "string");
        const merged = Array.from(new Set([...serverIds, ...localIds])).slice(0, 50);
        setSavedIds(merged);
        try {
          localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(merged));
        } catch {
          // ignore
        }
        if (merged.length !== serverIds.length) {
          fetch("/api/user/sync", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ savedFormasiIds: merged }),
          }).catch(() => {});
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [isLoggedIn]);

  const toggleSave = useCallback(
    (id: string, e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      setSavedIds((prev) => {
        const next = prev.includes(id)
          ? prev.filter((x) => x !== id)
          : [...prev, id].slice(0, 50);
        try {
          localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        if (isLoggedIn) {
          fetch("/api/user/sync", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ savedFormasiIds: next }),
          }).catch(() => {});
        }
        return next;
      });
    },
    [isLoggedIn]
  );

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
      skbModeVal: string;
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
        if (opts.skbModeVal) qs.set("skbMode", opts.skbModeVal);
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
          skbMode: opts.skbModeVal,
          pendidikan: opts.pendidikanVal,
        });

        // Keep browser URL query parameters synced so filtered views are shareable
        if (typeof window !== "undefined") {
          const urlParams = new URLSearchParams();
          if (opts.instansiVal) urlParams.set("instansi", opts.instansiVal);
          if (opts.jabatanVal) urlParams.set("jabatan", opts.jabatanVal);
          if (opts.lokasiVal) urlParams.set("lokasi", opts.lokasiVal);
          if (opts.jenisFormasiVal) urlParams.set("jenisFormasi", opts.jenisFormasiVal);
          if (opts.skbModeVal) urlParams.set("skbMode", opts.skbModeVal);
          if (opts.pendidikanVal) urlParams.set("pendidikan", opts.pendidikanVal);
          if (opts.sortVal && opts.sortVal !== "default") urlParams.set("sort", opts.sortVal);
          const nextQuery = urlParams.toString();
          const nextUrl = nextQuery ? `${window.location.pathname}?${nextQuery}` : window.location.pathname;
          window.history.replaceState(null, "", nextUrl);
        }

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
    setSkbMode("");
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
      skbModeVal: "",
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
      skbModeVal: skbMode,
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

  const handleSelectSkbMode = (nextMode: string) => {
    const resolved = skbMode === nextMode ? "" : nextMode;
    setSkbMode(resolved);
    fetchList({
      targetEventId: eventId,
      instansiVal: instansi,
      jabatanVal: jabatan,
      lokasiVal: lokasi,
      jenisFormasiVal: jenisFormasi,
      skbModeVal: resolved,
      pendidikanVal: pendidikan,
      sortVal: sort,
      savedMode: onlySaved,
      savedList: savedIds,
      targetPage: 1,
      append: false,
    });
  };

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchList({
      targetEventId: eventId,
      instansiVal: instansi,
      jabatanVal: jabatan,
      lokasiVal: lokasi,
      jenisFormasiVal: jenisFormasi,
      skbModeVal: skbMode,
      pendidikanVal: pendidikan,
      sortVal: sort,
      savedMode: onlySaved,
      savedList: savedIds,
      targetPage: 1,
      append: false,
    });
  };

  const handleQuickPendidikan = (query: string) => {
    const nextPend = pendidikan.trim().toUpperCase() === query.toUpperCase() ? "" : query;
    setPendidikan(nextPend);
    fetchList({
      targetEventId: eventId,
      instansiVal: instansi,
      jabatanVal: jabatan,
      lokasiVal: lokasi,
      jenisFormasiVal: jenisFormasi,
      skbModeVal: skbMode,
      pendidikanVal: nextPend,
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
    setSkbMode("");
    setPendidikan("");
    setSort("default");
    setOnlySaved(false);
    fetchList({
      targetEventId: eventId,
      instansiVal: "",
      jabatanVal: "",
      lokasiVal: "",
      jenisFormasiVal: "",
      skbModeVal: "",
      pendidikanVal: "",
      sortVal: "default",
      savedMode: false,
      savedList: savedIds,
      targetPage: 1,
      append: false,
    });
  };

  const handleClearSingleFilter = (
    key: "instansi" | "jabatan" | "lokasi" | "jenisFormasi" | "skbMode" | "pendidikan" | "saved"
  ) => {
    const nextInst = key === "instansi" ? "" : appliedFilters.instansi;
    const nextJab = key === "jabatan" ? "" : appliedFilters.jabatan;
    const nextLok = key === "lokasi" ? "" : appliedFilters.lokasi;
    const nextJf = key === "jenisFormasi" ? "" : appliedFilters.jenisFormasi;
    const nextSkb = key === "skbMode" ? "" : appliedFilters.skbMode;
    const nextPend = key === "pendidikan" ? "" : appliedFilters.pendidikan;
    const nextSaved = key === "saved" ? false : onlySaved;

    if (key === "instansi") setInstansi("");
    if (key === "jabatan") setJabatan("");
    if (key === "lokasi") setLokasi("");
    if (key === "jenisFormasi") setJenisFormasi("");
    if (key === "skbMode") setSkbMode("");
    if (key === "pendidikan") setPendidikan("");
    if (key === "saved") setOnlySaved(false);

    fetchList({
      targetEventId: eventId,
      instansiVal: nextInst,
      jabatanVal: nextJab,
      lokasiVal: nextLok,
      jenisFormasiVal: nextJf,
      skbModeVal: nextSkb,
      pendidikanVal: nextPend,
      sortVal: sort,
      savedMode: nextSaved,
      savedList: savedIds,
      targetPage: 1,
      append: false,
    });
  };

  const activeFilterChips: Array<{
    key: "instansi" | "jabatan" | "lokasi" | "jenisFormasi" | "skbMode" | "pendidikan" | "saved";
    label: string;
    value: string;
  }> = [
    ...(appliedFilters.instansi
      ? [{ key: "instansi" as const, label: "Instansi", value: appliedFilters.instansi }]
      : []),
    ...(appliedFilters.jabatan
      ? [{ key: "jabatan" as const, label: "Jabatan", value: appliedFilters.jabatan }]
      : []),
    ...(appliedFilters.lokasi
      ? [{ key: "lokasi" as const, label: "Lokasi", value: appliedFilters.lokasi }]
      : []),
    ...(appliedFilters.jenisFormasi
      ? [{ key: "jenisFormasi" as const, label: "Jenis", value: appliedFilters.jenisFormasi }]
      : []),
    ...(appliedFilters.skbMode
      ? [
          {
            key: "skbMode" as const,
            label: "SKB",
            value:
              SKB_MODE_OPTIONS.find((o) => o.value === appliedFilters.skbMode)?.shortLabel ??
              appliedFilters.skbMode,
          },
        ]
      : []),
    ...(appliedFilters.pendidikan
      ? [{ key: "pendidikan" as const, label: "Pendidikan", value: appliedFilters.pendidikan }]
      : []),
    ...(onlySaved ? [{ key: "saved" as const, label: "Mode", value: "Tersimpan" }] : []),
  ];

  const handleChangeSort = (newSort: string) => {
    setSort(newSort);
    fetchList({
      targetEventId: eventId,
      instansiVal: instansi,
      jabatanVal: jabatan,
      lokasiVal: lokasi,
      jenisFormasiVal: jenisFormasi,
      skbModeVal: skbMode,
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
      skbModeVal: skbMode,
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
      skbModeVal: appliedFilters.skbMode,
      pendidikanVal: appliedFilters.pendidikan,
      sortVal: sort,
      savedMode: onlySaved,
      savedList: savedIds,
      targetPage: page + 1,
      append: true,
    });
  };

  const scrollCarousel = (dir: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const renderDetailContent = () => {
    if (loadingDetail) {
      return (
        <div className="p-6 space-y-5 motion-safe:animate-pulse">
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
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#EBF3EF] dark:bg-[#1B2320] text-[#117560] dark:text-[#5EEAD4] flex items-center justify-center">
            <IconBook className="w-7 h-7" aria-hidden="true" />
          </div>
          <h3 className="text-base font-extrabold text-[#101A17] dark:text-white">
            Pilih Formasi
          </h3>
          <p className="text-sm text-[#525E59] dark:text-[#9FB2AA] max-w-xs mx-auto">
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
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="flex items-start gap-3.5 min-w-0">
            <InstansiLogo name={detail.instansi} size="lg" />
            <div className="min-w-0 space-y-1.5">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#101A17] dark:text-white leading-snug">
                {detail.namaJabatan}
              </h2>
              <p className="text-sm font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                {detail.instansi}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD]">
                  {detail.namaEvent}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD]">
                  {detail.jenisPengadaan}
                </span>
                {detail.jabatanKode && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA]">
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
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Daftar di SSCASN</span>
              </a>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleSave(detail.id)}
                  className={`inline-flex items-center gap-1 min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                    isSaved
                      ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560]/35 dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8]"
                      : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
                  }`}
                >
                  <span>{isSaved ? "Tersimpan" : "Simpan"}</span>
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
                  className={`inline-flex items-center gap-1 min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap disabled:opacity-45 ${
                    compareItems.some((c) => c.id === detail.id)
                      ? "bg-[#117560] dark:bg-[#5EEAD4] border-transparent text-white dark:text-[#0C100F]"
                      : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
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
          <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Kebutuhan Kuota
            </p>
            <p className="text-base font-extrabold text-[#101A17] dark:text-white mt-1 tabular-nums">
              {formatNumber(detail.jumlah)} orang
            </p>
          </div>
          <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Jenis Formasi
            </p>
            <p className="text-base font-extrabold text-[#101A17] dark:text-white mt-1">
              {detail.jenisFormasi}
            </p>
          </div>
          <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Rentang Usia
            </p>
            <p className="text-base font-extrabold text-[#101A17] dark:text-white mt-1 tabular-nums">
              {detail.usiaMin && detail.usiaMax
                ? `${detail.usiaMin} - ${detail.usiaMax} tahun`
                : "Sesuai ketentuan instansi"}
            </p>
          </div>
          <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Estimasi Penghasilan
            </p>
            <p className="text-sm sm:text-base font-extrabold text-emerald-700 dark:text-emerald-400 mt-1 tabular-nums">
              {formatSalaryRange(detail.penghasilanMin, detail.penghasilanMax)}
            </p>
          </div>
        </div>

        {/* 1-Click Target Lock & Safe SKD Score CTA */}
        <SetTargetActionCard
          instansi={detail.instansi}
          jabatan={detail.namaJabatan}
          pelamarPerKuota={detail.instansiPelamar?.pelamarPerKuota ?? null}
          isLoggedIn={isLoggedIn}
          currentTargetInstansi={userTargetInstansi}
          onTargetSaved={(saved) => setUserTargetInstansi(saved)}
          compact
        />

        {/* Contextual Preparation Tools Strip (Pre-filled for this Formasi) */}
        <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#161E1B] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-2.5">
          <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
            Alat Bantu Berkas untuk Formasi Ini
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Link
              href={`/generator-surat?instansi=${encodeURIComponent(detail.instansi)}&jabatan=${encodeURIComponent(detail.namaJabatan)}`}
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
            >
              Buat Surat Lamaran Instansi Ini
            </Link>
            <Link
              href={`/kartu-target?instansi=${encodeURIComponent(detail.instansi)}`}
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] transition-colors"
            >
              Buat Kartu Target PNG
            </Link>
            <Link
              href="/alat-berkas?tab=emeterai"
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD] transition-colors"
            >
              Cek Posisi e-Meterai &amp; PDF
            </Link>
            <Link
              href="/sanggah-administrasi"
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD] transition-colors"
            >
              Template Sanggah Anti-TMS
            </Link>
          </div>
        </div>

        {/* Official BKN Instansi Applicant & Tightness Snapshot */}
        {detail.instansiPelamar && (() => {
          const snap = detail.instansiPelamar;
          const badge = getTightnessBadge(snap.pelamarPerKuota);
          return (
            <div className="rounded-2xl bg-[#F7FAF8] dark:bg-[#161E1B] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#7FD9C8]">
                    Peminat &amp; Keketatan Instansi (BKN)
                  </h3>
                  <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] mt-0.5">
                    Peringkat #{snap.rank} submit nasional • Data per {snap.asOf}
                  </p>
                </div>
                <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${badge.className}`}>
                  {badge.label} ({formatRatio(snap.pelamarPerKuota)} : 1)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 tabular-nums">
                <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-2.5">
                  <p className="text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Pelamar Instansi</p>
                  <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                    {formatNumber(snap.pelamar)}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-2.5">
                  <p className="text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                    Submit ({formatRatio(snap.submitPct)}%)
                  </p>
                  <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                    {formatNumber(snap.submit)}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-2.5">
                  <p className="text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Kuota Instansi</p>
                  <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                    {formatNumber(snap.instansiKuota)}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-2.5">
                  <p className="text-[10px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Submit / Kursi</p>
                  <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                    {formatRatio(snap.submitPerKuota)} : 1
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                Catatan: angka pelamar &amp; submit di atas merupakan total agregat seluruh formasi di{" "}
                <strong className="text-[#101A17] dark:text-[#F2F7F4]">{snap.bknLabel}</strong>{" "}
                sesuai rilis resmi BKN (bukan pelamar per titik jabatan).
              </p>
            </div>
          );
        })()}

        {/* Official 2026 SKB Format & Eliminative Status */}
        {(() => {
          const skbProfile = findInstansiSkbProfile(detail.instansi, detail.eventId);
          return skbProfile ? <SkbBreakdownCard profile={skbProfile} compact /> : null;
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
          <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 flex flex-wrap items-center gap-1.5 text-sm text-[#24322D] dark:text-[#D8E2DD]">
            {detail.lokasiParts.length > 0 ? (
              detail.lokasiParts.map((part, idx) => (
                <React.Fragment key={`${part}-${idx}`}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#525E59] dark:text-[#9FB2AA] font-bold">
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
              <span className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                {detail.groupPendidikan.replaceAll("|", "•")}
              </span>
            )}
          </div>
          {detail.pendidikanList.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {detail.pendidikanList.map((pend) => (
                <span
                  key={pend}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#EBF3EF] dark:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] border border-[#E5E3DB] dark:border-[#25302C]"
                >
                  {pend}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#525E59] dark:text-[#9FB2AA]">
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
            <p className="text-sm text-[#24322D] dark:text-[#D8E2DD] leading-relaxed rounded-2xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4">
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
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8] text-[11px] font-bold hover:bg-[#DFEDE6] dark:hover:bg-[#1E312B] transition-colors"
              >
                Impor ke Checklist Berkas
              </button>
            </div>
            <ol className="space-y-2">
              {detail.persyaratan.map((req, idx) => (
                <li
                  key={req.id}
                  className="rounded-2xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[#117560]/10 dark:bg-[#5EEAD4]/15 text-[#117560] dark:text-[#5EEAD4] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <p className="text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
                      {req.nama.replace(/<\/?[a-z][^>]*>/gi, "").replace(/\s{2,}/g, " ").trim()}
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

        {/* Study bridge card */}
        <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-5 space-y-3.5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Persiapan CPNSbisa! • Gratis Tanpa Login
            </p>
            <h3 className="font-editorial text-lg font-semibold text-[#101A17] dark:text-[#F2F7F4]">
              Incar Formasi Ini? Cek Passing Grade &amp; Uji Soal SKD 2026
            </h3>
            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
              Hitung target skor aman SKD 2026, coba 40 contoh soal interaktif beserta pembahasan,
              atau baca 68 modul kisi-kisi (termasuk 24 formasi SKB) sebelum mulai tryout CAT 110 soal.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={isLoggedIn ? "/tryouts/skd" : "/contoh-soal"}
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
            >
              {isLoggedIn ? "Mulai Tryout SKD" : "Coba 40 Contoh Soal SKD"}
            </Link>
            <Link
              href="/passing-grade"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] text-xs font-semibold transition-colors"
            >
              Passing Grade SKD 2026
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
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] text-xs font-semibold transition-colors"
            >
              {detail.recommendedSkbLabel
                ? `Pelajari ${detail.recommendedSkbLabel}`
                : "Baca 68 Modul Kisi-kisi"}
            </Link>
            <Link
              href={isLoggedIn ? "/calculator" : `/register?instansi=${encodeURIComponent(detail.instansi)}`}
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-semibold transition-colors"
            >
              {isLoggedIn ? "Kalkulator SKD + SKB" : "Daftar & Simpan Target"}
            </Link>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Segmented event tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {events.map((ev) => {
          const active = ev.event_id === eventId;
          return (
            <button
              key={ev.event_id}
              type="button"
              onClick={() => handleSelectEvent(ev.event_id)}
              className={`shrink-0 min-h-[44px] px-4 sm:px-5 rounded-xl text-xs sm:text-sm font-semibold transition-colors border ${
                active
                  ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                  : "bg-white dark:bg-[#131917] text-[#3B4A45] dark:text-[#D8E2DD] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
              }`}
            >
              {ev.nama_event}
            </button>
          );
        })}
      </div>

      {/* Official BKN 2026 applicant and submit board */}
      {pelamarBoardRows.length > 0 && (
        <BknPelamarBoard
          rows={pelamarBoardRows}
          selectedInstansi={appliedFilters.instansi}
          onSelectInstansi={(name) => handleSelectInstansi(name, true)}
          defaultExpanded={false}
          collapsible
        />
      )}

      {/* Horizontal instansi carousel */}
      {facets.instansi.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3 sm:p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA]">
              Filter Cepat Instansi ({facets.instansi.length} instansi)
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Geser instansi ke kiri"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-[#E5E3DB] dark:border-[#25302C] text-sm font-bold hover:bg-[#FAF9F5] dark:hover:bg-[#192220] hover:border-[#117560] transition-colors"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Geser instansi ke kanan"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-[#E5E3DB] dark:border-[#25302C] text-sm font-bold hover:bg-[#FAF9F5] dark:hover:bg-[#192220] hover:border-[#117560] transition-colors"
              >
                ›
              </button>
            </div>
          </div>

          <div className="relative">
            <div
              ref={carouselRef}
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 pr-12 scroll-smooth"
            >
              <button
                type="button"
                onClick={() => handleSelectInstansi("")}
                className={`shrink-0 inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                  instansi === ""
                    ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                    : "bg-[#FAF9F5] dark:bg-[#131917] text-[#3B4A45] dark:text-[#D8E2DD] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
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
                        ? "bg-[#EBF3EF] dark:bg-[#153830]/40 border-[#117560] dark:border-[#5EEAD4] text-[#117560] dark:text-white ring-2 ring-[#117560]/25"
                        : "bg-[#FAF9F5] dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560]"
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
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white dark:from-[#131917] to-transparent"
            />
          </div>

          {selectedInstansiFacet &&
            typeof selectedInstansiFacet.pelamar === "number" &&
            typeof selectedInstansiFacet.submit === "number" &&
            typeof selectedInstansiFacet.pelamarPerKuota === "number" && (() => {
              const badge = getTightnessBadge(selectedInstansiFacet.pelamarPerKuota);
              return (
                <div className="pt-2.5 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
                    <span className="font-extrabold text-[#101A17] dark:text-white">
                      {selectedInstansiFacet.bknLabel || selectedInstansiFacet.name}
                    </span>
                    <span className="text-[#3B4A45] dark:text-[#9FB2AA]">
                      Pelamar:{" "}
                      <strong className="text-[#101A17] dark:text-white">
                        {formatNumber(selectedInstansiFacet.pelamar)}
                      </strong>
                    </span>
                    <span className="text-[#3B4A45] dark:text-[#9FB2AA]">
                      Submit:{" "}
                      <strong className="text-[#117560] dark:text-[#5EEAD4]">
                        {formatNumber(selectedInstansiFacet.submit)} (
                        {formatRatio(selectedInstansiFacet.submitPct ?? 0)}%)
                      </strong>
                    </span>
                    <span className="text-[#3B4A45] dark:text-[#9FB2AA]">
                      Kuota Instansi:{" "}
                      <strong className="text-[#101A17] dark:text-white">
                        {formatNumber(selectedInstansiFacet.kebutuhan)}
                      </strong>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <SkbStatusBadge instansi={selectedInstansiFacet.name} eventId={eventId} />
                    <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-extrabold tabular-nums ${badge.className}`}>
                      {formatRatio(selectedInstansiFacet.pelamarPerKuota)} pelamar / kursi • {badge.label}
                    </span>
                    <span className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA]">
                      BKN {BKN_PELAMAR_2026_SHORT_AS_OF}
                    </span>
                  </div>
                </div>
              );
            })()}
        </div>
      )}

      {/* 4-column searchable combobox filter card */}
      <form
        onSubmit={handleSubmitSearch}
        className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 shadow-xs space-y-4"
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
              className="block text-xs font-bold text-[#24322D] dark:text-[#D8E2DD] mb-1.5"
            >
              Jenis Formasi
            </label>
            <select
              id="filter-jenis-formasi"
              value={jenisFormasi}
              onChange={(e) => setJenisFormasi(e.target.value)}
              className="w-full min-h-[44px] py-2.5 px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560]"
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
              className="min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-xs sm:text-sm font-bold text-[#3B4A45] dark:text-[#D8E2DD] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={loadingList}
              className="btn-cpns-tactile flex-1 xl:flex-none inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl disabled:opacity-60 text-xs sm:text-sm font-extrabold whitespace-nowrap"
            >
              {loadingList && <SmilArrowRotateIcon className="w-4 h-4 shrink-0" />}
              <span>{loadingList ? "Mencari..." : "Cari Formasi"}</span>
            </button>
          </div>
        </div>

        {/* Filter Skema SKB 2026: Full CAT vs SKB Tambahan & Menggugurkan */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold text-[#525E59] dark:text-[#9FB2AA]">
            Filter Skema SKB 2026 (Full CAT vs SKB Tambahan &amp; Status Menggugurkan):
          </p>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap sm:overflow-visible">
            {SKB_MODE_OPTIONS.map((opt) => {
              const active = skbMode === opt.value;
              return (
                <button
                  key={opt.value || "all"}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectSkbMode(opt.value)}
                  className={`shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-transparent"
                      : "bg-[#FAF9F5] dark:bg-[#192220] text-[#24322D] dark:text-[#D8E2DD] border-[#E5E3DB] dark:border-[#2C3A34] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                  }`}
                >
                  {opt.value === "full_cat" && (
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full ${active ? "bg-white dark:bg-[#0C100F]" : "bg-[#117560] dark:bg-[#5EEAD4]"}`}
                    />
                  )}
                  {opt.value === "tambahan_non_gugur" && (
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full ${active ? "bg-white dark:bg-[#0C100F]" : "bg-amber-600 dark:bg-amber-400"}`}
                    />
                  )}
                  {opt.value === "tambahan_gugur" && (
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full ${active ? "bg-white dark:bg-[#0C100F]" : "bg-rose-600 dark:bg-rose-400"}`}
                    />
                  )}
                  <span>{opt.shortLabel}</span>
                  <span className="opacity-75 tabular-nums">({opt.count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 1-Tap Quick Education Filter Chips (Mobile-First for 65% Android Traffic) */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold text-[#525E59] dark:text-[#9FB2AA]">
            Filter cepat jurusan populer (1 ketuk):
          </p>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap sm:overflow-visible">
            {[
              { label: "SMA / SLTA", query: "SLTA" },
              { label: "SMK", query: "SMK" },
              { label: "S-1 Hukum", query: "S-1 HUKUM" },
              { label: "S-1 Manajemen", query: "S-1 MANAJEMEN" },
              { label: "S-1 Akuntansi", query: "S-1 AKUNTANSI" },
              { label: "S-1 Informatika", query: "S-1 TEKNIK INFORMATIKA" },
              { label: "S-1 Ilmu Komunikasi", query: "S-1 ILMU KOMUNIKASI" },
              { label: "Profesi Ners", query: "PROFESI NERS" },
              { label: "Profesi Dokter", query: "PROFESI DOKTER" },
            ].map((chip) => {
              const active = pendidikan.trim().toUpperCase() === chip.query;
              return (
                <button
                  key={chip.query}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleQuickPendidikan(chip.query)}
                  className={`shrink-0 min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-transparent"
                      : "bg-[#FAF9F5] dark:bg-[#192220] text-[#24322D] dark:text-[#D8E2DD] border-[#E5E3DB] dark:border-[#2C3A34] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="sort-formasi" className="text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA]">
              Urutkan:
            </label>
            <select
              id="sort-formasi"
              value={sort}
              onChange={(e) => handleChangeSort(e.target.value)}
              className="min-h-[44px] py-2.5 px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4]"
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

            {pelamarBoardRows.length > 0 && (
              <button
                type="button"
                aria-pressed={sort === "ketat_asc"}
                onClick={() => handleChangeSort(sort === "ketat_asc" ? "default" : "ketat_asc")}
                className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold border transition-colors ${
                  sort === "ketat_asc"
                    ? "bg-[#117560] dark:bg-[#5EEAD4] border-[#117560] dark:border-[#5EEAD4] text-white dark:text-[#0C100F]"
                    : "bg-[#EBF3EF] dark:bg-[#172420] border-[#C6DED4] dark:border-[#2A423A] text-[#0F6855] dark:text-[#7FD9C8] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                }`}
              >
                {sort === "ketat_asc" ? "✓ Paling Longgar / Sepi" : "Urut Paling Sepi"}
              </button>
            )}

            <Link
              href="/formasi-sepi"
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#131917] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560] transition-colors"
            >
              Radar Top 20 Sepi
            </Link>

            <button
              type="button"
              onClick={handleToggleSavedMode}
              className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold border transition-colors ${
                onlySaved
                  ? "bg-[#117560] dark:bg-[#5EEAD4] border-[#117560] dark:border-[#5EEAD4] text-white dark:text-[#0C100F]"
                  : "bg-[#FAF9F5] dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
              }`}
            >
              Tersimpan ({savedIds.length})
            </button>

            <button
              type="button"
              onClick={async () => {
                const urlParams = new URLSearchParams();
                if (appliedFilters.instansi) urlParams.set("instansi", appliedFilters.instansi);
                if (appliedFilters.jabatan) urlParams.set("jabatan", appliedFilters.jabatan);
                if (appliedFilters.lokasi) urlParams.set("lokasi", appliedFilters.lokasi);
                if (appliedFilters.jenisFormasi) urlParams.set("jenisFormasi", appliedFilters.jenisFormasi);
                if (appliedFilters.skbMode) urlParams.set("skbMode", appliedFilters.skbMode);
                if (appliedFilters.pendidikan) urlParams.set("pendidikan", appliedFilters.pendidikan);
                if (sort && sort !== "default") urlParams.set("sort", sort);
                const qs = urlParams.toString();
                const shareUrl = `${window.location.origin}/formasi${qs ? `?${qs}` : ""}`;
                try {
                  await navigator.clipboard.writeText(shareUrl);
                } catch {
                  const ta = document.createElement("textarea");
                  ta.value = shareUrl;
                  document.body.appendChild(ta);
                  ta.select();
                  document.execCommand("copy");
                  document.body.removeChild(ta);
                }
                setCopiedSearchLink(true);
                setTimeout(() => setCopiedSearchLink(false), 2200);
              }}
              className="min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border border-[#C6DED4] dark:border-[#2A423A] bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors"
            >
              {copiedSearchLink ? "✓ Link Pencarian Tersalin" : "Salin Link Pencarian"}
            </button>
          </div>
          {savedIds.length > 0 && (
            <p className="text-[11.5px] text-[#525E59] dark:text-[#9FB2AA]">
              {isLoggedIn ? (
                <span className="font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  ✓ Formasi tersimpan otomatis sinkron ke akunmu
                </span>
              ) : (
                <>
                  Tersimpan di browser ini saja.{" "}
                  <a
                    href="/api/auth/google?from=register&next=%2Fformasi"
                    className="font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
                  >
                    Masuk 1 klik Google agar sinkron di HP &amp; laptop
                  </a>
                </>
              )}
            </p>
          )}
        </div>
      </form>

      {/* Status Bar + Dismissible Active Filter Chips (Pollwise-inspired clarity) */}
      <div ref={resultsRef} className="space-y-2.5 px-1 scroll-mt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-lg bg-white dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] text-xs font-bold tabular-nums">
              Total {formatNumber(total)} formasi
            </span>
            <span className="px-3 py-1 rounded-lg bg-white dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#525E59] dark:text-[#D8E2DD] text-xs font-semibold tabular-nums">
              {formatNumber(totalKebutuhan)} total kebutuhan
            </span>
          </div>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
            Menampilkan {formatNumber(items.length)} dari {formatNumber(total)} formasi
          </p>
        </div>

        {activeFilterChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Filter aktif">
            {activeFilterChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => handleClearSingleFilter(chip.key)}
                title={`Hapus filter ${chip.label}`}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8] hover:border-[#117560] transition-colors max-w-full"
              >
                <span className="text-[#525E59] dark:text-[#9FB2AA] font-medium">{chip.label}:</span>
                <span className="truncate max-w-[200px]">{chip.value}</span>
                <span aria-hidden="true" className="text-[11px] opacity-75">
                  ✕
                </span>
              </button>
            ))}
            {activeFilterChips.length > 1 && (
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-2.5 text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4] underline underline-offset-2"
              >
                Reset semua
              </button>
            )}
          </div>
        )}
      </div>

      {/* Error banner */}
      {listError && (
        <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 p-4 text-sm text-rose-700 dark:text-rose-200">
          {listError}
        </div>
      )}

      {/* 2-column master-detail split view */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Card List */}
        <div className="lg:col-span-5 space-y-3">
          {loadingList ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 motion-safe:animate-pulse space-y-3"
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
            <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-8 text-center space-y-3">
              <p className="text-base font-extrabold text-[#101A17] dark:text-white">
                {onlySaved
                  ? "Belum ada formasi tersimpan di seleksi ini"
                  : "Tidak ada formasi yang cocok dengan filter"}
              </p>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                Coba kurangi kata kunci, ganti jurusan pendidikan, atau klik Reset untuk melihat
                semua formasi.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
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
                        ? "bg-[#F3F2EC] dark:bg-[#172320] border-[#117560] dark:border-[#6EE0CC]/60 ring-1 ring-[#117560]/20"
                        : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]/60"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-3 min-w-0">
                        <InstansiLogo name={item.instansi} size="md" />
                        <div className="min-w-0">
                          <h3 className="text-sm font-extrabold text-[#101A17] dark:text-white leading-snug line-clamp-2 group-hover:text-[#117560] dark:group-hover:text-[#5EEAD4] transition-colors">
                            {item.namaJabatan}
                          </h3>
                          <p className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA] truncate mt-0.5">
                            {item.instansi}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => toggleSave(item.id, e)}
                        aria-label={isSaved ? "Hapus dari simpanan" : "Simpan formasi"}
                        className={`w-11 h-11 rounded-xl flex items-center justify-center text-base shrink-0 border transition-colors ${
                          isSaved
                            ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560]/30 dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8]"
                            : "border-transparent text-[#525E59] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
                        }`}
                      >
                        {isSaved ? (
                          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                            <path d="M5 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14l-5-3-5 3V4Z" />
                          </svg>
                        ) : (
                          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4">
                            <path d="M5 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14l-5-3-5 3V4Z" />
                          </svg>
                        )}
                      </button>
                    </div>

                    <p
                      className="text-xs text-[#525E59] dark:text-[#9FB2AA] line-clamp-2 leading-relaxed"
                      title={item.lokasiFormasi}
                    >
                      Lokasi: {item.lokasiFormasi}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD]">
                        {item.jenisPengadaan}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD]">
                        {item.jenisFormasi}
                      </span>
                      <SkbStatusBadge instansi={item.instansi} eventId={item.eventId} />
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
                        {formatNumber(item.jumlah)} kebutuhan
                      </span>
                      {salShort && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
                          {salShort}
                        </span>
                      )}
                      {instStat &&
                        typeof instStat.pelamar === "number" &&
                        typeof instStat.pelamarPerKuota === "number" &&
                        ratioBadge && (
                          <span
                            title={`Agregat instansi (BKN ${BKN_PELAMAR_2026_SHORT_AS_OF}): ${formatNumber(instStat.pelamar)} pelamar, ${formatNumber(instStat.submit ?? 0)} submit untuk ${formatNumber(instStat.kebutuhan)} kursi`}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${ratioBadge.className}`}
                          >
                            Instansi {formatRatio(instStat.pelamarPerKuota)}:1
                          </span>
                        )}
                    </div>
                    <div className="pt-1 flex items-center justify-between gap-2 border-t border-[#EDF2EF] dark:border-[#25302C]">
                      <span className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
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
                        className={`min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border transition-colors disabled:opacity-40 ${
                          compareItems.some((c) => c.id === item.id)
                            ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-transparent"
                            : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD] hover:border-[#117560]"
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
                  className="btn-cpns-tactile-ghost w-full inline-flex items-center justify-center gap-2 min-h-[46px] rounded-2xl text-sm font-bold disabled:opacity-60"
                >
                  {loadingMore && <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />}
                  <span>
                    {loadingMore
                      ? "Memuat formasi lainnya..."
                      : `Muat 20 Formasi Lainnya (${formatNumber(total - items.length)} tersisa)`}
                  </span>
                </button>
              )}
            </>
          )}
        </div>

        {/* RIGHT COLUMN: Sticky Detail Panel (Desktop) */}
        <div className="hidden lg:block lg:col-span-7 sticky top-5">
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-xs max-h-[calc(100vh-2.5rem)] overflow-y-auto">
            {renderDetailContent()}
          </div>
        </div>
      </div>

      {/* Mobile detail slide-up modal */}
      {mobileDetailOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end justify-center"
          onClick={() => setMobileDetailOpen(false)}
        >
          <div
            className="w-full max-h-[90vh] rounded-t-2xl bg-white dark:bg-[#131917] border-t border-[#E5E3DB] dark:border-[#25302C] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-3.5 bg-white/95 dark:bg-[#131917]/95 backdrop-blur-sm border-b border-[#E5E3DB] dark:border-[#25302C]">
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

      {/* Floating compare tray */}
      {compareItems.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-3xl rounded-2xl bg-[#131917] text-[#F2F7F4] border border-[#25302C] shadow-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-[#7FD9C8] text-xs font-bold shrink-0">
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
              className="min-h-[44px] px-4 rounded-xl bg-[#5EEAD4] hover:bg-[#34D8C1] disabled:opacity-45 text-[#0C100F] text-xs font-semibold transition-colors"
            >
              {compareItems.length < 2 ? "Pilih min. 2 formasi" : "Lihat Perbandingan"}
            </button>
          </div>
        </div>
      )}

      {/* Side-by-side comparison modal */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="w-full max-w-5xl max-h-[90vh] rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 sm:px-6 py-4 border-b border-[#E5E3DB] dark:border-[#25302C] flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold">
                  Perbandingan Formasi Side-by-Side ({compareItems.length} Formasi)
                </h2>
                <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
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
                <p className="py-12 text-center text-sm text-[#525E59]">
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
                        <tr className="border-b border-[#E5E3DB] dark:border-[#25302C]">
                          <th className="py-3 pr-4 text-xs font-bold text-[#525E59] w-36 align-top">
                            Kriteria
                          </th>
                          {compareDetails.map((d) => (
                            <th key={d.id} className="py-3 px-3 align-top min-w-[220px]">
                              <p className="text-sm font-extrabold text-[#101A17] dark:text-white leading-snug">
                                {d.namaJabatan}
                              </p>
                              <p className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
                                {d.instansi}
                              </p>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C] text-xs sm:text-sm">
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#525E59]">Estimasi Gaji</td>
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
                          <td className="py-3 pr-4 font-bold text-[#525E59]">Kebutuhan Kuota</td>
                          {compareDetails.map((d) => {
                            const isBest = maxQuota > 0 && d.jumlah === maxQuota;
                            return (
                              <td key={d.id} className="py-3 px-3 align-top">
                                <p className="font-extrabold tabular-nums">
                                  {formatNumber(d.jumlah)} orang
                                </p>
                                {isBest && (
                                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4] text-[10px] font-extrabold">
                                    Kuota Terbanyak
                                  </span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                        {compareDetails.some((d) => Boolean(d.instansiPelamar)) && (
                          <tr>
                            <td className="py-3 pr-4 font-bold text-[#525E59]">
                              Pelamar Instansi
                              <span className="block text-[10px] font-medium text-[#525E59]/80">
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
                                      <p className="font-extrabold text-[#101A17] dark:text-white">
                                        {formatNumber(snap.pelamar)} pelamar
                                      </p>
                                      <p className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA]">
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
                                    <span className="text-xs text-[#525E59]">-</span>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        )}
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#525E59]">Skema SKB 2026</td>
                          {compareDetails.map((d) => {
                            const skb = findInstansiSkbProfile(d.instansi, d.eventId);
                            return (
                              <td key={d.id} className="py-3 px-3 align-top space-y-1">
                                {skb ? (
                                  <>
                                    <SkbStatusBadge instansi={d.instansi} eventId={d.eventId} variant="detailed" />
                                    <p className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA] leading-snug">
                                      {skb.disqualifyingSummary}
                                    </p>
                                  </>
                                ) : (
                                  <span className="text-xs text-[#525E59]">-</span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#525E59]">Jenis / Pengadaan</td>
                          {compareDetails.map((d) => (
                            <td key={d.id} className="py-3 px-3 align-top">
                              <span className="font-bold">{d.jenisPengadaan}</span> • {d.jenisFormasi}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#525E59]">Rentang Usia</td>
                          {compareDetails.map((d) => (
                            <td key={d.id} className="py-3 px-3 align-top tabular-nums">
                              {d.usiaMin && d.usiaMax ? `${d.usiaMin} - ${d.usiaMax} tahun` : "-"}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#525E59]">Lokasi Penempatan</td>
                          {compareDetails.map((d) => (
                            <td key={d.id} className="py-3 px-3 align-top text-xs leading-relaxed">
                              {d.lokasiFormasi}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-bold text-[#525E59]">Syarat Dokumen</td>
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
                          <td className="py-3 pr-4 font-bold text-[#525E59]">Aksi</td>
                          {compareDetails.map((d) => (
                            <td key={d.id} className="py-3 px-3 align-top">
                              <a
                                href="https://daftar-sscasn.bkn.go.id/login"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
                              >
                                Daftar di SSCASN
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
      <div className="rounded-2xl bg-[#F3F2EC] dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
        <strong className="text-[#101A17] dark:text-white">Catatan Sumber Data:</strong> Informasi
        daftar formasi di halaman ini disinkronkan secara berkala dari API portal terbuka BKN,
        sedangkan statistik pelamar &amp; submit {BKN_PELAMAR_2026_TOTALS.instansiCount} instansi CASN Nasional 2026 bersumber dari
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
