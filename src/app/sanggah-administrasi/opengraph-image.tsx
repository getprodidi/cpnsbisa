import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";

export const alt = "Cek Kelayakan & Generator Kalimat Sanggah Administrasi TMS CPNS 2026 | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderFeatureOgImage({
    badge: "MASA SANGGAH 9-11 JAN 2027",
    headlineTop: "Generator Kalimat Sanggah",
    headlineAccent: "Administrasi TMS CPNS 2026",
    description:
      "Cek apakah alasan TMS dari verifikator layak disanggah dan susun kalimat sanggah baku, sopan, serta terukur langsung di browser.",
    pills: ["Cek Layak Sanggah", "7 Kasus TMS Umum", "100% Lokal di Browser"],
    routeLabel: "cpnsbisa.com/sanggah-administrasi",
    highlightLabel: "Jadwal BKN",
    highlightValue: "9-11 Jan",
    highlightSub: "Sanggah hanya 1 kali dalam 3 hari di portal SSCASN.",
  });
}
