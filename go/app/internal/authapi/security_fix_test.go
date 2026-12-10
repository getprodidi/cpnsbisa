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

func TestUserSyncSanitizers(t *testing.T) {
	ids, ok := sanitizeSavedFormasiIDs([]any{
		"00261547-6a04-4ea1-adc5-eb20c1e42ddc",
		"00261547-6a04-4ea1-adc5-eb20c1e42ddc", // duplicate dropped
		"bad/id/with/slash",                    // rejected
		"ab",                                   // too short
		"valid_formasi_id_2026",
	})
	if !ok || len(ids) != 2 {
		t.Fatalf("expected 2 valid unique IDs, got ok=%v ids=%v", ok, ids)
	}

	cl, ok := sanitizeChecklistPayload(map[string]any{
		"items": []any{
			map[string]any{"id": "core-ktp", "label": "e-KTP\x00 Asli", "mandatory": true, "checked": true, "group": "core"},
			map[string]any{"id": "custom-1", "label": "Catatan", "group": "invalid-group"},
		},
		"importedMeta": map[string]any{
			"formasiId":   "abc-1234",
			"namaJabatan": "Analis",
			"instansi":    "Kementerian Hukum",
			"importedAt":  "2026-12-10T00:00:00Z",
		},
	})
	if !ok || cl == nil || len(cl.Items) != 2 {
		t.Fatalf("unexpected checklist sanitize result: ok=%v cl=%+v", ok, cl)
	}
	if cl.Items[1].Group != "custom" {
		t.Fatalf("expected invalid group fallback to custom, got %q", cl.Items[1].Group)
	}
	if strings.ContainsRune(cl.Items[0].Label, '\x00') {
		t.Fatalf("expected control char stripped from label, got %q", cl.Items[0].Label)
	}
}

func TestBuildOnboardingRedirectPreservesQueryParams(t *testing.T) {
	got := buildOnboardingRedirect("/onboarding?instansi=Kementerian+Keuangan&jabatan=Auditor")
	want := "/onboarding?instansi=Kementerian+Keuangan&jabatan=Auditor"
	if got != want {
		t.Fatalf("buildOnboardingRedirect() = %q; want %q", got, want)
	}

	gotNormal := buildOnboardingRedirect("/formasi?instansi=Kementerian+Keuangan")
	if !strings.HasPrefix(gotNormal, "/onboarding?next=") {
		t.Fatalf("expected /onboarding?next=... for non-onboarding path, got %q", gotNormal)
	}

	if gotDash := buildOnboardingRedirect("/dashboard"); gotDash != "/onboarding" {
		t.Fatalf("expected /onboarding for /dashboard, got %q", gotDash)
	}
}
