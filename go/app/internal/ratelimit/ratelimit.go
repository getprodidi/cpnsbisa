package ratelimit

import (
	"math"
	"net"
	"net/http"
	"regexp"
	"strings"
	"sync"
	"time"
)

type bucket struct {
	count   int
	resetAt int64
	order   uint64
}

const maxStoreSize = 10_000

var (
	safeIPRe       = regexp.MustCompile(`^[0-9a-fA-F:.]{2,45}$`)
	ipv6PrefixMask = net.CIDRMask(64, 128)

	mu        sync.Mutex
	store     = make(map[string]*bucket)
	lastSweep int64
	seq       uint64
)

func parseSafeIP(raw string) string {
	trimmed := strings.TrimSpace(raw)
	trimmed = strings.TrimPrefix(trimmed, "[")
	trimmed = strings.TrimSuffix(trimmed, "]")
	if !safeIPRe.MatchString(trimmed) {
		return ""
	}
	return trimmed
}

// GetClientIP prefers proxy headers set by Nginx and falls back to RemoteAddr.
func GetClientIP(r *http.Request) string {
	if realIP := parseSafeIP(r.Header.Get("X-Real-Ip")); realIP != "" {
		return realIP
	}
	if forwarded := r.Header.Get("X-Forwarded-For"); forwarded != "" {
		parts := strings.Split(forwarded, ",")
		for i := len(parts) - 1; i >= 0; i-- {
			if cand := parseSafeIP(parts[i]); cand != "" {
				return cand
			}
		}
	}
	if host, _, err := net.SplitHostPort(strings.TrimSpace(r.RemoteAddr)); err == nil {
		if cand := parseSafeIP(host); cand != "" {
			return cand
		}
	} else if cand := parseSafeIP(r.RemoteAddr); cand != "" {
		return cand
	}
	return "unknown"
}

// NormalizeIPForRateLimit converts IPv4-mapped IPv6 addresses to canonical IPv4 and collapses
// IPv6 client addresses to their /64 prefix so host-suffix rotation cannot bypass IP rate limits.
func NormalizeIPForRateLimit(raw string) string {
	trimmed := strings.Trim(strings.TrimSpace(raw), "[]")
	ip := net.ParseIP(trimmed)
	if ip == nil {
		if trimmed == "" {
			return "unknown"
		}
		return trimmed
	}
	if ip4 := ip.To4(); ip4 != nil {
		return ip4.String()
	}
	ip16 := ip.To16()
	if ip16 == nil {
		return trimmed
	}
	return ip16.Mask(ipv6PrefixMask).String() + "/64"
}

// GetRateLimitIP returns the normalized IP bucket key for rate-limiting (IPv4 or IPv6 /64).
func GetRateLimitIP(r *http.Request) string {
	return NormalizeIPForRateLimit(GetClientIP(r))
}

// IsDirectLoopback reports true only for unproxied localhost requests (e.g., Next.js SSR offload).
func IsDirectLoopback(r *http.Request) bool {
	if strings.TrimSpace(r.Header.Get("X-Real-Ip")) != "" || strings.TrimSpace(r.Header.Get("X-Forwarded-For")) != "" {
		return false
	}
	host := strings.TrimSpace(r.RemoteAddr)
	if h, _, err := net.SplitHostPort(host); err == nil {
		host = h
	}
	ip := net.ParseIP(strings.Trim(host, "[]"))
	return ip != nil && ip.IsLoopback()
}

type Result struct {
	Allowed       bool
	RetryAfterSec int
	Remaining     int
}

func Check(key string, limit int, windowMs int64) Result {
	mu.Lock()
	defer mu.Unlock()

	now := time.Now().UnixMilli()
	if now-lastSweep > 60_000 || len(store) >= maxStoreSize {
		lastSweep = now
		for k, b := range store {
			if b.resetAt <= now {
				delete(store, k)
			}
		}
		for len(store) >= maxStoreSize {
			var oldestKey string
			var oldestOrder uint64 = math.MaxUint64
			for k, b := range store {
				if b.order < oldestOrder {
					oldestOrder = b.order
					oldestKey = k
				}
			}
			if oldestKey == "" {
				break
			}
			delete(store, oldestKey)
		}
	}

	existing, ok := store[key]
	if !ok || existing.resetAt <= now {
		seq++
		store[key] = &bucket{
			count:   1,
			resetAt: now + windowMs,
			order:   seq,
		}
		rem := limit - 1
		if rem < 0 {
			rem = 0
		}
		return Result{
			Allowed:       true,
			RetryAfterSec: int(math.Ceil(float64(windowMs) / 1000.0)),
			Remaining:     rem,
		}
	}

	if existing.count >= limit {
		retry := int(math.Ceil(float64(existing.resetAt-now) / 1000.0))
		if retry < 1 {
			retry = 1
		}
		return Result{
			Allowed:       false,
			RetryAfterSec: retry,
			Remaining:     0,
		}
	}

	existing.count++
	retry := int(math.Ceil(float64(existing.resetAt-now) / 1000.0))
	if retry < 1 {
		retry = 1
	}
	rem := limit - existing.count
	if rem < 0 {
		rem = 0
	}
	return Result{
		Allowed:       true,
		RetryAfterSec: retry,
		Remaining:     rem,
	}
}

func Peek(key string) (count int, retryAfterSec int) {
	mu.Lock()
	defer mu.Unlock()

	b, ok := store[key]
	now := time.Now().UnixMilli()
	if !ok || b.resetAt <= now {
		return 0, 0
	}
	retry := int(math.Ceil(float64(b.resetAt-now) / 1000.0))
	if retry < 1 {
		retry = 1
	}
	return b.count, retry
}

func Reset(key string) {
	mu.Lock()
	defer mu.Unlock()
	delete(store, key)
}

// ResetAll clears all in-memory buckets (used in tests).
func ResetAll() {
	mu.Lock()
	defer mu.Unlock()
	clear(store)
}
