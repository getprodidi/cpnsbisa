# CPNSbisa! Design System & Direction

Design Read: Reading this as an Indonesian CPNS CAT preparation platform (`CPNSbisa!`) for Indonesian civil-service applicants and platform admins, combining a NOVACORE-inspired sunlit azure-sky hero + cobalt indigo (`#3445C2`) + electric lime (`#D9FA4D`) + deep navy (`#121728`) landing page with an SRMS-inspired royal-blue and slate-white member/admin workspace (both supporting light and dark modes), dial `ENERGY 3 / RHYTHM 3 / MOTION 1`.

## Landing Page Editorial Palette (WCAG AA Verified)
- **Hero Sky Wash (Light):** `#D6E6FD` -> `#B7D7FC` -> `#8BC0FB` (dark `#0F1E3D` -> `#1B356B`)
- **Primary Electric Lime CTA & Highlight:** `#D9FA4D` with `#111318` ink (15.69:1 PASS)
- **Cobalt Indigo Accent:** `#3445C2` on sky blue (5.74:1 PASS) and white (7.56:1 PASS); dark `#93B4FF` on `#0F1E3D` (8.02:1 PASS)
- **Deep Navy Anchor Card:** `#121728` with `#FFFFFF` (17.81:1 PASS) and `#D9FA4D` (15.04:1 PASS)
- **Cobalt Overlay Card:** `#2D52D8` with `#FFFFFF` (6.34:1 PASS)
- **Glassmorphism Dose Cap (R-10):** Applied strictly to 1 floating data card inside the hero; all other cards stay crisp solid surfaces.

## Brand Identity & Motif
- **Name:** `CPNSbisa!`
- **Logo:** Crisp geometric academic shield + graduation chevron SVG paired with bold `CPNSbisa!` wordmark (custom inline SVG, not a stock icon).
- **Identity Motif:** Royal blue (`#1D5CE5`) left brand header block and active navigation pill in the workspace shell, paired with clean hairline borders and soft sky-blue (`#E8F1FD`) highlight banners in light mode (deep cobalt slate `#172554` in dark mode).

## Color Palette (2 Core + 1 Accent + Neutrals, WCAG AA Verified)
- **Primary Core (Royal Blue):** `#1D5CE5` (hover `#174AC0`, dark button `#2563EB`, dark link `#60A5FA`)
- **Semantic Status (Functional Only):**
  - Success (Passed PG / Answered): Light `#15803D` on `#DCFCE7` (4.57:1); Dark `#4ADE80` on `#111827` (10.18:1)
  - Warning (Flagged / Ragu-ragu): Light `#92400E` on `#FEF3C7` (6.37:1); Dark `#FACC15` on `#111827` (11.58:1)
  - Error (Failed PG / Wrong): Light `#B91C1C` on `#FEE2E2` (5.30:1); Dark `#F87171` on `#111827` (6.41:1)
- **Light Mode Neutrals:** Canvas `#F4F7FB`, Card `#FFFFFF`, Border `#DCE4F0`, Heading `#0F172A` (16.61:1), Muted `#475569` (7.58:1)
- **Dark Mode Neutrals:** Canvas `#0B1120`, Card `#111827`, Elevated `#1E293B`, Border `#263348`, Heading `#F8FAFC` (18.00:1), Muted `#94A3B8` (6.92:1)

## Typography (R-06)
- **Primary Sans:** `Plus Jakarta Sans` (Indonesian Tokotype humanist geometric sans, chosen for high legibility on long Indonesian exam passages and warm academic clarity rather than generic AI defaults).
- **Tabular Numerals:** `tabular-nums` on timers, scores, and leaderboard rankings to prevent horizontal jitter during live countdowns.

## Visual Decisions (R-31 One-Line Reasons)
- **Why royal blue + crisp slate-white:** Mirrors both uploaded references (SRMS dashboard and EDURA landing) and evokes official Indonesian academic/BKN trust without sterile grey-on-white flatness.
- **Why Plus Jakarta Sans:** Designed in Indonesia with open apertures that make 110-question Indonesian exam reading comfortable across desktop and mobile.
- **Why custom duotone SVG icons:** Avoids the generic thin-stroke Lucide look while giving instant semantic clarity for TWK, TIU, TKP, SKB, timer, and admin traffic tools.
- **Why subtle hairline borders + selective elevation:** Keeps exam focus sharp; only active cards, dropdowns, and the CAT sticky control bar lift with subtle shadow.
- **Why MOTION 1 (hover/focus/state transitions only):** Exam takers need calm focus without distracting floating or looping animations.
- **Why real DB metrics only on Landing & Admin:** Follows R-17 and C-5; every displayed statistic reflects actual database counts (packages, verified questions, study modules, registered members, recorded pageviews).
