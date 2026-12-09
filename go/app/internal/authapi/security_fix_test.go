package authapi

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"next/internal/httpx"
)

func TestNormalizeTargetInstansi(t *testing.T) {
	cases := []struct {
		in   string
		want string
	}{
		{"kemenkeu", "Kementerian Keuangan"},
		{"  Kementrian   Keuangan RI ", "Kementerian Keuangan"},
		{"Kemendiktisaintek", "Kementerian Pendidikan Tinggi, Sains, dan Teknologi"},
		{"Kemenkumham", "Kementerian Hukum"},
		{"Kejaksaan RI", "Kejaksaan Republik Indonesia"},
		{"BKKBN", "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional"},
		{"Pemprov Jawa Barat", "Pemprov Jawa Barat"},
		{"   ", ""},
	}
	for _, tc := range cases {
		if got := normalizeTargetInstansi(tc.in); got != tc.want {
			t.Errorf("normalizeTargetInstansi(%q) = %q; want %q", tc.in, got, tc.want)
		}
	}
}

func TestPassword72ByteRejection(t *testing.T) {
	h := &Handler{sec: httpx.SecurityHeaders{}}

	longASCII := strings.Repeat("a", 73)
	// 25 * 3-byte UTF-8 runes = 75 bytes (>72) even though rune count is 25
	longUTF8 := strings.Repeat("€", 25)

	for _, pwd := range []string{longASCII, longUTF8} {
		// Register must return 400 (not 500 from bcrypt.ErrPasswordTooLong)
		regBody, _ := json.Marshal(map[string]any{
			"name":     "Peserta Uji",
			"email":    "peserta@example.com",
			"password": pwd,
		})
		req := httptest.NewRequest(http.MethodPost, "/api/auth/register", bytes.NewReader(regBody))
		req.Header.Set("Content-Type", "application/json")
		req.RemoteAddr = "198.51.100.10:12345"
		rec := httptest.NewRecorder()
		h.handleRegister(rec, req)
		if rec.Code != http.StatusBadRequest {
			t.Fatalf("register password len=%d bytes got HTTP %d, want 400: %s", len([]byte(pwd)), rec.Code, rec.Body.String())
		}

		// Login must also return 400 cleanly
		loginBody, _ := json.Marshal(map[string]any{
			"email":    "peserta@example.com",
			"password": pwd,
		})
		lreq := httptest.NewRequest(http.MethodPost, "/api/auth/login", bytes.NewReader(loginBody))
		lreq.Header.Set("Content-Type", "application/json")
		lreq.RemoteAddr = "198.51.100.11:12345"
		lrec := httptest.NewRecorder()
		h.handleLogin(lrec, lreq)
		if lrec.Code != http.StatusBadRequest {
			t.Fatalf("login password len=%d bytes got HTTP %d, want 400: %s", len([]byte(pwd)), lrec.Code, lrec.Body.String())
		}
	}
}
