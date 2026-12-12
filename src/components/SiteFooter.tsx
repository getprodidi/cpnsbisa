import React from "react";
import Link from "next/link";
import { CpnsLogoMark } from "@/components/Icons";
import { SupportTakoButton } from "@/components/SupportTakoButton";
import { CHANGELOG_RELEASES } from "@/lib/changelog-data";

const FOOTER_GROUPS = [
  {
    index: "01",
    heading: "Formasi 2026",
    links: [
      { label: "Cari Formasi 2026", href: "/formasi" },
      { label: "Panduan 23 Instansi", href: "/instansi" },
      { label: "Kuadran Emas (Gaji vs Rasio)", href: "/kuadran-emas" },
      { label: "Statistik Pelamar & Gaji", href: "/statistik-formasi" },
      { label: "Peluang per Jurusan", href: "/peluang-jurusan" },
      { label: "Radar Formasi Sepi", href: "/formasi-sepi" },
      { label: "Jadwal & Countdown BKN", href: "/jadwal" },
    ],
  },
  {
    index: "02",
    heading: "Berkas Anti-TMS",
    links: [
      { label: "Cek Risiko TMS 60 Detik", href: "/cek-tms" },
      { label: "Cek e-Meterai & Pasfoto", href: "/alat-berkas?tab=emeterai" },
      { label: "Generator Surat Resmi", href: "/generator-surat" },
      { label: "Sanggah Administrasi TMS", href: "/sanggah-administrasi" },
      { label: "Checklist Berkas 2026", href: "/checklist" },
      { label: "Kartu Target PNG", href: "/kartu-target" },
    ],
  },
  {
    index: "03",
    heading: "Latihan CAT",
    links: [
      { label: "Passing Grade CPNS 2026", href: "/passing-grade" },
      { label: "Contoh Soal & Pembahasan", href: "/contoh-soal" },
      { label: "Tes Diagnostik 10 Menit", href: "/diagnostik" },
      { label: "Rangkuman Kisi-Kisi", href: "/kisi-kisi" },
      { label: "Seri Video Bedah TIU", href: "/bedah-tiu" },
      { label: "Simulator Matriks 3x3", href: "/latihan-matriks" },
    ],
  },
] as const;

