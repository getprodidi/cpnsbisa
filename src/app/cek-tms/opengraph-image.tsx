import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Cek Risiko TMS 60 Detik: Audit Pra-Submit SSCASN CPNS 2026 | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderFeatureOgImage({
    badge: "AUDIT PRA-SUBMIT SSCASN 2026",
    headlineTop: "Cek Risiko TMS 60 Detik",
    headlineAccent: "Sebelum Klik Akhiri Pendaftaran",
    description:
      "Uji 10 titik rawan TMS CPNS 2026 (prodi, akreditasi tanggal lulus, e-Meterai, format PDF, hingga skema SKB) plus unduh Kartu Siap Submit PNG.",
    pills: ["10 Titik Rawan TMS", "Skor Kesiapan 0-100%", "Kartu Status PNG"],
    routeLabel: "cpnsbisa.com/cek-tms",
    highlightLabel: "Tutup Daftar",
    highlightValue: "21 Des",
    highlightSub: "Periksa ulang dokumen sebelum mengunci Resume SSCASN.",
  });
}
