import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { getTodayWibIso } from "@/lib/daily-quiz";
import { getQuestionLockReason } from "@/lib/question-guard";
import {
  ADMIN_DAILY_AI_LIMIT,
  AiTutorUserError,
  generateGeminiTutorReply,
  isGeminiConfigured,
  MEMBER_DAILY_AI_LIMIT,
  TutorChatMessage,
  TutorQuestionContext,
} from "@/lib/gemini";

const inFlightStore = globalThis as unknown as {
  __cpnsAiTutorInFlight?: Set<string>;
};

function getInFlightSet(): Set<string> {
  if (!inFlightStore.__cpnsAiTutorInFlight) {
    inFlightStore.__cpnsAiTutorInFlight = new Set();
  }
  return inFlightStore.__cpnsAiTutorInFlight;
}

function getDailyLimitForRole(role: string): number {
  return role === "ADMIN" ? ADMIN_DAILY_AI_LIMIT : MEMBER_DAILY_AI_LIMIT;
}

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login dulu untuk memakai AI Tutor." }, { status: 401 });
  }

  const readRate = checkRateLimit({
    key: `ai-tutor:get:${user.id}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!readRate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan status kuota AI Tutor." },
      { status: 429, headers: { "Retry-After": String(readRate.retryAfterSec) } }
    );
  }

  const dateKey = getTodayWibIso();
  const dailyLimit = getDailyLimitForRole(user.role);
  const usedToday = await prisma.aiTutorUsage.count({
    where: { userId: user.id, dateKey },
  });

  return NextResponse.json({
    configured: isGeminiConfigured(),
    dailyLimit,
    usedToday,
    remainingToday: Math.max(0, dailyLimit - usedToday),
    resetLabel: "00.00 WIB",
  });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json(
      { error: "Silakan login dulu untuk menggunakan fitur AI Tutor CPNS." },
      { status: 401 }
    );
  }

  if (!isGeminiConfigured()) {
    return NextResponse.json(
      {
        error:
          "Fitur AI Tutor sedang dalam tahap aktivasi API Key oleh Admin. Silakan coba lagi sebentar lagi.",
      },
      { status: 503 }
    );
  }

  // Anti-spam burst protection: max 6 requests per minute per user
  const rl = checkRateLimit({
    key: `ai-tutor:${user.id}`,
    limit: 6,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      {
        error: `Terlalu cepat mengirim pertanyaan. Tunggu ${rl.retryAfterSec} detik lalu coba lagi.`,
      },
      { status: 429 }
    );
  }

  const inFlight = getInFlightSet();
  if (inFlight.has(user.id)) {
    return NextResponse.json(
      { error: "Permintaan AI sebelumnya masih diproses. Tunggu sebentar ya." },
      { status: 429 }
    );
  }
  inFlight.add(user.id);

  let reservedUsageId: string | null = null;

  try {
    const dateKey = getTodayWibIso();
    const dailyLimit = getDailyLimitForRole(user.role);
    const usedBefore = await prisma.aiTutorUsage.count({
      where: { userId: user.id, dateKey },
    });

    if (usedBefore >= dailyLimit) {
      return NextResponse.json(
        {
          error: `Kuota AI Tutor harianmu (${dailyLimit}/${dailyLimit}) sudah habis. Kuota akan reset otomatis pukul 00.00 WIB besok.`,
          usedToday: usedBefore,
          remainingToday: 0,
          dailyLimit,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const rawMode = String(body.mode || "chat").trim();
    const mode: "hint" | "explain" | "chat" =
      rawMode === "hint" || rawMode === "explain" ? rawMode : "chat";

    const questionId = body.questionId ? String(body.questionId).trim() : undefined;
    const selectedOptionId = body.selectedOptionId
      ? String(body.selectedOptionId).trim()
      : undefined;
    const rawHintLevel = Number(body.hintLevel);
    const hintLevel: 1 | 2 | 3 =
      rawHintLevel === 2 ? 2 : rawHintLevel === 3 ? 3 : 1;

    let prompt = String(body.prompt || "").trim();
    if (mode === "hint" && !prompt) {
      prompt =
        hintLevel === 1
          ? "Beri saya Hint 1 (konsep atau rumus kunci saja tanpa membocorkan jawaban)."
          : hintLevel === 2
            ? "Beri saya Hint 2 (langkah awal dan cara menyingkirkan opsi pengecoh tanpa langsung menyebut kunci akhir)."
            : "Saya masih bingung, jelaskan langkah lengkap soal ini dan tips cepatnya.";
    }
    if (mode === "explain" && !prompt) {
      prompt = "Jelaskan pembahasan soal ini dengan bahasa sederhana dan berikan trik cepatnya.";
    }
    if (!prompt) {
      return NextResponse.json({ error: "Pertanyaan tidak boleh kosong." }, { status: 400 });
    }
    if (prompt.length > 500) {
      return NextResponse.json(
        { error: "Pertanyaan maksimal 500 karakter." },
        { status: 400 }
      );
    }

    // Block ALL AI Tutor modes (chat, hint, explain) while the user has any active timed
    // CAT ExamAttempt (including 15s submit grace window), DuelRoom, or StudyRoom.
    if (user.role !== "ADMIN") {
      const now = new Date();
      const nowMs = now.getTime();
      const examGraceCutoff = new Date(nowMs - 15_000);
      const [activeExam, activeDuel, activeStudyRows] = await Promise.all([
        prisma.examAttempt.findFirst({
          where: { userId: user.id, status: "IN_PROGRESS", expiresAt: { gt: examGraceCutoff } },
          select: { id: true },
        }),
        prisma.duelRoom.findFirst({
          where: {
            status: { in: ["COUNTDOWN", "IN_PROGRESS"] },
            OR: [{ hostId: user.id }, { opponentId: user.id }],
            AND: [{ OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] }],
          },
          select: { id: true },
        }),
        prisma.studyRoomParticipant.findMany({
          where: {
            userId: user.id,
            finishedAt: null,
            room: { status: "IN_PROGRESS" },
          },
          select: {
            id: true,
            room: { select: { startedAt: true, expiresAt: true, durationSec: true } },
          },
        }),
      ]);
      const activeStudy = activeStudyRows.some(({ room }) => {
        if (room.expiresAt && room.expiresAt.getTime() <= nowMs) return false;
        if (room.startedAt && room.startedAt.getTime() + room.durationSec * 1000 <= nowMs) return false;
        return true;
      });
      if (activeExam) {
        return NextResponse.json(
          { error: "AI Tutor dinonaktifkan sementara selama sesi Tryout CAT berlangsung. Selesaikan ujian dulu ya." },
          { status: 403 }
        );
      }
      if (activeDuel) {
        return NextResponse.json(
          { error: "AI Tutor dinonaktifkan sementara selama Duel 1v1 berlangsung. Selesaikan duel dulu ya." },
          { status: 403 }
        );
      }
      if (activeStudy) {
        return NextResponse.json(
          { error: "AI Tutor dinonaktifkan sementara selama Ruang Mabar berlangsung. Kumpulkan jawaban dulu ya." },
          { status: 403 }
        );
      }
    }

    let questionContext: TutorQuestionContext | undefined;
    let isLockedDailyHint = false;
    if (mode === "hint" || mode === "explain") {
      if (!questionId) {
        return NextResponse.json(
          { error: "ID soal wajib disertakan untuk bantuan soal." },
          { status: 400 }
        );
      }

      const question = await prisma.question.findUnique({
        where: { id: questionId },
        include: {
          package: { select: { id: true, isPublished: true } },
          topic: { include: { subtest: true } },
          options: { orderBy: { label: "asc" } },
        },
      });
      if (!question || (!question.package.isPublished && user.role !== "ADMIN")) {
        return NextResponse.json({ error: "Soal tidak ditemukan." }, { status: 404 });
      }

      // Prevent cheating during an active CAT exam, live Duel 1v1, or unsubmitted Daily Quiz
      if (user.role !== "ADMIN") {
        const lockReason = await getQuestionLockReason(user.id, question.id, question.packageId);
        if (
          lockReason === "ACTIVE_EXAM" ||
          lockReason === "ACTIVE_DUEL" ||
          lockReason === "ACTIVE_STUDY_ROOM"
        ) {
          return NextResponse.json(
            {
              error:
                lockReason === "ACTIVE_DUEL"
                  ? "AI Tutor dikunci untuk soal Duel 1v1 yang sedang berlangsung. Selesaikan duel dulu untuk melihat pembahasan."
                  : lockReason === "ACTIVE_STUDY_ROOM"
                    ? "AI Tutor dikunci untuk soal Ruang Mabar Grup yang sedang berlangsung. Kumpulkan jawaban dulu untuk melihat pembahasan."
                    : "AI Tutor tidak dapat digunakan untuk soal dari sesi Tryout CAT yang sedang berlangsung. Selesaikan ujian dulu untuk melihat pembahasan.",
            },
            { status: 403 }
          );
        }
        if (lockReason === "UNSUBMITTED_DAILY") {
          if (mode === "explain" || hintLevel === 3) {
            return NextResponse.json(
              {
                error:
                  "Selesaikan dan kirim jawaban Kuis Harian hari ini dulu sebelum membuka pembahasan AI.",
              },
              { status: 403 }
            );
          }
          isLockedDailyHint = true;
          prompt =
            hintLevel === 1
              ? "Beri saya Hint 1 (konsep atau rumus kunci saja tanpa membocorkan jawaban)."
              : "Beri saya Hint 2 (langkah awal dan cara menyingkirkan opsi pengecoh tanpa langsung menyebut kunci akhir).";
        }
        if (lockReason === "UNSUBMITTED_EXAM") {
          return NextResponse.json(
            {
              error:
                "Pembahasan AI untuk soal tryout baru terbuka setelah kamu mengumpulkan tryoutnya.",
            },
            { status: 403 }
          );
        }
      }

      const selectedOpt = selectedOptionId
        ? question.options.find((o) => o.id === selectedOptionId)
        : null;

      questionContext = {
        subtestCode: question.topic.subtest.code,
        topicName: question.topic.name,
        content: question.content,
        explanation: question.explanation,
        options: question.options.map((o) => ({
          label: o.label,
          content: o.content,
          scoreWeight: o.scoreWeight,
        })),
        userSelectedLabel: selectedOpt?.label ?? null,
      };
    }

    const history: TutorChatMessage[] =
      !isLockedDailyHint && Array.isArray(body.history)
        ? body.history
            .slice(-6)
            .filter(
              (m: unknown): m is { role: string; text: string } =>
                Boolean(m) &&
                typeof m === "object" &&
                typeof (m as { text?: unknown }).text === "string"
            )
            .map((m: { role: string; text: string }) => ({
              role: m.role === "model" ? "model" : "user",
              text: m.text.slice(0, 1000),
            }))
        : [];

    // Reserve quota atomically BEFORE calling external LLM (rollback on failure)
    const reserved = await prisma.aiTutorUsage.create({
      data: {
        userId: user.id,
        dateKey,
        mode,
        questionId: questionId ?? null,
      },
      select: { id: true },
    });
    reservedUsageId = reserved.id;

    const reply = await generateGeminiTutorReply({
      mode,
      prompt,
      hintLevel,
      questionContext,
      history,
    });

    reservedUsageId = null;
    const usedToday = usedBefore + 1;
    return NextResponse.json({
      reply,
      usedToday,
      remainingToday: Math.max(0, dailyLimit - usedToday),
      dailyLimit,
    });
  } catch (err) {
    if (reservedUsageId) {
      await prisma.aiTutorUsage.delete({ where: { id: reservedUsageId } }).catch(() => {});
    }
    if (err instanceof AiTutorUserError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error("AI Tutor POST error:", err);
    return NextResponse.json(
      { error: "Terjadi kendala saat memproses permintaan AI Tutor. Coba lagi sebentar." },
      { status: 500 }
    );
  } finally {
    inFlight.delete(user.id);
  }
}
