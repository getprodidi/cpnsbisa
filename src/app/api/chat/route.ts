import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";
import {
  CHAT_CHANNELS,
  ChatChannelId,
  isValidChannel,
  sanitizeAndValidateChatBody,
} from "@/lib/chat-moderation";

const welcomeInFlight = new Map<ChatChannelId, Promise<void>>();

async function ensureWelcomeMessage(channel: ChatChannelId) {
  const inflight = welcomeInFlight.get(channel);
  if (inflight) return inflight;

  const job = (async () => {
    const existingCount = await prisma.communityChatMessage.count({
      where: { channel },
    });
    if (existingCount > 0) return;

    const admin = await prisma.user.findFirst({
      where: { role: "ADMIN" },
      orderBy: { createdAt: "asc" },
      select: { id: true },
    });
    if (!admin) return;

    const meta = CHAT_CHANNELS.find((c) => c.id === channel);
    if (!meta) return;

    await prisma.communityChatMessage.create({
      data: {
        channel,
        userId: admin.id,
        body: meta.welcomePin,
        isPinned: true,
      },
    });
  })().finally(() => {
    welcomeInFlight.delete(channel);
  });

  welcomeInFlight.set(channel, job);
  return job;
}

function serializeMsg(m: {
  id: string;
  channel: string;
  body: string;
  isPinned: boolean;
  createdAt: Date;
  user: { id: string; name: string; role: string; targetInstansi: string | null };
  replyTo: { id: string; body: string; isDeleted: boolean; user: { name: string } } | null;
}) {
  return {
    id: m.id,
    channel: m.channel,
    body: m.body,
    isPinned: m.isPinned,
    createdAt: m.createdAt.toISOString(),
    user: {
      id: m.user.id,
      name: m.user.name,
      role: m.user.role,
      targetInstansi: m.user.targetInstansi,
    },
    replyTo:
      m.replyTo && !m.replyTo.isDeleted
        ? {
            id: m.replyTo.id,
            body: m.replyTo.body.slice(0, 90),
            userName: m.replyTo.user.name,
          }
        : null,
  };
}

