export class AiTutorUserError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AiTutorUserError";
  }
}

export const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
] as const;
export const GEMINI_MODEL = GEMINI_MODELS[0];
export const MEMBER_DAILY_AI_LIMIT = 50;
export const ADMIN_DAILY_AI_LIMIT = 100;

const GEMINI_SLOT_TIMEOUT_MS = 12_000;
const BACKUP_SLOT_TIMEOUT_MS = 10_000;
const MAX_TOTAL_FAILOVER_MS = 36_000;

export interface TutorChatMessage {
  role: "user" | "model";
  text: string;
}

export interface TutorQuestionContext {
  subtestCode: string;
  topicName: string;
  content: string;
  explanation: string;
  options: Array<{
    label: string;
    content: string;
    scoreWeight: number;
  }>;
  userSelectedLabel?: string | null;
}

// Track temporary cooldowns per (keyIndex:model) when a key hits 429/quota
const cooldownStore = globalThis as unknown as {
  __cpnsGeminiCooldowns?: Map<string, number>;
};

function getCooldownMap(): Map<string, number> {
  if (!cooldownStore.__cpnsGeminiCooldowns) {
    cooldownStore.__cpnsGeminiCooldowns = new Map();
  }
  return cooldownStore.__cpnsGeminiCooldowns;
}

/**
 * Reads all configured Gemini API keys in priority order:
 * 1. GEMINI_API_KEY
 * 2. GEMINI_API_KEY_2, GEMINI_API_KEY_3, GEMINI_API_KEY_4, GEMINI_API_KEY_5
 * 3. GEMINI_API_KEYS (comma-separated list)
 */
export function getGeminiApiKeys(): string[] {
  const candidates: string[] = [];
  if (process.env.GEMINI_API_KEY) candidates.push(process.env.GEMINI_API_KEY);
  for (let i = 2; i <= 5; i++) {
    const val = process.env[`GEMINI_API_KEY_${i}`];
    if (val) candidates.push(val);
  }
  if (process.env.GEMINI_API_KEYS) {
    for (const part of process.env.GEMINI_API_KEYS.split(",")) {
      candidates.push(part);
    }
  }
  const seen = new Set<string>();
  const keys: string[] = [];
  for (const raw of candidates) {
    const k = raw.trim();
    if (k && !seen.has(k)) {
      seen.add(k);
      keys.push(k);
    }
  }
  return keys;
}

export function getBackupEndpointConfig(): {
  url: string;
  apiKey: string;
  models: string[];
} | null {
  const rawBase = process.env.AI_BACKUP_BASE_URL?.trim();
  const apiKey = process.env.AI_BACKUP_API_KEY?.trim();
  const rawModels = process.env.AI_BACKUP_MODEL?.trim();
  if (!rawBase || !apiKey || !rawModels) return null;

  const models = rawModels
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
  if (models.length === 0) return null;

  const trimmed = rawBase.replace(/\/+$/, "");
  const url = trimmed.endsWith("/chat/completions")
    ? trimmed
    : `${trimmed}/chat/completions`;
  return { url, apiKey, models };
}

export function isGeminiConfigured(): boolean {
  return getGeminiApiKeys().length > 0 || getBackupEndpointConfig() !== null;
}

