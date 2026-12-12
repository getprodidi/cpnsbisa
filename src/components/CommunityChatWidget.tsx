"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CHAT_CHANNELS, ChatChannelId } from "@/lib/chat-moderation";
import { AnimatedBellIcon } from "@/components/UiMoments";

interface ChatUser {
  id: string;
  name: string;
  role: string;
  targetInstansi: string | null;
}

interface ChatMessageItem {
  id: string;
  channel: string;
  body: string;
  isPinned: boolean;
  createdAt: string;
  user: ChatUser;
  replyTo: { id: string; body: string; userName: string } | null;
}

interface ChatMe extends ChatUser {
  mutedUntil: string | null;
}

interface ChannelLatestSummary {
  id: string;
  body: string;
  createdAt: string;
  isMine: boolean;
  userName: string;
  userRole: string;
}

interface ToastPreview {
  channel: ChatChannelId;
  channelLabel: string;
  messageId: string;
  userName: string;
  body: string;
}

const NOTIF_STORAGE_KEY = "cpnsbisa_chat_notif_enabled";
const LAST_SEEN_STORAGE_KEY = "cpnsbisa_chat_last_seen_v1";

function formatChatTime(iso: string): string {
  try {
    const d = new Date(iso);
    const now = new Date();
    const sameDay =
      d.getDate() === now.getDate() &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear();
    const hm = d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    if (sameDay) return hm;
    return `${d.toLocaleDateString("id-ID", { day: "numeric", month: "short" })} ${hm}`;
  } catch {
    return "";
  }
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "P";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function readStoredNotifPref(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const raw = window.localStorage.getItem(NOTIF_STORAGE_KEY);
    if (raw === "false" || raw === "0") return false;
    return true;
  } catch {
    return true;
  }
}

function readStoredLastSeen(): Partial<Record<ChatChannelId, string>> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(LAST_SEEN_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeStoredLastSeen(map: Partial<Record<ChatChannelId, string>>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LAST_SEEN_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore quota/private-mode storage errors
  }
}

function playSoftChime() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes = [
      { freq: 587.33, start: 0, dur: 0.11 }, // D5
      { freq: 880.0, start: 0.08, dur: 0.16 }, // A5
    ];

    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(n.freq, now + n.start);
      gain.gain.setValueAtTime(0.001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(0.06, now + n.start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + n.start + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    }

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 350);
  } catch {
    // Autoplay blocked before first gesture; ignore silently
  }
}

interface CommunityChatWidgetProps {
  hasContactFabDesktop?: boolean;
  hasContactFabMobile?: boolean;
  compactDesktop?: boolean;
  hideOnMobile?: boolean;
}

