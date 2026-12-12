"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CpnsLogoMark,
  IconBookmark,
  IconBook,
  IconBriefcase,
  IconCalculator,
  IconCalendar,
  IconChart,
  IconChat,
  IconClose,
  IconDashboard,
  IconDuel,
  IconExam,
  IconFlag,
  IconFlame,
  IconLogout,
  IconMenu,
  IconSearch,
  IconShield,
  IconTarget,
  IconTrophy,
  IconUpload,
  IconUser,
} from "./Icons";
import { ThemeToggle } from "./ThemeToggle";
import { PwaInstallButton } from "./PwaInstallButton";
import { IconCoffeeCup } from "./SupportTakoButton";
import { TAKO_SUPPORT_URL } from "@/lib/support-config";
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
  alwaysOpen?: boolean;
  items: Array<{
    href: string;
    label: string;
    icon: React.ReactNode;
    matchExact?: boolean;
    adminTab?: string;
  }>;
}

interface AppShellProps {
  user: ShellUser;
  mode: "member" | "admin";
  title: string;
  activeAdminTab?: string;
  children: React.ReactNode;
}

export function AppShell({ user, mode, title, activeAdminTab, children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [currentAdminTab, setCurrentAdminTab] = useState<string>(activeAdminTab || "traffic");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (activeAdminTab) {
      setCurrentAdminTab(activeAdminTab);
    } else if (typeof window !== "undefined" && pathname === "/admin") {
      const sp = new URLSearchParams(window.location.search);
      setCurrentAdminTab(sp.get("tab") || "traffic");
    }
  }, [activeAdminTab, pathname]);

  useEffect(() => {
    function handleAdminTabChange(e: Event) {
      const custom = e as CustomEvent<string>;
      if (custom.detail) setCurrentAdminTab(custom.detail);
    }
    window.addEventListener("cpnsbisa:admintab", handleAdminTabChange);
    return () => window.removeEventListener("cpnsbisa:admintab", handleAdminTabChange);
  }, []);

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
        return;
      }
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target as HTMLElement | null)?.isContentEditable) {
          return;
        }
        if (searchInputRef.current && window.innerWidth >= 1024) {
          e.preventDefault();
          searchInputRef.current.focus();
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const memberGroups: NavGroup[] = [
    {
      label: "Utama",
      alwaysOpen: true,
      items: [
        { href: "/dashboard", label: "Dashboard", icon: <IconDashboard className="w-5 h-5" />, matchExact: true },
        { href: "/daily", label: "Kuis Harian (5 Soal)", icon: <IconExam className="w-5 h-5" /> },
        { href: "/tryouts/skd", label: "Tryout SKD", icon: <IconTrophy className="w-5 h-5" /> },
        { href: "/ai-tutor", label: "AI Tutor CPNS", icon: <IconChat className="w-5 h-5" /> },
      ],
    },
    {
      label: "1. Riset Formasi 2026",
      items: [
        { href: "/formasi", label: "Cari Formasi 2026", icon: <IconSearch className="w-5 h-5" /> },
        { href: "/instansi", label: "Panduan 23 Instansi", icon: <IconBriefcase className="w-5 h-5" /> },
        { href: "/kuadran-emas", label: "Kuadran Emas 2D", icon: <IconChart className="w-5 h-5" /> },
        { href: "/formasi-sepi", label: "Radar Formasi Sepi", icon: <IconTarget className="w-5 h-5" /> },
        { href: "/peluang-jurusan", label: "Peluang Jurusan", icon: <IconSearch className="w-5 h-5" /> },
        { href: "/statistik-formasi", label: "Statistik & Top Gaji", icon: <IconChart className="w-5 h-5" /> },
        { href: "/banding-formasi", label: "Banding Formasi", icon: <IconChart className="w-5 h-5" /> },
        { href: "/gaji-pns", label: "Kalkulator Gaji PNS", icon: <IconCalculator className="w-5 h-5" /> },
      ],
    },
    {
      label: "2. Berkas Anti-TMS",
      items: [
        { href: "/cek-tms", label: "Cek Risiko TMS 60d", icon: <IconShield className="w-5 h-5" /> },
        { href: "/generator-surat", label: "Generator Surat SSCASN", icon: <IconBook className="w-5 h-5" /> },
        { href: "/alat-berkas", label: "Alat Berkas SSCASN", icon: <IconUpload className="w-5 h-5" /> },
        { href: "/checklist", label: "Checklist Berkas", icon: <IconBookmark className="w-5 h-5" /> },
        { href: "/sanggah-administrasi", label: "Sanggah TMS", icon: <IconFlag className="w-5 h-5" /> },
        { href: "/jadwal", label: "Jadwal CPNS 2026", icon: <IconCalendar className="w-5 h-5" /> },
      ],
    },
    {
      label: "3. Latihan CAT & Materi",
      items: [
        { href: "/diagnostik", label: "Tes Diagnostik 10m", icon: <IconTarget className="w-5 h-5" /> },
        { href: "/tryout-akbar", label: "Tryout Akbar", icon: <IconTrophy className="w-5 h-5" /> },
        { href: "/tryouts/skb", label: "Latihan SKB", icon: <IconBriefcase className="w-5 h-5" /> },
        { href: "/materials", label: "Materi Bacaan", icon: <IconBook className="w-5 h-5" /> },
        { href: "/drill/custom", label: "Latihan Custom", icon: <IconExam className="w-5 h-5" /> },
        { href: "/sprint-tiu", label: "Sprint TIU 60 Detik", icon: <IconFlame className="w-5 h-5" /> },
        { href: "/latihan-matriks", label: "Matriks 3x3 Figural", icon: <IconTarget className="w-5 h-5" /> },
        { href: "/bedah-tiu", label: "Video Bedah TIU", icon: <IconFlame className="w-5 h-5" /> },
        { href: "/trik-tiu", label: "Trik Cepat TIU", icon: <IconBook className="w-5 h-5" /> },
        { href: "/flashcards", label: "Flashcard Hafalan", icon: <IconBookmark className="w-5 h-5" /> },
        { href: "/duel", label: "Duel 1v1 (Mabar)", icon: <IconDuel className="w-5 h-5" /> },
        { href: "/ruang-belajar", label: "Ruang Mabar Grup", icon: <IconUser className="w-5 h-5" /> },
      ],
    },
    {
      label: "Evaluasi & Akun",
      items: [
        { href: "/progress", label: "Progres & Radar", icon: <IconChart className="w-5 h-5" /> },
        { href: "/rencana-belajar", label: "Rencana Belajar", icon: <IconCalendar className="w-5 h-5" /> },
        { href: "/bookmarks", label: "Bookmark & Salah", icon: <IconBookmark className="w-5 h-5" /> },
        { href: "/calculator", label: "Kalkulator SKD+SKB", icon: <IconCalculator className="w-5 h-5" /> },
        { href: "/simulasi-ranking", label: "Simulasi Ranking 3x", icon: <IconTarget className="w-5 h-5" /> },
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
      label: "Analitik & Operasional",
      alwaysOpen: true,
      items: [
        { href: "/admin?tab=traffic", label: "Traffic Website", icon: <IconChart className="w-5 h-5" />, adminTab: "traffic" },
        { href: "/admin?tab=inbox", label: "Kotak Masuk", icon: <IconChat className="w-5 h-5" />, adminTab: "inbox" },
        { href: "/admin?tab=users", label: "Daftar Pengguna", icon: <IconUser className="w-5 h-5" />, adminTab: "users" },
        { href: "/admin?tab=reviews", label: "Review & Testimoni", icon: <IconTrophy className="w-5 h-5" />, adminTab: "reviews" },
        { href: "/admin?tab=skb-requests", label: "Request SKB", icon: <IconBriefcase className="w-5 h-5" />, adminTab: "skb-requests" },
        { href: "/admin?tab=ip-log", label: "Log IP Pengunjung", icon: <IconShield className="w-5 h-5" />, adminTab: "ip-log" },
      ],
    },
    {
      label: "Konten & Bank Soal",
      alwaysOpen: true,
      items: [
        { href: "/admin?tab=pengumuman", label: "Pengumuman Web", icon: <IconFlag className="w-5 h-5" />, adminTab: "pengumuman" },
        { href: "/admin?tab=sertifikat", label: "Sertifikat Lulus", icon: <IconBookmark className="w-5 h-5" />, adminTab: "sertifikat" },
        { href: "/admin?tab=videos", label: "Video Panduan", icon: <IconFlame className="w-5 h-5" />, adminTab: "videos" },
        { href: "/admin/packages", label: "Paket Tryout", icon: <IconExam className="w-5 h-5" /> },
        { href: "/admin/questions/import", label: "Import Bank Soal", icon: <IconUpload className="w-5 h-5" /> },
        { href: "/admin/materials", label: "Materi Bacaan", icon: <IconBook className="w-5 h-5" /> },
        { href: "/admin/formasi", label: "Formasi SKB", icon: <IconBriefcase className="w-5 h-5" /> },
      ],
    },
    {
      label: "Moderasi & Beralih",
      alwaysOpen: true,
      items: [
        { href: "/admin/reports", label: "Laporan & Diskusi", icon: <IconFlag className="w-5 h-5" /> },
        { href: "/dashboard", label: "Mode Peserta", icon: <IconDashboard className="w-5 h-5" /> },
      ],
    },
  ];

  const groups = mode === "admin" ? adminGroups : memberGroups;

  function isActive(href: string, matchExact?: boolean, adminTab?: string) {
    if (adminTab) {
      return pathname === "/admin" && currentAdminTab === adminTab;
    }
    const cleanHref = href.split("?")[0].split("#")[0];
    if (matchExact) return pathname === cleanHref;
    return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
  }

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const g of groups) {
      const hasActive = g.items.some((item) => isActive(item.href, item.matchExact, item.adminTab));
      initial[g.label] = Boolean(g.alwaysOpen || hasActive);
    }
    return initial;
  });

  useEffect(() => {
    setOpenGroups((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const g of groups) {
        const hasActive = g.items.some((item) => isActive(item.href, item.matchExact, item.adminTab));
        if ((g.alwaysOpen || hasActive) && !next[g.label]) {
          next[g.label] = true;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, mode]);

  function toggleGroup(label: string) {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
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
    <div className="flex flex-col h-full bg-white dark:bg-[#131917] border-r border-[#E5E3DB] dark:border-[#25302C]">
      {/* Clean integrated brand header sharing h-16 horizontal midline with top bar */}
      <div
        className={`bg-white dark:bg-[#131917] text-[#101A17] dark:text-[#F2F7F4] h-16 flex items-center relative border-b border-[#E5E3DB] dark:border-[#25302C] ${
          collapsed && !isDrawer ? "justify-center px-2" : "justify-between px-4"
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 min-w-0 rounded-xl py-1 focus-visible:outline-[#117560]"
        >
          <span className="w-9 h-9 rounded-xl bg-[#FAF9F5] dark:bg-[#0E1715] border border-[#E5E3DB] dark:border-[#25302C] inline-flex items-center justify-center shrink-0">
            <CpnsLogoMark className="w-6 h-6" />
          </span>
          {(!collapsed || isDrawer) && (
            <div className="min-w-0 text-left">
              <span className="text-base font-extrabold tracking-tight block leading-tight">
                CPNS<span className="text-[#117560] dark:text-[#6EE0CC]">bisa!</span>
              </span>
              <span className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] font-medium block truncate">
                {mode === "admin" ? "Panel Administrator" : "CAT SKD & SKB"}
              </span>
            </div>
          )}
        </Link>
        {isDrawer && (
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              triggerRef.current?.focus();
            }}
            aria-label="Tutup menu navigasi"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#525E59] dark:text-[#9FB2AA] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] shrink-0"
          >
            <IconClose className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation groups (aligned vertical spine, touching rows inside groups, smooth grid fold) */}
      <nav aria-label={mode === "admin" ? "Navigasi Admin" : "Navigasi Peserta"} className="flex-1 overflow-y-auto px-3 py-4 space-y-4">
        {groups.map((group) => {
          const isIconOnly = collapsed && !isDrawer;
          const isExpanded = isIconOnly || group.alwaysOpen || Boolean(openGroups[group.label]);
          return (
            <div key={group.label}>
              {!isIconOnly && (
                group.alwaysOpen ? (
                  <p className="px-3 mb-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#8CA098]">
                    {group.label}
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.label)}
                    aria-expanded={isExpanded}
                    className="w-full flex items-center justify-between gap-2 px-3 min-h-[44px] mb-0.5 rounded-xl hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA] transition-colors"
                  >
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider truncate">
                      {group.label}
                    </span>
                    <span className="inline-flex items-center gap-1.5 shrink-0">
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                        {group.items.length}
                      </span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        fill="none"
                        className={`w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${isExpanded ? "rotate-90" : ""}`}
                      >
                        <path
                          d="M6 3.5L10.5 8L6 12.5"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                )
              )}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="flex flex-col gap-0" aria-hidden={!isExpanded}>
                    {group.items.map((item) => {
                      const active = isActive(item.href, item.matchExact, item.adminTab);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            prefetch={false}
                            tabIndex={isExpanded ? undefined : -1}
                            onClick={() => {
                              setMobileOpen(false);
                              if (item.adminTab) {
                                setCurrentAdminTab(item.adminTab);
                                window.dispatchEvent(new CustomEvent("cpnsbisa:admintab", { detail: item.adminTab }));
                              }
                            }}
                            aria-label={isIconOnly ? item.label : undefined}
                            title={isIconOnly ? item.label : undefined}
                            aria-current={active ? "page" : undefined}
                            className={`flex items-center gap-3 min-h-[44px] px-3 rounded-xl text-sm transition-colors ${
                              active
                                ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] shadow-[inset_3px_0_0_0_#117560] dark:shadow-[inset_3px_0_0_0_#5EEAD4] font-semibold"
                                : "font-medium text-[#3B4A45] dark:text-[#B3C3BC] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
                            } ${isIconOnly ? "justify-center px-0 shadow-none" : ""}`}
                          >
                            <span className="shrink-0">{item.icon}</span>
                            {!isIconOnly && <span className="truncate">{item.label}</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom Voluntary Support, Discord CTA & Logout (unified rounded-xl control family) */}
      <div className="p-3 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-1.5">
        <a
          href={TAKO_SUPPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Traktir Kopi Server CPNSbisa via Tako (sukarela)"
          title="Traktir Kopi Server CPNSbisa via Tako (sukarela)"
          className={`w-full flex items-center gap-3 min-h-[44px] px-3 rounded-xl text-sm font-bold bg-[#EBF3EF] hover:bg-[#DCEBE4] dark:bg-[#172420] dark:hover:bg-[#1E312B] text-[#0F6855] dark:text-[#6EE0CC] border border-[#C6DED4] dark:border-[#28443C] transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] ${
            collapsed && !isDrawer ? "justify-center px-0" : ""
          }`}
        >
          <IconCoffeeCup className="w-5 h-5 shrink-0" />
          {(!collapsed || isDrawer) && <span className="truncate">Traktir Kopi (Tako)</span>}
        </a>
        <a
          href="https://discord.gg/eQbHjGKwhn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Gabung Server Discord CPNSbisa"
          title="Gabung Server Discord CPNSbisa"
          className={`w-full flex items-center gap-3 min-h-[44px] px-3 rounded-xl text-sm font-semibold bg-[#F3F2EC] hover:bg-[#E7E5DC] dark:bg-[#1B2320] dark:hover:bg-[#24302C] text-[#101A17] dark:text-[#F2F7F4] border border-[#E5E3DB] dark:border-[#25302C] transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] ${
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
          className={`w-full flex items-center gap-3 min-h-[44px] px-3 rounded-xl text-sm font-semibold text-[#B91C1C] dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-red-950/40 transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] disabled:opacity-50 ${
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
    <div className="min-h-dvh flex bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 sticky top-0 h-dvh transition-[width] duration-200 ease-out ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile Drawer (solid scrim without backdrop blur per R-10 dose cap) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Menu navigasi">
          <div
            className="fixed inset-0 bg-[#0C100F]/55"
            onClick={() => {
              setMobileOpen(false);
              triggerRef.current?.focus();
            }}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full cpns-panel-enter">{sidebarContent(true)}</div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white dark:bg-[#131917] border-b border-[#E5E3DB] dark:border-[#25302C] px-2.5 sm:px-4 lg:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center gap-1.5 min-h-[44px] pl-2.5 pr-3 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#E1EAE5] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] text-xs sm:text-sm font-semibold shrink-0 transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96]"
            >
              <span className="relative w-4 h-4 sm:w-5 sm:h-5 inline-flex items-center justify-center shrink-0" aria-hidden="true">
                <span
                  className={`absolute inset-0 inline-flex items-center justify-center transition-[opacity,filter,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                    mobileOpen ? "scale-100 opacity-100 blur-0" : "scale-[0.25] opacity-0 blur-[4px]"
                  }`}
                >
                  <IconClose className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span
                  className={`inline-flex items-center justify-center transition-[opacity,filter,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                    mobileOpen ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-0"
                  }`}
                >
                  <IconMenu className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </span>
              <span>Menu</span>
            </button>

            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
              aria-expanded={!collapsed}
              className="hidden lg:inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[#3B4A45] dark:text-[#C7D4CE] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96]"
            >
              <IconMenu className="w-5 h-5" />
            </button>

            <h1 className="font-editorial text-[15px] sm:text-xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4] truncate">{title}</h1>
          </div>

          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative">
              <label htmlFor="topbar-search" className="sr-only">
                Cari paket latihan
              </label>
              <IconSearch className="w-4 h-4 text-[#3B4A45] dark:text-[#9FB2AA] absolute left-3 pointer-events-none" />
              <input
                ref={searchInputRef}
                id="topbar-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={mode === "admin" ? "Cari paket tryout..." : "Cari tryout atau materi..."}
                className="w-56 xl:w-64 min-h-[44px] pl-9 pr-9 py-2 rounded-xl text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA]"
              />
              {!searchTerm && (
                <kbd
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 px-1.5 py-0.5 rounded-md border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] font-mono text-[10px] font-bold text-[#525E59] dark:text-[#9FB2AA]"
                >
                  /
                </kbd>
              )}
            </form>

            <PwaInstallButton />

            <ThemeToggle compact />

            <Link
              href="/profile"
              aria-label={`Profil ${user.name}`}
              className="flex items-center justify-center sm:justify-start gap-2.5 min-h-[44px] min-w-[44px] p-1 sm:pl-1.5 sm:pr-2.5 rounded-xl text-[#101A17] dark:text-[#F2F7F4] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
            >
              <span className="w-9 h-9 rounded-full bg-[#117560] text-white flex items-center justify-center text-xs font-bold shrink-0">
                {getInitials(user.name)}
              </span>
              <span className="hidden sm:block text-left leading-tight">
                <span className="block text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4] truncate max-w-[140px]">
                  {user.name}
                </span>
                <span className="block text-xs text-[#3B4A45] dark:text-[#9FB2AA] truncate max-w-[140px]">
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
          className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white dark:bg-[#131917] border-t border-[#E5E3DB] dark:border-[#25302C] shadow-[0_-6px_22px_-14px_rgba(16,26,23,0.18)] dark:shadow-[0_-6px_22px_-12px_rgba(0,0,0,0.65)] px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))]"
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
                    className={`relative flex flex-col items-center justify-center min-h-[48px] rounded-xl text-[11px] font-semibold gap-0.5 transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] ${
                      active
                        ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] font-bold"
                        : "text-[#525E59] dark:text-[#9FB2AA] hover:bg-[#F3F2EC] dark:hover:bg-white/5"
                    }`}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0 inset-x-4 h-[2.5px] rounded-b-full bg-[#117560] dark:bg-[#5EEAD4]"
                      />
                    )}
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
