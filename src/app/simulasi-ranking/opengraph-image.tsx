import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Simulator Ranking 40% SKD + 60% SKB CPNS 2026 | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderFeatureOgImage({
    badge: "KEPMENPANRB 674/2026",
    headlineTop: "Simulasi Ranking Integrasi",
    headlineAccent: "40% SKD + 60% SKB",
    description:
      "Hitung persis skor SKB minimal untuk menyalip pesaing, bonus +10% KDKMP/KNMP, afirmasi Serdik, dan batas ranking 3x kuota formasi.",
    pills: ["6 Kategori PG", "Bonus +10% KDKMP", "Kalkulator 3x Kuota"],
    routeLabel: "cpnsbisa.web.id/simulasi-ranking",
    highlightLabel: "Bobot Resmi",
    highlightValue: "40 / 60",
    highlightSub: "Integrasi SKD & SKB lengkap preset CAT dan Non-CAT.",
  });
}
