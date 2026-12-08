package moderation

import (
	"net/url"
	"regexp"
	"strings"

	"golang.org/x/text/unicode/norm"
)

type ChatChannel struct {
	ID         string `json:"id"`
	Label      string `json:"label"`
	Title      string `json:"title"`
	Subtitle   string `json:"subtitle"`
	WelcomePin string `json:"welcomePin"`
}

var ChatChannels = []ChatChannel{
	{
		ID:         "umum",
		Label:      "#umum",
		Title:      "Lounge Umum",
		Subtitle:   "Kenalan, semangat belajar & info CPNS 2026",
		WelcomePin: "Selamat datang di Chat Komunitas CPNSbisa! Yuk kenalan dulu: target instansi dan formasi kamu di CPNS 2026 apa nih?",
	},
	{
		ID:         "bahas-soal",
		Label:      "#bahas-soal",
		Title:      "Bahas Soal",
		Subtitle:   "Tanya-jawab soal TWK, TIU, TKP & SKB",
		WelcomePin: "Lagi ketemu soal TWK, TIU Figural, TKP, atau SKB yang bikin bingung? Tulis di sini biar kita bedah bareng-bareng!",
	},
	{
		ID:         "formasi-berkas",
		Label:      "#formasi-berkas",
		Title:      "Formasi & Berkas",
		Subtitle:   "Syarat khusus instansi & tips Anti-TMS",
		WelcomePin: "Tanya jawab soal syarat khusus instansi, akreditasi, ijazah, dan checklist berkas Anti-TMS SSCASN 2026 di sini ya!",
	},
}

func IsValidChannel(val string) bool {
	for _, c := range ChatChannels {
		if c.ID == val {
			return true
		}
	}
	return false
}

var (
	reReservedName  = regexp.MustCompile(`(?i)^(admin|administrator|mimin|moderator|mod\b|official|staff|cs\s*cpns|cpnsbisa)`)
	reMultiNewline  = regexp.MustCompile(`\n{3,}`)
	reMultiSpaces   = regexp.MustCompile(`[ \t]{2,}`)
	reCollapseSpace = regexp.MustCompile(`[\s._-]+`)
	reTrailingPunct = regexp.MustCompile(`[.,!?)]+$`)
	reHasScheme     = regexp.MustCompile(`(?i)^https?://`)
	reExternalLink  = regexp.MustCompile(`(?i)(https?://[^\s]+|www\.[^\s]+|\b(?:t\.me|wa\.me|bit\.ly|tinyurl\.com|s\.id|linktr\.ee|discord\.gg|youtu\.be)/[^\s]+|\b(?:[a-z0-9-]+\.)+(?:com|net|org|id|co|io|gg|me|link|shop|pro|store|click|cc|ru|pw|xyz|top|site|online|vip|bet|casino|info)\b)`)
	spamPatterns    = []*regexp.Regexp{
		regexp.MustCompile(`(?i)\b(slot\s*gacor|gacor\s*maxwin|maxwin|judol|judi\s*online|togel|sbobet|zeus\s*slot|pragmatic|scatter\s*hitam)\b`),
		regexp.MustCompile(`(?i)\b(joki\s*cpns|joki\s*skd|joki\s*cat|joki\s*skb|jual\s*soal\s*bocor|bocoran\s*soal\s*bkn|ordal\s*cpns|jalur\s*dalam\s*cpns)\b`),
		regexp.MustCompile(`(?i)\b(open\s*bo|vcs\s*murah|pinjol\s*cair|dana\s*kaget\s*gratis)\b`),
	}
)

func StripUnsafeControlChars(input string) string {
	var sb strings.Builder
	sb.Grow(len(input))
	for _, r := range input {
		if (r >= 0x0000 && r <= 0x0008) ||
			r == 0x000B || r == 0x000C ||
			(r >= 0x000E && r <= 0x001F) ||
			r == 0x007F ||
			(r >= 0x200B && r <= 0x200F) ||
			(r >= 0x202A && r <= 0x202E) ||
			(r >= 0x2060 && r <= 0x206F) ||
			r == 0xFEFF {
			continue
		}
		sb.WriteRune(r)
	}
	return sb.String()
}

func IsReservedDisplayName(name string) bool {
	normalized := strings.TrimSpace(norm.NFKC.String(StripUnsafeControlChars(name)))
	return reReservedName.MatchString(normalized)
}

func hasRepeatedRun(s string, minRepeat int) bool {
	var prev rune
	runLen := 0
	for _, r := range s {
		if r == '\n' {
			runLen = 0
			prev = r
			continue
		}
		if runLen > 0 && r == prev {
			runLen++
			if runLen >= minRepeat {
				return true
			}
		} else {
			prev = r
			runLen = 1
		}
	}
	return false
}

func isAllowedCommunityLink(rawMatch string) bool {
	cleaned := reTrailingPunct.ReplaceAllString(strings.TrimSpace(rawMatch), "")
	if cleaned == "" {
		return false
	}
	withScheme := cleaned
	if !reHasScheme.MatchString(cleaned) {
		withScheme = "https://" + cleaned
	}
	u, err := url.Parse(withScheme)
	if err != nil {
		return false
	}
	if !strings.EqualFold(u.Scheme, "https") {
		return false
	}
	if u.User != nil || u.Port() != "" {
		return false
	}
	host := strings.ToLower(u.Hostname())
	if host == "cpnsbisa.com" || host == "cpnsbisa.web.id" || host == "sscasn.bkn.go.id" {
		return true
	}
	if host == "discord.gg" &&
		strings.TrimRight(strings.ToLower(u.Path), "/") == "/eqbhjgkwhn" &&
		u.RawQuery == "" && u.Fragment == "" {
		return true
	}
	return false
}

func CheckModerationPolicy(raw string, isAdmin bool) (string, string) {
	cleaned := StripUnsafeControlChars(raw)
	cleaned = strings.ReplaceAll(cleaned, "\r\n", "\n")
	cleaned = reMultiNewline.ReplaceAllString(cleaned, "\n\n")
	cleaned = reMultiSpaces.ReplaceAllString(cleaned, " ")
	cleaned = strings.TrimSpace(cleaned)

	if len(cleaned) < 1 {
		return "", "Pesan tidak boleh kosong."
	}

	inspectText := norm.NFKC.String(cleaned)
	collapsed := reCollapseSpace.ReplaceAllString(inspectText, " ")

	// Matches /(.)\1{14,}/ -> 15 consecutive identical non-newline characters
	if hasRepeatedRun(inspectText, 15) {
		return "", "Pesan terdeteksi spam karakter berulang."
	}

	if !isAdmin {
		for _, pat := range spamPatterns {
			if pat.MatchString(inspectText) || pat.MatchString(collapsed) {
				return "", "Pesan diblokir oleh filter anti-spam komunitas."
			}
		}
		matches := reExternalLink.FindAllString(inspectText, -1)
		for _, m := range matches {
			if !isAllowedCommunityLink(m) {
				return "", "Link eksternal tidak diizinkan di chat untuk mencegah spam/phishing."
			}
		}
	}

	return cleaned, ""
}

func SanitizeAndValidateChatBody(raw string, isAdmin bool) (string, string) {
	cleaned, errMsg := CheckModerationPolicy(raw, isAdmin)
	if errMsg != "" {
		return "", errMsg
	}
	if len([]rune(cleaned)) > 320 {
		return "", "Pesan maksimal 320 karakter agar chat tetap rapi."
	}
	return cleaned, ""
}
