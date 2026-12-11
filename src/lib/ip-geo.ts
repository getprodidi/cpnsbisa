import { isIP } from "node:net";

export interface IpGeoInfo {
  country: string;
  countryCode: string | null;
  city: string | null;
  isPrivate: boolean;
}

interface CacheEntry {
  info: IpGeoInfo;
  expiresAt: number;
}

const GEO_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours for resolved entries
const FAILURE_TTL_MS = 2 * 60 * 1000; // 2 minutes for transient failures (never poison cache for 24h)
const MAX_CACHE_ENTRIES = 2000;
const MAX_UNCACHED_LOOKUPS_PER_CALL = 100;
const GEOJS_BATCH_SIZE = 25;
const MAX_FALLBACK_LOOKUPS = 15;
const FALLBACK_CONCURRENCY = 5;
const GEO_USER_AGENT = "CPNSbisa-Admin-Geo/1.0";

const globalGeo = globalThis as unknown as {
  __cpnsIpGeoCache?: Map<string, CacheEntry>;
};

const geoCache = (globalGeo.__cpnsIpGeoCache ??= new Map());

let regionNames: Intl.DisplayNames | null = null;
try {
  regionNames = new Intl.DisplayNames(["en"], { type: "region" });
} catch {
  regionNames = null;
}

function countryCodeToName(code: string | null): string | null {
  if (!code) return null;
  try {
    const resolved = regionNames?.of(code);
    if (resolved && resolved.toUpperCase() !== code) {
      return sanitizeGeoText(resolved, 64);
    }
  } catch {
    // Ignore unsupported region codes
  }
  return code;
}

function expandIpv6ToGroups(ip: string): number[] | null {
  let addr = ip.toLowerCase();
  const zoneIdx = addr.indexOf("%");
  if (zoneIdx !== -1) addr = addr.slice(0, zoneIdx);

  const lastColon = addr.lastIndexOf(":");
  if (lastColon !== -1 && addr.slice(lastColon + 1).includes(".")) {
    const v4Parts = addr.slice(lastColon + 1).split(".");
    if (v4Parts.length !== 4) return null;
    const nums = v4Parts.map((p) => (/^\d{1,3}$/.test(p) ? Number(p) : -1));
    if (nums.some((n) => n < 0 || n > 255)) return null;
    addr = `${addr.slice(0, lastColon + 1)}${((nums[0] << 8) | nums[1]).toString(16)}:${((nums[2] << 8) | nums[3]).toString(16)}`;
  }

  const parts = addr.split("::");
  if (parts.length > 2) return null;
  const head = parts[0] ? parts[0].split(":") : [];
  const tail = parts.length === 2 && parts[1] ? parts[1].split(":") : [];
  if (parts.length === 1 && head.length !== 8) return null;
  const missing = 8 - (head.length + tail.length);
  if (missing < 0 || (parts.length === 2 && missing === 0)) return null;

  const full = [...head, ...Array<string>(missing).fill("0"), ...tail];
  if (full.length !== 8) return null;
  const groups: number[] = [];
  for (const seg of full) {
    if (!/^[0-9a-f]{1,4}$/.test(seg)) return null;
    groups.push(parseInt(seg, 16));
  }
  return groups;
}

function normalizeIp(raw: string): string {
  const s = raw.trim().replace(/^\[|\]$/g, "");
  if (s.includes(":")) {
    const groups = expandIpv6ToGroups(s);
    if (
      groups &&
      groups[0] === 0 &&
      groups[1] === 0 &&
      groups[2] === 0 &&
      groups[3] === 0 &&
      groups[4] === 0 &&
      groups[5] === 0xffff
    ) {
      return `${groups[6] >> 8}.${groups[6] & 0xff}.${groups[7] >> 8}.${groups[7] & 0xff}`;
    }
  }
  return s;
}

