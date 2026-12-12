import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";
import { CHANGELOG_RELEASES } from "@/lib/changelog-data";

export const alt = "Changelog & Pembaruan Fitur CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function ChangelogOpenGraphImage() {
  const latest = CHANGELOG_RELEASES[0];
  return renderFeatureOgImage({
    badge: `CHANGELOG • ${latest?.version ?? "v3.5"}`,
    headlineTop: "Riwayat Pembaruan",
    headlineAccent: "Fitur CPNSbisa! 2026",
    description:
      latest?.shortTitle ??
      "Rilis fitur baru, paket tryout HOTS SKD & SKB, alat berkas anti-TMS, dan optimasi performa platform belajar CPNS gratis.",
    pills: [`${CHANGELOG_RELEASES.length} Rilis Aktif`, "4.140+ Soal CAT", "100% Gratis"],
    routeLabel: "cpnsbisa.com/changelog",
    highlightLabel: "Versi Terbaru",
    highlightValue: latest?.version ?? "v3.5",
    highlightSub: "Terus diperbarui mengikuti regulasi & data resmi BKN 2026.",
  });
}
