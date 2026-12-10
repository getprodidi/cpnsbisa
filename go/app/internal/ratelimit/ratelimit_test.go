package ratelimit

import (
	"fmt"
	"net/http/httptest"
	"testing"
)

func TestCriticalKeyIsolationAndTrustedProxy(t *testing.T) {
	ResetAll()
	t.Cleanup(ResetAll)

	// 1. Untrusted direct peer must ignore spoofed X-Forwarded-For / X-Real-Ip headers.
	untrustedReq := httptest.NewRequest("POST", "/api/auth/login", nil)
	untrustedReq.RemoteAddr = "203.0.113.42:51234"
	untrustedReq.Header.Set("X-Forwarded-For", "198.51.100.1")
	untrustedReq.Header.Set("X-Real-Ip", "198.51.100.2")
	if got := GetClientIP(untrustedReq); got != "203.0.113.42" {
		t.Fatalf("untrusted RemoteAddr GetClientIP() = %q; want 203.0.113.42", got)
	}
	if got := GetRateLimitIP(untrustedReq); got != "203.0.113.42" {
		t.Fatalf("untrusted RemoteAddr GetRateLimitIP() = %q; want 203.0.113.42", got)
	}

	// 2. Trusted loopback reverse proxy (nginx) may supply X-Real-Ip / X-Forwarded-For.
	trustedRealIP := httptest.NewRequest("POST", "/api/auth/login", nil)
	trustedRealIP.RemoteAddr = "127.0.0.1:44123"
	trustedRealIP.Header.Set("X-Real-Ip", "198.51.100.77")
	if got := GetClientIP(trustedRealIP); got != "198.51.100.77" {
		t.Fatalf("trusted X-Real-Ip GetClientIP() = %q; want 198.51.100.77", got)
	}

	trustedXFF := httptest.NewRequest("POST", "/api/auth/login", nil)
	trustedXFF.RemoteAddr = "127.0.0.1:44123"
	trustedXFF.Header.Set("X-Forwarded-For", "198.51.100.9, 2001:db8:abcd:0012::99")
	if got := GetRateLimitIP(trustedXFF); got != "2001:db8:abcd:12::/64" {
		t.Fatalf("trusted IPv6 XFF GetRateLimitIP() = %q; want 2001:db8:abcd:12::/64", got)
	}

	// 3. Global critical budget key must survive massive non-critical flooding AND critical key flooding.
	if res := Check("email:global:daily", 5, 60_000); !res.Allowed || res.Remaining != 4 {
		t.Fatalf("initial critical check = %+v; want Allowed=true Remaining=4", res)
	}
	for i := 0; i < 25_000; i++ {
		_ = Check(fmt.Sprintf("spam:ip:%d", i), 10, 60_000)
	}
	for i := 0; i < 6_000; i++ {
		_ = Check(fmt.Sprintf("login:ip:%d", i), 10, 60_000)
	}
	count, _ := Peek("email:global:daily")
	if count != 1 {
		t.Fatalf("critical global bucket evicted after flood: count=%d; want 1", count)
	}
}
