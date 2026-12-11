import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { INSTANSI_SEO_LIST, JURUSAN_SEO_LIST } from "@/lib/seo-catalog";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://cpnsbisa.com";
  const now = new Date();

  const materials = await prisma.studyMaterial.findMany({
    where: { isPublished: true },
    select: { slug: true, createdAt: true },
    orderBy: { orderNumber: "asc" },
  });

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/formasi`, lastModified: now, changeFrequency: "daily", priority: 0.96 },
    { url: `${baseUrl}/formasi-sepi`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/peluang-jurusan`, lastModified: now, changeFrequency: "daily", priority: 0.94 },
    { url: `${baseUrl}/statistik-formasi`, lastModified: now, changeFrequency: "daily", priority: 0.92 },
    { url: `${baseUrl}/banding-formasi`, lastModified: now, changeFrequency: "daily", priority: 0.88 },
    { url: `${baseUrl}/jadwal`, lastModified: now, changeFrequency: "daily", priority: 0.92 },
    { url: `${baseUrl}/cek-tms`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/generator-surat`, lastModified: now, changeFrequency: "weekly", priority: 0.94 },
    { url: `${baseUrl}/sanggah-administrasi`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/alat-berkas`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/kartu-target`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/gaji-pns`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/checklist`, lastModified: now, changeFrequency: "weekly", priority: 0.86 },
    { url: `${baseUrl}/tryout-akbar`, lastModified: now, changeFrequency: "daily", priority: 0.94 },
    { url: `${baseUrl}/diagnostik`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/rencana-belajar`, lastModified: now, changeFrequency: "weekly", priority: 0.86 },
    { url: `${baseUrl}/sprint-tiu`, lastModified: now, changeFrequency: "weekly", priority: 0.88 },
    { url: `${baseUrl}/ruang-belajar`, lastModified: now, changeFrequency: "daily", priority: 0.82 },
    { url: `${baseUrl}/duel`, lastModified: now, changeFrequency: "daily", priority: 0.88 },
    { url: `${baseUrl}/calculator`, lastModified: now, changeFrequency: "weekly", priority: 0.86 },
    { url: `${baseUrl}/simulasi-ranking`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/kisi-kisi`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/trik-tiu`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/bedah-tiu`, lastModified: now, changeFrequency: "weekly", priority: 0.94 },
    { url: `${baseUrl}/latihan-matriks`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/leaderboard`, lastModified: now, changeFrequency: "hourly", priority: 0.8 },
    { url: `${baseUrl}/changelog`, lastModified: now, changeFrequency: "weekly", priority: 0.72 },
    { url: `${baseUrl}/kebijakan-privasi`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/syarat-ketentuan`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];

  const instansiRoutes: MetadataRoute.Sitemap = INSTANSI_SEO_LIST.map((inst) => ({
    url: `${baseUrl}/formasi/${inst.slug}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  const jurusanRoutes: MetadataRoute.Sitemap = JURUSAN_SEO_LIST.map((jur) => ({
    url: `${baseUrl}/peluang-jurusan/${jur.slug}`,
    lastModified: now,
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
