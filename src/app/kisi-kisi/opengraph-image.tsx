import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Kisi-Kisi & 68 Modul Materi CPNS 2026 | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function KisiKisiHubOpenGraphImage() {
  return renderFeatureOgImage({
    badge: "KISI-KISI KEPMENPANRB 674/2026",
    headlineTop: "Peta Kisi-Kisi &",
    headlineAccent: "68 Modul Materi Resmi",
    description:
      "Pelajari perubahan kisi-kisi SKD 2024 vs 2026 beserta rangkuman TWK, TIU, TKP, dan 24 Formasi SKB lengkap rumus cepat.",
    pills: ["TWK, TIU & TKP", "24 Formasi SKB", "Gratis Tanpa Login"],
    routeLabel: "cpnsbisa.com/kisi-kisi",
    highlightLabel: "Bank Materi",
    highlightValue: "68 Modul",
    highlightSub: "Rangkuman terstruktur siap pakai menuju CAT BKN 2027.",
  });
}
