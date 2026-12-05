"use client";

import React, { useEffect, useState } from "react";
import { IconCheckCircle } from "./Icons";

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
      "Buka cpnsbisa.web.id menggunakan browser Safari.",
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
      className="px-4 sm:px-8 lg:px-12 2xl:px-16 pb-12 sm:pb-16"
    >
      <div className="rounded-3xl bg-[#0a1f1b] text-white border border-[#243252] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Brand App Showcase & 1-Click Install CTA */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-[#5EEAD4] text-[#0d1f1b] flex items-center justify-center text-2xl font-black shadow-sm shrink-0">
              C!
            </div>
            <div>
              <p className="text-xs font-bold text-[#5EEAD4]">
                Aplikasi web (PWA), tanpa Play Store
              </p>
              <p className="text-sm font-bold text-slate-200 mt-0.5">
                CPNSbisa! untuk HP Android, iPhone &amp; Desktop
              </p>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
            Pasang <span className="text-[#5EEAD4]">CPNSbisa!</span> langsung ke layar utama HP &amp;
            laptopmu.
          </h2>

          <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
            Belajar lebih cepat tanpa perlu mengetik alamat web berulang kali. Aplikasi terbuka
            layar penuh, ringan tanpa makan memori besar, dan langsung sinkron dengan progres CAT
            serta Kuis Harian kamu.
          </p>

          <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
            <li className="flex items-center gap-2">
              <IconCheckCircle className="w-4 h-4 text-[#5EEAD4] shrink-0" />
              <span>Tampilan layar penuh layaknya aplikasi native di Android, iOS &amp; PC</span>
            </li>
            <li className="flex items-center gap-2">
              <IconCheckCircle className="w-4 h-4 text-[#5EEAD4] shrink-0" />
              <span>Tanpa unduh file besar, selalu otomatis memakai bank soal terbaru</span>
            </li>
            <li className="flex items-center gap-2">
              <IconCheckCircle className="w-4 h-4 text-[#5EEAD4] shrink-0" />
              <span>Akses 1 ketukan ke Tryout SKD, Kuis Harian 5 Soal &amp; Flashcard</span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {installed ? (
              <span className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full bg-[#DCFCE7] text-[#14532D] text-sm font-extrabold">
                <IconCheckCircle className="w-4 h-4" />
                Aplikasi CPNSbisa! Sudah Terpasang
              </span>
            ) : (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center justify-center gap-3 min-h-[48px] pl-6 pr-3 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-sm font-extrabold transition-colors"
              >
                <span>
                  {deferredPrompt ? "Install Aplikasi Sekarang" : "Lihat Cara Install di Perangkatmu"}
                </span>
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-[#0a1f1b] text-white inline-flex items-center justify-center text-xs"
                >
                  ↓
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Interactive 3-Platform Quick Guide */}
        <div className="lg:col-span-6 rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-extrabold text-[#5EEAD4]">PANDUAN PASANG CEPAT (10 DETIK)</p>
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
                    className={`min-h-[44px] px-3.5 rounded-full text-xs font-bold transition-colors ${
                      selected
                        ? "bg-[#5EEAD4] text-[#0d1f1b]"
                        : "bg-white/10 text-slate-200 hover:bg-white/20"
                    }`}
                  >
                    {GUIDES[tabKey].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`rounded-xl bg-[#08110F] border p-4 sm:p-5 space-y-3 transition-colors ${
              guideHint ? "border-[#5EEAD4]" : "border-white/10"
            }`}
          >
            <h3 className="text-sm sm:text-base font-bold text-white">{currentGuide.title}</h3>
            <ol className="space-y-2.5 text-xs sm:text-sm text-slate-200">
              {currentGuide.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#117560] text-white text-xs font-extrabold inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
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
