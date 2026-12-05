import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import { createWriteStream } from "fs";
import { mkdir } from "fs/promises";
import path from "path";
import { Readable } from "stream";
import { pipeline } from "stream/promises";
import type { ReadableStream as NodeWebReadableStream } from "stream/web";

export const DEFAULT_TTS_MODEL = "eleven_v4";

// Pre-made voices available on all plans including Free.
export const PROMO_VOICES = {
  george: {
    id: "JBFqnCBsd6RMkjVDRZzb",
    label: "George (Pria, Narasi)",
  },
  jessica: {
    id: "cgSgspJ2msm6clMCkdW9",
    label: "Jessica (Wanita, Ceria & Hangat)",
  },
  liam: {
    id: "TX3LPaxmHKxFdv7VOQHJ",
    label: "Liam (Pria, Energik Sosmed)",
  },
  charlie: {
    id: "IKne3meq5aSn9XLyUdCD",
    label: "Charlie (Pria, Percaya Diri)",
  },
  alice: {
    id: "Xb7hH8MSUJpSbSDYk0k2",
    label: "Alice (Wanita, Edukatif)",
  },
  sarah: {
    id: "EXAVITQu4vr4xnSDxMaL",
    label: "Sarah (Wanita, Ramah)",
  },
  daniel: {
    id: "onwK4e9ZLuTAKqWW03F9",
    label: "Daniel (Pria, Tegas)",
  },
} as const;

export type PromoVoicePreset = keyof typeof PROMO_VOICES;

export interface PromoVoiceoverOptions {
  text: string;
  voice?: PromoVoicePreset | string;
  modelId?: string;
  outputFormat?:
    | "mp3_44100_128"
    | "mp3_44100_192"
    | "mp3_44100_64"
    | "mp3_22050_32";
  stability?: number;
  similarityBoost?: number;
  previousText?: string;
  nextText?: string;
}

export function resolveVoiceId(voice?: string): string {
  const key = (voice || "george").trim();
  if (Object.prototype.hasOwnProperty.call(PROMO_VOICES, key)) {
    return PROMO_VOICES[key as PromoVoicePreset].id;
  }
  if (/^[A-Za-z0-9]{15,32}$/.test(key)) {
    return key;
  }
  return PROMO_VOICES.george.id;
}

export function createElevenLabsClient(): ElevenLabsClient {
  if (!process.env.ELEVENLABS_API_KEY) {
    throw new Error(
      "ELEVENLABS_API_KEY belum tersedia di environment. Pastikan sudah diset di .env."
    );
  }
  return new ElevenLabsClient();
}

export async function synthesizePromoVoiceoverStream(
  options: PromoVoiceoverOptions
): Promise<ReadableStream<Uint8Array>> {
  const text = options.text.trim();
  if (!text) {
    throw new Error("Teks voiceover tidak boleh kosong.");
  }

  const client = createElevenLabsClient();
  const voiceId = resolveVoiceId(options.voice);
  const modelId = options.modelId || DEFAULT_TTS_MODEL;
  const stability =
    typeof options.stability === "number"
      ? Math.min(1, Math.max(0, options.stability))
      : 0.55;
  const similarityBoost =
    typeof options.similarityBoost === "number"
      ? Math.min(1, Math.max(0, options.similarityBoost))
      : 0.75;

  const audio = await client.textToSpeech.convert(voiceId, {
    text,
    modelId,
    outputFormat: options.outputFormat || "mp3_44100_128",
    voiceSettings: {
      stability,
      similarityBoost,
    },
    ...(options.previousText ? { previousText: options.previousText } : {}),
    ...(options.nextText ? { nextText: options.nextText } : {}),
  });

  return audio;
}

export async function synthesizePromoVoiceoverBuffer(
  options: PromoVoiceoverOptions
): Promise<Buffer> {
  const audio = await synthesizePromoVoiceoverStream(options);
  const reader = audio.getReader();
  const chunks: Uint8Array[] = [];

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) chunks.push(value);
  }

  return Buffer.concat(chunks.map((c) => Buffer.from(c)));
}

export async function savePromoVoiceoverToFile(
  options: PromoVoiceoverOptions,
  outputPath: string
): Promise<string> {
  const resolved = path.resolve(outputPath);
  await mkdir(path.dirname(resolved), { recursive: true });

  const audio = await synthesizePromoVoiceoverStream(options);
  const nodeStream = Readable.fromWeb(
    audio as unknown as NodeWebReadableStream<Uint8Array>
  );
  await pipeline(nodeStream, createWriteStream(resolved));
  return resolved;
}
