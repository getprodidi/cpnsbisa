import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const TITLE =
  "Rilis CPNSbisa v2.0: Alat Kompres Berkas SSCASN, Tryout Akbar Mingguan, Radar Topik & AI Tutor 50/Hari!";
const BODY =
  "Kini tersedia kompres pasfoto 3x4/4x6 (<200KB) & cek PDF SSCASN 100% privat di browser, Tryout Akbar serentak + Kartu Skor 9:16 IG/TikTok, Radar Kelemahan Topik, Board Request Soal SKB + Upvote, Simulasi 3x Formasi SKB, notifikasi Chat Komunitas ON/OFF, dan kuota AI Tutor member naik jadi 50 pertanyaan/hari!";

async function main() {
  const existing = await prisma.announcement.findFirst({
    where: { title: TITLE },
  });

  if (existing) {
    await prisma.announcement.update({
      where: { id: existing.id },
      data: {
        body: BODY,
        badge: "INFO",
        ctaLabel: "Lihat Update v2.0",
        ctaHref: "/changelog",
        isActive: true,
      },
    });
    console.log("Updated existing v2.0 announcement:", existing.id);
  } else {
    const created = await prisma.announcement.create({
      data: {
        title: TITLE,
        body: BODY,
        badge: "INFO",
        ctaLabel: "Lihat Update v2.0",
        ctaHref: "/changelog",
        isActive: true,
      },
    });
    console.log("Created live v2.0 announcement:", created.id);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
