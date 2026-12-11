"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CpnsLogoMark, IconClose, IconMenu } from "./Icons";
import { EditorialCta } from "./EditorialCta";
import { ThemeToggle } from "./ThemeToggle";

interface LandingNavbarProps {
  isLoggedIn: boolean;
  isAdmin: boolean;
}

export function LandingNavbar({ isLoggedIn, isAdmin }: LandingNavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navLinks = [
    { href: "/formasi", label: "Formasi 2026" },
    { href: "/sprint-tiu", label: "Sprint TIU" },
    { href: "/diagnostik", label: "Diagnostik 10m" },
    { href: "/#alat-gratis", label: "Alat Gratis" },
    { href: "/kisi-kisi", label: "Kisi-kisi" },
    { href: "/leaderboard", label: "Leaderboard" },
  ];

  const mobileQuickTools = [
    { href: "/cek-tms", label: "Cek Risiko TMS 60 Detik" },
    { href: "/bedah-tiu", label: "Video Bedah TIU (12 Episode)" },
    { href: "/latihan-matriks", label: "Simulator Matriks Figural 3x3" },
    { href: "/simulasi-ranking", label: "Simulasi Ranking SKD 40% + SKB 60%" },
    { href: "/formasi-sepi", label: "Radar Formasi Paling Sepi" },
    { href: "/generator-surat", label: "Generator Surat Lamaran & 5 Poin" },
    { href: "/banding-formasi", label: "Banding Formasi Head-to-Head" },
    { href: "/alat-berkas", label: "Alat Berkas & Pasfoto SSCASN" },
    { href: "/gaji-pns", label: "Kalkulator Gaji & Tukin PNS" },
    { href: "/rencana-belajar", label: "Rencana Belajar 30/45/60 Hari" },
    { href: "/ruang-belajar", label: "Ruang Mabar Grup (3-20 Org)" },
  ];

  function isLinkActive(href: string) {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="w-full bg-white dark:bg-[#131917] border-b border-[#E5E3DB] dark:border-[#25302C]">
      <div className="max-w-[1440px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-14 py-3 2xl:py-3.5">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 min-h-[44px] text-[#101A17] dark:text-[#F2F7F4] rounded-lg shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-[#FAF9F5] dark:bg-[#0E1715] border border-[#E5E3DB] dark:border-[#25302C] flex items-center justify-center shrink-0">
              <CpnsLogoMark className="w-6 h-6" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              CPNS<span className="text-[#0F6855] dark:text-[#6EE0CC]">bisa!</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-6 xl:gap-7 2xl:gap-9">
            {navLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm 2xl:text-[15px] py-2 transition-colors whitespace-nowrap ${
                    active
                      ? "font-semibold text-[#0F6855] dark:text-[#6EE0CC]"
                      : "font-medium text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <ThemeToggle compact />
            {!isLoggedIn && (
              <Link
                href="/login"
                className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl text-sm font-semibold text-[#3B4A45] dark:text-[#D8E2DD] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] transition-colors whitespace-nowrap"
              >
                Masuk
              </Link>
            )}
            <EditorialCta
              href={isLoggedIn ? (isAdmin ? "/admin" : "/dashboard") : "/register"}
              variant="primary"
              size="sm"
            >
              {isLoggedIn ? (isAdmin ? "Panel Admin" : "Dashboard") : "Daftar Gratis"}
            </EditorialCta>
          </div>

          {/* Mobile & Small Tablet controls (< 768px) */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle compact />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Tutup menu" : "Buka menu"}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]"
            >
              {open ? <IconClose className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Tablet medium quick nav bar (768px - 1023px) */}
        <nav
          aria-label="Navigasi tablet"
          className="hidden md:flex lg:hidden items-center justify-center flex-wrap gap-x-5 gap-y-1 pt-2.5 mt-2.5 border-t border-[#E5E3DB] dark:border-[#25302C]"
        >
          {navLinks.map((item) => {
            const active = isLinkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm py-1 ${
                  active
                    ? "font-semibold text-[#0F6855] dark:text-[#6EE0CC]"
                    : "font-medium text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Drawer */}
        {open && (
          <div className="md:hidden mt-3 p-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center min-h-[44px] px-3 rounded-xl text-sm font-semibold ${
                  isLinkActive(item.href)
                    ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                    : "text-[#101A17] dark:text-[#F2F7F4] hover:bg-white dark:hover:bg-[#131917]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 mt-1 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-1">
              <p className="px-3 pt-1 text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                Alat &amp; Fitur Cepat
              </p>
              {mobileQuickTools.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center min-h-[44px] px-3 rounded-xl text-sm font-semibold ${
                    isLinkActive(item.href)
                      ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                      : "text-[#101A17] dark:text-[#F2F7F4] hover:bg-white dark:hover:bg-[#131917]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="pt-2.5 mt-1 border-t border-[#E5E3DB] dark:border-[#25302C] grid grid-cols-2 gap-2">
              {isLoggedIn ? (
                <EditorialCta
                  href={isAdmin ? "/admin" : "/dashboard"}
                  onClick={() => setOpen(false)}
                  variant="primary"
                  size="md"
                  fullWidth
                  className="col-span-2"
                >
                  {isAdmin ? "Buka Panel Admin" : "Masuk Dashboard"}
                </EditorialCta>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#DDDAD0] dark:border-[#25302C] text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4]"
                  >
                    Masuk
                  </Link>
                  <EditorialCta
                    href="/register"
                    onClick={() => setOpen(false)}
                    variant="primary"
                    size="md"
                    fullWidth
                  >
                    Daftar Gratis
                  </EditorialCta>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
