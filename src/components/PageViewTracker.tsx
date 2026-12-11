"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function getOrCreateSessionHash(): string {
  try {
    const existing = sessionStorage.getItem("cpnsbisa_sid");
    if (existing) return existing;
    const created = Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem("cpnsbisa_sid", created);
    return created;
  } catch {
    return "anon";
  }
}

export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    let cancelled = false;
    const send = () => {
      if (cancelled) return;
      const sessionHash = getOrCreateSessionHash();
      const deviceType = window.innerWidth < 768 ? "MOBILE" : "DESKTOP";
      let referrer = "Direct";
      try {
        if (document.referrer) {
          const host = new URL(document.referrer).hostname;
          if (host && host !== window.location.hostname) {
            referrer = host;
          }
        }
      } catch {
        referrer = "Direct";
      }

      const payload = JSON.stringify({ path: pathname, sessionHash, deviceType, referrer });
      fetch("/api/analytics/pageview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    };

    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
      .requestIdleCallback;
    if (typeof ric === "function") {
      const idleId = ric(send, { timeout: 2000 });
      return () => {
        cancelled = true;
        const cancelRic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
        if (typeof cancelRic === "function") cancelRic(idleId);
      };
    }
    const timer = window.setTimeout(send, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
