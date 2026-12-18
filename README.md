# TokenTrim

**Every token accounted for.**

TokenTrim is an LLM Cost Intelligence Platform by Meterline built for developers, engineering leads, and technical founders managing production LLM API spend. It translates manual workload inputs or plain-English workload descriptions into a deterministic cost breakdown, surfaces task-eligible model downgrades, prompt caching, batch pricing, and routing savings without double-counting, and generates shareable public reports with optional email saving and Meterline consultation handoffs.

> **Current Build Status:** Phase 1 (Original SVG brand mark & favicon, dark/light design token system, responsive sticky navigation, split hero with interactive token cost explorer, 5-lever interactive breakdown, Phase 1 baseline workload starter, transparency & FAQ sections, and 22 automated tests).

## Live Deployment & Media

- **Live Application URL:** Pending Phase 10 production deployment on Vercel
- **Demo Video:** Pending Phase 10 walkthrough recording
- **Screenshots:** Pending Phase 1–7 UI completion (minimum 3 screenshots required before submission)

## Quick Start

### Prerequisites

- Node.js `>= 24.15.0` (verified on `v24.16.0`)
- `npm` (`11.x`)

### Local Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser. All Phase 0 verification routes and workload validation work locally without API keys or database credentials.

### Available Commands

| Command                | Purpose                                             |
| ---------------------- | --------------------------------------------------- |
| `npm run dev`          | Start Next.js development server with Turbopack     |
| `npm run build`        | Build optimized production bundle                   |
| `npm run start`        | Serve the production build locally                  |
| `npm run lint`         | Run ESLint across the repository                    |
| `npm run typecheck`    | Generate Next.js route types and run `tsc --noEmit` |
| `npm run test`         | Run Vitest unit and component test suite once       |
| `npm run test:watch`   | Run Vitest in interactive watch mode                |
| `npm run format`       | Format repository files with Prettier               |
| `npm run format:check` | Verify formatting without modifying files           |

### Environment Variables

See [`.env.example`](.env.example) for the complete placeholder template. Never commit `.env.local` or real secrets.

- `NEXT_PUBLIC_APP_URL` — Base URL used for metadata, Open Graph cards, and email links
- `METERLINE_CONSULTATION_URL` — Configuration-based consultation target URL
- `GEMINI_API_KEY`, `GEMINI_MODEL`, `AI_INTAKE_ENABLED`, `AI_DAILY_BUDGET_CENTS` — Server-side Gemini structured intake configuration and `$5.00/day` (`500` cents) hard spend cap
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` — Supabase PostgreSQL connection settings
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL` — Transactional email delivery configuration
- `RATE_LIMIT_SALT` — Server-side salt for privacy-preserving per-IP rate-limit keys

### Deployment

Target platform is Vercel (Next.js App Router on Node.js Fluid Compute) paired with Supabase PostgreSQL and Resend. Detailed production deployment steps will be finalized in Phase 10 once all environment integrations are verified.

## Decisions (Engineering Trade-offs)

_To be completed incrementally as core phases ship. Phases 0–1 establish the initial foundation trade-offs; final 5 trade-offs will be curated from observed engineering decisions across Phases 0–9:_

1. **Framework-independent `src/domain` module separated from Next.js/React:** Isolating workload schemas and deterministic financial math (`src/domain/costing/baseline.ts`) ensures unit tests run in milliseconds without Next.js runtime coupling and guarantees zero LLM involvement in financial calculations (Phases 0–1).
2. **Next.js App Router + TypeScript strict mode (`noUncheckedIndexedAccess`):** Chosen so public report pages, dynamic Open Graph metadata/images, and server-only AI/DB route handlers coexist in a single typed codebase without exposing secrets to the client bundle (Phase 0).
3. **Zero-dependency theme store + self-hosted `geist` fonts + custom SVG cost chart:** Avoiding `next-themes`, `motion`, and external charting libraries in Phase 1 keeps the landing page bundle lean for mobile Lighthouse targets while preventing build-time network requests and hydration flashes via a tiny synchronous `<script>` and `useSyncExternalStore` (Phase 1).
4. _(Pending Phases 2–9: Caching/batch overlap attribution rule, AI budget reservation strategy, Supabase RLS/public report allowlist trade-off, etc.)_
