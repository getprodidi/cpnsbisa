import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { sanitizeSafeHref } from "@/lib/safe-redirect";
import { stripUnsafeControlChars } from "@/lib/chat-moderation";

async function syncAnnouncementToDiscord(ann: {
  title: string;
  body: string;
  badge: string;
  ctaLabel: string | null;
  ctaHref: string | null;
}): Promise<boolean> {
  const webhookUrl = process.env.DISCORD_ANNOUNCEMENT_WEBHOOK_URL?.trim();
  if (!webhookUrl || !webhookUrl.startsWith("https://discord.com/api/webhooks/")) {
    return false;
  }

  const badgeColors: Record<string, number> = {
    INFO: 0x117560,
    TRYOUT: 0x5eead4,
    JADWAL: 0x10b981,
  };
  const safeHref = sanitizeSafeHref(ann.ctaHref);
  const fullUrl =
    safeHref && safeHref.startsWith("/")
      ? `https://cpnsbisa.com${safeHref}`
      : safeHref || "https://cpnsbisa.com";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        username: "CPNSbisa! Pengumuman",
        embeds: [
          {
            title: `[${ann.badge}] ${ann.title}`,
            description: ann.body,
            url: fullUrl,
            color: badgeColors[ann.badge] ?? 0x117560,
            fields: ann.ctaLabel
              ? (() => {
                  const safeLabel = ann.ctaLabel.replace(/[\[\]()\r\n]/g, "").trim();
                  return safeLabel
                    ? [
                        {
                          name: "Akses Langsung",
                          value: `[${safeLabel}](${fullUrl})`,
                          inline: false,
                        },
                      ]
                    : [];
                })()
              : [],
            footer: { text: "Pengumuman Resmi cpnsbisa.com • Auto-Sync" },
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("Discord webhook sync failed:", err);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin:ann:post:${admin.id}`,
    limit: 20,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak pembuatan pengumuman dalam waktu singkat." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const title = stripUnsafeControlChars(String(body.title || "")).trim().slice(0, 160);
    const content = stripUnsafeControlChars(String(body.body || "")).trim().slice(0, 800);
    const badge = ["INFO", "TRYOUT", "JADWAL"].includes(body.badge) ? body.badge : "INFO";
    const rawCtaLabel = body.ctaLabel
      ? stripUnsafeControlChars(String(body.ctaLabel)).trim().slice(0, 60)
      : "";
    const ctaLabel = rawCtaLabel || null;
    const ctaHref = sanitizeSafeHref(typeof body.ctaHref === "string" ? body.ctaHref : null);

    if (title.length < 4 || content.length < 8) {
      return NextResponse.json(
        { error: "Judul (min. 4 karakter) dan isi pengumuman (min. 8 karakter) wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.announcement.create({
      data: {
        title,
        body: content,
        badge,
        ctaLabel,
        ctaHref,
        isActive: true,
      },
    });

    const syncedToDiscord = await syncAnnouncementToDiscord(created);

    return NextResponse.json({ announcement: created, syncedToDiscord });
  } catch (err) {
    console.error("Create announcement error:", err);
    return NextResponse.json({ error: "Gagal membuat pengumuman." }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin:ann:patch:${admin.id}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) return NextResponse.json({ error: "ID pengumuman wajib diisi." }, { status: 400 });

    const updated = await prisma.announcement.update({
      where: { id },
      data: { isActive: Boolean(body.isActive) },
    });

    return NextResponse.json({ announcement: updated });
  } catch {
    return NextResponse.json({ error: "Pengumuman tidak ditemukan." }, { status: 404 });
  }
}

export async function DELETE(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin:ann:del:${admin.id}`,
    limit: 40,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) return NextResponse.json({ error: "ID pengumuman wajib diisi." }, { status: 400 });

    await prisma.announcement.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Pengumuman tidak ditemukan." }, { status: 404 });
  }
}