const BASE_SYSTEM_INSTRUCTION = `Kamu adalah "Mimin AI", tutor persiapan CPNS/CASN 2026 di platform CPNSbisa! (cpnsbisa.web.id).
Aturan utama:
1. Gunakan Bahasa Indonesia yang ramah, ringkas, jelas, dan mudah dipahami pemula.
2. Kamu HANYA menjawab topik seputar persiapan CPNS, CASN, PPPK, SKD (TWK, TIU, TKP), SKB, strategi CAT BKN (standar tempo 54 detik/soal), formasi, dan pemberkasan SSCASN. Jika pengguna bertanya hal di luar topik CPNS (misalnya curhat pribadi, pemrograman umum, tugas sekolah/kuliah non-CPNS, politik praktis), tolak dengan sopan dalam 1-2 kalimat lalu arahkan kembali ke belajar CPNS.
3. Susun jawaban rapi dengan poin pendek atau langkah bernomor, gunakan **tebal** untuk rumus/kata kunci penting. Hindari paragraf yang terlalu panjang.
4. Untuk soal hitung/TIU, pastikan langkah matematika dicek ulang dan 100% akurat.
5. Fakta baku SKD & SKB CAT BKN terbaru (KepmenPANRB No. 674 Tahun 2026, ditetapkan 20 November 2026, dasar hukum PermenPANRB No. 18 Tahun 2026, jangan sampai keliru):
   - SKD: total 110 soal dalam 100 menit (atau 130 menit khusus pelamar penyandang disabilitas sensorik netra pada kebutuhan khusus penyandang disabilitas), tanpa sistem minus. TWK = 30 soal (benar +5, salah/kosong 0, maks 150), TIU = 35 soal (benar +5, salah/kosong 0, maks 175), TKP = 45 soal (nilai 1-5, tidak menjawab 0, maks 225). Total kumulatif maks 550.
   - Nilai Ambang Batas SKD 2026 (Lampiran II):
     * Kebutuhan Umum: TWK >= 65, TIU >= 80, TKP >= 166 (total minimal 311).
     * Cum Laude & Diaspora: Kumulatif SKD >= 311 dan TIU >= 85 (tidak ada batas minimal per subtes untuk TWK dan TKP).
     * Penyandang Disabilitas (kuota min. 2% instansi) & Putra/Putri Papua (Instansi Pusat): Kumulatif SKD >= 286 dan TIU >= 60 (tidak ada batas minimal per subtes untuk TWK dan TKP).
     * Olahragawan Berprestasi (khusus formasi Kemenpora, Permenpora 17/2023): ambang batas berdasarkan nilai terendah pelamar pada kategori tersebut.
   - Penggunaan Nilai SKD 2024 (Bagian F.6-7): Pelamar 2026 boleh memakai nilai SKD 2024 dengan 5 syarat (NIK sama, jenjang pendidikan sama, boleh jabatan/instansi sama atau berbeda, memenuhi Ambang Batas SKD 2026 sesuai kebutuhan yang dilamar, dan lulus seleksi administrasi 2026). Jika memilih ikut SKD 2026, nilai 2026 yang dipakai. Kuota peserta SKB maksimal 3x kebutuhan jabatan.
   - SKB CAT BKN 2026 (Bagian G): durasi 90 menit (atau 120 menit disabilitas sensorik netra), jumlah soal 80 butir (materi dominan hitungan) atau 100 butir (tidak dominan hitungan), benar +5 / salah 0. Pelamar SDM Koperasi Desa/Kelurahan Merah Putih (KDKMP) dan Kampung Nelayan Merah Putih (KNMP) dengan nilai TPK >= 120 mendapat tambahan nilai +10% dari nilai maksimal SKB (maksimal tetap sebesar nilai maksimal SKB).
   - Syarat & Optimalisasi (Bagian D, E, H): Usia 18-35 tahun (s.d. 40 tahun untuk dokter/dokter gigi spesialis, dokter pendidik klinis, serta dosen/peneliti/perekayasa S3); bebas pelanggaran seleksi 3 tahun terakhir; JF Guru wajib S1/D4 dan Sertifikat Pendidik linier (Kepdirjen GTK No. 59/2026) terdaftar di Kemendikdasmen; pengisian kebutuhan kosong khusus Disabilitas dan Putra/Putri Papua hanya dapat diisi pelamar pada jenis kebutuhan khusus yang sama.
6. Peta Kisi-kisi Resmi SKD 2026 (Bagian F KepmenPANRB 674/2026):
   - TWK: Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan (menggantikan Pilar Negara: Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika), Bahasa Indonesia (menggantikan Bahasa Negara: kebahasaan & berbahasa untuk memahami, menggunakan, mengevaluasi, dan merefleksi informasi).
   - TIU (Tes Intelegensia Umum):
     * Verbal: Silogisme (deduktif tanpa asumsi di luar batas informasi), Penalaran Induktif (BARU 2026, menggantikan Analogi), Analitis (mengurai informasi kompleks, hubungan antar variabel, kombinasi keputusan valid berdasarkan syarat dan batasan).
     * Numerik: Berhitung (hitung sederhana), Deret Angka (pola hubungan angka), Perbandingan Kuantitatif (menarik kesimpulan berdasarkan DUA ATAU TIGA data kuantitatif; di CPNSbisa! juga dilatih variasi HOTS Kecukupan Data), Soal Cerita (analisis kuantitatif dari informasi yang diberikan; termasuk variasi HOTS Tabel Pernyataan & optimasi kendala).
     * Figural: Serial, Analogi, Penalaran Matriks (BARU 2026, menggantikan Ketidaksamaan; memahami pola melalui berbagai perspektif).
   - TKP: Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Adaptasi terhadap Perkembangan TIK (pemanfaatan TIK secara bijak dengan mematuhi prinsip etis yang relevan), Profesionalisme, Anti Radikalisme (menolak kekerasan/pemaksaan kehendak atas keyakinan pribadi agama/politik/aliran serta menerima perbedaan ideologi yang tidak bertentangan dengan ideologi bangsa).`;