export async function GET(req: Request) {
  try {
    const ip = getRateLimitIp(req);
    const rl = checkRateLimit({ key: `chat-read:${ip}`, limit: 120, windowMs: 60_000 });
    if (!rl.allowed) {
      return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
    }

    const url = new URL(req.url);
    const mode = url.searchParams.get("mode");
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      if (mode === "summary") {
        return NextResponse.json({ authenticated: false, channels: {} });
      }
      return NextResponse.json(
        { error: "Chat komunitas khusus untuk member yang sudah masuk." },
        { status: 401 }
      );
    }

    // Lightweight notification poll across all 3 channels when widget is minimized
    if (mode === "summary") {
      const latestEntries = await Promise.all(
        CHAT_CHANNELS.map(async (ch) => {
          const latest = await prisma.communityChatMessage.findFirst({
            where: { channel: ch.id, isDeleted: false },
            orderBy: { createdAt: "desc" },
            select: {
              id: true,
              body: true,
              createdAt: true,
              user: { select: { id: true, name: true, role: true } },
            },
          });
          return [
            ch.id,
            latest
              ? {
                  id: latest.id,
                  body: latest.body.slice(0, 110),
                  createdAt: latest.createdAt.toISOString(),
                  isMine: Boolean(sessionUser && latest.user.id === sessionUser.id),
                  userName: latest.user.name,
                  userRole: latest.user.role,
                }
              : null,
          ] as const;
        })
      );

      return NextResponse.json({
        authenticated: true,
        channels: Object.fromEntries(latestEntries),
      });
    }

    const rawChannel = url.searchParams.get("channel") || "umum";
    const channel: ChatChannelId = isValidChannel(rawChannel) ? rawChannel : "umum";

    await ensureWelcomeMessage(channel);

    let me: {
      id: string;
      name: string;
      role: string;
      targetInstansi: string | null;
      mutedUntil: string | null;
    } | null = null;

    if (sessionUser) {
      const dbUser = await prisma.user.findUnique({
        where: { id: sessionUser.id },
        select: { id: true, name: true, role: true, targetInstansi: true, chatMutedUntil: true },
      });
      if (dbUser) {
        const isMuted = dbUser.chatMutedUntil && dbUser.chatMutedUntil.getTime() > Date.now();
        me = {
          id: dbUser.id,
          name: dbUser.name,
          role: dbUser.role,
          targetInstansi: dbUser.targetInstansi,
          mutedUntil: isMuted ? dbUser.chatMutedUntil!.toISOString() : null,
        };
      }
    }

    const [recentRaw, pinnedRaw, activeAuthors] = await Promise.all([
      prisma.communityChatMessage.findMany({
        where: { channel, isDeleted: false },
        orderBy: { createdAt: "desc" },
        take: 60,
        include: {
          user: { select: { id: true, name: true, role: true, targetInstansi: true } },
          replyTo: {
            select: {
              id: true,
              body: true,
              isDeleted: true,
              user: { select: { name: true } },
            },
          },
        },
      }),
      prisma.communityChatMessage.findMany({
        where: { channel, isDeleted: false, isPinned: true },
        orderBy: { createdAt: "desc" },
        take: 2,
        include: {
          user: { select: { id: true, name: true, role: true, targetInstansi: true } },
          replyTo: {
            select: {
              id: true,
              body: true,
              isDeleted: true,
              user: { select: { name: true } },
            },
          },
        },
      }),
      prisma.communityChatMessage.findMany({
        where: {
          isDeleted: false,
          createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
        },
        distinct: ["userId"],
        select: { userId: true },
      }),
    ]);

    const messages = recentRaw.reverse().map(serializeMsg);
    const pinned = pinnedRaw.map(serializeMsg);

    return NextResponse.json({
      channel,
      me,
      pinned,
      messages,
      activeCount24h: activeAuthors.length,
    });
  } catch (err) {
    console.error("GET /api/chat error:", err);
    return NextResponse.json({ error: "Gagal memuat chat komunitas." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json(
        { error: "Silakan masuk terlebih dahulu untuk mengirim pesan." },
        { status: 401 }
      );
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: sessionUser.id },
      select: { id: true, name: true, role: true, targetInstansi: true, chatMutedUntil: true },
    });
    if (!dbUser) {
      return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 401 });
    }

    if (dbUser.chatMutedUntil && dbUser.chatMutedUntil.getTime() > Date.now()) {
      return NextResponse.json(
        { error: "Akun kamu sedang dibatasi mengirim pesan sementara oleh Admin." },
        { status: 403 }
      );
    }

    const isAdmin = dbUser.role === "ADMIN";
    if (!isAdmin) {
      const ip = getRateLimitIp(req);
      const ipLimit = checkRateLimit({
        key: `chat-post-ip:${ip}`,
        limit: 25,
        windowMs: 5 * 60_000,
      });
      if (!ipLimit.allowed) {
        return NextResponse.json(
          { error: "Terlalu banyak pesan dari jaringan ini. Coba beberapa menit lagi." },
          { status: 429 }
        );
      }

      const burst = checkRateLimit({
        key: `chat-burst:${dbUser.id}`,
        limit: 1,
        windowMs: 4_000,
      });
      if (!burst.allowed) {
        return NextResponse.json(
          { error: `Tunggu ${burst.retryAfterSec} detik sebelum mengirim pesan lagi.` },
          { status: 429 }
        );
      }

      const sustained = checkRateLimit({
        key: `chat-sustained:${dbUser.id}`,
        limit: 12,
        windowMs: 5 * 60_000,
      });
      if (!sustained.allowed) {
        return NextResponse.json(
          { error: "Batas pengiriman pesan tercapai. Coba lagi beberapa menit lagi." },
          { status: 429 }
        );
      }
    }

    const payload = await req.json().catch(() => null);
    if (!payload || typeof payload !== "object") {
      return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
    }

    const rawChannel = typeof payload.channel === "string" ? payload.channel : "umum";
    if (!isValidChannel(rawChannel)) {
      return NextResponse.json({ error: "Channel chat tidak dikenal." }, { status: 400 });
    }

    const rawBody = typeof payload.body === "string" ? payload.body : "";
    const validated = sanitizeAndValidateChatBody(rawBody, isAdmin);
    if (!validated.ok) {
      return NextResponse.json({ error: validated.error }, { status: 400 });
    }

    // Duplicate message guard within 30 seconds
    if (!isAdmin) {
      const recentDup = await prisma.communityChatMessage.findFirst({
        where: {
          userId: dbUser.id,
          channel: rawChannel,
          body: validated.body,
          createdAt: { gte: new Date(Date.now() - 30_000) },
        },
        select: { id: true },
      });
      if (recentDup) {
        return NextResponse.json(
          { error: "Pesan yang sama baru saja dikirim." },
          { status: 429 }
        );
      }
    }

    let validReplyToId: string | null = null;
    if (typeof payload.replyToId === "string" && payload.replyToId.trim()) {
      const target = await prisma.communityChatMessage.findFirst({
        where: {
          id: payload.replyToId.trim(),
          channel: rawChannel,
          isDeleted: false,
        },
        select: { id: true },
      });
      if (target) validReplyToId = target.id;
    }

    const created = await prisma.communityChatMessage.create({
      data: {
        channel: rawChannel,
        userId: dbUser.id,
        body: validated.body,
        replyToId: validReplyToId,
      },
      include: {
        user: { select: { id: true, name: true, role: true, targetInstansi: true } },
        replyTo: {
          select: {
            id: true,
            body: true,
            isDeleted: true,
            user: { select: { name: true } },
          },
        },
      },
    });

    return NextResponse.json({ message: serializeMsg(created) }, { status: 201 });
  } catch (err) {
    console.error("POST /api/chat error:", err);
    return NextResponse.json({ error: "Gagal mengirim pesan." }, { status: 500 });
  }
}
