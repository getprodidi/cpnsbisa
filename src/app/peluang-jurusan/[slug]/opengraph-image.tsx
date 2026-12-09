import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";
import { getCasnMajorOpportunity } from "@/lib/casn-formasi";
import { findJurusanSeoBySlug } from "@/lib/seo-catalog";

export const alt = "Peluang Formasi CPNS 2026 per Jurusan | CPNSbisa!";
export const size = OG_SIZE;
export const contentType = "image/png";

function fmtId(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

function fmtJuta(n: number | null | undefined): string {
  if (!n || n <= 0) return "Sesuai BKN";
  const jt = Math.round((n / 1_000_000) * 10) / 10;
  return `Rp${String(jt).replace(".", ",")} jt`;
}

export default async function JurusanOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = findJurusanSeoBySlug(slug);
  if (!entry) {
    return renderFeatureOgImage({
      badge: "PELUANG JURUSAN 2026",
      headlineTop: "Cek Peluang Jurusan",
      headlineAccent: "CPNS & CASN 2026",
      description: "Lihat jumlah formasi terbuka, kuota kursi, dan gaji tertinggi sesuai jurusanmu.",
      pills: ["Data Live BKN", "23 Instansi", "Gratis"],
      routeLabel: "cpnsbisa.com/peluang-jurusan",
      highlightLabel: "Basis Data BKN",
      highlightValue: "28.683",
      highlightSub: "Formasi resmi terpantau kuota & estimasi penghasilan.",
    });
  }

  const data = await getCasnMajorOpportunity(entry.query).catch(() => null);
  const totalKuota = data?.totalKebutuhan ?? 0;
  const totalFormasi = data?.totalFormasi ?? 0;
  const instCount = data?.instansiCount ?? 0;
  const maxGaji = data?.highestSalaryMax ?? null;
  const topInst = data?.topInstansi?.[0]?.name ?? "";

  const pills = [
    totalFormasi > 0 ? `${fmtId(totalFormasi)} Formasi` : "CPNS 2026",
    instCount > 0 ? `${instCount} Instansi` : "Data BKN",
    maxGaji ? `Gaji s.d. ${fmtJuta(maxGaji)}` : "Radar Sepi",
  ];

  return renderFeatureOgImage({
    badge: `PELUANG JURUSAN • ${entry.category.toUpperCase()}`,
    headlineTop: "Formasi CPNS 2026",
    headlineAccent: entry.displayName,
    description:
      topInst
        ? `Kuota terbesar dibuka di ${topInst} dan ${Math.max(0, instCount - 1)} instansi lainnya. Cek rincian jabatan & formasi tersepi.`
        : `Cek daftar instansi pembuka, kuota kursi, dan estimasi gaji tertinggi untuk lulusan ${entry.displayName}.`,
    pills,
    routeLabel: `cpnsbisa.com/peluang-jurusan/${entry.slug}`,
    highlightLabel: "Total Kuota 2026",
    highlightValue: totalKuota > 0 ? fmtId(totalKuota) : "Live BKN",
    highlightSub:
      maxGaji
        ? `Estimasi penghasilan tertinggi mencapai ${fmtJuta(maxGaji)}/bulan.`
        : "Data live langsung dari API Rekrutmen BKN 2026.",
  });
}
