import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Cari Formasi CPNS 2026 Resmi BKN | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function FormasiOpenGraphImage() {
  return renderFeatureOgImage({
    badge: "EXPLORER FORMASI BKN 2026",
    headlineTop: "Cari Formasi CPNS",
    headlineAccent: "28.683 Posisi & Gaji",
    description:
      "Filter 28.683 formasi resmi BKN 2026 berdasarkan jurusan, instansi, kuota, skema SKB, rasio pelamar terbaru, dan estimasi penghasilan.",
    pills: ["23 Instansi Nasional", "Filter Jurusan & SKB", "Data Live BKN"],
    routeLabel: "cpnsbisa.com/formasi",
    highlightLabel: "Update Pelamar",
    highlightValue: "1,17 Juta",
    highlightSub: "Pantau rasio pelamar & kuota sebelum submit SSCASN 2026.",
  });
}
