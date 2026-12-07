import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Seri Video Bedah TIU Bareng Mimin (12 Episode) | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderFeatureOgImage({
    badge: "SERI VIDEO 9:16 • GRATIS",
    headlineTop: "Bedah TIU Bareng Mimin",
    headlineAccent: "12 Episode Trik 3-5 Detik",
    description:
      "Maraton trik cepat Numerik, Verbal, dan Figural CAT BKN lengkap dengan catatan rumus 3 langkah & mini kuis asli per episode.",
    pills: ["Aljabar & Pecahan 1/8", "Analitis 5 Kotak", "E-J-O-T-Y & Venn"],
    routeLabel: "cpnsbisa.web.id/bedah-tiu",
    highlightLabel: "Seri Lengkap",
    highlightValue: "12 Eps",
    highlightSub: "Video HD cepat + 1 soal uji paham langsung di tiap episode.",
  });
}
