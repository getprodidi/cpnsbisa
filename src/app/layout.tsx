import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { PageViewTracker } from "@/components/PageViewTracker";
import { ContactUsWidget } from "@/components/ContactUsWidget";
import { CommunityChatWidget } from "@/components/CommunityChatWidget";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const editorialSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F5" },
    { media: "(prefers-color-scheme: dark)", color: "#0C100F" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cpnsbisa.com"),
  title: {
    default: "CPNSbisa! | Latihan CAT SKD & SKB CPNS Gratis",
    template: "%s | CPNSbisa!",
  },
  description:
    "Platform latihan CAT CPNS gratis untuk SKD (TWK, TIU, TKP) dan SKB 22 formasi dengan Tryout Akbar 110 soal, Mini Drill, 43 modul rangkuman kisi-kisi resmi PermenPANRB, flashcard, kalkulator SKD+SKB, dan leaderboard nasional.",
  keywords: [
    "tryout CPNS gratis",
    "latihan CAT CPNS",
    "soal SKD CPNS 2026",
    "TWK TIU TKP",
    "latihan SKB CPNS",
    "kisi-kisi CPNS PermenPANRB",
    "simulasi CAT BKN",
    "CPNSbisa",
  ],
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "mnYFM-Jq2oQAsgSH29CzJGNmO8JYcKsGyKkzJy1lVj8",
  },
  appleWebApp: {
    capable: true,
    title: "CPNSbisa!",
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://cpnsbisa.com",
    siteName: "CPNSbisa!",
    title: "CPNSbisa! | Latihan CAT SKD & SKB CPNS Gratis",
    description:
      "Tryout Akbar SKD 110 Soal, Mini Drill TWK/TIU/TKP, 22 Formasi SKB, 43 Modul Rangkuman Kisi-kisi Resmi, Flashcard & Pembahasan Lengkap Gratis.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CPNSbisa! | Latihan CAT SKD & SKB CPNS Gratis",
    description:
      "Simulasi CAT SKD & SKB CPNS gratis lengkap dengan pembahasan resmi, flashcard, kalkulator integrasi nilai, dan leaderboard.",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('cpnsbisa-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${jakarta.variable} ${editorialSerif.variable} antialiased min-h-screen overflow-x-hidden`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#117560] focus:text-white focus:font-semibold"
        >
          Langsung ke konten utama
        </a>
        <PageViewTracker />
        {children}
        <CommunityChatWidget />
        <ContactUsWidget />
      </body>
    </html>
  );
}
