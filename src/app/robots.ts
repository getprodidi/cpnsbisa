import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/formasi",
          "/statistik-formasi",
          "/peluang-jurusan",
          "/jadwal",
          "/checklist",
          "/alat-berkas",
          "/tryout-akbar",
          "/calculator",
          "/duel",
          "/changelog",
          "/kisi-kisi",
          "/kisi-kisi/",
          "/leaderboard",
          "/login",
          "/register",
        ],
        disallow: [
          "/admin",
          "/admin/",
          "/api/",
          "/dashboard",
          "/duel/",
          "/exam/",
          "/history/",
          "/sertifikat/",
          "/profile",
          "/bookmarks",
          "/progress",
          "/drill/",
          "/daily",
          "/tryouts/skd",
          "/tryouts/skb",
          "/ai-tutor",
          "/flashcards",
        ],
      },
    ],
    sitemap: "https://cpnsbisa.web.id/sitemap.xml",
  };
}
