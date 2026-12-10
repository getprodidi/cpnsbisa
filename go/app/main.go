// CPNSbisa Go server supporting front-door, GO_API_ONLY=1, and NEXT_UPSTREAM_URL proxy modes.
package main

import (
	"context"
	"fmt"
	"net"
	"net/http"
	"net/http/httputil"
	"net/url"
	"os"
	"os/signal"
	"strings"
	"syscall"
	"time"

	"next/original"
	"next/units"
)

func main() {
	port := strings.TrimSpace(os.Getenv("PORT"))
	if port == "" {
		port = "8080"
	}
	bindAddr := strings.TrimSpace(os.Getenv("BIND_ADDR"))
	if bindAddr == "" {
		bindAddr = "127.0.0.1:" + port
	}

	apiOnly := strings.EqualFold(strings.TrimSpace(os.Getenv("GO_API_ONLY")), "1") ||
		strings.EqualFold(strings.TrimSpace(os.Getenv("GO_API_ONLY")), "true")
	upstreamURL := strings.TrimSpace(os.Getenv("NEXT_UPSTREAM_URL"))

	if apiOnly || upstreamURL != "" {
		var fallback http.Handler
		if !apiOnly && upstreamURL != "" {
			u, err := url.Parse(upstreamURL)
			if err != nil || u.Scheme == "" || u.Host == "" {
				fmt.Fprintf(os.Stderr, "cpnsbisa-go: invalid NEXT_UPSTREAM_URL %q\n", upstreamURL)
				os.Exit(1)
			}
			proxy := &httputil.ReverseProxy{
				Rewrite: func(pr *httputil.ProxyRequest) {
					pr.SetURL(u)
					pr.Out.Host = pr.In.Host
					pr.SetXForwarded()
				},
				Transport: &http.Transport{
					DialContext: (&net.Dialer{
						Timeout:   5 * time.Second,
						KeepAlive: 30 * time.Second,
					}).DialContext,
					MaxIdleConns:          100,
					IdleConnTimeout:       60 * time.Second,
					ResponseHeaderTimeout: 60 * time.Second,
				},
			}
			fallback = proxy
		}

		listener, err := net.Listen("tcp", bindAddr)
		if err != nil {
			fmt.Fprintf(os.Stderr, "cpnsbisa-go: binding %s: %v\n", bindAddr, err)
			os.Exit(1)
		}
		server := &http.Server{
			Handler:           units.NewRouter(fallback),
			ReadHeaderTimeout: 10 * time.Second,
			ReadTimeout:       30 * time.Second,
			WriteTimeout:      90 * time.Second,
			IdleTimeout:       60 * time.Second,
			MaxHeaderBytes:    64 << 10,
		}

		sigCh := make(chan os.Signal, 2)
		signal.Notify(sigCh, os.Interrupt, syscall.SIGTERM)

		go func() {
			if err := server.Serve(listener); err != nil && err != http.ErrServerClosed {
				fmt.Fprintf(os.Stderr, "cpnsbisa-go: serve error: %v\n", err)
				os.Exit(1)
			}
		}()

		<-sigCh
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		_ = server.Shutdown(ctx)
		cancel()
		return
	}

	original.ReportFallbacks()
	orig := original.Start()
	listener, err := net.Listen("tcp", bindAddr)
	if err != nil {
		orig.Stop()
		fmt.Fprintf(os.Stderr, "front door: binding %s: %v\n", bindAddr, err)
		os.Exit(1)
	}
	server := &http.Server{
		Handler:           units.Router(orig),
		ReadHeaderTimeout: 10 * time.Second,
		ReadTimeout:       30 * time.Second,
		WriteTimeout:      90 * time.Second,
		IdleTimeout:       60 * time.Second,
		MaxHeaderBytes:    64 << 10,
	}
	go func() { _ = server.Serve(listener) }()
	<-orig.Stopping()
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	_ = server.Shutdown(ctx)
	cancel()
	orig.Stop()
}
