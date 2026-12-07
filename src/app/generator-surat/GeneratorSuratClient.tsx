"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import {
  IconArrowRight,
  IconCheckCircle,
  IconDownload,
  IconShield,
} from "@/components/Icons";

type DocTemplateId = "lamaran" | "pernyataan5" | "tidakPindah";

interface GeneratorSuratClientProps {
  initialInstansi?: string;
  initialJabatan?: string;
  initialLokasi?: string;
  instansiOptions: string[];
}

interface SuratFormData {
  kotaSurat: string;
  tanggalSurat: string;
  instansi: string;
  jabatan: string;
  unitPenempatan: string;
  jenisFormasi: string;
  namaLengkap: string;
  nik: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: "Laki-laki" | "Perempuan";
  agama: string;
  pendidikan: string;
  alamatDomisili: string;
  noHp: string;
  email: string;
}

const TEMPLATES: Array<{ id: DocTemplateId; title: string; subtitle: string }> = [
  {
    id: "lamaran",
    title: "Surat Lamaran CPNS 2026",
    subtitle: "Format nasional lengkap daftar lampiran berkas SSCASN & kotak e-Meterai.",
  },
  {
    id: "pernyataan5",
    title: "Surat Pernyataan 5 Poin BKN",
    subtitle: "Format resmi 5 poin pernyataan bebas pidana, non-parpol, dan siap penempatan NKRI.",
  },
  {
    id: "tidakPindah",
    title: "Pernyataan Tidak Pindah 10 Tahun",
    subtitle: "Komitmen mengabdi minimal 10 tahun sejak TMT PNS tanpa pengajuan mutasi.",
  },
];

