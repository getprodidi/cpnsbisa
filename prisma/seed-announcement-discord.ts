import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const TITLE =
  "Resmi Dibuka! Server Discord CPNSbisa! Community 2026 + Bot Soal Interaktif 24/7";
const BODY =
  "Gabung belajar bareng di server Discord resmi CPNSbisa! Ada voice room belajar fokus, channel bahas TWK/TIU Figural/TKP/SKB, tanya berkas Anti-TMS, plus CPNSBisaBOT 24/7 (/soal tombol A-E, /cari-formasi 2026, /pg, /jadwal & soal pemanasan otomatis tiap 07.00 WIB)!";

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
        ctaLabel: "Gabung Discord Gratis",
        ctaHref: "https://discord.gg/eQbHjGKwhn",
        isActive: true,
      },
    });
    console.log("Updated existing Discord announcement:", existing.id);
  } else {
    const created = await prisma.announcement.create({
      data: {
        title: TITLE,
        body: BODY,
        badge: "INFO",
        ctaLabel: "Gabung Discord Gratis",
        ctaHref: "https://discord.gg/eQbHjGKwhn",
        isActive: true,
      },
    });
    console.log("Created live Discord announcement:", created.id);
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
