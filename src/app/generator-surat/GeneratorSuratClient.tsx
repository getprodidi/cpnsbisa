"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { InstansiLogo } from "@/components/InstansiLogo";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheckCircle,
  IconDownload,
  IconSearch,
  IconShield,
} from "@/components/Icons";
import {
  BPK_REGIONAL_OPTIONS,
  INSTANSI_SURAT_GUIDES_2026,
  TEMPLATE_LIST,
  buildSuratDocument,
  findInstansiGuide,
  getTemplateMeta,
  type BpkRegionalChoice,
  type DocBlock,
  type DocTemplateId,
  type InstansiSuratGuide,
  type SuratFormData,
} from "@/lib/surat-templates-2026";
import { buildSuratPdfBytes, buildSuratWordHtml } from "@/lib/surat-export";

interface GeneratorSuratClientProps {
  initialInstansi?: string;
  initialJabatan?: string;
  initialLokasi?: string;
  instansiOptions: string[];
}

function getInitialTemplate(initialInstansi: string): DocTemplateId {
  const guide = findInstansiGuide(initialInstansi);
  if (guide?.recommendedTemplateId) return guide.recommendedTemplateId;
  return "lamaran";
}

function getModeBadgeClass(mode: InstansiSuratGuide["mode2026"]): string {
  if (mode === "sscasn_plus_extra") {
    return "bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700";
  }
  if (mode === "sscasn_merged") {
    return "bg-amber-100 text-amber-950 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700";
  }
  return "bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600";
}

function DocumentPreviewBlocks({ blocks }: { blocks: DocBlock[] }) {
  return (
    <>
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "topBadge":
            return (
              <p key={idx} className="text-right text-[11px] text-[#444]">
                {block.text}
              </p>
            );

          case "lampiranHeader":
            return (
              <div key={idx} className="flex justify-end text-[11.5px] leading-[1.4]">
                <div className="w-[260px] space-y-0.5">
                  {block.rows.map((r, ri) =>
                    r.value ? (
                      <div key={ri} className="grid grid-cols-[52px_10px_1fr]">
                        <span>{r.label}</span>
                        <span>:</span>
                        <span className="break-words">{r.value}</span>
                      </div>
                    ) : (
                      <p key={ri} className="font-bold">
                        {r.label}
                      </p>
                    )
                  )}
                </div>
              </div>
            );

          case "dateRight":
            return (
              <p key={idx} className="text-right">
                {block.text}
              </p>
            );

          case "metaRows":
            return (
              <div key={idx} className="space-y-0.5">
                {block.rows.map((r, ri) => (
                  <div key={ri} className="grid grid-cols-[68px_10px_1fr]">
                    <span>{r.label}</span>
                    <span>:</span>
                    <span className={r.boldValue ? "font-bold break-words" : "break-words"}>
                      {r.value}
                    </span>
                  </div>
                ))}
              </div>
            );

          case "addressee": {
            const boldSet = new Set(block.boldIndices ?? []);
            return (
              <div key={idx} className="space-y-0.5">
                {block.lines.map((line, li) => (
                  <p key={li} className={boldSet.has(li) ? "font-bold" : undefined}>
                    {line}
                  </p>
                ))}
              </div>
            );
          }

          case "title":
            return (
              <h3
                key={idx}
                className="text-center font-bold text-[14px] tracking-wide uppercase pt-1 pb-1"
              >
                {block.text}
              </h3>
            );

          case "paragraph":
            return (
              <p
                key={idx}
                className={`${block.justify ? "text-justify" : ""} ${
                  block.bold ? "font-bold" : ""
                }`}
              >
                {block.text}
              </p>
            );

          case "bioRows": {
            const hasLongLabel = block.rows.some((r) => r.label.length > 24);
            return (
              <dl
                key={idx}
                className={`grid ${
                  hasLongLabel
                    ? "grid-cols-[minmax(145px,40%)_10px_1fr]"
                    : "grid-cols-[minmax(125px,33%)_10px_1fr]"
                } gap-y-1 pl-2 text-[12px]`}
              >
                {block.rows.map((row, ri) => (
                  <React.Fragment key={ri}>
                    <dt className="pr-1">{row.label}</dt>
                    <dd>:</dd>
                    <dd className="break-words">{row.value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            );
          }

          case "orderedList":
            return (
              <ol
                key={idx}
                className={`list-decimal pl-6 space-y-1.5 text-[12px] ${
                  block.justify ? "text-justify" : ""
                }`}
              >
                {block.items.map((item, ii) => (
                  <li key={ii}>{item}</li>
                ))}
              </ol>
            );
        }
      })}
    </>
  );
}

