import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { CHANGELOG_RELEASES, type ReleaseItem } from "@/lib/changelog-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Changelog & Pembaruan Fitur | CPNSbisa!",
  description:
    "Catatan riwayat pembaruan fitur, peningkatan performa, dan penguatan keamanan platform latihan CAT CPNS gratis CPNSbisa!.",
  alternates: { canonical: "/changelog" },
};

function badgeStyle(badge: ReleaseItem["badge"]): string {
  if (badge === "Fitur Baru") {
    return "bg-[#5EEAD4] text-[#0d1f1b]";
  }
  if (badge === "Keamanan") {
    return "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300";
  }
  return "bg-[#E6F4F0] dark:bg-[#102B25] text-[#117560] dark:text-[#5EEAD4]";
}

export default async function ChangelogPage() {
  const user = await getSessionUser();

  return (
    <div className="min-h-screen bg-[#F8FAF9] dark:bg-[#08110F] text-[#0d1f1b] dark:text-[#F8FAF9]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-16 space-y-8">
        <div>
          <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#E4F5EF] via-[#D8EFE7] to-[#CBEAE0] dark:from-[#0c211d] dark:via-[#102B25] dark:to-[#14342D] border-b border-x border-[#BFE0D4] dark:border-[#1F473E] px-5 sm:px-10 py-8 sm:py-11">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-xs font-extrabold">
                CHANGELOG • CATATAN PEMBARUAN
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#0d1f1b] dark:text-white">
                Riwayat Pembaruan CPNSbisa!
              </h1>
              <p className="text-sm sm:text-base text-[#182723] dark:text-[#C3D2C8] leading-relaxed">
                Daftar fitur baru, penyempurnaan pengalaman belajar, dan peningkatan keamanan yang
                sudah dirilis di CPNSbisa!.
              </p>
            </div>
          </section>
        </div>

        <main id="main-content" className="max-w-[960px] mx-auto space-y-5">
          {CHANGELOG_RELEASES.map((rel) => (
            <article
              key={rel.version}
              className="rounded-3xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-5 sm:p-7 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#0a1f1b] dark:bg-white text-white dark:text-[#0d1f1b] text-xs font-extrabold font-mono">
                  {rel.version}
                </span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${badgeStyle(rel.badge)}`}>
                  {rel.badge}
                </span>
                <span className="text-xs font-semibold text-[#536B64] dark:text-[#95ADA5]">
                  {rel.date}
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-xl font-extrabold leading-snug text-[#0d1f1b] dark:text-white">
                  {rel.title}
                </h2>
                <p className="text-sm text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
                  {rel.summary}
                </p>
              </div>

              <ul className="space-y-2 text-sm text-[#2d423c] dark:text-[#C3D2C8] list-disc pl-5">
                {rel.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>

              {rel.links && rel.links.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {rel.links.map((lnk) =>
                    lnk.href.startsWith("https://") ? (
                      <a
                        key={lnk.href}
                        href={lnk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center min-h-[44px] px-4 rounded-full bg-[#4752C4] hover:bg-[#3B44A8] text-xs font-bold text-white transition-colors"
                      >
                        {lnk.label}
                      </a>
                    ) : (
                      <Link
                        key={lnk.href}
                        href={lnk.href}
                        className="inline-flex items-center min-h-[44px] px-4 rounded-full bg-[#F5F8F6] dark:bg-[#182723] border border-[#DDE6E0] dark:border-[#2d423c] hover:border-[#117560] text-xs font-bold text-[#0d1f1b] dark:text-white transition-colors"
                      >
                        {lnk.label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}
