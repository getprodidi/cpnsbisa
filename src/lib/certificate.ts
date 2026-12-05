import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import QRCode from "qrcode";
import type { SubtestScoreMap } from "@/lib/scoring";

export interface CertificateSubtestItem {
  code: string;
  score: number;
  maxScore: number;
  passingGrade: number;
  passed: boolean;
}

export interface CertificatePayload {
  attemptId: string;
  certificateNo: string;
  userName: string;
  packageTitle: string;
  packageSlug: string;
  packageType: string;
  attemptNumber: number;
  totalScore: number;
  maxTotal: number;
  isPassed: boolean;
  submittedAt: Date;
  submittedDateLabel: string;
  durationLabel: string;
  strictMode: boolean;
  isProctorVerified: boolean;
  violationCount: number;
  subtests: CertificateSubtestItem[];
  verifyUrl: string;
  fileName: string;
}

export interface AttemptForCertificate {
  id: string;
  attemptNumber: number;
  startedAt: Date;
  submittedAt: Date | null;
  status: string;
  totalScore: number;
  subtestScoresJson: string;
  isPassed: boolean;
  strictMode: boolean;
  violationCount: number;
  isProctorVerified: boolean;
  user: {
    name: string;
  };
  package: {
    title: string;
    slug: string;
    type: string;
  };
}

const SITE_BASE_URL = "https://cpnsbisa.web.id";

export function buildCertificateNo(
  packageType: string,
  attemptNumber: number,
  attemptId: string
): string {
  const safeType = packageType.replace(/[^A-Z0-9]/gi, "").toUpperCase() || "CAT";
  const tail = attemptId.slice(-8).toUpperCase();
  return `CPNSBISA-${safeType}-${attemptNumber}-${tail}`;
}

export function buildCertificateVerifyUrl(attemptId: string): string {
  return `${SITE_BASE_URL}/sertifikat/verifikasi/${attemptId}`;
}

