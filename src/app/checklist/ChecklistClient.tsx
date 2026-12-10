"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { StrokeCheckboxVisual, TideProgressBadge } from "@/components/UiMoments";
import {
  SmilArrowRotateIcon,
  SmilCheckAllIcon,
  SmilFolderCheckIcon,
} from "@/components/ThinkUiIcons";

export interface ChecklistItem {
  id: string;
  label: string;
  tip?: string;
  mandatory: boolean;
  checked: boolean;
  group: "core" | "imported" | "custom";
}

export interface ImportedFormasiChecklist {
  formasiId: string;
  namaJabatan: string;
  instansi: string;
  importedAt: string;
}

export const CHECKLIST_STORAGE_KEY = "cpnsbisa_doc_checklist_v1";

const DEFAULT_CORE_ITEMS: ChecklistItem[] = [
  {
    id: "core-ktp",
    label: "e-KTP asli & Kartu Keluarga (KK) terbaru",
    tip: "Pastikan NIK dan nama di e-KTP/KK sama persis dengan ijazah (cek di Dukcapil jika ada beda huruf).",
    mandatory: true,
    checked: false,
    group: "core",
  },
  {
    id: "core-transkrip",
    label: "Scan berwarna Transkrip Nilai asli memuat IPK",
    tip: "Dokumen akademik utama pada penyederhanaan CPNS 2026. Gabungkan seluruh halaman dalam 1 file PDF jernih sesuai batas ukuran SSCASN.",
    mandatory: true,
    checked: false,
    group: "core",
  },
  {
    id: "core-ijazah",
    label: "Scan berwarna Ijazah asli (bukan legalisir)",
    tip: "Format PDF jernih tidak terpotong (siapkan sesuai rincian instansi). Lulusan luar negeri wajib sertakan penyetaraan Kemdiktisaintek/Kemenag.",
    mandatory: true,
    checked: false,
    group: "core",
  },
  {
    id: "core-swafoto",
    label: "Swafoto (selfie) langsung di portal SSCASN saat buat akun",
    tip: "Pastikan pencahayaan terang, kamera HP/laptop jernih, dan wajah terlihat jelas tanpa aksesoris penutup wajah.",
    mandatory: true,
    checked: false,
    group: "core",
  },
  {
    id: "core-lamaran",
    label: "Surat Lamaran & Pernyataan (gabungan atau terpisah) + Meterai Rp10.000",
    tip: "Di CPNS 2026 sejumlah instansi menggabungkan Surat Lamaran & Pernyataan menjadi 1 dokumen. Boleh memakai e-Meterai maupun Meterai Tempel (TTD basah atau e-Sign resmi).",
    mandatory: true,
    checked: false,
    group: "core",
  },
  {
    id: "core-pernyataan",
    label: "Surat Pernyataan Instansi / Tidak Pindah 5 Tahun (jika dipisah instansi)",
    tip: "Periksa format PDF resmi instansi tujuan; jangan mengubah redaksi baku dan perhatikan aturan batas pengabdian 5 tahun pada regulasi 2026.",
    mandatory: false,
    checked: false,
    group: "core",
  },
  {
    id: "core-akreditasi",
    label: "Sertifikat / tangkapan layar Akreditasi Kampus & Prodi saat lulus",
    tip: "Unduh dari BAN-PT, LAM, atau PDDikti sesuai tahun kelulusan jika disyaratkan pada pengumuman instansi tujuan.",
    mandatory: false,
    checked: false,
    group: "core",
  },
  {
    id: "core-pasfoto",
    label: "Pasfoto formal latar belakang merah/biru (hanya jika diminta instansi)",
    tip: "Sesuai kebijakan penyederhanaan berkas CPNS 2026 dari BKN, pasfoto tidak lagi wajib diunggah secara nasional. Siapkan hanya bila instansi tujuan mencantumkan syarat khusus.",
    mandatory: false,
    checked: false,
    group: "core",
  },
  {
    id: "core-khusus",
    label: "Dokumen khusus formasi (STR aktif / Serdik / TOEFL / Surat Disabilitas)",
    tip: "Cek syarat spesifik instansi kamu. Jika melamar tenaga kesehatan tertentu, pastikan STR masih aktif/seumur hidup.",
    mandatory: false,
    checked: false,
    group: "core",
  },
];

interface StoredState {
  items: ChecklistItem[];
  importedMeta: ImportedFormasiChecklist | null;
}

function refreshCoreItems(rawItems: ChecklistItem[]): ChecklistItem[] {
  const checkedMap = new Map(rawItems.map((it) => [it.id, Boolean(it.checked)]));
  const refreshedCore = DEFAULT_CORE_ITEMS.map((def) => ({
    ...def,
    checked: checkedMap.get(def.id) ?? false,
  }));
  const nonCore = rawItems.filter((it) => it.group !== "core");
  return [...refreshedCore, ...nonCore];
}