export function CommunityChatWidget({
  hasContactFabDesktop = false,
  hasContactFabMobile = false,
  compactDesktop = false,
  hideOnMobile = false,
}: CommunityChatWidgetProps = {}) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [channel, setChannel] = useState<ChatChannelId>("umum");
  const [me, setMe] = useState<ChatMe | null>(null);
  const [pinned, setPinned] = useState<ChatMessageItem[]>([]);
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [activeCount, setActiveCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [body, setBody] = useState("");
  const [replyTo, setReplyTo] = useState<ChatMessageItem | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyMsgId, setBusyMsgId] = useState<string | null>(null);
  const [isMember, setIsMember] = useState<boolean>(false);

  // Notification states
  const [notifEnabled, setNotifEnabled] = useState<boolean>(true);
  const [bellRingKey, setBellRingKey] = useState<number>(0);
  const [unreadByChannel, setUnreadByChannel] = useState<Record<ChatChannelId, number>>({
    umum: 0,
    "bahas-soal": 0,
    "formasi-berkas": 0,
  });
  const [toast, setToast] = useState<ToastPreview | null>(null);

  const feedRef = useRef<HTMLDivElement | null>(null);
  const shouldStickBottom = useRef(true);
  const lastSeenRef = useRef<Partial<Record<ChatChannelId, string>>>({});
  const lastAlertedIdRef = useRef<Partial<Record<ChatChannelId, string>>>({});
  const summaryInitializedRef = useRef(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openRef = useRef(open);
  const channelRef = useRef(channel);
  const notifEnabledRef = useRef(notifEnabled);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    channelRef.current = channel;
  }, [channel]);

  useEffect(() => {
    notifEnabledRef.current = notifEnabled;
  }, [notifEnabled]);

  // Hydrate persisted notification preference & per-channel last-seen cursors once
  useEffect(() => {
    const enabled = readStoredNotifPref();
    setNotifEnabled(enabled);
    notifEnabledRef.current = enabled;
    lastSeenRef.current = readStoredLastSeen();
  }, []);

  // Exclusive to authenticated member pages; hidden during active timed exams/rooms, admin, auth, or certificates
  const isHidden =
    pathname === "/" ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/exam") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/sertifikat") ||
    pathname.startsWith("/duel/") ||
    pathname.startsWith("/ruang-belajar/") ||
    pathname === "/diagnostik" ||
    pathname === "/sprint-tiu";

  const markChannelSeen = useCallback((ch: ChatChannelId, iso?: string) => {
    const ts = iso || new Date().toISOString();
    const prev = lastSeenRef.current[ch];
    if (!prev || new Date(ts).getTime() >= new Date(prev).getTime()) {
      lastSeenRef.current = { ...lastSeenRef.current, [ch]: ts };
      writeStoredLastSeen(lastSeenRef.current);
    }
    setUnreadByChannel((curr) => (curr[ch] === 0 ? curr : { ...curr, [ch]: 0 }));
    setToast((curr) => (curr && curr.channel === ch ? null : curr));
  }, []);

  const showToastPreview = useCallback((preview: ToastPreview) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(preview);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 6000);
  }, []);

  const toggleNotifications = useCallback(() => {
    setNotifEnabled((prev) => {
      const next = !prev;
      notifEnabledRef.current = next;
      try {
        window.localStorage.setItem(NOTIF_STORAGE_KEY, next ? "true" : "false");
      } catch {
        // ignore
      }
      if (!next) {
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        setToast(null);
        setUnreadByChannel({ umum: 0, "bahas-soal": 0, "formasi-berkas": 0 });
      } else {
        // Re-sync baseline silently when turning notifications back ON
        summaryInitializedRef.current = false;
        setBellRingKey((k) => k + 1);
      }
      return next;
    });
  }, []);

  const pollSummary = useCallback(async (): Promise<boolean> => {
    try {
      const res = await fetch("/api/chat?mode=summary", { cache: "no-store" });
      if (res.status === 401) {
        try {
          window.sessionStorage.setItem("cpnsbisa_chat_auth_v1", `guest:${Date.now()}`);
        } catch {
          // ignore
        }
        setIsMember(false);
        setOpen(false);
        return false;
      }
      if (!res.ok) return true;
      const data = (await res.json()) as {
        authenticated?: boolean;
        channels?: Partial<Record<ChatChannelId, ChannelLatestSummary | null>>;
      };
      if (data.authenticated === false) {
        try {
          window.sessionStorage.setItem("cpnsbisa_chat_auth_v1", `guest:${Date.now()}`);
        } catch {
          // ignore
        }
        setIsMember(false);
        setOpen(false);
        return false;
      }
      setIsMember(true);
      if (!notifEnabledRef.current) return true;
      const channelsMap = data.channels || {};

      if (!summaryInitializedRef.current) {
        summaryInitializedRef.current = true;
        let updated = false;
        const nextSeen = { ...lastSeenRef.current };
        for (const chMeta of CHAT_CHANNELS) {
          const latest = channelsMap[chMeta.id];
          if (latest) {
            if (!nextSeen[chMeta.id]) {
              nextSeen[chMeta.id] = latest.createdAt;
              updated = true;
            }
            lastAlertedIdRef.current[chMeta.id] = latest.id;
          }
        }
        if (updated) {
          lastSeenRef.current = nextSeen;
          writeStoredLastSeen(nextSeen);
        }
        return true;
      }

      let newestTrigger: ToastPreview | null = null;
      let newestTriggerTime = 0;

      for (const chMeta of CHAT_CHANNELS) {
        const chId = chMeta.id;
        const latest = channelsMap[chId];
        if (!latest) continue;

        if (openRef.current && channelRef.current === chId) {
          markChannelSeen(chId, latest.createdAt);
          lastAlertedIdRef.current[chId] = latest.id;
          continue;
        }

        if (latest.isMine) {
          markChannelSeen(chId, latest.createdAt);
          lastAlertedIdRef.current[chId] = latest.id;
          continue;
        }

        const seenIso = lastSeenRef.current[chId];
        const latestMs = new Date(latest.createdAt).getTime();
        const seenMs = seenIso ? new Date(seenIso).getTime() : 0;

        if (latestMs > seenMs && lastAlertedIdRef.current[chId] !== latest.id) {
          lastAlertedIdRef.current[chId] = latest.id;
          setUnreadByChannel((curr) => ({
            ...curr,
            [chId]: Math.min(9, curr[chId] + 1),
          }));

          if (latestMs >= newestTriggerTime) {
            newestTriggerTime = latestMs;
            newestTrigger = {
              channel: chId,
              channelLabel: chMeta.label,
              messageId: latest.id,
              userName: latest.userName,
              body: latest.body,
            };
          }
        }
      }

      if (newestTrigger && notifEnabledRef.current) {
        playSoftChime();
        if (!openRef.current) {
          showToastPreview(newestTrigger);
        }
      }
      return true;
    } catch {
      // Ignore transient offline poll failures
      return true;
    }
  }, [markChannelSeen, showToastPreview]);

  const fetchChat = useCallback(
    async (ch: ChatChannelId, silent = false) => {
      if (!silent) setLoading(true);
      try {
        const res = await fetch(`/api/chat?channel=${encodeURIComponent(ch)}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        setMe(data.me ?? null);
        setPinned(Array.isArray(data.pinned) ? data.pinned : []);
        const nextMessages: ChatMessageItem[] = Array.isArray(data.messages) ? data.messages : [];
        setMessages(nextMessages);
        setActiveCount(typeof data.activeCount24h === "number" ? data.activeCount24h : 0);

        const lastMsg = nextMessages[nextMessages.length - 1];
        if (lastMsg) {
          markChannelSeen(ch, lastMsg.createdAt);
          lastAlertedIdRef.current[ch] = lastMsg.id;
        } else {
          markChannelSeen(ch);
        }
      } catch {
        // Ignore transient offline poll failures
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [markChannelSeen]
  );

  // Fetch when opening or switching channels
  useEffect(() => {
    if (!open || isHidden) return;
    shouldStickBottom.current = true;
    setReplyTo(null);
    setError(null);
    setToast(null);
    fetchChat(channel, false);
  }, [open, channel, isHidden, fetchChat]);

  // Lightweight 6s polling for active channel while drawer is open and tab is visible
  useEffect(() => {
    if (!open || isHidden) return;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        fetchChat(channel, true);
      }
    }, 6000);
    return () => clearInterval(timer);
  }, [open, channel, isHidden, fetchChat]);

  // Verify membership & run lightweight 12s summary polling only for authenticated members
  useEffect(() => {
    if (isHidden) return;
    let cancelled = false;
    let timer: ReturnType<typeof setInterval> | null = null;

    pollSummary().then((authenticated) => {
      if (cancelled || !authenticated || !notifEnabled) return;
      timer = setInterval(() => {
        if (typeof document !== "undefined" && document.visibilityState === "visible") {
          pollSummary();
        }
      }, 12000);
    });

    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
    };
  }, [isHidden, notifEnabled, pollSummary]);

  // Cleanup toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Escape key closes drawer
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Auto-scroll to bottom when new messages arrive if user is near bottom
  useEffect(() => {
    const el = feedRef.current;
    if (!el || !shouldStickBottom.current) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  if (isHidden || !isMember) return null;

  function handleFeedScroll() {
    const el = feedRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    shouldStickBottom.current = distanceFromBottom < 80;
  }

  async function handleSend(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError(null);
    const trimmed = body.trim();
    if (!trimmed) return;
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel,
          body: trimmed,
          replyToId: replyTo?.id ?? null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mengirim pesan.");
        return;
      }
      setBody("");
      setReplyTo(null);
      shouldStickBottom.current = true;
      if (data.message) {
        setMessages((prev) => [...prev, data.message]);
        markChannelSeen(channel, data.message.createdAt);
        lastAlertedIdRef.current[channel] = data.message.id;
      } else {
        fetchChat(channel, true);
      }
    } catch {
      setError("Koneksi bermasalah. Coba kirim ulang.");
    } finally {
      setSending(false);
    }
  }

  async function handleDelete(msgId: string) {
    setBusyMsgId(msgId);
    setError(null);
    try {
      const res = await fetch(`/api/chat/${msgId}`, { method: "DELETE" });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m.id !== msgId));
        setPinned((prev) => prev.filter((m) => m.id !== msgId));
      } else {
        const d = await res.json().catch(() => ({}));
        setError(d.error || "Gagal menghapus pesan.");
      }
    } finally {
      setBusyMsgId(null);
    }
  }

  async function handleAdminAction(msgId: string, action: "pin" | "unpin" | "mute") {
    setBusyMsgId(msgId);
    setError(null);
    try {
      const res = await fetch(`/api/chat/${msgId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      if (res.ok) {
        await fetchChat(channel, true);
      } else {
        const d = await res.json().catch(() => ({}));
        setError(d.error || "Aksi moderasi gagal.");
      }
    } finally {
      setBusyMsgId(null);
    }
  }

  const activeMeta = CHAT_CHANNELS.find((c) => c.id === channel) ?? CHAT_CHANNELS[0];
  const isAdmin = me?.role === "ADMIN";
  const totalUnread = notifEnabled
    ? unreadByChannel.umum + unreadByChannel["bahas-soal"] + unreadByChannel["formasi-berkas"]
    : 0;

  return (
    <>
      {/* Subtle backdrop on mobile when open */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] sm:bg-transparent sm:backdrop-blur-none"
        />
      )}

      {/* Floating Community Chat Drawer */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="community-chat-title"
          className="fixed bottom-[var(--fab-bottom)] right-3 left-3 sm:left-auto sm:right-5 md:bottom-5 z-[60] sm:w-[410px] h-[min(78dvh,580px)] flex flex-col rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#EBF3EF] dark:bg-[#172420] border-b border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] px-4 pt-4 pb-3 shrink-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8] uppercase tracking-wide">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#15803D] dark:bg-emerald-400" />
                  Live Komunitas
                  {activeCount > 0 && (
                    <span className="text-[#525E59] dark:text-[#9FB2AA] font-semibold normal-case">
                      • {activeCount} aktif 24j
                    </span>
                  )}
                </div>
                <h2 id="community-chat-title" className="font-editorial text-sm sm:text-base font-semibold mt-0.5 truncate text-[#101A17] dark:text-[#F2F7F4]">
                  Lounge Pejuang CPNS 2026
                </h2>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={toggleNotifications}
                  aria-pressed={notifEnabled}
                  aria-label={notifEnabled ? "Matikan notifikasi chat baru" : "Aktifkan notifikasi chat baru"}
                  title={notifEnabled ? "Notifikasi chat baru AKTIF (klik untuk matikan)" : "Notifikasi chat baru NONAKTIF (klik untuk aktifkan)"}
                  className={`min-h-[44px] px-3 rounded-xl inline-flex items-center gap-1.5 text-[11px] font-bold transition-colors border ${
                    notifEnabled
                      ? "bg-[#117560] border-[#117560] text-white hover:bg-[#0D5D4C] dark:bg-[#5EEAD4]/15 dark:border-[#5EEAD4]/50 dark:text-[#5EEAD4]"
                      : "bg-white dark:bg-[#131917] border-[#C6DED4] dark:border-[#25302C] text-[#3B4A45] dark:text-[#9FB2AA] hover:border-[#117560]"
                  }`}
                >
                  <AnimatedBellIcon enabled={notifEnabled} ringKey={bellRingKey} className="w-4 h-4" />
                  <span>{notifEnabled ? "Notif ON" : "Notif OFF"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup Chat Komunitas"
                  className="w-11 h-11 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] inline-flex items-center justify-center text-sm font-bold shrink-0"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* 3 Channel Switcher Tabs */}
            <div className="mt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {CHAT_CHANNELS.map((ch) => {
                const active = ch.id === channel;
                const chUnread = notifEnabled ? unreadByChannel[ch.id] : 0;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setChannel(ch.id)}
                    className={`relative px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors inline-flex items-center gap-1.5 border ${
                      active
                        ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-white dark:bg-[#131917] text-[#3B4A45] dark:text-[#D8E2DD] border-[#C6DED4] dark:border-[#25302C] hover:border-[#117560]"
                    }`}
                  >
                    <span>{ch.label}</span>
                    {!active && chUnread > 0 && (
                      <span className="inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-extrabold leading-none">
                        {chUnread > 9 ? "9+" : chUnread}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <p className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA] truncate">{activeMeta.subtitle}</p>
              <a
                href="https://discord.gg/eQbHjGKwhn"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#5865F2] hover:bg-[#4752C4] text-white text-[10px] font-bold transition-colors"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="w-3 h-3" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
                <span>Discord</span>
              </a>
            </div>
          </div>

          {/* Pinned Banner */}
          {pinned.length > 0 && (
            <div className="bg-[#FEF9C3] dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-800/60 px-4 py-2 shrink-0">
              <p className="text-[11px] font-bold text-[#854D0E] dark:text-amber-300 leading-snug">
                Disematkan: <span className="font-extrabold">{pinned[0].user.name}:</span> {pinned[0].body}
              </p>
            </div>
          )}

          {/* Message Feed */}
          <div
            ref={feedRef}
            onScroll={handleFeedScroll}
            className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 bg-[#FAF9F5] dark:bg-[#0C100F]"
          >
            {loading && messages.length === 0 ? (
              <p className="text-center text-xs text-[#525E59] dark:text-[#9FB2AA] py-8">Memuat obrolan...</p>
            ) : messages.length === 0 ? (
              <p className="text-center text-xs text-[#525E59] dark:text-[#9FB2AA] py-8">
                Belum ada pesan di {activeMeta.label}. Mulai obrolan pertama yuk!
              </p>
            ) : (
              messages.map((m) => {
                const isMine = me?.id === m.user.id;
                const isAuthorAdmin = m.user.role === "ADMIN";
                const canDelete = isMine || isAdmin;
                return (
                  <div
                    key={m.id}
                    className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`flex items-center gap-1.5 mb-1 px-1 ${
                        isMine ? "flex-row-reverse" : "flex-row"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] font-extrabold inline-flex items-center justify-center shrink-0 ${
                          isAuthorAdmin
                            ? "bg-[#117560] text-white"
                            : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                        }`}
                      >
                        {initialsOf(m.user.name)}
                      </span>
                      <span className="text-[11px] font-bold text-[#101A17] dark:text-slate-200 max-w-[140px] truncate">
                        {m.user.name}
                      </span>
                      {isAuthorAdmin && (
                        <span className="px-1.5 py-0.2 rounded bg-[#117560] text-white text-[9px] font-extrabold">
                          ADMIN
                        </span>
                      )}
                      {!isAuthorAdmin && m.user.targetInstansi && (
                        <span className="px-1.5 py-0.2 rounded bg-slate-200/80 dark:bg-slate-800 text-[#3B4A45] dark:text-slate-300 text-[9px] font-semibold max-w-[100px] truncate">
                          {m.user.targetInstansi}
                        </span>
                      )}
                      <span className="text-[10px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                        {formatChatTime(m.createdAt)}
                      </span>
                    </div>

                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                        isMine
                          ? "bg-[#117560] text-white rounded-tr-sm"
                          : "bg-white dark:bg-[#172420] text-[#101A17] dark:text-slate-100 border border-[#E5E3DB] dark:border-[#25302C] rounded-tl-sm"
                      }`}
                    >
                      {m.replyTo && (
                        <div
                          className={`mb-1.5 pl-2 border-l-2 text-[11px] rounded-r py-0.5 pr-1.5 ${
                            isMine
                              ? "border-[#5EEAD4] bg-white/10 text-[#D4ECE5]"
                              : "border-[#117560] bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          <span className="font-bold">{m.replyTo.userName}: </span>
                          <span className="line-clamp-1">{m.replyTo.body}</span>
                        </div>
                      )}
                      <p className="whitespace-pre-line break-words">{m.body}</p>
                    </div>

                    {/* Action row */}
                    {me && (
                      <div
                        className={`mt-1 px-1 flex items-center gap-2.5 text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] ${
                          isMine ? "flex-row-reverse" : "flex-row"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setReplyTo(m)}
                          className="hover:text-[#117560] dark:hover:text-[#5EEAD4]"
                        >
                          Balas
                        </button>
                        {canDelete && (
                          <button
                            type="button"
                            disabled={busyMsgId === m.id}
                            onClick={() => handleDelete(m.id)}
                            className="hover:text-red-500 disabled:opacity-40"
                          >
                            Hapus
                          </button>
                        )}
                        {isAdmin && (
                          <>
                            <button
                              type="button"
                              disabled={busyMsgId === m.id}
                              onClick={() =>
                                handleAdminAction(m.id, m.isPinned ? "unpin" : "pin")
                              }
                              className="hover:text-amber-500 disabled:opacity-40"
                            >
                              {m.isPinned ? "Lepas Pin" : "Pin"}
                            </button>
                            {!isAuthorAdmin && (
                              <button
                                type="button"
                                disabled={busyMsgId === m.id}
                                onClick={() => handleAdminAction(m.id, "mute")}
                                className="hover:text-red-600 disabled:opacity-40"
                              >
                                Mute 24j
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Error banner */}
          {error && (
            <div className="px-4 py-1.5 bg-red-50 dark:bg-red-950/60 border-t border-red-200 dark:border-red-800 text-[11px] font-semibold text-red-700 dark:text-red-300 shrink-0">
              {error}
            </div>
          )}

          {/* Composer Footer */}
          <div className="p-3 bg-white dark:bg-[#131917] border-t border-[#E5E3DB] dark:border-[#25302C] shrink-0">
            {!me ? (
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-[#3B4A45] dark:text-slate-300 font-medium">
                  Masuk gratis untuk ikut ngobrol bareng pejuang CPNS!
                </p>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="shrink-0 inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
                >
                  Masuk
                </Link>
              </div>
            ) : me.mutedUntil ? (
              <p className="text-xs text-center font-semibold text-red-600 dark:text-red-400 py-1">
                Akun kamu sedang dibatasi mengirim chat sementara oleh Admin.
              </p>
            ) : (
              <form onSubmit={handleSend} className="space-y-2">
                {replyTo && (
                  <div className="flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[11px]">
                    <span className="truncate text-[#153830] dark:text-[#5EEAD4]">
                      Membalas <strong>{replyTo.user.name}</strong>: {replyTo.body}
                    </span>
                    <button
                      type="button"
                      onClick={() => setReplyTo(null)}
                      className="font-extrabold text-slate-500 hover:text-slate-800 dark:hover:text-white shrink-0"
                    >
                      ✕
                    </button>
                  </div>
                )}
                <div className="flex items-end gap-2">
                  <div className="flex-1 relative">
                    <textarea
                      value={body}
                      onChange={(e) => setBody(e.target.value.slice(0, 320))}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          if (body.trim() && !sending) handleSend();
                        }
                      }}
                      rows={1}
                      maxLength={320}
                      placeholder={`Kirim pesan ke ${activeMeta.label}...`}
                      className="w-full resize-none rounded-2xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#131917] px-3.5 py-2.5 text-xs sm:text-sm text-[#101A17] dark:text-slate-100 placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA] focus-visible:outline-2 focus-visible:outline-[#117560] focus-visible:outline-offset-2"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending || !body.trim()}
                    className="min-h-[44px] px-4 rounded-2xl bg-[#117560] hover:bg-[#0D5D4C] active:bg-[#0D5D4C] disabled:opacity-45 text-white text-xs font-extrabold transition-colors shrink-0"
                  >
                    {sending ? "..." : "Kirim"}
                  </button>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#525E59] dark:text-[#9FB2AA] px-1">
                  <span>Enter kirim • Tanpa link spam/joki</span>
                  <span className="tabular-nums">{body.length}/320</span>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Floating New-Message Notification Toast (only when minimized & notif ON) */}
      {!open && notifEnabled && toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[calc(var(--fab-bottom)+3.5rem)] md:bottom-[126px] right-3 sm:right-5 z-40 w-[min(320px,calc(100vw-1.5rem))] rounded-2xl bg-[#131917] text-white border border-[#25302C] shadow-xl p-3 transition-all"
        >
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setChannel(toast.channel);
                setToast(null);
                setOpen(true);
              }}
              className="text-left flex-1 min-w-0"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold">
                <span className="px-1.5 py-0.5 rounded bg-[#172420] text-[#7FD9C8]">
                  {toast.channelLabel}
                </span>
                <span className="truncate text-slate-200">{toast.userName}</span>
              </div>
              <p className="mt-1 text-xs text-slate-100 line-clamp-2 leading-snug">
                {toast.body}
              </p>
            </button>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={toggleNotifications}
                title="Matikan notifikasi chat"
                aria-label="Matikan notifikasi chat"
                className="px-2 h-7 rounded-full bg-white/10 hover:bg-white/20 text-[10px] font-bold inline-flex items-center justify-center"
              >
                Mute
              </button>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Tutup notifikasi"
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-bold inline-flex items-center justify-center"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger: aligns flush when ContactUs is hidden, shifts cleanly only when ContactUs is visible */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          title="Buka Chat Komunitas CPNSbisa"
          aria-label={
            totalUnread > 0
              ? `Buka Chat Komunitas CPNSbisa (${totalUnread} pesan baru)`
              : "Buka Chat Komunitas CPNSbisa"
          }
          className={`fixed bottom-[var(--fab-bottom)] ${
            hasContactFabMobile ? "right-[64px]" : "right-3"
          } ${
            hasContactFabDesktop ? "md:bottom-[74px]" : "md:bottom-5"
          } md:right-5 z-40 ${
            hideOnMobile ? "hidden md:inline-flex" : "inline-flex"
          } items-center justify-center gap-2 ${
            compactDesktop
              ? "w-11 h-11"
              : "w-11 h-11 md:w-auto md:min-h-[44px] md:px-4"
          } rounded-full bg-white/95 hover:bg-[#F3F2EC] dark:bg-[#1B2320]/95 dark:hover:bg-[#23312C] text-[#101A17] dark:text-[#F2F7F4] text-xs md:text-sm font-bold shadow-md border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-5 h-5 md:w-4 md:h-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 10h8M8 14h5m-9 6 1.6-3.9A7.5 7.5 0 1 1 19.5 12a7.5 7.5 0 0 1-7.5 7.5c-1.5 0-2.9-.4-4.1-1.2L4 20Z"
            />
          </svg>
          {!compactDesktop && <span className="hidden md:inline">Chat Komunitas</span>}
          {totalUnread > 0 && (
            <span
              className={`absolute -top-1 -right-1 ${
                compactDesktop ? "" : "md:static"
              } inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-rose-500 text-white text-[11px] font-extrabold leading-none shadow-sm`}
            >
              {totalUnread > 9 ? "9+" : totalUnread}
            </span>
          )}
        </button>
      )}
    </>
  );
}
