import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function loadDotEnv() {
  const envPath = path.join(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function getWibDateInfo() {
  const now = new Date();
  const wibMs = now.getTime() + 7 * 60 * 60 * 1000;
  const wib = new Date(wibMs);
  const yyyy = wib.getUTCFullYear();
  const mm = String(wib.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(wib.getUTCDate()).padStart(2, "0");
  const dayOfWeek = wib.getUTCDay(); // 0 = Sunday, 1 = Mon ... 6 = Sat
  const label = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
  return { dateWib: `${yyyy}-${mm}-${dd}`, dayOfWeek, label };
}

async function notifyDiscord({ pkg, totalQuestions, totalPackages, remainingDays, dateLabel }) {
  const webhookUrl = process.env.DISCORD_ANNOUNCEMENT_WEBHOOK_URL;
  if (!webhookUrl) {
    console.log("Discord webhook URL not configured; skipping notification.");
    return;
  }

  const isSundayFull = pkg.type === "SKD";
  const tabHint =
    pkg.category === "SKD"
      ? "skd"
      : pkg.category === "TWK"
        ? "twk"
        : pkg.category === "TIU"
          ? "tiu"
          : pkg.category === "TKP"
            ? "tkp"
            : "all";

  const embed = {
    title: isSundayFull
      ? `🏆 Drop Mingguan Tryout Akbar: ${pkg.title}`
      : `🔥 Drop Bank Soal Harian (+${pkg.questions.length} Soal Baru Live!)`,
    description:
      `**${pkg.title}** baru saja dirilis otomatis untuk latihan hari ini (${dateLabel})!\n\n` +
      `${pkg.description}\n\n` +
      `👉 Kerjakan gratis sekarang: https://cpnsbisa.web.id/tryouts/skd?tab=${tabHint}`,
    color: isSundayFull ? 0xd9fa4d : 0x1d5ce5,
    fields: [
      {
        name: "📦 Paket Baru",
        value: `${pkg.questions.length} soal • Durasi ${pkg.durationMinutes} menit`,
        inline: true,
      },
      {
        name: "📚 Total Bank Soal Web",
        value: `${totalQuestions.toLocaleString("id-ID")} soal (${totalPackages} paket)`,
        inline: true,
      },
      {
        name: "📅 Jadwal Update Berikutnya",
        value: remainingDays > 0 ? `Besok 07.00 WIB (sisa antrean ${remainingDays} hari)` : "Batch antrean selesai",
        inline: false,
      },
    ],
    footer: { text: "CPNSbisa! • Update Otomatis Harian 07.00 WIB" },
    timestamp: new Date().toISOString(),
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "CPNSbisa! Daily Drop",
        embeds: [embed],
      }),
      signal: AbortSignal.timeout(12000),
    });
    console.log("Discord announcement webhook status:", res.status);
  } catch (err) {
    console.error("Discord webhook failed (non-fatal):", err?.message || err);
  }
}

function backupDatabaseRolling7Days(dateWib) {
  try {
    const dbCandidates = [
      path.join(process.cwd(), "prisma", "prod.db"),
      path.join(process.cwd(), "prisma", "dev.db"),
    ];
    const srcDb = dbCandidates.find((p) => fs.existsSync(p));
    if (!srcDb) return;

    const backupDir = fs.existsSync("/home/admin")
      ? "/home/admin/backups"
      : path.join(process.cwd(), "data", "backups");
    fs.mkdirSync(backupDir, { recursive: true });

    const dest = path.join(backupDir, `cpnsbisa-${dateWib}.db`);
    fs.copyFileSync(srcDb, dest);
    try {
      fs.chmodSync(dest, 0o600);
    } catch {
      // ignore chmod on Windows
    }

    // Keep only the 7 newest daily backups
    const files = fs
      .readdirSync(backupDir)
      .filter((f) => /^cpnsbisa-\d{4}-\d{2}-\d{2}\.db$/.test(f))
      .sort();
    while (files.length > 7) {
      const oldest = files.shift();
      if (oldest) fs.unlinkSync(path.join(backupDir, oldest));
    }
    console.log(`DB backup saved: ${dest} (rolling ${files.length}/7)`);
  } catch (err) {
    console.error("DB backup warning (non-fatal):", err?.message || err);
  }
}

