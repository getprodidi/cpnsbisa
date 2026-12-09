import { OG_SIZE, renderFeatureOgImage } from "@/lib/og-card";
import { queryCasnFormasi } from "@/lib/casn-formasi";
import {
  BKN_PELAMAR_2026_EVENT_ID,
  buildInstansiPelamarSnapshot,
} from "@/lib/bkn-pelamar-2026";
import { findInstansiSeoBySlug } from "@/lib/seo-catalog";

export const alt = "Formasi & Gaji CPNS 2026 | CPNSbisa!";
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

export default async function InstansiOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = findInstansiSeoBySlug(slug);
  if (!entry) {
    return renderFeatureOgImage({
      badge: "DATA RESMI BKN 2026",
      headlineTop: "Formasi CPNS 2026",
      headlineAccent: "23 Instansi Nasional",
      description: "Cek kuota, rentang gaji, jumlah pelamar, dan syarat berkas CPNS 2026 gratis.",
      pills: ["28.683 Formasi", "Data Live BKN", "Tryout Gratis"],
      routeLabel: "cpnsbisa.com/formasi",
      highlightLabel: "Total Kuota 2026",
      highlightValue: "142.954",
      highlightSub: "Kursi CPNS Nasional 2026 dari 23 Kementerian & Lembaga.",
    });
  }

  let totalFormasi = 0;
  let totalKebutuhan = 0;
  let maxSalary: number | null = null;
  try {
    const [byQuota, bySalary] = await Promise.all([
      queryCasnFormasi({
        eventId: BKN_PELAMAR_2026_EVENT_ID,
        instansi: entry.canonicalName,
        page: 1,
        limit: 1,
        sort: "kuota_desc",
      }),
      queryCasnFormasi({
        eventId: BKN_PELAMAR_2026_EVENT_ID,
        instansi: entry.canonicalName,
        page: 1,
        limit: 1,
        sort: "gaji_desc",
      }),
    ]);
    totalFormasi = byQuota.total;
    totalKebutuhan = byQuota.totalKebutuhan;
    maxSalary = bySalary.items[0]?.penghasilanMax ?? null;
  } catch {
    // Graceful fallback
  }

  const snap = buildInstansiPelamarSnapshot(
    entry.canonicalName,
    totalKebutuhan,
    BKN_PELAMAR_2026_EVENT_ID
  );

  const pills = [
    totalFormasi > 0 ? `${fmtId(totalFormasi)} Formasi` : "CASN 2026",
    snap ? `${fmtId(snap.pelamar)} Pelamar` : "Data BKN",
    maxSalary ? `Gaji s.d. ${fmtJuta(maxSalary)}` : "Generator Surat",
  ];

  return renderFeatureOgImage({
    badge: `CPNS 2026 • ${entry.category.toUpperCase()}`,
    headlineTop: "Formasi CPNS 2026",
    headlineAccent: entry.shortName,
    description: `${entry.canonicalName}. Cek rincian jabatan, estimasi gaji, jadwal resmi BKN, dan buat surat lamaran gratis.`,
    pills,
    routeLabel: `cpnsbisa.com/formasi/${entry.slug}`,
    highlightLabel: "Total Kuota Kursi",
    highlightValue: totalKebutuhan > 0 ? fmtId(totalKebutuhan) : "Live BKN",
    highlightSub: snap
      ? `Rasio 1:${snap.pelamarPerKuota} (${fmtId(snap.submit)} sudah submit • Peringkat #${snap.rank}/23).`
      : "Cek kuota, syarat berkas, dan simulasi CAT SKD gratis.",
  });
}
