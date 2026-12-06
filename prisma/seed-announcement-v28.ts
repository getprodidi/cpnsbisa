import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const TITLE =
  "UPDATE BESAR v2.8! Salinan Resmi KepmenPANRB 674/2026 Lengkap + Tryout HOTS Ekstrem 110 Soal & 7 Fitur Baru!";
const BODY =
  "CPNSbisa! kini 100% selaras dengan salinan resmi 24 halaman KepmenPANRB No. 674/2026 (Tabel & Kalkulator Ambang Batas 6 Kategori termasuk Cum Laude/Diaspora 311-85, Disabilitas/Papua 286-60, Olahragawan Kemenpora, bonus SKB +10% KDKMP/KNMP, opsi durasi 130/120 menit disabilitas sensorik netra), ditambah Tryout Akbar HOTS Ekstrem 110 Soal, Sprint TIU, Tes Diagnostik, Bandingkan Formasi, Gaji PNS, Rencana Belajar, dan Ruang Belajar Bareng!";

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
        ctaLabel: "Lihat Changelog v2.8",
        ctaHref: "/changelog",
        isActive: true,
      },
    });
    console.log("Updated v2.8 announcement:", existing.id);
  } else {
    const created = await prisma.announcement.create({
      data: {
        title: TITLE,
        body: BODY,
        badge: "UPDATE",
        ctaLabel: "Lihat Changelog v2.8",
        ctaHref: "/changelog",
        isActive: true,
      },
    });
    isNew = true;
    console.log("Created live v2.8 announcement:", created.id);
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
            title: "RILIS BESAR v2.8: ATURAN RESMI KEPMENPANRB 674/2026 LENGKAP, TRYOUT HOTS EKSTREM & 7 FITUR BARU!",
            description:
              "CPNSbisa! resmi di-upgrade ke **v2.8** mengikuti naskah lengkap 24 halaman **KepmenPANRB Nomor 674 Tahun 2026** (`jdih.menpan.go.id`), lengkap dengan paket **Tryout Akbar HOTS Ekstrem 110 Soal** dan **7 fitur baru** 100% gratis!\n\n" +
              "**Ringkasan pembaruan v2.8:**",
            color: 0x117560,
            fields: [
              {
                name: "1. Salinan Resmi KepmenPANRB 674/2026 (Lampiran I & II)",
                value:
                  "Tabel resmi & Kalkulator **6 Kategori Ambang Batas** (Umum 65/80/166, Cum Laude & Diaspora 311 & TIU 85, Disabilitas & Putra/Putri Papua 286 & TIU 60, Olahragawan Berprestasi Kemenpora), bonus **+10% maks SKB** SDM KDKMP/KNMP (TPK >= 120), syarat pakai nilai SKD 2024, opsi akomodasi durasi **130 menit SKD / 120 menit SKB** disabilitas sensorik netra, serta peta kisi-kisi terbaru (**Empat Konsensus Kebangsaan**, **Perbandingan Kuantitatif 2-3 data**, **Penalaran Induktif**, **Penalaran Matriks**, **Adaptasi TIK**). Cek di **[cpnsbisa.web.id/kisi-kisi](https://cpnsbisa.web.id/kisi-kisi)**.",
                inline: false,
              },
              {
                name: "2. Tryout Akbar SKD 2026: Edisi HOTS Ekstrem (Full 110 Soal)",
                value:
                  "30 TWK penalaran konstitusi/integritas/bahasa, 35 TIU HOTS lengkap 11 visual SVG & tabel data baru, dan 45 TKP dilema etis modern (AI, UU PDP, SPBE, anti-radikalisme), plus normalisasi bobot TKP 1-5 di seluruh **3.070+ bank soal**. Kerjakan di **[cpnsbisa.web.id/tryouts/skd](https://cpnsbisa.web.id/tryouts/skd)**.",
                inline: false,
              },
              {
                name: "3. 7 Fitur Baru Persiapan CPNS 2026",
                value:
                  "**Sprint TIU 60 Detik** (`/sprint-tiu`), **Tes Diagnostik Cepat** (`/diagnostik`), **Bandingkan Formasi** (`/banding-formasi`), **Simulator Gaji & Tukin PNS** (`/gaji-pns`), **Rencana Belajar** (`/rencana-belajar`), **Ruang Belajar Bareng** (`/ruang-belajar`), dan upgrade **Alat Berkas SSCASN** (`/alat-berkas`). Baca detail lengkap di **[cpnsbisa.web.id/changelog](https://cpnsbisa.web.id/changelog)**.",
                inline: false,
              },
            ],
            footer: { text: "CPNSbisa! v2.8 • 100% Gratis • Acuan Resmi KepmenPANRB 674/2026" },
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