function isPrivateOrLocalIp(ip: string): boolean {
  const low = ip.toLowerCase();
  if (!low || low === "unknown" || low === "localhost") return true;

  const ipType = isIP(low);
  if (ipType === 4) {
    const [a, b] = low.split(".").map(Number);
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true; // Multicast / reserved
    return false;
  }

  if (ipType === 6) {
    const groups = expandIpv6ToGroups(low);
    if (!groups) return true;
    const isAllZero = groups.every((g) => g === 0);
    const isLoopback = groups.slice(0, 7).every((g) => g === 0) && groups[7] === 1;
    if (isAllZero || isLoopback) return true;
    const first = groups[0];
    if ((first & 0xfe00) === 0xfc00) return true; // ULA fc00::/7
    if ((first & 0xffc0) === 0xfe80) return true; // Link-local fe80::/10
    if ((first & 0xff00) === 0xff00) return true; // Multicast ff00::/8
    return false;
  }

  return false;
}

function isValidPublicIp(ip: string): boolean {
  return isIP(ip) !== 0 && !isPrivateOrLocalIp(ip);
}

function sanitizeGeoText(raw: unknown, maxLen: number): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, maxLen);
  if (!cleaned) return null;
  const low = cleaned.toLowerCase();
  if (low === "nil" || low === "null" || low === "none" || low === "unknown") return null;
  return cleaned;
}

function sanitizeCountryCode(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const code = raw.trim().toUpperCase();
  if (code === "XX" || code === "ZZ") return null;
  return /^[A-Z]{2}$/.test(code) ? code : null;
}

const PRIVATE_INFO: IpGeoInfo = {
  country: "Lokal / Privat",
  countryCode: null,
  city: null,
  isPrivate: true,
};

const UNKNOWN_INFO: IpGeoInfo = {
  country: "Tidak diketahui",
  countryCode: null,
  city: null,
  isPrivate: false,
};

function cacheGeo(ip: string, info: IpGeoInfo, now: number, ttlMs = GEO_TTL_MS) {
  if (geoCache.size >= MAX_CACHE_ENTRIES) {
    const oldest = geoCache.keys().next().value;
    if (oldest) geoCache.delete(oldest);
  }
  geoCache.set(ip, { info, expiresAt: now + ttlMs });
}

interface GeoJsRow {
  ip?: unknown;
  country?: unknown;
  country_code?: unknown;
  city?: unknown;
  region?: unknown;
}

/**
 * Primary batch provider: GeoJS HTTPS batch endpoint (25 IPs per request, no rate-limit cliff).
 */
async function fetchGeoJsBatchHttps(ips: string[]): Promise<Map<string, IpGeoInfo>> {
  const found = new Map<string, IpGeoInfo>();
  if (ips.length === 0) return found;

  const joined = ips.map((ip) => encodeURIComponent(ip)).join(",");
  const res = await fetch(`https://get.geojs.io/v1/ip/geo.json?ip=${joined}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "User-Agent": GEO_USER_AGENT,
    },
    redirect: "error",
    signal: AbortSignal.timeout(4000),
    cache: "no-store",
  });
  if (!res.ok) return found;

  const parsed = (await res.json()) as GeoJsRow | GeoJsRow[];
  const rows = Array.isArray(parsed) ? parsed : parsed && typeof parsed === "object" ? [parsed] : [];

  for (const row of rows) {
    const rawIp = typeof row?.ip === "string" ? normalizeIp(row.ip) : "";
    if (!rawIp) continue;
    const countryCode = sanitizeCountryCode(row.country_code);
    const country = sanitizeGeoText(row.country, 64) ?? countryCodeToName(countryCode);
    if (!country) continue;
    const city = sanitizeGeoText(row.city, 64) ?? sanitizeGeoText(row.region, 64);
    found.set(rawIp, {
      country,
      countryCode,
      city,
      isPrivate: false,
    });
  }

  return found;
}

/**
 * Secondary fallback provider: ipinfo.io HTTPS (returns ISO-2 country + city/region).
 */
async function fetchIpInfoHttps(ip: string): Promise<IpGeoInfo | null> {
  const res = await fetch(`https://ipinfo.io/${encodeURIComponent(ip)}/json`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "User-Agent": GEO_USER_AGENT,
    },
    redirect: "error",
    signal: AbortSignal.timeout(2500),
    cache: "no-store",
  });
  if (!res.ok) return null;

  const row = (await res.json()) as {
    country?: unknown;
    city?: unknown;
    region?: unknown;
    bogon?: boolean;
  };
  if (row?.bogon) return PRIVATE_INFO;

  const countryCode = sanitizeCountryCode(row?.country);
  const country = countryCodeToName(countryCode);
  if (!country) return null;

  return {
    country,
    countryCode,
    city: sanitizeGeoText(row?.city, 64) ?? sanitizeGeoText(row?.region, 64),
    isPrivate: false,
  };
}

