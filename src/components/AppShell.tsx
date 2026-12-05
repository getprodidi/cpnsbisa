"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CpnsLogoMark,
  IconBookmark,
  IconBook,
  IconBriefcase,
  IconChart,
  IconChat,
  IconClose,
  IconDashboard,
  IconDuel,
  IconExam,
  IconFlag,
  IconLogout,
  IconMenu,
  IconSearch,
  IconShield,
  IconTrophy,
  IconUpload,
  IconUser,
} from "./Icons";
import { ThemeToggle } from "./ThemeToggle";
import { PwaInstallButton } from "./PwaInstallButton";
import { getInitials } from "@/lib/scoring";

export interface ShellUser {
  id: string;
  name: string;
  email: string;
  role: string;
  targetInstansi: string | null;
  targetFormasi?: { name: string } | null;
}

interface NavGroup {
  label: string;
  items: Array<{
    href: string;
    label: string;
    icon: React.ReactNode;
    matchExact?: boolean;
  }>;
}

interface AppShellProps {
  user: ShellUser;
  mode: "member" | "admin";
  title: string;
  children: React.ReactNode;
}

export function AppShell({ user, mode, title, children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.mobileBottomNav = "1";
    window.dispatchEvent(new Event("cpnsbisa:layoutchange"));
    return () => {
      delete document.documentElement.dataset.mobileBottomNav;
      window.dispatchEvent(new Event("cpnsbisa:layoutchange"));
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const memberGroups: NavGroup[] = [
    {
      label: "Utama",
      items: [
        { href: "/dashboard", label: "Dashboard", icon: <IconDashboard className="w-5 h-5" />, matchExact: true },
        { href: "/daily", label: "Kuis Harian (5 Soal)", icon: <IconExam className="w-5 h-5" /> },
        { href: "/duel", label: "Duel 1v1 (Mabar)", icon: <IconDuel className="w-5 h-5" /> },
        { href: "/ai-tutor", label: "AI Tutor CPNS", icon: <IconChat className="w-5 h-5" /> },
      ],
    },
    {
      label: "Latihan & Materi",
      items: [
        { href: "/tryout-akbar", label: "Tryout Akbar", icon: <IconTrophy className="w-5 h-5" /> },
        { href: "/tryouts/skd", label: "Tryout SKD", icon: <IconExam className="w-5 h-5" /> },
        { href: "/tryouts/skb", label: "Latihan SKB", icon: <IconBriefcase className="w-5 h-5" /> },
        { href: "/drill/custom", label: "Latihan Custom", icon: <IconExam className="w-5 h-5" /> },
        { href: "/materials", label: "Materi Bacaan", icon: <IconBook className="w-5 h-5" /> },
        { href: "/trik-tiu", label: "Trik Cepat TIU", icon: <IconBook className="w-5 h-5" /> },
        { href: "/flashcards", label: "Flashcard Hafalan", icon: <IconBookmark className="w-5 h-5" /> },
      ],
    },
    {
      label: "Formasi & Berkas 2026",
      items: [
        { href: "/formasi", label: "Cari Formasi 2026", icon: <IconSearch className="w-5 h-5" /> },
        { href: "/peluang-jurusan", label: "Peluang Jurusan", icon: <IconSearch className="w-5 h-5" /> },
        { href: "/statistik-formasi", label: "Statistik & Top Gaji", icon: <IconChart className="w-5 h-5" /> },
        { href: "/checklist", label: "Checklist Berkas", icon: <IconBookmark className="w-5 h-5" /> },
        { href: "/alat-berkas", label: "Alat Berkas SSCASN", icon: <IconUpload className="w-5 h-5" /> },
        { href: "/jadwal", label: "Jadwal CPNS 2026", icon: <IconExam className="w-5 h-5" /> },
      ],
    },
    {
      label: "Evaluasi & Akun",
      items: [
        { href: "/progress", label: "Progres & Radar", icon: <IconChart className="w-5 h-5" /> },
        { href: "/bookmarks", label: "Bookmark & Salah", icon: <IconBookmark className="w-5 h-5" /> },
        { href: "/calculator", label: "Kalkulator SKD+SKB", icon: <IconChart className="w-5 h-5" /> },
        { href: "/leaderboard", label: "Leaderboard", icon: <IconTrophy className="w-5 h-5" /> },
        { href: "/profile", label: "Profil & Target", icon: <IconUser className="w-5 h-5" /> },
        ...(user.role === "ADMIN"
          ? [{ href: "/admin", label: "Panel Admin", icon: <IconShield className="w-5 h-5" /> }]
          : []),
      ],
    },
  ];

  const adminGroups: NavGroup[] = [
    {
      label: "Pantauan & Cepat",
      items: [
        { href: "/admin", label: "Traffic Website", icon: <IconChart className="w-5 h-5" />, matchExact: true },
        { href: "/admin#users", label: "Daftar Pengguna", icon: <IconUser className="w-5 h-5" />, matchExact: true },
        { href: "/admin#pengumuman", label: "Pengumuman Web", icon: <IconFlag className="w-5 h-5" />, matchExact: true },
        { href: "/admin#inbox", label: "Kotak Masuk", icon: <IconChat className="w-5 h-5" />, matchExact: true },
      ],
    },
    {
      label: "Konten & Bank Soal",
      items: [
        { href: "/admin/packages", label: "Paket Tryout", icon: <IconExam className="w-5 h-5" /> },
        { href: "/admin/questions/import", label: "Import Bank Soal", icon: <IconUpload className="w-5 h-5" /> },
        { href: "/admin/materials", label: "Materi Bacaan", icon: <IconBook className="w-5 h-5" /> },
        { href: "/admin/formasi", label: "Formasi SKB", icon: <IconBriefcase className="w-5 h-5" /> },
        { href: "/tryouts/skb#request-skb", label: "Request Soal SKB", icon: <IconBookmark className="w-5 h-5" />, matchExact: true },
      ],
    },
    {
      label: "Moderasi",
      items: [
        { href: "/admin/reports", label: "Laporan & Diskusi", icon: <IconFlag className="w-5 h-5" /> },
        { href: "/dashboard", label: "Mode Peserta", icon: <IconDashboard className="w-5 h-5" /> },
      ],
    },
  ];

  const groups = mode === "admin" ? adminGroups : memberGroups;

  function isActive(href: string, matchExact?: boolean) {
    if (matchExact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) return;
    if (mode === "admin") {
      router.push(`/admin/packages?q=${encodeURIComponent(q)}`);
    } else {
      router.push(`/tryouts/skd?q=${encodeURIComponent(q)}`);
    }
  }

  const sidebarContent = (isDrawer: boolean) => (
    <div className="flex flex-col h-full bg-white dark:bg-[#101b18] border-r border-[#DDE6E0] dark:border-[#223630]">
      {/* Deep Botanical Pine brand header block */}
      <div className="bg-[#0B4A3E] text-white px-4 py-5 flex flex-col items-center text-center relative border-b border-white/10">
        {isDrawer && (
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              triggerRef.current?.focus();
            }}
            aria-label="Tutup menu navigasi"
            className="absolute top-3 right-3 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-white hover:bg-white/15"
          >
            <IconClose className="w-5 h-5" />
          </button>
        )}
        <Link href="/" className="flex flex-col items-center gap-2 focus-visible:outline-white rounded-lg p-1">
          <CpnsLogoMark variant="badge" className="w-11 h-11 shadow-sm" />
          {(!collapsed || isDrawer) && (
            <div>
              <span className="text-lg font-extrabold tracking-tight block leading-tight">CPNSbisa!</span>
              <span className="text-xs text-[#7CF2C6] font-semibold block mt-0.5">
                {mode === "admin" ? "Panel Administrator" : "Latihan CAT SKD & SKB"}
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation groups */}
      <nav aria-label={mode === "admin" ? "Navigasi Admin" : "Navigasi Peserta"} className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {groups.map((group) => (
          <div key={group.label}>
            {(!collapsed || isDrawer) && (
              <p className="px-3 mb-1.5 text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                {group.label}
              </p>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const active = isActive(item.href, item.matchExact);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      onClick={() => setMobileOpen(false)}
                      aria-label={collapsed && !isDrawer ? item.label : undefined}
                      title={collapsed && !isDrawer ? item.label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 min-h-[44px] px-3 rounded-lg text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#117560] text-white font-semibold"
                          : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      } ${collapsed && !isDrawer ? "justify-center px-0" : ""}`}
                    >
                      <span className="shrink-0">{item.icon}</span>
                      {(!collapsed || isDrawer) && <span className="truncate">{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom Discord CTA & Logout */}
      <div className="p-3 border-t border-[#DDE6E0] dark:border-[#223630] space-y-1.5">
        <a
          href="https://discord.gg/eQbHjGKwhn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Gabung Server Discord CPNSbisa"
          title="Gabung Server Discord CPNSbisa"
          className={`w-full flex items-center gap-3 min-h-[44px] px-3 rounded-lg text-sm font-bold bg-[#4752C4] hover:bg-[#3C45A5] text-white transition-colors ${
            collapsed && !isDrawer ? "justify-center px-0" : ""
          }`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
          </svg>
          {(!collapsed || isDrawer) && <span className="truncate">Discord Komunitas</span>}
        </a>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          aria-label="Keluar dari akun"
          className={`w-full flex items-center gap-3 min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[#B91C1C] dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors ${
            collapsed && !isDrawer ? "justify-center px-0" : ""
          }`}
        >
          <IconLogout className="w-5 h-5 shrink-0" />
          {(!collapsed || isDrawer) && <span>{loggingOut ? "Keluar..." : "Keluar"}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F5F8F6] dark:bg-[#08110F] text-[#0D1F1B] dark:text-[#F8FAF9]">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 sticky top-0 h-screen transition-all duration-200 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Menu navigasi">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => {
              setMobileOpen(false);
              triggerRef.current?.focus();
            }}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">{sidebarContent(true)}</div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white dark:bg-[#101b18] border-b border-[#DDE6E0] dark:border-[#223630] px-2.5 sm:px-4 lg:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center gap-1 min-h-[44px] px-2.5 rounded-lg border border-[#DDE6E0] dark:border-[#223630] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:bg-slate-200 dark:active:bg-slate-700 text-xs sm:text-sm font-semibold shrink-0 transition-colors"
            >
              <IconMenu className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
              aria-expanded={!collapsed}
              className="hidden lg:inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <IconMenu className="w-5 h-5" />
            </button>

            <h1 className="text-[14px] sm:text-lg font-extrabold tracking-tight truncate">{title}</h1>
          </div>

          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative">
              <label htmlFor="topbar-search" className="sr-only">
                Cari paket latihan
              </label>
              <IconSearch className="w-4 h-4 text-[#49605a] dark:text-[#95ADA5] absolute left-3 pointer-events-none" />
              <input
                id="topbar-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari tryout atau materi..."
                className="w-56 xl:w-64 min-h-[44px] pl-9 pr-3 py-2 rounded-lg text-sm bg-[#F5F8F6] dark:bg-[#182723] border border-[#DDE6E0] dark:border-[#223630] text-[#0D1F1B] dark:text-[#F8FAF9] placeholder:text-[#49605a] dark:placeholder:text-[#95ADA5]"
              />
            </form>

            <PwaInstallButton />

            <ThemeToggle compact />

            <Link
              href="/profile"
              aria-label={`Profil ${user.name}`}
              className="flex items-center justify-center sm:justify-start gap-2.5 min-h-[44px] min-w-[44px] p-1 sm:pl-1.5 sm:pr-2.5 rounded-lg text-[#0D1F1B] dark:text-[#F8FAF9] hover:bg-slate-100 dark:hover:bg-slate-800 active:bg-slate-200 dark:active:bg-slate-700 transition-colors"
            >
              <span className="w-9 h-9 rounded-full bg-[#117560] text-white flex items-center justify-center text-xs font-bold shrink-0">
                {getInitials(user.name)}
              </span>
              <span className="hidden sm:block text-left leading-tight">
                <span className="block text-sm font-semibold text-[#0D1F1B] dark:text-[#F8FAF9] truncate max-w-[140px]">
                  {user.name}
                </span>
                <span className="block text-xs text-[#49605a] dark:text-[#95ADA5] truncate max-w-[140px]">
                  {user.role === "ADMIN"
                    ? "Administrator"
                    : user.targetFormasi?.name || user.targetInstansi || "Peserta CPNS"}
                </span>
              </span>
            </Link>
          </div>
        </header>

        {/* Page Content (expanded to 1600px on 1920x1080, generous bottom clearance for mobile nav + compact corner dock) */}
        <main id="main-content" className="flex-1 px-3.5 py-4 sm:p-6 xl:px-8 2xl:px-10 pb-36 md:pb-10 max-w-[1600px] w-full mx-auto">
          {children}
        </main>

        {/* Mobile Bottom Navigation Bar (< 768px) for 1-thumb access to primary destinations */}
        <nav
          data-mobile-bottom-nav="1"
          aria-label="Navigasi cepat mobile"
          className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white dark:bg-[#101b18] border-t border-[#DDE6E0] dark:border-[#223630] px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))]"
        >
          <ul className="grid grid-cols-4 gap-1">
            {(mode === "admin"
              ? [
                  { href: "/admin", label: "Traffic", icon: <IconChart className="w-5 h-5" />, exact: true, prefixes: [] as string[] },
                  { href: "/admin/packages", label: "Paket", icon: <IconExam className="w-5 h-5" />, exact: false, prefixes: [] as string[] },
                  { href: "/admin/questions/import", label: "Import", icon: <IconUpload className="w-5 h-5" />, exact: false, prefixes: [] as string[] },
                  { href: "/admin/reports", label: "Laporan", icon: <IconFlag className="w-5 h-5" />, exact: false, prefixes: [] as string[] },
                ]
              : [
                  { href: "/dashboard", label: "Beranda", icon: <IconDashboard className="w-5 h-5" />, exact: true, prefixes: [] as string[] },
                  { href: "/materials", label: "Materi", icon: <IconBook className="w-5 h-5" />, exact: false, prefixes: ["/flashcards", "/trik-tiu"] },
                  { href: "/tryouts/skd", label: "Tryout", icon: <IconExam className="w-5 h-5" />, exact: false, prefixes: ["/tryouts", "/tryout-akbar", "/drill", "/daily", "/duel"] },
                  { href: "/leaderboard", label: "Peringkat", icon: <IconTrophy className="w-5 h-5" />, exact: false, prefixes: ["/progress", "/history"] },
                ]
            ).map((item) => {
              const active =
                isActive(item.href, item.exact) ||
                item.prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    aria-current={active ? "page" : undefined}
                    className={`flex flex-col items-center justify-center min-h-[48px] rounded-xl text-[11px] font-semibold gap-0.5 transition-colors active:scale-[0.97] ${
                      active
                        ? "bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4] font-bold"
                        : "text-[#49605a] dark:text-[#95ADA5] hover:bg-slate-100 dark:hover:bg-slate-800/70"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
