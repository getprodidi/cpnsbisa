"use client";

import React, { useMemo, useState } from "react";
import type { PDFFont } from "pdf-lib";
import { SmilConfirmIcon, SmilDownloadIcon, SmilSpinnerRingIcon } from "@/components/ThinkUiIcons";

type DocTemplate = "lamaran" | "pernyataan";

interface SuratFormState {
  nama: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: string;
  agama: string;
  pendidikan: string;
  jabatan: string;
  instansi: string;
  alamat: string;
  kontak: string;
  kotaSurat: string;
  tanggalSurat: string;
}

const DEFAULT_FORM: SuratFormState = {
  nama: "",
  tempatLahir: "",
  tanggalLahir: "",
  jenisKelamin: "Laki-laki",
  agama: "Islam",
  pendidikan: "",
  jabatan: "",
  instansi: "",
  alamat: "",
  kontak: "",
  kotaSurat: "Jakarta",
  tanggalSurat: "10 Desember 2026",
};

const FIVE_POINTS_BKN = [
  "Tidak pernah dipidana dengan pidana penjara berdasarkan putusan pengadilan yang sudah mempunyai kekuatan hukum tetap karena melakukan tindak pidana dengan pidana penjara 2 (dua) tahun atau lebih;",
  "Tidak pernah diberhentikan dengan hormat tidak atas permintaan sendiri atau tidak dengan hormat sebagai Calon PNS, PNS, PPPK, prajurit Tentara Nasional Indonesia, anggota Kepolisian Negara Republik Indonesia, atau diberhentikan tidak dengan hormat sebagai pegawai swasta;",
  "Tidak berkedudukan sebagai Calon PNS, PNS, prajurit Tentara Nasional Indonesia, atau anggota Kepolisian Negara Republik Indonesia;",
  "Tidak menjadi anggota atau pengurus partai politik atau terlibat politik praktis;",
  "Bersedia ditempatkan di seluruh wilayah Negara Kesatuan Republik Indonesia atau negara lain yang ditentukan oleh Instansi Pemerintah.",
];

const LAMPIRAN_LAMARAN = [
  "Scan Kartu Tanda Penduduk (KTP) elektronik asli atau surat keterangan perekaman kependudukan;",
  "Scan Transkrip Nilai asli dan Ijazah asli sesuai kualifikasi pendidikan jabatan yang dilamar;",
  "Surat Pernyataan Instansi / 5 Poin yang telah ditandatangani dan dibubuhi e-Meterai atau Meterai Tempel Rp10.000;",
  "Dokumen persyaratan tambahan sesuai pengumuman instansi tujuan (seperti sertifikat/akreditasi/pasfoto jika dipersyaratkan).",
];

function toWinAnsi(raw: string): string {
  return raw
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, " ");
}

