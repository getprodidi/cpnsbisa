package authapi

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"sync"

	"next/internal/db"
	"next/internal/httpx"
	"next/internal/moderation"
	"next/internal/ratelimit"
)

const (
	maxSavedFormasiIDs  = 50
	maxChecklistItems   = 80
	maxChecklistJSONLen = 32 * 1024
)

var validFormasiIDRe = regexp.MustCompile(`^[a-zA-Z0-9_-]{4,64}$`)

type syncedChecklistItem struct {
	ID        string `json:"id"`
	Label     string `json:"label"`
	Tip       string `json:"tip,omitempty"`
	Mandatory bool   `json:"mandatory"`
	Checked   bool   `json:"checked"`
	Group     string `json:"group"`
}

type syncedImportedMeta struct {
	FormasiID   string `json:"formasiId"`
	NamaJabatan string `json:"namaJabatan"`
	Instansi    string `json:"instansi"`
	ImportedAt  string `json:"importedAt"`
}

type syncedChecklistPayload struct {
	Items        []syncedChecklistItem `json:"items"`
	ImportedMeta *syncedImportedMeta   `json:"importedMeta"`
}

var ensureSyncColsOnce sync.Once

func (h *Handler) ensureSyncColumns() {
	if h.db == nil {
		return
	}
	ensureSyncColsOnce.Do(func() {
		// Safe idempotent column additions on existing SQLite DBs
		_, _ = h.db.Exec(`ALTER TABLE User ADD COLUMN savedFormasiJson TEXT`)
		_, _ = h.db.Exec(`ALTER TABLE User ADD COLUMN checklistJson TEXT`)
	})
}

func sanitizeSavedFormasiIDs(raw any) ([]string, bool) {
	arr, ok := raw.([]any)
	if !ok {
		return nil, false
	}
	out := make([]string, 0, len(arr))
	seen := make(map[string]struct{}, len(arr))
	for _, entry := range arr {
		s, ok := entry.(string)
		if !ok {
			continue
		}
		s = strings.TrimSpace(s)
		if !validFormasiIDRe.MatchString(s) {
			continue
		}
		if _, dup := seen[s]; dup {
			continue
		}
		seen[s] = struct{}{}
		out = append(out, s)
		if len(out) >= maxSavedFormasiIDs {
			break
		}
	}
	return out, true
}

func sanitizeChecklistPayload(raw any) (*syncedChecklistPayload, bool) {
	if raw == nil {
		return nil, true
	}
	obj, ok := raw.(map[string]any)
	if !ok {
		return nil, false
	}
	rawItems, ok := obj["items"].([]any)
	if !ok {
		return nil, false
	}
	items := make([]syncedChecklistItem, 0, len(rawItems))
	seen := make(map[string]struct{}, len(rawItems))
	for _, entry := range rawItems {
		m, ok := entry.(map[string]any)
		if !ok {
			continue
		}
		id := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(anyString(m, "id"))), 80)
		label := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(anyString(m, "label"))), 240)
		if id == "" || label == "" {
			continue
		}
		if _, dup := seen[id]; dup {
			continue
		}
		seen[id] = struct{}{}

		group := strings.TrimSpace(anyString(m, "group"))
		if group != "core" && group != "imported" && group != "custom" {
			group = "custom"
		}
		tip := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(anyString(m, "tip"))), 400)
		mandatory, _ := m["mandatory"].(bool)
		checked, _ := m["checked"].(bool)

		items = append(items, syncedChecklistItem{
			ID:        id,
			Label:     label,
			Tip:       tip,
			Mandatory: mandatory,
			Checked:   checked,
			Group:     group,
		})
		if len(items) >= maxChecklistItems {
			break
		}
	}

	var meta *syncedImportedMeta
	if rawMeta, ok := obj["importedMeta"].(map[string]any); ok && rawMeta != nil {
		fid := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(anyString(rawMeta, "formasiId"))), 64)
		jab := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(anyString(rawMeta, "namaJabatan"))), 160)
		ins := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(anyString(rawMeta, "instansi"))), 160)
		iat := sliceCap(strings.TrimSpace(moderation.StripUnsafeControlChars(anyString(rawMeta, "importedAt"))), 48)
		if fid != "" && jab != "" {
			meta = &syncedImportedMeta{
				FormasiID:   fid,
				NamaJabatan: jab,
				Instansi:    ins,
				ImportedAt:  iat,
			}
		}
	}

	return &syncedChecklistPayload{
		Items:        items,
		ImportedMeta: meta,
	}, true
}

