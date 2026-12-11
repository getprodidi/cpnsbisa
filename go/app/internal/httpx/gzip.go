package httpx

import (
	"bytes"
	"compress/gzip"
	"io"
	"net/http"
	"strings"
	"sync"
)

const gzipMinBytes = 1024

var gzipWriterPool = sync.Pool{
	New: func() any {
		w, _ := gzip.NewWriterLevel(io.Discard, gzip.BestSpeed)
		return w
	},
}

func isCompressibleContentType(ct string) bool {
	ct = strings.ToLower(strings.TrimSpace(ct))
	if ct == "" {
		return false
	}
	if semi := strings.IndexByte(ct, ';'); semi >= 0 {
		ct = strings.TrimSpace(ct[:semi])
	}
	if strings.HasPrefix(ct, "text/") {
		return true
	}
	switch ct {
	case "application/json",
		"application/xml",
		"application/javascript",
		"application/manifest+json",
		"image/svg+xml":
		return true
	default:
		return false
	}
}

func appendVaryAcceptEncoding(h http.Header) {
	existing := h.Values("Vary")
	for _, v := range existing {
		for _, part := range strings.Split(v, ",") {
			if strings.EqualFold(strings.TrimSpace(part), "Accept-Encoding") {
				return
			}
		}
	}
	if len(existing) == 0 {
		h.Set("Vary", "Accept-Encoding")
		return
	}
	h.Set("Vary", strings.Join(existing, ", ")+", Accept-Encoding")
}

type gzipResponseWriter struct {
	http.ResponseWriter
	statusCode  int
	wroteHeader bool
	decided     bool
	useGzip     bool
	buf         bytes.Buffer
	gz          *gzip.Writer
}

func (g *gzipResponseWriter) WriteHeader(code int) {
	if g.wroteHeader {
		return
	}
	g.statusCode = code
	g.wroteHeader = true
	if code == http.StatusNoContent || code == http.StatusNotModified || (code >= 100 && code < 200) {
		g.decided = true
		g.useGzip = false
		g.ResponseWriter.WriteHeader(code)
	}
}

func (g *gzipResponseWriter) commit(forceGzipCheck bool) error {
	if g.decided {
		return nil
	}
	g.decided = true
	if !g.wroteHeader {
		g.statusCode = http.StatusOK
		g.wroteHeader = true
	}

	h := g.ResponseWriter.Header()
	alreadyEncoded := h.Get("Content-Encoding") != ""
	ct := h.Get("Content-Type")
	shouldCompress := forceGzipCheck &&
		!alreadyEncoded &&
		g.buf.Len() >= gzipMinBytes &&
		isCompressibleContentType(ct)

	if shouldCompress {
		g.useGzip = true
		h.Del("Content-Length")
		h.Set("Content-Encoding", "gzip")
		appendVaryAcceptEncoding(h)
		g.ResponseWriter.WriteHeader(g.statusCode)
		gz := gzipWriterPool.Get().(*gzip.Writer)
		gz.Reset(g.ResponseWriter)
		g.gz = gz
		if g.buf.Len() > 0 {
			_, err := g.gz.Write(g.buf.Bytes())
			g.buf.Reset()
			return err
		}
		return nil
	}

	g.useGzip = false
	g.ResponseWriter.WriteHeader(g.statusCode)
	if g.buf.Len() > 0 {
		_, err := g.ResponseWriter.Write(g.buf.Bytes())
		g.buf.Reset()
		return err
	}
	return nil
}

func (g *gzipResponseWriter) Write(p []byte) (int, error) {
	if !g.wroteHeader {
		g.statusCode = http.StatusOK
		g.wroteHeader = true
	}
	if !g.decided {
		g.buf.Write(p)
		if g.buf.Len() >= gzipMinBytes {
			if err := g.commit(true); err != nil {
				return 0, err
			}
		}
		return len(p), nil
	}
	if g.useGzip {
		return g.gz.Write(p)
	}
	return g.ResponseWriter.Write(p)
}

func (g *gzipResponseWriter) finish() {
	if !g.decided {
		if g.wroteHeader || g.buf.Len() > 0 {
			_ = g.commit(true)
		}
	}
	if g.gz != nil {
		_ = g.gz.Close()
		gzipWriterPool.Put(g.gz)
		g.gz = nil
	}
}

// GzipMiddleware compresses JSON/XML/text responses >= 1 KiB when the client accepts gzip.
// Binary responses (PDF, PNG) and tiny JSON replies pass through unmodified.
func GzipMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodHead || !strings.Contains(strings.ToLower(r.Header.Get("Accept-Encoding")), "gzip") {
			next.ServeHTTP(w, r)
			return
		}
		gw := &gzipResponseWriter{ResponseWriter: w, statusCode: http.StatusOK}
		defer gw.finish()
		next.ServeHTTP(gw, r)
	})
}
