"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CpnsLogoMark, IconClose, IconMenu } from "./Icons";
import { EditorialCta } from "./EditorialCta";
import { ThemeToggle } from "./ThemeToggle";
import { IconCoffeeCup } from "./SupportTakoButton";
import { TAKO_SUPPORT_URL } from "@/lib/support-config";

interface LandingNavbarProps {
  isLoggedIn: boolean;
  isAdmin: boolean;
}

export function LandingNavbar({ isLoggedIn, isAdmin }: LandingNavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    { href: "/kuadran-emas", label: "Kuadran Emas" },
    { href: "/cek-tms", label: "Berkas Anti-TMS" },
    { href: "/contoh-soal", label: "Contoh Soal" },
    { href: "/kisi-kisi", label: "Kisi-kisi" },
    { href: "/#alat-gratis", label: "Semua Alat" },
  ];

  const mobilePhaseGroups = [
    {
      title: "1. Riset Formasi 2026",
      items: [
        { href: "/formasi", label: "Cari 28.683 Formasi" },
        { href: "/instansi", label: "Panduan 23 Instansi" },
        { href: "/kuadran-emas", label: "Peta Kuadran Emas 2D" },
        { href: "/formasi-sepi", label: "Radar Formasi Sepi" },
        { href: "/peluang-jurusan", label: "Peluang per Jurusan" },
        { href: "/statistik-formasi", label: "Statistik & Top Gaji" },
        { href: "/banding-formasi", label: "Bandingkan Formasi" },
      ],
    },
    {
      title: "2. Berkas SSCASN Anti-TMS",
      items: [
        { href: "/cek-tms", label: "Cek Risiko TMS 60 Detik" },
        { href: "/generator-surat", label: "Generator Surat & 5 Poin" },
        { href: "/alat-berkas", label: "Pasfoto, PDF & e-Meterai" },
        { href: "/checklist", label: "Checklist Berkas 2026" },
        { href: "/sanggah-administrasi", label: "Sanggah Administrasi TMS" },
        { href: "/kartu-target", label: "Kartu Target PNG" },
      ],
    },
    {
      title: "3. Latihan CAT SKD & SKB",
      items: [
        { href: "/diagnostik", label: "Tes Diagnostik 10 Menit" },
        { href: "/contoh-soal", label: "Contoh Soal & Pembahasan" },
        { href: "/passing-grade", label: "Passing Grade & Kalkulator" },
        { href: "/kisi-kisi", label: "68 Modul Kisi-kisi" },
        { href: "/bedah-tiu", label: "Video Bedah TIU (12 Eps)" },
        { href: "/latihan-matriks", label: "Simulator Matriks 3x3" },
        { href: "/sprint-tiu", label: "Sprint TIU 60 Detik" },
        { href: "/simulasi-ranking", label: "Simulasi Ranking 40/60" },
      ],
    },
  ];

  function isLinkActive(href: string) {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white dark:bg-[#131917] border-b transition-[box-shadow,border-color] duration-200 ease-out ${
        scrolled
          ? "border-[#DDDAD0] dark:border-[#2A3733] shadow-[0_6px_20px_-14px_rgba(16,26,23,0.22)] dark:shadow-[0_8px_22px_-14px_rgba(0,0,0,0.65)]"
          : "border-[#E5E3DB] dark:border-[#25302C]"
      }`}
    >
      <div className="max-w-[1440px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-14 py-2.5 2xl:py-3">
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

          {/* Desktop nav links with clear active indicator bar */}
          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1.5 xl:gap-2 2xl:gap-3">
            {navLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center min-h-[44px] px-3 rounded-xl text-sm 2xl:text-[15px] transition-colors whitespace-nowrap ${
                    active
                      ? "font-semibold text-[#0F6855] dark:text-[#6EE0CC] bg-[#EBF3EF]/75 dark:bg-[#172420]"
                      : "font-medium text-[#3B4A45] dark:text-[#B3C3BC] hover:text-[#101A17] dark:hover:text-[#F2F7F4] hover:bg-[#F3F2EC]/70 dark:hover:bg-[#1B2320]/70"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-[#117560] dark:bg-[#5EEAD4]"
                    />
                  )}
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
              aria-controls="landing-mobile-menu"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              className="inline-flex items-center gap-1.5 min-h-[44px] pl-2.5 pr-3 rounded-xl bg-white dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
            >
              <span className="relative w-5 h-5 inline-flex items-center justify-center shrink-0" aria-hidden="true">
                <span
                  className={`absolute inset-0 inline-flex items-center justify-center transition-[opacity,filter,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                    open ? "scale-100 opacity-100 blur-0" : "scale-[0.25] opacity-0 blur-[4px]"
                  }`}
                >
                  <IconClose className="w-5 h-5" />
                </span>
                <span
                  className={`inline-flex items-center justify-center transition-[opacity,filter,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                    open ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-0"
                  }`}
                >
                  <IconMenu className="w-5 h-5" />
                </span>
              </span>
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Tablet medium quick nav bar (768px - 1023px) with full 44px touch targets */}
        <nav
          aria-label="Navigasi tablet"
          className="hidden md:flex lg:hidden items-center justify-center flex-wrap gap-x-2 gap-y-0.5 pt-2 mt-2 border-t border-[#E5E3DB] dark:border-[#25302C]"
        >
          {navLinks.map((item) => {
            const active = isLinkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center min-h-[44px] px-3 rounded-xl text-sm transition-colors ${
                  active
                    ? "font-semibold bg-[#EBF3EF]/80 dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC]"
                    : "font-medium text-[#3B4A45] dark:text-[#B3C3BC] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Drawer (scrollable within viewport height + click-outside backdrop) */}
        {open && (
          <>
            <div
              aria-hidden="true"
              onClick={() => setOpen(false)}
              className="md:hidden fixed inset-0 top-[65px] z-30 bg-[#0C100F]/45"
            />
            <div
              id="landing-mobile-menu"
              className="md:hidden relative z-40 mt-3 p-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] shadow-xl space-y-3 max-h-[calc(100dvh-5.5rem)] overflow-y-auto cpns-panel-enter"
            >
            {mobilePhaseGroups.map((group) => (
              <div key={group.title} className="space-y-1.5">
                <p className="px-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                  {group.title}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center min-h-[44px] px-2.5 py-1.5 rounded-xl text-xs font-semibold leading-snug transition-colors border ${
                        isLinkActive(item.href)
                          ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#7FD9C8]"
                          : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="pt-2.5 mt-1 border-t border-[#E5E3DB] dark:border-[#25302C] grid grid-cols-2 gap-2">
              <a
                href={TAKO_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="col-span-2 flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#28443C] text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]"
              >
                <IconCoffeeCup className="w-4 h-4 shrink-0" />
                <span>Traktir Kopi Server (Tako) • 100% Sukarela</span>
              </a>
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
          </>
        )}
      </div>
    </header>
  );
}
