import React from "react";
import Link from "next/link";

interface PreSubmitToolsStripProps {
  contextInstansi?: string;
}

export function PreSubmitToolsStrip({ contextInstansi }: PreSubmitToolsStripProps) {
  const instQuery = contextInstansi?.trim()
    ? `?instansi=${encodeURIComponent(contextInstansi.trim())}`
    : "";

  const tools = [
    {
      href: `/cek-tms${instQuery}`,
      tag: "60 Detik",
      label: "Cek Risiko TMS",
      desc: "Audit 10 titik rawan + Kartu PNG",
      highlight: true,
    },
    {
      href: "/formasi-sepi",
      tag: "Peluang",
      label: "Radar Formasi Sepi",
      desc: "Urutkan rasio pelamar terlonggar",
      highlight: false,
    },
    {
      href: `/generator-surat${instQuery}`,
      tag: "PDF/Word",
      label: "Surat Lamaran 2026",
      desc: "Template resmi instansi & 5 poin",
      highlight: false,
    },
    {
      href: "/alat-berkas?tab=emeterai",
      tag: "Anti-TMS",
      label: "Cek e-Meterai & Foto",
      desc: "Simulasi QR/TTD & latar pasfoto",
      highlight: false,
    },
    {
      href: `/kartu-target${instQuery}`,
      tag: "PNG 9:16",
      label: "Kartu Target CPNS",
      desc: "Kartu siap share Story & WA",
      highlight: false,
    },
    {
      href: "/sanggah-administrasi",
      tag: "Jan 2027",
      label: "Sanggah TMS 2026",
      desc: "Cek kelayakan & draf sanggah",
      highlight: false,
    },
  ];

  return (
    <section
      aria-label="Alat wajib sebelum submit SSCASN"
      className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
            Wajib Cek Sebelum Tutup Pendaftaran (21 Des 2026)
          </p>
          <h2 className="text-sm sm:text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Alat Pra-Submit Anti-TMS Gratis di Browser
          </h2>
        </div>
        <Link
          href={`/cek-tms${instQuery}`}
          className="inline-flex items-center min-h-[36px] text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
        >
          Mulai Audit 60 Detik
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className={`group rounded-xl border p-3 flex flex-col justify-between gap-1.5 min-h-[84px] transition-colors ${
              tool.highlight
                ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#9DD0BE] dark:border-[#2B4E44] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                : "bg-[#FAF9F5] dark:bg-[#192220] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[10px] font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                {tool.tag}
              </span>
            </div>
            <div className="space-y-0.5">
              <p className="text-xs sm:text-[13px] font-extrabold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] leading-tight">
                {tool.label}
              </p>
              <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] leading-snug line-clamp-2">
                {tool.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
