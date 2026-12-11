import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { CpnsLogoMark } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan (404)",
  description: "Halaman yang kamu cari tidak tersedia atau sudah dipindahkan di CPNSbisa!.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <header className="w-full bg-white dark:bg-[#131917] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 min-h-[44px] text-[#101A17] dark:text-[#F2F7F4]"
          >
            <span className="w-8 h-8 rounded-lg bg-[#FAF9F5] dark:bg-[#0E1715] border border-[#E5E3DB] dark:border-[#25302C] inline-flex items-center justify-center shrink-0">
              <CpnsLogoMark className="w-6 h-6" />
            </span>
            <span className="font-extrabold text-lg">
              CPNS<span className="text-[#0F6855] dark:text-[#6EE0CC]">bisa!</span>
            </span>
          </Link>
          <ThemeToggle compact />
        </div>
      </header>

      <main id="main-content" className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-lg w-full bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 sm:p-8 text-center space-y-5">
          <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] font-mono text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
            ERROR 404
          </span>
          <div className="space-y-2">
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight">
              Halaman Tidak Ditemukan
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
              Tautan yang kamu buka mungkin sudah berubah, kedaluwarsa, atau terdapat kesalahan penulisan alamat URL.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <Link
              href="/"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-bold transition-colors"
            >
              Ke Beranda
            </Link>
            <Link
              href="/formasi"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] hover:border-[#117560] text-sm font-semibold transition-colors"
            >
              Cari Formasi CPNS
            </Link>
            <Link
              href="/kisi-kisi"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] hover:border-[#117560] text-sm font-semibold transition-colors"
            >
              Kisi-kisi &amp; Materi
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
