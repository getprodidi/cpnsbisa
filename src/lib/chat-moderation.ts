export const CHAT_CHANNELS = [
  {
    id: "umum",
    label: "#umum",
    title: "Lounge Umum",
    subtitle: "Kenalan, semangat belajar & info CPNS 2026",
    welcomePin:
      "Selamat datang di Chat Komunitas CPNSbisa! Yuk kenalan dulu: target instansi dan formasi kamu di CPNS 2026 apa nih?",
  },
  {
    id: "bahas-soal",
    label: "#bahas-soal",
    title: "Bahas Soal",
    subtitle: "Tanya-jawab soal TWK, TIU, TKP & SKB",
    welcomePin:
      "Lagi ketemu soal TWK, TIU Figural, TKP, atau SKB yang bikin bingung? Tulis di sini biar kita bedah bareng-bareng!",
  },
  {
    id: "formasi-berkas",
    label: "#formasi-berkas",
    title: "Formasi & Berkas",
    subtitle: "Syarat khusus instansi & tips Anti-TMS",
    welcomePin:
      "Tanya jawab soal syarat khusus instansi, akreditasi, ijazah, dan checklist berkas Anti-TMS SSCASN 2026 di sini ya!",
  },
] as const;

export type ChatChannelId = (typeof CHAT_CHANNELS)[number]["id"];

export function isValidChannel(val: string | null | undefined): val is ChatChannelId {
  return CHAT_CHANNELS.some((c) => c.id === val);
}

const INVISIBLE_OR_BIDI_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;

const SPAM_PATTERNS: RegExp[] = [
  /\b(slot\s*gacor|gacor\s*maxwin|maxwin|judol|judi\s*online|togel|sbobet|zeus\s*slot|pragmatic|scatter\s*hitam)\b/i,
  /\b(joki\s*cpns|joki\s*skd|joki\s*cat|joki\s*skb|jual\s*soal\s*bocor|bocoran\s*soal\s*bkn|ordal\s*cpns|jalur\s*dalam\s*cpns)\b/i,
  /\b(open\s*bo|vcs\s*murah|pinjol\s*cair|dana\s*kaget\s*gratis)\b/i,
];

const EXTERNAL_LINK_RE =
  /(https?:\/\/[^\s]+|www\.[^\s]+|\b(?:t\.me|wa\.me|bit\.ly|tinyurl\.com|s\.id|linktr\.ee|discord\.gg|youtu\.be)\/[^\s]+|\b(?:[a-z0-9-]+\.)+(?:com|net|org|id|co|io|gg|me|link|shop|pro|store|click|cc|ru|pw|xyz|top|site|online|vip|bet|casino|info)\b)/gi;

export function stripUnsafeControlChars(input: string): string {
  return input.replace(INVISIBLE_OR_BIDI_RE, "");
}

export function isReservedDisplayName(name: string): boolean {
  const normalized = stripUnsafeControlChars(name).normalize("NFKC").trim();
  return /^(admin|administrator|mimin|moderator|mod\b|official|staff|cs\s*cpns|cpnsbisa)/i.test(
    normalized
  );
}

function isAllowedCommunityLink(rawMatch: string): boolean {
  const cleaned = rawMatch.trim().replace(/[.,!?)]+$/, "");
  if (!cleaned) return false;
  const withScheme = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password || parsed.port) return false;
    const host = parsed.hostname.toLowerCase();
    if (host === "cpnsbisa.com" || host === "cpnsbisa.web.id" || host === "sscasn.bkn.go.id") {
      return true;
    }
    if (
      host === "discord.gg" &&
      parsed.pathname.toLowerCase().replace(/\/+$/, "") === "/eqbhjgkwhn" &&
      !parsed.search &&
      !parsed.hash
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function checkModerationPolicy(
  raw: string,
  isAdmin: boolean
): { ok: true; cleaned: string } | { ok: false; error: string } {
  const cleaned = stripUnsafeControlChars(raw)
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();

  if (cleaned.length < 1) {
    return { ok: false, error: "Pesan tidak boleh kosong." };
  }

  if (cleaned.length > 4000) {
    return { ok: false, error: "Teks terlalu panjang untuk diproses." };
  }

  // Normalize NFKC for anti-spam & link inspection (prevents fullwidth/homoglyph evasion)
  const inspectText = cleaned.normalize("NFKC");
  const collapsedSpaces = inspectText.replace(/[\s._-]+/g, " ");

  // Block excessive repeated characters (e.g., "aaaaaaaaaaaaaaa")
  if (/(.)\1{14,}/.test(inspectText)) {
    return { ok: false, error: "Pesan terdeteksi spam karakter berulang." };
  }

  if (!isAdmin) {
    for (const pat of SPAM_PATTERNS) {
      if (pat.test(inspectText) || pat.test(collapsedSpaces)) {
        return { ok: false, error: "Pesan diblokir oleh filter anti-spam komunitas." };
      }
    }

    const linkMatches = inspectText.match(EXTERNAL_LINK_RE);
    if (linkMatches) {
      for (const rawMatch of linkMatches) {
        if (!isAllowedCommunityLink(rawMatch)) {
          return {
            ok: false,
            error: "Link eksternal tidak diizinkan di chat untuk mencegah spam/phishing.",
          };
        }
      }
    }
  }

  return { ok: true, cleaned };
}

export function sanitizeAndValidateChatBody(
  raw: string,
  isAdmin: boolean
): { ok: true; body: string } | { ok: false; error: string } {
  if (typeof raw !== "string" || raw.length > 1500) {
    return { ok: false, error: "Pesan maksimal 320 karakter agar chat tetap rapi." };
  }
  const result = checkModerationPolicy(raw, isAdmin);
  if (!result.ok) return result;
  if (result.cleaned.length > 320) {
    return { ok: false, error: "Pesan maksimal 320 karakter agar chat tetap rapi." };
  }
  return { ok: true, body: result.cleaned };
}
