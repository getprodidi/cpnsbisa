package examapi

import (
	"database/sql"
	"net/http"
	"strconv"
	"strings"
	"time"

	"next/internal/db"
	"next/internal/httpx"
	"next/internal/ratelimit"
)

const srsOneDayMs int64 = 24 * 60 * 60 * 1000

func (h *Handler) handleWrongSrs(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}
	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}

	rate := ratelimit.Check("drill:wrong-srs:user:"+user.ID, 120, 5*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu banyak permintaan latihan. Tunggu sebentar.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Payload tidak valid.")
		return
	}
	questionID := strings.TrimSpace(strField(body, "questionId"))
	selectedOptionID := strings.TrimSpace(strField(body, "selectedOptionId"))
	if questionID == "" || selectedOptionID == "" {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Parameter questionId dan selectedOptionId wajib diisi.")
		return
	}

	var scoreWeight int
	var pkgID string
	var isPublished int
	if err := h.db.QueryRow(`
		SELECT o.scoreWeight, q.packageId, p.isPublished
		FROM Option o
		JOIN Question q ON q.id = o.questionId
		JOIN ExamPackage p ON p.id = q.packageId
		WHERE o.id = ? AND o.questionId = ?
	`, selectedOptionID, questionID).Scan(&scoreWeight, &pkgID, &isPublished); err != nil {
		if err == sql.ErrNoRows {
			httpx.WriteError(w, h.sec, http.StatusNotFound, "Opsi jawaban tidak ditemukan.")
			return
		}
		httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memeriksa jawaban.")
		return
	}
	if isPublished == 0 && user.Role != "ADMIN" {
		httpx.WriteError(w, h.sec, http.StatusNotFound, "Opsi jawaban tidak ditemukan.")
		return
	}
	if user.Role != "ADMIN" {
		if lockReason := GetQuestionLockReason(h.db, user.ID, questionID, pkgID); lockReason != "" {
			msg := "Soal yang sedang diujikan belum bisa dievaluasi di Smart Review. Selesaikan sesi ujian/kuis dulu ya."
			if lockReason == "UNSUBMITTED_EXAM" {
				msg = "Soal tryout baru bisa dievaluasi di Smart Review setelah kamu mengumpulkan tryoutnya."
			}
			httpx.WriteError(w, h.sec, http.StatusForbidden, msg)
			return
		}
	}

	var existingID string
	var prevConsec, prevReviews int
	errExist := h.db.QueryRow(
		`SELECT id, consecutiveCorrect, reviewCount FROM WrongQuestionSrs WHERE userId = ? AND questionId = ?`,
		user.ID, questionID,
	).Scan(&existingID, &prevConsec, &prevReviews)

	nowMs := db.NowMillis()
	isPerfect := scoreWeight == 5
	nextStage := 0
	nextConsec := 0
	nextReviewMs := nowMs
	intervalLabel := "Ulang Hari Ini (H+0)"
	mastered := false

	if isPerfect {
		nextConsec = prevConsec + 1
		switch {
		case nextConsec == 1:
			nextStage = 1
			nextReviewMs = nowMs + srsOneDayMs
			intervalLabel = "Jadwal Ulang H+1 (Besok)"
		case nextConsec == 2:
			nextStage = 2
			nextReviewMs = nowMs + 3*srsOneDayMs
			intervalLabel = "Dikuasai! Jadwal Ulang H+3"
			mastered = true
		default:
			nextStage = 3
			nextReviewMs = nowMs + 7*srsOneDayMs
			intervalLabel = "Dikuasai Mantap! Jadwal Ulang H+7"
			mastered = true
		}
	}

	nextReviews := prevReviews + 1
	if errExist == nil && existingID != "" {
		_, err := h.db.Exec(`
			UPDATE WrongQuestionSrs
			SET stage = ?, consecutiveCorrect = ?, reviewCount = ?, nextReviewAt = ?, lastReviewedAt = ?, updatedAt = ?
			WHERE id = ?
		`, nextStage, nextConsec, nextReviews, nextReviewMs, nowMs, nowMs, existingID)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan jadwal SRS.")
			return
		}
	} else {
		newID := db.NewID()
		_, err := h.db.Exec(`
			INSERT INTO WrongQuestionSrs (id, userId, questionId, stage, consecutiveCorrect, reviewCount, nextReviewAt, lastReviewedAt, createdAt, updatedAt)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
		`, newID, user.ID, questionID, nextStage, nextConsec, 1, nextReviewMs, nowMs, nowMs, nowMs)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal membuat jadwal SRS.")
			return
		}
		nextReviews = 1
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
		"stage":              nextStage,
		"consecutiveCorrect": nextConsec,
		"reviewCount":        nextReviews,
		"nextReviewAtIso":    time.UnixMilli(nextReviewMs).UTC().Format(time.RFC3339),
		"intervalLabel":      intervalLabel,
		"isPerfect":          isPerfect,
		"mastered":           mastered,
	}, map[string]string{"Cache-Control": "no-store"})
}
