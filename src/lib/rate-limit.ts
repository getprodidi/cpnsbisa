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
