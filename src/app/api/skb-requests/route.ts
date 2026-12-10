import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";
import {
  checkModerationPolicy,
  stripUnsafeControlChars,
} from "@/lib/chat-moderation";

const STARTER_REQUESTS = [
  {
    title: "Pranata Komputer Ahli Pertama",
    instansi: "Kementerian / Pemda",
    notes: "Algoritma, Basis Data, Jaringan, Keamanan Informasi & SPBE",
  },
  {
    title: "Perawat Terampil & Ahli Pertama",
    instansi: "Kemenkes / RSUD Pemda",
    notes: "Asuhan Keperawatan, UU Kesehatan, Etika & Keselamatan Pasien",
  },
  {
    title: "Analis Kebijakan Ahli Pertama",
    instansi: "Kementerian / Lembaga",
    notes: "Perumusan Kebijakan Publik, Tata Kelola Pemerintahan & Evaluasi",
  },
  {
    title: "Auditor Ahli Pertama",
    instansi: "Inspektorat / BPKP / BPK",
    notes: "Audit Sektor Publik, SPIP, Manajemen Risiko & Akuntansi Pemerintah",
  },
];

let seedInFlight: Promise<void> | null = null;

async function ensureStarterRequests() {
  if (seedInFlight) return seedInFlight;
  seedInFlight = (async () => {
    const count = await prisma.skbRequest.count();
    if (count > 0) return;
    const admin = await prisma.user.findFirst({
      where: { role: "ADMIN" },
      orderBy: { createdAt: "asc" },
      select: { id: true },
    });
    if (!admin) return;

    for (const item of STARTER_REQUESTS) {
      await prisma.skbRequest.create({
        data: {
          title: item.title,
          instansi: item.instansi,
          notes: item.notes,
          status: "OPEN",
          userId: admin.id,
        },
      });
    }
  })().finally(() => {
    seedInFlight = null;
  });
  return seedInFlight;
}

