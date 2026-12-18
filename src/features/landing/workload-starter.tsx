"use client";

import { ChevronDown, RotateCcw } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ILLUSTRATIVE_WORKLOAD_EXAMPLE } from "@/data/samples/illustrative-workload";
import { calculateBaselineCost } from "@/domain/costing/baseline";
import {
  QUALITY_REQUIREMENTS,
  QUALITY_REQUIREMENT_LABELS,
  TASK_CATEGORIES,
  TASK_CATEGORY_LABELS,
  WORKLOAD_BOUNDS,
  validateWorkloadLine,
  type QualityRequirement,
  type TaskCategory,
} from "@/domain/workloads";
import { formatCompactTokens, formatInteger, formatPercent, formatUsd } from "@/lib/format";

interface StarterFormState {
  name: string;
  taskCategory: TaskCategory;
  qualityRequirement: QualityRequirement;
  monthlyRequests: string;
  averageInputTokens: string;
  averageOutputTokens: string;
}

const INITIAL_STARTER_STATE: StarterFormState = {
  name: ILLUSTRATIVE_WORKLOAD_EXAMPLE.name,
  taskCategory: ILLUSTRATIVE_WORKLOAD_EXAMPLE.taskCategory,
  qualityRequirement: ILLUSTRATIVE_WORKLOAD_EXAMPLE.qualityRequirement,
  monthlyRequests: String(ILLUSTRATIVE_WORKLOAD_EXAMPLE.monthlyRequests),
  averageInputTokens: String(ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageInputTokens),
  averageOutputTokens: String(ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageOutputTokens),
};

function parseWholeNumber(raw: string): number {
  const cleaned = raw.replace(/[,_\s]/g, "").trim();
  if (cleaned === "") {
    return Number.NaN;
  }
  return Number(cleaned);
}

function formatNumericText(raw: string): string {
  const cleaned = raw.replace(/[,_\s]/g, "").trim();
  if (!/^\d+$/.test(cleaned)) {
    return raw;
  }
  const num = Number(cleaned);
  return Number.isSafeInteger(num) ? formatInteger(num) : raw;
}

