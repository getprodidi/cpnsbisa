package httpx

import (
	"compress/gzip"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestGzipMiddleware_LargeJSONAndSkipsSmallOrBinary(t *testing.T) {
	largeBody := `{"items":[` + strings.Repeat(`{"name":"Analis Kebijakan Ahli Pertama","kuota":12},`, 40) + `{"name":"Last","kuota":1}]}`

	mux := http.NewServeMux()
	mux.HandleFunc("/large", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Vary", "Cookie")
		_, _ = w.Write([]byte(largeBody))
	})
	mux.HandleFunc("/small", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"ok":true}`))
	})
	mux.HandleFunc("/pdf", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/pdf")
		_, _ = w.Write([]byte(strings.Repeat("%PDF-1.7-DATA-", 200)))
	})

	h := GzipMiddleware(mux)

	// 1. Large JSON with Accept-Encoding: gzip -> compressed
	req := httptest.NewRequest(http.MethodGet, "/large", nil)
	req.Header.Set("Accept-Encoding", "gzip, deflate")
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, req)

	if rec.Header().Get("Content-Encoding") != "gzip" {
		t.Fatalf("expected Content-Encoding=gzip, got %q", rec.Header().Get("Content-Encoding"))
	}
	if !strings.Contains(rec.Header().Get("Vary"), "Accept-Encoding") || !strings.Contains(rec.Header().Get("Vary"), "Cookie") {
		t.Fatalf("expected Vary to contain Cookie and Accept-Encoding, got %q", rec.Header().Get("Vary"))
	}
	gr, err := gzip.NewReader(rec.Body)
	if err != nil {
		t.Fatalf("gzip.NewReader: %v", err)
	}
	decoded, err := io.ReadAll(gr)
	_ = gr.Close()
	if err != nil || string(decoded) != largeBody {
		t.Fatalf("decoded gzip mismatch: err=%v len=%d", err, len(decoded))
	}

	// 2. Small JSON -> uncompressed
	reqSmall := httptest.NewRequest(http.MethodGet, "/small", nil)
	reqSmall.Header.Set("Accept-Encoding", "gzip")
	recSmall := httptest.NewRecorder()
	h.ServeHTTP(recSmall, reqSmall)
	if recSmall.Header().Get("Content-Encoding") != "" {
		t.Fatalf("expected tiny response to stay uncompressed, got %q", recSmall.Header().Get("Content-Encoding"))
	}
	if recSmall.Body.String() != `{"ok":true}` {
		t.Fatalf("unexpected small body: %q", recSmall.Body.String())
	}

	// 3. Binary PDF -> uncompressed even when large
	reqPDF := httptest.NewRequest(http.MethodGet, "/pdf", nil)
	reqPDF.Header.Set("Accept-Encoding", "gzip")
	recPDF := httptest.NewRecorder()
	h.ServeHTTP(recPDF, reqPDF)
	if recPDF.Header().Get("Content-Encoding") != "" {
		t.Fatalf("expected PDF to stay uncompressed, got %q", recPDF.Header().Get("Content-Encoding"))
	}
}
