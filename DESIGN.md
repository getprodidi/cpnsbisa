# DESIGN.md - CPNSbisa (`cpnsbisa.com`)

Design direction and craftsmanship contract for CPNSbisa! (Platform Latihan CAT SKD & SKB CPNS Gratis).

## 1. Brand Identity & Mood

- **Product personality:** Editorial Indonesian civil-service prep desk: calm, authoritative, high-trust, grounded in official BKN/PermenPANRB data, never gamified casino clutter and never generic SaaS neon.
- **Swap-test anchor:** Warm archival exam-paper canvas (`#FAF9F5`) paired with deep pine emerald (`#117560`), obsidian pine dark surfaces (`#0C100F`), and serif editorial headings (`Source Serif 4`) over crisp tabular Indonesian UI copy (`Plus Jakarta Sans`).

## 2. Three Dials

| Dial | Setting | Meaning on CPNSbisa |
|---|---|---|
| **ENERGY** | `2` (Balanced) | Editorial authority with clear focal CTAs; warm paper contrast rather than flat grey sterility or loud neon gradients. |
| **RHYTHM** | `2` (Balanced with intentional breaks) | Alternating full-width editorial hero, live interactive console, numbered 4-step rail, dark walkthrough band, featured-plus-index tool section, and concise footer. |
| **MOTION** | `1` (Calm & functional) | Micro-feedback only (timer tick, focus transitions, tab indicator, optional reduced-motion-safe feedback); zero scroll-jacking, floating bounce, or decorative fade-up spam. |

## 3. Color System

- **Light Canvas:** `#FAF9F5` (warm archival paper), Card `#FFFFFF`, Subtle `#F3F2EC`, Border `#E5E3DB`.
- **Dark Canvas:** `#0C100F` (obsidian pine), Card `#131917`, Subtle `#1B2320`, Border `#25302C`.
- **Primary Brand:** `#117560` (hover `#0D5D4C`), Light text-safe emerald `#0F6855`.
- **Dark Accent:** `#5EEAD4` / `#6EE0CC` (high contrast on `#0C100F` / `#131917`).
- **Semantic Status:** Emerald (`#15803D` / `#4ADE80`) for Lulus PG / Aman, Amber (`#B45309` / `#FACC15`) for Waspada / Sedang Berlangsung, Rose (`#B91C1C` / `#F87171`) for Risiko TMS / Belum PG.
- **WCAG 1.4.11 Non-Text Borders:** Form controls enforce `#7B8C84` (light) / `#62786F` (dark) in `src/app/globals.css`.

## 4. Typography & Radius Discipline

- **Display / Section Headings:** `Source Serif 4` (`.font-editorial`, italic emerald accent on hero punchline) chosen to evoke official Indonesian academic & publication print craft rather than generic tech sans.
- **Body / Controls / Data:** `Plus Jakarta Sans` (`--font-jakarta`) with `tabular-nums` on every score, countdown, pelamar count, and currency value.
- **Border Radius Hierarchy:**
  - `rounded-2xl` (16px): Primary content cards, major tool panels, and dashboard sections.
  - `rounded-xl` (12px): Interactive buttons, inputs, action links, and header status links.
  - `rounded-md` / `rounded-lg` (6-8px): Compact functional status labels (`TWK`, `TIU`, `TKP`, `Lulus PG`, `v3.0`).
  - `rounded-full`: Reserved strictly for circular avatars/emblem medallions and icon-only circular triggers.

## 5. Purpose-Gate Decisions (One-Line Reasons per `R-31`)

- **`.bg-editorial-dots` (`src/app/page.tsx:365`):** Subtle 1px dot matrix on the landing hero canvas evokes an answer sheet / study notebook surface and visually separates the hero above the fold from flat white sections below.
- **`.bg-dark-forest-grid` (`src/components/LandingFerruleWalkthrough.tsx:20`):** Dark obsidian grid band anchors the interactive CAT walkthrough studio as a high-contrast focus break between light editorial sections.
- **`.thinkui-console-glass` (`src/components/LandingHeroConsole.tsx`):** Single controlled `backdrop-blur` accent on the hero live console frame (with `prefers-reduced-transparency: reduce` fallback), staying well within the `R-10` dose cap.
- **Directional Arrows (`IconArrowRight`):** Reserved strictly for primary workflow CTAs and major progression buttons; omitted on directory list rows and secondary utility links so arrows signal real forward transitions rather than default link decoration.
- **Status Badges (`R-09`):** Used exclusively for real functional metadata (version tags like `v3.0`, subtest labels `TWK/TIU/TKP`, data provenance like `Data BKN 2026`, or `Lulus PG` status), never empty marketing pills.
- **Icons (`R-04`):** Minimal stroke icons kept only where they clarify domain controls (calendar, timer, document, download, lock); no decorative sparkle/magic/robot icons. Self-contained MIT SMIL micro-state icons (`src/components/ThinkUiIcons.tsx`, sourced via ThinkUI: `line-md`, `svg-spinners`, `eos-icons`) are used strictly for functional feedback (loading, download/upload, email verification, checklist completion, sync) with automatic `prefers-reduced-motion: reduce` static fallback.
- **Primary & Secondary Tactile CTAs (`.btn-cpns-tactile`, `.btn-cpns-tactile-ghost`):** Hybrid editorial tactile pattern adapted from Uiverse `afraid squid 51` (MIT) + HyperUI focus ring (MIT) using `1.5px` ink border and `3px` hard offset shadow that physically depresses on `:active` (disabled under `prefers-reduced-motion`). Dark bands retain `.btn-frosted-sweep` / `frosted-accent`.

## 6. Accessibility & Mobile Floor

- Every interactive button, link, and form control maintains `min-h-[44px]` (`R-03`).
- Every `<img>`, `<video>`, and `<iframe>` specifies explicit `width`/`height` or `aspect-ratio` (`R-40`).
- Every decorative `<svg>` carries `aria-hidden="true"` and icon-only buttons carry `aria-label` (`R-39`).
- Zero em dashes (`—`) in UI copy (`R-02`); use commas, colons, periods, or parentheses.
- Global `:focus-visible`, `cursor: pointer`, `cursor: not-allowed`, and `@media (prefers-reduced-motion: reduce)` live once in `src/app/globals.css`.
