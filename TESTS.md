# TokenTrim Automated Tests

> Current coverage as of **Phase 1.1**. Full multi-lever cost engine tests (including non-double-counting proof) and LLM intake schema validation suites will be added in Phases 3 and 4.

## How to Run Tests

```bash
# Run all unit and component tests once
npm run test

# Run Vitest in interactive watch mode
npm run test:watch
```

## Test Inventory

| File                                             | Scope                                                                                          | Test Count | Covered Scenarios                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tests/unit/workload-validation.test.ts`         | Workload domain schema & collection rules                                                      | 10         | Valid workload trimming, all 6 task types & 3 quality tiers, zero-request boundary, negative input rejection, out-of-range/`NaN`/`Infinity` percentage rejection, fractional/overflow bounds, invalid model characters & strict unknown fields, provenance tracking, multi-line duplicate IDs & max collection bounds.                                                                                             |
| `tests/unit/baseline-cost.test.ts`               | Pure baseline cost engine & formatters (`src/domain/costing/baseline.ts`, `src/lib/format.ts`) | 6          | Exact `$480` baseline, `50/50` cost share and `80/20` token share, linear `$960` scaling at `200,000` requests, `$0` and `0%` shares at `0` requests, micro-USD precision on fractional rates, `RangeError` enforcement on invalid bounds, and thousands/compact formatting (`100,000`, `120M`, `30M`, `$5,760`).                                                                                                  |
| `tests/unit/home-page.test.tsx`                  | Landing page copy, landmarks & copy hygiene                                                    | 2          | Skip-to-main link, semantic landmarks, updated hero headline/CTAs (`Find my savings`, `Try a demo`), illustrative rates badge, and regression guard asserting zero internal development phase terms (`Phase X`, `workload.json`, `roadmap status`, `NaN`/`Infinity`) leak into customer-facing DOM.                                                                                                                |
| `tests/components/landing-interactions.test.tsx` | Interactive explorer, TokenFlow & accessibility                                                | 6          | Synchronized `$480` -> `$960` -> `$0` calculations, `[ Cost distribution ]` (`50% / 50%`) <-> `[ Token distribution ]` (`80% / 20%`) switching with exact legends, blur-formatted integer inputs (`100,000`), `ArrowUp` keyboard stepping, `Try a demo` focus activation, `#starter` validation, keyboard `ArrowDown`/`End`/`Home` tab switching across all 5 levers, FAQ accordion toggle, and theme persistence. |

**Total automated tests passing:** `24` across `4` test files.
