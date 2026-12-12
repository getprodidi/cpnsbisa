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

	"github.com/go-pdf/fpdf"

	"next/internal/db"
	"next/internal/examapi"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

var (
	reVisualTag  = regexp.MustCompile(`(?i)\[VISUAL:[^\]]+\]`)
	reFiguralTag = regexp.MustCompile(`(?i)^\[(?:MATRIKS|FIGURAL)-[A-Z0-9-]+\]\s*`)
	reTabelTag   = regexp.MustCompile(`(?i)^\[TABEL-(?:DERET|CERITA|AKBAR)-[A-Z0-9-]+\]\s*`)
)

type ReviewPDFOption struct {
	ID          string
	Label       string
	Content     string
	ScoreWeight int
}

type ReviewPDFQuestion struct {
	OrderNumber      int
	SubtestCode      string
	TopicName        string
	Content          string
	Explanation      string
	SelectedOptionID string
	Options          []ReviewPDFOption
}

type ReviewPDFInput struct {
	UserName           string
	PackageTitle       string
	PackageSlug        string
	AttemptNumber      int
	TotalScore         int
	MaxTotal           int
	IsPassed           bool
	StrictMode         bool
	IsProctorVerified  bool
	SubmittedDateLabel string
	DurationLabel      string
	SubtestScores      map[string]examapi.SubtestScoreSummary
	Questions          []ReviewPDFQuestion
	OnlyWrong          bool
}

func cleanReviewText(input string) string {
	s := reVisualTag.ReplaceAllString(input, "[Gambar figural: lihat tampilan visual di aplikasi CPNSbisa!]")
	s = reFiguralTag.ReplaceAllString(s, "[Diagram figural: lihat tampilan visual di CPNSbisa!] ")
	s = reTabelTag.ReplaceAllString(s, "")
	return toWinAnsi(s)
}

func wrapLines(pdf *fpdf.Fpdf, rawText string, maxWidth float64) []string {
	clean := cleanReviewText(rawText)
	if clean == "" {
		return nil
	}
	words := strings.Fields(clean)
	var lines []string
	cur := ""
	for _, w := range words {
		cand := w
		if cur != "" {
			cand = cur + " " + w
		}
		if pdf.GetStringWidth(cand) <= maxWidth {
			cur = cand
		} else {
			if cur != "" {
				lines = append(lines, cur)
			}
			if pdf.GetStringWidth(w) <= maxWidth {
				cur = w
			} else {
				chunk := ""
				for _, r := range w {
					next := chunk + string(r)
					if pdf.GetStringWidth(next) > maxWidth {
						if chunk != "" {
							lines = append(lines, chunk)
						}
						chunk = string(r)
					} else {
						chunk = next
					}
				}
				cur = chunk
			}
		}
	}
	if cur != "" {
		lines = append(lines, cur)
	}
	return lines
}

