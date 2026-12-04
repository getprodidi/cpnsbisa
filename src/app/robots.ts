import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/kisi-kisi", "/kisi-kisi/", "/leaderboard", "/login", "/register"],
        disallow: [
          "/admin",
          "/admin/",
          "/api/",
          "/dashboard",
          "/exam/",
          "/history/",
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
