const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
// Monday anchor for weekly Tryout Akbar edition numbering
const ANCHOR_MONDAY_UTC_MS = Date.UTC(2026, 10, 30, 0, 0, 0) - WIB_OFFSET_MS;

export interface WeeklyAkbarWindow {
  editionNumber: number;
  startUtc: Date;
  endUtc: Date;
  rangeLabel: string;
  endsAtIso: string;
}

/**
 * Computes the active Mon 00:00 WIB -> Sun 23:59:59 WIB weekly window
 * for Tryout Akbar Nasional Mingguan.
 */
export function getCurrentWeeklyAkbarWindow(now = new Date()): WeeklyAkbarWindow {
  const wibNow = new Date(now.getTime() + WIB_OFFSET_MS);
  const day = wibNow.getUTCDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  const daysSinceMonday = (day + 6) % 7;

  const startWibMs = Date.UTC(
    wibNow.getUTCFullYear(),
    wibNow.getUTCMonth(),
    wibNow.getUTCDate() - daysSinceMonday,
    0,
    0,
    0
  );
  const endWibMs = startWibMs + 7 * 24 * 60 * 60 * 1000 - 1000;

  const startUtc = new Date(startWibMs - WIB_OFFSET_MS);
  const endUtc = new Date(endWibMs - WIB_OFFSET_MS);

  const weekDiff = Math.floor((startUtc.getTime() - ANCHOR_MONDAY_UTC_MS) / (7 * 24 * 60 * 60 * 1000));
  const editionNumber = Math.max(1, weekDiff + 1);

  const fmt = (d: Date) =>
    d.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      timeZone: "Asia/Jakarta",
    });

  return {
    editionNumber,
    startUtc,
    endUtc,
    rangeLabel: `${fmt(startUtc)} - ${fmt(endUtc)} WIB`,
    endsAtIso: endUtc.toISOString(),
  };
}
