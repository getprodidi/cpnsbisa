import { existsSync } from "fs";
import { readFile } from "fs/promises";
import path from "path";

// Load .env into process.env BEFORE importing @elevenlabs/elevenlabs-js
const envPath = path.resolve(process.cwd(), ".env");
if (existsSync(envPath) && typeof process.loadEnvFile === "function") {
  process.loadEnvFile(envPath);
}

interface SceneScriptItem {
  id: string;
  text: string;
}

interface CliArgs {
  text?: string;
  out?: string;
  script?: string;
  outDir?: string;
  voice?: string;
  model?: string;
  stability?: number;
  similarity?: number;
}

function parseArgs(argv: string[]): CliArgs {
  const args: CliArgs = {};
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    const next = argv[i + 1];
    if (flag === "--text" && next) {
      args.text = next;
      i++;
    } else if (flag === "--out" && next) {
      args.out = next;
      i++;
    } else if (flag === "--script" && next) {
      args.script = next;
      i++;
    } else if (flag === "--out-dir" && next) {
      args.outDir = next;
      i++;
    } else if (flag === "--voice" && next) {
      args.voice = next;
      i++;
    } else if (flag === "--model" && next) {
      args.model = next;
      i++;
    } else if (flag === "--stability" && next) {
      args.stability = Number(next);
      i++;
    } else if (flag === "--similarity" && next) {
      args.similarity = Number(next);
      i++;
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const { savePromoVoiceoverToFile, DEFAULT_TTS_MODEL, PROMO_VOICES } =
    await import("../src/lib/elevenlabs");

  if (!args.text && !args.script) {
    console.log("Pemakaian:");
    console.log(
      '  Single VO : npm run voiceover:promo -- --text "Narasi promo..." --out promo/vo.mp3 [--voice george|sarah|daniel]'
    );
    console.log(
      "  Multi-scene: npm run voiceover:promo -- --script scripts/promo-voiceover-script.example.json --out-dir promo/vo_scenes"
    );
    console.log("Pilihan voice preset:", Object.keys(PROMO_VOICES).join(", "));
    console.log("Model default:", DEFAULT_TTS_MODEL);
    process.exit(1);
  }

  if (args.script) {
    const raw = await readFile(path.resolve(args.script), "utf-8");
    const scenes = JSON.parse(raw) as SceneScriptItem[];
    if (!Array.isArray(scenes) || scenes.length === 0) {
      throw new Error("File script JSON harus berisi array scene { id, text }.");
    }

    const outDir = args.outDir || "promo/vo_scenes";
    for (let i = 0; i < scenes.length; i++) {
      const scene = scenes[i];
      const safeId = scene.id.replace(/[^a-zA-Z0-9_-]/g, "_");
      const outFile = path.join(outDir, `${String(i + 1).padStart(2, "0")}_${safeId}.mp3`);
      const saved = await savePromoVoiceoverToFile(
        {
          text: scene.text,
          voice: args.voice,
          modelId: args.model,
          stability: args.stability,
          similarityBoost: args.similarity,
          previousText: i > 0 ? scenes[i - 1].text : undefined,
          nextText: i < scenes.length - 1 ? scenes[i + 1].text : undefined,
        },
        outFile
      );
      console.log(`[${i + 1}/${scenes.length}] Saved -> ${saved}`);
    }
    return;
  }

  const outFile = args.out || "promo/promo_voiceover.mp3";
  const saved = await savePromoVoiceoverToFile(
    {
      text: args.text!,
      voice: args.voice,
      modelId: args.model,
      stability: args.stability,
      similarityBoost: args.similarity,
    },
    outFile
  );
  console.log(`Saved -> ${saved}`);
}

main().catch((err) => {
  console.error("Gagal generate voiceover:", err instanceof Error ? err.message : err);
  process.exit(1);
});
