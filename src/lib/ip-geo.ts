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

const GEO_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const MAX_CACHE_ENTRIES = 2000;

const globalGeo = globalThis as unknown as {
  __cpnsIpGeoCache?: Map<string, CacheEntry>;
};

const geoCache = (globalGeo.__cpnsIpGeoCache ??= new Map());

function normalizeIp(raw: string): string {
  const s = raw.trim();
  if (s.startsWith("::ffff:")) return s.slice(7);
  return s;
}

function isPrivateOrLocalIp(ip: string): boolean {
  const low = ip.toLowerCase();
  if (!low || low === "unknown" || low === "::" || low === "::1" || low === "localhost") return true;
  if (low.startsWith("127.") || low.startsWith("10.") || low.startsWith("192.168.")) return true;
  if (low.startsWith("169.254.") || low.startsWith("0.")) return true;
  if (low.startsWith("fc") || low.startsWith("fd") || low.startsWith("fe80:")) return true;
  if (low.startsWith("172.")) {
    const second = Number(low.split(".")[1]);
    if (second >= 16 && second <= 31) return true;
  }
  if (low.startsWith("100.")) {
    const second = Number(low.split(".")[1]);
    if (second >= 64 && second <= 127) return true;
  }
  return false;
}

function isValidIpv4(ip: string): boolean {
  const parts = ip.split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
}

function isValidPublicIp(ip: string): boolean {
  const ipv6 = /^[0-9a-fA-F:]{2,45}$/;
  return (isValidIpv4(ip) || (ip.includes(":") && ipv6.test(ip))) && !isPrivateOrLocalIp(ip);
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

  // Batch up to 100 unique IPs per single fast request (ip-api.com supports up to 100/batch)
  if (toFetch.length > 0) {
    const batch = toFetch.slice(0, 100);
    try {
      const res = await fetch(
        "http://ip-api.com/batch?fields=status,query,country,countryCode,city",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(batch),
          signal: AbortSignal.timeout(3500),
          cache: "no-store",
        }
      );

      if (res.ok) {
        const rows = (await res.json()) as Array<{
          status?: string;
          query?: string;
          country?: string;
          countryCode?: string;
          city?: string;
        }>;

        if (Array.isArray(rows)) {
          for (const row of rows) {
            if (!row?.query) continue;
            const info: IpGeoInfo =
              row.status === "success" && row.country
                ? {
                    country: row.country,
                    countryCode: row.countryCode || null,
                    city: row.city || null,
                    isPrivate: false,
                  }
                : UNKNOWN_INFO;

            if (geoCache.size >= MAX_CACHE_ENTRIES) {
              const oldest = geoCache.keys().next().value;
              if (oldest) geoCache.delete(oldest);
            }
            geoCache.set(row.query, { info, expiresAt: now + GEO_TTL_MS });
          }
        }
      }
    } catch {
      // Non-fatal: fall back gracefully so /admin never stalls
    }
  }

  for (const raw of rawIps) {
    if (result.has(raw)) continue;
    const norm = rawToNorm.get(raw) || raw;
    const cached = geoCache.get(norm);
    result.set(raw, cached?.info ?? UNKNOWN_INFO);
  }

  return result;
}
