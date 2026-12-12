"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const CHAT_AUTH_CACHE_KEY = "cpnsbisa_chat_auth_v1";
const GUEST_CACHE_TTL_MS = 5 * 60 * 1000;

const LazyCommunityChatWidget = dynamic(
  () => import("./CommunityChatWidget").then((m) => m.CommunityChatWidget),
  { ssr: false }
);

const LazyContactUsWidget = dynamic(
  () => import("./ContactUsWidget").then((m) => m.ContactUsWidget),
  { ssr: false }
);

function isChatHiddenPath(pathname: string): boolean {
  return (
    pathname === "/" ||
    pathname.startsWith("/exam") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/sertifikat") ||
    pathname.startsWith("/duel/") ||
    pathname.startsWith("/ruang-belajar/") ||
    pathname === "/diagnostik" ||
    pathname === "/sprint-tiu"
  );
}

function isMemberOrientedPath(pathname: string): boolean {
  return (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/tryouts") ||
    pathname.startsWith("/materials") ||
    pathname.startsWith("/history") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/drill") ||
    pathname.startsWith("/daily") ||
    pathname.startsWith("/bookmarks") ||
    pathname.startsWith("/ai-tutor") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/verify-email") ||
    pathname === "/duel" ||
    pathname === "/ruang-belajar"
  );
}

function isContactHiddenPath(pathname: string): boolean {
  return (
    pathname.startsWith("/exam") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/sertifikat") ||
    pathname.startsWith("/duel/") ||
    pathname.startsWith("/ruang-belajar/") ||
    pathname === "/diagnostik" ||
    pathname === "/sprint-tiu"
  );
}

function isMobileWorkbenchPath(pathname: string): boolean {
  return (
    pathname.startsWith("/alat-berkas") ||
    pathname.startsWith("/cek-tms") ||
    pathname.startsWith("/kartu-target") ||
    pathname.startsWith("/generator-surat") ||
    pathname.startsWith("/sanggah-administrasi") ||
    pathname.startsWith("/gaji-pns") ||
    pathname.startsWith("/banding-formasi") ||
    pathname.startsWith("/simulasi-ranking") ||
    pathname.startsWith("/calculator") ||
    pathname.startsWith("/formasi") ||
    pathname.startsWith("/kuadran-emas") ||
    pathname.startsWith("/statistik-formasi") ||
    pathname.startsWith("/peluang-jurusan") ||
    pathname.startsWith("/kisi-kisi") ||
    pathname.startsWith("/passing-grade") ||
    pathname.startsWith("/contoh-soal") ||
    pathname.startsWith("/leaderboard")
  );
}

export function GlobalWidgetsShell() {
  const pathname = usePathname() || "/";
  const [contactMounted, setContactMounted] = useState(false);
  const [chatAuthenticated, setChatAuthenticated] = useState(false);

  // Reset cached guest status when visiting auth pages so fresh login mounts chat right away
  useEffect(() => {
    if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
      try {
        window.sessionStorage.removeItem(CHAT_AUTH_CACHE_KEY);
      } catch {
        // ignore
      }
      setChatAuthenticated(false);
    }
  }, [pathname]);

  // Mount CommunityChatWidget only when user is authenticated; avoid redundant guest polling on route switches
  useEffect(() => {
    if (chatAuthenticated || isChatHiddenPath(pathname)) return;

    let cached: string | null = null;
    try {
      cached = window.sessionStorage.getItem(CHAT_AUTH_CACHE_KEY);
    } catch {
      cached = null;
    }

    if (cached === "member") {
      setChatAuthenticated(true);
      return;
    }

    if (cached && cached.startsWith("guest:") && !isMemberOrientedPath(pathname)) {
      const ts = Number(cached.slice(6));
      if (Number.isFinite(ts) && Date.now() - ts < GUEST_CACHE_TTL_MS) {
        return;
      }
    }

    let cancelled = false;
    const probeAuth = () => {
      if (cancelled) return;
      fetch("/api/chat?mode=summary", { cache: "no-store" })
        .then(async (res) => {
          if (cancelled) return;
          if (res.status === 401 || !res.ok) {
            try {
              window.sessionStorage.setItem(CHAT_AUTH_CACHE_KEY, `guest:${Date.now()}`);
            } catch {
              // ignore
            }
            return;
          }
          const data = (await res.json().catch(() => ({}))) as { authenticated?: boolean };
          if (cancelled) return;
          if (data.authenticated === false) {
            try {
              window.sessionStorage.setItem(CHAT_AUTH_CACHE_KEY, `guest:${Date.now()}`);
            } catch {
              // ignore
            }
            return;
          }
          try {
            window.sessionStorage.setItem(CHAT_AUTH_CACHE_KEY, "member");
          } catch {
            // ignore
          }
          setChatAuthenticated(true);
        })
        .catch(() => {
          // ignore offline/transient errors
        });
    };

    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
      .requestIdleCallback;
    if (typeof ric === "function") {
      const id = ric(probeAuth, { timeout: 2500 });
      return () => {
        cancelled = true;
        const cancelRic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
        if (typeof cancelRic === "function") cancelRic(id);
      };
    }

    const timer = window.setTimeout(probeAuth, 1000);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pathname, chatAuthenticated]);

  const hideContact = isContactHiddenPath(pathname);
  const hideContactMobile = isMobileWorkbenchPath(pathname);

  return (
    <>
      {chatAuthenticated && <LazyCommunityChatWidget />}
      {!hideContact &&
        (contactMounted ? (
          <LazyContactUsWidget initialOpen />
        ) : (
          <button
            type="button"
            onClick={() => setContactMounted(true)}
            aria-expanded={false}
            aria-label="Buka Contact Us"
            className={`fixed bottom-[var(--fab-bottom)] right-3 md:bottom-5 md:right-5 z-40 ${
              hideContactMobile ? "hidden md:inline-flex" : "inline-flex"
            } items-center justify-center md:justify-start gap-2 w-11 h-11 md:w-auto md:min-h-[44px] md:pl-3 md:pr-4 rounded-full bg-white hover:bg-[#F3F2EC] dark:bg-[#1B2320] dark:hover:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-xs md:text-sm font-bold shadow-md border border-[#E5E3DB] dark:border-[#25302C] transition-colors`}
          >
            <span
              aria-hidden="true"
              className="w-6 h-6 rounded-full bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#7FD9C8] inline-flex items-center justify-center shrink-0"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                />
              </svg>
            </span>
            <span className="hidden md:inline">Contact Us</span>
          </button>
        ))}
    </>
  );
}
