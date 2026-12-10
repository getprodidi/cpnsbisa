import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export interface BknTahapanStage {
  id: string;
  nama: string;
  urutan: number;
  tanggalMulai: string; // "YYYY-MM-DD HH:mm:ss" (WIB)
  tanggalAkhir: string; // "YYYY-MM-DD HH:mm:ss" (WIB)
  tanggalMulaiIso: string; // ISO with +07:00
  tanggalAkhirIso: string; // ISO with +07:00
  link: string | null;
}

export interface BknInstansiSchedule {
  rekrutmenId: string;
  instansiId: string;
  instansiNama: string;
  jenisPengadaan: string;
  portalLink: string | null;
  tahapan: BknTahapanStage[];
}

export interface BknEventScheduleGroup {
  eventId: string;
  eventNama: string;
  eventTahun: string;
  jenisPengadaanList: string[];
  instansi: BknInstansiSchedule[];
}

export interface BknTahapanResponse {
  fetchedAt: number;
  events: BknEventScheduleGroup[];
}

export interface CasnNasionalSchedule {
  fetchedAt: number;
  eventId: string;
  eventNama: string;
  eventTahun: string;
  instansiCount: number;
  tahapan: BknTahapanStage[];
  instansiPortals: Array<{
    instansiNama: string;
    portalLink: string | null;
  }>;
}

interface RawBknTahapanItem {
  id: string;
  nama: string | null;
  link: string | null;
  urutan: number | null;
  tanggal_mulai: string | null;
  tanggal_akhir: string | null;
}

interface RawBknRecord {
  event_id: string;
  event_nama: string;
  event_tahun: string;
  jenis_pengadaan_nama?: string;
  rekrutmen_id: string;
  rekrutmen_instansi_id: string;
  rekrutmen_instansi_nama: string;
  rekrutmen_tahapan?: RawBknTahapanItem[];
}

const BKN_TAHAPAN_URL = "https://api-rekrutmen.bkn.go.id/portal/api/tahapan";
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes (with disk-backed Stale-While-Revalidate)
const FAILURE_COOLDOWN_MS = 2 * 60 * 1000; // 2-minute backoff when stale cache is already available
const FETCH_TIMEOUT_MS = 12_000; // Covers full ~4 MB body read, not only response headers
const DISK_CACHE_DIR = path.join(os.tmpdir(), "cpnsbisa-bkn-cache");
const TAHAPAN_CACHE_FILE = path.join(DISK_CACHE_DIR, "tahapan.json");

const globalTahapan = globalThis as unknown as {
  __cpnsBknTahapanCache?: BknTahapanResponse;
  __cpnsBknTahapanInFlight?: Promise<BknTahapanResponse>;
  __cpnsBknTahapanLastFailureAt?: number;
};

async function fetchBknTahapanJsonOnce(): Promise<{ data?: RawBknRecord[] }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(BKN_TAHAPAN_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; CPNSbisa/1.7)",
        Accept: "application/json",
      },
      signal: controller.signal,
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`BKN tahapan API HTTP ${res.status}`);
    }

    return (await res.json()) as { data?: RawBknRecord[] };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchBknTahapanJsonWithRetry(): Promise<{ data?: RawBknRecord[] }> {
  try {
    return await fetchBknTahapanJsonOnce();
  } catch (firstErr) {
    // Upstream BKN occasionally drops mid-stream (UND_ERR_SOCKET); retry once after brief pause
    await new Promise((resolve) => setTimeout(resolve, 400));
    try {
      return await fetchBknTahapanJsonOnce();
    } catch {
      throw firstErr;
    }
  }
}

function isSafeTahapanCacheDir(): boolean {
  try {
    const stat = fs.lstatSync(DISK_CACHE_DIR);
    if (stat.isSymbolicLink() || !stat.isDirectory()) return false;
    if (typeof process.getuid === "function" && stat.uid !== process.getuid()) return false;
    return true;
  } catch {
    return false;
  }
}

function readTahapanDiskCache(): BknTahapanResponse | null {
  try {
    if (!isSafeTahapanCacheDir()) return null;
    if (!fs.existsSync(TAHAPAN_CACHE_FILE) || fs.lstatSync(TAHAPAN_CACHE_FILE).isSymbolicLink()) {
      return null;
    }
    const parsed = JSON.parse(fs.readFileSync(TAHAPAN_CACHE_FILE, "utf8")) as BknTahapanResponse;
    if (parsed && Array.isArray(parsed.events) && parsed.events.length > 0) {
      return parsed;
    }
  } catch {
    // ignore corrupt cache
  }
  return null;
}

