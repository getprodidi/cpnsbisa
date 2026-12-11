// CLI runner for opt-in Resend retention email digests
// Usage:
//   npx tsx scripts/send-retention-digest.ts --campaign=weekly-tryout --dry-run
//   npx tsx scripts/send-retention-digest.ts --campaign=h3-deadline --send --limit=30
//   npx tsx scripts/send-retention-digest.ts --campaign=first-tryout-nudge --send --limit=30

import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import {
  buildDigestUnsubscribeUrl,
  buildRetentionEmail,
  sendResendRetentionEmail,
  type RetentionCampaignId,
} from "../src/lib/retention-email";

function hydrateEnvFromDotenv() {
  const envPath = path.join(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[k]) process.env[k] = v;
  }
}

hydrateEnvFromDotenv();

const prisma = new PrismaClient();

async function main() {
  const args = process.argv.slice(2);
  const campaignArg = args.find((a) => a.startsWith("--campaign="))?.split("=")[1] || "weekly-tryout";
  const limitArg = Number(args.find((a) => a.startsWith("--limit="))?.split("=")[1] || 30);
  const doSend = args.includes("--send");

  const valid = new Set<RetentionCampaignId>([
    "h3-deadline",
    "weekly-tryout",
    "first-tryout-nudge",
  ]);
  if (!valid.has(campaignArg as RetentionCampaignId)) {
    throw new Error(`Campaign tidak dikenal: ${campaignArg}`);
  }
  const campaign = campaignArg as RetentionCampaignId;
  const limit = Math.min(100, Math.max(1, limitArg || 30));
  const cooldownCutoff = new Date(Date.now() - 72 * 60 * 60 * 1000);

  const users = await prisma.user.findMany({
    where: {
      emailDigestEnabled: true,
      emailVerifiedAt: { not: null },
      OR: [{ emailDigestLastSentAt: null }, { emailDigestLastSentAt: { lt: cooldownCutoff } }],
      ...(campaign === "first-tryout-nudge"
        ? { attempts: { none: { status: "SUBMITTED" } } }
        : {}),
    },
    select: {
      id: true,
      name: true,
      email: true,
      targetInstansi: true,
      _count: {
        select: { attempts: { where: { status: "SUBMITTED" } } },
      },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  console.log(
    JSON.stringify(
      {
        mode: doSend ? "SEND" : "DRY_RUN",
        campaign,
        eligibleCount: users.length,
        resendConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
      },
      null,
      2
    )
  );

  if (!doSend) {
    if (users[0]) {
      const sample = buildRetentionEmail({
        campaign,
        userId: users[0].id,
        name: users[0].name,
        targetInstansi: users[0].targetInstansi,
        submittedAttempts: users[0]._count.attempts,
      });
      console.log("Sample subject:", sample.subject);
    }
    return;
  }

  let sent = 0;
  let failed = 0;
  for (const u of users) {
    const draft = buildRetentionEmail({
      campaign,
      userId: u.id,
      name: u.name,
      targetInstansi: u.targetInstansi,
      submittedAttempts: u._count.attempts,
    });
    const res = await sendResendRetentionEmail({
      to: u.email,
      draft,
      unsubscribeUrl: buildDigestUnsubscribeUrl(u.id),
    });
    if (res.ok) {
      sent += 1;
      await prisma.user.update({
        where: { id: u.id },
        data: { emailDigestLastSentAt: new Date() },
      });
    } else {
      failed += 1;
      console.error(`Failed for ${u.email}: HTTP ${res.status} ${res.detail || ""}`);
    }
    // Gentle 250ms spacing to stay well within Resend rate limits
    await new Promise((r) => setTimeout(r, 250));
  }

  console.log(`Selesai kirim digest (${campaign}): sent=${sent}, failed=${failed}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
