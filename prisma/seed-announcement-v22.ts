import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const TITLE =
  "BARU! Mode Ujian Ketat BKN (On-Cam Lokal + Anti Pindah Tab 3x + Kertas Buram Digital)!";
const BODY =
  "Uji mental CAT BKN asli di Tryout SKD & Tryout Akbar! Tersedia Mode Ujian Ketat (maks 3x/minggu, kamera 100% lokal tidak direkam, wajib Fullscreen, 3x pindah tab otomatis kumpul) untuk raih badge 🛡️ Terverifikasi di Leaderboard & Kartu Skor 9:16!";

async function main() {
  const existing = await prisma.announcement.findFirst({ where: { title: TITLE } });
  let isNew = false;

  if (existing) {
    await prisma.announcement.update({
      where: { id: existing.id },
      data: {
        body: BODY,
        badge: "TRYOUT",
        ctaLabel: "Coba Mode Ketat Sekarang",
        ctaHref: "/tryout-akbar",
        isActive: true,
      },
    });
    console.log("Updated v2.2 announcement:", existing.id);
  } else {
    const created = await prisma.announcement.create({
      data: {
        title: TITLE,
        body: BODY,
        badge: "TRYOUT",
        ctaLabel: "Coba Mode Ketat Sekarang",
        ctaHref: "/tryout-akbar",
        isActive: true,
      },
    });
    isNew = true;
    console.log("Created live v2.2 announcement:", created.id);
  }

  // Also broadcast rich launch embed to Discord #📢-pengumuman-cpnsbisa if webhook is configured (on VPS)
  const webhookUrl = process.env.DISCORD_ANNOUNCEMENT_WEBHOOK_URL?.trim();
  if (isNew && webhookUrl && webhookUrl.startsWith("https://discord.com/api/webhooks/")) {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "CPNSbisa! Pengumuman",
        embeds: [
          {
            title: "🛡️ RILIS v2.2: MODE UJIAN KETAT BKN RESMI HADIR!",
            description:
              "Berani uji skor murni tanpa nyontek seperti di ruang CAT BKN sungguhan? Sekarang kamu bisa pilih **🛡️ Mode Ketat BKN** di Tryout SKD & Tryout Akbar **[cpnsbisa.web.id](https://cpnsbisa.web.id/tryout-akbar)**!\n\n" +
              "**Aturan & Fitur Mode Ujian Ketat BKN:**",
            color: 0xd9fa4d,
            fields: [
              {
                name: "📷 On-Cam 100% Lokal & Privat",
                value:
                  "Wajib nyalakan kamera sebagai pengawas mandiri. **Tidak ada video/foto yang direkam atau dikirim ke server** (100% jalan di browsermu).",
                inline: false,
              },
              {
                name: "🚫 Anti Pindah Tab & Fullscreen Lock (3 Nyawa)",
                value:
                  "Pindah tab browser, keluar layar penuh, atau menutup kamera tercatat sebagai pelanggaran. **Pelanggaran 3/3 = ujian otomatis dikumpulkan!**",
                inline: false,
              },
              {
                name: "📝 Kertas Buram Digital + Kuota 3x/Minggu",
                value:
                  "Tersedia papan coretan digital untuk hitungan TIU/Silogisme. Kuota Mode Ketat dibatasi **3 percobaan per minggu** (reset Senin 00.00 WIB) biar klasemen tetap bergengsi!",
                inline: false,
              },
              {
                name: "🏆 Badge Terverifikasi di Leaderboard & Kartu Skor 9:16",
                value:
                  "Selesaikan dengan **0 pelanggaran** untuk masuk Tab **🛡️ Khusus Mode Ketat** di Leaderboard & cetak stempel Terverifikasi di Kartu Skor Story 9:16! Jangan lupa pamerkan hasilnya di <#1577947438449168506>!",
                inline: false,
              },
            ],
            footer: { text: "CPNSbisa! v2.2 • Cek detail di cpnsbisa.web.id/changelog" },
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });
    console.log("Discord v2.2 broadcast HTTP:", res.status);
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
