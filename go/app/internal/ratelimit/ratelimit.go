package ratelimit

import (
	"math"
	"net"
	"net/http"
	"os"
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

const (
	maxStoreSize         = 10_000
	maxCriticalStoreSize = 5_000
)

var (
	safeIPRe       = regexp.MustCompile(`^[0-9a-fA-F:.]{2,45}$`)
	ipv6PrefixMask = net.CIDRMask(64, 128)
	trustedCIDRs   = initTrustedCIDRs()

	mu            sync.Mutex
	store         = make(map[string]*bucket)
	criticalStore = make(map[string]*bucket)
	lastSweep     int64
	seq           uint64
)

func initTrustedCIDRs() []*net.IPNet {
	defaults := []string{"127.0.0.0/8", "::1/128"}
	if raw := strings.TrimSpace(os.Getenv("TRUSTED_PROXY_IPS")); raw != "" {
		for _, part := range strings.Split(raw, ",") {
			p := strings.TrimSpace(part)
			if p == "" {
				continue
			}
			if !strings.Contains(p, "/") {
				if ip := net.ParseIP(p); ip != nil {
					if ip.To4() != nil {
						p += "/32"
					} else {
						p += "/128"
					}
				}
			}
			defaults = append(defaults, p)
		}
	}
	out := make([]*net.IPNet, 0, len(defaults))
	for _, cidr := range defaults {
		if _, netIP, err := net.ParseCIDR(cidr); err == nil {
			out = append(out, netIP)
		}
	}
	return out
}

// IsTrustedProxyAddr reports whether RemoteAddr belongs to loopback or a configured trusted proxy CIDR.
func IsTrustedProxyAddr(remoteAddr string) bool {
	trimmed := strings.TrimSpace(remoteAddr)
	if trimmed == "" {
		return false
	}
	host := trimmed
	if h, _, err := net.SplitHostPort(trimmed); err == nil {
		host = h
	}
	ip := net.ParseIP(strings.Trim(host, "[]"))
	if ip == nil {
		return false
	}
	if ip.IsLoopback() {
		return true
	}
	for _, n := range trustedCIDRs {
		if n.Contains(ip) {
			return true
		}
	}
	return false
}

func isCriticalKey(key string) bool {
	return strings.HasPrefix(key, "email:global:") ||
		strings.HasPrefix(key, "login:") ||
		strings.HasPrefix(key, "register:") ||
		strings.HasPrefix(key, "verify:") ||
		strings.HasPrefix(key, "forgot:") ||
		strings.HasPrefix(key, "reset:") ||
		strings.HasPrefix(key, "pwdreset:") ||
		strings.HasPrefix(key, "changepwd:")
}

func parseSafeIP(raw string) string {
	trimmed := strings.TrimSpace(raw)
	trimmed = strings.TrimPrefix(trimmed, "[")
	trimmed = strings.TrimSuffix(trimmed, "]")
	if !safeIPRe.MatchString(trimmed) {
		return ""
	}
	return trimmed
}

// GetClientIP trusts X-Real-Ip / X-Forwarded-For only from configured/loopback proxies and falls back to RemoteAddr.
func GetClientIP(r *http.Request) string {
	if IsTrustedProxyAddr(r.RemoteAddr) {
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

func evictOldestIfNeeded(m map[string]*bucket, capLimit int, protectGlobal bool) {
	if len(m) < capLimit {
		return
	}
	var oldestKey string
	var oldestOrder uint64 = math.MaxUint64
	for k, b := range m {
		if protectGlobal && strings.HasPrefix(k, "email:global:") {
			continue
		}
		if b.order < oldestOrder {
			oldestOrder = b.order
			oldestKey = k
		}
	}
	if oldestKey != "" {
		delete(m, oldestKey)
	}
}

func Check(key string, limit int, windowMs int64) Result {
	mu.Lock()
	defer mu.Unlock()

	now := time.Now().UnixMilli()
	if now-lastSweep > 60_000 {
		lastSweep = now
		for k, b := range store {
			if b.resetAt <= now {
				delete(store, k)
			}
		}
		for k, b := range criticalStore {
			if b.resetAt <= now {
				delete(criticalStore, k)
			}
		}
	}

	targetStore := store
	storeCap := maxStoreSize
	protectGlobal := false
	if isCriticalKey(key) {
		targetStore = criticalStore
		storeCap = maxCriticalStoreSize
		protectGlobal = true
	}

	existing, ok := targetStore[key]
	if !ok || existing.resetAt <= now {
		if !ok && len(targetStore) >= storeCap {
			for k, b := range targetStore {
				if b.resetAt <= now {
					delete(targetStore, k)
				}
			}
			evictOldestIfNeeded(targetStore, storeCap, protectGlobal)
		}
		seq++
		targetStore[key] = &bucket{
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

	seq++
	existing.order = seq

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

	targetStore := store
	if isCriticalKey(key) {
		targetStore = criticalStore
	}
	b, ok := targetStore[key]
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
	if isCriticalKey(key) {
		delete(criticalStore, key)
		return
	}
	delete(store, key)
}

// ResetAll clears all in-memory buckets (used in tests).
func ResetAll() {
	mu.Lock()
	defer mu.Unlock()
	clear(store)
	clear(criticalStore)
}