export function GeneratorSuratClient({
  initialInstansi = "",
  initialJabatan = "",
  initialLokasi = "",
  instansiOptions,
}: GeneratorSuratClientProps) {
  const formAnchorRef = useRef<HTMLDivElement | null>(null);
  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  const [template, setTemplate] = useState<DocTemplateId>(() =>
    getInitialTemplate(initialInstansi)
  );
  const [form, setForm] = useState<SuratFormData>({
    kotaSurat: "",
    tanggalSurat: todayIso,
    instansi: initialInstansi,
    jabatan: initialJabatan,
    unitPenempatan: initialLokasi,
    jenisFormasi: "Kebutuhan Umum",
    namaLengkap: "",
    nik: "",
    tempatLahir: "",
    tanggalLahir: "",
    jenisKelamin: "Laki-laki",
    agama: "Islam",
    pendidikan: "",
    perguruanTinggi: "",
    alamatDomisili: "",
    noHp: "",
    email: "",
    bpkRegional: "Regional Jawa",
    masaIkatanTahun: "10",
    pimpinanNama: "",
    pimpinanJabatan: "Ketua Yayasan",
    pimpinanLembaga: "",
  });

  const [exporting, setExporting] = useState<"pdf" | "doc" | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [portalQuery, setPortalQuery] = useState("");
  const [showAllPortals, setShowAllPortals] = useState(false);

  const activeTemplateMeta = useMemo(() => getTemplateMeta(template), [template]);
  const activeInstansiGuide = useMemo(() => findInstansiGuide(form.instansi), [form.instansi]);
  const docModel = useMemo(() => buildSuratDocument(template, form), [template, form]);

  const officialTemplates = useMemo(
    () => TEMPLATE_LIST.filter((t) => t.category === "instansi_resmi"),
    []
  );
  const standardTemplates = useMemo(
    () => TEMPLATE_LIST.filter((t) => t.category === "standar_bkn"),
    []
  );

  const filteredPortals = useMemo(() => {
    const modePriority: Record<InstansiSuratGuide["mode2026"], number> = {
      sscasn_plus_extra: 0,
      sscasn_merged: 1,
      cek_pengumuman: 2,
    };
    const prioritized = [...INSTANSI_SURAT_GUIDES_2026].sort(
      (a, b) => modePriority[a.mode2026] - modePriority[b.mode2026]
    );
    const q = portalQuery.trim().toLowerCase();
    if (!q) return prioritized;
    return prioritized.filter(
      (g) =>
        g.canonicalInstansi.toLowerCase().includes(q) ||
        g.shortName.toLowerCase().includes(q) ||
        g.modeLabel.toLowerCase().includes(q)
    );
  }, [portalQuery]);

  function updateField<K extends keyof SuratFormData>(key: K, value: SuratFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrorMsg(null);
    setSuccessMsg(null);
  }

  function handleSelectTemplate(nextId: DocTemplateId) {
    setTemplate(nextId);
    setErrorMsg(null);
    setSuccessMsg(null);
    const meta = getTemplateMeta(nextId);
    if (meta.instansiMatch) {
      setForm((prev) => ({
        ...prev,
        instansi: meta.instansiMatch ?? prev.instansi,
      }));
    }
  }

  function handleSelectInstansiFromDirectory(guide: InstansiSuratGuide) {
    setForm((prev) => ({
      ...prev,
      instansi: guide.canonicalInstansi,
    }));
    if (guide.recommendedTemplateId) {
      setTemplate(guide.recommendedTemplateId);
    }
    setErrorMsg(null);
    setSuccessMsg(null);
    formAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleDownloadPdf() {
    setErrorMsg(null);
    setSuccessMsg(null);
    setExporting("pdf");

    try {
      const pdfBytes = await buildSuratPdfBytes(docModel);
      const blob = new Blob([pdfBytes as unknown as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${docModel.fileSlug}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setSuccessMsg(
        "File PDF A4 bersih (tanpa kotak e-Meterai tercetak) berhasil diunduh."
      );
    } catch (err) {
      console.error(err);
      setErrorMsg("Gagal menyusun file PDF. Silakan coba lagi.");
    } finally {
      setExporting(null);
    }
  }

  function handleDownloadDoc() {
    setErrorMsg(null);
    setSuccessMsg(null);
    setExporting("doc");

    try {
      const html = buildSuratWordHtml(docModel);
      const blob = new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${docModel.fileSlug}.doc`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setSuccessMsg(
        "File Word (.doc) bersih siap edit berhasil diunduh."
      );
    } catch (err) {
      console.error(err);
      setErrorMsg("Gagal membuat file Word. Silakan coba lagi.");
    } finally {
      setExporting(null);
    }
  }

  const inputCls =
    "w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] focus:outline-none focus:ring-2 focus:ring-[#117560] dark:focus:ring-[#5EEAD4]";

  const showJabatanField =
    template === "lamaran" ||
    template === "bpk2026" ||
    template === "kejaksaanJaksa2026" ||
    template === "tidakPindah";
  const showUnitField = template === "lamaran" || template === "tidakPindah";
  const showJenisKelaminField = template === "lamaran" || template === "bpk2026";
  const showAgamaField =
    template === "lamaran" || template === "pernyataan5" || template === "bpk2026";
  const showPendidikanField =
    template === "lamaran" || template === "bpk2026" || template === "tidakPindah";
  const showAlamatField = template !== "kemendikdasmenPersetujuan2026";

  return (
    <div className="space-y-6">
      {/* Top Policy & Privacy Callouts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        <div className="rounded-2xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-800 px-4 py-3.5 space-y-1">
          <p className="text-xs font-extrabold uppercase tracking-wide text-amber-950 dark:text-amber-200">
            Aturan Penting SSCASN CPNS 2026
          </p>
          <p className="text-xs sm:text-[13px] text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
            Pada CPNS 2026, mayoritas instansi (terverifikasi: Kemenkes, Kemendikdasmen,
            Kemdiktisaintek, BPS, BPK, Kejaksaan RI) sudah menghasilkan <strong>Surat Lamaran &amp;
            Pernyataan BKN otomatis</strong> di akun{" "}
            <a
              href="https://sscasn.bkn.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold"
            >
              sscasn.bkn.go.id
            </a>{" "}
            yang <strong>tidak boleh diganti</strong>. Gunakan generator ini untuk template khusus
            instansi yang memang diketik terpisah (seperti BPK 9 Poin &amp; Lampiran III
            Kemendikdasmen) atau sebagai draf acuan.
          </p>
        </div>

        <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] px-4 py-3.5 flex items-start gap-3">
          <IconShield className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#0F6855] dark:text-[#6EE0CC]">
              100% Lokal di Browser &amp; Aman e-Meterai
            </p>
            <p className="text-xs sm:text-[13px] text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
              NIK, nama, dan alamat tidak pernah dikirim ke server. File PDF &amp; Word sengaja
              menyisakan <strong>ruang kosong bersih</strong> di sisi kiri tanda tangan (tanpa kotak
              atau teks &quot;e-Meterai&quot;) agar QR e-Meterai Peruri valid saat verifikasi.
            </p>
          </div>
        </div>
      </div>

      {/* Template Selector: Group 1 Official Instansi 2026 + Group 2 Standard National */}
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
              Template Resmi Instansi 2026 (Redaksi Asli dari Portal .go.id)
            </h2>
            <span className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
              Disalin langsung dari dokumen pengumuman CPNS 2026 resmi
            </span>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
            role="group"
            aria-label="Template resmi instansi CPNS 2026"
          >
            {officialTemplates.map((tpl) => {
              const active = template === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectTemplate(tpl.id)}
                  className={`text-left rounded-2xl border p-4 min-h-[44px] transition-colors ${
                    active
                      ? "bg-white dark:bg-[#131917] border-[#117560] dark:border-[#5EEAD4] ring-2 ring-[#117560]/15 dark:ring-[#5EEAD4]/20"
                      : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EBF3EF] text-[#0F6855] dark:bg-[#1C332D] dark:text-[#6EE0CC]">
                      {tpl.badge}
                    </span>
                    {tpl.instansiMatch && (
                      <InstansiLogo name={tpl.instansiMatch} size="xs" />
                    )}
                  </div>
                  <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                    {tpl.title}
                  </p>
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] mt-1 leading-relaxed">
                    {tpl.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Draf Standar Nasional (Acuan PerBKN 14/2018 &amp; PermenPANRB 6/2024)
            </h2>
            <span className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
              Sesuaikan selalu dengan pengumuman resmi instansi tujuan
            </span>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
            role="group"
            aria-label="Template standar nasional BKN"
          >
            {standardTemplates.map((tpl) => {
              const active = template === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectTemplate(tpl.id)}
                  className={`text-left rounded-2xl border p-4 min-h-[44px] transition-colors ${
                    active
                      ? "bg-white dark:bg-[#131917] border-[#117560] dark:border-[#5EEAD4] ring-2 ring-[#117560]/15 dark:ring-[#5EEAD4]/20"
                      : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                  }`}
                >
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F3F2EC] text-[#3B4A45] dark:bg-[#222D29] dark:text-[#C4D3CC] mb-1.5">
                    {tpl.badge}
                  </span>
                  <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                    {tpl.title}
                  </p>
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] mt-1 leading-relaxed">
                    {tpl.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Split: Form Left (6 cols) + Live A4 Document Preview Right (6 cols) */}
      <div ref={formAnchorRef} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                Isi Data: {activeTemplateMeta.shortTitle}
              </h2>
              <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] mt-0.5">
                Sumber redaksi: {activeTemplateMeta.sourceLabel}
              </p>
            </div>
            {activeTemplateMeta.sourceUrl && (
              <a
                href={activeTemplateMeta.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline min-h-[44px]"
              >
                <span>Berkas Asli (.go.id)</span>
                <IconArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Active template policy callout */}
          <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#2A3733] px-3.5 py-2.5 text-xs text-[#3B4A45] dark:text-[#C5D4CD] leading-relaxed">
            {activeTemplateMeta.policyNote}
          </div>

          <datalist id="cpns-instansi-list">
            {instansiOptions.map((inst) => (
              <option key={inst} value={inst} />
            ))}
          </datalist>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Instansi Selector */}
            <div className="sm:col-span-2 space-y-1">
              <label
                htmlFor="s-instansi"
                className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
              >
                Instansi Tujuan (23 Instansi BKN 2026 atau Ketik Lainnya)
              </label>
              <input
                id="s-instansi"
                list="cpns-instansi-list"
                value={form.instansi}
                onChange={(e) => updateField("instansi", e.target.value)}
                placeholder="Pilih dari daftar 23 instansi CPNS 2026 atau ketik instansi Anda"
                className={inputCls}
              />
            </div>

            {/* Verified Official Instansi Guide Card */}
            {activeInstansiGuide && (
              <div className="sm:col-span-2 rounded-xl bg-[#F4F8F6] dark:bg-[#16221E] border border-[#CADED5] dark:border-[#28443C] p-3.5 space-y-2.5">
                <div className="flex items-start gap-3">
                  <InstansiLogo name={activeInstansiGuide.canonicalInstansi} size="sm" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                        Panduan Resmi 2026: {activeInstansiGuide.shortName}
                      </p>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${getModeBadgeClass(
                          activeInstansiGuide.mode2026
                        )}`}
                      >
                        {activeInstansiGuide.modeLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#3B4A45] dark:text-[#BDD0C8] leading-relaxed">
                      {activeInstansiGuide.summaryNote}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  {activeInstansiGuide.recommendedTemplateId &&
                    activeInstansiGuide.recommendedTemplateId !== template && (
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectTemplate(activeInstansiGuide.recommendedTemplateId!)
                        }
                        className="min-h-[44px] px-3.5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>Pakai Template Resmi {activeInstansiGuide.shortName}</span>
                        <IconArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                  <a
                    href={activeInstansiGuide.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3.5 rounded-lg bg-white dark:bg-[#1B2320] border border-[#CADED5] dark:border-[#2E4C43] text-[#0F6855] dark:text-[#6EE0CC] text-xs font-bold inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Portal Resmi (.go.id)</span>
                    <IconArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  {activeInstansiGuide.officialDocs?.slice(0, 2).map((od) => (
                    <a
                      key={od.url}
                      href={od.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3.5 rounded-lg bg-white dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#2A3733] text-[#24322D] dark:text-[#D8E2DD] text-xs font-semibold inline-flex items-center gap-1 hover:border-[#117560]"
                    >
                      <span>{od.label}</span>
                      <IconArrowUpRight className="w-3 h-3 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Template-specific extra selector: BPK Regional */}
            {template === "bpk2026" && (
              <div className="sm:col-span-2 space-y-1">
                <label
                  htmlFor="s-bpk-regional"
                  className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                >
                  Pilihan Regional Penempatan (BPK TA 2026)
                </label>
                <select
                  id="s-bpk-regional"
                  value={form.bpkRegional}
                  onChange={(e) =>
                    updateField("bpkRegional", e.target.value as BpkRegionalChoice)
                  }
                  className={inputCls}
                >
                  {BPK_REGIONAL_OPTIONS.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Template-specific extra selector: Tidak Pindah 5 vs 10 Tahun */}
            {template === "tidakPindah" && (
              <div className="sm:col-span-2 space-y-1.5">
                <span className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                  Durasi Ikatan Tidak Mengajukan Pindah
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      {
                        val: "10",
                        title: "10 Tahun (PermenPANRB 6/2024)",
                        desc: "Standar umum nasional sejak PNS",
                      },
                      {
                        val: "5",
                        title: "5 Tahun (Ketentuan Khusus 2026)",
                        desc: "Sesuai Kemenkes/Kemendikdasmen/BPK/Kejaksaan",
                      },
                    ] as const
                  ).map((opt) => {
                    const active = form.masaIkatanTahun === opt.val;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => updateField("masaIkatanTahun", opt.val)}
                        className={`text-left rounded-xl border px-3 py-2.5 min-h-[44px] transition-colors ${
                          active
                            ? "bg-[#EBF3EF] dark:bg-[#192C27] border-[#117560] dark:border-[#5EEAD4]"
                            : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#2A3733]"
                        }`}
                      >
                        <p className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4]">
                          {opt.title}
                        </p>
                        <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] mt-0.5">
                          {opt.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Template-specific extra section: Kemendikdasmen Lampiran III Pimpinan Yayasan */}
            {template === "kemendikdasmenPersetujuan2026" && (
              <>
                <div className="sm:col-span-2 pt-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                    Data Pimpinan / Ketua Yayasan (Pemberi Persetujuan)
                  </p>
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="s-pimp-nama"
                    className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                  >
                    Nama Pimpinan / Ketua Yayasan
                  </label>
                  <input
                    id="s-pimp-nama"
                    value={form.pimpinanNama}
                    onChange={(e) => updateField("pimpinanNama", e.target.value)}
                    placeholder="Nama lengkap beserta gelar"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="s-pimp-jabatan"
                    className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                  >
                    Jabatan Pimpinan
                  </label>
                  <input
                    id="s-pimp-jabatan"
                    value={form.pimpinanJabatan}
                    onChange={(e) => updateField("pimpinanJabatan", e.target.value)}
                    placeholder="Contoh: Ketua Yayasan / Kepala Sekolah"
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label
                    htmlFor="s-pimp-lembaga"
                    className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                  >
                    Nama Instansi / Yayasan / Lembaga
                  </label>
                  <input
                    id="s-pimp-lembaga"
                    value={form.pimpinanLembaga}
                    onChange={(e) => updateField("pimpinanLembaga", e.target.value)}
                    placeholder="Contoh: Yayasan Pendidikan Tunas Bangsa"
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                    Data Guru / Pelamar (Penerima Persetujuan)
                  </p>
                </div>
              </>
            )}

            {/* Jabatan & Unit */}
            {showJabatanField && (
              <div className={showUnitField ? "space-y-1" : "sm:col-span-2 space-y-1"}>
                <label
                  htmlFor="s-jabatan"
                  className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                >
                  Jabatan yang Dilamar
                </label>
                <input
                  id="s-jabatan"
                  value={form.jabatan}
                  onChange={(e) => updateField("jabatan", e.target.value)}
                  placeholder={
                    template === "kejaksaanJaksa2026"
                      ? "Jaksa Ahli Pertama"
                      : "Contoh: Pemeriksa Ahli Pertama / Pranata Komputer"
                  }
                  className={inputCls}
                />
              </div>
            )}

            {showUnitField && (
              <div className="space-y-1">
                <label
                  htmlFor="s-unit"
                  className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                >
                  Unit / Lokasi Penempatan
                </label>
                <input
                  id="s-unit"
                  value={form.unitPenempatan}
                  onChange={(e) => updateField("unitPenempatan", e.target.value)}
                  placeholder="Unit kerja sesuai pengumuman"
                  className={inputCls}
                />
              </div>
            )}

            {/* Core Applicant Identity */}
            <div className="space-y-1">
              <label
                htmlFor="s-nama"
                className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
              >
                {template === "bpk2026"
                  ? "Nama Lengkap (Sesuai Ijazah)"
                  : template === "kemendikdasmenPersetujuan2026"
                    ? "Nama Pegawai / Guru"
                    : "Nama Lengkap (Sesuai KTP/Ijazah)"}
              </label>
              <input
                id="s-nama"
                value={form.namaLengkap}
                onChange={(e) => updateField("namaLengkap", e.target.value)}
                placeholder="Nama lengkap sesuai dokumen resmi"
                className={inputCls}
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="s-nik"
                className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
              >
                NIK (16 Digit)
              </label>
              <input
                id="s-nik"
                inputMode="numeric"
                maxLength={16}
                value={form.nik}
                onChange={(e) => updateField("nik", e.target.value.replace(/\D/g, ""))}
                placeholder="16 digit NIK KTP"
                className={`${inputCls} font-mono`}
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="s-tl"
                className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
              >
                Tempat Lahir
              </label>
              <input
                id="s-tl"
                value={form.tempatLahir}
                onChange={(e) => updateField("tempatLahir", e.target.value)}
                placeholder="Kota/Kabupaten kelahiran"
                className={inputCls}
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="s-tgl-lahir"
                className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
              >
                Tanggal Lahir
              </label>
              <input
                id="s-tgl-lahir"
                type="date"
                value={form.tanggalLahir}
                onChange={(e) => updateField("tanggalLahir", e.target.value)}
                className={inputCls}
              />
            </div>

            {showJenisKelaminField && (
              <div className="space-y-1">
                <label
                  htmlFor="s-jk"
                  className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                >
                  Jenis Kelamin
                </label>
                <select
                  id="s-jk"
                  value={form.jenisKelamin}
                  onChange={(e) =>
                    updateField("jenisKelamin", e.target.value as "Laki-laki" | "Perempuan")
                  }
                  className={inputCls}
                >
                  <option value="Laki-laki">
                    {template === "bpk2026" ? "Pria (Laki-laki)" : "Laki-laki"}
                  </option>
                  <option value="Perempuan">
                    {template === "bpk2026" ? "Wanita (Perempuan)" : "Perempuan"}
                  </option>
                </select>
              </div>
            )}

            {showAgamaField && (
              <div className="space-y-1">
                <label
                  htmlFor="s-agama"
                  className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                >
                  Agama
                </label>
                <select
                  id="s-agama"
                  value={form.agama}
                  onChange={(e) => updateField("agama", e.target.value)}
                  className={inputCls}
                >
                  {[
                    "Islam",
                    "Kristen Protestan",
                    "Katolik",
                    "Hindu",
                    "Buddha",
                    "Khonghucu",
                  ].map((ag) => (
                    <option key={ag} value={ag}>
                      {ag}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {showPendidikanField && (
              <div className="space-y-1">
                <label
                  htmlFor="s-pend"
                  className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                >
                  Kualifikasi Pendidikan / Prodi
                </label>
                <input
                  id="s-pend"
                  value={form.pendidikan}
                  onChange={(e) => updateField("pendidikan", e.target.value)}
                  placeholder="Contoh: S-1 Akuntansi / S-1 Ilmu Hukum"
                  className={inputCls}
                />
              </div>
            )}

            {template === "lamaran" && (
              <>
                <div className="space-y-1">
                  <label
                    htmlFor="s-pt"
                    className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                  >
                    Perguruan Tinggi (Opsional)
                  </label>
                  <input
                    id="s-pt"
                    value={form.perguruanTinggi}
                    onChange={(e) => updateField("perguruanTinggi", e.target.value)}
                    placeholder="Kosongkan jika tidak diminta"
                    className={inputCls}
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label
                    htmlFor="s-jenis-formasi"
                    className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                  >
                    Jenis Kebutuhan
                  </label>
                  <select
                    id="s-jenis-formasi"
                    value={form.jenisFormasi}
                    onChange={(e) => updateField("jenisFormasi", e.target.value)}
                    className={inputCls}
                  >
                    {[
                      "Kebutuhan Umum",
                      "Kebutuhan Khusus Lulusan Terbaik (Cum Laude)",
                      "Kebutuhan Khusus Penyandang Disabilitas",
                      "Kebutuhan Khusus Putra/Putri Papua",
                      "Kebutuhan Khusus Diaspora",
                      "Kebutuhan Khusus Putra/Putri Kalimantan",
                    ].map((jf) => (
                      <option key={jf} value={jf}>
                        {jf}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {showAlamatField && (
              <div className="sm:col-span-2 space-y-1">
                <label
                  htmlFor="s-alamat"
                  className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                >
                  Alamat Domisili / KTP
                </label>
                <textarea
                  id="s-alamat"
                  rows={2}
                  value={form.alamatDomisili}
                  onChange={(e) => updateField("alamatDomisili", e.target.value)}
                  placeholder="Nama jalan, RT/RW, Kelurahan, Kecamatan, Kota/Kabupaten"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4] focus:outline-none focus:ring-2 focus:ring-[#117560] dark:focus:ring-[#5EEAD4]"
                />
              </div>
            )}

            {template === "lamaran" && (
              <>
                <div className="space-y-1">
                  <label
                    htmlFor="s-hp"
                    className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                  >
                    No. HP / WhatsApp
                  </label>
                  <input
                    id="s-hp"
                    value={form.noHp}
                    onChange={(e) => updateField("noHp", e.target.value)}
                    placeholder="Nomor telepon aktif"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="s-email"
                    className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                  >
                    Email Aktif
                  </label>
                  <input
                    id="s-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="email@domain.com"
                    className={inputCls}
                  />
                </div>
              </>
            )}

            <div className="space-y-1">
              <label
                htmlFor="s-kota"
                className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
              >
                Kota Pembuatan Surat
              </label>
              <input
                id="s-kota"
                value={form.kotaSurat}
                onChange={(e) => updateField("kotaSurat", e.target.value)}
                placeholder="Contoh: Jakarta / Bandung"
                className={inputCls}
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="s-tgl"
                className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
              >
                Tanggal Surat
              </label>
              <input
                id="s-tgl"
                type="date"
                value={form.tanggalSurat}
                onChange={(e) => updateField("tanggalSurat", e.target.value)}
                className={inputCls}
              />
            </div>
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl px-3.5 py-2.5"
            >
              {errorMsg}
            </p>
          )}
          {successMsg && (
            <p
              role="status"
              className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl px-3.5 py-2.5 w-full"
            >
              <IconCheckCircle className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </p>
          )}

          {/* Export Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              disabled={exporting !== null}
              onClick={handleDownloadPdf}
              className="min-h-[46px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
            >
              <IconDownload className="w-4 h-4 shrink-0" />
              <span>{exporting === "pdf" ? "Menyusun PDF A4..." : "Unduh PDF A4 Bersih"}</span>
            </button>

            <button
              type="button"
              disabled={exporting !== null}
              onClick={handleDownloadDoc}
              className="min-h-[46px] px-4 rounded-xl bg-white dark:bg-[#1B2320] hover:bg-[#F3F2EC] dark:hover:bg-[#222C28] text-[#101A17] dark:text-[#F2F7F4] border border-[#7B8C84] dark:border-[#62786F] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
            >
              <IconDownload className="w-4 h-4 shrink-0" />
              <span>{exporting === "doc" ? "Menyusun Word..." : "Unduh Word (.doc)"}</span>
            </button>
          </div>

          <div className="pt-2 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-wrap items-center justify-between gap-2 text-xs">
            <Link
              href="/alat-berkas"
              className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline inline-flex items-center gap-1"
            >
              <span>Kompres PDF &amp; Pasfoto di Alat Berkas</span>
              <IconArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/checklist"
              className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
            >
              Buka Checklist Berkas
            </Link>
          </div>
        </section>

        {/* Live A4 Paper Sheet Preview (Exact parity with PDF & Word via docModel) */}
        <section
          aria-label="Pratinjau surat A4"
          className="lg:col-span-6 rounded-2xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Pratinjau Kertas A4 (Times New Roman 11pt)
            </span>
            <span className="text-[11px] font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Isi 100% identik dengan PDF &amp; Word
            </span>
          </div>

          {/* Crisp physical A4 paper representation */}
          <div className="rounded-xl bg-white text-[#141414] border border-[#DDDAD0] shadow-sm p-6 sm:p-8 font-serif text-[12.5px] sm:text-[13px] leading-[1.52] space-y-3">
            <DocumentPreviewBlocks blocks={docModel.blocks} />

            {/* Signature block preview */}
            <div className="pt-5 flex justify-end">
              <div className="w-60 space-y-1 text-[12px]">
                {docModel.signature.showDateLine && <p>{docModel.signature.dateLine}</p>}
                <p>{docModel.signature.roleLine}</p>

                {docModel.signature.meteraiMode === "meterai_left" ? (
                  <div className="grid grid-cols-2 gap-2 items-center py-3">
                    <div
                      title="Penanda visual saja; tidak ikut tercetak di PDF maupun Word"
                      className="h-14 border border-dashed border-[#A1A1AA] rounded flex flex-col items-center justify-center text-center px-1 text-[9.5px] leading-tight text-[#666]"
                    >
                      <span>Area Meterai</span>
                      <span>Rp10.000</span>
                    </div>
                    <div className="h-14 flex items-center justify-center text-[10px] italic text-[#888]">
                      (Tanda tangan)
                    </div>
                  </div>
                ) : (
                  <div className="h-16 my-2 border border-dashed border-[#C4C4C8] rounded flex items-center justify-center text-[10px] italic text-[#777] px-2 text-center">
                    (Tanda tangan + cap stempel lembaga)
                  </div>
                )}

                <p className="font-bold">{docModel.signature.signerNameLine}</p>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
            Catatan pratinjau: garis putus-putus di atas hanya penanda posisi pada layar. File PDF
            dan Word yang diunduh dibiarkan <strong>kosong bersih</strong> di area tanda tangan &amp;
            meterai agar tidak bertabrakan dengan QR e-Meterai Peruri atau cap stempel.
          </p>
        </section>
      </div>

      {/* Official 23-Instansi CPNS 2026 Portal & Template Directory */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Direktori Portal Resmi &amp; Status Template 23 Instansi CPNS 2026
            </h2>
            <p className="text-xs sm:text-sm text-[#525E59] dark:text-[#9FB2AA] mt-0.5">
              Klik instansi untuk mengisi alamat tujuan PPK secara otomatis atau buka langsung laman
              pengumuman resmi (.go.id).
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <IconSearch className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={portalQuery}
              onChange={(e) => {
                setPortalQuery(e.target.value);
                if (e.target.value.trim()) setShowAllPortals(true);
              }}
              placeholder="Cari instansi (BPK, Kejaksaan, BPS...)"
              aria-label="Cari portal resmi instansi CPNS 2026"
              className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-xs sm:text-sm text-[#101A17] dark:text-[#F2F7F4]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {(showAllPortals ? filteredPortals : filteredPortals.slice(0, 6)).map((guide) => (
            <article
              key={guide.canonicalInstansi}
              className="rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <InstansiLogo name={guide.canonicalInstansi} size="sm" />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                      {guide.canonicalInstansi}
                    </h3>
                    <span
                      className={`mt-1 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${getModeBadgeClass(
                        guide.mode2026
                      )}`}
                    >
                      {guide.modeLabel}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                  {guide.summaryNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5E3DB] dark:border-[#2A3733]">
                <button
                  type="button"
                  onClick={() => handleSelectInstansiFromDirectory(guide)}
                  className="min-h-[44px] px-3.5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors"
                >
                  {guide.recommendedTemplateId ? "Pakai Template Resmi" : "Pilih Instansi"}
                </button>
                <a
                  href={guide.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3.5 rounded-lg bg-white dark:bg-[#131917] border border-[#CADED5] dark:border-[#2E4C43] text-[#0F6855] dark:text-[#6EE0CC] text-xs font-bold inline-flex items-center gap-1 hover:underline"
                >
                  <span>Portal .go.id</span>
                  <IconArrowUpRight className="w-3.5 h-3.5" />
                </a>
                {guide.officialDocs?.[0] && (
                  <a
                    href={guide.officialDocs[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3 rounded-lg bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#2A3733] text-[#3B4A45] dark:text-[#C5D4CD] text-xs font-semibold inline-flex items-center gap-1 hover:border-[#117560]"
                  >
                    <span>Pengumuman PDF</span>
                    <IconArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {filteredPortals.length > 6 && (
          <div className="pt-1 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllPortals((prev) => !prev)}
              className="min-h-[44px] px-5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] hover:bg-[#EBF3EF] dark:hover:bg-[#22322D] border border-[#CADED5] dark:border-[#2E4C43] text-xs sm:text-sm font-bold text-[#0F6855] dark:text-[#6EE0CC] transition-colors"
            >
              {showAllPortals
                ? "Tampilkan Lebih Ringkas (6 Instansi)"
                : `Tampilkan Semua ${filteredPortals.length} Instansi CPNS 2026`}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