func GenerateReviewPDF(input ReviewPDFInput) ([]byte, error) {
	// A4 Portrait in points: 595.28 x 841.89
	pdf := fpdf.NewCustom(&fpdf.InitType{
		OrientationStr: "P",
		UnitStr:        "pt",
		Size:           fpdf.SizeType{Wd: 595.28, Ht: 841.89},
	})
	pdf.SetMargins(0, 0, 0)
	pdf.SetAutoPageBreak(false, 0)
	pdf.SetTitle("Hasil & Pembahasan - "+toWinAnsi(input.PackageTitle), false)
	pdf.SetAuthor("CPNSbisa!", false)
	pdf.SetCreator("CPNSbisa! Study Notes PDF Engine (Go)", false)
	pdf.AliasNbPages("{nb}")

	const W = 595.28
	const H = 841.89
	const marginX = 42.0
	const contentW = W - marginX*2
	const bottomLimit = H - 52.0

	y := 36.0
	startNewPage := func(isFirst bool) {
		pdf.AddPage()
		pdf.SetFillColor(17, 117, 96)
		pdf.Rect(0, 0, W, 8, "F")
		pdf.SetFillColor(94, 234, 212)
		pdf.Rect(0, 8, 120, 2.5, "F")

		pdf.SetDrawColor(221, 230, 224)
		pdf.SetLineWidth(0.6)
		pdf.Line(marginX, H-36, W-marginX, H-36)
		pdf.SetFont("Helvetica", "", 7.5)
		pdf.SetTextColor(73, 96, 90)
		pdf.Text(marginX, H-22, "cpnsbisa.com | Catatan Belajar Mandiri CPNS")
		pdf.SetFont("Helvetica", "B", 7.5)
		pgLbl := fmt.Sprintf("Halaman %d dari {nb}", pdf.PageNo())
		pdf.Text(W-marginX-pdf.GetStringWidth(pgLbl)+12, H-22, pgLbl)

		if isFirst {
			y = 36
		} else {
			shortTitle := toWinAnsi(input.PackageTitle)
			if len(shortTitle) > 68 {
				shortTitle = shortTitle[:68]
			}
			pdf.SetFont("Helvetica", "B", 8)
			pdf.SetTextColor(17, 117, 96)
			pdf.Text(marginX, 28, "CPNSbisa! | Ringkasan & Pembahasan Soal")
			pdf.SetFont("Helvetica", "", 8)
			pdf.SetTextColor(73, 96, 90)
			rx := W - marginX - pdf.GetStringWidth(shortTitle)
			if rx < marginX+185 {
				rx = marginX + 185
			}
			pdf.Text(rx, 28, shortTitle)
			pdf.SetDrawColor(221, 230, 224)
			pdf.SetLineWidth(0.7)
			pdf.Line(marginX, 35, W-marginX, 35)
			y = 52
		}
	}

	ensureSpace := func(needed float64) {
		if y+needed > bottomLimit {
			startNewPage(false)
		}
	}

	drawWrapped := func(lines []string, x, size, lineHeight float64, style string, r, g, b int) {
		pdf.SetFont("Helvetica", style, size)
		pdf.SetTextColor(r, g, b)
		for _, ln := range lines {
			ensureSpace(lineHeight + 4)
			if ln != "" {
				pdf.Text(x, y+size, ln)
			}
			y += lineHeight
		}
	}

	startNewPage(true)

	pdf.SetFont("Helvetica", "B", 16)
	pdf.SetTextColor(10, 31, 27)
	pdf.Text(marginX, y+14, "CPNSbisa!")
	pdf.SetFont("Helvetica", "B", 9)
	pdf.SetTextColor(17, 117, 96)
	pdf.Text(marginX+88, y+12, "HASIL SIMULASI CAT & BUKU PEMBAHASAN")
	pdf.SetFont("Helvetica", "", 8.5)
	pdf.SetTextColor(73, 96, 90)
	dt := toWinAnsi(input.SubmittedDateLabel)
	pdf.Text(W-marginX-pdf.GetStringWidth(dt), y+12, dt)
	y += 26

	pdf.SetFont("Helvetica", "B", 13.5)
	titleLines := wrapLines(pdf, input.PackageTitle, contentW)
	drawWrapped(titleLines, marginX, 13.5, 17, "B", 13, 31, 27)
	y += 4

	modeLabel := "Simulasi CAT Standar"
	if input.IsProctorVerified {
		modeLabel = "Mode Ketat BKN (Terverifikasi)"
	} else if input.StrictMode {
		modeLabel = "Mode Ketat BKN"
	}
	meta := fmt.Sprintf("Peserta: %s  |  Percobaan #%d  |  Durasi: %s  |  %s",
		input.UserName, input.AttemptNumber, input.DurationLabel, modeLabel)
	pdf.SetFont("Helvetica", "", 8.5)
	drawWrapped(wrapLines(pdf, meta, contentW), marginX, 8.5, 12, "", 73, 96, 90)
	y += 8

	const bannerH = 54.0
	pdf.SetFillColor(10, 31, 27)
	pdf.Rect(marginX, y, contentW, bannerH, "F")
	pdf.SetFont("Helvetica", "B", 7.5)
	pdf.SetTextColor(94, 234, 212)
	pdf.Text(marginX+16, y+18, "TOTAL SKOR AKHIR")

	totalTxt := strconv.Itoa(input.TotalScore)
	pdf.SetFont("Helvetica", "B", 24)
	pdf.SetTextColor(255, 255, 255)
	pdf.Text(marginX+16, y+43, totalTxt)
	tw := pdf.GetStringWidth(totalTxt)
	pdf.SetFont("Helvetica", "B", 11)
	pdf.SetTextColor(203, 213, 225)
	pdf.Text(marginX+20+tw, y+40, fmt.Sprintf("/ %d", input.MaxTotal))

	statusTxt := "BELUM MEMENUHI PASSING GRADE"
	if input.IsPassed {
		statusTxt = "LULUS NILAI AMBANG BATAS (PG)"
	}
	pdf.SetFont("Helvetica", "B", 8.5)
	stW := pdf.GetStringWidth(statusTxt) + 18
	if input.IsPassed {
		pdf.SetFillColor(21, 128, 61)
	} else {
		pdf.SetFillColor(185, 28, 28)
	}
	pdf.Rect(W-marginX-stW-14, y+17, stW, 20, "F")
	pdf.SetTextColor(255, 255, 255)
	pdf.Text(W-marginX-stW-5, y+30, statusTxt)
	y += bannerH + 12

	var subCodes []string
	for _, c := range []string{"TWK", "TIU", "TKP", "SKB"} {
		if _, ok := input.SubtestScores[c]; ok {
			subCodes = append(subCodes, c)
		}
	}
	if len(subCodes) > 0 {
		n := len(subCodes)
		if n > 4 {
			n = 4
		}
		colW := contentW / float64(n)
		const boxH = 46.0
		for i := 0; i < n; i++ {
			code := subCodes[i]
			st := input.SubtestScores[code]
			bx := marginX + float64(i)*colW
			bw := colW
			if i < n-1 {
				bw -= 8
			}
			pdf.SetFillColor(245, 248, 246)
			pdf.SetDrawColor(221, 230, 224)
			pdf.SetLineWidth(0.8)
			pdf.Rect(bx, y, bw, boxH, "FD")
			pdf.SetFont("Helvetica", "B", 9.5)
			pdf.SetTextColor(17, 117, 96)
			pdf.Text(bx+10, y+14, code)

			badge := "BELUM"
			pdf.SetTextColor(185, 28, 28)
			if st.Passed {
				badge = "LULUS"
				pdf.SetTextColor(21, 128, 61)
			}
			pdf.SetFont("Helvetica", "B", 7)
			pdf.Text(bx+bw-pdf.GetStringWidth(badge)-10, y+14, badge)

			pdf.SetFont("Helvetica", "B", 12)
			pdf.SetTextColor(13, 31, 27)
			pdf.Text(bx+10, y+30, fmt.Sprintf("%d / %d", st.Score, st.MaxScore))
			pdf.SetFont("Helvetica", "", 7.5)
			pdf.SetTextColor(73, 96, 90)
			pdf.Text(bx+10, y+41, fmt.Sprintf("Ambang Batas: %d", st.PassingGrade))
		}
		y += boxH + 14
	}

	scopeText := fmt.Sprintf("Mode Ekspor: Pembahasan Lengkap (%d soal beserta kunci jawaban dan pembahasan).", len(input.Questions))
	if input.OnlyWrong {
		scopeText = fmt.Sprintf("Mode Ekspor: Khusus Soal Belum Maksimal (%d soal ditampilkan untuk fokus evaluasi).", len(input.Questions))
	}
	pdf.SetFillColor(230, 244, 240)
	pdf.Rect(marginX, y, contentW, 22, "F")
	pdf.SetFont("Helvetica", "B", 8.5)
	pdf.SetTextColor(17, 117, 96)
	pdf.Text(marginX+10, y+14, toWinAnsi(scopeText))
	y += 34

	if len(input.Questions) == 0 {
		drawWrapped([]string{"Selamat! Tidak ada soal salah atau belum maksimal pada percobaan ini."}, marginX, 10, 15, "B", 21, 128, 61)
	}

	for _, q := range input.Questions {
		maxW := 5
		var chosen *ReviewPDFOption
		for i := range q.Options {
			if q.Options[i].ScoreWeight > maxW {
				maxW = q.Options[i].ScoreWeight
			}
			if q.Options[i].ID == q.SelectedOptionID {
				chosen = &q.Options[i]
			}
		}

		stLbl := "TIDAK DIJAWAB (0)"
		bgR, bgG, bgB := 254, 226, 226
		fgR, fgG, fgB := 185, 28, 28
		if chosen != nil {
			if chosen.ScoreWeight == maxW {
				stLbl = fmt.Sprintf("POIN MAKSIMAL (+%d)", chosen.ScoreWeight)
				bgR, bgG, bgB = 220, 252, 231
				fgR, fgG, fgB = 21, 128, 61
			} else if q.SubtestCode == "TKP" {
				stLbl = fmt.Sprintf("SKOR TKP (+%d/%d)", chosen.ScoreWeight, maxW)
				bgR, bgG, bgB = 254, 243, 199
				fgR, fgG, fgB = 146, 64, 14
			} else {
				stLbl = "SALAH (0)"
			}
		}

		ensureSpace(88)
		const hdrH = 22.0
		pdf.SetFillColor(245, 248, 246)
		pdf.SetDrawColor(221, 230, 224)
		pdf.SetLineWidth(0.7)
		pdf.Rect(marginX, y, contentW, hdrH, "FD")

		headLeft := toWinAnsi(fmt.Sprintf("Soal No. %d  |  [%s] %s", q.OrderNumber, q.SubtestCode, q.TopicName))
		if len(headLeft) > 74 {
			headLeft = headLeft[:74]
		}
		pdf.SetFont("Helvetica", "B", 8.5)
		pdf.SetTextColor(13, 31, 27)
		pdf.Text(marginX+8, y+14, headLeft)

		pdf.SetFont("Helvetica", "B", 7.5)
		pillW := pdf.GetStringWidth(stLbl) + 12
		pdf.SetFillColor(bgR, bgG, bgB)
		pdf.Rect(W-marginX-pillW-4, y+3.5, pillW, 15, "F")
		pdf.SetTextColor(fgR, fgG, fgB)
		pdf.Text(W-marginX-pillW+2, y+13.5, stLbl)
		y += hdrH + 8

		pdf.SetFont("Helvetica", "", 9.5)
		drawWrapped(wrapLines(pdf, q.Content, contentW), marginX, 9.5, 13.5, "", 13, 31, 27)
		y += 4

		for _, opt := range q.Options {
			isBest := opt.ScoreWeight == maxW
			isUser := opt.ID == q.SelectedOptionID
			var tags []string
			if isBest {
				if q.SubtestCode == "TKP" {
					tags = append(tags, fmt.Sprintf("Bobot %d", opt.ScoreWeight))
				} else {
					tags = append(tags, "Kunci")
				}
			} else if q.SubtestCode == "TKP" {
				tags = append(tags, fmt.Sprintf("Bobot %d", opt.ScoreWeight))
			}
			if isUser {
				tags = append(tags, "Jawaban Kamu")
			}
			suffix := ""
			if len(tags) > 0 {
				suffix = " [" + strings.Join(tags, " | ") + "]"
			}
			optText := fmt.Sprintf("%s. %s%s", opt.Label, opt.Content, suffix)
			style := ""
			if isBest || isUser {
				style = "B"
			}
			cr, cg, cb := 73, 96, 90
			if isBest {
				cr, cg, cb = 21, 128, 61
			} else if isUser {
				cr, cg, cb = 185, 28, 28
			}
			pdf.SetFont("Helvetica", style, 8.8)
			drawWrapped(wrapLines(pdf, optText, contentW-14), marginX+10, 8.8, 12.2, style, cr, cg, cb)
		}
		y += 4

		expl := q.Explanation
		if expl == "" {
			expl = "Pembahasan belum tersedia untuk soal ini."
		}
		pdf.SetFont("Helvetica", "", 8.6)
		expLines := wrapLines(pdf, expl, contentW-18)
		ensureSpace(40)
		pdf.SetFont("Helvetica", "B", 8.5)
		pdf.SetTextColor(17, 117, 96)
		pdf.Text(marginX+6, y+9, "Pembahasan:")
		y += 13

		pdf.SetFont("Helvetica", "", 8.6)
		pdf.SetTextColor(13, 31, 27)
		pdf.SetDrawColor(17, 117, 96)
		pdf.SetLineWidth(1.8)
		for _, ln := range expLines {
			ensureSpace(14)
			pdf.Line(marginX+3, y, marginX+3, y+11)
			if ln != "" {
				pdf.Text(marginX+10, y+9, ln)
			}
			y += 12
		}
		y += 12
	}

	var buf bytes.Buffer
	if err := pdf.Output(&buf); err != nil {
		return nil, err
	}
	return buf.Bytes(), nil
}

