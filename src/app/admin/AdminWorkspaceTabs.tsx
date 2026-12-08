"use client";

import React, { useEffect, useState } from "react";
import { type AdminTabKey, normalizeAdminTab } from "./admin-tabs";

interface AdminWorkspaceTabsProps {
  initialTab: AdminTabKey;
  days: number;
  liveExamsCount: number;
  totalQuestions: number;
  counts: {
    inboxTotal: number;
    inboxUnread: number;
    users: number;
    reviews: number;
    announcements: number;
    certificates: number;
    videos: number;
    ipLog: number;
  };
  panels: Record<AdminTabKey, React.ReactNode>;
}

export function AdminWorkspaceTabs({
  initialTab,
  days,
  liveExamsCount,
  totalQuestions,
  counts,
  panels,
}: AdminWorkspaceTabsProps) {
  const [activeTab, setActiveTab] = useState<AdminTabKey>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    function handleExternalTab(e: Event) {
      const custom = e as CustomEvent<string>;
      const next = normalizeAdminTab(custom.detail);
      setActiveTab(next);
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        if (next === "traffic") {
          url.searchParams.delete("tab");
        } else {
          url.searchParams.set("tab", next);
        }
        window.history.replaceState(null, "", url.toString());
      }
    }
    window.addEventListener("cpnsbisa:admintab", handleExternalTab);
    return () => window.removeEventListener("cpnsbisa:admintab", handleExternalTab);
  }, []);

  function selectTab(next: AdminTabKey) {
    setActiveTab(next);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next === "traffic") {
        url.searchParams.delete("tab");
      } else {
        url.searchParams.set("tab", next);
      }
      window.history.replaceState(null, "", url.toString());
      window.dispatchEvent(new CustomEvent("cpnsbisa:admintab", { detail: next }));
    }
  }

  const tabs: Array<{
    key: AdminTabKey;
    label: string;
    badge?: string | number;
    urgent?: boolean;
  }> = [
    { key: "traffic", label: "Traffic" },
    {
      key: "inbox",
      label: "Kotak Masuk",
      badge: counts.inboxUnread > 0 ? `${counts.inboxUnread} baru` : counts.inboxTotal,
      urgent: counts.inboxUnread > 0,
    },
    { key: "users", label: "Pengguna", badge: counts.users },
    { key: "reviews", label: "Review", badge: counts.reviews },
    { key: "pengumuman", label: "Pengumuman", badge: counts.announcements },
    { key: "sertifikat", label: "Sertifikat", badge: counts.certificates },
    { key: "videos", label: "Video", badge: counts.videos },
    { key: "ip-log", label: "Log IP", badge: counts.ipLog },
  ];

  const tabParam = activeTab === "traffic" ? "" : `&tab=${encodeURIComponent(activeTab)}`;

  return (
    <div className="space-y-5">
      {/* Pollwise Editorial Admin Header Bar */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-editorial text-2xl sm:text-[28px] font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4] leading-tight">
              Operasional &amp; Analitik CPNSbisa!
            </h2>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DCFCE7] dark:bg-green-950/60 border border-[#BBF7D0] dark:border-green-900 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] dark:bg-[#4ADE80]" aria-hidden="true" />
              {liveExamsCount} ujian berlangsung
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#525E59] dark:text-[#9FB2AA]">
            Pantauan kunjungan halaman nyata, moderasi peserta, dan manajemen konten ({totalQuestions.toLocaleString("id-ID")} soal aktif).
          </p>
        </div>

        {/* Period Switcher (7d / 30d preserving current tab) */}
        <div
          role="group"
          aria-label="Pilih rentang waktu traffic"
          className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] self-start shrink-0"
        >
          <a
            href={`/admin?range=7d${tabParam}`}
            className={`inline-flex items-center justify-center min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-colors ${
              days === 7
                ? "bg-[#117560] text-white"
                : "text-[#3B4A45] dark:text-[#B3C3BC] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
            }`}
          >
            7 Hari
          </a>
          <a
            href={`/admin?range=30d${tabParam}`}
            className={`inline-flex items-center justify-center min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-colors ${
              days === 30
                ? "bg-[#117560] text-white"
                : "text-[#3B4A45] dark:text-[#B3C3BC] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
            }`}
          >
            30 Hari
          </a>
        </div>
      </header>

      {/* Real Workspace Tabs (replaces 10,000px vertical monolith) */}
      <div className="border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div
          role="tablist"
          aria-label="Modul panel admin"
          className="flex items-center gap-1.5 overflow-x-auto pb-2.5 -mb-px"
        >
          {tabs.map((t) => {
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectTab(t.key)}
                className={`inline-flex items-center gap-2 min-h-[42px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors ${
                  active
                    ? "bg-[#117560] border-[#117560] text-white"
                    : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#B3C3BC] hover:border-[#117560] hover:text-[#101A17] dark:hover:text-[#F2F7F4]"
                }`}
              >
                <span>{t.label}</span>
                {t.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] font-bold tabular-nums ${
                      t.urgent
                        ? active
                          ? "bg-white/20 text-white"
                          : "bg-rose-600 text-white"
                        : active
                          ? "bg-white/20 text-white"
                          : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA]"
                    }`}
                  >
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Workspace Panel */}
      <div role="tabpanel" aria-label={`Tab ${activeTab}`}>
        {panels[activeTab]}
      </div>
    </div>
  );
}