export function ChecklistClient({
  justImported,
  isLoggedIn = false,
}: {
  justImported: boolean;
  isLoggedIn?: boolean;
}) {
  const [items, setItems] = useState<ChecklistItem[]>(DEFAULT_CORE_ITEMS);
  const [importedMeta, setImportedMeta] = useState<ImportedFormasiChecklist | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [syncState, setSyncState] = useState<"idle" | "saving" | "synced">("idle");
  const [customText, setCustomText] = useState("");
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pushToAccount = (nextItems: ChecklistItem[], nextMeta: ImportedFormasiChecklist | null) => {
    if (!isLoggedIn) return;
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    setSyncState("saving");
    syncTimerRef.current = setTimeout(() => {
      fetch("/api/user/sync", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checklist: { items: nextItems, importedMeta: nextMeta },
        }),
      })
        .then((res) => {
          if (res.ok) setSyncState("synced");
        })
        .catch(() => {});
    }, 350);
  };

  useEffect(() => {
    let localItems: ChecklistItem[] | null = null;
    let localMeta: ImportedFormasiChecklist | null = null;
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredState;
        if (Array.isArray(parsed.items) && parsed.items.length > 0) {
          localItems = refreshCoreItems(parsed.items);
          setItems(localItems);
        }
        if (parsed.importedMeta) {
          localMeta = parsed.importedMeta;
          setImportedMeta(localMeta);
        }
      }
    } catch {
      // ignore invalid storage
    } finally {
      setHydrated(true);
    }

    if (!isLoggedIn) return;
    let active = true;
    fetch("/api/user/sync", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { checklist?: StoredState | null } | null) => {
        if (!active) return;
        const serverCl = data?.checklist;
        if (justImported && localItems) {
          // Fresh formasi import from local browser takes precedence and syncs up immediately
          pushToAccount(localItems, localMeta);
          return;
        }
        if (serverCl && Array.isArray(serverCl.items) && serverCl.items.length > 0) {
          const serverRefreshed = refreshCoreItems(serverCl.items);
          // Merge checked flags (union true) + keep custom items from both sides
          const localChecked = new Map((localItems ?? []).map((it) => [it.id, Boolean(it.checked)]));
          const mergedIds = new Set(serverRefreshed.map((it) => it.id));
          const mergedItems = serverRefreshed.map((it) => ({
            ...it,
            checked: it.checked || Boolean(localChecked.get(it.id)),
          }));
          for (const loc of localItems ?? []) {
            if (loc.group === "custom" && !mergedIds.has(loc.id)) {
              mergedItems.push(loc);
            }
          }
          const mergedMeta = serverCl.importedMeta ?? localMeta;
          setItems(mergedItems);
          setImportedMeta(mergedMeta);
          setSyncState("synced");
          try {
            localStorage.setItem(
              CHECKLIST_STORAGE_KEY,
              JSON.stringify({ items: mergedItems, importedMeta: mergedMeta })
            );
          } catch {
            // ignore
          }
          if (localItems && localItems.some((it) => it.checked || it.group === "custom")) {
            pushToAccount(mergedItems, mergedMeta);
          }
        } else if (localItems) {
          // Seed server with existing local progress
          pushToAccount(localItems, localMeta);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, justImported]);

  const persist = (nextItems: ChecklistItem[], nextMeta: ImportedFormasiChecklist | null) => {
    setItems(nextItems);
    setImportedMeta(nextMeta);
    try {
      localStorage.setItem(
        CHECKLIST_STORAGE_KEY,
        JSON.stringify({ items: nextItems, importedMeta: nextMeta })
      );
    } catch {
      // ignore storage quota errors
    }
    pushToAccount(nextItems, nextMeta);
  };

  const toggleItem = (id: string) => {
    const next = items.map((it) => (it.id === id ? { ...it, checked: !it.checked } : it));
    persist(next, importedMeta);
  };

  const removeItem = (id: string) => {
    const next = items.filter((it) => it.id !== id);
    persist(next, importedMeta);
  };

  const addCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const text = customText.trim().slice(0, 220);
    if (text.length < 3) return;
    const next: ChecklistItem[] = [
      ...items,
      {
        id: `custom-${Date.now()}`,
        label: text,
        mandatory: false,
        checked: false,
        group: "custom",
      },
    ];
    persist(next, importedMeta);
    setCustomText("");
  };

  const clearImported = () => {
    const next = items.filter((it) => it.group !== "imported");
    persist(next, null);
  };

  const resetChecks = () => {
    const next = items.map((it) => ({ ...it, checked: false }));
    persist(next, importedMeta);
  };

  const totalCount = items.length;
  const doneCount = items.filter((it) => it.checked).length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const importedItems = items.filter((it) => it.group === "imported");
  const coreItems = items.filter((it) => it.group === "core");
  const customItems = items.filter((it) => it.group === "custom");

  return (
    <div className="space-y-6">
      {justImported && importedMeta && (
        <div className="rounded-2xl bg-[#DCFCE7] dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 p-4 text-sm font-semibold text-emerald-900 dark:text-emerald-200 flex items-start gap-2.5">
          <SmilFolderCheckIcon className="w-5 h-5 shrink-0 mt-0.5" />
          <span>
            Berhasil mengimpor {importedItems.length} syarat dokumen resmi dari formasi{" "}
            <strong>{importedMeta.namaJabatan}</strong> ({importedMeta.instansi}).
          </span>
        </div>
      )}

      {/* Progress Summary */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <TideProgressBadge pct={hydrated ? pct : 0} />
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-[#117560] dark:text-[#5EEAD4]">
                Kesiapan Seleksi Administrasi
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5 tabular-nums">
                {hydrated ? `${doneCount} dari ${totalCount} dokumen siap (${pct}%)` : "Memuat progres..."}
              </h2>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/formasi"
              className="btn-cpns-tactile inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl text-xs font-semibold"
            >
              Impor Syarat dari Formasi
            </Link>
            <button
              type="button"
              onClick={resetChecks}
              className="btn-cpns-tactile-ghost inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl text-xs font-semibold"
            >
              Reset Centang
            </button>
          </div>
        </div>
        <div className="w-full h-3 rounded-full bg-[#EBF3EF] dark:bg-[#1B2320] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#15803D] dark:bg-[#5EEAD4] transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
          {isLoggedIn ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              {syncState === "saving" ? (
                <>
                  <SmilArrowRotateIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Menyinkronkan progres ke akunmu...</span>
                </>
              ) : (
                <>
                  <SmilCheckAllIcon className="w-4 h-4 shrink-0" />
                  <span>Progres centang otomatis tersinkron ke akun CPNSbisa! kamu di HP &amp; laptop.</span>
                </>
              )}
            </span>
          ) : (
            <>
              Progres centang disimpan otomatis di browser perangkat ini.{" "}
              <a
                href="/api/auth/google?from=register&next=%2Fchecklist"
                className="font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
              >
                Masuk 1 klik Google agar sinkron antar perangkat
              </a>
              .
            </>
          )}
        </p>
      </section>

      {/* Imported Formasi Specific Requirements */}
      {importedMeta && importedItems.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#117560]/40 dark:border-[#6EE0CC]/35 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
                Syarat khusus formasi incaran
              </p>
              <h3 className="text-lg font-extrabold mt-1">{importedMeta.namaJabatan}</h3>
              <p className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                {importedMeta.instansi} • {importedItems.length} dokumen resmi BKN
              </p>
            </div>
            <button
              type="button"
              onClick={clearImported}
              className="inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-[#B91C1C] dark:text-[#F87171] hover:underline"
            >
              Hapus daftar impor ini
            </button>
          </div>

          <div className="space-y-2.5">
            {importedItems.map((item) => (
              <label
                key={item.id}
                className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-colors ${
                  item.checked
                    ? "bg-[#F0FDF4] dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
                    : "bg-[#FAF9F5] dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => toggleItem(item.id)}
                  className="sr-only peer"
                />
                <StrokeCheckboxVisual checked={item.checked} />
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-sm leading-relaxed">
                    <span
                      className={`cpns-stroke-strike ${
                        item.checked
                          ? "cpns-stroke-strike-checked text-[#525E59] dark:text-[#9FB2AA]"
                          : "font-medium text-[#101A17] dark:text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                        item.mandatory
                          ? "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {item.mandatory ? "Wajib" : "Opsional"}
                    </span>
                    {item.checked && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#15803D] dark:text-[#4ADE80]">
                        <SmilFolderCheckIcon className="w-4 h-4 shrink-0" />
                        <span>Siap</span>
                      </span>
                    )}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </section>
      )}

      {/* Official 2026 Simplification Policy Callout */}
      <section
        aria-label="Ringkasan penyederhanaan berkas CPNS 2026"
        className="rounded-2xl bg-[#EBF3EF]/85 dark:bg-[#15221E] border border-[#C6DED4] dark:border-[#28443C] p-5 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
              Update Kebijakan Resmi BKN • CPNS 2026
            </p>
            <h3 className="text-sm sm:text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Penyederhanaan Berkas Administrasi CPNS 2026
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/alat-berkas?tab=emeterai"
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] transition-colors"
            >
              Cek Posisi e-Meterai
            </Link>
            <Link
              href="/generator-surat"
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
            >
              Buat Surat Lamaran
            </Link>
          </div>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-[#24322D] dark:text-[#C5D3CD] leading-relaxed">
          <li className="rounded-xl bg-white/80 dark:bg-[#131917]/80 border border-[#DCE7E1] dark:border-[#25302C] px-3.5 py-2.5">
            <strong className="text-[#101A17] dark:text-[#F2F7F4]">Pasfoto tidak lagi wajib nasional:</strong>{" "}
            cukup siapkan jika pengumuman instansi tujuan masih mensyaratkan secara khusus.
          </li>
          <li className="rounded-xl bg-white/80 dark:bg-[#131917]/80 border border-[#DCE7E1] dark:border-[#25302C] px-3.5 py-2.5">
            <strong className="text-[#101A17] dark:text-[#F2F7F4]">Surat Lamaran &amp; Pernyataan digabung:</strong>{" "}
            di banyak instansi cukup 1 dokumen gabungan (cek format resmi di SSCASN).
          </li>
          <li className="rounded-xl bg-white/80 dark:bg-[#131917]/80 border border-[#DCE7E1] dark:border-[#25302C] px-3.5 py-2.5">
            <strong className="text-[#101A17] dark:text-[#F2F7F4]">Bebas Meterai Tempel atau e-Meterai:</strong>{" "}
            keduanya sah (Rp10.000), dengan TTD basah atau e-Sign bersertifikat resmi.
          </li>
          <li className="rounded-xl bg-white/80 dark:bg-[#131917]/80 border border-[#DCE7E1] dark:border-[#25302C] px-3.5 py-2.5">
            <strong className="text-[#101A17] dark:text-[#F2F7F4]">Transkrip Nilai jadi syarat utama:</strong>{" "}
            pastikan PDF tidak korup/terkunci password sebelum diunggah sebelum 21 Des 2026.
          </li>
        </ul>
      </section>

      {/* Core BKN Standard Documents */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="text-lg font-extrabold">Dokumen Umum Standar SSCASN BKN 2026</h3>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
            Dipisahkan antara dokumen wajib nasional 2026 dan dokumen opsional yang bergantung pada pengumuman instansi tujuan.
          </p>
        </div>
        <div className="space-y-2.5">
          {coreItems.map((item) => (
            <label
              key={item.id}
              className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-colors ${
                item.checked
                  ? "bg-[#F0FDF4] dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
                  : "bg-[#FAF9F5] dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
              }`}
            >
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggleItem(item.id)}
                className="sr-only peer"
              />
              <StrokeCheckboxVisual checked={item.checked} />
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold leading-snug">
                    <span
                      className={`cpns-stroke-strike ${
                        item.checked
                          ? "cpns-stroke-strike-checked text-[#525E59] dark:text-[#9FB2AA]"
                          : "text-[#101A17] dark:text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                  </p>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      item.mandatory
                        ? "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {item.mandatory ? "Wajib" : "Sesuai Formasi"}
                  </span>
                  {item.checked && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#15803D] dark:text-[#4ADE80]">
                      <SmilFolderCheckIcon className="w-4 h-4 shrink-0" />
                      <span>Siap</span>
                    </span>
                  )}
                </div>
                {item.tip && (
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                    {item.tip}
                  </p>
                )}
              </div>
            </label>
          ))}
        </div>
      </section>

      {/* Custom User Notes / Checklist Items */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
        <h3 className="text-lg font-extrabold">Catatan &amp; Checklist Tambahan Kamu</h3>
        <form onSubmit={addCustom} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder="Tambah dokumen atau pengingat (mis. Legalisir akreditasi ke kampus)"
            className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-sm"
          />
          <button
            type="submit"
            className="btn-cpns-tactile min-h-[44px] px-5 rounded-xl text-sm font-semibold shrink-0"
          >
            + Tambah Item
          </button>
        </form>

        {customItems.length > 0 && (
          <div className="space-y-2">
            {customItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C]"
              >
                <label className="flex items-center gap-3 flex-1 min-h-[44px] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleItem(item.id)}
                    className="sr-only peer"
                  />
                  <StrokeCheckboxVisual checked={item.checked} />
                  <p className="text-sm font-semibold leading-snug">
                    <span
                      className={`cpns-stroke-strike ${
                        item.checked ? "cpns-stroke-strike-checked text-[#525E59] dark:text-[#9FB2AA]" : ""
                      }`}
                    >
                      {item.label}
                    </span>
                  </p>
                </label>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label="Hapus item"
                  className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg text-xs font-bold text-[#B91C1C] dark:text-[#F87171] hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
