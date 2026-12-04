import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CPNSbisa! | Latihan CAT SKD & SKB CPNS Gratis",
    short_name: "CPNSbisa!",
    description:
      "Simulasi CAT SKD (TWK, TIU, TKP) & SKB 10 formasi, 31 modul kisi-kisi resmi, kuis harian 5 soal, dan flashcard hafalan gratis.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#F4F7FB",
    theme_color: "#1D5CE5",
    lang: "id",
    categories: ["education", "productivity"],
    icons: [
      {
        src: "/pwa-icon/192",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa-icon/512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
