import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const TITLE =
  "UPDATE BESAR v2.7! Kurikulum Resmi SKD 2026 (KepmenPANRB 674/2026) + 210 Soal Baru Mudah s.d. HOTS!";
const BODY =
  "Seluruh kisi-kisi terbaru 2026 sudah live gratis: Tryout Akbar SKD 2026 Full 110 Soal, Mini Drill TIU Kisi-Kisi Baru 2026 (100 soal: Silogisme 3 Premis/Narasi, Argumen, Penalaran Induktif, Berhitung Setara, Matriks Deret, Kecukupan Data, Tabel Pernyataan Optimal, dan Penalaran Matriks 3x3 SVG), plus Peta Perubahan 2024 vs 2026 & 18 Trik Cepat TIU!";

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
        ctaLabel: "Cek Kisi-Kisi & Soal 2026",
        ctaHref: "/kisi-kisi",
        isActive: true,
      },
    });
    console.log("Updated v2.7 announcement:", existing.id);
  } else {
    const created = await prisma.announcement.create({
      data: {
        title: TITLE,
        body: BODY,
        badge: "UPDATE",
        ctaLabel: "Cek Kisi-Kisi & Soal 2026",
        ctaHref: "/kisi-kisi",
        isActive: true,
      },
    });
    isNew = true;
    console.log("Created live v2.7 announcement:", created.id);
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
            title: "🚀 RILIS BESAR v2.7: KURIKULUM RESMI SKD CPNS 2026 (KEPMENPANRB 674/2026) SUDAH LIVE!",
            description:
              "CPNSbisa! kini **100% sudah di-upgrade** mengikuti kisi-kisi resmi terbaru **SKD CPNS 2026 (KepmenPANRB No. 674 Tahun 2026)** lengkap dengan **+210 soal baru orisinal** bertingkat dari level **Mudah sampai HOTS Ekstrem**, gratis tanpa paywall!\n\n" +
              "**Apa saja yang baru di Update v2.7:**",
            color: 0x5eead4,
            fields: [
              {
                name: "🏆 Tryout Akbar SKD CPNS 2026 (Full 110 Soal / 100 Menit)",
                value:
                  "Simulasi penuh CAT BKN tanpa soal lama Analogi/Ketidaksamaan: **TWK 30 soal** (Empat Konsensus Negara & Bahasa Indonesia), **TIU 35 soal** kurikulum 2026, dan **TKP 45 soal** (termasuk Adaptasi Perkembangan TIK modern: SPBE, AI birokrasi, keamanan data).",
                inline: false,
              },
              {
                name: "⚡ Mini Drill TIU Kisi-Kisi Baru 2026 (100 Soal Progresif)",
                value:
                  "Kupas tuntas **8 materi baru TIU 2026** (Mudah -> Sedang -> Sulit -> HOTS Ekstrem): Silogisme 3 Premis & Narasi, Memperkuat/Memperlemah Argumen, Penalaran Induktif, Perkalian/Pembagian Setara, Matriks Deret & Pola Tabel, Kecukupan Data, Tabel Pernyataan Kombinasi Optimal, dan Figural Penalaran Matriks 3x3 SVG!",
                inline: false,
              },
              {
                name: "📚 Peta Perubahan 2024 vs 2026, 4 Modul Baru & 18 Trik Cepat TIU",
                value:
                  "Cek tabel perbandingan lengkap di **[cpnsbisa.web.id/kisi-kisi](https://cpnsbisa.web.id/kisi-kisi)**, pelajari **18 Trik Cepat TIU** di **[cpnsbisa.web.id/trik-tiu](https://cpnsbisa.web.id/trik-tiu)**, +10 Flashcard 2026, serta Mimin AI yang sudah paham penuh kisi-kisi 2026.",
                inline: false,
              },
            ],
            footer: { text: "CPNSbisa! v2.7 • Gratis 100% Sesuai KepmenPANRB 674/2026" },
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