/**
 * Tertiary fallback provider: api.country.is HTTPS (lightweight country-code lookup).
 */
async function fetchCountryIsHttps(ip: string): Promise<IpGeoInfo | null> {
  const res = await fetch(`https://api.country.is/${encodeURIComponent(ip)}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "User-Agent": GEO_USER_AGENT,
    },
    redirect: "error",
    signal: AbortSignal.timeout(2500),
    cache: "no-store",
  });
  if (!res.ok) return null;

  const row = (await res.json()) as { country?: unknown };
  const countryCode = sanitizeCountryCode(row?.country);
  const country = countryCodeToName(countryCode);
  if (!country) return null;

  return {
    country,
    countryCode,
    city: null,
    isPrivate: false,
  };
}

async function fetchSingleFallbackHttps(ip: string): Promise<IpGeoInfo | null> {
  try {
    const info = await fetchIpInfoHttps(ip);
    if (info) return info;
  } catch {
    // Fall through to tertiary provider
  }
  try {
    const info = await fetchCountryIsHttps(ip);
    if (info) return info;
  } catch {
    // Non-fatal
  }
  return null;
}

export async function lookupIpCountries(rawIps: string[]): Promise<Map<string, IpGeoInfo>> {
  const result = new Map<string, IpGeoInfo>();
  const now = Date.now();
  const toFetch: string[] = [];
  const rawToNorm = new Map<string, string>();

  for (const raw of rawIps) {
    const norm = normalizeIp(raw);
    rawToNorm.set(raw, norm);

    if (isPrivateOrLocalIp(norm)) {
      result.set(raw, PRIVATE_INFO);
      continue;
    }

    if (!isValidPublicIp(norm)) {
      result.set(raw, UNKNOWN_INFO);
      continue;
    }

    const cached = geoCache.get(norm);
    if (cached && cached.expiresAt > now) {
      result.set(raw, cached.info);
      continue;
    }

    if (!toFetch.includes(norm)) {
      toFetch.push(norm);
    }
  }

  // 1. Primary batch lookup via GeoJS (25 IPs/req in parallel -> all 100 IPs in ~250ms)
  const batch = toFetch.slice(0, MAX_UNCACHED_LOOKUPS_PER_CALL);
  const chunks: string[][] = [];
  for (let i = 0; i < batch.length; i += GEOJS_BATCH_SIZE) {
    chunks.push(batch.slice(i, i + GEOJS_BATCH_SIZE));
  }

  const resolvedSet = new Set<string>();
  await Promise.all(
    chunks.map(async (chunk) => {
      try {
        const mapped = await fetchGeoJsBatchHttps(chunk);
        for (const [ip, info] of mapped.entries()) {
          cacheGeo(ip, info, now, GEO_TTL_MS);
          resolvedSet.add(ip);
        }
      } catch {
        // Non-fatal: unresolved IPs fall through to fallback providers
      }
    })
  );

  // 2. Fallback lookup for any IPs missed by GeoJS (bounded so /admin stays snappy)
  const missed = batch.filter((ip) => !resolvedSet.has(ip));
  const fallbackTargets = missed.slice(0, MAX_FALLBACK_LOOKUPS);
  for (let i = 0; i < fallbackTargets.length; i += FALLBACK_CONCURRENCY) {
    const slice = fallbackTargets.slice(i, i + FALLBACK_CONCURRENCY);
    await Promise.all(
      slice.map(async (ip) => {
        const info = await fetchSingleFallbackHttps(ip);
        if (info) {
          cacheGeo(ip, info, now, GEO_TTL_MS);
          resolvedSet.add(ip);
        } else {
          // Short TTL so transient network blips recover automatically within 2 minutes
          cacheGeo(ip, UNKNOWN_INFO, now, FAILURE_TTL_MS);
        }
      })
    );
  }

  for (const raw of rawIps) {
    if (result.has(raw)) continue;
    const norm = rawToNorm.get(raw) || raw;
    const cached = geoCache.get(norm);
    result.set(raw, cached?.info ?? UNKNOWN_INFO);
  }

  return result;
}
