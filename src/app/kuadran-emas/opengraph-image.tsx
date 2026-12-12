import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Kuadran Emas CPNS 2026: Peta Gaji Tinggi vs Rasio Longgar | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderFeatureOgImage({
    badge: "PETA STRATEGI BKN 2026",
    headlineTop: "Kuadran Emas CPNS 2026:",
    headlineAccent: "Gaji Tinggi vs Rasio Longgar",
    description:
      "Peta 2D interaktif 23 kementerian/lembaga: bedakan Zona Sweet Spot (gaji atas + rasio longgar) dari Zona Hardcore, lengkap filter jurusan & SKB.",
    pills: ["23 Instansi BKN", "Filter Jurusan", "Skema SKB 2026"],
    routeLabel: "cpnsbisa.com/kuadran-emas",
    highlightLabel: "Zona Sweet Spot",
    highlightValue: "1 : 2,2",
    highlightSub: "Rasio terlonggar vs 1 : 98 terketat dalam satu peta interaktif.",
  });
}
