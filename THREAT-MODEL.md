# Threat model: CPNSbisa Hybrid Web & CAT Platform
<!-- threat-model-format: 1 -->

## System
CPNSbisa (`https://cpnsbisa.com`) is a public-facing CPNS/CASN 2026 preparation platform running behind Nginx on a single VPS: Next.js 15 App Router SSR/UI (`127.0.0.1:3000`) paired with a Go 1.x API server (`127.0.0.1:8080`, serving `/api/*`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/pwa-icon/*`) sharing a local SQLite WAL database via Prisma and `database/sql`. External integrations include Google OAuth, SMTP/email verification, Gemini AI Tutor, and ElevenLabs promo voiceover generation. Local helper scripts (`scripts/*`), `anti-slop/`, and archive assets do not ship to runtime.

## Principals
- P1 Unauthenticated internet visitor: controls URL paths, query parameters, request headers, cookies, IP/XFF headers (subject to Nginx proxy), and public form inputs (`/api/auth/*`, `/api/contact`, `/api/analytics/pageview`, `/api/casn/*`, `/api/email/unsubscribe`). Trusted for: nothing.
- P2 Authenticated member (`role: "USER"`): holds signed `cpnsbisa_session` HS256 JWT cookie; controls exam attempts, answers, bookmarks, comments, reports, community chat messages, SKB requests, duels, study rooms, profile settings, and AI Tutor prompts. Trusted for: managing only their own records and submitting valid answers within active exam windows.
- P3 Authenticated admin (`role: "ADMIN"`): holds signed `cpnsbisa_session` JWT cookie with `role === "ADMIN"`; controls CMS packages, questions import, materials, videos, announcements, user role/password resets, moderation, retention emails, and promo TTS. Trusted for: administrative operations, still bounded against SSRF/injection and self-lockout.
- P4 External providers (Google OAuth/OIDC, Gemini API, ElevenLabs API, BKN SSCASN upstream): controls HTTP responses returned to outbound server fetches. Trusted for: their respective API contracts only (assumed).

## Assets
- A1 User credentials, PII, and session tokens (`User.passwordHash`, email addresses, `AuthEmailToken` codes, `JWT_SECRET`, Google OAuth secrets).
- A2 Exam integrity & proctoring state (`Question` answer weights/explanations before submission, `ExamAttempt.totalScore`, `isProctorVerified`, `DuelRoom`, `StudyRoom`).
- A3 Admin privileges and content database (`User.role`, bulk question bank, announcements, SQLite database file).
- A4 Paid external API quotas & server network perimeter (`GEMINI_API_KEY`, `ELEVENLABS_API_KEY`, SMTP credentials, loopback services `:3000`/`:8080`).

## Wanted
- W1 Unauthenticated or cross-user (IDOR) read/write of exam answers, explanations before submit, certificates, review PDFs, duels, study rooms, or profile data. Where: S2, S3, S4. Why: directly breaks exam integrity and user privacy (assumed).
- W2 Privilege escalation to `ADMIN`, authentication bypass, session fixation, password-reset/email-verification token reuse or brute-force, or failure to invalidate sessions on password change. Where: S1, S5. Why: grants full control of all accounts and data (assumed).
- W3 Cross-site request forgery (CSRF), XSS/stored script injection in user-generated content (comments, chat, markdown, PDFs, redirects), or SQL/command injection. Where: S1, S2, S3, S4, S6. Why: compromises member or admin browsers and backend integrity (assumed).
- W4 Proxy/router vs backend path/header parsing discrepancies or cache poisoning in Nginx hybrid routing and Next.js/Go security middlewares. Where: S1. Why: lets callers bypass rate limits, CSRF checks, or cache private responses (assumed).
- W5 SSRF, open redirect, or unauthenticated exhaustion of paid AI Tutor / ElevenLabs / email quotas or SQLite availability. Where: S1, S3, S5, S6. Why: drains paid APIs, leaks internal services, or degrades uptime (assumed).

## Not wanted
- N1 Authenticated administrator abuse of intended CMS management features where `ADMIN` role is properly verified and bounded. Reason: trusted administrative principal within single-operator platform. Source: owner review scope (assumed).
- N2 Denial of service requiring already-authenticated `ADMIN` credentials or local VPS root access. Reason: attacker already possesses higher privilege. Source: owner review scope (assumed).

## Validation
- V1 Every finding must trace a concrete request or input controlled by a named principal (`P1`–`P4`) through exact file and line numbers to a violated control or sink and tangible security outcome (`A1`–`A4`).
- V2 Do not report missing defense-in-depth headers or theoretical issues that Nginx or existing middleware provably blocks without showing a bypass path in source.

## Surfaces
### S1 HTTP Edge, CSRF & Rate Limiting Middleware
- paths: `src/middleware.ts`, `next.config.ts`, `go/app/main.go`, `go/app/units/*.go`, `go/app/internal/security/*.go`, `go/app/internal/httpx/*.go`, `go/app/internal/ratelimit/*.go`, `go/deploy/**`
- reached by: P1, P2, P3
- input: HTTP method, URI path, `Host`, `Origin`, `Referer`, `Sec-Fetch-Site`, `Next-Action`, `X-Forwarded-*` headers, cookies.
- invariants:
  - I1 Mutating `/api/*` requests require same-origin (`Sec-Fetch-Site`, `Origin`/`Referer` vs `Host`) and `Next-Action` probes are rejected HTTP 400. Enforced: `src/middleware.ts` `middleware`; `go/app/internal/security/security.go` `Middleware`.
  - I2 Nginx `/api/*` locations proxy to `127.0.0.1:8080` with `proxy_set_header Host $host` and `X-Forwarded-Proto $scheme`, and guest cache skips when `cpnsbisa_session` cookie or mutating method is present. Enforced: `go/deploy/nginx-cpnsbisa-hybrid.conf`.
- sinks: CSRF state changes, rate-limit bypass, cross-user response caching, H2C/smuggling/open proxy behavior.

### S2 Authentication, Session Lifecycle & OAuth
- paths: `src/lib/auth.ts`, `src/lib/safe-redirect.ts`, `src/app/api/auth/**`, `src/app/api/email/**`, `go/app/internal/auth/*.go`, `go/app/internal/authapi/*.go`
- reached by: P1, P2, P4
- input: login/register credentials, email verification/reset OTP & links, Google OAuth callback query/cookies, `next`/`redirect` URLs, `cpnsbisa_session` JWT.
- invariants:
  - I3 Session cookies use HS256 JWT verified against >=32-byte `JWT_SECRET` in production and bound to `pwdVer` derived via timing-safe comparison against current `passwordHash`. Enforced: `src/lib/auth.ts` `getSessionUser`; `go/app/internal/auth/auth.go` `VerifySessionToken`.
  - I4 Redirect targets after OAuth/login/logout are restricted to relative safe internal paths. Enforced: `src/lib/safe-redirect.ts`; `go/app/internal/authapi/google.go`.
- sinks: account takeover, privilege escalation, session persistence post-password reset, open redirect, OAuth CSRF/account linking hijack.

### S3 Exams, Practice, PDFs & Proctoring Integrity
- paths: `src/app/api/exams/**`, `src/app/api/daily/**`, `src/app/api/diagnostik/**`, `src/app/api/drill/**`, `src/app/api/history/**`, `src/app/api/sertifikat/**`, `src/lib/scoring.ts`, `src/lib/exam-*.ts`, `src/lib/certificate.ts`, `src/lib/review-pdf.ts`, `go/app/internal/examapi/*.go`, `go/app/internal/pdfapi/*.go`
- reached by: P1, P2
- input: `attemptId`, `packageId`, `questionId`, selected `optionId`, violation logs, strict-mode flags.
- invariants:
  - I5 Authenticated user ownership (`attempt.userId === user.id`) is verified before reading active exam questions, submitting answers, or generating review PDFs. Enforced: `src/app/api/exams/start/route.ts`; `go/app/internal/examapi/exams.go`; `go/app/internal/pdfapi/certificate.go`.
  - I6 Published package checks and server-side score calculation prevent unsubmitted answer-key leaks and client-forged scores. Enforced: `src/app/api/exams/start/route.ts`; `go/app/internal/examapi/scoring.go`.
- sinks: IDOR on attempts/PDFs, premature answer-key disclosure, quota bypass in strict mode, PDF injection/overflow.

### S4 Social, Duels, Study Rooms, Profile & AI Tutor
- paths: `src/app/api/duels/**`, `src/app/api/study-rooms/**`, `src/app/api/chat/**`, `src/app/api/questions/**`, `src/app/api/comments/**`, `src/app/api/bookmarks/**`, `src/app/api/materials/**`, `src/app/api/profile/**`, `src/app/api/reports/**`, `src/app/api/reviews/**`, `src/app/api/skb-requests/**`, `src/app/api/ai/**`, `src/lib/duel.ts`, `src/lib/study-room.ts`, `src/lib/gemini.ts`, `src/lib/chat-moderation.ts`, `src/lib/markdown.tsx`, `go/app/internal/socialapi/*.go`, `go/app/internal/aiapi/*.go`
- reached by: P1, P2
- input: room codes, chat/comment/review bodies, profile `targetFormasiId`/`savedFormasiJson`/`checklistJson`, AI Tutor prompts & `questionId`.
- invariants:
  - I7 Authenticated identity is required for duels, chat posts, profile updates, and AI Tutor calls with per-user daily limits enforced server-side. Enforced: `go/app/internal/aiapi/gemini.go`; `go/app/internal/socialapi/duels.go`.
- sinks: stored XSS in comments/markdown/chat, room impersonation or unauthorized join/submit, AI quota exhaustion, mass assignment on profile fields.

### S5 Admin CMS & Privileged Operations
- paths: `src/app/api/admin/**`, `go/app/internal/adminapi/*.go`, `src/lib/retention-email.ts`, `src/lib/elevenlabs.ts`
- reached by: P1, P2, P3
- input: admin action payloads, bulk question JSON imports, user IDs, video/announcement URLs, TTS prompts.
- invariants:
  - I8 Every admin endpoint checks valid `ADMIN` session role and per-admin rate limits before reading or mutating records. Enforced: `src/app/api/admin/users/route.ts`; `go/app/internal/adminapi/handlers.go`.
  - I9 Admin external URL inputs and host checks reject private/local hosts to mitigate SSRF. Enforced: `go/app/internal/adminapi/handlers.go` `isPrivateOrLocalHost`.
- sinks: broken admin access control, SQL/HTML injection in admin emails, SSRF, privilege self-escalation or arbitrary user deletion.

### S6 Public Data, Analytics, Contact & Database Layer
- paths: `src/app/api/casn/**`, `src/app/api/formasi/**`, `src/app/api/analytics/**`, `src/app/api/contact/**`, `src/lib/casn-formasi.ts`, `src/lib/ip-geo.ts`, `src/lib/prisma.ts`, `src/lib/rate-limit.ts`, `go/app/internal/casn/*.go`, `go/app/internal/publicapi/*.go`, `go/app/internal/db/*.go`, `go/app/internal/seoapi/*.go`, `go/app/internal/config/*.go`, `prisma/schema.prisma`
- reached by: P1, P2, P4
- input: search queries, pagination numbers, `ids` comma lists, contact forms, client IP/UA/referrer analytics payloads.
- invariants:
  - I10 Database queries use parameterized bindings (Prisma or `?` placeholders in Go `database/sql`) and CASN search endpoints enforce rate limits and input length caps. Enforced: `go/app/internal/casn/handlers.go` `sliceCap`, `checkCasnRate`.
- sinks: SQL injection, unbounded DB/memory query DoS, stored XSS in analytics/contact viewed in Admin CMS, PII exposure in public endpoints.

## Global invariants
- G1 Production authentication secrets (`JWT_SECRET`) must be >=32 chars with no hardcoded dev fallback active in production. Enforced: `src/lib/auth.ts` `getSecretKey`; `go/app/internal/auth/auth.go` `secretKey`.
- G2 All security-relevant HTTP responses attach CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and HSTS headers. Enforced: `next.config.ts` `SECURITY_HEADERS`; `go/app/internal/httpx/httpx.go`.
