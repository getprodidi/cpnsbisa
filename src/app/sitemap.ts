import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { INSTANSI_SEO_LIST, JURUSAN_SEO_LIST } from "@/lib/seo-catalog";

export const dynamic = "force-dynamic";

const SITE_CONTENT_LASTMOD = new Date("2026-12-12T00:00:00.000Z");
const BKN_DATA_LASTMOD = new Date("2026-12-11T05:30:00.000Z");
const LEGAL_PAGES_LASTMOD = new Date("2026-12-01T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://cpnsbisa.com";

  const materials = await prisma.studyMaterial.findMany({
    where: { isPublished: true },
    select: { slug: true, createdAt: true },
    orderBy: { orderNumber: "asc" },
  });

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/formasi`, lastModified: BKN_DATA_LASTMOD, changeFrequency: "daily", priority: 0.96 },
    { url: `${baseUrl}/instansi`, lastModified: BKN_DATA_LASTMOD, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/formasi-sepi`, lastModified: BKN_DATA_LASTMOD, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/kuadran-emas`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/peluang-jurusan`, lastModified: BKN_DATA_LASTMOD, changeFrequency: "daily", priority: 0.94 },
    { url: `${baseUrl}/statistik-formasi`, lastModified: BKN_DATA_LASTMOD, changeFrequency: "daily", priority: 0.92 },
    { url: `${baseUrl}/banding-formasi`, lastModified: BKN_DATA_LASTMOD, changeFrequency: "daily", priority: 0.88 },
    { url: `${baseUrl}/jadwal`, lastModified: BKN_DATA_LASTMOD, changeFrequency: "daily", priority: 0.92 },
    { url: `${baseUrl}/cek-tms`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/generator-surat`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.94 },
    { url: `${baseUrl}/sanggah-administrasi`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/alat-berkas`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/kartu-target`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/gaji-pns`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/checklist`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.86 },
    { url: `${baseUrl}/tryout-akbar`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "daily", priority: 0.94 },
    { url: `${baseUrl}/diagnostik`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/rencana-belajar`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.86 },
    { url: `${baseUrl}/sprint-tiu`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.88 },
    { url: `${baseUrl}/ruang-belajar`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "daily", priority: 0.82 },
    { url: `${baseUrl}/duel`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "daily", priority: 0.85 },
    { url: `${baseUrl}/simulasi-ranking`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/passing-grade`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.96 },
    { url: `${baseUrl}/contoh-soal`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.96 },
    { url: `${baseUrl}/contoh-soal/twk`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.94 },
    { url: `${baseUrl}/contoh-soal/tiu`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.94 },
    { url: `${baseUrl}/contoh-soal/tkp`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.94 },
    { url: `${baseUrl}/contoh-soal/skb`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/kisi-kisi`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/trik-tiu`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/bedah-tiu`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.94 },
    { url: `${baseUrl}/latihan-matriks`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/leaderboard`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "hourly", priority: 0.82 },
    { url: `${baseUrl}/dukung`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/changelog`, lastModified: SITE_CONTENT_LASTMOD, changeFrequency: "weekly", priority: 0.72 },
    { url: `${baseUrl}/kebijakan-privasi`, lastModified: LEGAL_PAGES_LASTMOD, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/syarat-ketentuan`, lastModified: LEGAL_PAGES_LASTMOD, changeFrequency: "monthly", priority: 0.4 },
  ];

  const instansiRoutes: MetadataRoute.Sitemap = INSTANSI_SEO_LIST.map((inst) => ({
    url: `${baseUrl}/formasi/${inst.slug}`,
    lastModified: BKN_DATA_LASTMOD,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  const jurusanRoutes: MetadataRoute.Sitemap = JURUSAN_SEO_LIST.map((jur) => ({
    url: `${baseUrl}/peluang-jurusan/${jur.slug}`,
    lastModified: BKN_DATA_LASTMOD,
    changeFrequency: "daily",
    priority: 0.88,
  }));

  const materialRoutes: MetadataRoute.Sitemap = materials.map((m) => ({
    url: `${baseUrl}/kisi-kisi/${m.slug}`,
    lastModified: m.createdAt,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...instansiRoutes, ...jurusanRoutes, ...materialRoutes];
}
