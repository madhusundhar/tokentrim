import type { AccordionItem } from "@/components/ui/accordion";

export const HERO_COPY = {
  eyebrow: "LLM COST OPTIMIZER",
  headlinePrefix: "Know what your AI",
  headlineAccent: "really costs.",
  subheadline:
    "Compare AI models, understand your spending and discover opportunities to reduce your monthly API bill.",
  primaryCta: "Find my savings",
  secondaryCta: "Try a demo",
  trustNote: "No login required. Review every assumption.",
} as const;

export const PLANNED_PROVIDERS = [
  {
    name: "OpenAI",
    coverage: "Flagship, mid-tier & compact models",
  },
  {
    name: "Anthropic",
    coverage: "Flagship, mid-tier & compact models",
  },
  {
    name: "Google Gemini",
    coverage: "Flagship, mid-tier & compact models",
  },
  {
    name: "Mistral",
    coverage: "Flagship, mid-tier & compact models",
  },
  {
    name: "DeepSeek",
    coverage: "Flagship & reasoning models",
  },
  {
    name: "Hosted open-weight",
    coverage: "Llama-class via Groq & Together",
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Describe your usage",
    description: "Enter your model, request volume and average token usage.",
  },
  {
    step: "02",
    title: "Compare your options",
    description: "Explore models and pricing strategies that fit your workload.",
  },
  {
    step: "03",
    title: "Understand your savings",
    description: "Review the cost breakdown, assumptions and estimated impact.",
  },
] as const;

export type TechniqueId =
  | "model-selection"
  | "prompt-caching"
  | "batch-processing"
  | "intelligent-routing"
  | "committed-capacity";

export interface OptimizationTechniqueSpec {
  id: TechniqueId;
  label: string;
  shortTag: string;
  title: string;
  explanation: string;
  benefits: string;
  limitations: string;
  technicalDetails: string;
}

export const OPTIMIZATION_TECHNIQUES: readonly OptimizationTechniqueSpec[] = [
  {
    id: "model-selection",
    label: "Model selection",
    shortTag: "Choose a suitable model",
    title: "Match each task to the lowest-cost model that meets your quality bar",
    explanation:
      "Most teams send every request — from simple ticket tagging to complex reasoning — to the flagship model they picked at launch. Filtering by task type and quality requirements highlights capable, lower-cost models.",
    benefits:
      "High impact on classification, extraction, short summaries, and straightforward RAG workloads.",
    limitations:
      "Less suitable for open-ended reasoning, complex code synthesis, or edge-case agent planning where frontier reliability is essential.",
    technicalDetails:
      "Candidates are checked against context window limits, task capability tiers, and published per-token pricing. Benchmark tiers guide suitability rather than guaranteeing identical output on every prompt.",
  },
  {
    id: "prompt-caching",
    label: "Prompt caching",
    shortTag: "Reuse repeated prompts",
    title: "Avoid paying full input price for identical system instructions",
    explanation:
      "Workflows often prepend the same system prompt, tool definitions, or policy context to every call. Prompt caching lets repeat traffic reuse that prefix at reduced read pricing.",
    benefits:
      "Works well when long static prefixes sit above provider minimum token thresholds and arrive consistently.",
    limitations:
      "Ineffective for short prompts, low-volume endpoints where caches expire, or user-specific dynamic headers.",
    technicalDetails:
      "Evaluated only on the retained or recommended model to avoid double-counting. Accounts for cache write premiums, TTL windows, and conservative hit rates instead of assuming 100% prefix reuse.",
  },
  {
    id: "batch-processing",
    label: "Batch processing",
    shortTag: "Process later",
    title: "Shift background jobs to 24-hour batch queues at lower rates",
    explanation:
      "Nightly summaries, ticket classification, and offline evaluations do not need real-time responses. Separating deferrable work captures provider batch discounts without slowing user-facing features.",
    benefits:
      "Ideal for scheduled pipelines, bulk document enrichment, and overnight analytics with up to 24-hour turnaround.",
    limitations:
      "Not usable for live chat, interactive autocomplete, or synchronous steps inside user-facing requests.",
    technicalDetails:
      "Applied strictly to the latency-tolerant percentage of traffic after model selection. Respects provider rules where batch and prompt-cache discounts cannot stack.",
  },
  {
    id: "intelligent-routing",
    label: "Intelligent routing",
    shortTag: "Route simpler tasks",
    title: "Send routine prompts to a fast model and escalate complex ones",
    explanation:
      "When a single workload mixes easy and hard requests, a lightweight router handles routine traffic on a smaller model while keeping difficult queries on your primary model.",
    benefits:
      "Useful for customer support queues and mixed-complexity assistants where many questions follow familiar patterns.",
    limitations:
      "Adds routing logic and makes little difference when nearly every request is already complex or on a low-cost tier.",
    technicalDetails:
      "Uses an explicit, adjustable traffic split so routing never silently violates strict frontier quality requirements or double-counts savings alongside a full model replacement.",
  },
  {
    id: "committed-capacity",
    label: "Committed capacity",
    shortTag: "Volume discount (20%)",
    title: "Evaluate Meterline's 20% committed-use discount separately",
    explanation:
      "Teams with predictable monthly token volume can reduce list pricing through committed capacity. TokenTrim applies Meterline's illustrative 20% discount separately after technical optimisations are resolved.",
    benefits:
      "Valuable for steady, high-volume production systems that remain costly even after caching and model right-sizing.",
    limitations:
      "Poor fit for spiky experiments, unpredictable traffic, or low monthly spend that does not justify volume commitments.",
    technicalDetails:
      "Modeled transparently as a fictional 20% Meterline commercial assumption off remaining list expenditure and kept separate so technical savings are never inflated.",
  },
] as const;

