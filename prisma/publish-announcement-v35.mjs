import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

function loadEnvIfMissing(key) {
  if (process.env[key]) return process.env[key];
  const envPath = path.join(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return "";
  const lines = fs.readFileSync(envPath, "utf-8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const k = line.slice(0, eq).trim();
    if (k !== key) continue;
    let v = line.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    return v;
  }
  return "";
}

const TITLE =
  "UPDATE v3.5! Peta Kuadran Emas CPNS 2026 (Gaji vs Rasio), +19 Paket SKB HOTS & 19 Modul Kisi-Kisi Baru!";
const BODY =
  "Bandingkan 23 instansi CPNS 2026 sekaligus di Peta 2D Kuadran Emas (/kuadran-emas) lengkap filter jurusan & skema SKB, plus 19 Paket 2 SKB HOTS (+190 soal) & 19 modul materi baru (total 48 paket SKB, 68 modul, 4.140 soal terverifikasi) dan data pelamar BKN 11 Des 2026!";
const BADGE = "UPDATE v3.5";
const CTA_LABEL = "Buka Kuadran Emas 2D";
const CTA_HREF = "/kuadran-emas";

async function sendDiscordReleaseEmbed() {
  const webhookUrl = loadEnvIfMissing("DISCORD_ANNOUNCEMENT_WEBHOOK_URL").trim();
  if (!webhookUrl || !webhookUrl.startsWith("https://discord.com/api/webhooks/")) {
    console.log("DISCORD_SKIPPED: webhook not configured");
    return false;
  }

  const payload = {
    username: "CPNSbisa! Pengumuman",
    embeds: [
      {
        title: "RILIS BESAR v3.5: Peta Kuadran Emas CPNS 2026 + 19 Paket SKB HOTS & 19 Modul Baru!",
        url: "https://cpnsbisa.com/kuadran-emas",
        color: 0x117560,
        description:
          "Halo Pejuang ASN 2026! Menjelang penutupan pendaftaran SSCASN 21 Desember 2026, CPNSbisa! merilis **Update v3.5** untuk bantu kamu memilih instansi secara presisi sekaligus memantapkan latihan SKD & SKB:",
        fields: [
          {
            name: "1. BARU: Peta 2D Kuadran Emas CPNS 2026 (/kuadran-emas)",
            value:
              "Plot seluruh **23 instansi nasional** (rasio pelamar per kuota skala logaritmik `1:2` s.d. `1:100` vs rata-rata & gaji tertinggi) dengan garis median statistik & 4 zona kuadran (**Kuadran Emas**, **Gaji Sultan**, **Peluang Realistis**, **Zona Hardcore**). Bisa filter langsung per **jurusan** (`SMA/SMK`, `S-1 Manajemen`, `Hukum`, `Akuntansi`, `Informatika`, dll.) dan **skema SKB**!",
            inline: false,
          },
          {
            name: "2. Ekspansi +19 Paket 2 SKB HOTS (+190 Soal) & 19 Modul Baru",
            value:
              "Seluruh **24 formasi SKB** kini masing-masing punya **2 paket latihan lengkap** (total **48 paket SKB**, **68 modul kisi-kisi**, dan **4.140 soal terverifikasi**). Seluruh antrean request SKB peserta resmi terpenuhi!",
            inline: false,
          },
          {
            name: "3. Data Pelamar BKN 11 Des 2026 + Passing Grade & Contoh Soal",
            value:
              "Update **1.170.816 pelamar** di 23 instansi, kalkulator & tabel ambang batas 6 jalur di `/passing-grade`, latihan contoh soal gratis tanpa login di `/contoh-soal`, dan perluasan 55 halaman `/peluang-jurusan`.",
            inline: false,
          },
          {
            name: "Akses Langsung (100% Gratis)",
            value:
              "- [Buka Peta Kuadran Emas 2D](https://cpnsbisa.com/kuadran-emas)\n" +
              "- [Latihan 48 Paket SKB HOTS](https://cpnsbisa.com/tryouts/skb)\n" +
              "- [Baca 68 Modul Kisi-Kisi](https://cpnsbisa.com/kisi-kisi)\n" +
              "- [Lihat Changelog Lengkap v3.5](https://cpnsbisa.com/changelog)",
            inline: false,
          },
        ],
        image: {
          url: "https://cpnsbisa.com/kuadran-emas/opengraph-image",
        },
        footer: {
          text: "Pengumuman Resmi cpnsbisa.com • Rilis v3.5 (12 Des 2026)",
        },
        timestamp: new Date().toISOString(),
      },
    ],
  };

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Discord webhook HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }
  console.log("DISCORD_SENT: HTTP", res.status);
  return true;
}

async function main() {
  const sendDiscord = process.argv.includes("--discord");
  const prisma = new PrismaClient();
  try {
    const existing = await prisma.announcement.findFirst({
      where: { title: TITLE },
    });

    await prisma.announcement.updateMany({
      where: {
        isActive: true,
        ...(existing ? { id: { not: existing.id } } : {}),
      },
      data: { isActive: false },
    });

    let saved;
    if (existing) {
      saved = await prisma.announcement.update({
        where: { id: existing.id },
        data: {
          body: BODY,
          badge: BADGE,
          ctaLabel: CTA_LABEL,
          ctaHref: CTA_HREF,
          isActive: true,
        },
      });
      console.log("ANNOUNCEMENT_UPDATED:", saved.id);
    } else {
      saved = await prisma.announcement.create({
        data: {
          title: TITLE,
          body: BODY,
          badge: BADGE,
          ctaLabel: CTA_LABEL,
          ctaHref: CTA_HREF,
          isActive: true,
        },
      });
      console.log("ANNOUNCEMENT_CREATED:", saved.id);
    }

    if (sendDiscord) {
      await sendDiscordReleaseEmbed();
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