function wrapText(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const words = toWinAnsi(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function SuratCpnsGenerator() {
  const [template, setTemplate] = useState<DocTemplate>("lamaran");
  const [form, setForm] = useState<SuratFormState>(DEFAULT_FORM);
  const [generating, setGenerating] = useState(false);
  const [lastPdfKb, setLastPdfKb] = useState<string | null>(null);
  const [downloadSeq, setDownloadSeq] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const updateField = (key: keyof SuratFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const filled = useMemo(() => {
    const f = (v: string, fallback: string) => (v.trim() ? v.trim() : fallback);
    return {
      nama: f(form.nama, "[Nama Lengkap Sesuai Ijazah]"),
      ttl: `${f(form.tempatLahir, "[Tempat Lahir]")}, ${f(form.tanggalLahir, "[Tanggal Lahir]")}`,
      jenisKelamin: f(form.jenisKelamin, "Laki-laki"),
      agama: f(form.agama, "Islam"),
      pendidikan: f(form.pendidikan, "[Pendidikan / Jurusan]"),
      jabatan: f(form.jabatan, "[Jabatan yang Dilamar]"),
      instansi: f(form.instansi, "[Nama Kementerian / Lembaga / Pemda]"),
      alamat: f(form.alamat, "[Alamat Lengkap Sesuai KTP]"),
      kontak: f(form.kontak, "[Nomor HP / Email Aktif]"),
      kotaSurat: f(form.kotaSurat, "Jakarta"),
      tanggalSurat: f(form.tanggalSurat, "6 Desember 2026"),
    };
  }, [form]);

  const handleDownloadPdf = async () => {
    setGenerating(true);
    setErrorMsg(null);
    try {
      const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([595.28, 841.89]); // A4 portrait
      const regular = await pdfDoc.embedFont(StandardFonts.TimesRoman);
      const bold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);

      const marginX = 58;
      const contentWidth = 595.28 - marginX * 2;
      const ink = rgb(0.08, 0.1, 0.1);
      const muted = rgb(0.35, 0.38, 0.38);
      let y = 786;

      const drawWrapped = (
        text: string,
        opts: { font?: PDFFont; size?: number; x?: number; maxW?: number; lineH?: number } = {}
      ) => {
        const font = opts.font ?? regular;
        const size = opts.size ?? 11;
        const x = opts.x ?? marginX;
        const maxW = opts.maxW ?? contentWidth;
        const lineH = opts.lineH ?? 16;
        const lines = wrapText(text, font, size, maxW);
        for (const line of lines) {
          page.drawText(line, { x, y, size, font, color: ink });
          y -= lineH;
        }
      };

      const drawKeyVal = (label: string, value: string) => {
        const labelX = marginX + 16;
        const colonX = marginX + 148;
        const valX = marginX + 160;
        const maxValW = contentWidth - 160;
        const lines = wrapText(value, regular, 11, maxValW);
        page.drawText(toWinAnsi(label), { x: labelX, y, size: 11, font: regular, color: ink });
        page.drawText(":", { x: colonX, y, size: 11, font: regular, color: ink });
        lines.forEach((line, idx) => {
          page.drawText(line, { x: valX, y: y - idx * 15, size: 11, font: regular, color: ink });
        });
        y -= Math.max(1, lines.length) * 15 + 2;
      };

      if (template === "lamaran") {
        // Date right aligned
        const dateStr = toWinAnsi(`${filled.kotaSurat}, ${filled.tanggalSurat}`);
        const dateW = regular.widthOfTextAtSize(dateStr, 11);
        page.drawText(dateStr, { x: 595.28 - marginX - dateW, y, size: 11, font: regular, color: ink });
        y -= 26;

        drawWrapped("Perihal : Lamaran Seleksi Calon Pegawai Negeri Sipil (CPNS) Tahun 2026", {
          font: bold,
          size: 11,
        });
        y -= 8;

        drawWrapped("Kepada Yth.");
        drawWrapped(`Pejabat Pembina Kepegawaian ${filled.instansi}`, { font: bold });
        drawWrapped("di Tempat");
        y -= 10;

        drawWrapped("Dengan hormat,");
        y -= 4;
        drawWrapped(
          "Yang bertanda tangan di bawah ini, saya mengajukan permohonan untuk mengikuti seleksi pengadaan Calon Pegawai Negeri Sipil (CPNS) Tahun Anggaran 2026 dengan data sebagai berikut:"
        );
        y -= 6;

        drawKeyVal("Nama Lengkap", filled.nama);
        drawKeyVal("Tempat, Tanggal Lahir", filled.ttl);
        drawKeyVal("Jenis Kelamin", filled.jenisKelamin);
        drawKeyVal("Agama", filled.agama);
        drawKeyVal("Pendidikan / Jurusan", filled.pendidikan);
        drawKeyVal("Jabatan yang Dilamar", filled.jabatan);
        drawKeyVal("Alamat Domisili", filled.alamat);
        drawKeyVal("Nomor HP / Email", filled.kontak);
        y -= 8;

        drawWrapped("Sebagai bahan pertimbangan, bersama ini saya lampirkan dokumen persyaratan berikut:");
        y -= 4;
        LAMPIRAN_LAMARAN.forEach((item, idx) => {
          const numText = `${idx + 1}.`;
          page.drawText(numText, { x: marginX + 12, y, size: 10.5, font: regular, color: ink });
          drawWrapped(item, { x: marginX + 30, maxW: contentWidth - 30, size: 10.5, lineH: 15 });
          y -= 2;
        });

        y -= 8;
        drawWrapped(
          "Demikian surat lamaran ini saya buat dengan sebenar-benarnya. Besar harapan saya agar dapat diterima mengikuti tahapan seleksi sesuai ketentuan yang berlaku. Atas perhatian Bapak/Ibu, saya ucapkan terima kasih."
        );
      } else {
        // Surat Pernyataan 5 Poin BKN
        const title = "SURAT PERNYATAAN";
        const titleW = bold.widthOfTextAtSize(title, 13.5);
        page.drawText(title, { x: (595.28 - titleW) / 2, y, size: 13.5, font: bold, color: ink });
        y -= 28;

        drawWrapped("Yang bertanda tangan di bawah ini:");
        y -= 6;

        drawKeyVal("Nama", filled.nama);
        drawKeyVal("Tempat dan Tanggal Lahir", filled.ttl);
        drawKeyVal("Agama", filled.agama);
        drawKeyVal("Pendidikan", filled.pendidikan);
        drawKeyVal("Jabatan yang Dilamar", filled.jabatan);
        drawKeyVal("Alamat", filled.alamat);
        y -= 10;

        drawWrapped("Dengan ini menyatakan dengan sesungguhnya, bahwa saya:", { font: bold });
        y -= 6;

        FIVE_POINTS_BKN.forEach((point, idx) => {
          page.drawText(`${idx + 1}.`, { x: marginX + 8, y, size: 10.5, font: regular, color: ink });
          drawWrapped(point, { x: marginX + 26, maxW: contentWidth - 26, size: 10.5, lineH: 15 });
          y -= 4;
        });

        y -= 8;
        drawWrapped(
          "Demikian pernyataan ini saya buat dengan sesungguhnya, dan saya bersedia dituntut di pengadilan serta bersedia menerima segala tindakan yang diambil oleh Instansi Pemerintah, apabila di kemudian hari terbukti pernyataan saya ini tidak benar."
        );
      }

      // Signature & e-Meterai Box block at bottom right
      const sigX = 340;
      const sigTopY = Math.min(y - 22, 220);

      page.drawText(toWinAnsi(`${filled.kotaSurat}, ${filled.tanggalSurat}`), {
        x: sigX,
        y: sigTopY,
        size: 11,
        font: regular,
        color: ink,
      });
      page.drawText(
        template === "lamaran" ? "Hormat saya," : "Yang membuat pernyataan,",
        { x: sigX, y: sigTopY - 16, size: 11, font: regular, color: ink }
      );

      // e-Meterai Rp10.000 placement box
      page.drawRectangle({
        x: sigX,
        y: sigTopY - 76,
        width: 78,
        height: 46,
        borderColor: muted,
        borderWidth: 0.75,
        borderDashArray: [3, 3],
      });
      page.drawText("e-Meterai", { x: sigX + 16, y: sigTopY - 50, size: 9, font: bold, color: muted });
      page.drawText("Rp10.000", { x: sigX + 17, y: sigTopY - 62, size: 8.5, font: regular, color: muted });

      page.drawText(toWinAnsi(filled.nama), {
        x: sigX,
        y: sigTopY - 96,
        size: 11,
        font: bold,
        color: ink,
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
      const kbStr = `${(blob.size / 1024).toFixed(1)} KB`;
      setLastPdfKb(kbStr);
      setDownloadSeq((prev) => prev + 1);

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download =
        template === "lamaran"
          ? "surat-lamaran-cpns-2026-cpnsbisa.pdf"
          : "surat-pernyataan-5-poin-cpns-2026-cpnsbisa.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal membuat file PDF.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <section className="lg:col-span-5 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
        <div>
          <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Generator Surat CPNS Siap e-Meterai (PDF A4)
          </h2>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1 leading-relaxed">
            Buat PDF Surat Lamaran atau Surat Pernyataan 5 Poin BKN berukuran kecil (&lt; 20 KB)
            langsung di perangkat kamu tanpa upload data pribadi.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTemplate("lamaran")}
            className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold transition-colors ${
              template === "lamaran"
                ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD]"
            }`}
          >
            Surat Lamaran CPNS
          </button>
          <button
            type="button"
            onClick={() => setTemplate("pernyataan")}
            className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold transition-colors ${
              template === "pernyataan"
                ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD]"
            }`}
          >
            Surat Pernyataan 5 Poin
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label htmlFor="surat-nama" className="block text-xs font-bold mb-1">
              Nama Lengkap (sesuai Ijazah)
            </label>
            <input
              id="surat-nama"
              type="text"
              value={form.nama}
              onChange={(e) => updateField("nama", e.target.value)}
              placeholder="Contoh: Rina Kartika Putri, S.E."
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="surat-tempat" className="block text-xs font-bold mb-1">
                Tempat Lahir
              </label>
              <input
                id="surat-tempat"
                type="text"
                value={form.tempatLahir}
                onChange={(e) => updateField("tempatLahir", e.target.value)}
                placeholder="Bandung"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
              />
            </div>
            <div>
              <label htmlFor="surat-tgl-lahir" className="block text-xs font-bold mb-1">
                Tanggal Lahir
              </label>
              <input
                id="surat-tgl-lahir"
                type="text"
                value={form.tanggalLahir}
                onChange={(e) => updateField("tanggalLahir", e.target.value)}
                placeholder="14 Mei 1999"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="surat-jk" className="block text-xs font-bold mb-1">
                Jenis Kelamin
              </label>
              <select
                id="surat-jk"
                value={form.jenisKelamin}
                onChange={(e) => updateField("jenisKelamin", e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
              >
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>
            <div>
              <label htmlFor="surat-agama" className="block text-xs font-bold mb-1">
                Agama
              </label>
              <select
                id="surat-agama"
                value={form.agama}
                onChange={(e) => updateField("agama", e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
              >
                <option value="Islam">Islam</option>
                <option value="Kristen Protestan">Kristen Protestan</option>
                <option value="Katolik">Katolik</option>
                <option value="Hindu">Hindu</option>
                <option value="Buddha">Buddha</option>
                <option value="Konghucu">Konghucu</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="surat-pendidikan" className="block text-xs font-bold mb-1">
              Pendidikan / Jurusan
            </label>
            <input
              id="surat-pendidikan"
              type="text"
              value={form.pendidikan}
              onChange={(e) => updateField("pendidikan", e.target.value)}
              placeholder="S-1 Akuntansi"
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
            />
          </div>

          <div>
            <label htmlFor="surat-jabatan" className="block text-xs font-bold mb-1">
              Jabatan yang Dilamar
            </label>
            <input
              id="surat-jabatan"
              type="text"
              value={form.jabatan}
              onChange={(e) => updateField("jabatan", e.target.value)}
              placeholder="Analis Anggaran Ahli Pertama"
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
            />
          </div>

          <div>
            <label htmlFor="surat-instansi" className="block text-xs font-bold mb-1">
              Instansi Tujuan
            </label>
            <input
              id="surat-instansi"
              type="text"
              value={form.instansi}
              onChange={(e) => updateField("instansi", e.target.value)}
              placeholder="Kementerian Keuangan Republik Indonesia"
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
            />
          </div>

          <div>
            <label htmlFor="surat-alamat" className="block text-xs font-bold mb-1">
              Alamat Domisili (sesuai KTP)
            </label>
            <textarea
              id="surat-alamat"
              rows={2}
              value={form.alamat}
              onChange={(e) => updateField("alamat", e.target.value)}
              placeholder="Jl. Merdeka No. 12, Kel. Citarum, Kec. Bandung Wetan, Kota Bandung"
              className="w-full p-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
            />
          </div>

          <div>
            <label htmlFor="surat-kontak" className="block text-xs font-bold mb-1">
              Nomor HP / Email
            </label>
            <input
              id="surat-kontak"
              type="text"
              value={form.kontak}
              onChange={(e) => updateField("kontak", e.target.value)}
              placeholder="0812-3456-7890"
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="surat-kota" className="block text-xs font-bold mb-1">
                Kota Penulisan Surat
              </label>
              <input
                id="surat-kota"
                type="text"
                value={form.kotaSurat}
                onChange={(e) => updateField("kotaSurat", e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
              />
            </div>
            <div>
              <label htmlFor="surat-tanggal" className="block text-xs font-bold mb-1">
                Tanggal Surat
              </label>
              <input
                id="surat-tanggal"
                type="text"
                value={form.tanggalSurat}
                onChange={(e) => updateField("tanggalSurat", e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm"
              />
            </div>
          </div>
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-bold text-rose-700 dark:text-rose-300">
            {errorMsg}
          </p>
        )}

        <button
          type="button"
          disabled={generating}
          onClick={() => void handleDownloadPdf()}
          className="btn-cpns-tactile w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl text-sm font-bold disabled:opacity-60"
        >
          {generating ? (
            <SmilSpinnerRingIcon className="w-4 h-4 shrink-0" />
          ) : (
            <SmilDownloadIcon key={downloadSeq} className="w-4 h-4 shrink-0" />
          )}
          <span>{generating ? "Menyusun PDF A4..." : "Unduh PDF A4 Siap Cetak"}</span>
        </button>

        {lastPdfKb && (
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
            <SmilConfirmIcon key={downloadSeq} className="w-4 h-4 shrink-0" />
            <span>PDF berhasil dibuat ({lastPdfKb}, jauh di bawah batas 1.000 KB SSCASN).</span>
          </p>
        )}
      </section>

      <section className="lg:col-span-7 bg-[#F3F2EC] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Pratinjau Dokumen A4 ({template === "lamaran" ? "Surat Lamaran" : "Surat Pernyataan 5 Poin"})
          </h3>
          <span className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
            Font Times Roman · Margin standar A4
          </span>
        </div>

        {/* Simulated A4 Paper (always light paper ink for realistic print preview) */}
        <article className="bg-white text-[#151817] border border-[#D8D6CE] rounded-lg p-6 sm:p-8 shadow-sm font-serif text-[12.5px] leading-[1.65] space-y-3.5">
          {template === "lamaran" ? (
            <>
              <p className="text-right">
                {filled.kotaSurat}, {filled.tanggalSurat}
              </p>
              <p className="font-bold">
                Perihal : Lamaran Seleksi Calon Pegawai Negeri Sipil (CPNS) Tahun 2026
              </p>
              <div>
                <p>Kepada Yth.</p>
                <p className="font-bold">Pejabat Pembina Kepegawaian {filled.instansi}</p>
                <p>di Tempat</p>
              </div>
              <p>Dengan hormat,</p>
              <p>
                Yang bertanda tangan di bawah ini, saya mengajukan permohonan untuk mengikuti
                seleksi pengadaan Calon Pegawai Negeri Sipil (CPNS) Tahun Anggaran 2026 dengan data
                sebagai berikut:
              </p>
              <dl className="grid grid-cols-[130px_1fr] gap-y-1 pl-3">
                <dt>Nama Lengkap</dt>
                <dd>: {filled.nama}</dd>
                <dt>Tempat, Tgl Lahir</dt>
                <dd>: {filled.ttl}</dd>
                <dt>Jenis Kelamin</dt>
                <dd>: {filled.jenisKelamin}</dd>
                <dt>Agama</dt>
                <dd>: {filled.agama}</dd>
                <dt>Pendidikan</dt>
                <dd>: {filled.pendidikan}</dd>
                <dt>Jabatan Dilamar</dt>
                <dd>: {filled.jabatan}</dd>
                <dt>Alamat Domisili</dt>
                <dd>: {filled.alamat}</dd>
                <dt>No. HP / Email</dt>
                <dd>: {filled.kontak}</dd>
              </dl>
              <p>Sebagai bahan pertimbangan, bersama ini saya lampirkan:</p>
              <ol className="list-decimal pl-7 space-y-0.5">
                {LAMPIRAN_LAMARAN.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
              <p>
                Demikian surat lamaran ini saya buat dengan sebenar-benarnya. Atas perhatian
                Bapak/Ibu, saya ucapkan terima kasih.
              </p>
            </>
          ) : (
            <>
              <p className="text-center font-bold text-sm tracking-wide uppercase">
                SURAT PERNYATAAN
              </p>
              <p>Yang bertanda tangan di bawah ini:</p>
              <dl className="grid grid-cols-[130px_1fr] gap-y-1 pl-3">
                <dt>Nama</dt>
                <dd>: {filled.nama}</dd>
                <dt>Tempat, Tgl Lahir</dt>
                <dd>: {filled.ttl}</dd>
                <dt>Agama</dt>
                <dd>: {filled.agama}</dd>
                <dt>Pendidikan</dt>
                <dd>: {filled.pendidikan}</dd>
                <dt>Jabatan Dilamar</dt>
                <dd>: {filled.jabatan}</dd>
                <dt>Alamat</dt>
                <dd>: {filled.alamat}</dd>
              </dl>
              <p className="font-bold">Dengan ini menyatakan dengan sesungguhnya, bahwa saya:</p>
              <ol className="list-decimal pl-6 space-y-1.5">
                {FIVE_POINTS_BKN.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ol>
              <p>
                Demikian pernyataan ini saya buat dengan sesungguhnya, dan saya bersedia dituntut
                di pengadilan serta bersedia menerima segala tindakan yang diambil oleh Instansi
                Pemerintah, apabila di kemudian hari terbukti pernyataan saya ini tidak benar.
              </p>
            </>
          )}

          {/* Signature & e-Meterai preview */}
          <div className="pt-4 flex justify-end">
            <div className="w-56 space-y-1.5">
              <p>
                {filled.kotaSurat}, {filled.tanggalSurat}
              </p>
              <p>{template === "lamaran" ? "Hormat saya," : "Yang membuat pernyataan,"}</p>
              <div className="my-2 w-24 h-12 border border-dashed border-[#6B7280] flex flex-col items-center justify-center text-[10px] text-[#4B5563]">
                <span className="font-bold">e-Meterai</span>
                <span>Rp10.000</span>
              </div>
              <p className="font-bold pt-1">{filled.nama}</p>
            </div>
          </div>
        </article>

        <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
          Catatan: Format ini mengikuti redaksi standar Peraturan BKN. Selalu periksa lampiran
          pengumuman resmi instansi tujuan apabila instansi mewajibkan kop atau redaksi khusus.
        </p>
      </section>
    </div>
  );
}