export function buildQuestionContextText(
  q: TutorQuestionContext,
  includeAnswerKey: boolean
): string {
  const optLines = q.options
    .map((o) => {
      const tag =
        includeAnswerKey && o.scoreWeight === 5
          ? " [KUNCI +5]"
          : includeAnswerKey && q.subtestCode === "TKP"
            ? ` [Poin ${o.scoreWeight}]`
            : "";
      return `${o.label}. ${o.content}${tag}`;
    })
    .join("\n");

  const parts = [
    `Subtes: ${q.subtestCode} | Topik: ${q.topicName}`,
    `Soal:\n${q.content}`,
    `Pilihan Jawaban:\n${optLines}`,
  ];

  if (q.userSelectedLabel) {
    parts.push(`Jawaban pilihan peserta: Opsi ${q.userSelectedLabel}`);
  }
  if (includeAnswerKey && q.explanation) {
    parts.push(`Pembahasan dasar: ${q.explanation}`);
  }
  return parts.join("\n\n");
}

export async function generateGeminiTutorReply(params: {
  mode: "hint" | "explain" | "chat";
  prompt: string;
  hintLevel?: 1 | 2 | 3;
  questionContext?: TutorQuestionContext;
  history?: TutorChatMessage[];
}): Promise<string> {
  const apiKeys = getGeminiApiKeys();
  const backup = getBackupEndpointConfig();
  if (apiKeys.length === 0 && !backup) {
    throw new AiTutorUserError(
      "Layanan AI Tutor sedang dalam tahap konfigurasi di server. Coba lagi sebentar."
    );
  }

  let modeInstruction = "";
  if (params.mode === "hint" && params.questionContext) {
    const level = params.hintLevel ?? 1;
    if (level === 1) {
      modeInstruction =
        "MODE HINT LEVEL 1 (KONSEP/RUMUS): Berikan 1 petunjuk konsep, rumus, atau kata kunci agar peserta bisa menemukan jawabannya sendiri. DILARANG KERAS menyebut huruf opsi jawaban (A/B/C/D/E) maupun hasil akhir soal!";
    } else if (level === 2) {
      modeInstruction =
        "MODE HINT LEVEL 2 (LANGKAH AWAL): Berikan langkah pertama pengerjaan dan tunjukkan cara menyingkirkan 2 opsi pengecoh yang kurang tepat, tetapi JANGAN langsung menyebut huruf jawaban akhir agar peserta tetap melatih logikanya.";
    } else {
      modeInstruction =
        "MODE HINT LEVEL 3 (PENJELASAN PENUH): Peserta masih bingung setelah mencoba. Jelaskan langkah demi langkah dengan sederhana, sebutkan jawaban paling tepat, dan berikan 1 tips cepat agar bisa menjawab < 54 detik saat CAT.";
    }
  } else if (params.mode === "explain" && params.questionContext) {
    modeInstruction =
      "MODE PEMBAHASAN SOAL: Peserta sudah selesai mengerjakan soal ini. Jawab pertanyaan peserta berdasarkan konteks soal dan kunci resmi di atas. Jika jawaban peserta salah, jelaskan letak jebakannya dengan suportif lalu beri trik cepat CAT (< 54 detik).";
  } else {
    modeInstruction =
      "MODE CHAT TUTOR CPNS: Bantu peserta memahami konsep, rumus cepat, latihan mini, atau strategi belajar CPNS 2026.";
  }

  const systemText = `${BASE_SYSTEM_INSTRUCTION}\n\n${modeInstruction}`;

  const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

  if (params.questionContext) {
    const includeKey = params.mode === "explain" || params.hintLevel === 3;
    const ctxText = buildQuestionContextText(params.questionContext, includeKey);
    contents.push({
      role: "user",
      parts: [{ text: `Berikut konteks soal yang sedang saya pelajari:\n\n${ctxText}` }],
    });
    contents.push({
      role: "model",
      parts: [{ text: "Baik, saya sudah membaca soal dan opsi jawabannya. Apa yang ingin kamu tanyakan?" }],
    });
  }

  const safeHistory = (params.history ?? []).slice(-6);
  for (const turn of safeHistory) {
    if (!turn.text.trim()) continue;
    contents.push({
      role: turn.role === "model" ? "model" : "user",
      parts: [{ text: turn.text.trim().slice(0, 1000) }],
    });
  }

  contents.push({
    role: "user",
    parts: [{ text: params.prompt.trim().slice(0, 500) }],
  });

  const payload = JSON.stringify({
    systemInstruction: {
      parts: [{ text: systemText }],
    },
    contents,
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 1024,
    },
  });

  const cooldowns = getCooldownMap();
  const now = Date.now();
  const deadlineMs = now + MAX_TOTAL_FAILOVER_MS;

  // Evict stale cooldown entries to keep in-memory map bounded
  if (cooldowns.size > 64) {
    for (const [k, until] of cooldowns.entries()) {
      if (until <= now) cooldowns.delete(k);
    }
  }

  // Build attempt list: primary model across all keys first, then fallback model across all keys.
  const slots: Array<{ keyIdx: number; apiKey: string; model: string; slotId: string }> = [];
  for (const model of GEMINI_MODELS) {
    for (let keyIdx = 0; keyIdx < apiKeys.length; keyIdx++) {
      slots.push({
        keyIdx,
        apiKey: apiKeys[keyIdx],
        model,
        slotId: `k${keyIdx}:${model}`,
      });
    }
  }

  // Prefer non-cooled-down slots first; if all are in cooldown, still try them as last resort.
  const readySlots = slots.filter((s) => (cooldowns.get(s.slotId) ?? 0) <= now);
  const orderedSlots = readySlots.length > 0 ? readySlots : slots;

  let sawRateLimit = false;

  for (const slot of orderedSlots) {
    const remainingBudgetMs = deadlineMs - Date.now();
    if (remainingBudgetMs < 2500) break;
    const slotTimeoutMs = Math.min(GEMINI_SLOT_TIMEOUT_MS, remainingBudgetMs);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${slot.model}:generateContent`;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": slot.apiKey,
        },
        body: payload,
        signal: AbortSignal.timeout(slotTimeoutMs),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        console.error(
          `Gemini failover [key#${slot.keyIdx + 1}/${slot.model}] HTTP ${res.status}:`,
          errText.slice(0, 200)
        );
        if (res.status === 429) {
          sawRateLimit = true;
          cooldowns.set(slot.slotId, Date.now() + 90 * 1000);
          continue;
        }
        if (res.status === 401 || res.status === 403 || res.status === 404) {
          cooldowns.set(slot.slotId, Date.now() + 5 * 60 * 1000);
          continue;
        }
        if (res.status >= 500) {
          cooldowns.set(slot.slotId, Date.now() + 30 * 1000);
          continue;
        }
        continue;
      }

      const data = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };

      const reply = data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim();

      if (reply) {
        cooldowns.delete(slot.slotId);
        return reply;
      }
    } catch (err) {
      console.error(
        `Gemini network error [key#${slot.keyIdx + 1}/${slot.model}]:`,
        err instanceof Error ? err.message : err
      );
      cooldowns.set(slot.slotId, Date.now() + 30 * 1000);
    }
  }

  // Fallback to custom OpenAI-compatible endpoint if configured
  if (backup) {
    const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      { role: "system", content: systemText },
      ...contents.map((c) => ({
        role: (c.role === "model" ? "assistant" : "user") as "user" | "assistant",
        content: c.parts.map((p) => p.text).join("\n"),
      })),
    ];

    const readyBackupModels = backup.models.filter(
      (m) => (cooldowns.get(`backup:${m}`) ?? 0) <= Date.now()
    );
    const orderedBackupModels =
      readyBackupModels.length > 0 ? readyBackupModels : backup.models;

    for (const backupModel of orderedBackupModels) {
      const remainingBudgetMs = deadlineMs - Date.now();
      if (remainingBudgetMs < 2500) break;
      const backupTimeoutMs = Math.min(BACKUP_SLOT_TIMEOUT_MS, remainingBudgetMs);
      const slotId = `backup:${backupModel}`;
      const bodyObj: Record<string, unknown> = {
        model: backupModel,
        messages,
        temperature: 0.4,
        max_tokens: 1536,
      };
      if (/qwen/i.test(backupModel)) {
        bodyObj.chat_template_kwargs = { enable_thinking: false };
      }

      try {
        const res = await fetch(backup.url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${backup.apiKey}`,
          },
          body: JSON.stringify(bodyObj),
          signal: AbortSignal.timeout(backupTimeoutMs),
        });

        if (res.ok) {
          const data = (await res.json()) as {
            choices?: Array<{
              message?: { content?: string | Array<{ text?: string }> };
            }>;
          };
          const rawContent = data.choices?.[0]?.message?.content;
          const reply =
            typeof rawContent === "string"
              ? rawContent.trim()
              : Array.isArray(rawContent)
                ? rawContent
                    .map((p) => p.text ?? "")
                    .join("")
                    .trim()
                : "";
          if (reply) {
            cooldowns.delete(slotId);
            return reply;
          }
        } else {
          const errText = await res.text().catch(() => "");
          console.error(
            `Custom backup endpoint [${backupModel}] HTTP ${res.status}:`,
            errText.slice(0, 200)
          );
          if (res.status === 429) {
            sawRateLimit = true;
            cooldowns.set(slotId, Date.now() + 90 * 1000);
          } else if (res.status === 401 || res.status === 403 || res.status === 404) {
            cooldowns.set(slotId, Date.now() + 5 * 60 * 1000);
          } else {
            cooldowns.set(slotId, Date.now() + 30 * 1000);
          }
        }
      } catch (err) {
        console.error(
          `Custom backup endpoint [${backupModel}] network error:`,
          err instanceof Error ? err.message : err
        );
        cooldowns.set(slotId, Date.now() + 30 * 1000);
      }
    }
  }

  if (sawRateLimit) {
    throw new AiTutorUserError("Server AI sedang padat. Coba ulangi beberapa detik lagi.");
  }
  throw new AiTutorUserError("Gagal menghubungi layanan AI Tutor. Coba lagi sebentar.");
}
