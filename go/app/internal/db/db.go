package db

import (
	"crypto/rand"
	"database/sql"
	"encoding/binary"
	"fmt"
	"math/big"
	"runtime"
	"strconv"
	"strings"
	"sync/atomic"
	"time"

	_ "modernc.org/sqlite"
)

// Open opens a Prisma-compatible SQLite database using pure-Go modernc.org/sqlite (no cgo).
func Open(sqlitePath string) (*sql.DB, error) {
	mmapPragma := ""
	if runtime.GOOS != "windows" {
		mmapPragma = "&_pragma=mmap_size(134217728)"
	}
	dsn := fmt.Sprintf(
		"file:%s?_pragma=busy_timeout(5000)&_pragma=foreign_keys(1)&_pragma=journal_mode(WAL)&_pragma=synchronous(NORMAL)&_pragma=cache_size(-32000)&_pragma=temp_store(MEMORY)&_pragma=wal_autocheckpoint(1000)%s",
		sqlitePath,
		mmapPragma,
	)
	conn, err := sql.Open("sqlite", dsn)
	if err != nil {
		return nil, fmt.Errorf("open sqlite %s: %w", sqlitePath, err)
	}
	// SQLite handles concurrent reads well, and keeping pool modest avoids SQLITE_BUSY under parallel writes.
	conn.SetMaxOpenConns(4)
	conn.SetMaxIdleConns(4)
	conn.SetConnMaxLifetime(30 * time.Minute)
	if err := conn.Ping(); err != nil {
		_ = conn.Close()
		return nil, fmt.Errorf("ping sqlite %s: %w", sqlitePath, err)
	}
	// Ensure sessionVersion column exists on existing SQLite databases (idempotent).
	var userTable string
	if err := conn.QueryRow(`SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'User'`).Scan(&userTable); err == nil && userTable == "User" {
		_, _ = conn.Exec(`ALTER TABLE "User" ADD COLUMN "sessionVersion" INTEGER NOT NULL DEFAULT 1`)
	}
	return conn, nil
}

// PrismaTime scans Prisma SQLite DateTime values (stored as Unix epoch milliseconds INTEGER
// or ISO-8601 TEXT) and formats them as JavaScript Date.toISOString() ("2006-01-02T15:04:05.000Z").
type PrismaTime struct {
	Time  time.Time
	Valid bool
}

func NowMillis() int64 {
	return time.Now().UTC().UnixMilli()
}

func FormatJSISO(t time.Time) string {
	return t.UTC().Format("2006-01-02T15:04:05.000Z")
}

func ParsePrismaTime(v any) (time.Time, bool) {
	switch x := v.(type) {
	case nil:
		return time.Time{}, false
	case time.Time:
		return x.UTC(), true
	case int64:
		return time.UnixMilli(x).UTC(), true
	case int:
		return time.UnixMilli(int64(x)).UTC(), true
	case float64:
		return time.UnixMilli(int64(x)).UTC(), true
	case []byte:
		return parseTimeString(string(x))
	case string:
		return parseTimeString(x)
	default:
		return parseTimeString(fmt.Sprint(x))
	}
}

func parseTimeString(raw string) (time.Time, bool) {
	s := strings.TrimSpace(raw)
	if s == "" {
		return time.Time{}, false
	}
	if n, err := strconv.ParseInt(s, 10, 64); err == nil {
		return time.UnixMilli(n).UTC(), true
	}
	layouts := []string{
		time.RFC3339Nano,
		time.RFC3339,
		"2006-01-02 15:04:05.999999999-07:00",
		"2006-01-02 15:04:05.999",
		"2006-01-02 15:04:05",
		"2006-01-02",
	}
	for _, layout := range layouts {
		if t, err := time.Parse(layout, s); err == nil {
			return t.UTC(), true
		}
	}
	return time.Time{}, false
}

func (pt *PrismaTime) Scan(src any) error {
	t, ok := ParsePrismaTime(src)
	pt.Time = t
	pt.Valid = ok
	return nil
}

func (pt PrismaTime) ISOString() string {
	if !pt.Valid {
		return ""
	}
	return FormatJSISO(pt.Time)
}

func (pt PrismaTime) ISOStringPtr() *string {
	if !pt.Valid {
		return nil
	}
	s := FormatJSISO(pt.Time)
	return &s
}

func BoolToInt(b bool) int {
	if b {
		return 1
	}
	return 0
}

var cuidCounter atomic.Uint64

// NewID generates a Prisma CUID-style sortable lowercase alphanumeric identifier (`c` + 24 base36 chars).
func NewID() string {
	ts := strconv.FormatInt(time.Now().UnixMilli(), 36)
	cnt := strconv.FormatUint(cuidCounter.Add(1)%1679616, 36)
	for len(cnt) < 4 {
		cnt = "0" + cnt
	}
	var rb [10]byte
	_, _ = rand.Read(rb[:])
	rnd := new(big.Int).SetBytes(rb[:]).Text(36)
	if len(rnd) > 12 {
		rnd = rnd[:12]
	}
	for len(rnd) < 12 {
		rnd = "0" + rnd
	}
	var hostByte [2]byte
	_, _ = rand.Read(hostByte[:])
	fp := strconv.FormatUint(uint64(binary.BigEndian.Uint16(hostByte[:])), 36)
	for len(fp) < 3 {
		fp = "0" + fp
	}
	return "c" + ts + cnt + fp[:3] + rnd
}

// WIBDateKey returns the current YYYY-MM-DD date string in Asia/Jakarta (UTC+7), matching JS WIB logic.
func WIBDateKey(now time.Time) string {
	wib := now.UTC().Add(7 * time.Hour)
	return wib.Format("2006-01-02")
}
