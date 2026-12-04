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

  async function handleCommitImport() {
    if (!packageId || parsed.valid.length === 0) return;
    setImporting(true);
    setResultMsg(null);
    try {
      const res = await fetch("/api/admin/questions/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId, questions: parsed.valid }),
      });
      const data = await res.json();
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
    } finally {
      setImporting(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold">Import Massal Bank Soal (CSV)</h2>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Unggah file CSV atau tempel baris CSV. Pratinjau &amp; validasi bobot opsi (0 sampai 5) tampil otomatis sebelum disimpan.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCsvText(SAMPLE_CSV)}
            className="min-h-[40px] px-3.5 rounded-lg border border-[#DCE4F0] dark:border-[#263348] text-xs font-semibold hover:border-[#1D5CE5]"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="imp-pkg" className="block text-sm font-semibold">
              Paket Tryout Tujuan
            </label>
            <select
              id="imp-pkg"
              value={packageId}
              onChange={(e) => setPackageId(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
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
              className="w-full min-h-[44px] px-3 py-2 rounded-lg text-sm bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="imp-csv" className="block text-sm font-semibold">
            Isi CSV (Header: topicSlug,content,explanation,sourceNote,A,B,C,D,E,wA,wB,wC,wD,wE)
          </label>
          <textarea
            id="imp-csv"
            rows={7}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            placeholder="Tempel isi CSV di sini atau klik 'Isi Contoh Format CSV' di atas..."
            className="w-full p-3 rounded-lg text-xs font-mono bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348]"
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
          <div className="space-y-3 pt-2 border-t border-[#DCE4F0] dark:border-[#263348]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[#15803D] dark:text-[#4ADE80]">
                Pratinjau Siap Impor: {parsed.valid.length} soal valid
              </p>
              <button
                type="button"
                disabled={importing}
                onClick={handleCommitImport}
                className="min-h-[44px] px-5 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] disabled:opacity-60 text-white text-sm font-semibold"
              >
                {importing ? "Menyimpan ke database..." : `Simpan ${parsed.valid.length} Soal`}
              </button>
            </div>

            <div className="space-y-2">
              {parsed.valid.map((q, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#F4F7FB] dark:bg-[#1E293B] text-xs space-y-1"
                >
                  <p className="font-bold">
                    #{idx + 1} [{q.topicSlug}] {q.content}
                  </p>
                  <p className="text-[#475569] dark:text-[#94A3B8]">
                    Bobot: {q.options.map((o) => `${o.label}=${o.scoreWeight}`).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Topic Slug Reference */}
      <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-3">
        <h3 className="text-sm font-bold">Daftar topicSlug Valid di Database</h3>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <span
              key={t.slug}
              className="px-2.5 py-1 rounded-lg bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348] text-xs font-mono"
            >
              {t.slug} ({t.subtestCode})
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
