"use client";

import { ChevronDown, RotateCcw } from "lucide-react";
import { useMemo, useState, type RefObject } from "react";
import { AccessibleSlider } from "@/components/ui/accessible-slider";
import { Button } from "@/components/ui/button";
import { ILLUSTRATIVE_WORKLOAD_EXAMPLE } from "@/data/samples/illustrative-workload";
import { calculateBaselineCost } from "@/domain/costing/baseline";
import { TokenFlow } from "@/features/landing/visuals/token-flow";
import { formatCompactTokens, formatInteger, formatUsd } from "@/lib/format";

interface CostExplorerProps {
  requestInputRef?: RefObject<HTMLInputElement | null>;
}

export function CostExplorer({ requestInputRef }: CostExplorerProps) {
  const [monthlyRequests, setMonthlyRequests] = useState<number>(
    ILLUSTRATIVE_WORKLOAD_EXAMPLE.monthlyRequests,
  );
  const [detailsExpanded, setDetailsExpanded] = useState(false);

  const breakdown = useMemo(
    () =>
      calculateBaselineCost({
        monthlyRequests,
        averageInputTokens: ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageInputTokens,
        averageOutputTokens: ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageOutputTokens,
        rates: ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates,
      }),
    [monthlyRequests],
  );

  const isDefault = monthlyRequests === ILLUSTRATIVE_WORKLOAD_EXAMPLE.monthlyRequests;

  return (
    <section
      id="explorer"
      aria-labelledby="explorer-title"
      className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-panel)]"
    >
      {/* Compact panel header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <h2 id="explorer-title" className="text-sm font-semibold text-[var(--foreground)]">
            {ILLUSTRATIVE_WORKLOAD_EXAMPLE.name}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background-subtle)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--secondary-accent)]">
            Illustrative rates
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={isDefault}
            onClick={() => setMonthlyRequests(ILLUSTRATIVE_WORKLOAD_EXAMPLE.monthlyRequests)}
            aria-label="Reset illustrative monthly requests to 100,000"
            className="h-7 px-2.5 text-xs"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </Button>
        </div>
      </div>

      {/* Main calculator controls & prominent monthly cost */}
      <div className="space-y-4 p-4 sm:p-5">
        <AccessibleSlider
          label="Monthly requests"
          value={monthlyRequests}
          min={ILLUSTRATIVE_WORKLOAD_EXAMPLE.sliderControls.minRequests}
          sliderMax={ILLUSTRATIVE_WORKLOAD_EXAMPLE.sliderControls.sliderMaxRequests}
          inputMax={ILLUSTRATIVE_WORKLOAD_EXAMPLE.sliderControls.inputMaxRequests}
          step={ILLUSTRATIVE_WORKLOAD_EXAMPLE.sliderControls.step}
          unitLabel="req/mo"
          helperText="Drag slider up to 500,000 or type any volume up to 10,000,000."
          inputRef={requestInputRef}
          onChange={setMonthlyRequests}
        />

        {/* Prominent primary monthly expenditure readout */}
        <div className="flex flex-col gap-1.5 border-y border-[var(--border)] py-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--foreground-secondary)]">
              Estimated monthly cost
            </p>
            <p
              className="mt-0.5 font-mono text-[11px] tabular-nums text-[var(--foreground-muted)]"
              title={`${formatInteger(breakdown.monthlyInputTokens)} input tokens + ${formatInteger(breakdown.monthlyOutputTokens)} output tokens`}
            >
              {formatCompactTokens(breakdown.monthlyInputTokens)} input ·{" "}
              {formatCompactTokens(breakdown.monthlyOutputTokens)} output tokens
            </p>
          </div>

          <div className="shrink-0 text-left sm:text-right" aria-live="polite" aria-atomic="true">
            <p
              data-testid="explorer-monthly-total"
              className="font-mono text-3xl font-semibold tracking-tight tabular-nums text-[var(--foreground)] transition-colors duration-[var(--duration-value)] sm:text-[36px]"
            >
              {formatUsd(breakdown.estimatedMonthlyTotalUsd)}
              <span className="ml-1 text-sm font-normal text-[var(--foreground-muted)]">/mo</span>
            </p>
            <p className="font-mono text-xs tabular-nums text-[var(--foreground-secondary)]">
              {formatUsd(breakdown.estimatedAnnualTotalUsd)} / yr at flat volume
            </p>
          </div>
        </div>

        {/* Signature TokenFlow visualisation */}
        <TokenFlow
          monthlyRequests={monthlyRequests}
          breakdown={breakdown}
          inputPricePerMillionUsd={ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.inputPricePerMillionUsd}
          outputPricePerMillionUsd={ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.outputPricePerMillionUsd}
        />

        {/* Secondary token counts & formula moved into expandable disclosure */}
        <div className="border-t border-[var(--border)] pt-2.5">
          <button
            type="button"
            aria-expanded={detailsExpanded}
            aria-controls="explorer-formula-panel"
            onClick={() => setDetailsExpanded((prev) => !prev)}
            className="flex w-full items-center justify-between gap-2 text-left text-xs font-medium text-[var(--foreground-secondary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <span>Inspect token breakdown &amp; calculation formula</span>
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 shrink-0 transition-transform duration-[var(--duration-normal)] ${
                detailsExpanded ? "rotate-180 text-[var(--accent)]" : ""
              }`}
            />
          </button>

          <div
            id="explorer-formula-panel"
            hidden={!detailsExpanded}
            className="mt-3 space-y-2.5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-3.5 text-xs text-[var(--foreground-secondary)]"
          >
            <dl className="grid grid-cols-2 gap-2 font-mono tabular-nums sm:grid-cols-4">
              <div>
                <dt className="text-[11px] text-[var(--foreground-muted)]">Input / req</dt>
                <dd className="text-[var(--foreground)]">
                  {formatInteger(ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageInputTokens)} tok
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[var(--foreground-muted)]">Output / req</dt>
                <dd className="text-[var(--foreground)]">
                  {formatInteger(ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageOutputTokens)} tok
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[var(--foreground-muted)]">Exact input</dt>
                <dd className="text-[var(--foreground)]">
                  {formatInteger(breakdown.monthlyInputTokens)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[var(--foreground-muted)]">Exact output</dt>
                <dd className="text-[var(--foreground)]">
                  {formatInteger(breakdown.monthlyOutputTokens)}
                </dd>
              </div>
            </dl>

            <div className="space-y-1 border-t border-[var(--border)] pt-2 font-mono text-[11px] tabular-nums">
              <p>
                Input: ({formatInteger(monthlyRequests)} ×{" "}
                {formatInteger(ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageInputTokens)}) / 1,000,000 × $
                {ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.inputPricePerMillionUsd} ={" "}
                <span className="text-[var(--foreground)]">
                  {formatUsd(breakdown.monthlyInputCostUsd)}
                </span>
              </p>
              <p>
                Output: ({formatInteger(monthlyRequests)} ×{" "}
                {formatInteger(ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageOutputTokens)}) / 1,000,000 × $
                {ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.outputPricePerMillionUsd} ={" "}
                <span className="text-[var(--foreground)]">
                  {formatUsd(breakdown.monthlyOutputCostUsd)}
                </span>
              </p>
            </div>

            <p className="text-[11px] leading-relaxed text-[var(--foreground-muted)]">
              This preview uses illustrative rates ($
              {ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.inputPricePerMillionUsd}/1M input, $
              {ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.outputPricePerMillionUsd}/1M output) not
              attributed to any live provider.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
