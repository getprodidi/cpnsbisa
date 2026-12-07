import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const TITLE =
  "UPDATE v2.9! Seri Video Bedah TIU 12 Episode, Matriks 3x3 Tanpa Batas, Radar Formasi Sepi & Generator Surat SSCASN!";
const BODY =
  "Enam fitur baru resmi live gratis di CPNSbisa!: Seri Video Bedah TIU 12 Episode + mini kuis (/bedah-tiu), Simulator Matriks Figural 3x3 tanpa batas (/latihan-matriks), Radar Formasi Paling Sepi per jurusan (/formasi-sepi), Generator Surat Lamaran & 5 Poin 100% di browser (/generator-surat), Simulator Ranking 40% SKD + 60% SKB (/simulasi-ranking), dan Heatmap Manajemen Waktu CAT per nomor soal!";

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
  const existing = await prisma.announcement.findFirst({ where: { title: TITLE } });
  let isNew = false;

  if (existing) {
    await prisma.announcement.update({
      where: { id: existing.id },
      data: {
        body: BODY,
        badge: "UPDATE",
        ctaLabel: "Lihat Changelog v2.9",
        ctaHref: "/changelog",
        isActive: true,
      },
    });
    console.log("Updated v2.9 announcement:", existing.id);
  } else {
    const created = await prisma.announcement.create({
      data: {
        title: TITLE,
        body: BODY,
        badge: "UPDATE",
        ctaLabel: "Lihat Changelog v2.9",
        ctaHref: "/changelog",
        isActive: true,
      },
    });
    isNew = true;
    console.log("Created live v2.9 announcement:", created.id);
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
              "RILIS v2.9: SERI VIDEO BEDAH TIU 12 EPISODE, MATRIKS 3x3 TANPA BATAS, RADAR FORMASI SEPI & GENERATOR SURAT!",
            description:
              "CPNSbisa! baru saja merilis **v2.9** dengan **6 fitur baru gratis tanpa login/berbayar** untuk mempercepat persiapan SKD, SKB, dan pemberkasan CPNS 2026!\n\n" +
              "**Yang baru di v2.9:**",
            color: 0x117560,
            fields: [
              {
                name: "1. Seri Video Bedah TIU Bareng Mimin (12 Episode)",
                value:
                  "Tonton maraton 12 episode trik 3-5 detik (Aljabar, De Morgan, Pecahan 1/8, Deret 2 Larik, Analitis 5 Kotak, Kubus 3D, Analogi Kalimat, E-J-O-T-Y, Venn HOTS) lengkap dengan rumus cepat & 1 soal uji paham interaktif di **[cpnsbisa.web.id/bedah-tiu](https://cpnsbisa.web.id/bedah-tiu)**.",
                inline: false,
              },
              {
                name: "2. Simulator Matriks Figural 3x3 Tanpa Batas & Heatmap Waktu CAT",
                value:
                  "Latih 6 pola resmi Matriks 3x3 (termasuk XOR Garis & HOTS 2 Aturan) dengan sorotan langkah otomatis di **[cpnsbisa.web.id/latihan-matriks](https://cpnsbisa.web.id/latihan-matriks)**. Di halaman hasil tryout CAT kini juga tersedia **Heatmap Manajemen Waktu per Nomor** untuk melacak 5 soal penguras waktu terbesar.",
                inline: false,
              },
              {
                name: "3. Radar Formasi Sepi, Generator Surat SSCASN & Simulasi Ranking 40/60",
                value:
                  "Cari Top 20 formasi paling longgar per jurusan di **[cpnsbisa.web.id/formasi-sepi](https://cpnsbisa.web.id/formasi-sepi)**, cetak **Surat Lamaran & Pernyataan 5 Poin** (PDF & Word, 100% lokal di browser) di **[cpnsbisa.web.id/generator-surat](https://cpnsbisa.web.id/generator-surat)**, dan hitung skor SKB minimal penyalip pesaing di **[cpnsbisa.web.id/simulasi-ranking](https://cpnsbisa.web.id/simulasi-ranking)**.",
                inline: false,
              },
            ],
            footer: { text: "CPNSbisa! v2.9 • 100% Gratis • cpnsbisa.web.id/changelog" },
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
