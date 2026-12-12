import React from "react";
import Link from "next/link";

interface SkdConversionStripProps {
  isLoggedIn: boolean;
  contextLabel?: string;
  contextInstansi?: string;
}

export function SkdConversionStrip({
  isLoggedIn,
  contextLabel,
  contextInstansi,
}: SkdConversionStripProps) {
  const heading =
    contextLabel ||
    (contextInstansi
      ? `Incar ${contextInstansi}? Cek target skor aman & latih soal SKD 2026`
      : "Sudah nemu formasi incaran? Uji kesiapan SKD 2026 tanpa login");

  return (
    <section
      aria-label="Langkah persiapan SKD CPNS 2026"
      className="rounded-2xl bg-[#EBF3EF] dark:bg-[#15221E] border border-[#C6DED4] dark:border-[#28443C] p-5 sm:p-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
            Lanjut ke Persiapan SKD CAT BKN • KepmenPANRB 674/2026
          </p>
          <h2 className="font-editorial text-lg sm:text-xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4] leading-snug">
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
            Cek ambang batas TWK 65, TIU 80, TKP 166 plus target skor aman 3x formasi, lalu coba
            langsung 40 contoh soal interaktif beserta pembahasan sebelum daftar tryout penuh 110 soal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-stretch sm:items-center gap-2.5 shrink-0">
          <Link
            href="/contoh-soal"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.98] text-center"
          >
            Coba 40 Contoh Soal SKD
          </Link>
          <Link
            href="/passing-grade"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#FAF9F5] dark:hover:bg-[#1B2320] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-semibold transition-colors text-center"
          >
            Kalkulator Passing Grade
          </Link>
          <Link
            href="/diagnostik"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#FAF9F5] dark:hover:bg-[#1B2320] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-[#0F6855] dark:text-[#7FD9C8] text-xs sm:text-sm font-semibold transition-colors text-center"
          >
            Tes Diagnostik 10 Menit
          </Link>
          <Link
            href={
              isLoggedIn
                ? "/tryouts/skd"
                : contextInstansi
                  ? `/register?next=${encodeURIComponent(`/onboarding?instansi=${encodeURIComponent(contextInstansi)}`)}`
                  : "/register"
            }
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-transparent hover:bg-white/70 dark:hover:bg-[#1B2320] border border-[#9EC6B7] dark:border-[#2E4D44] text-[#0F6855] dark:text-[#7FD9C8] text-xs sm:text-sm font-bold transition-colors text-center"
          >
            {isLoggedIn ? "Tryout CAT 110 Soal" : "Simpan Target & Daftar"}
          </Link>
        </div>
      </div>
    </section>
  );
}
