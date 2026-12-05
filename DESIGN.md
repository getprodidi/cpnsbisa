# CPNSbisa! Design System & Direction

Design Read: Reading this as an Indonesian CPNS CAT preparation platform (`CPNSbisa!`) for Indonesian civil-service applicants and platform admins, combining a calm Botanical Pine (`#0B4A3E` / `#0F6A57`), crisp Fresh Sage-White (`#F5F8F6`), mint-mist editorial hero (`#ECF8F4` -> `#CBEAE0`), and Bright Mint (`#5EEAD4`) accent across landing, member, and admin workspaces (both supporting light and dark modes), dial `ENERGY 3 / RHYTHM 3 / MOTION 1`.

## Landing Page Editorial Palette (WCAG AA Verified)
- **Hero Mint-Mist Wash (Light):** `#ECF8F4` -> `#E4F5EF` -> `#D8EFE7` -> `#CBEAE0` (border `#BFE0D4`); dark `#0A1A17` -> `#0C211D` -> `#102B25` -> `#14342D` (border `#1F473E`)
- **Primary Bright Mint CTA & Highlight:** `#5EEAD4` (hover `#2DD4BF`) with `#0D1F1B` pine ink (11.10:1 PASS; hover 8.82:1 PASS)
- **Botanical Pine Accent:** `#0F6A57` on hero bottom `#CBEAE0` (5.09:1 PASS) and white `#FFFFFF` (6.52:1 PASS); dark `#5EEAD4` on `#101B18` (11.91:1 PASS) and `#14342D` (9.11:1 PASS)
- **Deep Forest Anchor Card:** `#0A1F1B` with `#FFFFFF` (17.15:1 PASS) and `#5EEAD4` (11.59:1 PASS)
- **Glassmorphism Dose Cap (R-10):** Applied strictly to 1 floating data card inside the hero; all other cards stay crisp solid surfaces.

## Brand Identity & Motif
- **Name:** `CPNSbisa!`
- **Logo:** Crisp geometric academic shield + graduation chevron SVG in Deep Pine (`#0B4A3E` / `#0F6A57`) and Bright Mint (`#2DD4BF`) paired with bold `CPNSbisa!` wordmark (custom inline SVG, not a stock icon).
- **Identity Motif:** Deep Botanical Pine (`#0B4A3E`) left brand header block with bright mint (`#7CF2C6`) subtitle and `#0F6A57` active navigation pill in the workspace shell, paired with crisp sage hairline borders (`#DDE6E0`) and soft mint-tint (`#E6F4F0`) highlight banners in light mode (deep forest slate `#102B25` in dark mode).

## Color Palette (2 Core + 1 Accent + Neutrals, WCAG AA Verified)
- **Primary Core (Botanical Pine):** `#117560` (hover `#0A5042`, sidebar brand `#0B4A3E`, dark link `#5EEAD4`, white text 5.62:1 PASS, dark-card non-text boundary 3.14:1 PASS WCAG 1.4.11)
- **Accent Core (Fresh Bright Mint):** `#5EEAD4` (hover `#2DD4BF`, ink `#0D1F1B`, restrained to primary CTAs while secondary badges use calm pine `#E6F4F0` / `#102B25`)
- **Semantic Status (Functional Only):**
  - Success / Passed PG: Light `#15803D` on `#DCFCE7` (4.57:1); Dark `#4ADE80` on `#101B18`
  - CAT Answered Grid Indicator: Sky Blue `#0369A1` / `#0284C7` (clearly distinct from Botanical Pine active question highlight!)
  - Warning (Flagged / Ragu-ragu): Light `#92400E` on `#FEF3C7` (6.37:1); Dark `#FACC15` on `#101B18`
  - Error (Failed PG / Wrong): Light `#B91C1C` on `#FEE2E2` (5.30:1); Dark `#F87171` on `#101B18`
- **Light Mode Crisp Sage-White Neutrals:** Canvas `#F5F8F6`, Subtle `#F8FAF9`, Card `#FFFFFF`, Border `#DDE6E0`, Input Border `#C3D2C8`, Heading `#0D1F1B` (17.09:1 on white, 15.98:1 on canvas), Body `#2D423C` (10.74:1), Muted `#49605A` (6.77:1 on white, 6.33:1 on canvas)
- **Dark Mode Deep Forest Neutrals:** Canvas `#08110F`, Card `#101B18`, Elevated `#182723`, Border `#223630`, Heading `#F2FAF7` (18.04:1 on canvas, 16.60:1 on card), Muted `#95ADA5` (7.38:1 on card)

## Typography (R-06)
- **Primary Sans:** `Plus Jakarta Sans` (Indonesian Tokotype humanist geometric sans, chosen for high legibility on long Indonesian exam passages and calm academic clarity rather than generic AI defaults).
- **Tabular Numerals:** `tabular-nums` on timers, scores, quotas, and leaderboard rankings to prevent horizontal jitter during live countdowns.

## Visual Decisions (R-31 One-Line Reasons)
- **Why Botanical Pine + Crisp Sage-White + Fresh Mint:** Calms exam anxiety during 100-minute CAT sessions while staying bright, modern, and distinctly fresher than standard blue bimbel sites.
- **Why Sky Blue for CAT answered tiles:** Keeps answered question status immediately distinct from the Botanical Pine active-question highlight.
- **Why Plus Jakarta Sans:** Designed in Indonesia with open apertures that make 110-question Indonesian exam reading comfortable across desktop and mobile.
- **Why MOTION 1 (hover/focus/state transitions only):** Exam takers need calm focus without distracting floating or looping animations.
- **Why real DB metrics only on Landing & Admin:** Follows R-17 and C-5; every displayed statistic reflects actual database counts.
