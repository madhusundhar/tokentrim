# TokenTrim Architecture

This document distinguishes between **implemented Phase 0 functionality** and the **proposed target architecture** for Phases 1–10.

## Implementation Status Summary

| Layer                                                                        | Phase 0 Status  | Target Phase | Notes                                                                                             |
| ---------------------------------------------------------------------------- | --------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| Next.js App Router + TypeScript + Tailwind + ESLint + Prettier + Vitest + CI | **Implemented** | Phase 0      | `next@16.5.2`, `react@19.3.1`, `zod@4.6.7`, `vitest@5.1.2`                                        |
| Workload domain constants, types & Zod validation (`src/domain/workloads`)   | **Implemented** | Phase 0      | Strict bounds, 7 canonical provider IDs, 6 task types, 3 quality tiers, field provenance tracking |
| Minimal accessible development page (`src/app/page.tsx`)                     | **Implemented** | Phase 0      | Replaced default starter; final branding and landing page deferred to Phase 1                     |
| Brand SVG, full design tokens & landing page                                 | Proposed        | Phase 1      | Light/dark themes, interactive hero preview                                                       |
| Multi-workload UI & versioned `localStorage` persistence                     | Proposed        | Phase 2      | `/optimizer` workspace                                                                            |
| Verified pricing catalogue & deterministic cost engine                       | Proposed        | Phase 3      | Decimal/scaled-integer math, non-double-counting lever attribution                                |
| Server-side Gemini structured intake & `$5/day` atomic budget lock           | Proposed        | Phase 4      | Prompt injection guards, timeouts, manual fallback                                                |
| Results dashboard, simulator & explainability drawer                         | Proposed        | Phase 5      | `/results`, waterfall breakdown, scenario modes                                                   |
| Supabase schema, RLS, lead capture & Resend transactional email              | Proposed        | Phase 6      | Separate public report snapshots vs private lead contact table                                    |
| Public shareable report & dynamic Open Graph / Twitter image                 | Proposed        | Phase 7      | `/report/[publicId]` with allowlisted public fields only                                          |

---

## System Architecture Diagram (Target End-to-End Flow)

```mermaid
flowchart TD
    Visitor["Visitor (Cold Traffic / HN / X)"] --> Entry["TokenTrim Web App (Next.js App Router)"]

    Entry --> IntakeAI["AI Natural-Language Intake (/api/intake)"]
    Entry --> ManualForm["Manual Workload Builder (/optimizer)"]
    Entry --> SampleLoader["Sample Workload Presets"]

    IntakeAI --> Guards["IP Rate Limit & $5/day Atomic Budget Check"]
    Guards -->|Budget & Limit OK| Gemini["Server-Side Gemini API (Structured JSON Output)"]
    Guards -->|Cap Exhausted or Disabled| ManualForm
    Gemini --> ZodCheck["Zod Schema & Allowlist Validation"]
    ZodCheck -->|Valid Structured Lines| ReviewUI["Editable Review UI (Provenance Badges)"]
    ZodCheck -->|Timeout / Invalid JSON| Fallback["Clear Fallback Message -> Manual Form"]
    Fallback --> ManualForm

    ReviewUI --> Validated["Validated Workload Collection"]
    ManualForm --> Validated
    SampleLoader --> Validated

    Validated --> Engine["Deterministic Cost & Optimisation Engine (src/domain)"]
    Pricing["Verified Pricing Catalogue (src/data/pricing)"] --> Engine
    Tiers["Task-Specific Quality Tiers (src/data/model-tiers)"] --> Engine

    Engine --> Dashboard["Results Dashboard & Explainability Drawer (/results)"]
    Dashboard --> Simulator["Interactive What-If Simulator (Pure Local Recalculation)"]
    Simulator --> Engine

    Dashboard --> SaveShare["Optional Lead Capture & Save Report (/api/reports)"]
    Dashboard --> MeterlineCTA["Meterline Consultation CTA (Savings > $1,000/mo)"]

    SaveShare --> Supabase[("Supabase PostgreSQL (Allowlisted Snapshots + Private Leads)")]
    Supabase --> PublicReport["Shareable Public Report (/report/[publicId])"]
    PublicReport --> OGImage["Dynamic OG & Twitter Card Image"]
    Supabase --> Email["Transactional Email (Resend)"]
```

---

## Data Flow: Plain-English Input to Final Report