export function SiteFooter() {
  const latestVersion = CHANGELOG_RELEASES[0]?.version ?? "v3.1";

  return (
    <footer className="relative bg-[#0C100F] dark:bg-[#080B0A] text-[#F2F7F4] border-t border-[#1F2C28] overflow-hidden">
      {/* Subtle top pine ambient hairline glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#5EEAD4]/40 to-transparent"
      />

      <div className="max-w-[1440px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-14 pt-12 sm:pt-14 pb-20 md:pb-10">
        {/* Asymmetric Editorial Masthead (5-col Brand + 7-col CPNS Navigation) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-10 border-b border-[#1D2A26]">
          {/* Left Masthead Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 min-h-[44px] group"
              >
                <span className="w-9 h-9 rounded-xl bg-[#0C100F] border border-[#243630] inline-flex items-center justify-center shrink-0 group-hover:border-[#5EEAD4]/60 transition-colors">
                  <CpnsLogoMark className="w-6 h-6" surface="dark" />
                </span>
                <span className="text-base font-extrabold tracking-tight text-[#F2F7F4]">
                  CPNS<span className="text-[#6EE0CC]">bisa!</span>
                </span>
              </Link>
              <Link
                href="/changelog"
                className="inline-flex items-center min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg bg-[#131E1B] border border-[#243832] hover:border-[#5EEAD4]/60 font-mono text-[11px] font-bold text-[#6EE0CC] transition-colors"
              >
                {latestVersion}
              </Link>
            </div>

            <div className="space-y-2.5 max-w-md">
              <p className="font-editorial text-2xl sm:text-[26px] font-bold leading-[1.18] tracking-[-0.018em] text-[#F2F7F4]">
                Latihan terukur.{" "}
                <span className="italic text-[#6EE0CC]">Lulus CPNS lebih siap.</span>
              </p>
              <p className="text-xs sm:text-[13px] text-[#9FB2AA] leading-relaxed">
                Platform latihan CAT SKD &amp; SKB mandiri serta eksplorasi data publik CASN 2026
                secara gratis. Bukan situs resmi pemerintah; pendaftaran resmi tetap melalui{" "}
                <a
                  href="https://sscasn.bkn.go.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4E6DF] underline decoration-[#3A544B] underline-offset-4 hover:text-[#6EE0CC] transition-colors"
                >
                  sscasn.bkn.go.id
                </a>
                .
              </p>
            </div>

            {/* Direct Contact & Social Channels */}
            <div className="space-y-2 pt-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7A9188]">
                Kontak &amp; Komunitas
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="mailto:raave@cpnsbisa.com"
                  aria-label="Email resmi CPNSbisa! raave@cpnsbisa.com"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-xl bg-[#13221D] hover:bg-[#192F28] border border-[#27453C] hover:border-[#5EEAD4]/60 text-xs font-semibold text-[#7FD9C8] transition-colors whitespace-nowrap"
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
                <a
                  href="https://discord.gg/eQbHjGKwhn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord Komunitas CPNSbisa!"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#131917] hover:bg-[#1B2522] border border-[#23302C] hover:border-[#5EEAD4]/50 text-xs font-semibold text-[#DCE7E2] transition-colors whitespace-nowrap"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                    fill="currentColor"
                  >
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                  <span>Discord</span>
                </a>
                <a
                  href="https://www.tiktok.com/@cpnsbisa.web.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok CPNSbisa!"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#131917] hover:bg-[#1B2522] border border-[#23302C] hover:border-[#5EEAD4]/50 text-xs font-semibold text-[#DCE7E2] transition-colors whitespace-nowrap"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                    fill="currentColor"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <span>TikTok</span>
                </a>
                <a
                  href="https://www.threads.com/@cpnsbisa.web.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Threads CPNSbisa!"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#131917] hover:bg-[#1B2522] border border-[#23302C] hover:border-[#5EEAD4]/50 text-xs font-semibold text-[#DCE7E2] transition-colors whitespace-nowrap"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                    fill="currentColor"
                  >
                    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
                  </svg>
                  <span>Threads</span>
                </a>
                <SupportTakoButton variant="footer" label="Traktir Kopi (Tako)" />
              </div>
              <p className="text-[11px] text-[#8FA49B] pt-1">
                Semua fitur tetap 100% gratis tanpa paywall.{" "}
                <Link
                  href="/dukung"
                  className="text-[#6EE0CC] underline decoration-[#2C5248] underline-offset-4 hover:text-[#D9FA4D] transition-colors"
                >
                  Dukung operasional server
                </Link>
              </p>
            </div>
          </div>

          {/* Right 3-Group Domain Directory (7 cols) */}
          <nav
            aria-label="Navigasi footer CPNSbisa"
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6"
          >
            {FOOTER_GROUPS.map((group) => (
              <div key={group.index} className="space-y-3">
                <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#6EE0CC]">
                  <span className="text-[#4B6B60]">{group.index}</span>
                  <span>{group.heading}</span>
                </p>
                <ul className="space-y-0.5">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex items-center min-h-[44px] sm:min-h-[36px] text-[13.5px] font-medium text-[#C8D6D0] hover:text-[#6EE0CC] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom Colophon Strip (with md:pr-44 clearance so floating Chat/Contact FABs never overlap) */}
        <div className="pt-6 md:pr-44 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8FA49B]">
          <p>
            &copy; 2026 CPNSbisa! &middot; Akses belajar gratis untuk pejuang ASN Indonesia.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link
              href="/kebijakan-privasi"
              className="inline-flex items-center min-h-[44px] sm:min-h-[36px] text-[#B3C5BD] hover:text-[#6EE0CC] hover:underline transition-colors"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/syarat-ketentuan"
              className="inline-flex items-center min-h-[44px] sm:min-h-[36px] text-[#B3C5BD] hover:text-[#6EE0CC] hover:underline transition-colors"
            >
              Syarat &amp; Ketentuan
            </Link>
            <Link
              href="/dukung"
              className="inline-flex items-center min-h-[44px] sm:min-h-[36px] text-[#6EE0CC] hover:text-[#D9FA4D] hover:underline transition-colors font-semibold"
            >
              Dukung Server (Tako)
            </Link>
            <Link
              href="/changelog"
              className="inline-flex items-center min-h-[44px] sm:min-h-[36px] text-[#B3C5BD] hover:text-[#6EE0CC] hover:underline transition-colors"
            >
              Changelog ({latestVersion})
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
