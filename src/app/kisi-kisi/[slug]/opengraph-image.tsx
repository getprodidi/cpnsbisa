import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";
import { prisma } from "@/lib/prisma";
import { trimMetaText } from "@/lib/seo-meta";

export const alt = "Kisi-Kisi & Rangkuman Materi CPNS 2026 | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function KisiKisiOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const material = await prisma.studyMaterial
    .findUnique({
      where: { slug },
      include: { topic: { include: { subtest: true } } },
    })
    .catch(() => null);

  if (!material || !material.isPublished) {
    return renderFeatureOgImage({
      badge: "KISI-KISI CPNS 2026",
      headlineTop: "Rangkuman Materi",
      headlineAccent: "SKD & SKB CPNS 2026",
      description:
        "Pelajari modul kisi-kisi resmi TWK, TIU, TKP, dan SKB sesuai KepmenPANRB 674/2026 lengkap dengan latihan CAT gratis.",
      pills: ["TWK, TIU, TKP", "KepmenPANRB 674/2026", "Gratis"],
      routeLabel: "cpnsbisa.com/kisi-kisi",
      highlightLabel: "Bank Materi",
      highlightValue: "48 Modul",
      highlightSub: "Rangkuman ringkas & terstruktur siap ujian CAT BKN.",
    });
  }

  const subtestCode = material.topic.subtest.code;
  const topicName = trimMetaText(material.topic.name, 28);
  const titleAccent = trimMetaText(material.title, 38);
  const summary = trimMetaText(material.summary, 132);
  const readMin = Math.max(1, material.estimatedReadMin || 4);

  return renderFeatureOgImage({
    badge: `KISI-KISI ${subtestCode} • CPNS 2026`,
    headlineTop: topicName,
    headlineAccent: titleAccent,
    description: summary,
    pills: [subtestCode, `${readMin} Menit Baca`, "KepmenPANRB 674/2026"],
    routeLabel: `cpnsbisa.com/kisi-kisi/${material.slug}`,
    highlightLabel: "Subtes Resmi",
    highlightValue: subtestCode,
    highlightSub: `Rangkuman terstruktur & siap latihan simulasi CAT ${subtestCode} gratis.`,
  });
}
