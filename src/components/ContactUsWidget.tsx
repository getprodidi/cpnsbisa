"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const CATEGORIES = [
  { value: "SARAN", label: "Saran Fitur" },
  { value: "BUG", label: "Lapor Bug / Error" },
  { value: "PERTANYAAN", label: "Pertanyaan CPNS" },
  { value: "LAINNYA", label: "Lainnya" },
] as const;

export function ContactUsWidget({ initialOpen = false }: { initialOpen?: boolean } = {}) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(initialOpen);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [category, setCategory] = useState<string>("SARAN");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  // Hide completely during active exams/timed drills, admin pages, and printable certificates
  const isHidden =
    pathname.startsWith("/exam") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/sertifikat") ||
    pathname.startsWith("/duel/") ||
    pathname.startsWith("/ruang-belajar/") ||
    pathname === "/diagnostik" ||
    pathname === "/sprint-tiu";

  // On dense interactive mobile workbench pages, hide floating trigger on narrow screens so it never obscures sliders or canvas tools
  const hideOnMobileWorkbench =
    pathname.startsWith("/alat-berkas") ||
    pathname.startsWith("/cek-tms") ||
    pathname.startsWith("/kartu-target") ||
    pathname.startsWith("/generator-surat") ||
    pathname.startsWith("/sanggah-administrasi") ||
    pathname.startsWith("/gaji-pns") ||
    pathname.startsWith("/banding-formasi") ||
    pathname.startsWith("/simulasi-ranking") ||
    pathname.startsWith("/calculator") ||
    pathname.startsWith("/formasi-sepi") ||
    pathname.startsWith("/peluang-jurusan") ||
    pathname.startsWith("/leaderboard");

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (isHidden) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Nama minimal 2 karakter.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Isi pesan minimal 10 karakter.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          category,
          message: message.trim(),
          pagePath: pathname,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mengirim pesan. Coba lagi.");
        return;
      }
      setSent(true);
      setMessage("");
    } catch {
      setError("Koneksi bermasalah. Coba kirim ulang.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSent(false);
    setError(null);
    setMessage("");
  }

  return (
    <>
      {/* Mobile subtle backdrop when open */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] sm:bg-transparent sm:backdrop-blur-none"
        />
      )}

      {/* Floating Pop-up Dialog */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="contact-popup-title"
          className="fixed bottom-[calc(var(--fab-bottom)+3.25rem)] right-3 left-3 sm:left-auto sm:right-5 md:bottom-20 z-[60] sm:w-[390px] max-h-[78dvh] overflow-y-auto rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-2xl"
        >
          {/* Header */}
          <div className="bg-[#EBF3EF] dark:bg-[#172420] border-b border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] px-5 py-4 rounded-t-2xl flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">Contact Us</p>
              <h2 id="contact-popup-title" className="font-editorial text-base font-semibold mt-0.5">
                Hubungi Tim CPNSbisa!
              </h2>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
                Ada saran fitur, lapor bug, atau pertanyaan? Kirim pesan langsung di sini.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup pop-up Contact Us"
              className="w-11 h-11 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] text-[#24322D] dark:text-[#D8E2DD] inline-flex items-center justify-center text-sm font-bold shrink-0 transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="p-5 space-y-4">
            {/* Quick Direct Email & Social Channels */}
            <div className="space-y-2">
              <a
                href="mailto:raave@cpnsbisa.com"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] dark:hover:border-[#6EE0CC] text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8] transition-colors"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>raave@cpnsbisa.com</span>
              </a>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.tiktok.com/@cpnsbisa.web.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-xs font-bold text-[#101A17] dark:text-white transition-colors"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <span>TikTok</span>
                </a>
                <a
                  href="https://www.threads.com/@cpnsbisa.web.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-xs font-bold text-[#101A17] dark:text-white transition-colors"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="currentColor">
                    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
                  </svg>
                  <span>Threads</span>
                </a>
              </div>
            </div>

            {sent ? (
              <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 p-4 text-center space-y-2.5">
                <p className="text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
                  Pesan berhasil terkirim!
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-200 leading-relaxed">
                  Terima kasih sudah menghubungi CPNSbisa!. Pesan kamu sudah masuk ke inbox admin
                  dan akan segera kami tinjau.
                </p>
                <div className="flex items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#1B2320] border border-emerald-300 dark:border-emerald-700 text-xs font-semibold text-emerald-800 dark:text-emerald-200 hover:opacity-90"
                  >
                    Kirim Pesan Lain
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="px-3.5 py-2 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold text-[#3B4A45] dark:text-[#9FB2AA] mb-1"
                    >
                      Nama *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama panggilan"
                      className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917] text-xs text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] focus-visible:border-[#117560]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-handle"
                      className="block text-[11px] font-bold text-[#3B4A45] dark:text-[#9FB2AA] mb-1"
                    >
                      Email / IG / Threads
                    </label>
                    <input
                      id="contact-handle"
                      type="text"
                      maxLength={120}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Opsional, agar bisa dibalas"
                      className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917] text-xs text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] focus-visible:border-[#117560]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-category"
                    className="block text-[11px] font-bold text-[#3B4A45] dark:text-[#9FB2AA] mb-1"
                  >
                    Topik
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full min-h-[44px] py-2.5 px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] focus-visible:border-[#117560]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-bold text-[#3B4A45] dark:text-[#9FB2AA] mb-1"
                  >
                    Pesan *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={3}
                    maxLength={1500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tulis saran fitur, kendala halaman, atau pertanyaan kamu di sini..."
                    className="w-full p-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917] text-xs text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] focus-visible:border-[#117560] resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[44px] rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:opacity-60 text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
                >
                  {submitting ? "Mengirim..." : "Kirim Pesan Sekarang"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Floating Trigger Button: calm neutral surface so it never competes with primary page CTAs */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Tutup Contact Us" : "Buka Contact Us"}
        className={`fixed bottom-[var(--fab-bottom)] right-3 md:bottom-5 md:right-5 z-40 ${
          hideOnMobileWorkbench ? "hidden md:inline-flex" : "inline-flex"
        } items-center justify-center md:justify-start gap-2 w-11 h-11 md:w-auto md:min-h-[44px] md:pl-3 md:pr-4 rounded-full bg-white hover:bg-[#F3F2EC] dark:bg-[#1B2320] dark:hover:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-xs md:text-sm font-bold shadow-md border border-[#E5E3DB] dark:border-[#25302C] transition-colors`}
      >
        <span
          aria-hidden="true"
          className="w-6 h-6 rounded-full bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#7FD9C8] inline-flex items-center justify-center shrink-0"
        >
          {open ? (
            <span className="text-xs font-extrabold">✕</span>
          ) : (
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
              />
            </svg>
          )}
        </span>
        <span className="hidden md:inline">
          {open ? "Tutup" : "Contact Us"}
        </span>
      </button>
    </>
  );
}