func (h *Handler) handleUserSync(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet && r.Method != http.MethodPut {
		httpx.WriteMethodNotAllowed(w, h.sec)
		return
	}

	user := h.auth.GetSessionUser(r)
	if user == nil {
		httpx.WriteError(w, h.sec, http.StatusUnauthorized, "Silakan login terlebih dahulu.")
		return
	}

	rate := ratelimit.Check("user:sync:"+user.ID, 60, 15*60*1000)
	if !rate.Allowed {
		httpx.WriteError(w, h.sec, http.StatusTooManyRequests,
			"Terlalu sering melakukan sinkronisasi. Coba lagi sebentar lagi.",
			map[string]string{"Retry-After": strconv.Itoa(rate.RetryAfterSec)})
		return
	}

	if h.db == nil {
		httpx.WriteError(w, h.sec, http.StatusServiceUnavailable, "Layanan database tidak tersedia.")
		return
	}
	h.ensureSyncColumns()

	if r.Method == http.MethodGet {
		var savedRaw, checklistRaw sql.NullString
		err := h.db.QueryRow(`SELECT savedFormasiJson, checklistJson FROM User WHERE id = ?`, user.ID).
			Scan(&savedRaw, &checklistRaw)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memuat data sinkronisasi.")
			return
		}

		savedIDs := []string{}
		if savedRaw.Valid && strings.TrimSpace(savedRaw.String) != "" {
			_ = json.Unmarshal([]byte(savedRaw.String), &savedIDs)
		}
		var checklist *syncedChecklistPayload
		if checklistRaw.Valid && strings.TrimSpace(checklistRaw.String) != "" {
			var parsed syncedChecklistPayload
			if err := json.Unmarshal([]byte(checklistRaw.String), &parsed); err == nil {
				checklist = &parsed
			}
		}

		httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]any{
			"savedFormasiIds": savedIDs,
			"checklist":       checklist,
		}, map[string]string{"Cache-Control": "no-store"})
		return
	}

	// PUT /api/user/sync (partial update)
	var body map[string]any
	if err := httpx.DecodeJSON(r, &body); err != nil || body == nil {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format data sinkronisasi tidak valid.")
		return
	}

	hasSaved := false
	var savedJSON string
	if rawSaved, exists := body["savedFormasiIds"]; exists {
		ids, ok := sanitizeSavedFormasiIDs(rawSaved)
		if !ok {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Daftar formasi tersimpan tidak valid.")
			return
		}
		encoded, err := json.Marshal(ids)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal memproses formasi tersimpan.")
			return
		}
		savedJSON = string(encoded)
		hasSaved = true
	}

	hasChecklist := false
	var checklistJSON sql.NullString
	if rawChecklist, exists := body["checklist"]; exists {
		parsed, ok := sanitizeChecklistPayload(rawChecklist)
		if !ok {
			httpx.WriteError(w, h.sec, http.StatusBadRequest, "Format data checklist tidak valid.")
			return
		}
		if parsed != nil {
			encoded, err := json.Marshal(parsed)
			if err != nil || len(encoded) > maxChecklistJSONLen {
				httpx.WriteError(w, h.sec, http.StatusBadRequest, "Ukuran data checklist melebihi batas.")
				return
			}
			checklistJSON = sql.NullString{String: string(encoded), Valid: true}
		}
		hasChecklist = true
	}

	if !hasSaved && !hasChecklist {
		httpx.WriteError(w, h.sec, http.StatusBadRequest, "Tidak ada data yang diperbarui.")
		return
	}

	nowMs := db.NowMillis()
	switch {
	case hasSaved && hasChecklist:
		_, err := h.db.Exec(
			`UPDATE User SET savedFormasiJson = ?, checklistJson = ?, updatedAt = ? WHERE id = ?`,
			savedJSON, checklistJSON, nowMs, user.ID,
		)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan sinkronisasi.")
			return
		}
	case hasSaved:
		_, err := h.db.Exec(
			`UPDATE User SET savedFormasiJson = ?, updatedAt = ? WHERE id = ?`,
			savedJSON, nowMs, user.ID,
		)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan formasi tersimpan.")
			return
		}
	case hasChecklist:
		_, err := h.db.Exec(
			`UPDATE User SET checklistJson = ?, updatedAt = ? WHERE id = ?`,
			checklistJSON, nowMs, user.ID,
		)
		if err != nil {
			httpx.WriteError(w, h.sec, http.StatusInternalServerError, "Gagal menyimpan checklist.")
			return
		}
	}

	httpx.WriteJSON(w, h.sec, http.StatusOK, map[string]bool{"ok": true}, map[string]string{"Cache-Control": "no-store"})
}
