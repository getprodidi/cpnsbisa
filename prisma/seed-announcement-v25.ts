import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const TITLE =
  "BARU di v2.5! Mabar Duel 1v1 Tryout Cepat + Kartu Skor PNG Siap Share!";
const BODY =
  "Tantang teman adu cepat & akurat lewat Link Room Duel 1v1 (5/10/15 soal SKD, TWK, TIU, TKP, atau SKB), pantau progres lawan live, lalu bagikan kartu perbandingan skor PNG (4:5 WA & 9:16 Story)!";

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
        badge: "TRYOUT",
        ctaLabel: "Main Duel 1v1 Sekarang",
        ctaHref: "/duel",
        isActive: true,
      },
    });
    console.log("Updated v2.5 announcement:", existing.id);
  } else {
    const created = await prisma.announcement.create({
      data: {
        title: TITLE,
        body: BODY,
        badge: "TRYOUT",
        ctaLabel: "Main Duel 1v1 Sekarang",
        ctaHref: "/duel",
        isActive: true,
      },
    });
    isNew = true;
    console.log("Created live v2.5 announcement:", created.id);
  }

  const webhookUrl = loadEnvValue("DISCORD_ANNOUNCEMENT_WEBHOOK_URL");
  if ((isNew || process.argv.includes("--force-discord")) && webhookUrl?.startsWith("https://discord.com/api/webhooks/")) {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "CPNSbisa! Pengumuman",
        embeds: [
          {
            title: "⚔️ RILIS v2.5: MABAR DUEL 1V1 + KARTU HASIL PNG RESMI HADIR!",
            description:
              "Bosan latihan sendirian? Sekarang kamu bisa **tantang teman adu cepat & akurat 1 lawan 1** lewat Link Room di **[cpnsbisa.web.id/duel](https://cpnsbisa.web.id/duel)**!\n\n" +
              "**Apa yang baru di Update v2.5:**",
            color: 0xd9fa4d,
            fields: [
              {
                name: "🔗 Buat Room & Share Link ke WA / Discord",
                value:
                  "Pilih mode **Campuran SKD, TWK, TIU, TKP, atau SKB** (`5 / 10 / 15` soal, `3-10` menit). Kedua pemain langsung mendapat soal & urutan yang **100% sama persis** setelah hitung mundur 3 detik!",
                inline: false,
              },
              {
                name: "⚡ Progres Lawan Live + Rematch 1 Klik",
                value:
                  "Lihat bar progres temanmu bergerak secara real-time saat balapan, bandingkan waktu & akurasi di papan hasil, lalu klik **Tantang Ulang (Rematch)** dan bahas soalnya bersama!",
                inline: false,
              },
              {
                name: "🖼️ Bagikan Kartu Skor Duel (PNG 4:5 & Story 9:16)",
                value:
                  "Selesai tanding langsung cetak atau bagikan **Kartu Hasil Duel PNG** berisi perbandingan skor **KAMU vs LAWAN**, selisih poin/kecepatan, dan jejak jawaban tiap soal ke WhatsApp, IG Story, atau channel Discord!",
                inline: false,
              },
              {
                name: "⭐ Kuesioner Review Tryout & Polish Mobile",
                value:
                  "Isi ulasan pasca-tryout langsung dari halaman skor, plus tampilan mobile & countdown jadwal yang makin rapi.",
                inline: false,
              },
            ],
            footer: { text: "CPNSbisa! v2.5 • Lihat detail lengkap di cpnsbisa.web.id/changelog" },
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });
    console.log("Discord v2.5 broadcast HTTP:", res.status);
    if (!res.ok) {
      throw new Error(`Discord webhook failed with HTTP ${res.status}`);
    }
  } else {
    console.log("Discord broadcast skipped (already sent or webhook unset).");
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
