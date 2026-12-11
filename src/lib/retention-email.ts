import crypto from "node:crypto";

export type RetentionCampaignId =
  | "h3-deadline"
  | "weekly-tryout"
  | "first-tryout-nudge";

const DEFAULT_BASE_URL = "https://cpnsbisa.com";
const DEFAULT_EMAIL_FROM = "CPNSbisa! <noreply@cpnsbisa.com>";
const RESEND_ENDPOINT = "https://api.resend.com/emails";

function resolveSecret(): string {
  const envSecret = process.env.JWT_SECRET?.trim() || "";
  if (envSecret.length >= 32) {
    return envSecret;
  }
  const allowDev =
    process.env.NODE_ENV === "development" ||
    process.env.NODE_ENV === "test" ||
    process.env.ALLOW_DEV_FALLBACK_SECRET?.trim() === "1";
  if (!allowDev) {
    throw new Error(
      "JWT_SECRET environment variable must be at least 32 characters in production."
    );
  }
  return envSecret || "cpnsbisa-local-dev-secret-change-in-production-2026";
}

export function resolveAppBaseUrl(): string {
  return (process.env.APP_BASE_URL?.trim() || DEFAULT_BASE_URL).replace(/\/+$/, "");
}

export function signDigestUnsubscribe(userId: string): string {
  return crypto
    .createHmac("sha256", resolveSecret())
    .update(`digest-unsub:v1:${userId}`)
    .digest("hex")
    .slice(0, 32);
}