func (h *Handler) handleReviewPDF(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login untuk mengunduh PDF pembahasan.")
		return
	}
	rate := ratelimit.Check("review-pdf:user:"+user.ID, 15, 60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan unduhan PDF pembahasan. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	attemptID := r.PathValue("attemptId")
	if !reSafeID.MatchString(attemptID) {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Riwayat ujian tidak ditemukan.")
		return
	}

	var (
		ownerID, pkgID, status, subScoresJSON, userName, pkgTitle, pkgSlug, pkgType string
		attemptNumber, totalScore, isPassedInt, strictInt, verInt                   int
		startedAt, submittedAt                                                      db.PrismaTime
	)
	err := h.db.QueryRow(`
		SELECT a.userId, a.packageId, a.attemptNumber, a.startedAt, a.submittedAt, a.status,
		       a.totalScore, a.subtestScoresJson, a.isPassed, a.strictMode, a.isProctorVerified,
		       u.name, p.title, p.slug, p.type
		FROM ExamAttempt a
		JOIN User u ON u.id = a.userId
		JOIN ExamPackage p ON p.id = a.packageId
		WHERE a.id = ?
	`, attemptID).Scan(
		&ownerID, &pkgID, &attemptNumber, &startedAt, &submittedAt, &status,
		&totalScore, &subScoresJSON, &isPassedInt, &strictInt, &verInt,
		&userName, &pkgTitle, &pkgSlug, &pkgType,
	)
	if err != nil || (ownerID != user.ID && user.Role != "ADMIN") {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Riwayat ujian tidak ditemukan.")
		return
	}
	if status != "SUBMITTED" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "PDF pembahasan hanya tersedia setelah ujian selesai dikumpulkan.")
		return
	}

	var lockedQIDs map[string]bool
	if user.Role != "ADMIN" {
		var liveAttempts int
		_ = h.db.QueryRow(`
			SELECT COUNT(*) FROM ExamAttempt
			WHERE userId = ? AND packageId = ? AND status = 'IN_PROGRESS' AND expiresAt > ?
		`, user.ID, pkgID, db.NowMillis()-examapi.ExamAnswerGraceMs).Scan(&liveAttempts)
		if liveAttempts > 0 {
			httpx.WriteError(w, h.sec, http.StatusForbidden,
				"PDF pembahasan terkunci selama masih ada sesi ujian aktif untuk paket ini. Selesaikan sesinya dulu ya.")
			return
		}
		_, lockedQIDs = examapi.GetLockedQuestionFilters(h.db, user.ID)
	}

	onlyWrong := r.URL.Query().Get("onlyWrong") == "1"
	subScores := map[string]examapi.SubtestScoreSummary{}
	_ = json.Unmarshal([]byte(subScoresJSON), &subScores)
	maxTotal := 0
	for _, s := range subScores {
		maxTotal += s.MaxScore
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

	ansMap := map[string]string{}
	if aRows, err := h.db.Query(`SELECT questionId, selectedOptionId FROM AttemptAnswer WHERE attemptId = ?`, attemptID); err == nil {
		defer aRows.Close()
		for aRows.Next() {
			var qid string
			var sel sql.NullString
			if aRows.Scan(&qid, &sel) == nil && sel.Valid {
				ansMap[qid] = sel.String
			}
		}
	}

	qRows, err := h.db.Query(`
		SELECT q.id, q.orderNumber, q.content, q.explanation, t.name, s.code
		FROM Question q
		JOIN Topic t ON t.id = q.topicId
		JOIN Subtest s ON s.id = t.subtestId
		WHERE q.packageId = ?
		ORDER BY q.orderNumber ASC
	`, pkgID)
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal membuat file PDF pembahasan. Silakan coba lagi.")
		return
	}
	fullQs := make([]examapi.ExamQuestionFull, 0, 110)
	idxByQ := map[string]int{}
	for qRows.Next() {
		var q examapi.ExamQuestionFull
		if qRows.Scan(&q.ID, &q.OrderNumber, &q.Content, &q.Explanation, &q.TopicName, &q.SubtestCode) == nil {
			idxByQ[q.ID] = len(fullQs)
			fullQs = append(fullQs, q)
		}
	}
	qRows.Close()

	if len(fullQs) > 0 {
		if oRows, err := h.db.Query(`
			SELECT o.id, o.questionId, o.label, o.content, o.scoreWeight
			FROM Option o JOIN Question q ON q.id = o.questionId
			WHERE q.packageId = ? ORDER BY o.label ASC
		`, pkgID); err == nil {
			defer oRows.Close()
			for oRows.Next() {
				var o examapi.ExamQuestionOption
				var qid string
				if oRows.Scan(&o.ID, &qid, &o.Label, &o.Content, &o.ScoreWeight) == nil {
					if idx, ok := idxByQ[qid]; ok {
						fullQs[idx].Options = append(fullQs[idx].Options, o)
					}
				}
			}
		}
	}

	ordered := examapi.OrderPackageQuestionsForAttempt(fullQs, attemptID, pkgType)
	revQs := make([]ReviewPDFQuestion, 0, len(ordered))
	for _, q := range ordered {
		if lockedQIDs[q.ID] {
			continue
		}
		opts := make([]ReviewPDFOption, len(q.Options))
		maxW := 5
		chosenW := -1
		selID := ansMap[q.ID]
		for j, o := range q.Options {
			opts[j] = ReviewPDFOption{ID: o.ID, Label: o.Label, Content: o.Content, ScoreWeight: o.ScoreWeight}
			if o.ScoreWeight > maxW {
				maxW = o.ScoreWeight
			}
			if o.ID == selID {
				chosenW = o.ScoreWeight
			}
		}
		if onlyWrong && chosenW >= maxW {
			continue
		}
		revQs = append(revQs, ReviewPDFQuestion{
			OrderNumber:      q.OrderNumber,
			SubtestCode:      q.SubtestCode,
			TopicName:        q.TopicName,
			Content:          q.Content,
			Explanation:      q.Explanation,
			SelectedOptionID: selID,
			Options:          opts,
		})
	}

	pdfBytes, err := GenerateReviewPDF(ReviewPDFInput{
		UserName:           userName,
		PackageTitle:       pkgTitle,
		PackageSlug:        pkgSlug,
		AttemptNumber:      attemptNumber,
		TotalScore:         totalScore,
		MaxTotal:           maxTotal,
		IsPassed:           isPassedInt != 0,
		StrictMode:         strictInt != 0,
		IsProctorVerified:  verInt != 0,
		SubmittedDateLabel: formatIndonesianDate(subTime),
		DurationLabel:      durationLabel,
		SubtestScores:      subScores,
		Questions:          revQs,
		OnlyWrong:          onlyWrong,
	})
	if err != nil {
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal membuat file PDF pembahasan. Silakan coba lagi.")
		return
	}

	safeSlug := reTrimHyphens.ReplaceAllString(reSafeSlug.ReplaceAllString(pkgSlug, "-"), "")
	if len(safeSlug) > 36 {
		safeSlug = safeSlug[:36]
	}
	if safeSlug == "" {
		safeSlug = "Tryout"
	}
	suffix := "Lengkap"
	if onlyWrong {
		suffix = "Soal-Salah"
	}
	fileName := fmt.Sprintf("Pembahasan-CPNSbisa-%s-%s.pdf", safeSlug, suffix)

	h.sec.Apply(w, httpx.NextRouteVary)
	w.Header().Set("Content-Type", "application/pdf")
	w.Header().Set("Content-Disposition", fmt.Sprintf(`attachment; filename="%s"`, fileName))
	w.Header().Set("Cache-Control", "private, no-store")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(pdfBytes)
}
