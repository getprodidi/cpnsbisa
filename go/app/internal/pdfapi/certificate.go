package pdfapi

import (
	"bytes"
	"database/sql"
	"encoding/json"
	"fmt"
	"math"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"
	"unicode"

	"github.com/go-pdf/fpdf"
	"github.com/yeqown/go-qrcode/v2"
	"golang.org/x/text/unicode/norm"

	"next/internal/auth"
	"next/internal/db"
	"next/internal/examapi"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

const siteBaseURL = "https://cpnsbisa.web.id"

var (
	reSafeID      = regexp.MustCompile(`^[a-zA-Z0-9_-]{8,64}$`)
	reNonAlnum    = regexp.MustCompile(`[^A-Z0-9]`)
	reSafeSlug    = regexp.MustCompile(`[^a-zA-Z0-9-]+`)
	reTrimHyphens = regexp.MustCompile(`^-+|-+$`)
	reMultiSpace  = regexp.MustCompile(`\s+`)

	idMonths = []string{
		"", "Januari", "Februari", "Maret", "April", "Mei", "Juni",
		"Juli", "Agustus", "September", "Oktober", "November", "Desember",
	}
)

type Handler struct {
	db   *sql.DB
	auth *auth.Service
	sec  httpx.SecurityHeaders
}

func NewHandler(database *sql.DB, authSvc *auth.Service, sec httpx.SecurityHeaders) *Handler {
	return &Handler{db: database, auth: authSvc, sec: sec}
}

func (h *Handler) Register(mux *http.ServeMux) {
	mux.HandleFunc("/api/sertifikat/{attemptId}/pdf", h.handleCertificatePDF)
	mux.HandleFunc("/api/history/{attemptId}/review-pdf", h.handleReviewPDF)
}

func formatIndonesianDate(t time.Time) string {
	wib := t.UTC().Add(7 * time.Hour)
	return fmt.Sprintf("%02d %s %d", wib.Day(), idMonths[int(wib.Month())], wib.Year())
}

func toWinAnsi(input string) string {
	nfkd := norm.NFKD.String(input)
	var sb strings.Builder
	sb.Grow(len(nfkd))
	for _, r := range nfkd {
		if unicode.Is(unicode.Mn, r) {
			continue
		}
		switch r {
		case '\u2013', '\u2014':
			sb.WriteByte('-')
		case '\u2018', '\u2019':
			sb.WriteByte('\'')
		case '\u201C', '\u201D':
			sb.WriteByte('"')
		default:
			if (r >= 0x20 && r <= 0x7E) || (r >= 0xA0 && r <= 0xFF) {
				sb.WriteRune(r)
			}
		}
	}
	return strings.TrimSpace(reMultiSpace.ReplaceAllString(sb.String(), " "))
}

type qrBitmapCapture struct {
	bitmap [][]bool
}

func (q *qrBitmapCapture) Write(mat qrcode.Matrix) error {
	q.bitmap = mat.Bitmap()
	return nil
}

func (q *qrBitmapCapture) Close() error { return nil }

type CertificateSubtestItem struct {
	Code         string
	Score        int
	MaxScore     int
	PassingGrade int
	Passed       bool
}

type CertificatePayload struct {
	AttemptID          string
	CertificateNo      string
	UserName           string
	PackageTitle       string
	PackageSlug        string
	PackageType        string
	AttemptNumber      int
	TotalScore         int
	MaxTotal           int
	IsPassed           bool
	SubmittedAt        time.Time
	SubmittedDateLabel string
	DurationLabel      string
	StrictMode         bool
	IsProctorVerified  bool
	ViolationCount     int
	Subtests           []CertificateSubtestItem
	VerifyURL          string
	FileName           string
}

func buildCertificateNo(pkgType string, attemptNumber int, attemptID string) string {
	safeType := reNonAlnum.ReplaceAllString(strings.ToUpper(pkgType), "")
	if safeType == "" {
		safeType = "CAT"
	}
	tail := strings.ToUpper(attemptID)
	if len(tail) > 8 {
		tail = tail[len(tail)-8:]
	}
	return fmt.Sprintf("CPNSBISA-%s-%d-%s", safeType, attemptNumber, tail)
}

func GenerateCertificatePDF(cert CertificatePayload) ([]byte, error) {
	// A4 Landscape in points: 841.89 x 595.28
	pdf := fpdf.NewCustom(&fpdf.InitType{
		OrientationStr: "L",
		UnitStr:        "pt",
		Size:           fpdf.SizeType{Wd: 595.28, Ht: 841.89},
	})
	pdf.SetMargins(0, 0, 0)
	pdf.SetAutoPageBreak(false, 0)
	pdf.SetTitle("Sertifikat Kelulusan Tryout - "+toWinAnsi(cert.UserName), false)
	pdf.SetAuthor("CPNSbisa!", false)
	pdf.SetSubject("Sertifikat Kelulusan "+toWinAnsi(cert.PackageTitle), false)
	pdf.SetCreator("CPNSbisa! Digital Certificate Engine (Go)", false)
	pdf.AddPage()

	const W = 841.89
	const H = 595.28

	pdf.SetFillColor(255, 255, 255)
	pdf.Rect(0, 0, W, H, "F")

	pdf.SetFillColor(17, 117, 96)
	pdf.Rect(0, 0, 22, H, "F")
	pdf.SetFillColor(94, 234, 212)
	pdf.Rect(22, 0, 4.5, H, "F")

	const frameX = 42.0
	const frameY = 24.0
	const frameW = W - frameX - 24.0
	const frameH = H - frameY*2

	pdf.SetDrawColor(17, 117, 96)
	pdf.SetLineWidth(1.8)
	pdf.Rect(frameX, frameY, frameW, frameH, "D")

	pdf.SetDrawColor(221, 230, 224)
	pdf.SetLineWidth(0.9)
	pdf.Rect(frameX+6, frameY+6, frameW-12, frameH-12, "D")

	pdf.SetDrawColor(17, 117, 96)
	pdf.SetLineWidth(2.2)
	const cLen = 14.0
	ix1, iy1 := frameX+6, frameY+6
	ix2, iy2 := frameX+frameW-6, frameY+frameH-6
	corners := [][4]float64{
		{ix1, iy1, 1, 1},
		{ix2, iy1, -1, 1},
		{ix1, iy2, 1, -1},
		{ix2, iy2, -1, -1},
	}
	for _, c := range corners {
		pdf.Line(c[0], c[1], c[0]+c[2]*cLen, c[1])
		pdf.Line(c[0], c[1], c[0], c[1]+c[3]*cLen)
	}

	const contentLeft = frameX + 28
	const contentRight = frameX + frameW - 28
	const contentW = contentRight - contentLeft
	const centerX = contentLeft + contentW/2

	const topY = 58.0
	pdf.SetFillColor(17, 117, 96)
	pdf.Rect(contentLeft, topY-6, 15, 30, "F")
	pdf.SetFillColor(10, 31, 27)
	pdf.Rect(contentLeft+15, topY-6, 15, 30, "F")
	pdf.SetDrawColor(94, 234, 212)
	pdf.SetLineWidth(2.5)
	pdf.Line(contentLeft+7, topY+10, contentLeft+13, topY+16)
	pdf.Line(contentLeft+13, topY+16, contentLeft+23, topY+3)

	pdf.SetTextColor(10, 31, 27)
	pdf.SetFont("Helvetica", "B", 16)
	pdf.Text(contentLeft+38, topY+10, "CPNSbisa!")
	pdf.SetTextColor(73, 96, 90)
	pdf.SetFont("Helvetica", "B", 7.5)
	pdf.Text(contentLeft+38, topY+23, "PLATFORM SIMULASI CAT CPNS INDONESIA")

	pdf.SetFont("Helvetica", "B", 7.5)
	pdf.SetTextColor(73, 96, 90)
	lbl := "NO. SERTIFIKAT"
	pdf.Text(contentRight-pdf.GetStringWidth(lbl), topY+2, lbl)

	pdf.SetFont("Courier", "B", 10.5)
	pdf.SetTextColor(17, 117, 96)
	certNo := toWinAnsi(cert.CertificateNo)
	pdf.Text(contentRight-pdf.GetStringWidth(certNo), topY+15, certNo)

	modeBadge := "SIMULASI CAT STANDAR"
	bgR, bgG, bgB := 230, 244, 240
	fgR, fgG, fgB := 17, 117, 96
	if cert.IsProctorVerified {
		modeBadge = "TERVERIFIKASI MODE KETAT BKN"
		bgR, bgG, bgB = 220, 252, 231
		fgR, fgG, fgB = 21, 128, 61
	} else if cert.StrictMode {
		modeBadge = "SIMULASI CAT MODE KETAT BKN"
	}
	pdf.SetFont("Helvetica", "B", 7.5)
	badgeW := pdf.GetStringWidth(modeBadge) + 16
	pdf.SetFillColor(bgR, bgG, bgB)
	pdf.SetDrawColor(fgR, fgG, fgB)
	pdf.SetLineWidth(0.6)
	pdf.Rect(contentRight-badgeW, topY+21, badgeW, 16, "FD")
	pdf.SetTextColor(fgR, fgG, fgB)
	pdf.Text(contentRight-badgeW+8, topY+31.5, modeBadge)

	pdf.SetDrawColor(221, 230, 224)
	pdf.SetLineWidth(0.8)
	pdf.Line(contentLeft, topY+44, contentRight, topY+44)

	heroY := topY + 72
	pdf.SetFont("Helvetica", "B", 13.5)
	pdf.SetTextColor(17, 117, 96)
	drawCenteredPDFText(pdf, "SERTIFIKAT KELULUSAN TRYOUT", centerX, heroY)

	pdf.SetDrawColor(180, 83, 9)
	pdf.SetLineWidth(1.8)
	pdf.Line(centerX-74, heroY+8, centerX+74, heroY+8)

	pdf.SetFont("Helvetica", "", 10.5)
	pdf.SetTextColor(73, 96, 90)
	drawCenteredPDFText(pdf, "Diberikan kepada:", centerX, heroY+28)

	nameSafe := toWinAnsi(cert.UserName)
	nameSize := 32.0
	for nameSize > 18 {
		pdf.SetFont("Times", "B", nameSize)
		if pdf.GetStringWidth(nameSafe) <= contentW-40 {
			break
		}
		nameSize -= 1
	}
	pdf.SetFont("Times", "B", nameSize)
	pdf.SetTextColor(13, 31, 27)
	nameY := heroY + 66
	drawCenteredPDFText(pdf, nameSafe, centerX, nameY)

	nameLineW := pdf.GetStringWidth(nameSafe) + 28
	if nameLineW < 200 {
		nameLineW = 200
	}
	if nameLineW > contentW-80 {
		nameLineW = contentW - 80
	}
	pdf.SetDrawColor(221, 230, 224)
	pdf.SetLineWidth(0.9)
	pdf.Line(centerX-nameLineW/2, nameY+8, centerX+nameLineW/2, nameY+8)

	pdf.SetFont("Helvetica", "", 10.5)
	pdf.SetTextColor(73, 96, 90)
	drawCenteredPDFText(pdf, "Telah menyelesaikan dan dinyatakan LULUS NILAI AMBANG BATAS (Passing Grade) pada:", centerX, nameY+28)

	pdf.SetFont("Helvetica", "B", 12.5)
	pdf.SetTextColor(13, 31, 27)
	pkgDisp := truncatePDFText(pdf, fmt.Sprintf("%s (Percobaan #%d)", cert.PackageTitle, cert.AttemptNumber), contentW-24)
	drawCenteredPDFText(pdf, pkgDisp, centerX, nameY+46)

	const bandY = 304.0
	const bandH = 114.0
	pdf.SetFillColor(248, 250, 249)
	pdf.SetDrawColor(221, 230, 224)
	pdf.SetLineWidth(1.0)
	pdf.Rect(contentLeft, bandY, contentW, bandH, "FD")

	const totalBoxW = 192.0
	pdf.SetFillColor(10, 31, 27)
	pdf.Rect(contentLeft+12, bandY+12, totalBoxW, bandH-24, "F")

	pdf.SetFont("Helvetica", "B", 8)
	pdf.SetTextColor(94, 234, 212)
	pdf.Text(contentLeft+24, bandY+30, "TOTAL SKOR AKHIR")

	scoreStr := strconv.Itoa(cert.TotalScore)
	pdf.SetFont("Helvetica", "B", 32)
	pdf.SetTextColor(255, 255, 255)
	pdf.Text(contentLeft+24, bandY+66, scoreStr)
	scW := pdf.GetStringWidth(scoreStr)

	pdf.SetFont("Helvetica", "B", 13)
	pdf.SetTextColor(203, 213, 225)
	pdf.Text(contentLeft+28+scW, bandY+63, fmt.Sprintf("/ %d", cert.MaxTotal))

	passedLabel := "LULUS AMBANG BATAS"
	pdf.SetFont("Helvetica", "B", 7.5)
	pillW := pdf.GetStringWidth(passedLabel) + 14
	pdf.SetFillColor(21, 128, 61)
	pdf.Rect(contentLeft+24, bandY+76, pillW, 16, "F")
	pdf.SetTextColor(255, 255, 255)
	pdf.Text(contentLeft+31, bandY+86.5, passedLabel)

	subtests := cert.Subtests
	if len(subtests) > 4 {
		subtests = subtests[:4]
	}
	gridLeft := contentLeft + totalBoxW + 24
	gridW := contentRight - 12 - gridLeft
	colCount := len(subtests)
	if colCount < 1 {
		colCount = 1
	}
	const colGap = 10.0
	cardW := (gridW - colGap*float64(colCount-1)) / float64(colCount)
	cardH := bandH - 24

	for idx, st := range subtests {
		cx := gridLeft + float64(idx)*(cardW+colGap)
		cy := bandY + 12

		pdf.SetFillColor(255, 255, 255)
		pdf.SetDrawColor(221, 230, 224)
		pdf.SetLineWidth(0.9)
		pdf.Rect(cx, cy, cardW, cardH, "FD")

		if st.Passed {
			pdf.SetFillColor(21, 128, 61)
		} else {
			pdf.SetFillColor(17, 117, 96)
		}
		pdf.Rect(cx, cy, cardW, 3.5, "F")

		pdf.SetFont("Helvetica", "B", 11)
		pdf.SetTextColor(17, 117, 96)
		pdf.Text(cx+12, cy+22, toWinAnsi(st.Code))

		pdf.SetFont("Helvetica", "B", 6.8)
		pTxt := "LULUS PG"
		pw := pdf.GetStringWidth(pTxt) + 10
		pdf.SetFillColor(220, 252, 231)
		pdf.Rect(cx+cardW-pw-10, cy+11, pw, 13, "F")
		pdf.SetTextColor(21, 128, 61)
		pdf.Text(cx+cardW-pw-5, cy+20, pTxt)

		valStr := strconv.Itoa(st.Score)
		pdf.SetFont("Helvetica", "B", 24)
		pdf.SetTextColor(13, 31, 27)
		pdf.Text(cx+12, cy+58, valStr)
		vw := pdf.GetStringWidth(valStr)

		pdf.SetFont("Helvetica", "", 10)
		pdf.SetTextColor(73, 96, 90)
		pdf.Text(cx+15+vw, cy+55, fmt.Sprintf("/ %d", st.MaxScore))
		pdf.SetFont("Helvetica", "", 8.5)
		pdf.Text(cx+12, cy+77, fmt.Sprintf("Ambang Batas: %d", st.PassingGrade))
	}

	const footerY = 448.0
	pdf.SetFont("Helvetica", "B", 7.5)
	pdf.SetTextColor(73, 96, 90)
	pdf.Text(contentLeft, footerY, "DITERBITKAN SECARA DIGITAL")
	pdf.SetFont("Helvetica", "B", 11)
	pdf.SetTextColor(13, 31, 27)
	pdf.Text(contentLeft, footerY+15, toWinAnsi(cert.SubmittedDateLabel))
	pdf.SetFont("Helvetica", "", 8.5)
	pdf.SetTextColor(73, 96, 90)
	pdf.Text(contentLeft, footerY+30, toWinAnsi("Durasi pengerjaan: "+cert.DurationLabel))
	pdf.SetFont("Helvetica", "", 7.5)
	pdf.Text(contentLeft, footerY+48, "Bukti kelulusan simulasi mandiri di CPNSbisa!.")
	pdf.Text(contentLeft, footerY+59, "Bukan dokumen resmi kelulusan seleksi BKN.")

	sigCenterX := centerX + 12
	pdf.SetFillColor(230, 244, 240)
	pdf.SetDrawColor(17, 117, 96)
	pdf.SetLineWidth(1.5)
	pdf.Circle(sigCenterX-66, footerY+28, 26, "FD")
	pdf.SetLineWidth(0.6)
	pdf.Circle(sigCenterX-66, footerY+28, 21, "D")
	pdf.SetFont("Helvetica", "B", 6.5)
	pdf.SetTextColor(17, 117, 96)
	drawCenteredPDFText(pdf, "CPNSBISA", sigCenterX-66, footerY+25)
	pdf.SetFont("Helvetica", "B", 7.5)
	pdf.SetTextColor(21, 128, 61)
	drawCenteredPDFText(pdf, "VALID", sigCenterX-66, footerY+36)

	pdf.SetDrawColor(13, 31, 27)
	pdf.SetLineWidth(0.9)
	pdf.Line(sigCenterX-24, footerY+32, sigCenterX+94, footerY+32)
	pdf.SetFont("Helvetica", "B", 9.5)
	pdf.SetTextColor(13, 31, 27)
	pdf.Text(sigCenterX-24, footerY+45, "Tim Akademik CPNSbisa!")
	pdf.SetFont("Helvetica", "", 8)
	pdf.SetTextColor(73, 96, 90)
	pdf.Text(sigCenterX-24, footerY+57, "Penyelenggara Simulasi CAT")

	const qrBoxSize = 72.0
	qrBoxX := contentRight - qrBoxSize
	qrBoxY := footerY - 6
	pdf.SetFillColor(255, 255, 255)
	pdf.SetDrawColor(221, 230, 224)
	pdf.SetLineWidth(0.9)
	pdf.Rect(qrBoxX-4, qrBoxY-4, qrBoxSize+8, qrBoxSize+8, "FD")

	if qrc, err := qrcode.New(cert.VerifyURL); err == nil {
		capW := &qrBitmapCapture{}
		if err := qrc.Save(capW); err == nil && len(capW.bitmap) > 0 {
			n := len(capW.bitmap)
			cell := qrBoxSize / float64(n)
			pdf.SetFillColor(13, 31, 27)
			for row := 0; row < n; row++ {
				for col := 0; col < len(capW.bitmap[row]); col++ {
					if capW.bitmap[row][col] {
						pdf.Rect(qrBoxX+float64(col)*cell, qrBoxY+float64(row)*cell, cell+0.15, cell+0.15, "F")
					}
				}
			}
		}
	}

	pdf.SetFont("Helvetica", "B", 7.5)
	pdf.SetTextColor(17, 117, 96)
	qrLbl := "VERIFIKASI KEASLIAN"
	pdf.Text(qrBoxX-14-pdf.GetStringWidth(qrLbl), footerY+8, qrLbl)

	pdf.SetFont("Helvetica", "", 7.5)
	pdf.SetTextColor(73, 96, 90)
	s1 := "Pindai kode QR untuk cek"
	pdf.Text(qrBoxX-14-pdf.GetStringWidth(s1), footerY+21, s1)
	s2 := "keaslian skor di server"
	pdf.Text(qrBoxX-14-pdf.GetStringWidth(s2), footerY+32, s2)

	pdf.SetFont("Courier", "B", 8)
	pdf.SetTextColor(13, 31, 27)
	uShort := "cpnsbisa.web.id"
	pdf.Text(qrBoxX-14-pdf.GetStringWidth(uShort), footerY+48, uShort)

	var buf bytes.Buffer
	if err := pdf.Output(&buf); err != nil {
		return nil, err
	}
	return buf.Bytes(), nil
}

func drawCenteredPDFText(pdf *fpdf.Fpdf, text string, centerX, y float64) {
	safe := toWinAnsi(text)
	w := pdf.GetStringWidth(safe)
	pdf.Text(centerX-w/2, y, safe)
}

func truncatePDFText(pdf *fpdf.Fpdf, text string, maxWidth float64) string {
	safe := toWinAnsi(text)
	if pdf.GetStringWidth(safe) <= maxWidth {
		return safe
	}
	for len(safe) > 4 && pdf.GetStringWidth(safe+"...") > maxWidth {
		safe = strings.TrimRight(safe[:len(safe)-1], " ")
	}
	return safe + "..."
}

func (h *Handler) handleCertificatePDF(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login untuk mengunduh sertifikat.")
		return
	}
	rate := ratelimit.Check("cert-pdf:user:"+user.ID, 20, 60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan unduhan sertifikat. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	attemptID := r.PathValue("attemptId")
	if !reSafeID.MatchString(attemptID) {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Sertifikat tidak ditemukan.")
		return
	}

	var (
		ownerID, status, subScoresJSON, userName, pkgTitle, pkgSlug, pkgType string
		attemptNumber, totalScore, isPassedInt, strictInt, violCount, verInt int
		startedAt, submittedAt                                               db.PrismaTime
	)
	err := h.db.QueryRow(`
		SELECT a.userId, a.attemptNumber, a.startedAt, a.submittedAt, a.status,
		       a.totalScore, a.subtestScoresJson, a.isPassed, a.strictMode, a.violationCount, a.isProctorVerified,
		       u.name, p.title, p.slug, p.type
		FROM ExamAttempt a
		JOIN User u ON u.id = a.userId
		JOIN ExamPackage p ON p.id = a.packageId
		WHERE a.id = ?
	`, attemptID).Scan(
		&ownerID, &attemptNumber, &startedAt, &submittedAt, &status,
		&totalScore, &subScoresJSON, &isPassedInt, &strictInt, &violCount, &verInt,
		&userName, &pkgTitle, &pkgSlug, &pkgType,
	)
	if err != nil || (ownerID != user.ID && user.Role != "ADMIN") {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Sertifikat tidak ditemukan.")
		return
	}
	if status != "SUBMITTED" || isPassedInt == 0 {
		httpx.WriteError(w, h.sec, http.StatusForbidden,
			"Sertifikat kelulusan hanya tersedia untuk simulasi yang telah selesai dan memenuhi seluruh Nilai Ambang Batas (Passing Grade).")
		return
	}

	subMap := map[string]examapi.SubtestScoreSummary{}
	_ = json.Unmarshal([]byte(subScoresJSON), &subMap)
	subOrder := []string{"TWK", "TIU", "TKP", "SKB"}
	subtests := make([]CertificateSubtestItem, 0, len(subMap))
	seen := map[string]bool{}
	maxTotal := 0
	for _, code := range subOrder {
		if st, ok := subMap[code]; ok {
			seen[code] = true
			subtests = append(subtests, CertificateSubtestItem{
				Code: code, Score: st.Score, MaxScore: st.MaxScore, PassingGrade: st.PassingGrade, Passed: st.Passed,
			})
			maxTotal += st.MaxScore
		}
	}
	for code, st := range subMap {
		if !seen[code] {
			subtests = append(subtests, CertificateSubtestItem{
				Code: code, Score: st.Score, MaxScore: st.MaxScore, PassingGrade: st.PassingGrade, Passed: st.Passed,
			})
			maxTotal += st.MaxScore
		}
	}

	subTime := startedAt.Time
	elapsedSec := 0
	if submittedAt.Valid {
		subTime = submittedAt.Time
		elapsedSec = int(math.Floor(float64(submittedAt.Time.UnixMilli()-startedAt.Time.UnixMilli())/1000.0 + 0.5))
		if elapsedSec < 1 {
			elapsedSec = 1
		}
	}
	durationLabel := fmt.Sprintf("%dm %02dd", elapsedSec/60, elapsedSec%60)

	safeSlug := reTrimHyphens.ReplaceAllString(reSafeSlug.ReplaceAllString(pkgSlug, "-"), "")
	if len(safeSlug) > 40 {
		safeSlug = safeSlug[:40]
	}
	if safeSlug == "" {
		safeSlug = "Tryout"
	}
	tail6 := strings.ToUpper(attemptID)
	if len(tail6) > 6 {
		tail6 = tail6[len(tail6)-6:]
	}
	fileName := fmt.Sprintf("Sertifikat-CPNSbisa-%s-%s.pdf", safeSlug, tail6)

	cert := CertificatePayload{
		AttemptID:          attemptID,
		CertificateNo:      buildCertificateNo(pkgType, attemptNumber, attemptID),
		UserName:           userName,
		PackageTitle:       pkgTitle,
		PackageSlug:        pkgSlug,
		PackageType:        pkgType,
		AttemptNumber:      attemptNumber,
		TotalScore:         totalScore,
		MaxTotal:           maxTotal,
		IsPassed:           true,
		SubmittedAt:        subTime,
		SubmittedDateLabel: formatIndonesianDate(subTime),
		DurationLabel:      durationLabel,
		StrictMode:         strictInt != 0,
		IsProctorVerified:  verInt != 0,
		ViolationCount:     violCount,
		Subtests:           subtests,
		VerifyURL:          fmt.Sprintf("%s/sertifikat/verifikasi/%s", siteBaseURL, attemptID),
		FileName:           fileName,
	}

	pdfBytes, err := GenerateCertificatePDF(cert)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal membuat file PDF sertifikat. Silakan coba lagi.")
		return
	}

	disposition := "attachment"
	if r.URL.Query().Get("view") == "1" {
		disposition = "inline"
	}
	h.sec.Apply(w, httpx.NextRouteVary)
	w.Header().Set("Content-Type", "application/pdf")
	w.Header().Set("Content-Disposition", fmt.Sprintf(`%s; filename="%s"`, disposition, cert.FileName))
	w.Header().Set("Cache-Control", "private, no-store")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(pdfBytes)
}