export interface MethodologyPrinciple {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
}

export const METHODOLOGY_PRINCIPLES: readonly MethodologyPrinciple[] = [
  {
    id: "traceable-prices",
    number: "01",
    title: "Traceable prices",
    summary:
      "This preview uses illustrative rates ($2/1M input and $8/1M output) to demonstrate exact token math. Full provider pricing tables will link directly to official vendor pages with check dates.",
    details:
      "Every rate card is versioned so previously shared reports remain reproducible even when AI providers update per-token pricing or introduce new context tiers.",
  },
  {
    id: "quality-aware",
    number: "02",
    title: "Quality-aware recommendations",
    summary:
      "Recommendations respect task type and your selected quality requirements rather than blindly picking the lowest price.",
    details:
      "Model suitability compares documented capabilities and context windows by task category, clearly noting trade-offs because benchmarks guide eligibility without guaranteeing identical responses.",
  },
  {
    id: "transparent-math",
    number: "03",
    title: "Transparent calculations",
    summary:
      "Every expenditure figure uses deterministic scaled-integer arithmetic and shows the exact formula alongside the total.",
    details:
      "Financial totals never rely on AI text generation. Optional plain-English intake only structures workload fields for your manual review before calculations run.",
  },
  {
    id: "honest-savings",
    number: "04",
    title: "Honest savings estimates",
    summary:
      "Optimisation levers are evaluated sequentially without double-counting, and efficient stacks are reported plainly without inflated numbers.",
    details:
      "Baseline spend minus optimised spend always equals the sum of attributed savings, accounting for cache write costs, provider batch rules, and explicit Meterline commitment assumptions.",
  },
] as const;

export const FAQ_ITEMS: readonly AccordionItem[] = [
  {
    id: "data-stored",
    question: "Is my data stored?",
    answer:
      "In this preview, every input and calculation stays strictly inside your browser session with no server storage or database writes. When saved reports and sharing links are enabled, saving a report will remain an optional step after you inspect your results.",
  },
  {
    id: "accuracy",
    question: "How accurate is this?",
    answer:
      "All token volumes and dollar totals in the preview are computed deterministically from the exact formula shown in the breakdown using illustrative rates ($2 per million input tokens and $8 per million output tokens). Live provider-verified pricing tables are not yet connected in this preview.",
  },
  {
    id: "api-key",
    question: "Can I use TokenTrim without an API key?",
    answer:
      "Yes. TokenTrim never requires your OpenAI, Anthropic, or other provider API keys, and no login or signup is needed to test workloads or inspect cost breakdowns.",
  },
  {
    id: "quality-impact",
    question: "Will a cheaper model reduce output quality?",
    answer:
      "It can if your workload relies on nuanced reasoning, broad knowledge, or complex instruction following. TokenTrim scopes candidate models by task type and your chosen quality requirements, while reminding teams to spot-check real prompts before switching production traffic.",
  },
  {
    id: "caching-batch",
    question: "How are caching and batch savings calculated?",
    answer:
      "Prompt caching applies only to the repeated prefix above provider minimums while accounting for cache write costs and realistic hit rates. Batch pricing applies only to the deferrable traffic share after model selection so incompatible discounts are never double-counted.",
  },
  {
    id: "free-to-use",
    question: "Is TokenTrim free to use?",
    answer:
      "Yes. TokenTrim is a free diagnostic tool built for the fictional company Meterline. Teams with high monthly AI spend can optionally request a Meterline consultation after viewing their results.",
  },
  {
    id: "shared-report",
    question: "What information is included in a shared report?",
    answer:
      "Shared public report links will expose only allowlisted calculation details: model choices, request and token volumes, projected savings, assumptions, and pricing check dates. Email addresses, company names, and raw prompt text are always stripped.",
  },
] as const;

export const FINAL_CTA_COPY = {
  headline: "Make your next AI bill predictable.",
  subheadline:
    "Understand your workload, compare your options and make a more informed infrastructure decision.",
  primaryCta: "Find my savings",
  secondaryCta: "Try the demo",
} as const;
