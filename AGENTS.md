<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# TokenTrim Project Engineering Rules

## Product & Integrity Rules

- **Authoritative Spec:** Follow the Credex Round 1 Assignment requirements strictly; exact root filenames and Markdown formats are checked automatically.
- **No Fabricated Evidence:** Never invent LLM prices, benchmark scores, URLs, savings figures, customer interviews, hours worked, or test passes. Mark unverified items explicitly.
- **Zero Dark Patterns:** No login gates, no email wall before viewing results, no fake testimonials, and no inflated savings. If savings are `< $50/mo` or the stack is already efficient, state so honestly.

## Architecture & Separation of Concerns

- Keep all pure cost calculation, model eligibility, caching, batch, routing, and scenario comparison logic inside `src/domain/` with zero imports from Next.js, React, database clients, or network APIs.
- Use **decimal / scaled integer arithmetic** for monetary calculations; apply currency formatting only at the presentation layer.
- Never use an LLM for cost calculations, model selection, or generating calculation explanations. Gemini is used **solely** for plain-English workload extraction (`src/server/ai/`) and always returns schema-validated editable fields before computation.
- Prevent discount double-counting: evaluate optimisation levers in an explicit non-overlapping sequence and validate `baselineCost - optimizedCost = sumOfAttributedSavings`.

## Security & Cost Safety

- **Hard `$5.00/day` LLM Cap:** Every Gemini call must atomically reserve its conservative worst-case cost in persistent server storage (`AI_DAILY_BUDGET_CENTS=500`) before execution, enforce timeouts and size limits, and fail closed if budget storage is unavailable.
- Keep all API keys (`GEMINI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`) strictly server-side; never expose them in `NEXT_PUBLIC_*` vars, client bundles, or logs.
- Public `/report/[publicId]` responses and Open Graph images must expose **only** allowlisted workload/savings snapshot fields and strip email, company name, raw prompts, and private identifiers.

## Code Quality, Accessibility & Verification

- Use TypeScript strict mode (`noUncheckedIndexedAccess`), Zod runtime validation on all external inputs, and Tailwind CSS v4 tokens defined in `src/app/globals.css`.
- Ensure keyboard navigation, visible focus states, WCAG contrast compliance, `prefers-reduced-motion`, and mobile layouts (`360px`–`1920px`) with no horizontal overflow.
- Run `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, and `npm run build` before reporting any phase complete.
- Never commit or push automatically without explicit user approval; use Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