export function buildCertificatePayload(attempt: AttemptForCertificate): CertificatePayload {
  let subtestScores: SubtestScoreMap = {};
  try {
    subtestScores = JSON.parse(attempt.subtestScoresJson);
  } catch {
    subtestScores = {};
  }

  const subtests: CertificateSubtestItem[] = Object.entries(subtestScores).map(
    ([code, stat]) => ({
      code,
      score: stat.score,
      maxScore: stat.maxScore,
      passingGrade: stat.passingGrade,
      passed: stat.passed,
    })
  );

  const maxTotal = subtests.reduce((sum, s) => sum + s.maxScore, 0);
  const submittedAt = attempt.submittedAt || attempt.startedAt;
  const elapsedSec = attempt.submittedAt
    ? Math.max(1, Math.round((attempt.submittedAt.getTime() - attempt.startedAt.getTime()) / 1000))
    : 0;
  const elapsedMin = Math.floor(elapsedSec / 60);
  const elapsedRemSec = elapsedSec % 60;
  const durationLabel = `${elapsedMin}m ${String(elapsedRemSec).padStart(2, "0")}d`;

  const submittedDateLabel = submittedAt.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const certificateNo = buildCertificateNo(
    attempt.package.type,
    attempt.attemptNumber,
    attempt.id
  );
  const verifyUrl = buildCertificateVerifyUrl(attempt.id);

  const safeSlug = attempt.package.slug
    .replace(/[^a-z0-9-]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const fileName = `Sertifikat-CPNSbisa-${safeSlug || "Tryout"}-${attempt.id.slice(-6).toUpperCase()}.pdf`;

  return {
    attemptId: attempt.id,
    certificateNo,
    userName: attempt.user.name,
    packageTitle: attempt.package.title,
    packageSlug: attempt.package.slug,
    packageType: attempt.package.type,
    attemptNumber: attempt.attemptNumber,
    totalScore: attempt.totalScore,
    maxTotal,
    isPassed: attempt.isPassed,
    submittedAt,
    submittedDateLabel,
    durationLabel,
    strictMode: attempt.strictMode,
    isProctorVerified: attempt.isProctorVerified,
    violationCount: attempt.violationCount,
    subtests,
    verifyUrl,
    fileName,
  };
}

export async function generateCertificateQrDataUrl(verifyUrl: string): Promise<string> {
  return QRCode.toDataURL(verifyUrl, {
    width: 240,
    margin: 1,
    errorCorrectionLevel: "M",
    color: {
      dark: "#0D1F1B",
      light: "#FFFFFF",
    },
  });
}

/**
 * WinAnsi-safe sanitizer so StandardFonts in pdf-lib never throw on rare Unicode symbols.
 */
function toWinAnsi(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function drawCenteredText(
  page: PDFPage,
  text: string,
  centerX: number,
  y: number,
  font: PDFFont,
  size: number,
  color: ReturnType<typeof rgb>
) {
  const safe = toWinAnsi(text);
  const textWidth = font.widthOfTextAtSize(safe, size);
  page.drawText(safe, {
    x: centerX - textWidth / 2,
    y,
    size,
    font,
    color,
  });
}

function fitFontSize(
  text: string,
  font: PDFFont,
  maxWidth: number,
  preferredSize: number,
  minSize: number
): number {
  const safe = toWinAnsi(text);
  let size = preferredSize;
  while (size > minSize && font.widthOfTextAtSize(safe, size) > maxWidth) {
    size -= 1;
  }
  return size;
}

function truncateText(text: string, font: PDFFont, size: number, maxWidth: number): string {
  const safe = toWinAnsi(text);
  if (font.widthOfTextAtSize(safe, size) <= maxWidth) return safe;
  let cut = safe;
  while (cut.length > 4 && font.widthOfTextAtSize(`${cut}...`, size) > maxWidth) {
    cut = cut.slice(0, -1).trimEnd();
  }
  return `${cut}...`;
}

/**
 * Generates an archival-grade A4 Landscape (297mm x 210mm) vector PDF certificate
 * with embedded verification QR code. Lightweight (~18 KB, pure Node.js, zero Chromium).
 */
export async function generateCertificatePdf(cert: CertificatePayload): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`Sertifikat Kelulusan Tryout - ${toWinAnsi(cert.userName)}`);
  pdfDoc.setAuthor("CPNSbisa!");
  pdfDoc.setSubject(`Sertifikat Kelulusan ${toWinAnsi(cert.packageTitle)}`);
  pdfDoc.setCreator("CPNSbisa! Digital Certificate Engine");
  pdfDoc.setCreationDate(cert.submittedAt);

  // A4 Landscape in PDF points (1 pt = 1/72 in): 841.89 x 595.28
  const W = 841.89;
  const H = 595.28;
  const page = pdfDoc.addPage([W, H]);

  const fontSans = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontSansBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontSerifBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const fontMonoBold = await pdfDoc.embedFont(StandardFonts.CourierBold);

  // CPNSbisa! Design System palette (DESIGN.md: Botanical Pine + Bright Mint)
  const C_WHITE = rgb(1, 1, 1);
  const C_PAPER_TINT = rgb(0.973, 0.98, 0.976); // #F8FAF9
  const C_ROYAL = rgb(0.067, 0.459, 0.376); // #117560
  const C_COBALT_SOFT = rgb(0.902, 0.957, 0.941); // #E6F4F0
  const C_LIME = rgb(0.369, 0.918, 0.831); // #5EEAD4
  const C_NAVY = rgb(0.039, 0.122, 0.106); // #0A1F1B
  const C_INK = rgb(0.051, 0.122, 0.106); // #0D1F1B
  const C_MUTED = rgb(0.286, 0.376, 0.353); // #49605A
  const C_BORDER = rgb(0.867, 0.902, 0.878); // #DDE6E0
  const C_GREEN = rgb(0.082, 0.502, 0.239); // #15803D
  const C_GREEN_BG = rgb(0.863, 0.988, 0.906); // #DCFCE7
  const C_GOLD = rgb(0.706, 0.325, 0.035); // #B45309

  // Full white background
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: C_WHITE });

  // Left signature CPNSbisa! vertical motif band
  page.drawRectangle({ x: 0, y: 0, width: 22, height: H, color: C_ROYAL });
  page.drawRectangle({ x: 22, y: 0, width: 4.5, height: H, color: C_LIME });

  // Outer formal double frame (right of brand band)
  const frameX = 42;
  const frameY = 24;
  const frameW = W - frameX - 24;
  const frameH = H - frameY * 2;

  page.drawRectangle({
    x: frameX,
    y: frameY,
    width: frameW,
    height: frameH,
    borderColor: C_ROYAL,
    borderWidth: 1.8,
  });
  page.drawRectangle({
    x: frameX + 6,
    y: frameY + 6,
    width: frameW - 12,
    height: frameH - 12,
    borderColor: C_BORDER,
    borderWidth: 0.9,
  });

  // Subtle corner accents inside frame
  const cornerLen = 14;
  const ix1 = frameX + 6;
  const iy1 = frameY + 6;
  const ix2 = frameX + frameW - 6;
  const iy2 = frameY + frameH - 6;
  for (const [cx, cy, dx, dy] of [
    [ix1, iy2, 1, -1],
    [ix2, iy2, -1, -1],
    [ix1, iy1, 1, 1],
    [ix2, iy1, -1, 1],
  ]) {
    page.drawLine({
      start: { x: cx, y: cy },
      end: { x: cx + dx * cornerLen, y: cy },
      thickness: 2.2,
      color: C_ROYAL,
    });
    page.drawLine({
      start: { x: cx, y: cy },
      end: { x: cx, y: cy + dy * cornerLen },
      thickness: 2.2,
      color: C_ROYAL,
    });
  }

  const contentLeft = frameX + 28;
  const contentRight = frameX + frameW - 28;
  const contentW = contentRight - contentLeft;
  const centerX = contentLeft + contentW / 2;

  // --- HEADER ROW ---
  const topY = H - 68;

  // Geometric CPNSbisa! shield badge mark (vector)
  const markX = contentLeft;
  const markY = topY - 12;
  page.drawRectangle({
    x: markX,
    y: markY,
    width: 30,
    height: 30,
    color: C_ROYAL,
  });
  page.drawRectangle({
    x: markX + 15,
    y: markY,
    width: 15,
    height: 30,
    color: C_NAVY,
  });
  page.drawLine({
    start: { x: markX + 7, y: markY + 14 },
    end: { x: markX + 13, y: markY + 8 },
    thickness: 2.5,
    color: C_LIME,
  });
  page.drawLine({
    start: { x: markX + 13, y: markY + 8 },
    end: { x: markX + 23, y: markY + 21 },
    thickness: 2.5,
    color: C_LIME,
  });

  page.drawText("CPNSbisa!", {
    x: markX + 38,
    y: topY + 2,
    size: 16,
    font: fontSansBold,
    color: C_NAVY,
  });
  page.drawText("PLATFORM SIMULASI CAT CPNS INDONESIA", {
    x: markX + 38,
    y: topY - 11,
    size: 7.5,
    font: fontSansBold,
    color: C_MUTED,
  });

  // Top-right: Certificate Number & Integrity Mode Badge
  const certNoLabel = "NO. SERTIFIKAT";
  const certNoLabelW = fontSansBold.widthOfTextAtSize(certNoLabel, 7.5);
  page.drawText(certNoLabel, {
    x: contentRight - certNoLabelW,
    y: topY + 10,
    size: 7.5,
    font: fontSansBold,
    color: C_MUTED,
  });

  const certNoSafe = toWinAnsi(cert.certificateNo);
  const certNoW = fontMonoBold.widthOfTextAtSize(certNoSafe, 10.5);
  page.drawText(certNoSafe, {
    x: contentRight - certNoW,
    y: topY - 3,
    size: 10.5,
    font: fontMonoBold,
    color: C_ROYAL,
  });

  const modeBadgeText = cert.isProctorVerified
    ? "TERVERIFIKASI MODE KETAT BKN"
    : cert.strictMode
      ? "SIMULASI CAT MODE KETAT BKN"
      : "SIMULASI CAT STANDAR";
  const modeBadgeW = fontSansBold.widthOfTextAtSize(modeBadgeText, 7.5) + 16;
  const modeBg = cert.isProctorVerified ? C_GREEN_BG : C_COBALT_SOFT;
  const modeFg = cert.isProctorVerified ? C_GREEN : C_ROYAL;
  page.drawRectangle({
    x: contentRight - modeBadgeW,
    y: topY - 24,
    width: modeBadgeW,
    height: 16,
    color: modeBg,
    borderColor: modeFg,
    borderWidth: 0.6,
  });
  page.drawText(modeBadgeText, {
    x: contentRight - modeBadgeW + 8,
    y: topY - 18.5,
    size: 7.5,
    font: fontSansBold,
    color: modeFg,
  });

  // Subtle horizontal divider under header
  page.drawLine({
    start: { x: contentLeft, y: topY - 34 },
    end: { x: contentRight, y: topY - 34 },
    thickness: 0.8,
    color: C_BORDER,
  });

  // --- HERO CERTIFICATE STATEMENT ---
  const heroTop = topY - 62;
  drawCenteredText(
    page,
    "SERTIFIKAT KELULUSAN TRYOUT",
    centerX,
    heroTop,
    fontSansBold,
    13.5,
    C_ROYAL
  );

  // Thin accent rule under title
  page.drawLine({
    start: { x: centerX - 74, y: heroTop - 8 },
    end: { x: centerX + 74, y: heroTop - 8 },
    thickness: 1.8,
    color: C_GOLD,
  });

  drawCenteredText(
    page,
    "Diberikan kepada:",
    centerX,
    heroTop - 28,
    fontSans,
    10.5,
    C_MUTED
  );

  // Participant Name (prominent serif bold, auto-fit)
  const nameSize = fitFontSize(cert.userName, fontSerifBold, contentW - 40, 32, 18);
  const nameY = heroTop - 64;
  drawCenteredText(page, cert.userName, centerX, nameY, fontSerifBold, nameSize, C_INK);

  const nameW = Math.min(
    contentW - 80,
    Math.max(200, fontSerifBold.widthOfTextAtSize(toWinAnsi(cert.userName), nameSize) + 28)
  );
  page.drawLine({
    start: { x: centerX - nameW / 2, y: nameY - 8 },
    end: { x: centerX + nameW / 2, y: nameY - 8 },
    thickness: 0.9,
    color: C_BORDER,
  });

  // Certification statement
  drawCenteredText(
    page,
    "Telah menyelesaikan dan dinyatakan LULUS NILAI AMBANG BATAS (Passing Grade) pada:",
    centerX,
    nameY - 28,
    fontSans,
    10.5,
    C_MUTED
  );

  const pkgDisplay = truncateText(
    `${cert.packageTitle} (Percobaan #${cert.attemptNumber})`,
    fontSansBold,
    12.5,
    contentW - 24
  );
  drawCenteredText(page, pkgDisplay, centerX, nameY - 46, fontSansBold, 12.5, C_INK);

  // --- SCORE SUMMARY & SUBTEST BREAKDOWN BAND ---
  const bandY = 178;
  const bandH = 114;
  page.drawRectangle({
    x: contentLeft,
    y: bandY,
    width: contentW,
    height: bandH,
    color: C_PAPER_TINT,
    borderColor: C_BORDER,
    borderWidth: 1,
  });

  // Left total score box
  const totalBoxW = 192;
  page.drawRectangle({
    x: contentLeft + 12,
    y: bandY + 12,
    width: totalBoxW,
    height: bandH - 24,
    color: C_NAVY,
  });

  page.drawText("TOTAL SKOR AKHIR", {
    x: contentLeft + 24,
    y: bandY + bandH - 30,
    size: 8,
    font: fontSansBold,
    color: C_LIME,
  });

  const scoreStr = String(cert.totalScore);
  page.drawText(scoreStr, {
    x: contentLeft + 24,
    y: bandY + 46,
    size: 32,
    font: fontSansBold,
    color: C_WHITE,
  });
  const scoreStrW = fontSansBold.widthOfTextAtSize(scoreStr, 32);
  page.drawText(`/ ${cert.maxTotal}`, {
    x: contentLeft + 28 + scoreStrW,
    y: bandY + 50,
    size: 13,
    font: fontSansBold,
    color: rgb(0.796, 0.835, 0.882),
  });

  // Status pill inside total box
  const passedLabel = "LULUS AMBANG BATAS";
  const passedPillW = fontSansBold.widthOfTextAtSize(passedLabel, 7.5) + 14;
  page.drawRectangle({
    x: contentLeft + 24,
    y: bandY + 22,
    width: passedPillW,
    height: 16,
    color: C_GREEN,
  });
  page.drawText(passedLabel, {
    x: contentLeft + 31,
    y: bandY + 27,
    size: 7.5,
    font: fontSansBold,
    color: C_WHITE,
  });

  // Right subtest cards (evenly distributed: 3 cols for SKD TWK/TIU/TKP, or N cols)
  const subtestsToDraw = cert.subtests.slice(0, 4);
  const gridLeft = contentLeft + totalBoxW + 24;
  const gridW = contentRight - 12 - gridLeft;
  const colCount = Math.max(1, subtestsToDraw.length);
  const colGap = 10;
  const cardW = (gridW - colGap * (colCount - 1)) / colCount;
  const cardH = bandH - 24;

  subtestsToDraw.forEach((st, idx) => {
    const cx = gridLeft + idx * (cardW + colGap);
    const cy = bandY + 12;

    page.drawRectangle({
      x: cx,
      y: cy,
      width: cardW,
      height: cardH,
      color: C_WHITE,
      borderColor: C_BORDER,
      borderWidth: 0.9,
    });

    // Top accent strip per subtest card
    page.drawRectangle({
      x: cx,
      y: cy + cardH - 3.5,
      width: cardW,
      height: 3.5,
      color: st.passed ? C_GREEN : C_ROYAL,
    });

    page.drawText(toWinAnsi(st.code), {
      x: cx + 12,
      y: cy + cardH - 22,
      size: 11,
      font: fontSansBold,
      color: C_ROYAL,
    });

    const pillTxt = "LULUS PG";
    const pillW = fontSansBold.widthOfTextAtSize(pillTxt, 6.8) + 10;
    page.drawRectangle({
      x: cx + cardW - pillW - 10,
      y: cy + cardH - 24,
      width: pillW,
      height: 13,
      color: C_GREEN_BG,
    });
    page.drawText(pillTxt, {
      x: cx + cardW - pillW - 5,
      y: cy + cardH - 20,
      size: 6.8,
      font: fontSansBold,
      color: C_GREEN,
    });

    const valStr = String(st.score);
    page.drawText(valStr, {
      x: cx + 12,
      y: cy + 32,
      size: 24,
      font: fontSansBold,
      color: C_INK,
    });
    const valW = fontSansBold.widthOfTextAtSize(valStr, 24);
    page.drawText(`/ ${st.maxScore}`, {
      x: cx + 15 + valW,
      y: cy + 35,
      size: 10,
      font: fontSans,
      color: C_MUTED,
    });

    page.drawText(`Ambang Batas: ${st.passingGrade}`, {
      x: cx + 12,
      y: cy + 13,
      size: 8.5,
      font: fontSans,
      color: C_MUTED,
    });
  });

  // --- FOOTER ROW (3 BALANCED COLUMNS) ---
  const footerTop = 148;

  // Left: Metadata & official disclaimer
  page.drawText("DITERBITKAN SECARA DIGITAL", {
    x: contentLeft,
    y: footerTop,
    size: 7.5,
    font: fontSansBold,
    color: C_MUTED,
  });
  page.drawText(toWinAnsi(cert.submittedDateLabel), {
    x: contentLeft,
    y: footerTop - 15,
    size: 11,
    font: fontSansBold,
    color: C_INK,
  });
  page.drawText(toWinAnsi(`Durasi pengerjaan: ${cert.durationLabel}`), {
    x: contentLeft,
    y: footerTop - 30,
    size: 8.5,
    font: fontSans,
    color: C_MUTED,
  });
  page.drawText("Bukti kelulusan simulasi mandiri di CPNSbisa!.", {
    x: contentLeft,
    y: footerTop - 48,
    size: 7.5,
    font: fontSans,
    color: C_MUTED,
  });
  page.drawText("Bukan dokumen resmi kelulusan seleksi BKN.", {
    x: contentLeft,
    y: footerTop - 59,
    size: 7.5,
    font: fontSans,
    color: C_MUTED,
  });

  // Center: Digital Seal + Signature Block
  const sigCenterX = centerX + 12;
  // Circular vector seal
  page.drawCircle({
    x: sigCenterX - 66,
    y: footerTop - 28,
    size: 26,
    color: C_COBALT_SOFT,
    borderColor: C_ROYAL,
    borderWidth: 1.5,
  });
  page.drawCircle({
    x: sigCenterX - 66,
    y: footerTop - 28,
    size: 21,
    borderColor: C_ROYAL,
    borderWidth: 0.6,
  });
  drawCenteredText(page, "CPNSBISA", sigCenterX - 66, footerTop - 24, fontSansBold, 6.5, C_ROYAL);
  drawCenteredText(page, "VALID", sigCenterX - 66, footerTop - 34, fontSansBold, 7.5, C_GREEN);

  // Signature line and title
  page.drawLine({
    start: { x: sigCenterX - 24, y: footerTop - 32 },
    end: { x: sigCenterX + 94, y: footerTop - 32 },
    thickness: 0.9,
    color: C_INK,
  });
  page.drawText("Tim Akademik CPNSbisa!", {
    x: sigCenterX - 24,
    y: footerTop - 45,
    size: 9.5,
    font: fontSansBold,
    color: C_INK,
  });
  page.drawText("Penyelenggara Simulasi CAT", {
    x: sigCenterX - 24,
    y: footerTop - 57,
    size: 8,
    font: fontSans,
    color: C_MUTED,
  });

  // Right: Verification QR Code box
  const qrPngBuffer = await QRCode.toBuffer(cert.verifyUrl, {
    type: "png",
    width: 240,
    margin: 1,
    errorCorrectionLevel: "M",
    color: {
      dark: "#0D1F1B",
      light: "#FFFFFF",
    },
  });
  const qrImage = await pdfDoc.embedPng(qrPngBuffer);

  const qrBoxSize = 72;
  const qrBoxX = contentRight - qrBoxSize;
  const qrBoxY = footerTop - 62;

  page.drawRectangle({
    x: qrBoxX - 4,
    y: qrBoxY - 4,
    width: qrBoxSize + 8,
    height: qrBoxSize + 8,
    color: C_WHITE,
    borderColor: C_BORDER,
    borderWidth: 0.9,
  });
  page.drawImage(qrImage, {
    x: qrBoxX,
    y: qrBoxY,
    width: qrBoxSize,
    height: qrBoxSize,
  });

  const qrLabel = "VERIFIKASI KEASLIAN";
  const qrLabelW = fontSansBold.widthOfTextAtSize(qrLabel, 7.5);
  page.drawText(qrLabel, {
    x: qrBoxX - 14 - qrLabelW,
    y: footerTop - 8,
    size: 7.5,
    font: fontSansBold,
    color: C_ROYAL,
  });

  const qrSub1 = "Pindai kode QR untuk cek";
  const qrSub1W = fontSans.widthOfTextAtSize(qrSub1, 7.5);
  page.drawText(qrSub1, {
    x: qrBoxX - 14 - qrSub1W,
    y: footerTop - 21,
    size: 7.5,
    font: fontSans,
    color: C_MUTED,
  });

  const qrSub2 = "keaslian skor di server";
  const qrSub2W = fontSans.widthOfTextAtSize(qrSub2, 7.5);
  page.drawText(qrSub2, {
    x: qrBoxX - 14 - qrSub2W,
    y: footerTop - 32,
    size: 7.5,
    font: fontSans,
    color: C_MUTED,
  });

  const qrUrlShort = "cpnsbisa.web.id";
  const qrUrlW = fontMonoBold.widthOfTextAtSize(qrUrlShort, 8);
  page.drawText(qrUrlShort, {
    x: qrBoxX - 14 - qrUrlW,
    y: footerTop - 48,
    size: 8,
    font: fontMonoBold,
    color: C_INK,
  });

  return pdfDoc.save();
}