function sanitizePdfText(input: string): string {
  // pdf-lib StandardFonts use WinAnsi encoding; replace unsupported glyphs safely
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2022/g, "-")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, " ");
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrapTextLines(
  text: string,
  maxWidth: number,
  font: { widthOfTextAtSize: (t: string, size: number) => number },
  fontSize: number
): string[] {
  const words = sanitizePdfText(text).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [""];
  const lines: string[] = [];
  let current = words[0];
  for (let i = 1; i < words.length; i++) {
    const next = `${current} ${words[i]}`;
    if (font.widthOfTextAtSize(next, fontSize) <= maxWidth) {
      current = next;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function valOrPlaceholder(v: string, fallback: string): string {
  const clean = v.trim();
  return clean.length > 0 ? clean : fallback;
}

function formatTanggalIndonesia(isoDate: string): string {
  if (!isoDate) return "[Tanggal Bulan Tahun]";
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function GeneratorSuratClient({
  initialInstansi = "",
  initialJabatan = "",
  initialLokasi = "",
  instansiOptions,
}: GeneratorSuratClientProps) {
  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  const [template, setTemplate] = useState<DocTemplateId>("lamaran");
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
    alamatDomisili: "",
    noHp: "",
    email: "",
  });

  const [exporting, setExporting] = useState<"pdf" | "doc" | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  function updateField<K extends keyof SuratFormData>(key: K, value: SuratFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrorMsg(null);
    setSuccessMsg(null);
  }

  const resolved = useMemo(() => {
    const kota = valOrPlaceholder(form.kotaSurat, "[Kota/Kabupaten]");
    const tgl = formatTanggalIndonesia(form.tanggalSurat);
    const instansi = valOrPlaceholder(form.instansi, "[Nama Instansi Tujuan]");
    const jabatan = valOrPlaceholder(form.jabatan, "[Nama Jabatan Dilamar]");
    const unit = valOrPlaceholder(form.unitPenempatan, "[Unit Kerja / Lokasi Penempatan]");
    const nama = valOrPlaceholder(form.namaLengkap, "[Nama Lengkap Sesuai KTP]");
    const nik = valOrPlaceholder(form.nik, "[16 Digit NIK]");
    const ttl = `${valOrPlaceholder(form.tempatLahir, "[Tempat Lahir]")}, ${
      form.tanggalLahir ? formatTanggalIndonesia(form.tanggalLahir) : "[Tanggal Lahir]"
    }`;
    const pendidikan = valOrPlaceholder(form.pendidikan, "[Jenjang & Program Studi]");
    const alamat = valOrPlaceholder(form.alamatDomisili, "[Alamat Lengkap Sesuai KTP/Domisili]");
    const hp = valOrPlaceholder(form.noHp, "[Nomor HP / WhatsApp Aktif]");
    const email = valOrPlaceholder(form.email, "[Alamat Email Aktif]");

    return {
      kota,
      tgl,
      instansi,
      jabatan,
      unit,
      jenisFormasi: form.jenisFormasi,
      nama,
      nik,
      ttl,
      jenisKelamin: form.jenisKelamin,
      agama: form.agama,
      pendidikan,
      alamat,
      hp,
      email,
    };
  }, [form]);

  const pernyataan5Items = [
    "Tidak pernah dipidana dengan pidana penjara berdasarkan putusan pengadilan yang sudah mempunyai kekuatan hukum tetap karena melakukan tindak pidana dengan pidana penjara 2 (dua) tahun atau lebih;",
    "Tidak pernah diberhentikan dengan hormat tidak atas permintaan sendiri atau tidak dengan hormat sebagai Calon PNS, PNS, PPPK, prajurit Tentara Nasional Indonesia, anggota Kepolisian Negara Republik Indonesia, atau diberhentikan tidak dengan hormat sebagai pegawai swasta;",
    "Tidak berkedudukan sebagai Calon PNS, PNS, prajurit Tentara Nasional Indonesia, atau anggota Kepolisian Negara Republik Indonesia;",
    "Tidak menjadi anggota atau pengurus partai politik atau terlibat politik praktis; dan",
    "Bersedia ditempatkan di seluruh wilayah Negara Kesatuan Republik Indonesia atau negara lain yang ditentukan oleh Instansi Pemerintah.",
  ];

  const lampiranItems = [
    "Kartu Tanda Penduduk (KTP) elektronik atau Surat Keterangan Perekaman KTP dari Dukcapil;",
    "Pasfoto terbaru berlatar belakang merah;",
    "Ijazah asli dan Transkrip Nilai asli sesuai kualifikasi pendidikan yang dilamar;",
    "Bukti Akreditasi Perguruan Tinggi dan/atau Program Studi pada saat kelulusan;",
    "Surat Pernyataan 5 Poin yang telah ditandatangani dan dibubuhi e-Meterai Rp10.000; serta",
    "Dokumen persyaratan tambahan lain sesuai pengumuman resmi instansi.",
  ];

  async function handleDownloadPdf() {
    setErrorMsg(null);
    setSuccessMsg(null);
    setExporting("pdf");

    try {
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([595.28, 841.89]); // A4 portrait
      const fontRegular = await pdfDoc.embedFont(StandardFonts.TimesRoman);
      const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);

      const marginX = 64;
      const contentW = 595.28 - marginX * 2;
      const fontSize = 11;
      const lineH = 15.5;
      let y = 780;

      const drawPara = (text: string, opts?: { bold?: boolean; indent?: number; align?: "left" | "center" | "right"; gapAfter?: number }) => {
        const f = opts?.bold ? fontBold : fontRegular;
        const indent = opts?.indent ?? 0;
        const lines = wrapTextLines(text, contentW - indent, f, fontSize);
        for (const line of lines) {
          let x = marginX + indent;
          if (opts?.align === "center") {
            const w = f.widthOfTextAtSize(line, fontSize);
            x = (595.28 - w) / 2;
          } else if (opts?.align === "right") {
            const w = f.widthOfTextAtSize(line, fontSize);
            x = 595.28 - marginX - w;
          }
          page.drawText(line, { x, y, size: fontSize, font: f, color: rgb(0.08, 0.08, 0.08) });
          y -= lineH;
        }
        if (opts?.gapAfter) y -= opts.gapAfter;
      };

      const drawBioRow = (label: string, value: string) => {
        const labelX = marginX + 16;
        const colonX = marginX + 162;
        const valX = marginX + 174;
        const valMaxW = 595.28 - marginX - valX;
        const lines = wrapTextLines(value, valMaxW, fontRegular, fontSize);
        page.drawText(sanitizePdfText(label), { x: labelX, y, size: fontSize, font: fontRegular, color: rgb(0.08, 0.08, 0.08) });
        page.drawText(":", { x: colonX, y, size: fontSize, font: fontRegular, color: rgb(0.08, 0.08, 0.08) });
        for (let i = 0; i < lines.length; i++) {
          page.drawText(lines[i], { x: valX, y, size: fontSize, font: fontRegular, color: rgb(0.08, 0.08, 0.08) });
          y -= lineH;
        }
      };

      if (template === "lamaran") {
        drawPara(`${resolved.kota}, ${resolved.tgl}`, { align: "right", gapAfter: 8 });
        drawPara("Perihal : Lamaran Pengadaan Pegawai Negeri Sipil Tahun Anggaran 2026", { bold: true });
        drawPara("Lampiran : 1 (satu) berkas", { gapAfter: 10 });
        drawPara("Kepada Yth.");
        drawPara(`Pejabat Pembina Kepegawaian ${resolved.instansi}`, { bold: true });
        drawPara("di Tempat", { gapAfter: 12 });
        drawPara("Dengan hormat,", { gapAfter: 6 });
        drawPara(
          `Yang bertanda tangan di bawah ini, saya mengajukan permohonan untuk dapat mengikuti Seleksi Pengadaan Pegawai Negeri Sipil (CPNS) Tahun Anggaran 2026 pada ${resolved.instansi}, dengan rincian data diri sebagai berikut:`,
          { gapAfter: 6 }
        );
        drawBioRow("Nama Lengkap", resolved.nama);
        drawBioRow("NIK", resolved.nik);
        drawBioRow("Tempat, Tanggal Lahir", resolved.ttl);
        drawBioRow("Jenis Kelamin", resolved.jenisKelamin);
        drawBioRow("Pendidikan / Prodi", resolved.pendidikan);
        drawBioRow("Jabatan yang Dilamar", resolved.jabatan);
        drawBioRow("Unit / Lokasi Penempatan", resolved.unit);
        drawBioRow("Jenis Kebutuhan", resolved.jenisFormasi);
        drawBioRow("Alamat Domisili", resolved.alamat);
        drawBioRow("No. HP / Email", `${resolved.hp} / ${resolved.email}`);
        y -= 6;
        drawPara(
          "Sebagai bahan pertimbangan, bersama ini saya unggah kelengkapan dokumen persyaratan melalui portal SSCASN BKN berupa:",
          { gapAfter: 4 }
        );
        lampiranItems.forEach((item, idx) => {
          drawPara(`${idx + 1}. ${item}`, { indent: 14 });
        });
        y -= 6;
        drawPara(
          "Demikian surat lamaran ini saya buat dengan sebenar-benarnya. Apabila di kemudian hari ditemukan data yang tidak benar, saya bersedia menerima keputusan panitia untuk membatalkan kelulusan saya. Atas perhatian Bapak/Ibu, saya ucapkan terima kasih.",
          { gapAfter: 18 }
        );
      } else if (template === "pernyataan5") {
        drawPara("SURAT PERNYATAAN", { bold: true, align: "center", gapAfter: 14 });
        drawPara("Yang bertanda tangan di bawah ini:", { gapAfter: 6 });
        drawBioRow("Nama", resolved.nama);
        drawBioRow("NIK", resolved.nik);
        drawBioRow("Tempat, Tanggal Lahir", resolved.ttl);
        drawBioRow("Agama", resolved.agama);
        drawBioRow("Alamat", resolved.alamat);
        y -= 8;
        drawPara("Dengan ini menyatakan dengan sesungguhnya, bahwa saya:", { gapAfter: 6 });
        pernyataan5Items.forEach((item, idx) => {
          drawPara(`${idx + 1}. ${item}`, { indent: 14, gapAfter: 4 });
        });
        y -= 4;
        drawPara(
          `Demikian pernyataan ini saya buat dengan sesungguhnya, dan saya bersedia dituntut di pengadilan serta bersedia menerima segala tindakan yang diambil oleh Instansi Pemerintah (${resolved.instansi}), apabila di kemudian hari terbukti pernyataan saya ini tidak benar.`,
          { gapAfter: 20 }
        );
      } else {
        drawPara("SURAT PERNYATAAN TIDAK MENGAJUKAN PINDAH", { bold: true, align: "center", gapAfter: 14 });
        drawPara("Yang bertanda tangan di bawah ini:", { gapAfter: 6 });
        drawBioRow("Nama Lengkap", resolved.nama);
        drawBioRow("NIK", resolved.nik);
        drawBioRow("Tempat, Tanggal Lahir", resolved.ttl);
        drawBioRow("Pendidikan / Prodi", resolved.pendidikan);
        drawBioRow("Jabatan yang Dilamar", resolved.jabatan);
        drawBioRow("Instansi / Penempatan", `${resolved.instansi} (${resolved.unit})`);
        drawBioRow("Alamat Domisili", resolved.alamat);
        y -= 10;
        drawPara(
          `Dengan ini menyatakan dengan sadar dan tanpa paksaan dari pihak mana pun bahwa apabila saya dinyatakan lulus Seleksi Pengadaan Pegawai Negeri Sipil (CPNS) Tahun Anggaran 2026 pada ${resolved.instansi}, saya bersedia mengabdi dan tidak mengajukan pindah tugas dengan alasan pribadi paling singkat selama 10 (sepuluh) tahun sejak terhitung mulai tanggal (TMT) pengangkatan sebagai PNS.`,
          { gapAfter: 8 }
        );
        drawPara(
          "Apabila saya tetap mengajukan pindah sebelum jangka waktu tersebut terpenuhi, maka saya dianggap mengundurkan diri sebagai Pegawai Negeri Sipil sesuai ketentuan peraturan perundang-undangan yang berlaku.",
          { gapAfter: 8 }
        );
        drawPara(
          "Demikian surat pernyataan ini saya buat dengan sebenar-benarnya untuk digunakan sebagai salah satu persyaratan seleksi CPNS Tahun Anggaran 2026.",
          { gapAfter: 22 }
        );
      }

      // Signature block with e-Meterai placeholder box
      const sigX = 352;
      const sigTopY = Math.max(145, y);
      page.drawText(sanitizePdfText(`${resolved.kota}, ${resolved.tgl}`), {
        x: sigX,
        y: sigTopY,
        size: fontSize,
        font: fontRegular,
      });
      page.drawText(
        sanitizePdfText(template === "lamaran" ? "Hormat saya," : "Yang membuat pernyataan,"),
        { x: sigX, y: sigTopY - 16, size: fontSize, font: fontRegular }
      );
      // e-Meterai Rp10.000 box
      page.drawRectangle({
        x: sigX,
        y: sigTopY - 72,
        width: 78,
        height: 44,
        borderColor: rgb(0.55, 0.55, 0.55),
        borderWidth: 0.8,
      });
      page.drawText("e-Meterai", { x: sigX + 16, y: sigTopY - 47, size: 8.5, font: fontRegular, color: rgb(0.45, 0.45, 0.45) });
      page.drawText("Rp10.000", { x: sigX + 17, y: sigTopY - 59, size: 8.5, font: fontRegular, color: rgb(0.45, 0.45, 0.45) });

      page.drawText(sanitizePdfText(`(${resolved.nama})`), {
        x: sigX,
        y: sigTopY - 94,
        size: fontSize,
        font: fontBold,
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as unknown as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `CPNSbisa-${template}-2026.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setSuccessMsg("PDF A4 berhasil dibuat langsung di browser Anda.");
    } catch (err) {
      console.error(err);
      setErrorMsg("Gagal membuat file PDF. Pastikan browser mendukung unduhan lokal lalu coba lagi.");
    } finally {
      setExporting(null);
    }
  }

  function handleDownloadDoc() {
    setErrorMsg(null);
    setSuccessMsg(null);
    setExporting("doc");

    try {
      const bioRowsHtml = (rows: Array<[string, string]>) =>
        `<table style="width:100%;border-collapse:collapse;margin:8px 0 12px 16px;font-size:11pt;">${rows
          .map(
            ([k, v]) =>
              `<tr><td style="width:190px;padding:2px 4px;vertical-align:top;">${escapeHtml(k)}</td><td style="width:12px;padding:2px 4px;vertical-align:top;">:</td><td style="padding:2px 4px;vertical-align:top;">${escapeHtml(v)}</td></tr>`
          )
          .join("")}</table>`;

      let bodyHtml = "";
      if (template === "lamaran") {
        bodyHtml = `
          <p style="text-align:right;">${escapeHtml(resolved.kota)}, ${escapeHtml(resolved.tgl)}</p>
          <p><strong>Perihal : Lamaran Pengadaan Pegawai Negeri Sipil Tahun Anggaran 2026</strong><br/>Lampiran : 1 (satu) berkas</p>
          <p>Kepada Yth.<br/><strong>Pejabat Pembina Kepegawaian ${escapeHtml(resolved.instansi)}</strong><br/>di Tempat</p>
          <p>Dengan hormat,</p>
          <p style="text-align:justify;">Yang bertanda tangan di bawah ini, saya mengajukan permohonan untuk dapat mengikuti Seleksi Pengadaan Pegawai Negeri Sipil (CPNS) Tahun Anggaran 2026 pada ${escapeHtml(resolved.instansi)}, dengan rincian data diri sebagai berikut:</p>
          ${bioRowsHtml([
            ["Nama Lengkap", resolved.nama],
            ["NIK", resolved.nik],
            ["Tempat, Tanggal Lahir", resolved.ttl],
            ["Jenis Kelamin", resolved.jenisKelamin],
            ["Pendidikan / Prodi", resolved.pendidikan],
            ["Jabatan yang Dilamar", resolved.jabatan],
            ["Unit / Lokasi Penempatan", resolved.unit],
            ["Jenis Kebutuhan", resolved.jenisFormasi],
            ["Alamat Domisili", resolved.alamat],
            ["No. HP / Email", `${resolved.hp} / ${resolved.email}`],
          ])}
          <p>Sebagai bahan pertimbangan, bersama ini saya unggah kelengkapan dokumen persyaratan melalui portal SSCASN BKN berupa:</p>
          <ol>${lampiranItems.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}</ol>
          <p style="text-align:justify;">Demikian surat lamaran ini saya buat dengan sebenar-benarnya. Apabila di kemudian hari ditemukan data yang tidak benar, saya bersedia menerima keputusan panitia untuk membatalkan kelulusan saya. Atas perhatian Bapak/Ibu, saya ucapkan terima kasih.</p>
        `;
      } else if (template === "pernyataan5") {
        bodyHtml = `
          <h2 style="text-align:center;font-size:13pt;text-transform:uppercase;">SURAT PERNYATAAN</h2>
          <p>Yang bertanda tangan di bawah ini:</p>
          ${bioRowsHtml([
            ["Nama", resolved.nama],
            ["NIK", resolved.nik],
            ["Tempat, Tanggal Lahir", resolved.ttl],
            ["Agama", resolved.agama],
            ["Alamat", resolved.alamat],
          ])}
          <p>Dengan ini menyatakan dengan sesungguhnya, bahwa saya:</p>
          <ol>${pernyataan5Items.map((it) => `<li style="margin-bottom:6px;text-align:justify;">${escapeHtml(it)}</li>`).join("")}</ol>
          <p style="text-align:justify;">Demikian pernyataan ini saya buat dengan sesungguhnya, dan saya bersedia dituntut di pengadilan serta bersedia menerima segala tindakan yang diambil oleh Instansi Pemerintah (${escapeHtml(resolved.instansi)}), apabila di kemudian hari terbukti pernyataan saya ini tidak benar.</p>
        `;
      } else {
        bodyHtml = `
          <h2 style="text-align:center;font-size:13pt;text-transform:uppercase;">SURAT PERNYATAAN TIDAK MENGAJUKAN PINDAH</h2>
          <p>Yang bertanda tangan di bawah ini:</p>
          ${bioRowsHtml([
            ["Nama Lengkap", resolved.nama],
            ["NIK", resolved.nik],
            ["Tempat, Tanggal Lahir", resolved.ttl],
            ["Pendidikan / Prodi", resolved.pendidikan],
            ["Jabatan yang Dilamar", resolved.jabatan],
            ["Instansi / Penempatan", `${resolved.instansi} (${resolved.unit})`],
            ["Alamat Domisili", resolved.alamat],
          ])}
          <p style="text-align:justify;">Dengan ini menyatakan dengan sadar dan tanpa paksaan dari pihak mana pun bahwa apabila saya dinyatakan lulus Seleksi Pengadaan Pegawai Negeri Sipil (CPNS) Tahun Anggaran 2026 pada ${escapeHtml(resolved.instansi)}, saya bersedia mengabdi dan tidak mengajukan pindah tugas dengan alasan pribadi paling singkat selama 10 (sepuluh) tahun sejak terhitung mulai tanggal (TMT) pengangkatan sebagai PNS.</p>
          <p style="text-align:justify;">Apabila saya tetap mengajukan pindah sebelum jangka waktu tersebut terpenuhi, maka saya dianggap mengundurkan diri sebagai Pegawai Negeri Sipil sesuai ketentuan peraturan perundang-undangan yang berlaku.</p>
        `;
      }

      const htmlDoc = `<!DOCTYPE html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="id"><head><meta charset="utf-8"><title>Surat CPNS 2026</title><style>body{font-family:'Times New Roman',serif;font-size:11pt;line-height:1.45;margin:2.5cm;color:#111;}</style></head><body>${bodyHtml}<div style="margin-top:32px;margin-left:55%;"><p>${escapeHtml(resolved.kota)}, ${escapeHtml(resolved.tgl)}<br/>${template === "lamaran" ? "Hormat saya," : "Yang membuat pernyataan,"}</p><div style="border:1px solid #888;width:95px;height:52px;text-align:center;font-size:9pt;color:#666;padding-top:10px;margin:10px 0;">e-Meterai<br/>Rp10.000</div><p><strong>(${escapeHtml(resolved.nama)})</strong></p></div></body></html>`;

      const blob = new Blob(["\ufeff", htmlDoc], { type: "application/msword" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `CPNSbisa-${template}-2026.doc`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setSuccessMsg("File Word (.doc) siap edit berhasil diunduh.");
    } catch (err) {
      console.error(err);
      setErrorMsg("Gagal membuat file Word. Silakan coba lagi.");
    } finally {
      setExporting(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Privacy Notice Banner */}
      <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] px-4 py-3.5 flex items-start gap-3">
        <IconShield className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
          <strong className="font-bold text-[#101A17] dark:text-[#F2F7F4]">
            100% Diproses Lokal di Browser:
          </strong>{" "}
          Nama, NIK, alamat, dan kontak Anda tidak pernah dikirim atau disimpan ke server CPNSbisa!.
          Tetap periksa kembali klausul khusus pada lampiran pengumuman resmi instansi tujuan Anda.
        </p>
      </div>

      {/* Template Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3" role="tablist" aria-label="Pilih jenis surat SSCASN">
        {TEMPLATES.map((tpl) => {
          const active = template === tpl.id;
          return (
            <button
              key={tpl.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setTemplate(tpl.id);
                setSuccessMsg(null);
              }}
              className={`text-left rounded-2xl border p-4 min-h-[44px] transition-colors ${
                active
                  ? "bg-white dark:bg-[#131917] border-[#117560] dark:border-[#5EEAD4] ring-2 ring-[#117560]/15 dark:ring-[#5EEAD4]/20"
                  : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
              }`}
            >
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

      {/* Main Split: Form Left (6 cols) + Live A4 Document Preview Right (6 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Isi Data Surat
            </h2>
            <span className="text-[11px] font-medium text-[#525E59] dark:text-[#9FB2AA]">
              Pratinjau langsung berubah
            </span>
          </div>

          <datalist id="cpns-instansi-list">
            {instansiOptions.map((inst) => (
              <option key={inst} value={inst} />
            ))}
          </datalist>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2 space-y-1">
              <label htmlFor="s-instansi" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Instansi Tujuan
              </label>
              <input
                id="s-instansi"
                list="cpns-instansi-list"
                value={form.instansi}
                onChange={(e) => updateField("instansi", e.target.value)}
                placeholder="Pilih atau ketik nama kementerian / pemda"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              />
            </div>

            {template !== "pernyataan5" && (
              <>
                <div className="space-y-1">
                  <label htmlFor="s-jabatan" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                    Jabatan yang Dilamar
                  </label>
                  <input
                    id="s-jabatan"
                    value={form.jabatan}
                    onChange={(e) => updateField("jabatan", e.target.value)}
                    placeholder="Contoh: Pranata Komputer Ahli Pertama"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="s-unit" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                    Unit / Lokasi Penempatan
                  </label>
                  <input
                    id="s-unit"
                    value={form.unitPenempatan}
                    onChange={(e) => updateField("unitPenempatan", e.target.value)}
                    placeholder="Unit kerja sesuai pengumuman"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
                  />
                </div>
              </>
            )}

            <div className="space-y-1">
              <label htmlFor="s-nama" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Nama Lengkap (Sesuai KTP)
              </label>
              <input
                id="s-nama"
                value={form.namaLengkap}
                onChange={(e) => updateField("namaLengkap", e.target.value)}
                placeholder="Nama lengkap beserta gelar jika diminta"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="s-nik" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                NIK (16 Digit)
              </label>
              <input
                id="s-nik"
                inputMode="numeric"
                maxLength={16}
                value={form.nik}
                onChange={(e) => updateField("nik", e.target.value.replace(/\D/g, ""))}
                placeholder="16 digit NIK KTP"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] font-mono text-sm text-[#101A17] dark:text-[#F2F7F4]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="s-tl" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Tempat Lahir
              </label>
              <input
                id="s-tl"
                value={form.tempatLahir}
                onChange={(e) => updateField("tempatLahir", e.target.value)}
                placeholder="Kota/Kabupaten kelahiran"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="s-tgl-lahir" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Tanggal Lahir
              </label>
              <input
                id="s-tgl-lahir"
                type="date"
                value={form.tanggalLahir}
                onChange={(e) => updateField("tanggalLahir", e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="s-jk" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Jenis Kelamin
              </label>
              <select
                id="s-jk"
                value={form.jenisKelamin}
                onChange={(e) => updateField("jenisKelamin", e.target.value as "Laki-laki" | "Perempuan")}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              >
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="s-agama" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Agama
              </label>
              <select
                id="s-agama"
                value={form.agama}
                onChange={(e) => updateField("agama", e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              >
                {["Islam", "Kristen Protestan", "Katolik", "Hindu", "Buddha", "Khonghucu"].map((ag) => (
                  <option key={ag} value={ag}>
                    {ag}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="s-pend" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Pendidikan / Program Studi
              </label>
              <input
                id="s-pend"
                value={form.pendidikan}
                onChange={(e) => updateField("pendidikan", e.target.value)}
                placeholder="Contoh: S-1 Teknik Informatika"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="s-jenis-formasi" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Jenis Kebutuhan
              </label>
              <select
                id="s-jenis-formasi"
                value={form.jenisFormasi}
                onChange={(e) => updateField("jenisFormasi", e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              >
                {[
                  "Kebutuhan Umum",
                  "Kebutuhan Khusus Cum Laude",
                  "Kebutuhan Khusus Penyandang Disabilitas",
                  "Kebutuhan Khusus Putra/Putri Papua",
                  "Kebutuhan Khusus Diaspora",
                ].map((jf) => (
                  <option key={jf} value={jf}>
                    {jf}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label htmlFor="s-alamat" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Alamat Domisili / KTP
              </label>
              <textarea
                id="s-alamat"
                rows={2}
                value={form.alamatDomisili}
                onChange={(e) => updateField("alamatDomisili", e.target.value)}
                placeholder="Nama jalan, RT/RW, Kelurahan, Kecamatan, Kota/Kabupaten"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              />
            </div>

            {template === "lamaran" && (
              <>
                <div className="space-y-1">
                  <label htmlFor="s-hp" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                    No. HP / WhatsApp
                  </label>
                  <input
                    id="s-hp"
                    value={form.noHp}
                    onChange={(e) => updateField("noHp", e.target.value)}
                    placeholder="Nomor telepon aktif"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="s-email" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                    Email Aktif
                  </label>
                  <input
                    id="s-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="email@domain.com"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
                  />
                </div>
              </>
            )}

            <div className="space-y-1">
              <label htmlFor="s-kota" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Kota Pembuatan Surat
              </label>
              <input
                id="s-kota"
                value={form.kotaSurat}
                onChange={(e) => updateField("kotaSurat", e.target.value)}
                placeholder="Contoh: Jakarta / Bandung"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="s-tgl" className="block text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]">
                Tanggal Surat
              </label>
              <input
                id="s-tgl"
                type="date"
                value={form.tanggalSurat}
                onChange={(e) => updateField("tanggalSurat", e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#7B8C84] dark:border-[#62786F] text-sm text-[#101A17] dark:text-[#F2F7F4]"
              />
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl px-3.5 py-2.5">
              {errorMsg}
            </p>
          )}
          {successMsg && (
            <p role="status" className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl px-3.5 py-2.5 w-full">
              <IconCheckCircle className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </p>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              disabled={exporting !== null}
              onClick={handleDownloadPdf}
              className="min-h-[46px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
            >
              <IconDownload className="w-4 h-4 shrink-0" />
              <span>{exporting === "pdf" ? "Menyusun PDF A4..." : "Unduh PDF Siap Cetak"}</span>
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
            <Link href="/alat-berkas" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline inline-flex items-center gap-1">
              <span>Kompres PDF &amp; Pasfoto di Alat Berkas</span>
              <IconArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/checklist" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
              Buka Checklist Berkas
            </Link>
          </div>
        </section>

        {/* Live A4 Paper Sheet Preview */}
        <section
          aria-label="Pratinjau surat A4"
          className="lg:col-span-6 rounded-2xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Pratinjau Kertas A4 (Times New Roman)
            </span>
            <span className="text-[11px] text-[#525E59] dark:text-[#9FB2AA]">
              Siap tempel e-Meterai Rp10.000
            </span>
          </div>

          {/* Always crisp paper white preview sheet representing physical A4 printout */}
          <div className="rounded-xl bg-white text-[#141414] border border-[#DDDAD0] shadow-sm p-6 sm:p-8 font-serif text-[12.5px] sm:text-[13px] leading-[1.55] space-y-3">
            {template === "lamaran" && (
              <>
                <p className="text-right">
                  {resolved.kota}, {resolved.tgl}
                </p>
                <div>
                  <p className="font-bold">Perihal : Lamaran Pengadaan Pegawai Negeri Sipil Tahun Anggaran 2026</p>
                  <p>Lampiran : 1 (satu) berkas</p>
                </div>
                <div>
                  <p>Kepada Yth.</p>
                  <p className="font-bold">Pejabat Pembina Kepegawaian {resolved.instansi}</p>
                  <p>di Tempat</p>
                </div>
                <p>Dengan hormat,</p>
                <p className="text-justify">
                  Yang bertanda tangan di bawah ini, saya mengajukan permohonan untuk dapat mengikuti
                  Seleksi Pengadaan Pegawai Negeri Sipil (CPNS) Tahun Anggaran 2026 pada{" "}
                  <strong>{resolved.instansi}</strong>, dengan rincian data diri sebagai berikut:
                </p>
                <dl className="grid grid-cols-[135px_10px_1fr] gap-y-1 pl-2 text-[12px]">
                  {[
                    ["Nama Lengkap", resolved.nama],
                    ["NIK", resolved.nik],
                    ["Tempat, Tgl Lahir", resolved.ttl],
                    ["Jenis Kelamin", resolved.jenisKelamin],
                    ["Pendidikan", resolved.pendidikan],
                    ["Jabatan Dilamar", resolved.jabatan],
                    ["Unit Penempatan", resolved.unit],
                    ["Jenis Kebutuhan", resolved.jenisFormasi],
                    ["Alamat Domisili", resolved.alamat],
                    ["No. HP / Email", `${resolved.hp} / ${resolved.email}`],
                  ].map(([k, v]) => (
                    <React.Fragment key={k}>
                      <dt>{k}</dt>
                      <dd>:</dd>
                      <dd className="break-words">{v}</dd>
                    </React.Fragment>
                  ))}
                </dl>
                <p>Sebagai bahan pertimbangan, saya lampirkan dokumen persyaratan SSCASN berupa:</p>
                <ol className="list-decimal pl-6 space-y-0.5 text-[12px]">
                  {lampiranItems.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </ol>
                <p className="text-justify">
                  Demikian surat lamaran ini saya buat dengan sebenar-benarnya. Atas perhatian
                  Bapak/Ibu, saya ucapkan terima kasih.
                </p>
              </>
            )}

            {template === "pernyataan5" && (
              <>
                <h3 className="text-center font-bold text-sm tracking-wide uppercase">
                  SURAT PERNYATAAN
                </h3>
                <p>Yang bertanda tangan di bawah ini:</p>
                <dl className="grid grid-cols-[135px_10px_1fr] gap-y-1 pl-2 text-[12px]">
                  {[
                    ["Nama", resolved.nama],
                    ["NIK", resolved.nik],
                    ["Tempat, Tgl Lahir", resolved.ttl],
                    ["Agama", resolved.agama],
                    ["Alamat", resolved.alamat],
                  ].map(([k, v]) => (
                    <React.Fragment key={k}>
                      <dt>{k}</dt>
                      <dd>:</dd>
                      <dd className="break-words">{v}</dd>
                    </React.Fragment>
                  ))}
                </dl>
                <p>Dengan ini menyatakan dengan sesungguhnya, bahwa saya:</p>
                <ol className="list-decimal pl-6 space-y-1.5 text-justify text-[12px]">
                  {pernyataan5Items.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </ol>
                <p className="text-justify">
                  Demikian pernyataan ini saya buat dengan sesungguhnya, dan saya bersedia menerima
                  segala tindakan yang diambil oleh Instansi Pemerintah ({resolved.instansi}), apabila
                  di kemudian hari terbukti pernyataan saya ini tidak benar.
                </p>
              </>
            )}

            {template === "tidakPindah" && (
              <>
                <h3 className="text-center font-bold text-sm tracking-wide uppercase">
                  SURAT PERNYATAAN TIDAK MENGAJUKAN PINDAH
                </h3>
                <p>Yang bertanda tangan di bawah ini:</p>
                <dl className="grid grid-cols-[135px_10px_1fr] gap-y-1 pl-2 text-[12px]">
                  {[
                    ["Nama Lengkap", resolved.nama],
                    ["NIK", resolved.nik],
                    ["Tempat, Tgl Lahir", resolved.ttl],
                    ["Pendidikan", resolved.pendidikan],
                    ["Jabatan Dilamar", resolved.jabatan],
                    ["Instansi / Unit", `${resolved.instansi} (${resolved.unit})`],
                    ["Alamat Domisili", resolved.alamat],
                  ].map(([k, v]) => (
                    <React.Fragment key={k}>
                      <dt>{k}</dt>
                      <dd>:</dd>
                      <dd className="break-words">{v}</dd>
                    </React.Fragment>
                  ))}
                </dl>
                <p className="text-justify">
                  Dengan ini menyatakan dengan sadar bahwa apabila saya dinyatakan lulus Seleksi CPNS
                  Tahun Anggaran 2026 pada <strong>{resolved.instansi}</strong>, saya bersedia
                  mengabdi dan tidak mengajukan pindah tugas dengan alasan pribadi paling singkat
                  selama 10 (sepuluh) tahun sejak TMT pengangkatan sebagai PNS.
                </p>
                <p className="text-justify">
                  Apabila saya tetap mengajukan pindah sebelum jangka waktu tersebut terpenuhi, maka
                  saya dianggap mengundurkan diri sebagai Pegawai Negeri Sipil sesuai ketentuan yang
                  berlaku.
                </p>
              </>
            )}

            {/* Signature preview */}
            <div className="pt-4 flex justify-end">
              <div className="w-52 space-y-1.5 text-[12px]">
                <p>
                  {resolved.kota}, {resolved.tgl}
                </p>
                <p>{template === "lamaran" ? "Hormat saya," : "Yang membuat pernyataan,"}</p>
                <div className="w-24 h-12 border border-dashed border-[#888] flex flex-col items-center justify-center text-[10px] text-[#666] my-2">
                  <span>e-Meterai</span>
                  <span>Rp10.000</span>
                </div>
                <p className="font-bold">({resolved.nama})</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
