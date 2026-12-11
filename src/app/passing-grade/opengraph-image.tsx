import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Passing Grade CPNS 2026 & Kalkulator SKD | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function PassingGradeOpenGraphImage() {
  return renderFeatureOgImage({
    badge: "PASSING GRADE CPNS 2026",
    headlineTop: "Ambang Batas SKD",
    headlineAccent: "TWK 65 • TIU 80 • TKP 166",
    description:
      "Tabel lengkap passing grade semua jalur (Umum, Cumlaude, Disabilitas, Papua) plus kalkulator cek zona aman ranking 3x formasi.",
    pills: ["110 Soal / 100 Menit", "6 Jalur Resmi", "Kalkulator Gratis"],
    routeLabel: "cpnsbisa.com/passing-grade",
    highlightLabel: "Skor Maksimal",
    highlightValue: "550",
    highlightSub: "Cek langsung apakah skor SKD-mu aman menembus tahap SKB.",
  });
}
