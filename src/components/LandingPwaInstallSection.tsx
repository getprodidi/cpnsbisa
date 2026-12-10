"use client";

import React, { useEffect, useState } from "react";
import { IconCheckCircle, IconDownload } from "./Icons";
import { EditorialCta } from "./EditorialCta";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type DeviceTab = "android" | "ios" | "desktop";

const GUIDES: Record<
  DeviceTab,
  { label: string; title: string; steps: string[] }
> = {
  android: {
    label: "Android",
    title: "Cara Pasang di HP Android (Chrome)",
    steps: [
      "Klik tombol \"Install Aplikasi\" di samping, atau ketuk ikon titik tiga (⋮) di pojok kanan atas Chrome.",
      "Pilih menu \"Tambahkan ke layar utama\" atau \"Install aplikasi\".",
      "Konfirmasi \"Install\", lalu ikon CPNSbisa! langsung muncul di layar utama HP kamu.",
    ],
  },
  ios: {
    label: "iPhone / iPad",
    title: "Cara Pasang di iPhone / iPad (Safari)",
    steps: [
      "Buka cpnsbisa.com menggunakan browser Safari.",
      "Ketuk ikon Bagikan (kotak dengan panah ke atas) di bagian bawah layar.",
      "Pilih \"Tambahkan ke Layar Utama\" (Add to Home Screen), lalu ketuk \"Tambah\".",
    ],
  },
  desktop: {
    label: "Laptop / PC",
    title: "Cara Pasang di Laptop / Desktop (Chrome & Edge)",
    steps: [
      "Klik tombol \"Install Aplikasi\" di samping, atau klik ikon Install di ujung kanan bilah alamat browser.",
      "Klik \"Install\" pada jendela konfirmasi yang muncul.",
      "CPNSbisa! akan terbuka di jendela aplikasi sendiri dan bisa disematkan ke Taskbar / Dock.",
    ],
  },
};

export function LandingPwaInstallSection() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [activeTab, setActiveTab] = useState<DeviceTab>("android");
  const [guideHint, setGuideHint] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) {
      setInstalled(true);
    }

    const ua = navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) {
      setActiveTab("ios");
    } else if (/android/.test(ua)) {
      setActiveTab("android");
    } else {
      setActiveTab("desktop");
    }

    function onBeforeInstall(e: Event) {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    }
    function onAppInstalled() {
      setInstalled(true);
      setDeferredPrompt(null);
    }

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  async function handleInstallClick() {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setInstalled(true);
      }
      setDeferredPrompt(null);
      return;
    }
    setGuideHint(true);
  }

  const currentGuide = GUIDES[activeTab];

  return (
    <section
      id="install-aplikasi"
      aria-label="Pasang aplikasi CPNSbisa di HP dan Desktop"
      className="py-6 sm:py-10"
    >
      <div className="rounded-2xl bg-white dark:bg-[#131917] text-[#101A17] dark:text-[#F2F7F4] border border-[#E5E3DB] dark:border-[#25302C] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Brand App Showcase & 1-Click Install CTA */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#E5E3DB] dark:border-[#25302C] shadow-xs shrink-0 bg-[#0C1412]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logos/cpnsbisa-app-icon-192.png"
                alt="Ikon Aplikasi CPNSbisa!"
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Aplikasi web (PWA), tanpa Play Store
              </p>
              <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] mt-0.5">
                CPNSbisa! untuk HP Android, iPhone &amp; Desktop
              </p>
            </div>
          </div>

          <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] leading-[1.18] text-[#101A17] dark:text-[#F2F7F4]">
            Pasang <span className="italic text-[#117560] dark:text-[#6EE0CC]">CPNSbisa!</span> langsung ke layar utama HP &amp;
            laptopmu.
          </h2>

          <p className="text-[15px] text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-xl">
            Belajar lebih cepat tanpa perlu mengetik alamat web berulang kali. Aplikasi terbuka
            layar penuh, ringan tanpa makan memori besar, dan langsung sinkron dengan progres CAT
            serta Kuis Harian kamu.
          </p>

          <ul className="space-y-2 text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD]">
            <li className="flex items-center gap-2">
              <IconCheckCircle className="w-4 h-4 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
              <span>Tampilan layar penuh layaknya aplikasi native di Android, iOS &amp; PC</span>
            </li>
            <li className="flex items-center gap-2">
              <IconCheckCircle className="w-4 h-4 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
              <span>Tanpa unduh file besar, selalu otomatis memakai bank soal terbaru</span>
            </li>
            <li className="flex items-center gap-2">
              <IconCheckCircle className="w-4 h-4 text-[#0F6855] dark:text-[#6EE0CC] shrink-0" />
              <span>Akses 1 ketukan ke Tryout SKD, Kuis Harian 5 Soal &amp; Flashcard</span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {installed ? (
              <span className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 text-sm font-bold">
                <IconCheckCircle className="w-4 h-4" />
                Aplikasi CPNSbisa! Sudah Terpasang
              </span>
            ) : (
              <EditorialCta
                onClick={handleInstallClick}
                variant="primary"
                size="md"
                leadingIcon={<IconDownload className="w-4 h-4" />}
              >
                {deferredPrompt ? "Install Aplikasi Sekarang" : "Lihat Cara Install di Perangkatmu"}
              </EditorialCta>
            )}
          </div>
        </div>

        {/* Right: Interactive 3-Platform Quick Guide (Warm Stone Well) */}
        <div className="lg:col-span-6 rounded-2xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
              Panduan pasang cepat (10 detik)
            </p>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih perangkat">
              {(["android", "ios", "desktop"] as const).map((tabKey) => {
                const selected = activeTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveTab(tabKey);
                      setGuideHint(false);
                    }}
                    className={`min-h-[44px] px-3.5 rounded-xl text-xs font-semibold transition-colors ${
                      selected
                        ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                        : "bg-white dark:bg-[#131917] text-[#3B4A45] dark:text-[#D8E2DD] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]/50"
                    }`}
                  >
                    {GUIDES[tabKey].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`rounded-xl bg-white dark:bg-[#131917] border p-4 sm:p-5 space-y-3 transition-colors ${
              guideHint
                ? "border-[#117560] dark:border-[#5EEAD4]"
                : "border-[#E5E3DB] dark:border-[#25302C]"
            }`}
          >
            <h3 className="text-sm sm:text-base font-bold text-[#101A17] dark:text-[#F2F7F4]">
              {currentGuide.title}
            </h3>
            <ol className="space-y-2.5 text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD]">
              {currentGuide.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