export function verifyDigestUnsubscribe(userId: string, sig: string): boolean {
  if (!userId || !sig) return false;
  const expected = signDigestUnsubscribe(userId);
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(sig.trim(), "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function buildDigestUnsubscribeUrl(userId: string): string {
  const sig = signDigestUnsubscribe(userId);
  return `${resolveAppBaseUrl()}/api/email/unsubscribe?u=${encodeURIComponent(userId)}&s=${encodeURIComponent(sig)}`;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface RetentionEmailDraft {
  subject: string;
  html: string;
  text: string;
}

export function buildRetentionEmail(opts: {
  campaign: RetentionCampaignId;
  userId: string;
  name: string;
  targetInstansi?: string | null;
  submittedAttempts?: number;
  streakDays?: number;
}): RetentionEmailDraft {
  const baseUrl = resolveAppBaseUrl();
  const safeName = escapeHtml(opts.name.trim() || "Pejuang CPNS");
  const plainName = opts.name.trim() || "Pejuang CPNS";
  const unsubUrl = buildDigestUnsubscribeUrl(opts.userId);
  const profileUrl = `${baseUrl}/profile`;

  let badge = "PENGINGAT CPNS 2026";
  let subject = "Update Persiapan CPNS 2026 dari CPNSbisa!";
  let heading = "Lanjutkan Persiapan CPNS 2026";
  let intro = "";
  let bullets: string[] = [];
  let ctaLabel = "Buka Dashboard CPNSbisa!";
  let ctaUrl = `${baseUrl}/dashboard`;

  if (opts.campaign === "h3-deadline") {
    badge = "DEADLINE 21 DESEMBER 2026";
    subject = "Pengingat Penting: Cek Risiko TMS Sebelum Pendaftaran CPNS 2026 Tutup";
    heading = "Jangan Klik Akhiri Pendaftaran Sebelum Cek 10 Titik Rawan TMS";
    intro = `Halo ${safeName}, penutupan pendaftaran SSCASN CPNS 2026 tinggal hitungan hari (21 Desember 2026). Sebelum mengunci Resume di portal SSCASN${
      opts.targetInstansi ? ` untuk target ${escapeHtml(opts.targetInstansi)}` : ""
    }, pastikan 10 titik rawan TMS sudah lolos pengecekan:`;
    bullets = [
      "Audit 60 detik di /cek-tms (prodi ijazah, akreditasi tanggal lulus, usia, dan format PDF).",
      "Simulasikan posisi kotak e-Meterai agar tanda tangan tidak menimpa QR code di /alat-berkas.",
      "Pastikan redaksi Surat Lamaran dan Surat Pernyataan 2026 sesuai format instansi di /generator-surat.",
    ];
    ctaLabel = "Mulai Cek Risiko TMS 60 Detik";
    ctaUrl = `${baseUrl}/cek-tms`;
  } else if (opts.campaign === "first-tryout-nudge") {
    badge = "MISI HARI 1 SKD 2026";
    subject = "Mulai Skor SKD Pertamamu dalam 3 Menit (Tanpa Harus 110 Soal)";
    heading = "Cukup 3 Menit untuk Aktifkan Radar Skor SKD Kamu";
    intro = `Halo ${safeName}, akun CPNSbisa! kamu sudah aktif, tetapi kamu belum mencatat sesi latihan pertama. Kamu tidak perlu langsung mengerjakan 110 soal; mulai saja dari pemanasan singkat hari ini:`;
    bullets = [
      "Kuis Harian 5 Soal (3 menit): langsung melatih 2 TWK, 2 TIU, dan 1 TKP plus mengaktifkan streak belajar.",
      "Tes Diagnostik SKD 15 Soal (10 menit): proyeksi langsung status Passing Grade KepmenPANRB 674/2026.",
      "Tryout Akbar HOTS Ekstrem Seri 3 (110 Soal) & Mode Tampilan Klasik CAT BKN saat kamu sudah siap.",
    ];
    ctaLabel = "Kerjakan Kuis 5 Soal (3 Menit)";
    ctaUrl = `${baseUrl}/daily`;
  } else {
    badge = "DIGEST MINGGUAN CPNSBISA!";
    subject = "Baru Live: Tryout HOTS Ekstrem Seri 3 (110 Soal) & Mode Klasik CAT BKN";
    heading = "Latihan Minggu Ini Menuju SKD CAT Februari 2027";
    const statsNote =
      typeof opts.submittedAttempts === "number" && opts.submittedAttempts > 0
        ? `Kamu sudah menuntaskan ${opts.submittedAttempts} sesi tryout${
            opts.streakDays ? ` dengan streak ${opts.streakDays} hari` : ""
          }.`
        : "Siap menguji ketajaman penalaranmu minggu ini?";
    intro = `Halo ${safeName}, ${statsNote} Berikut pembaruan terbaru yang sudah live gratis di CPNSbisa!:`;
    bullets = [
      "Tryout Akbar SKD 2026: HOTS Ekstrem Seri 3 (110 Soal Ultra Kompleks) sesuai KepmenPANRB 674/2026.",
      "Mode Tampilan Klasik CAT BKN 1:1 di ruang ujian agar mental sudah terbiasa sebelum hari-H.",
      "Smart Review Soal Salah (H+1 / H+3 / H+7) di /drill/wrong agar kesalahan lama tidak terulang.",
    ];
    ctaLabel = "Kerjakan Tryout HOTS Seri 3";
    ctaUrl = `${baseUrl}/tryouts/skd`;
  }

  const htmlBullets = bullets
    .map(
      (b) =>
        `<li style="margin:0 0 10px;font-size:14px;line-height:1.55;color:#24322D;">${escapeHtml(b)}</li>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="id">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#FAF9F5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#101A17;">
  <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E3DB;border-radius:16px;padding:28px 24px;">
    <div style="font-size:18px;font-weight:800;color:#101A17;margin-bottom:14px;">CPNS<span style="color:#117560;">bisa!</span></div>
    <div style="display:inline-block;background:#EBF3EF;border:1px solid #C6DED4;color:#0F6855;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:700;padding:4px 10px;border-radius:6px;margin-bottom:12px;">${badge}</div>
    <h1 style="margin:0 0 12px;font-size:21px;line-height:1.3;color:#101A17;">${escapeHtml(heading)}</h1>
    <p style="margin:0 0 16px;font-size:14px;line-height:1.65;color:#3B4A45;">${intro}</p>
    <ul style="margin:0 0 22px;padding-left:20px;">${htmlBullets}</ul>
    <div style="text-align:center;margin:0 0 24px;">
      <a href="${escapeHtml(ctaUrl)}" style="display:inline-block;background:#117560;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:700;padding:13px 24px;border-radius:10px;">${escapeHtml(ctaLabel)}</a>
    </div>
    <p style="margin:0;font-size:12px;line-height:1.6;color:#66756F;border-top:1px solid #E5E3DB;padding-top:14px;">
      Kamu menerima email ini karena pengingat belajar aktif di akun CPNSbisa! kamu.
      Atur preferensi kapan saja di <a href="${escapeHtml(profileUrl)}" style="color:#0F6855;">halaman Profil</a> atau
      <a href="${escapeHtml(unsubUrl)}" style="color:#0F6855;">berhenti berlangganan 1-klik di sini</a>.
    </p>
  </div>
</body>
</html>`;

  const text = [
    `Halo ${plainName},`,
    "",
    heading,
    "",
    ...bullets.map((b) => `- ${b}`),
    "",
    `${ctaLabel}: ${ctaUrl}`,
    "",
    `Atur preferensi email: ${profileUrl}`,
    `Berhenti berlangganan 1-klik: ${unsubUrl}`,
  ].join("\n");

  return { subject, html, text };
}

export async function sendResendRetentionEmail(opts: {
  to: string;
  draft: RetentionEmailDraft;
  unsubscribeUrl?: string;
}): Promise<{ ok: boolean; status: number; detail?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { ok: false, status: 500, detail: "RESEND_API_KEY belum dikonfigurasi." };
  }
  const from = process.env.EMAIL_FROM?.trim() || DEFAULT_EMAIL_FROM;
  const headers: Record<string, string> = {};
  if (opts.unsubscribeUrl) {
    headers["List-Unsubscribe"] = `<${opts.unsubscribeUrl}>`;
  }

  const res = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "User-Agent": "CPNSbisa-Retention/1.0",
    },
    body: JSON.stringify({
      from,
      to: [opts.to],
      subject: opts.draft.subject,
      html: opts.draft.html,
      text: opts.draft.text,
      ...(Object.keys(headers).length > 0 ? { headers } : {}),
    }),
  });

  const detail = await res.text().catch(() => "");
  return { ok: res.ok, status: res.status, detail: detail.slice(0, 300) };
}