export function WorkloadStarter() {
  const baseId = useId();
  const [form, setForm] = useState<StarterFormState>(INITIAL_STARTER_STATE);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formulaOpen, setFormulaOpen] = useState(false);

  const validation = useMemo(
    () =>
      validateWorkloadLine({
        id: "starter-workload-1",
        name: form.name,
        provider: "openai",
        modelId: "illustrative-baseline",
        monthlyRequests: parseWholeNumber(form.monthlyRequests),
        averageInputTokens: parseWholeNumber(form.averageInputTokens),
        averageOutputTokens: parseWholeNumber(form.averageOutputTokens),
        taskCategory: form.taskCategory,
        qualityRequirement: form.qualityRequirement,
        repeatedPrefixPercent: 0,
        batchEligiblePercent: 0,
      }),
    [form],
  );

  const fieldErrors = useMemo(() => {
    const map: Record<string, string> = {};
    if (!validation.success) {
      for (const issue of validation.issues) {
        if (!map[issue.path]) {
          map[issue.path] = issue.message;
        }
      }
    }
    return map;
  }, [validation]);

  const breakdown = useMemo(() => {
    if (!validation.success) {
      return null;
    }
    return calculateBaselineCost({
      monthlyRequests: validation.data.monthlyRequests,
      averageInputTokens: validation.data.averageInputTokens,
      averageOutputTokens: validation.data.averageOutputTokens,
      rates: ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates,
    });
  }, [validation]);

  const costDriverInsight = useMemo(() => {
    if (!breakdown || !validation.success) {
      return null;
    }
    if (breakdown.estimatedMonthlyTotalUsd === 0) {
      return "With zero monthly requests or zero tokens per call, projected spending is $0.";
    }
    if (breakdown.inputCostSharePercent === breakdown.outputCostSharePercent) {
      return `Input and output tokens split your spending evenly (${formatUsd(breakdown.monthlyInputCostUsd)} each, 50% / 50%), even though input accounts for ${formatPercent(breakdown.inputTokenSharePercent)} of total token volume.`;
    }
    if (breakdown.outputCostSharePercent > breakdown.inputCostSharePercent) {
      return `Output tokens drive ${formatPercent(breakdown.outputCostSharePercent)} of your estimated cost (${formatUsd(breakdown.monthlyOutputCostUsd)}) while representing ${formatPercent(breakdown.outputTokenSharePercent)} of tokens.`;
    }
    return `Input tokens drive ${formatPercent(breakdown.inputCostSharePercent)} of your estimated cost (${formatUsd(breakdown.monthlyInputCostUsd)}), making repeated system prompt caching especially relevant.`;
  }, [breakdown, validation.success]);

  const getDisplayNumeric = (
    field: "monthlyRequests" | "averageInputTokens" | "averageOutputTokens",
  ) => (focusedField === field ? form[field] : formatNumericText(form[field]));

  const handleNumericFocus = (
    field: "monthlyRequests" | "averageInputTokens" | "averageOutputTokens",
  ) => {
    setFocusedField(field);
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].replace(/[,_\s]/g, ""),
    }));
  };

  const handleNumericBlur = () => {
    setFocusedField(null);
  };

  return (
    <section
      id="starter"
      aria-labelledby="starter-heading"
      className="border-b border-[var(--border)] py-14 sm:py-18"
    >
      <PageContainer>
        <SectionHeading
          id="starter-heading"
          eyebrow="USAGE CALCULATOR"
          title="Calculate your AI spending."
          description="Adjust request volume and prompt sizes to estimate monthly token spend with illustrative rates."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8">
          {/* Interactive validated form */}
          <form
            noValidate
            onSubmit={(event) => event.preventDefault()}
            className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div>
                <h3 className="text-base font-semibold text-[var(--foreground)]">
                  Workload details
                </h3>
                <p className="text-xs text-[var(--foreground-muted)]">
                  Values validate immediately as you edit
                </p>
              </div>
              <Button variant="secondary" size="sm" onClick={() => setForm(INITIAL_STARTER_STATE)}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Load sample values
              </Button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor={`${baseId}-name`}
                  className="block text-sm font-medium text-[var(--foreground)]"
                >
                  Workload name
                </label>
                <input
                  id={`${baseId}-name`}
                  type="text"
                  maxLength={WORKLOAD_BOUNDS.maxNameLength}
                  value={form.name}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? `${baseId}-name-error` : undefined}
                  onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  className="mt-1.5 h-10 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--background-subtle)] px-3 text-sm text-[var(--foreground)] focus:border-[var(--accent)]"
                />
                {fieldErrors.name && (
                  <p
                    id={`${baseId}-name-error`}
                    role="alert"
                    className="mt-1 text-xs text-[var(--destructive)]"
                  >
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-task`}
                  className="block text-sm font-medium text-[var(--foreground)]"
                >
                  Task type
                </label>
                <select
                  id={`${baseId}-task`}
                  value={form.taskCategory}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      taskCategory: event.target.value as TaskCategory,
                    }))
                  }
                  className="mt-1.5 h-10 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--background-subtle)] px-3 text-sm text-[var(--foreground)] focus:border-[var(--accent)]"
                >
                  {TASK_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {TASK_CATEGORY_LABELS[category]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-quality`}
                  className="block text-sm font-medium text-[var(--foreground)]"
                >
                  Quality requirements
                </label>
                <select
                  id={`${baseId}-quality`}
                  value={form.qualityRequirement}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      qualityRequirement: event.target.value as QualityRequirement,
                    }))
                  }
                  className="mt-1.5 h-10 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--background-subtle)] px-3 text-sm text-[var(--foreground)] focus:border-[var(--accent)]"
                >
                  {QUALITY_REQUIREMENTS.map((quality) => (
                    <option key={quality} value={quality}>
                      {QUALITY_REQUIREMENT_LABELS[quality]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor={`${baseId}-requests`}
                  className="block text-sm font-medium text-[var(--foreground)]"
                >
                  Monthly requests
                </label>
                <input
                  id={`${baseId}-requests`}
                  type="text"
                  inputMode="numeric"
                  value={getDisplayNumeric("monthlyRequests")}
                  aria-invalid={Boolean(fieldErrors.monthlyRequests)}
                  aria-describedby={
                    fieldErrors.monthlyRequests ? `${baseId}-requests-error` : undefined
                  }
                  onFocus={() => handleNumericFocus("monthlyRequests")}
                  onBlur={handleNumericBlur}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      monthlyRequests: event.target.value.replace(/[,_\s]/g, ""),
                    }))
                  }
                  className="mt-1.5 h-10 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--background-subtle)] px-3 font-mono text-sm tabular-nums text-[var(--foreground)] focus:border-[var(--accent)]"
                />
                {fieldErrors.monthlyRequests && (
                  <p
                    id={`${baseId}-requests-error`}
                    role="alert"
                    className="mt-1 text-xs text-[var(--destructive)]"
                  >
                    {fieldErrors.monthlyRequests}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-input-tokens`}
                  className="block text-sm font-medium text-[var(--foreground)]"
                >
                  Average input tokens per request
                </label>
                <input
                  id={`${baseId}-input-tokens`}
                  type="text"
                  inputMode="numeric"
                  value={getDisplayNumeric("averageInputTokens")}
                  aria-invalid={Boolean(fieldErrors.averageInputTokens)}
                  aria-describedby={
                    fieldErrors.averageInputTokens ? `${baseId}-input-error` : undefined
                  }
                  onFocus={() => handleNumericFocus("averageInputTokens")}
                  onBlur={handleNumericBlur}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      averageInputTokens: event.target.value.replace(/[,_\s]/g, ""),
                    }))
                  }
                  className="mt-1.5 h-10 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--background-subtle)] px-3 font-mono text-sm tabular-nums text-[var(--foreground)] focus:border-[var(--accent)]"
                />
                {fieldErrors.averageInputTokens && (
                  <p
                    id={`${baseId}-input-error`}
                    role="alert"
                    className="mt-1 text-xs text-[var(--destructive)]"
                  >
                    {fieldErrors.averageInputTokens}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-output-tokens`}
                  className="block text-sm font-medium text-[var(--foreground)]"
                >
                  Average output tokens per request
                </label>
                <input
                  id={`${baseId}-output-tokens`}
                  type="text"
                  inputMode="numeric"
                  value={getDisplayNumeric("averageOutputTokens")}
                  aria-invalid={Boolean(fieldErrors.averageOutputTokens)}
                  aria-describedby={
                    fieldErrors.averageOutputTokens ? `${baseId}-output-error` : undefined
                  }
                  onFocus={() => handleNumericFocus("averageOutputTokens")}
                  onBlur={handleNumericBlur}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      averageOutputTokens: event.target.value.replace(/[,_\s]/g, ""),
                    }))
                  }
                  className="mt-1.5 h-10 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--background-subtle)] px-3 font-mono text-sm tabular-nums text-[var(--foreground)] focus:border-[var(--accent)]"
                />
                {fieldErrors.averageOutputTokens && (
                  <p
                    id={`${baseId}-output-error`}
                    role="alert"
                    className="mt-1 text-xs text-[var(--destructive)]"
                  >
                    {fieldErrors.averageOutputTokens}
                  </p>
                )}
              </div>
            </div>
          </form>

          {/* Calculated spend & useful calculation insight */}
          <div className="flex flex-col justify-between rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--foreground-muted)]">
                  Estimated monthly cost
                </span>
                <span className="font-mono text-xs text-[var(--secondary-accent)]">
                  ${ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.inputPricePerMillionUsd} in / $
                  {ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.outputPricePerMillionUsd} out per 1M
                </span>
              </div>

              {breakdown && validation.success ? (
                <div className="mt-5 space-y-5" aria-live="polite">
                  <div>
                    <p
                      data-testid="starter-monthly-total"
                      className="font-mono text-4xl font-semibold tracking-tight tabular-nums text-[var(--foreground)]"
                    >
                      {formatUsd(breakdown.estimatedMonthlyTotalUsd)}
                      <span className="ml-1.5 text-sm font-normal text-[var(--foreground-muted)]">
                        /mo
                      </span>
                    </p>
                    <p className="mt-1 font-mono text-xs tabular-nums text-[var(--foreground-secondary)]">
                      {formatUsd(breakdown.estimatedAnnualTotalUsd)} / year at steady volume
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4 text-xs">
                    <div>
                      <dt className="text-[var(--foreground-muted)]">Input volume</dt>
                      <dd
                        className="mt-1 font-mono text-sm font-semibold tabular-nums text-[var(--foreground)]"
                        title={`${formatInteger(breakdown.monthlyInputTokens)} input tokens`}
                      >
                        {formatCompactTokens(breakdown.monthlyInputTokens)} tok
                      </dd>
                      <dd className="font-mono text-xs tabular-nums text-[var(--secondary-accent)]">
                        {formatUsd(breakdown.monthlyInputCostUsd)} (
                        {formatPercent(breakdown.inputCostSharePercent)} cost)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[var(--foreground-muted)]">Output volume</dt>
                      <dd
                        className="mt-1 font-mono text-sm font-semibold tabular-nums text-[var(--foreground)]"
                        title={`${formatInteger(breakdown.monthlyOutputTokens)} output tokens`}
                      >
                        {formatCompactTokens(breakdown.monthlyOutputTokens)} tok
                      </dd>
                      <dd className="font-mono text-xs tabular-nums text-[var(--accent)]">
                        {formatUsd(breakdown.monthlyOutputCostUsd)} (
                        {formatPercent(breakdown.outputCostSharePercent)} cost)
                      </dd>
                    </div>
                  </dl>

                  {costDriverInsight && (
                    <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-4">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--accent)]">
                        Cost driver insight
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--foreground-secondary)]">
                        {costDriverInsight}
                      </p>

                      <button
                        type="button"
                        aria-expanded={formulaOpen}
                        aria-controls={`${baseId}-starter-formula`}
                        onClick={() => setFormulaOpen((prev) => !prev)}
                        className="mt-3 flex w-full items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 text-left text-xs font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--foreground)] cursor-pointer"
                      >
                        <span>Inspect exact calculation</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-[var(--duration-normal)] ${
                            formulaOpen ? "rotate-180 text-[var(--accent)]" : ""
                          }`}
                        />
                      </button>

                      <div
                        id={`${baseId}-starter-formula`}
                        hidden={!formulaOpen}
                        className="mt-2.5 space-y-1 font-mono text-[11px] tabular-nums text-[var(--foreground-muted)]"
                      >
                        <p>
                          Input: {formatInteger(breakdown.monthlyInputTokens)} / 1,000,000 × $
                          {ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.inputPricePerMillionUsd} ={" "}
                          <span className="text-[var(--foreground)]">
                            {formatUsd(breakdown.monthlyInputCostUsd)}
                          </span>
                        </p>
                        <p>
                          Output: {formatInteger(breakdown.monthlyOutputTokens)} / 1,000,000 × $
                          {ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.outputPricePerMillionUsd} ={" "}
                          <span className="text-[var(--foreground)]">
                            {formatUsd(breakdown.monthlyOutputCostUsd)}
                          </span>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-6 rounded-[var(--radius-md)] border border-[var(--destructive)]/40 bg-[var(--background-subtle)] p-4">
                  <p className="text-sm font-medium text-[var(--destructive)]">
                    Enter valid whole numbers within documented limits to compute monthly cost.
                  </p>
                </div>
              )}
            </div>

            <p className="mt-5 border-t border-[var(--border)] pt-3 text-xs text-[var(--foreground-muted)]">
              This preview uses illustrative rates ($
              {ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.inputPricePerMillionUsd}/1M input, $
              {ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.outputPricePerMillionUsd}/1M output).
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
