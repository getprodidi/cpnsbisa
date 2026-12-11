import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const TITLE =
  "BARU! Tryout Akbar SKD 2026 HOTS Ekstrem Seri 3 (Ultra Kompleks - Full 110 Soal) Resmi Dibuka!";
const BODY =
  "Tantangan paling susah di CPNSbisa! sudah live gratis: 110 soal baru Ultra Kompleks berstandar KepmenPANRB 674/2026 (30 TWK konflik norma & ancaman hibrida, 35 TIU silogisme De Morgan, bias statistik, analitis 6-7 variabel, kecukupan data, optimasi tabel & matriks 3x3 SVG, plus 45 TKP dilema etis abu-abu ASN). Berani uji tembus Passing Grade di percobaan pertama?";

function loadEnvValue(key: string): string | undefined {
  const direct = process.env[key]?.trim();
  if (direct) return direct;

  const envPath = path.join(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return undefined;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    if (trimmed.slice(0, eq).trim() === key) {
      return trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    }
  }
  return undefined;
}

async function main() {
  // Deactivate older active announcements so the new Seri 3 announcement leads the banner cleanly
  await prisma.announcement.updateMany({
    where: { isActive: true, title: { not: TITLE } },
    data: { isActive: false },
  });

  const existing = await prisma.announcement.findFirst({ where: { title: TITLE } });
  let isNew = false;

  if (existing) {
    await prisma.announcement.update({
      where: { id: existing.id },
      data: {
        body: BODY,
        badge: "HOTS BARU",
        ctaLabel: "Kerjakan HOTS Seri 3",
        ctaHref: "/tryouts/skd",
        isActive: true,
      },
    });
    console.log("Updated HOTS Seri 3 announcement:", existing.id);
  } else {
    const created = await prisma.announcement.create({
      data: {
        title: TITLE,
        body: BODY,
        badge: "HOTS BARU",
        ctaLabel: "Kerjakan HOTS Seri 3",
        ctaHref: "/tryouts/skd",
        isActive: true,
      },
    });
    isNew = true;
    console.log("Created live HOTS Seri 3 announcement:", created.id);
  }

  const skipDiscord = process.argv.includes("--no-discord");
  const webhookUrl = loadEnvValue("DISCORD_ANNOUNCEMENT_WEBHOOK_URL");
  if (
    !skipDiscord &&
    (isNew || process.argv.includes("--force-discord")) &&
    webhookUrl?.startsWith("https://discord.com/api/webhooks/")
  ) {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "CPNSbisa! Pengumuman",
        embeds: [
          {
            title:
              "TRYOUT AKBAR SKD 2026: EDISI HOTS EKSTREM SERI 3 (ULTRA KOMPLEKS - 110 SOAL) RESMI LIVE!",
            description:
              "Siap diuji soal level paling tinggi menjelang SKD CAT? **HOTS Ekstrem Seri 3** resmi dibuka 100% gratis di **[cpnsbisa.com/tryouts/skd](https://cpnsbisa.com/tryouts/skd)** sesuai kisi-kisi resmi **KepmenPANRB Nomor 674 Tahun 2026**!\n\n" +
              "**Komposisi 110 Soal Ultra Kompleks (100 Menit):**",
            color: 0xd92626,
            fields: [
              {
                name: "30 TWK Penalaran Berlapis (PG 65)",
                value:
                  "Kasus konflik norma UUD 1945 (MK/MA/Perppu), konflik kepentingan & gratifikasi terselubung, ancaman nirmiliter hibrida (siber/disinformasi/TPPU), kedaulatan maritim, dan sintaksis + EYD V tingkat lanjut.",
                inline: false,
              },
              {
                name: "35 TIU Ultra Kompleks + 12 Visual SVG/Tabel (PG 80)",
                value:
                  "Silogisme berantai De Morgan, penalaran induktif bias statistik & base-rate fallacy, analitis 6-7 variabel multi-kendala, deret & matriks bilangan, Kecukupan Data A-E, optimasi tabel & grafik batang, serta Matriks Figural 3x3 SVG (XOR garis & strip).",
                inline: false,
              },
              {
                name: "45 TKP Dilema Etis Abu-Abu ASN BerAKHLAK (PG 166)",
                value:
                  "Seluruh 5 opsi dibuat realistis & sopan untuk menguji ketajaman gradasi skor 1-5: pelayanan inklusif saat krisis sistem, ego sektoral lintas instansi, AI & UU PDP 2022, profesionalisme di bawah tekanan, dan anti-radikalisme.",
                inline: false,
              },
            ],
            footer: { text: "CPNSbisa! v3.3 • 100% Gratis • cpnsbisa.com/tryouts/skd" },
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });
    console.log("Discord webhook sent status:", res.status);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
