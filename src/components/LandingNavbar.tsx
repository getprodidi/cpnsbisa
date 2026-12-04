"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CpnsLogoMark, IconClose, IconMenu } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

interface LandingNavbarProps {
  isLoggedIn: boolean;
  isAdmin: boolean;
}

export function LandingNavbar({ isLoggedIn, isAdmin }: LandingNavbarProps) {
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
    { href: "/peluang-jurusan", label: "Peluang Jurusan" },
    { href: "/kisi-kisi", label: "Kisi-kisi" },
    { href: "/#pratinjau-cat", label: "Coba CAT" },
    { href: "/#panduan-video", label: "Tutorial" },
    { href: "/leaderboard", label: "Leaderboard" },
    { href: "/#faq", label: "FAQ" },
  ];

  return (
    <header className="rounded-t-3xl sm:rounded-t-[32px] 2xl:rounded-t-[40px] bg-gradient-to-b from-[#D4E6FD] to-[#CBE0FD] dark:from-[#0F1E3D] dark:to-[#122346] border-t border-x border-[#C3DBFA] dark:border-[#243B6B] px-4 sm:px-8 lg:px-12 2xl:px-16 pt-4 pb-3 sm:pt-5 sm:pb-4">
      <div className="flex items-center justify-between gap-3 sm:gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 min-h-[44px] text-[#111318] dark:text-white rounded-lg shrink-0"
        >
          <span className="w-9 h-9 rounded-xl bg-[#121728] dark:bg-[#D9FA4D] text-[#D9FA4D] dark:text-[#111318] flex items-center justify-center">
            <CpnsLogoMark className="w-6 h-6" />
          </span>
          <span className="text-lg xl:text-xl font-extrabold tracking-tight">
            CPNS<span className="text-[#3445C2] dark:text-[#93B4FF]">bisa!</span>
          </span>
        </Link>

        {/* Tablet & Desktop nav links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-5 xl:gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#1E293B] dark:text-[#CBD5E1] hover:text-[#3445C2] dark:hover:text-white py-2 transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <ThemeToggle compact />
          {!isLoggedIn && (
            <Link
              href="/login"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full text-sm font-semibold text-[#111318] dark:text-white hover:bg-white/60 dark:hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              Masuk
            </Link>
          )}
          <Link
            href={isLoggedIn ? (isAdmin ? "/admin" : "/dashboard") : "/register"}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] pl-5 pr-2 rounded-full bg-[#D9FA4D] hover:bg-[#C8F03A] text-[#111318] text-sm font-bold transition-colors whitespace-nowrap shadow-xs"
          >
            <span>{isLoggedIn ? (isAdmin ? "Panel Admin" : "Dashboard") : "Daftar Gratis"}</span>
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-full bg-[#121728] text-white inline-flex items-center justify-center text-xs"
            >
              ↗
            </span>
          </Link>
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
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-full bg-white/80 dark:bg-[#111827] border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#111318] dark:text-white"
          >
            {open ? <IconClose className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Tablet medium quick nav bar (768px - 1023px) */}
      <nav
        aria-label="Navigasi tablet"
        className="hidden md:flex lg:hidden items-center justify-center flex-wrap gap-x-5 gap-y-1 pt-3 mt-3 border-t border-[#111318]/10 dark:border-white/10"
      >
        {navLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-sm font-medium text-[#1E293B] dark:text-[#CBD5E1] hover:text-[#3445C2] dark:hover:text-white py-1"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden mt-3 p-3 rounded-2xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] shadow-md space-y-1.5">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl text-sm font-semibold text-[#111318] dark:text-white hover:bg-[#F2F4FC] dark:hover:bg-[#1E293B]"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2.5 border-t border-[#DCE4F0] dark:border-[#263348] grid grid-cols-2 gap-2">
            {isLoggedIn ? (
              <Link
                href={isAdmin ? "/admin" : "/dashboard"}
                onClick={() => setOpen(false)}
                className="col-span-2 flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[#D9FA4D] text-[#111318] text-sm font-bold"
              >
                {isAdmin ? "Buka Panel Admin" : "Masuk Dashboard"}
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center min-h-[44px] px-4 rounded-full border border-[#DCE4F0] dark:border-[#263348] text-sm font-semibold"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[#D9FA4D] text-[#111318] text-sm font-bold"
                >
                  Daftar Gratis
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
