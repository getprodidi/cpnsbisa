import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  buildDigestUnsubscribeUrl,
  buildRetentionEmail,
  sendResendRetentionEmail,
  type RetentionCampaignId,
} from "@/lib/retention-email";

const VALID_CAMPAIGNS = new Set<RetentionCampaignId>([
  "h3-deadline",
  "weekly-tryout",
  "first-tryout-nudge",
]);

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Khusus admin." }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin:retention-email:post:${user.id}`,
    limit: 10,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan pengiriman digest. Tunggu beberapa menit." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = (await req.json().catch(() => ({}))) as {
      campaign?: string;
      dryRun?: boolean;
      limit?: number;
    };
    const campaign = (body.campaign || "weekly-tryout") as RetentionCampaignId;
    if (!VALID_CAMPAIGNS.has(campaign)) {
      return NextResponse.json({ error: "Campaign tidak valid." }, { status: 400 });
    }
    const dryRun = body.dryRun !== false;
    const limit = Math.min(50, Math.max(1, Number(body.limit) || 25));
    const cooldownCutoff = new Date(Date.now() - 72 * 60 * 60 * 1000);

    const candidates = await prisma.user.findMany({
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
          select: {
            attempts: { where: { status: "SUBMITTED" } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    });

    if (dryRun) {
      const sample = candidates[0]
        ? buildRetentionEmail({
            campaign,
            userId: candidates[0].id,
            name: candidates[0].name,
            targetInstansi: candidates[0].targetInstansi,
            submittedAttempts: candidates[0]._count.attempts,
          })
        : null;
      return NextResponse.json({
        dryRun: true,
        campaign,
        eligibleCount: candidates.length,
        sampleSubject: sample?.subject ?? null,
      });
    }

    let sent = 0;
    let failed = 0;
    for (const target of candidates) {
      const draft = buildRetentionEmail({
        campaign,
        userId: target.id,
        name: target.name,
        targetInstansi: target.targetInstansi,
        submittedAttempts: target._count.attempts,
      });
      const result = await sendResendRetentionEmail({
        to: target.email,
        draft,
        unsubscribeUrl: buildDigestUnsubscribeUrl(target.id),
      });
      if (result.ok) {
        sent += 1;
        await prisma.user.update({
          where: { id: target.id },
          data: { emailDigestLastSentAt: new Date() },
        });
      } else {
        failed += 1;
      }
    }

    return NextResponse.json({
      dryRun: false,
      campaign,
      eligibleCount: candidates.length,
      sent,
      failed,
    });
  } catch (err) {
    console.error("Retention email error:", err);
    return NextResponse.json({ error: "Gagal memproses pengiriman digest." }, { status: 500 });
  }
}
