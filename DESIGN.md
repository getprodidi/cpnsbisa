# CPNSbisa! Design System & Direction

Design Read: Reading this as an Indonesian CPNS CAT preparation platform (`CPNSbisa!`) unified across public editorial, explorer, member study, CAT exam, and admin screens under **ThinkUI Rich Editorial + Dark Showcase Hybrid (90 / 8 / 2)**: 90% warm paper (`#FAF9F5` / `#FCFBF8` with `.bg-editorial-dots` dot-matrix micro-texture MIT) / crisp `#FFFFFF` cards / warm stone (`#F3F2EC`) and matte charcoal dark surfaces (`#0C100F` / `#131917` / `#1B2320`), 8% Botanical Pine (`#117560` / `#0F6855` / `#EBF3EF`) plus one high-contrast dark forest showcase band (`#0C100F` + `.bg-dark-forest-grid`) inspired by *Ferrule* & *Aether*, and at most 2% Mint CTA (`#5EEAD4` dark-mode & console accent), dial `ENERGY 3 / RHYTHM 4 / MOTION 2`.

## Single Canonical Token Set (WCAG AA Verified via contrast-check.py)
- **Light Mode:**
  - Canvas: `#FAF9F5` (warm editorial paper; adapts *Northline Research* / *Daybook*)
  - Top Header Band / Card Surface: `#FFFFFF` (and warm header wash `#FCFBF8`)
  - Subtle Secondary Well / Filter Idle Chip: `#F3F2EC`
  - Soft Botanical Wash (active nav, callouts, highlight cards): `#EBF3EF` with `border-[#CADED5]`
  - Hairline Divider: `#E5E3DB`
  - Interactive Control / Input Border: `#7B8C84` (3.36:1 on `#FAF9F5`, 3.54:1 on `#FFFFFF` WCAG 1.4.11 PASS)
  - Primary Ink / Heading: `#101A17` (16.86:1 on paper, 17.76:1 on white)
  - Reading Body Ink: `#24322D` (12.70:1 on paper, 11.49:1 on `#EBF3EF`)
  - Secondary Body Ink: `#3B4A45` (8.85:1 on paper)
  - Muted Metadata Ink: `#525E59` (6.42:1 on paper, 5.81:1 on `#EBF3EF`)
- **Dark Mode:**
  - Canvas: `#0C100F`
  - Top Header / Card Surface: `#131917`
  - Elevated Surface / Subtle Well: `#1B2320`
  - Soft Botanical Wash: `#172420` with `border-[#28443C]`
  - Hairline Divider: `#25302C`
  - Interactive Control / Input Border: `#62786F` (3.76:1 on `#131917`, 3.39:1 on `#1B2320` WCAG 1.4.11 PASS)
  - Primary Ink / Heading: `#F2F7F4` (17.68:1 on canvas, 15.05:1 on `#172420`)
  - Reading Body Ink: `#D8E2DD` (13.44:1 on card, 12.16:1 on `#172420`)
  - Muted Metadata Ink: `#9FB2AA` (7.99:1 on card, 7.21:1 on `#172420`)
