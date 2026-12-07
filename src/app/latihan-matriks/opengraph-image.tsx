import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Simulator Matriks Figural 3x3 Tanpa Batas | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderFeatureOgImage({
    badge: "KISI-KISI KEPMENPANRB 674/2026",
    headlineTop: "Simulator Matriks",
    headlineAccent: "Figural 3x3 Tanpa Batas",
    description:
      "Latih 6 keluarga pola resmi (Rotasi, Distribusi Latin, Aritmetika, XOR Garis, Geser Grid, dan HOTS 2 Aturan) dengan sorotan langkah.",
    pills: ["6 Pola Resmi", "Timer 45 Detik", "Gratis Tanpa Login"],
    routeLabel: "cpnsbisa.web.id/latihan-matriks",
    highlightLabel: "Generator Soal",
    highlightValue: "3x3 SVG",
    highlightSub: "Soal visual tak terbatas + kunci sorotan per kotak.",
  });
}