function writeTahapanDiskCache(payload: BknTahapanResponse) {
  try {
    fs.mkdirSync(DISK_CACHE_DIR, { recursive: true, mode: 0o700 });
    if (!isSafeTahapanCacheDir()) return;
    if (fs.existsSync(TAHAPAN_CACHE_FILE) && fs.lstatSync(TAHAPAN_CACHE_FILE).isSymbolicLink()) {
      return;
    }
    const tmp = `${TAHAPAN_CACHE_FILE}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(payload), { encoding: "utf8", mode: 0o600 });
    fs.renameSync(tmp, TAHAPAN_CACHE_FILE);
  } catch {
    // ignore disk cache write failure
  }
}

function sanitizeHttpUrl(raw: string | null | undefined): string | null {
  const s = String(raw || "").trim();
  if (!s) return null;
  try {
    const u = new URL(s);
    if (u.protocol === "https:" || u.protocol === "http:") return u.toString();
    return null;
  } catch {
    return null;
  }
}

function toWibIso(raw: string | null | undefined): string {
  const s = String(raw || "").trim();
  // Format: "2026-11-27 23:59:00" -> "2026-11-27T23:59:00+07:00"
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s)) {
    return `${s.replace(" ", "T")}+07:00`;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    return `${s}T00:00:00+07:00`;
  }
  return "";
}

export async function getBknTahapanData(): Promise<BknTahapanResponse> {
  if (!globalTahapan.__cpnsBknTahapanCache) {
    const disk = readTahapanDiskCache();
    if (disk) globalTahapan.__cpnsBknTahapanCache = disk;
  }

  const cached = globalTahapan.__cpnsBknTahapanCache;
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached;
  }

  // If stale cache exists and upstream just failed recently, serve stale immediately without hammering BKN
  if (
    cached &&
    globalTahapan.__cpnsBknTahapanLastFailureAt &&
    Date.now() - globalTahapan.__cpnsBknTahapanLastFailureAt < FAILURE_COOLDOWN_MS
  ) {
    return cached;
  }

  if (!globalTahapan.__cpnsBknTahapanInFlight) {
    const task = (async (): Promise<BknTahapanResponse> => {
      try {
        const json = await fetchBknTahapanJsonWithRetry();
        const records = Array.isArray(json.data) ? json.data : [];

      const eventMap = new Map<
        string,
        {
          eventId: string;
          eventNama: string;
          eventTahun: string;
          jenisSet: Set<string>;
          instansi: BknInstansiSchedule[];
        }
      >();

      for (const rec of records) {
        const eventId = String(rec.event_id || "").trim();
        const eventNama = String(rec.event_nama || "").trim();
        if (!eventId || !eventNama) continue;

        let group = eventMap.get(eventId);
        if (!group) {
          group = {
            eventId,
            eventNama,
            eventTahun: String(rec.event_tahun || "2026").trim(),
            jenisSet: new Set<string>(),
            instansi: [],
          };
          eventMap.set(eventId, group);
        }

        const jenis = String(rec.jenis_pengadaan_nama || "CASN").trim();
        if (jenis) group.jenisSet.add(jenis);

        const rawStages = Array.isArray(rec.rekrutmen_tahapan) ? rec.rekrutmen_tahapan : [];
        let portalLink: string | null = null;

        const cleanStages: BknTahapanStage[] = [];
        for (const st of rawStages) {
          const validLink = sanitizeHttpUrl(st.link);
          if (!portalLink && validLink) portalLink = validLink;

          const namaClean = String(st.nama || "").replace(/\s+/g, " ").trim();
          if (!namaClean) continue; // Skip internal BKN stages with null nama

          const mulai = String(st.tanggal_mulai || "").trim();
          const akhir = String(st.tanggal_akhir || "").trim();
          if (!mulai || !akhir) continue;

          cleanStages.push({
            id: String(st.id || `${rec.rekrutmen_id}-${st.urutan ?? cleanStages.length}`),
            nama: namaClean,
            urutan: typeof st.urutan === "number" ? st.urutan : cleanStages.length + 1,
            tanggalMulai: mulai,
            tanggalAkhir: akhir,
            tanggalMulaiIso: toWibIso(mulai),
            tanggalAkhirIso: toWibIso(akhir),
            link: validLink,
          });
        }

        cleanStages.sort((a, b) => a.urutan - b.urutan);

        group.instansi.push({
          rekrutmenId: String(rec.rekrutmen_id || `${eventId}-${rec.rekrutmen_instansi_id}`),
          instansiId: String(rec.rekrutmen_instansi_id || ""),
          instansiNama: String(rec.rekrutmen_instansi_nama || "Instansi").trim(),
          jenisPengadaan: jenis,
          portalLink,
          tahapan: cleanStages,
        });
      }

      const events: BknEventScheduleGroup[] = Array.from(eventMap.values())
        .map((g) => ({
          eventId: g.eventId,
          eventNama: g.eventNama,
          eventTahun: g.eventTahun,
          jenisPengadaanList: Array.from(g.jenisSet),
          instansi: g.instansi.sort((a, b) =>
            a.instansiNama.localeCompare(b.instansiNama, "id")
          ),
        }))
        .sort((a, b) => {
          // Prioritize Seleksi CASN Nasional 2026 first!
          const aPri = a.eventNama.toLowerCase().includes("nasional") ? 0 : 1;
          const bPri = b.eventNama.toLowerCase().includes("nasional") ? 0 : 1;
          if (aPri !== bPri) return aPri - bPri;
          return b.instansi.length - a.instansi.length;
        });

      const payload: BknTahapanResponse = {
        fetchedAt: Date.now(),
        events,
      };
      globalTahapan.__cpnsBknTahapanCache = payload;
      globalTahapan.__cpnsBknTahapanLastFailureAt = undefined;
      if (events.length > 0) writeTahapanDiskCache(payload);
      return payload;
    } catch (err) {
      globalTahapan.__cpnsBknTahapanLastFailureAt = Date.now();
      const reason = err instanceof Error ? err.message : String(err);
      if (cached) {
        console.warn("BKN tahapan refresh skipped (serving cached data):", reason);
        return cached;
      }
      console.error("Failed fetching BKN tahapan API:", reason);
      return { fetchedAt: Date.now(), events: [] };
    } finally {
      globalTahapan.__cpnsBknTahapanInFlight = undefined;
    }
  })();

    globalTahapan.__cpnsBknTahapanInFlight = task;
  }

  // Stale-While-Revalidate: return cached disk/RAM schedule immediately while refreshing in background
  if (cached) {
    globalTahapan.__cpnsBknTahapanInFlight.catch(() => {});
    return cached;
  }

  return globalTahapan.__cpnsBknTahapanInFlight;
}

const CASN_NASIONAL_EVENT_ID = "01a1f6d0-b9de-7098-8ffc-ea929f5ad285";

export async function getCasnNasionalSchedule(): Promise<CasnNasionalSchedule | null> {
  const goBase = process.env.GO_API_BASE_URL?.trim().replace(/\/+$/, "");
  if (goBase) {
    try {
      const res = await fetch(`${goBase}/api/casn/tahapan/nasional`, {
        signal: AbortSignal.timeout(4000),
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as { schedule?: CasnNasionalSchedule | null };
        if (json && "schedule" in json) return json.schedule ?? null;
      }
    } catch {
      // Fallback to local BKN reader if Go backend is temporarily unavailable
    }
  }

  const data = await getBknTahapanData();
  const nasional =
    data.events.find((e) => e.eventId === CASN_NASIONAL_EVENT_ID) ||
    data.events.find((e) => e.eventNama.toLowerCase().includes("nasional")) ||
    data.events[0];

  if (!nasional || nasional.instansi.length === 0) return null;

  // All instansi in CASN Nasional 2026 share 1 uniform national schedule; pick the richest timeline
  const template = [...nasional.instansi].sort(
    (a, b) => b.tahapan.length - a.tahapan.length
  )[0];

  return {
    fetchedAt: data.fetchedAt,
    eventId: nasional.eventId,
    eventNama: nasional.eventNama,
    eventTahun: nasional.eventTahun,
    instansiCount: nasional.instansi.length,
    tahapan: template.tahapan.map((st) => ({
      ...st,
      link: null, // Instansi-specific portals are listed in the 22-instansi directory below
    })),
    instansiPortals: nasional.instansi.map((i) => ({
      instansiNama: i.instansiNama,
      portalLink: i.portalLink,
    })),
  };
}