function cleanText(raw: string, maxLen: number): string {
  return stripUnsafeControlChars(raw)
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export async function GET(req: Request) {
  try {
    const ip = getRateLimitIp(req);
    const rl = checkRateLimit({ key: `skb-req-get:${ip}`, limit: 90, windowMs: 60_000 });
    if (!rl.allowed) {
      return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
    }

    await ensureStarterRequests();
    const sessionUser = await getSessionUser();

    const rows = await prisma.skbRequest.findMany({
      include: {
        user: { select: { id: true, name: true, role: true } },
        votes: { select: { userId: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 60,
    });

    const items = rows
      .map((r) => ({
        id: r.id,
        title: r.title,
        instansi: r.instansi,
        notes: r.notes,
        status: r.status,
        createdAt: r.createdAt.toISOString(),
        authorName: r.user.name,
        isMine: sessionUser ? r.userId === sessionUser.id : false,
        voteCount: r.votes.length,
        hasVoted: sessionUser ? r.votes.some((v) => v.userId === sessionUser.id) : false,
      }))
      .sort((a, b) => {
        if (a.status === "DONE" && b.status !== "DONE") return 1;
        if (a.status !== "DONE" && b.status === "DONE") return -1;
        if (b.voteCount !== a.voteCount) return b.voteCount - a.voteCount;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });

    return NextResponse.json({
      items,
      isAdmin: sessionUser?.role === "ADMIN",
      isLoggedIn: Boolean(sessionUser),
    });
  } catch (err) {
    console.error("GET /api/skb-requests error:", err);
    return NextResponse.json({ error: "Gagal memuat daftar request SKB." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json(
        { error: "Masuk terlebih dahulu untuk mengirim request soal SKB." },
        { status: 401 }
      );
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: sessionUser.id },
      select: { id: true, role: true, chatMutedUntil: true },
    });
    if (!dbUser) {
      return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 401 });
    }
    if (dbUser.chatMutedUntil && dbUser.chatMutedUntil.getTime() > Date.now()) {
      return NextResponse.json(
        { error: "Akun kamu sedang dibatasi mengirim kiriman sementara oleh Admin." },
        { status: 403 }
      );
    }

    const isAdmin = dbUser.role === "ADMIN";
    if (!isAdmin) {
      const ip = getRateLimitIp(req);
      const ipRl = checkRateLimit({
        key: `skb-req-post-ip:${ip}`,
        limit: 12,
        windowMs: 24 * 60 * 60 * 1000,
      });
      if (!ipRl.allowed) {
        return NextResponse.json(
          { error: "Terlalu banyak request dari jaringan ini. Coba lagi besok." },
          { status: 429 }
        );
      }

      const rl = checkRateLimit({
        key: `skb-req-post:${dbUser.id}`,
        limit: 5,
        windowMs: 24 * 60 * 60 * 1000,
      });
      if (!rl.allowed) {
        return NextResponse.json(
          { error: "Batas maksimal 5 request soal SKB per hari telah tercapai." },
          { status: 429 }
        );
      }
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
    }

    const title = cleanText(typeof body.title === "string" ? body.title : "", 90);
    const instansi = cleanText(typeof body.instansi === "string" ? body.instansi : "", 60);
    const notes = cleanText(typeof body.notes === "string" ? body.notes : "", 220);

    if (title.length < 4) {
      return NextResponse.json(
        { error: "Nama formasi/jabatan minimal 4 karakter." },
        { status: 400 }
      );
    }

    // Apply shared anti-spam, anti-joki & anti-link filter across 100% of all user fields
    const combinedMod = checkModerationPolicy(
      [title, instansi, notes].filter(Boolean).join(" "),
      isAdmin
    );
    if (!combinedMod.ok) {
      return NextResponse.json({ error: combinedMod.error }, { status: 400 });
    }

    // Prevent duplicate formasi requests (case-insensitive normalized comparison)
    const normalizedTitle = title.normalize("NFKC").toLowerCase();
    const existingRows = await prisma.skbRequest.findMany({
      select: { id: true, title: true },
    });
    const dup = existingRows.find(
      (r) => r.title.normalize("NFKC").toLowerCase() === normalizedTitle
    );
    if (dup) {
      return NextResponse.json(
        {
          error:
            "Formasi tersebut sudah ada di daftar request. Silakan klik tombol upvote (▲) pada formasi tersebut!",
        },
        { status: 409 }
      );
    }

    const created = await prisma.skbRequest.create({
      data: {
        title,
        instansi,
        notes,
        status: "OPEN",
        userId: dbUser.id,
        votes: {
          create: { userId: dbUser.id },
        },
      },
      include: {
        user: { select: { name: true } },
        votes: { select: { userId: true } },
      },
    });

    return NextResponse.json(
      {
        item: {
          id: created.id,
          title: created.title,
          instansi: created.instansi,
          notes: created.notes,
          status: created.status,
          createdAt: created.createdAt.toISOString(),
          authorName: created.user.name,
          isMine: true,
          voteCount: created.votes.length,
          hasVoted: true,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/skb-requests error:", err);
    return NextResponse.json({ error: "Gagal mengirim request soal SKB." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json({ error: "Silakan masuk untuk melakukan vote." }, { status: 401 });
    }

    const voteRl = checkRateLimit({
      key: `skb-req-patch:${sessionUser.id}`,
      limit: 30,
      windowMs: 60_000,
    });
    if (!voteRl.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak klik dalam waktu singkat. Coba sebentar lagi." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object" || typeof body.id !== "string") {
      return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
    }

    const target = await prisma.skbRequest.findUnique({ where: { id: body.id } });
    if (!target) {
      return NextResponse.json({ error: "Request tidak ditemukan." }, { status: 404 });
    }

    if (body.action === "status") {
      if (sessionUser.role !== "ADMIN") {
        return NextResponse.json({ error: "Khusus Admin." }, { status: 403 });
      }
      const nextStatus = body.status;
      if (nextStatus !== "OPEN" && nextStatus !== "IN_PROGRESS" && nextStatus !== "DONE") {
        return NextResponse.json({ error: "Status tidak valid." }, { status: 400 });
      }
      await prisma.skbRequest.update({
        where: { id: target.id },
        data: { status: nextStatus },
      });
      return NextResponse.json({ ok: true, status: nextStatus });
    }

    // Default action: toggle upvote (race-safe under rapid double clicks)
    const existingVote = await prisma.skbRequestVote.findUnique({
      where: { requestId_userId: { requestId: target.id, userId: sessionUser.id } },
    });

    if (existingVote) {
      await prisma.skbRequestVote.deleteMany({
        where: { requestId: target.id, userId: sessionUser.id },
      });
    } else {
      try {
        await prisma.skbRequestVote.create({
          data: { requestId: target.id, userId: sessionUser.id },
        });
      } catch (e) {
        if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")) {
          throw e;
        }
      }
    }

    const voteCount = await prisma.skbRequestVote.count({ where: { requestId: target.id } });
    return NextResponse.json({
      ok: true,
      hasVoted: !existingVote,
      voteCount,
    });
  } catch (err) {
    console.error("PATCH /api/skb-requests error:", err);
    return NextResponse.json({ error: "Gagal memproses aksi." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
    }

    const delRl = checkRateLimit({
      key: `skb-req-del:${sessionUser.id}`,
      limit: 20,
      windowMs: 60_000,
    });
    if (!delRl.allowed) {
      return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
    }

    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID diperlukan." }, { status: 400 });
    }

    const target = await prisma.skbRequest.findUnique({ where: { id } });
    if (!target) {
      return NextResponse.json({ error: "Request tidak ditemukan." }, { status: 404 });
    }
    if (target.userId !== sessionUser.id && sessionUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Tidak diizinkan menghapus request ini." }, { status: 403 });
    }

    await prisma.skbRequest.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/skb-requests error:", err);
    return NextResponse.json({ error: "Gagal menghapus request." }, { status: 500 });
  }
}
