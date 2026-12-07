# CPNSbisa Hybrid Deployment Guide (Go API + Next.js SSR UI)

## Artifacts Built
- Linux production binary (static pure Go, `CGO_ENABLED=0`): `go/app/bin/cpnsbisa-go-linux-amd64`
- Windows local binary: `go/app/bin/cpnsbisa-go.exe`
- Systemd unit: `go/deploy/cpnsbisa-go.service`
- Nginx routing snippet: `go/deploy/nginx-cpnsbisa-hybrid.conf`

## VPS Deployment Steps (Ubuntu/Debian)

1. Upload `go/app/bin/cpnsbisa-go-linux-amd64` to `/var/www/cpnsbisa/go/app/bin/cpnsbisa-go-linux-amd64` and make it executable:
   ```bash
   chmod +x /var/www/cpnsbisa/go/app/bin/cpnsbisa-go-linux-amd64
   ```

2. Install and start the Go API service:
   ```bash
   sudo cp /var/www/cpnsbisa/go/deploy/cpnsbisa-go.service /etc/systemd/system/cpnsbisa-go.service
   sudo systemctl daemon-reload
   sudo systemctl enable --now cpnsbisa-go
   curl -s http://127.0.0.1:8080/api/health
   ```
   Expected response: `{"db":"ok","ok":true,"service":"cpnsbisa-go","uptimeSec":...}`

3. Add `GO_API_BASE_URL="http://127.0.0.1:8080"` to Next.js `.env` and restart Next.js so SSR pages offload the 54 MB BKN dataset to Go instead of loading a second copy into V8 RAM.

4. Apply the location blocks from `nginx-cpnsbisa-hybrid.conf`, verify, and reload Nginx:
   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   ```

## Instant Rollback
Point `location /api/` back to `http://127.0.0.1:3000`, remove `GO_API_BASE_URL` from `.env`, and reload Nginx. Zero schema changes are needed because Go and Prisma share the exact same SQLite schema and epoch-millisecond DateTime format.