1. **Intake:** A visitor enters a free-text description (e.g., _"40k support chats/month on GPT-4 plus 200k nightly ticket tagging requests"_), chooses manual configuration, or loads a sample workload.
2. **Bounded AI Extraction (Optional Path):** When AI intake is used, a Next.js Route Handler validates payload size, enforces per-IP rate limits, and atomically reserves the conservative maximum request cost against a `$5.00/day` budget store before calling Gemini with a strict JSON schema.
3. **Validation & Human Review:** Raw model JSON is parsed and validated with Zod against allowed providers, model IDs, and numerical bounds. Each extracted field retains an origin marker (`user_provided`, `ai_inferred`, `defaulted`, `missing`, `user_corrected`). No financial calculation runs until the user inspects and confirms the editable workload lines. On any failure or timeout, the UI falls back to the manual form cleanly.
4. **Deterministic Cost & Optimisation Engine:** Pure TypeScript modules in `src/domain/` compute baseline monthly spend and evaluate feasible optimisations in a non-overlapping order (baseline -> model eligibility/replacement or routing -> provider-specific prompt caching -> compatible batch pricing -> separate Meterline 20% committed-capacity overlay), enforcing the invariant `baselineCost - optimizedCost = sumOfAttributedSavings`.
5. **Results, Simulation & Optional Persistence:** The results view renders headline savings, waterfall attribution, top-3 eligible models, and a local interactive simulator (zero LLM calls on slider changes). Only after viewing results can the user optionally save via email, persisting an allowlisted public snapshot separately from private lead fields in Supabase and sending a transactional email via Resend.

---

## Technology Choices & Justification

- **Next.js App Router + TypeScript (Strict Mode):** Unifies server-rendered public report routes (`/report/[publicId]`), dynamic Open Graph image generation (`next/og`), API route handlers for secret-bearing calls (Gemini, Supabase, Resend), and interactive client workspaces (`/optimizer`, `/results`) in a single repository with zero secrets exposed to client bundles.
- **Tailwind CSS v4 + CSS Custom Properties:** Enables a custom, lightweight design token system without shipping heavy component template bloat, supporting mobile Lighthouse targets (`Performance >= 85`, `Accessibility >= 90`, `Best Practices >= 90`).
- **Zod v4:** Shared runtime validation across AI structured output, API request bodies, and client workload forms so invalid external data is never silently coerced.
- **Vitest + React Testing Library + Playwright:** Fast unit verification of pure financial/domain rules (`vitest`) paired with component accessibility checks and end-to-end user flows (`playwright`).
- **Supabase PostgreSQL + Resend (Phases 6–7):** Provides relational persistence with Row Level Security separating public report snapshots from private emails/company names, plus atomic SQL transactions for daily LLM budget reservations and reliable transactional email delivery.

---

## AI Latency and Expenditure Controls (Target Phase 4 Design)

- **Single AI Surface:** Gemini is used exclusively for plain-English workload extraction (`PROMPTS.md`); pricing, eligibility, savings math, and calculation explanations are 100% deterministic.
- **Hard `$5.00/day` Global Budget:** Tracked in integer cents/micro-dollars inside persistent database state (failing closed if storage is unavailable). Before every Gemini call, the server calculates the conservative worst-case input + max output + reasoning token cost, atomically reserves that cap, and reconciles actual usage afterward.
- **Latency & Payload Caps:** Strict input character limits, strict timeout (`AbortSignal`), max output token ceiling, per-IP rate limiting, and immediate manual form fallback if Gemini is slow, disabled, invalid, or out of budget.

---

## Scaling Strategy for 10,000 Reports per Day

At 10,000 reports/day (~7 requests/minute average, ~50–100 requests/minute peak bursts):

1. **Zero-Backend Calculation:** Deterministic cost calculations and What-If simulations execute purely in TypeScript without DB writes or LLM calls, keeping compute overhead negligible for visitors who only explore results without saving.
2. **Decoupled Public Reports & Caching:** Public `/report/[publicId]` snapshots are immutable per pricing version, enabling long-lived CDN caching (`Cache-Control` / Next.js caching) and pre-cached Open Graph images (`opengraph-image`) so viral X/Hacker News shares do not hit PostgreSQL repeatedly.
3. **Database Connection Pooling & Indexes:** Use Supabase Supavisor transaction pooling, indexed lookup on unpredictable `public_id` slugs, and atomic Postgres RPCs for rate-limit/budget counters or move hot rate-limit buckets to Redis/Upstash if write contention rises.
4. **Asynchronous Email Queueing:** Offload Resend delivery and retries to a durable background queue (e.g., Vercel Queues or database-backed outbox) so API response latency stays unaffected by third-party email provider hiccups.
5. **AI Cost Scaling Note:** If legitimate traffic exceeds the `$5/day` demo budget, keep manual/sample/CSV paths unlimited while tuning prompt caching/smaller extraction models or tiered CAPTCHA/Turnstile challenges before raising the server-side daily ceiling.
