interface Bucket {
  count: number;
  resetAt: number;
}

const globalStore = globalThis as unknown as {
  __cpnsRateLimitStore?: Map<string, Bucket>;
  __cpnsRateLimitLastSweep?: number;
};

function getStore(): Map<string, Bucket> {
  if (!globalStore.__cpnsRateLimitStore) {
    globalStore.__cpnsRateLimitStore = new Map();
    globalStore.__cpnsRateLimitLastSweep = Date.now();
  }
  return globalStore.__cpnsRateLimitStore;
}

const SAFE_IP_RE = /^[0-9a-fA-F:.]{2,45}$/;

function parseSafeIp(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/^\[|\]$/g, "");
  if (!SAFE_IP_RE.test(trimmed)) return null;
  return trimmed;
}

export function getClientIp(req: Request): string {
  const realIp = parseSafeIp(req.headers.get("x-real-ip") ?? undefined);
  if (realIp) return realIp;
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    // Use rightmost valid hop appended by the trusted reverse proxy to prevent client-header spoofing
    const parts = forwarded.split(",");
    for (let i = parts.length - 1; i >= 0; i--) {
      const candidate = parseSafeIp(parts[i]);
      if (candidate) return candidate;
    }
  }
  return "unknown";
}

function parseIpv6Groups(ip: string): number[] | null {
  let addr = ip.toLowerCase();
  const zoneIdx = addr.indexOf("%");
  if (zoneIdx !== -1) addr = addr.slice(0, zoneIdx);

  const lastColon = addr.lastIndexOf(":");
  if (lastColon !== -1 && addr.slice(lastColon + 1).includes(".")) {
    const v4Parts = addr.slice(lastColon + 1).split(".");
    if (v4Parts.length !== 4) return null;
    const nums = v4Parts.map((p) => (/^\d{1,3}$/.test(p) ? Number(p) : -1));
    if (nums.some((n) => n < 0 || n > 255)) return null;
    const hi = ((nums[0] << 8) | nums[1]).toString(16);
    const lo = ((nums[2] << 8) | nums[3]).toString(16);
    addr = `${addr.slice(0, lastColon + 1)}${hi}:${lo}`;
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

/**
 * Normalizes an IP for rate-limit bucketing: unwraps IPv4-mapped IPv6 addresses
 * and collapses IPv6 addresses to their /64 prefix to prevent suffix-rotation bypasses.
 */
export function normalizeIpForRateLimit(raw: string): string {
  const trimmed = raw.trim().replace(/^\[|\]$/g, "");
  if (!trimmed || trimmed === "unknown") return "unknown";
  if (!trimmed.includes(":")) return trimmed;

  const groups = parseIpv6Groups(trimmed);
  if (!groups) return trimmed;

  const isV4Mapped =
    groups[0] === 0 &&
    groups[1] === 0 &&
    groups[2] === 0 &&
    groups[3] === 0 &&
    groups[4] === 0 &&
    groups[5] === 0xffff;
  if (isV4Mapped) {
    return `${groups[6] >> 8}.${groups[6] & 0xff}.${groups[7] >> 8}.${groups[7] & 0xff}`;
  }

  return `${groups.slice(0, 4).map((g) => g.toString(16)).join(":")}::/64`;
}

export function getRateLimitIp(req: Request): string {
  return normalizeIpForRateLimit(getClientIp(req));
}

const MAX_STORE_SIZE = 10_000;

export function checkRateLimit(params: {
  key: string;
  limit: number;
  windowMs: number;
}): { allowed: boolean; retryAfterSec: number; remaining: number } {
  const store = getStore();
  const now = Date.now();

  // Opportunistic sweep every 60 seconds or when store approaches capacity
  if (
    now - (globalStore.__cpnsRateLimitLastSweep ?? 0) > 60_000 ||
    store.size >= MAX_STORE_SIZE
  ) {
    globalStore.__cpnsRateLimitLastSweep = now;
    for (const [k, b] of store.entries()) {
      if (b.resetAt <= now) store.delete(k);
    }
    // Hard eviction cap to prevent unbounded memory growth under key-flooding DoS
    while (store.size >= MAX_STORE_SIZE) {
      const oldestKey = store.keys().next().value;
      if (!oldestKey) break;
      store.delete(oldestKey);
    }
  }

  const existing = store.get(params.key);
  if (!existing || existing.resetAt <= now) {
    store.set(params.key, { count: 1, resetAt: now + params.windowMs });
    return {
      allowed: true,
      retryAfterSec: Math.ceil(params.windowMs / 1000),
      remaining: Math.max(0, params.limit - 1),
    };
  }

  if (existing.count >= params.limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      remaining: 0,
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    remaining: Math.max(0, params.limit - existing.count),
  };
}

/** Reads a bucket without counting a hit. `retryAfterSec` is 0 when the bucket is idle. */
export function peekRateLimit(key: string): { count: number; retryAfterSec: number } {
  const bucket = getStore().get(key);
  if (!bucket || bucket.resetAt <= Date.now()) return { count: 0, retryAfterSec: 0 };
  return {
    count: bucket.count,
    retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - Date.now()) / 1000)),
  };
}

/** Drops a bucket, e.g. after a successful login so earlier failures stop counting. */
export function resetRateLimit(key: string) {
  getStore().delete(key);
}
