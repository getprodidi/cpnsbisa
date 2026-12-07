import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Radar Formasi Paling Sepi CPNS 2026 per Jurusan | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderFeatureOgImage({
    badge: "DATA RESMI BKN 2026",
    headlineTop: "Radar Formasi Paling Sepi",
    headlineAccent: "& Peluang Tertinggi",
    description:
      "Ketik jurusan kuliahmu untuk urutkan otomatis Top 20 formasi CPNS 2026 paling longgar berdasarkan rasio pelamar BKN dan kuota kursi.",
    pills: ["Filter Jurusan", "Umum & Cum Laude", "1 Klik Buat Surat"],
    routeLabel: "cpnsbisa.web.id/formasi-sepi",
    highlightLabel: "Basis Data BKN",
    highlightValue: "21.429",
    highlightSub: "Formasi resmi terpantau rasio pelamar & estimasi gaji.",
  });
}