async function main() {
  loadDotEnv();
  const args = new Set(process.argv.slice(2));
  const dryRun = args.has("--dry-run");
  const force = args.has("--force");
  const backupOnly = args.has("--backup-only");

  const { dateWib, dayOfWeek, label } = getWibDateInfo();

  if (backupOnly) {
    backupDatabaseRolling7Days(dateWib);
    return;
  }

  const queuePath = path.join(process.cwd(), "data", "daily_drop_queue.json");
  const logPath = path.join(process.cwd(), "data", "daily_drop_log.json");

  if (!fs.existsSync(queuePath)) {
    console.error("Queue file not found:", queuePath);
    process.exit(1);
  }

  const queue = JSON.parse(fs.readFileSync(queuePath, "utf8"));
  const log = fs.existsSync(logPath) ? JSON.parse(fs.readFileSync(logPath, "utf8")) : [];

  if (!dryRun) {
    backupDatabaseRolling7Days(dateWib);
  }

  if (!force && !dryRun && log.some((entry) => entry.dateWib === dateWib)) {
    console.log(`Already dropped today (${dateWib} WIB). Skipping.`);
    return;
  }

  const existingPkgs = await prisma.examPackage.findMany({ select: { slug: true } });
  const existingSlugs = new Set(existingPkgs.map((p) => p.slug));

  const sundayPending = (queue.sundayFullQueue || []).filter((p) => !existingSlugs.has(p.slug));
  const weekdayPending = (queue.weekdayDrillQueue || []).filter((p) => !existingSlugs.has(p.slug));

  const isSunday = dayOfWeek === 0;
  let chosen = null;
  if (isSunday) {
    chosen = sundayPending[0] || weekdayPending[0] || null;
  } else {
    chosen = weekdayPending[0] || sundayPending[0] || null;
  }

  if (!chosen) {
    console.log("All daily drop packages have already been released!");
    return;
  }

  const remainingAfter = sundayPending.length + weekdayPending.length - 1;
  console.log(
    `[${dryRun ? "DRY-RUN" : "DROP"}] Date WIB=${dateWib} (${isSunday ? "Sunday" : "Weekday"}) -> ${chosen.slug} (${chosen.questions.length} soal) | Remaining after: ${remainingAfter} days`
  );

  if (dryRun) {
    console.log("Title:", chosen.title);
    console.log("Pending counts -> Sunday Full:", sundayPending.length, "| Weekday 100-soal:", weekdayPending.length);
    return;
  }

  const topics = await prisma.topic.findMany();
  const topicBySlug = new Map(topics.map((t) => [t.slug, t.id]));

  await prisma.$transaction(async (tx) => {
    const created = await tx.examPackage.create({
      data: {
        slug: chosen.slug,
        title: chosen.title,
        type: chosen.type,
        description: chosen.description,
        durationMinutes: chosen.durationMinutes,
        passingGradeJson: chosen.passingGradeJson,
        isPublished: true,
      },
    });

    for (let i = 0; i < chosen.questions.length; i++) {
      const q = chosen.questions[i];
      const topicId = topicBySlug.get(q.topicSlug);
      if (!topicId) throw new Error(`Unknown topicSlug: ${q.topicSlug}`);
      await tx.question.create({
        data: {
          packageId: created.id,
          topicId,
          orderNumber: i + 1,
          content: q.content,
          explanation: q.explanation,
          sourceNote: q.source || "Bank Soal SKD CPNS 2026 (Daily Drop)",
          options: {
            create: q.options.map((o) => ({
              label: o.label,
              content: o.content,
              scoreWeight: o.scoreWeight,
            })),
          },
        },
      });
    }
  });

  const [totalQuestions, totalPackages] = await Promise.all([
    prisma.question.count(),
    prisma.examPackage.count(),
  ]);

  log.push({
    dateWib,
    slug: chosen.slug,
    title: chosen.title,
    category: chosen.category,
    questionCount: chosen.questions.length,
    totalQuestionsAfter: totalQuestions,
    droppedAt: new Date().toISOString(),
  });
  fs.writeFileSync(logPath, JSON.stringify(log, null, 2), "utf8");

  console.log(`SUCCESS: Released ${chosen.slug} (+${chosen.questions.length} soal). Total DB now: ${totalQuestions} soal (${totalPackages} paket).`);

  await notifyDiscord({
    pkg: chosen,
    totalQuestions,
    totalPackages,
    remainingDays: remainingAfter,
    dateLabel: label,
  });
}

main()
  .catch((err) => {
    console.error("Daily drop error:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
