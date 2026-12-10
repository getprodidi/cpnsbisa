package config

import (
	"bufio"
	"os"
	"path/filepath"
	"strings"
	"sync"
)

type Config struct {
	RootDir           string
	DatabasePath      string
	JWTSecret         string
	NodeEnv           string
	CookieSecure      string
	NextPublicR2URL   string
	R2PublicURL       string
	GeminiAPIKey      string
	AIBackupBaseURL   string
	AIBackupAPIKey    string
	AIBackupModel     string
	ElevenLabsAPIKey   string
	ElevenLabsVoiceID  string
	GoogleClientID     string
	GoogleClientSecret string
	GoogleRedirectURI  string
	ResendAPIKey       string
	EmailFrom          string
	AppBaseURL         string
}

var (
	once   sync.Once
	cached *Config
)

// Load loads .env from rootDir (if present, without overriding already-set OS env vars)
// and resolves all runtime configuration values.
func Load(rootDir string) *Config {
	once.Do(func() {
		cached = loadFresh(rootDir)
	})
	return cached
}

// LoadFresh builds a fresh Config for a given rootDir (useful in tests).
func LoadFresh(rootDir string) *Config {
	return loadFresh(rootDir)
}

func loadFresh(rootDir string) *Config {
	if rootDir == "" {
		if wd, err := os.Getwd(); err == nil {
			rootDir = wd
		}
	}
	loadDotEnv(filepath.Join(rootDir, ".env"))

	dbURL := strings.TrimSpace(os.Getenv("DATABASE_URL"))
	dbPath := resolveSQLitePath(rootDir, dbURL)

	return &Config{
		RootDir:           rootDir,
		DatabasePath:      dbPath,
		JWTSecret:         strings.TrimSpace(os.Getenv("JWT_SECRET")),
		NodeEnv:           strings.TrimSpace(os.Getenv("NODE_ENV")),
		CookieSecure:      strings.TrimSpace(os.Getenv("COOKIE_SECURE")),
		NextPublicR2URL:   strings.TrimSpace(os.Getenv("NEXT_PUBLIC_R2_PUBLIC_URL")),
		R2PublicURL:       strings.TrimSpace(os.Getenv("R2_PUBLIC_URL")),
		GeminiAPIKey:      strings.TrimSpace(os.Getenv("GEMINI_API_KEY")),
		AIBackupBaseURL:   strings.TrimSpace(os.Getenv("AI_BACKUP_BASE_URL")),
		AIBackupAPIKey:    strings.TrimSpace(os.Getenv("AI_BACKUP_API_KEY")),
		AIBackupModel:     strings.TrimSpace(os.Getenv("AI_BACKUP_MODEL")),
		ElevenLabsAPIKey:   strings.TrimSpace(os.Getenv("ELEVENLABS_API_KEY")),
		ElevenLabsVoiceID:  strings.TrimSpace(os.Getenv("ELEVENLABS_VOICE_ID")),
		GoogleClientID:     strings.TrimSpace(os.Getenv("GOOGLE_CLIENT_ID")),
		GoogleClientSecret: strings.TrimSpace(os.Getenv("GOOGLE_CLIENT_SECRET")),
		GoogleRedirectURI:  strings.TrimSpace(os.Getenv("GOOGLE_REDIRECT_URI")),
		ResendAPIKey:       strings.TrimSpace(os.Getenv("RESEND_API_KEY")),
		EmailFrom:          strings.TrimSpace(os.Getenv("EMAIL_FROM")),
		AppBaseURL:         strings.TrimSpace(os.Getenv("APP_BASE_URL")),
	}
}

func resolveSQLitePath(rootDir, rawURL string) string {
	if rawURL == "" {
		return filepath.Join(rootDir, "prisma", "dev.db")
	}
	cleaned := strings.TrimPrefix(rawURL, "file:")
	// Prisma resolves relative SQLite URLs relative to prisma/ directory.
	if !filepath.IsAbs(cleaned) {
		prismaCandidate := filepath.Join(rootDir, "prisma", cleaned)
		if _, err := os.Stat(prismaCandidate); err == nil {
			return prismaCandidate
		}
		rootCandidate := filepath.Join(rootDir, cleaned)
		if _, err := os.Stat(rootCandidate); err == nil {
			return rootCandidate
		}
		return prismaCandidate
	}
	return cleaned
}

func loadDotEnv(envPath string) {
	f, err := os.Open(envPath)
	if err != nil {
		return
	}
	defer f.Close()

	sc := bufio.NewScanner(f)
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		eq := strings.IndexByte(line, '=')
		if eq <= 0 {
			continue
		}
		key := strings.TrimSpace(line[:eq])
		val := strings.TrimSpace(line[eq+1:])
		if len(val) >= 2 && ((val[0] == '"' && val[len(val)-1] == '"') || (val[0] == '\'' && val[len(val)-1] == '\'')) {
			val = val[1 : len(val)-1]
		}
		if _, exists := os.LookupEnv(key); !exists {
			_ = os.Setenv(key, val)
		}
	}
}
