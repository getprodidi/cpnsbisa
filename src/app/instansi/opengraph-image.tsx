import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Panduan & Checklist 23 Instansi CPNS 2026 | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function InstansiDirectoryOpenGraphImage() {
  return renderFeatureOgImage({
    badge: "PANDUAN 23 INSTANSI BKN 2026",
    headlineTop: "Panduan & Checklist",
    headlineAccent: "23 Instansi CPNS 2026",
    description:
      "Bandingkan tren pelamar BKN 8 Des vs 11 Des, skema SKB Full CAT vs tahap menggugurkan, dan checklist berkas anti-TMS per instansi.",
    pills: ["Tren 3 Hari BKN", "SKB Full CAT vs Gugur", "Checklist Anti-TMS"],
    routeLabel: "cpnsbisa.com/instansi",
    highlightLabel: "Pelamar 11 Des",
    highlightValue: "1,17 Juta",
    highlightSub: "631.577 belum submit. Cek instansi & berkas sebelum 21 Desember.",
  });
}
