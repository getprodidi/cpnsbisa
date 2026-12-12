"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { parseBulkQuestionsCsv } from "@/lib/csv";

const SAMPLE_CSV = `topicSlug,content,explanation,sourceNote,A,B,C,D,E,wA,wB,wC,wD,wE
twk-pilar-negara,"Lambang negara Indonesia menurut Pasal 36A UUD NRI Tahun 1945 adalah...","Pasal 36A UUD NRI Tahun 1945 menetapkan Lambang Negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika.","Kisi-kisi TWK BKN: UUD 1945","Sang Merah Putih","Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika","Indonesia Raya","Bendera Pusaka","Bahasa Indonesia",0,5,0,0,0`;

interface BulkImportClientProps {
  packages: Array<{ id: string; title: string }>;
  topics: Array<{ slug: string; name: string; subtestCode: string }>;
}

export function BulkImportClient({ packages, topics }: BulkImportClientProps) {
  const router = useRouter();
  const [packageId, setPackageId] = useState(packages[0]?.id || "");
  const [csvText, setCsvText] = useState("");
  const [importing, setImporting] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [resultMsg, setResultMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const parsed = useMemo(() => {
    if (!csvText.trim()) return { valid: [], errors: [] };
    return parseBulkQuestionsCsv(csvText);
  }, [csvText]);

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCsvText(String(reader.result || ""));
    };
    reader.readAsText(file);
  }

  async function handleCopySlug(slug: string) {
    try {
      await navigator.clipboard.writeText(slug);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug((prev) => (prev === slug ? null : prev)), 1500);
    } catch {
      // ignore clipboard errors
    }
  }

  async function handleCommitImport() {
    if (!packageId || parsed.valid.length === 0) return;
    if (
      parsed.errors.length > 0 &&
      !window.confirm(
        `Ada ${parsed.errors.length} baris error yang akan dilewati. Lanjutkan simpan ${parsed.valid.length} soal valid?`
      )
    ) {
      return;
    }
    setImporting(true);
    setResultMsg(null);
    try {
      const res = await fetch("/api/admin/questions/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId, questions: parsed.valid }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setResultMsg({ type: "err", text: data.error || "Gagal mengimpor soal." });
        return;
      }
      setResultMsg({
        type: "ok",
        text: `Berhasil menambahkan ${data.importedCount} soal ke paket tujuan!`,
      });
      setCsvText("");
      router.refresh();
    } catch {
      setResultMsg({ type: "err", text: "Koneksi bermasalah saat mengimpor soal." });
    } finally {
      setImporting(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold">Import Massal Bank Soal (CSV)</h2>
            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
              Unggah file CSV atau tempel baris CSV. Pratinjau &amp; validasi bobot opsi (0 sampai 5) tampil otomatis sebelum disimpan.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCsvText(SAMPLE_CSV)}
            className="min-h-[44px] px-3.5 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-xs font-semibold hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-[transform,border-color] duration-150 ease-out active:scale-[0.96]"
          >
            Isi Contoh Format CSV
          </button>
        </div>

        {resultMsg && (
          <div
            role={resultMsg.type === "err" ? "alert" : "status"}
            className={`p-3.5 rounded-lg text-sm font-semibold ${
              resultMsg.type === "ok"
                ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
            }`}
          >
            {resultMsg.text}
          </div>
        )}

        {packages.length === 0 ? (
          <div
            role="alert"
            className="p-4 rounded-xl bg-[#FEF3C7] dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs font-semibold text-[#92400E] dark:text-amber-200"
          >
            Belum ada paket tryout di database. Buat paket terlebih dahulu di menu Paket Tryout sebelum mengimpor soal.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="imp-pkg" className="block text-sm font-semibold">
                Paket Tryout Tujuan
              </label>
              <select
                id="imp-pkg"
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4]"
              >
                {packages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="imp-file" className="block text-sm font-semibold">
                Pilih File .csv (opsional)
              </label>
              <input
                id="imp-file"
                type="file"
                accept=".csv,text/csv"
                onChange={handleFileUpload}
                className="w-full min-h-[44px] px-2.5 py-1.5 rounded-lg text-sm bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-[#EBF3EF] file:text-[#0F6855] dark:file:bg-[#172420] dark:file:text-[#5EEAD4] file:cursor-pointer"
              />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="imp-csv" className="block text-sm font-semibold">
            Isi CSV
          </label>
          <p className="text-[11px] font-mono text-[#525E59] dark:text-[#9FB2AA] bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] rounded-lg px-2.5 py-1.5 break-all">
            Header: topicSlug,content,explanation,sourceNote,A,B,C,D,E,wA,wB,wC,wD,wE
          </p>
          <textarea
            id="imp-csv"
            rows={7}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            placeholder="Tempel isi CSV di sini atau klik 'Isi Contoh Format CSV' di atas..."
            className="w-full p-3 rounded-lg text-sm font-mono bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
          />
        </div>

        {parsed.errors.length > 0 && (
          <div
            role="alert"
            className="p-3.5 rounded-lg bg-[#FEE2E2] dark:bg-red-950/50 text-xs font-semibold text-[#B91C1C] dark:text-[#F87171] space-y-1"
          >
            {parsed.errors.map((err, i) => (
              <p key={i}>{err}</p>
            ))}
          </div>
        )}

        {parsed.valid.length > 0 && (
          <div className="space-y-3 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-[#15803D] dark:text-[#4ADE80] tabular-nums">
                  Pratinjau Siap Impor: {parsed.valid.length} soal valid
                </p>
                {parsed.errors.length > 0 && (
                  <p className="text-xs font-semibold text-[#B45309] dark:text-amber-300">
                    Perhatian: {parsed.errors.length} baris error di atas akan dilewati saat menyimpan.
                  </p>
                )}
              </div>
              <button
                type="button"
                disabled={importing || !packageId}
                onClick={handleCommitImport}
                className="min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-sm font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
              >
                {importing ? "Menyimpan ke database..." : `Simpan ${parsed.valid.length} Soal`}
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto space-y-2 pr-1">
              {parsed.valid.map((q, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] text-xs space-y-1"
                >
                  <p className="font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    #{idx + 1} [{q.topicSlug}] {q.content}
                  </p>
                  <p className="text-[#3B4A45] dark:text-[#9FB2AA]">
                    Bobot: {q.options.map((o) => `${o.label}=${o.scoreWeight}`).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Topic Slug Reference */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold">Daftar topicSlug Valid di Database ({topics.length})</h3>
          <span className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
            Klik chip untuk menyalin slug
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => {
            const isCopied = copiedSlug === t.slug;
            return (
              <button
                key={t.slug}
                type="button"
                onClick={() => handleCopySlug(t.slug)}
                title={`Salin ${t.slug} (${t.name})`}
                className={`min-h-[36px] px-2.5 py-1 rounded-lg border text-xs font-mono transition-colors ${
                  isCopied
                    ? "bg-[#117560] border-[#117560] text-white dark:bg-[#5EEAD4] dark:border-[#5EEAD4] dark:text-[#0C100F]"
                    : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                }`}
              >
                {isCopied ? "✓ Tersalin" : `${t.slug} (${t.subtestCode})`}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
