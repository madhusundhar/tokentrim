/**
 * Canonical provider identifiers required by the TokenTrim specification.
 * Hosted open-weight coverage is represented via explicit providers (Groq, Together)
 * so every price in Phase 3 can trace back to a published provider pricing page.
 */
export const SUPPORTED_PROVIDERS = [
  "openai",
  "anthropic",
  "google",
  "mistral",
  "deepseek",
  "groq",
  "together",
] as const;

export const PROVIDER_LABELS: Record<(typeof SUPPORTED_PROVIDERS)[number], string> = {
  openai: "OpenAI",
  anthropic: "Anthropic",
  google: "Google (Gemini)",
  mistral: "Mistral",
  deepseek: "DeepSeek",
  groq: "Groq (Hosted Open-Weight)",
  together: "Together AI (Hosted Open-Weight)",
};

export const TASK_CATEGORIES = [
  "chat",
  "classification_extraction",
  "summarisation",
  "code_generation",
  "rag_qa",
  "agentic_multi_step",
] as const;

export const TASK_CATEGORY_LABELS: Record<(typeof TASK_CATEGORIES)[number], string> = {
  chat: "Chat",
  classification_extraction: "Classification & Extraction",
  summarisation: "Summarisation",
  code_generation: "Code Generation",
  rag_qa: "RAG & Q&A",
  agentic_multi_step: "Agentic & Multi-step",
};

export const QUALITY_REQUIREMENTS = [
  "must_stay_frontier",
  "good_enough",
  "cheapest_that_works",
] as const;

export const QUALITY_REQUIREMENT_LABELS: Record<(typeof QUALITY_REQUIREMENTS)[number], string> = {
  must_stay_frontier: "Must stay frontier",
  good_enough: "Good enough is fine",
  cheapest_that_works: "Cheapest that works",
};

export const FIELD_PROVENANCE_VALUES = [
  "user_provided",
  "ai_inferred",
  "defaulted",
  "missing",
  "user_corrected",
] as const;

/**
 * Explicit numerical bounds prevent floating-point overflow during token
 * multiplication and protect server endpoints from extreme payload values.
 * Max monthly requests * max input tokens = 1e9 * 2e6 = 2e15 < Number.MAX_SAFE_INTEGER.
 */
export const WORKLOAD_BOUNDS = {
  maxIdLength: 64,
  maxNameLength: 120,
  maxModelIdLength: 100,
  minMonthlyRequests: 0,
  maxMonthlyRequests: 1_000_000_000,
  minAverageTokens: 0,
  maxAverageInputTokens: 2_000_000,
  maxAverageOutputTokens: 200_000,
  minPercent: 0,
  maxPercent: 100,
  minWorkloadLines: 1,
  maxWorkloadLines: 25,
} as const;
