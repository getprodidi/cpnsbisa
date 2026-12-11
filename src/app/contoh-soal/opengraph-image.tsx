import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Contoh Soal CPNS 2026 & Pembahasan Lengkap | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function ContohSoalHubOpenGraphImage() {
  return renderFeatureOgImage({
    badge: "CONTOH SOAL CPNS 2026",
    headlineTop: "Latihan Interaktif",
    headlineAccent: "TWK, TIU, TKP & SKB",
    description:
      "Kerjakan contoh soal pilihan lengkap dengan kunci jawaban, bobot skor TKP 1-5, dan pembahasan detail gratis tanpa login.",
    pills: ["3.000+ Bank Soal", "Pembahasan Lengkap", "Gratis"],
    routeLabel: "cpnsbisa.com/contoh-soal",
    highlightLabel: "4 Subtes",
    highlightValue: "SKD + SKB",
    highlightSub: "Klik jawaban A-E untuk langsung cek kunci dan pembahasan.",
  });
}
