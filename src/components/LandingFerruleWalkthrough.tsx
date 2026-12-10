import React from "react";
import Link from "next/link";
import { IconArrowRight, IconCheckCircle, IconShield } from "./Icons";
import { EditorialCta } from "./EditorialCta";

interface LandingFerruleWalkthroughProps {
  formasiCount: number;
  totalFormasiCasn?: number;
  ctaHref: string;
}

export function LandingFerruleWalkthrough({
  formasiCount,
  totalFormasiCasn = 28683,
  ctaHref,
}: LandingFerruleWalkthroughProps) {
  return (
    <section
      aria-labelledby="ferrule-walkthrough-heading"
      className="bg-dark-forest-grid text-[#F2F7F4] border-y border-[#1F2C28]"
    >
      <div className="max-w-[1440px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-14 py-12 sm:py-16 2xl:py-20 space-y-8 2xl:space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-wider uppercase text-[#5EEAD4]">
              Alur Persiapan Terpadu
            </p>
            <h2
              id="ferrule-walkthrough-heading"
              className="font-editorial text-[clamp(1.75rem,3.2vw,2.65rem)] font-bold tracking-[-0.015em] leading-[1.12] text-[#F2F7F4]"
            >
              Tiga langkah dari pilih formasi ke{" "}
              <span className="italic text-[#5EEAD4]">siap tempur CAT.</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#9FB2AA] leading-[1.7]">
              Pratinjau alur kerja nyata CPNSbisa! dari mencari formasi berpeluang besar,
              mengerjakan CAT Mode Ketat, sampai mengantongi sertifikat dan analisis topik lemah.
            </p>
          </div>
          <EditorialCta href={ctaHref} variant="frosted-accent" size="md">
            Mulai Alur Persiapan
          </EditorialCta>
        </div>

        {/* 3 Real Mini Product Surfaces (Ferrule 1:1 scale walkthrough pattern) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 2xl:gap-8">
          {/* Step 01: Pilih Formasi BKN */}
          <div className="flex flex-col space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-xs font-bold text-[#5EEAD4]">01</span>
              <h3 className="text-lg font-bold tracking-tight text-[#F2F7F4]">
                Pilih Formasi &amp; Cek Rasio
              </h3>
            </div>

            <div className="rounded-2xl bg-[#131917] border border-[#25302C] p-4 sm:p-5 flex flex-col justify-between min-h-[320px] space-y-4">
              <div className="flex items-center justify-between text-xs border-b border-[#222D29] pb-3">
                <span className="font-semibold text-[#F2F7F4]">Radar Formasi BKN 2026</span>
                <span className="font-mono text-[11px] text-[#5EEAD4] tabular-nums">
                  {totalFormasiCasn.toLocaleString("id-ID")} Formasi
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    badge: "TI",
                    title: "Pranata Komputer Ahli Pertama",
                    meta: "S-1 Teknik Informatika • Rp 7,4 - 9,1 jt",
                    ratio: "13,2 : 1",
                    tone: "text-[#5EEAD4] bg-[#172420] border-[#29493F]",
                    fill: "72%",
                  },
                  {
                    badge: "AUD",
                    title: "Auditor Ahli Pertama",
                    meta: "S-1 Akuntansi • Inspektorat Jenderal",
                    ratio: "6,4 : 1",
                    tone: "text-emerald-300 bg-emerald-950/60 border-emerald-800/70",
                    fill: "88%",
                  },
                  {
                    badge: "HKM",
                    title: "Analis Hukum Pertanahan",
                    meta: "S-1 Ilmu Hukum • 14 titik lokasi",
                    ratio: "24,5 : 1",
                    tone: "text-amber-300 bg-amber-950/60 border-amber-800/70",
                    fill: "44%",
                  },
                ].map((row) => (
                  <div key={row.title} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-[#172420] border border-[#29493F] text-[#5EEAD4] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                          {row.badge}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#F2F7F4] truncate">
                            {row.title}
                          </p>
                          <p className="text-[11px] text-[#9FB2AA] truncate">{row.meta}</p>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-md border font-mono text-[10px] font-bold tabular-nums shrink-0 ${row.tone}`}
                      >
                        {row.ratio}
                      </span>
                    </div>
                    <div className="h-1 rounded-full bg-[#1E2925] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#5EEAD4]"
                        style={{ width: row.fill }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#222D29] flex items-center justify-between text-[11px] text-[#9FB2AA]">
                <span>Impor syarat berkas ke Checklist</span>
                <Link
                  href="/formasi"
                  className="group inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#5EEAD4] hover:underline"
                >
                  <span>Buka Explorer</span>
                  <IconArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] text-[#9FB2AA] leading-relaxed">
              Saring lowongan berdasarkan jurusan kuliah, cek rasio pelamar vs kuota resmi BKN, dan
              targetkan rumpun SKB sebelum mulai belajar.
            </p>
          </div>

          {/* Step 02: Simulasi CAT Mode Ketat */}
          <div className="flex flex-col space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-xs font-bold text-[#5EEAD4]">02</span>
              <h3 className="text-lg font-bold tracking-tight text-[#F2F7F4]">
                Ujian CAT Server Timer &amp; Shortcut
              </h3>
            </div>

            <div className="rounded-2xl bg-[#131917] border border-[#25302C] p-4 sm:p-5 flex flex-col justify-between min-h-[320px] space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#222D29] pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-[#172420] border border-[#29493F] text-[#5EEAD4] font-mono text-[10px] font-bold">
                    NO. 18 / 110
                  </span>
                  <span className="text-xs text-[#9FB2AA]">TIU • Berbalik Nilai</span>
                </div>
                <span className="font-mono text-xs font-bold text-[#F2F7F4] tabular-nums">
                  01:14:32
                </span>
              </div>

              <div className="space-y-2">
                {[
                  { id: "A", text: "3 orang pekerja tambahan", active: false },
                  { id: "B", text: "5 orang pekerja tambahan", active: true },
                  { id: "E", text: "20 orang pekerja (jebakan total)", active: false },
                ].map((opt) => (
                  <div
                    key={opt.id}
                    className={`rounded-xl px-3 py-2.5 border text-xs flex items-center justify-between gap-2 ${
                      opt.active
                        ? "bg-[#172420] border-[#5EEAD4] text-[#F2F7F4] font-semibold"
                        : "bg-[#18201D] border-[#25302C] text-[#9FB2AA]"
                    }`}
                  >
                    <span>
                      <strong className={opt.active ? "text-[#5EEAD4] mr-2" : "mr-2"}>
                        {opt.id}.
                      </strong>
                      {opt.text}
                    </span>
                    {opt.active && (
                      <IconCheckCircle className="w-4 h-4 text-[#5EEAD4] shrink-0" />
                    )}
                  </div>
                ))}
              </div>

              {/* Ferrule-inspired keyboard shortcut footer strip */}
              <div className="pt-3 border-t border-[#222D29] space-y-2.5">
                <div className="rounded-lg bg-[#0D1311] border border-[#1E2925] px-2.5 py-2 flex flex-wrap items-center justify-center gap-2 text-[10px] text-[#9FB2AA]">
                  <span className="inline-flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-[#1B2320] border border-[#30403A] font-mono text-[#5EEAD4]">
                      A-E
                    </kbd>
                    <span>Pilih</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-[#1B2320] border border-[#30403A] font-mono text-[#5EEAD4]">
                      R
                    </kbd>
                    <span>Ragu</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-[#1B2320] border border-[#30403A] font-mono text-[#5EEAD4]">
                      Z
                    </kbd>
                    <span>Undo</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <IconShield className="w-3.5 h-3.5 text-[#5EEAD4]" />
                    <span>Kamera Lokal</span>
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] text-[#9FB2AA] leading-relaxed">
              Setiap sesi terkunci waktu server dan urutan acak per subtes, lengkap dengan Kertas
              Buram TIU dan Mode Ketat anti-curang.
            </p>
          </div>

          {/* Step 03: Evaluasi & Sertifikat QR */}
          <div className="flex flex-col space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-xs font-bold text-[#5EEAD4]">03</span>
              <h3 className="text-lg font-bold tracking-tight text-[#F2F7F4]">
                Radar Topik &amp; Sertifikat QR A4
              </h3>
            </div>

            <div className="rounded-2xl bg-[#131917] border border-[#25302C] p-4 sm:p-5 flex flex-col justify-between min-h-[320px] space-y-4">
              <div className="flex items-center justify-between border-b border-[#222D29] pb-3">
                <span className="text-xs font-semibold text-[#F2F7F4]">Hasil Tryout Akbar #1</span>
                <span className="px-2 py-0.5 rounded-md bg-[#172420] border border-[#29493F] text-[#5EEAD4] font-mono text-[10px] font-bold">
                  LULUS PG
                </span>
              </div>

              {/* 3 compact subtest KPI boxes with vertical hairline style */}
              <div className="grid grid-cols-3 border-y border-[#222D29] py-2.5 text-center tabular-nums">
                <div>
                  <p className="text-[10px] font-mono text-[#9FB2AA]">TWK</p>
                  <p className="text-lg font-extrabold text-[#F2F7F4]">115</p>
                </div>
                <div className="border-x border-[#222D29]">
                  <p className="text-[10px] font-mono text-[#9FB2AA]">TIU</p>
                  <p className="text-lg font-extrabold text-[#5EEAD4]">145</p>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-[#9FB2AA]">TKP</p>
                  <p className="text-lg font-extrabold text-[#F2F7F4]">196</p>
                </div>
              </div>

              {/* Inline SVG score growth chart (Ferrule chart pattern) */}
              <div className="space-y-1.5">
                <svg
                  viewBox="0 0 320 92"
                  className="w-full h-[88px] overflow-visible"
                  role="img"
                  aria-label="Grafik tren skor peserta"
                >
                  <line x1="0" y1="78" x2="320" y2="78" stroke="#222D29" strokeWidth="1" />
                  <line
                    x1="0"
                    y1="42"
                    x2="320"
                    y2="42"
                    stroke="#384B44"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 10 68 L 72 56 L 136 60 L 200 34 L 260 22 L 310 12"
                    fill="none"
                    stroke="#5EEAD4"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="10" cy="68" r="3" fill="#5EEAD4" />
                  <circle cx="72" cy="56" r="3" fill="#5EEAD4" />
                  <circle cx="136" cy="60" r="3" fill="#5EEAD4" />
                  <circle cx="200" cy="34" r="3" fill="#5EEAD4" />
                  <circle cx="260" cy="22" r="3" fill="#5EEAD4" />
                  <circle cx="310" cy="12" r="4.5" fill="#5EEAD4" stroke="#0C100F" strokeWidth="2" />
                </svg>
                <div className="flex items-center justify-between text-[10px] text-[#9FB2AA]">
                  <span>Garis putus: Ambang batas PG 311</span>
                  <span className="font-mono text-[#5EEAD4] font-semibold">Total 456</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#222D29] flex items-center justify-between text-[11px] text-[#9FB2AA]">
                <span>Sertifikat PDF A4 + Buku Soal Salah</span>
                <span className="font-mono text-[#F2F7F4] font-semibold">{formasiCount} SKB</span>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] text-[#9FB2AA] leading-relaxed">
              Unduh Buku Pembahasan PDF, pantau radar kelemahan topik, dan latih ulang khusus nomor
              yang masih salah lewat Smart Drill.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
