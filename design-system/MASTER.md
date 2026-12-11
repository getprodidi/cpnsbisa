# Design System Master: CPNSbisa (`cpnsbisa.com`)

Generated via `ui-ux-pro-max` reasoning rules (Accessible & Ethical + Trust & Authority + Swiss Bento Editorial + Next.js Stack) and harmonized with CPNSbisa's brand contract in `DESIGN.md`.

## 1. Product Direction & Aesthetic Contract
- **Style:** Accessible Editorial Swiss Bento (calm, authoritative Indonesian civil-service exam desk).
- **Anti-Patterns (Strict Ban):** Generic AI purple/pink gradients, neon glass overload, emoji structural icons, unlabelled icon buttons, instant 0ms jarring state snaps, hover-only critical controls, em dashes in UI copy.

## 2. Semantic Color Tokens (WCAG AA >= 4.5:1 Verified)
| Role | Light | Dark | CSS Variable |
| :--- | :--- | :--- | :--- |
| Canvas | `#FAF9F5` | `#0C100F` | `--bg-canvas` |
| Surface / Card | `#FFFFFF` | `#131917` | `--bg-card` |
| Subtle Surface | `#F3F2EC` | `#1B2320` | `--bg-subtle` |
| Soft Emerald Wash | `#EBF3EF` | `#172420` | `--bg-brand-soft` |
| Primary Text | `#101A17` | `#F1F5F3` | `--text-primary` |
| Muted Text | `#525E59` | `#99ABA4` | `--text-muted` |
| Hairline Border | `#E5E3DB` | `#25302C` | `--border-color` |
| Control Border (>= 3:1) | `#7B8C84` | `#62786F` | form controls |
| Brand Primary / CTA | `#117560` | `#5EEAD4` | `--brand-primary` / `--brand-accent` |
| Brand Text-Safe | `#0F6855` | `#6EE0CC` | links & labels |
| Semantic Danger | `#B91C1C` | `#F87171` | TMS / Belum PG |

## 3. Typography & Rhythm
- **Editorial Display / Headings:** `Source Serif 4` (`.font-editorial`), `-0.02em` tracking, crisp `1.04–1.18` display line-height.
- **UI Body & Tabular Data:** `Plus Jakarta Sans`, base `15–16px`, `1.65–1.78` body line-height, `tabular-nums` on every score, countdown, pelamar count, and Rupiah figure.
- **Measure:** Cap prose paragraphs at `52ch–66ch`.

## 4. Interaction, Elevation & Motion Standards
- **Touch Floor:** All clickable targets `min-h-[44px]` (`min-h-[48px]` on mobile bottom nav), `touch-action: manipulation`, `cursor: pointer`.
- **Layout Stability:** `scrollbar-gutter: stable` on desktop, explicit image dimensions / aspect ratios, skeleton reservations (`CLS < 0.1`).
- **Elevation Scale:**
  - Level 0 (Flat editorial): hairline border `#E5E3DB` / `#25302C`.
  - Level 1 (`.cpns-card-interactive`): subtle ambient lift (`translateY(-2px)` + warm pine shadow) on hover, crisp press settle on `:active`, 180ms `cubic-bezier(0.22, 1, 0.36, 1)`.
  - Level 2 (Sticky glass bars & console): `backdrop-filter: blur(12px)` with `prefers-reduced-transparency` fallback.
  - Level 3 (`.btn-cpns-tactile`): tactile editorial press CTA (`1.5px` ink border + `3px` hard offset shadow).
- **Reduced Motion:** All transitions/animations collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

## 5. Pre-Delivery Checklist
- [x] Zero emoji structural icons (Phosphor SVG + MIT SMIL only)
- [x] Visible `:focus-visible` rings (2px solid + 2px offset) and skip-to-content links
- [x] Keyboard-navigable tabs (`ArrowLeft`/`ArrowRight`/`Home`/`End`), Escape-dismissable drawers/modals, `/` search shortcut
- [x] Sticky persistent navigation with active indicator and safe-area mobile clearance
- [x] Independent light & dark contrast checks (>= 4.5:1 text, >= 3:1 UI borders)
- [x] Responsive verification at 390px (mobile) and 1280px+ (desktop) with zero horizontal overflow
