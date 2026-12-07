import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Generator Surat Lamaran & Pernyataan 5 Poin SSCASN 2026 | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderFeatureOgImage({
    badge: "100% LOKAL DI BROWSER",
    headlineTop: "Generator Surat Lamaran",
    headlineAccent: "& Pernyataan 5 Poin BKN",
    description:
      "Buat Surat Lamaran CPNS 2026, Pernyataan 5 Poin, dan Tidak Pindah 10 Tahun rapi siap e-Meterai. Data pribadi tidak dikirim ke server.",
    pills: ["PDF A4 Siap Cetak", "Editable Word .doc", "Privasi 100% Lokal"],
    routeLabel: "cpnsbisa.web.id/generator-surat",
    highlightLabel: "Template Resmi",
    highlightValue: "3 Surat",
    highlightSub: "Pratinjau A4 langsung + pre-fill otomatis dari Formasi.",
  });
}
