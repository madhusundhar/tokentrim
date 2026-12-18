# TokenTrim Landing Copy

> Aligned with the Credex Round 1 Assignment specification and live landing components (`src/data/landing/content.ts`).

## Hero Section

- **Eyebrow:** `LLM COST OPTIMIZER`
- **Hero Headline (6 words; limit <= 10):** `Know what your AI really costs.`
- **Subheadline (15 words; limit <= 25):** `Compare AI models, understand your spending and discover opportunities to reduce your monthly API bill.`
- **Primary CTA:** `Find my savings`
- **Secondary CTA:** `Try a demo`
- **Trust Note:** `No login required. Review every assumption.`

## Illustrative Explorer Framing

- **Preview Label:** `Workload preview · Illustrative rates`
- **Sample Workload:** `Customer support assistant` — `100,000` monthly requests, `1,200` input tokens/req, `300` output tokens/req at illustrative `$2 / 1M` input and `$8 / 1M` output rates (`$480/mo` total: `$240` input + `$240` output, `50%/50%` cost share, `80%/20%` token share).
- **Disclosure:** This preview uses illustrative rates not attributed to any live provider.

## Social Proof Block

> **[MOCKED PLACEHOLDER — FOR ASSIGNMENT DOCUMENTATION ONLY. NOT DISPLAYED ON THE LIVE WEBSITE.]**
>
> _Mocked quote placeholder for post-launch layout evaluation once real customer quotes are collected:_
> "We were sending 200k nightly ticket classifications through our flagship chat model because nobody had time to benchmark cheaper tiers. TokenTrim broke down the math in two minutes without making us sign up." — _[Mocked attribution: Engineering Lead, Seed-stage SaaS]_

## Concise Section Copy

- **Supported AI Providers:** OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and hosted open-weight Llama-class models (Groq & Together).
- **How It Works (`From API usage to smarter spending.`):**
  - `01 Describe your usage` — Enter your model, request volume and average token usage.
  - `02 Compare your options` — Explore models and pricing strategies that fit your workload.
  - `03 Understand your savings` — Review the cost breakdown, assumptions and estimated impact.
- **How You Save:** Model selection (`Choose a suitable model`), Prompt caching (`Reuse repeated prompts`), Batch processing (`Process later`), Intelligent routing (`Route simpler tasks`), Committed capacity (`Volume discount (20%)`).
- **Methodology Headline:** `Every number should have a reason.` (Traceable prices, Quality-aware recommendations, Transparent calculations, Honest savings estimates).
- **Final CTA Headline:** `Make your next AI bill predictable.`
- **Final CTA Subheadline:** `Understand your workload, compare your options and make a more informed infrastructure decision.`

## FAQ (7 Questions)

1. **Is my data stored?**
   In this preview, every input and calculation stays strictly inside your browser session with no server storage or database writes. When saved reports and sharing links are enabled, saving a report will remain an optional step after you inspect your results.

2. **How accurate is this?**
   All token volumes and dollar totals in the preview are computed deterministically from the exact formula shown in the breakdown using illustrative rates ($2 per million input tokens and $8 per million output tokens). Live provider-verified pricing tables are not yet connected in this preview.

3. **Can I use TokenTrim without an API key?**
   Yes. TokenTrim never requires your OpenAI, Anthropic, or other provider API keys, and no login or signup is needed to test workloads or inspect cost breakdowns.

4. **Will a cheaper model reduce output quality?**
   It can if your workload relies on nuanced reasoning, broad knowledge, or complex instruction following. TokenTrim scopes candidate models by task type and your chosen quality requirements, while reminding teams to spot-check real prompts before switching production traffic.

5. **How are caching and batch savings calculated?**
   Prompt caching applies only to the repeated prefix above provider minimums while accounting for cache write costs and realistic hit rates. Batch pricing applies only to the deferrable traffic share after model selection so incompatible discounts are never double-counted.

6. **Is TokenTrim free to use?**
   Yes. TokenTrim is a free diagnostic tool built for the fictional company Meterline. Teams with high monthly AI spend can optionally request a Meterline consultation after viewing their results.

7. **What information is included in a shared report?**
   Shared public report links will expose only allowlisted calculation details: model choices, request and token volumes, projected savings, assumptions, and pricing check dates. Email addresses, company names, and raw prompt text are always stripped.
