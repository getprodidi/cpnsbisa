import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { CHANGELOG_RELEASES, type ReleaseItem } from "@/lib/changelog-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/changelog",
  title: "Changelog & Pembaruan Fitur CPNSbisa!",
  description:
    "Riwayat rilis fitur baru, paket tryout HOTS SKD/SKB, peningkatan kecepatan, dan penguatan keamanan platform latihan CAT CPNS gratis CPNSbisa!.",
});

function badgeStyle(badge: ReleaseItem["badge"]): string {
  if (badge === "Fitur Baru") {
    return "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] border border-[#C6DED4] dark:border-[#2A423A]";
  }
  if (badge === "Keamanan") {
    return "bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/50";
  }
  return "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#D8E2DD] border border-[#E5E3DB] dark:border-[#25302C]";
}

export default async function ChangelogPage() {
  const user = await getSessionUser();

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Changelog & Pembaruan Fitur CPNSbisa!",
            url: "https://cpnsbisa.com/changelog",
            inLanguage: "id-ID",
          },
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Changelog", path: "/changelog" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Changelog • Catatan pembaruan
            </p>
            <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
              Riwayat Pembaruan CPNSbisa!
            </h1>
            <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72]">
              Daftar fitur baru, penyempurnaan pengalaman belajar, dan peningkatan keamanan yang
              sudah dirilis di CPNSbisa!.
            </p>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 space-y-5">
          {CHANGELOG_RELEASES.map((rel) => (
            <article
              key={rel.version}
              className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold font-mono">
                  {rel.version}
                </span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${badgeStyle(rel.badge)}`}>
                  {rel.badge}
                </span>
                <span className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                  {rel.date}
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="font-editorial text-xl sm:text-2xl font-bold leading-snug text-[#101A17] dark:text-[#F2F7F4]">
                  {rel.title}
                </h2>
                <p className="text-[15px] text-[#3B4A45] dark:text-[#9FB2AA] leading-[1.72]">
                  {rel.summary}
                </p>
              </div>

              <ul className="space-y-2 text-[15px] text-[#24322D] dark:text-[#D8E2DD] list-disc pl-5">
                {rel.highlights.map((item) => (
                  <li key={item} className="leading-[1.75]">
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
                        className="inline-flex items-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-xs font-semibold text-white dark:text-[#0C100F] transition-colors"
                      >
                        {lnk.label}
                      </a>
                    ) : (
                      <Link
                        key={lnk.href}
                        href={lnk.href}
                        className="inline-flex items-center min-h-[44px] px-4 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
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
      <SiteFooter />
    </div>
  );
}
