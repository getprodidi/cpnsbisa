import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";
import { findContohSoalSubtest } from "@/lib/contoh-soal";

export const alt = "Contoh Soal CPNS 2026 & Pembahasan | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function ContohSoalSubtestOpenGraphImage({
  params,
}: {
  params: Promise<{ subtest: string }>;
}) {
  const { subtest } = await params;
  const cfg = findContohSoalSubtest(subtest);

  if (!cfg) {
    return renderFeatureOgImage({
      badge: "CONTOH SOAL CPNS 2026",
      headlineTop: "Contoh Soal CAT",
      headlineAccent: "TWK, TIU, TKP & SKB",
      description:
        "Latihan contoh soal CPNS 2026 lengkap dengan kunci jawaban dan pembahasan interaktif gratis tanpa login.",
      pills: ["Pembahasan Detail", "Kisi-kisi BKN", "Gratis"],
      routeLabel: "cpnsbisa.com/contoh-soal",
      highlightLabel: "Bank Soal",
      highlightValue: "3.000+",
      highlightSub: "Soal terpublikasi siap latihan langsung di browser.",
    });
  }

  return renderFeatureOgImage({
    badge: `CONTOH SOAL ${cfg.code} • CPNS 2026`,
    headlineTop: cfg.ogHeadlineTop,
    headlineAccent: cfg.ogHeadlineAccent,
    description: cfg.metaDescription,
    pills: [cfg.questionCountRule, "Kunci & Pembahasan", "Gratis Tanpa Login"],
    routeLabel: `cpnsbisa.com/contoh-soal/${cfg.slug}`,
    highlightLabel: cfg.ogHighlightLabel,
    highlightValue: cfg.ogHighlightValue,
    highlightSub: `Kerjakan 10 contoh soal ${cfg.code} pilihan secara interaktif langsung di CPNSbisa.`,
  });
}