- **Brand Action & Navigation Language (Adapted from *Tallyhand*, *Pollwise*, HyperUI Icon-Bubble MIT, & Uiverse `old emu 32` MIT):**
  - Primary Editorial Buttons (`EditorialCta` Light/Paper Surfaces): `rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] font-semibold` paired with HyperUI trailing `bg-white/15` icon bubble + arrow nudge (white on `#117560` 5.62:1 PASS; `#0C100F` on `#5EEAD4` 13.9:1 PASS)
  - Secondary / Outline Buttons (All Screens): `rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] border border-[#DDDAD0] dark:border-[#2C3A35] font-semibold` with trailing directional arrow nudge
  - Dark Console & Showcase Action Buttons: Frosted Glass Sweep (`.btn-frosted-sweep` adapted from Uiverse `old emu 32` by KhaledMatalkah, MIT) & Mint Frosted Sheen (`.btn-frosted-sheen`) on `#0C100F` / `#131917`
  - Icon System & Containers: **Phosphor Icons** (`@phosphor-icons/react`, MIT, primary `duotone` weight + `bold` navigation/arrows) inside **Earshot-style Tinted Squircles** (`.icon-squircle-emerald`, `.icon-squircle-subtle`, `.icon-squircle-dark`), complemented by **Material Line Icons (`line-md`, MIT)** & **EOS Icons (`eos-icons`, MIT)** self-contained SMIL animated status glyphs
  - Active Tabs & Filter Chips (All Screens): `rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]`
  - Inactive Tabs & Filter Chips (All Screens): `rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-[#354540] dark:text-[#C5D3CD] border border-[#E5E3DB] dark:border-[#25302C]`
  - Brand Links & Kickers: Light `#0F6855` (6.37:1 on paper, 5.77:1 on `#EBF3EF`); Dark `#6EE0CC` / `#7FD9C8` (11.19:1 on `#131917`, 9.57:1 on `#172420`)
- **Semantic Status (Functional Signals Only):**
  - Success / Passed PG / Longgar: `bg-emerald-50 text-emerald-800 border-emerald-200/80` (dark `bg-emerald-950/35 text-emerald-300 border-emerald-800/60`)
  - CAT Answered Tile: Sky Blue `#0369A1` / `#0284C7` (clearly distinct from Pine active question highlight)
  - Warning / Menengah / Ragu-ragu: `bg-amber-50 text-amber-800 border-amber-200/80` (dark `bg-amber-950/35 text-amber-300 border-amber-800/60`)
  - Danger / Belum PG / Sangat Ketat: `bg-rose-50 text-rose-700 border-rose-200/80` (dark `bg-rose-950/35 text-rose-300 border-rose-800/60`)
- **Glassmorphism Dose Cap (R-10):** Applied strictly to 1 floating data card inside the hero; all other cards stay crisp solid surfaces.

## Typography & Reading Ergonomics (R-06, R-20)
- **Editorial Display & Page Headings (`.font-editorial`):** `Source Serif 4` (Google Fonts, SIL Open Font License 1.1; Roman + Italic weights 400, 600, 700). Applied consistently to every H1, major landing/member H2, and reading section H2.
- **Primary UI & CAT Exam Sans:** `Plus Jakarta Sans` (Tokotype Indonesian geometric sans) for crisp controls, tables, dense formasi filters, and 110-question CAT exams.
- **Reading Measure:** Study articles (`/kisi-kisi/[slug]` and `/materials/[slug]`) set body prose at `15.5px-16.5px` (`leading-[1.82]`) within `max-w-[68ch]`, paired with sticky `Daftar isi` and 3px reading progress bar.
- **Tabular Numerals:** `tabular-nums` on countdown timers, CAT scores, formasi quotas, and rankings.

## Visual Decisions (R-31 One-Line Reasons)
- **Why one unified Warm Paper + Botanical Pine system everywhere:** Eliminates visual contrast jars between landing, public explorers, study modules, CAT exam, and member/admin dashboards.
- **Why Tallyhand-style full-width crisp header + Northline ticker strip:** Replaces heavy framed black top pills with calm horizontal hierarchy across every public route.
- **Why unified `rounded-xl` primary pine buttons and `rounded-2xl` solid cards:** Prevents mixed pill/square/black/neon button inconsistency across pages.
- **Why Source Serif 4 + Plus Jakarta Sans:** Preserves scholarly editorial warmth on headings and articles while keeping tables, forms, and timed CAT exams crisp.
- **Why HyperUI Hairline Divided FAQ (MIT):** Keeps FAQ rows scannable without dense bordered boxes.
- **Why Shadcn Admin centered auth card:** Makes `/login` and `/register` focused, calm, and consistent with the main workspace.
- **Why Sky Blue for CAT answered tiles:** Distinguishes answered status immediately from the active Botanical Pine question tile.
- **Why real DB metrics only (R-17, C-5):** Every statistic reflects real database counts without inflated counters.
