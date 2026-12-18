"use client";

import { useState } from "react";
import type { BaselineCostBreakdown } from "@/domain/costing/baseline";
import { formatCompactTokens, formatInteger, formatPercent, formatUsd } from "@/lib/format";

export type TokenFlowMode = "cost" | "tokens";

interface TokenFlowProps {
  monthlyRequests: number;
  breakdown: BaselineCostBreakdown;
  inputPricePerMillionUsd: number;
  outputPricePerMillionUsd: number;
}

const CALIBRATION_TICKS = [0, 25, 50, 75, 100] as const;

export function TokenFlow({
  monthlyRequests,
  breakdown,
  inputPricePerMillionUsd,
  outputPricePerMillionUsd,
}: TokenFlowProps) {
  const [mode, setMode] = useState<TokenFlowMode>("cost");

  const isCostMode = mode === "cost";
  const hasVolume =
    monthlyRequests > 0 &&
    (isCostMode ? breakdown.estimatedMonthlyTotalUsd > 0 : breakdown.monthlyTotalTokens > 0);

  const inputPercent = isCostMode
    ? breakdown.inputCostSharePercent
    : breakdown.inputTokenSharePercent;
  const outputPercent = isCostMode
    ? breakdown.outputCostSharePercent
    : breakdown.outputTokenSharePercent;

  const inputPrimaryValue = isCostMode
    ? formatUsd(breakdown.monthlyInputCostUsd)
    : `${formatCompactTokens(breakdown.monthlyInputTokens)} tok`;
  const outputPrimaryValue = isCostMode
    ? formatUsd(breakdown.monthlyOutputCostUsd)
    : `${formatCompactTokens(breakdown.monthlyOutputTokens)} tok`;

  const inputSecondaryMeta = isCostMode
    ? `${formatCompactTokens(breakdown.monthlyInputTokens)} tokens · $${inputPricePerMillionUsd}/1M`
    : `${formatInteger(breakdown.monthlyInputTokens)} exact · ${formatUsd(breakdown.monthlyInputCostUsd)}`;
  const outputSecondaryMeta = isCostMode
    ? `${formatCompactTokens(breakdown.monthlyOutputTokens)} tokens · $${outputPricePerMillionUsd}/1M`
    : `${formatInteger(breakdown.monthlyOutputTokens)} exact · ${formatUsd(breakdown.monthlyOutputCostUsd)}`;

  const totalLabel = isCostMode
    ? `${formatUsd(breakdown.estimatedMonthlyTotalUsd)}/mo`
    : `${formatCompactTokens(breakdown.monthlyTotalTokens)} tokens`;

  // Curved SVG ribbon stroke widths proportional to share when active (6px–18px)
  const inputStrokeWidth = hasVolume ? Math.max(4, Math.round((inputPercent / 100) * 18)) : 2;
  const outputStrokeWidth = hasVolume ? Math.max(4, Math.round((outputPercent / 100) * 18)) : 2;

  const barTrackStart = 12;
  const barTrackWidth = 356;
  const inputBarWidth = hasVolume ? Math.max((inputPercent / 100) * barTrackWidth, 0) : 0;
  const outputBarWidth = hasVolume ? Math.max(barTrackWidth - inputBarWidth, 0) : 0;

  const accessibleSummary = hasVolume
    ? isCostMode
      ? `Cost distribution across ${formatInteger(monthlyRequests)} monthly requests: Input accounts for ${formatUsd(breakdown.monthlyInputCostUsd)} (${formatPercent(inputPercent)}) and output accounts for ${formatUsd(breakdown.monthlyOutputCostUsd)} (${formatPercent(outputPercent)}) of the ${formatUsd(breakdown.estimatedMonthlyTotalUsd)} monthly total.`
      : `Token distribution across ${formatInteger(monthlyRequests)} monthly requests: Input accounts for ${formatCompactTokens(breakdown.monthlyInputTokens)} tokens (${formatPercent(inputPercent)}) and output accounts for ${formatCompactTokens(breakdown.monthlyOutputTokens)} tokens (${formatPercent(outputPercent)}) of ${formatCompactTokens(breakdown.monthlyTotalTokens)} total tokens.`
    : `Zero monthly requests produce ${isCostMode ? "$0 monthly cost" : "0 monthly tokens"} (0% input, 0% output).`;

  return (
    <div className="space-y-3">
      {/* Mode segmented control */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--foreground-muted)]">
          {isCostMode ? "Cost flow" : "Token flow"}
        </span>

        <div
          role="group"
          aria-label="Distribution view"
          className="inline-flex rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background-subtle)] p-0.5"
        >
          <button
            type="button"
            aria-pressed={isCostMode}
            onClick={() => setMode("cost")}
            className={`rounded-[4px] px-2.5 py-1 text-xs font-medium transition-colors duration-[var(--duration-fast)] cursor-pointer ${
              isCostMode
                ? "bg-[var(--surface-interactive)] text-[var(--foreground)] shadow-xs"
                : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
            }`}
          >
            Cost distribution
          </button>
          <button
            type="button"
            aria-pressed={!isCostMode}
            onClick={() => setMode("tokens")}
            className={`rounded-[4px] px-2.5 py-1 text-xs font-medium transition-colors duration-[var(--duration-fast)] cursor-pointer ${
              !isCostMode
                ? "bg-[var(--surface-interactive)] text-[var(--foreground)] shadow-xs"
                : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
            }`}
          >
            Token distribution
          </button>
        </div>
      </div>

      {/* Interactive curved flow SVG connecting Requests -> Input & Output -> Total */}
      <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-3">
        <svg
          viewBox="0 0 380 124"
          role="img"
          aria-label={accessibleSummary}
          className="h-auto w-full"
        >
          <title>
            {isCostMode
              ? "Input and output monthly cost distribution"
              : "Input and output monthly token distribution"}
          </title>
          <desc>{accessibleSummary}</desc>

          {/* Left source node: Monthly requests */}
          <rect
            x="4"
            y="24"
            width="92"
            height="44"
            rx="6"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="50"
            y="41"
            textAnchor="middle"
            fill="var(--foreground-muted)"
            fontSize="9"
            fontFamily="var(--font-geist-mono), monospace"
          >
            REQUESTS
          </text>
          <text
            x="50"
            y="57"
            textAnchor="middle"
            fill="var(--foreground)"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="var(--font-geist-mono), monospace"
          >
            {monthlyRequests >= 1_000_000
              ? formatCompactTokens(monthlyRequests)
              : formatInteger(monthlyRequests)}
          </text>

          {/* Curved input flow ribbon */}
          <path
            d="M96 40 C134 40, 140 22, 180 22"
            fill="none"
            stroke={hasVolume ? "var(--secondary-accent)" : "var(--border-strong)"}
            strokeWidth={inputStrokeWidth}
            strokeOpacity={hasVolume ? 0.72 : 0.5}
            strokeDasharray={hasVolume ? undefined : "4 4"}
            strokeLinecap="round"
            className="transition-all duration-[var(--duration-value)] ease-[var(--ease-standard)]"
          />

          {/* Curved output flow ribbon */}
          <path
            d="M96 52 C134 52, 140 70, 180 70"
            fill="none"
            stroke={hasVolume ? "var(--accent)" : "var(--border-strong)"}
            strokeWidth={outputStrokeWidth}
            strokeOpacity={hasVolume ? 0.8 : 0.5}
            strokeDasharray={hasVolume ? undefined : "4 4"}
            strokeLinecap="round"
            className="transition-all duration-[var(--duration-value)] ease-[var(--ease-standard)]"
          />

          {/* Top target lane: Input */}
          <rect
            x="180"
            y="6"
            width="196"
            height="32"
            rx="6"
            fill="var(--surface)"
            stroke="var(--secondary-accent)"
            strokeOpacity="0.55"
          />
          <text x="190" y="25" fill="var(--foreground)" fontSize="11" fontWeight="600">
            {isCostMode ? "Input cost" : "Input tokens"}
          </text>
          <text
            x="366"
            y="25"
            textAnchor="end"
            fill="var(--secondary-accent)"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-geist-mono), monospace"
          >
            {inputPrimaryValue} ({formatPercent(inputPercent)})
          </text>

          {/* Bottom target lane: Output */}
          <rect
            x="180"
            y="54"
            width="196"
            height="32"
            rx="6"
            fill="var(--surface)"
            stroke="var(--accent)"
            strokeOpacity="0.6"
          />
          <text x="190" y="73" fill="var(--foreground)" fontSize="11" fontWeight="600">
            {isCostMode ? "Output cost" : "Output tokens"}
          </text>
          <text
            x="366"
            y="73"
            textAnchor="end"
            fill="var(--accent)"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-geist-mono), monospace"
          >
            {outputPrimaryValue} ({formatPercent(outputPercent)})
          </text>

          {/* Calibrated proportional split bar */}
          {CALIBRATION_TICKS.map((tick) => {
            const x = barTrackStart + (tick / 100) * barTrackWidth;
            return (
              <line
                key={tick}
                x1={x}
                y1="98"
                x2={x}
                y2="102"
                stroke="var(--border-strong)"
                strokeWidth="1"
              />
            );
          })}

          <rect
            x={barTrackStart}
            y="104"
            width={barTrackWidth}
            height="14"
            rx="4"
            fill="var(--surface)"
            stroke="var(--border)"
          />

          {hasVolume && (
            <>
              <rect
                x={barTrackStart}
                y="104"
                width={inputBarWidth}
                height="14"
                rx={outputBarWidth === 0 ? 4 : 3}
                fill="var(--secondary-accent)"
                className="transition-all duration-[var(--duration-value)] ease-[var(--ease-standard)]"
              />
              <rect
                x={barTrackStart + inputBarWidth}
                y="104"
                width={outputBarWidth}
                height="14"
                rx={inputBarWidth === 0 ? 4 : 3}
                fill="var(--accent)"
                className="transition-all duration-[var(--duration-value)] ease-[var(--ease-standard)]"
              />
            </>
          )}
        </svg>

        {/* Accessible HTML legend matching the active measurement mode */}
        <div className="mt-2 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-2.5 text-xs sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <span
              aria-hidden="true"
              className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[var(--secondary-accent)]"
            />
            <div className="min-w-0">
              <p className="font-medium text-[var(--foreground)]">
                {isCostMode ? "Input cost:" : "Input tokens:"}{" "}
                <span className="font-mono tabular-nums" data-testid="token-flow-input-share">
                  {formatPercent(inputPercent)}
                </span>
              </p>
              <p className="font-mono text-[11px] tabular-nums text-[var(--foreground-muted)]">
                {inputSecondaryMeta}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <span
              aria-hidden="true"
              className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[var(--accent)]"
            />
            <div className="min-w-0">
              <p className="font-medium text-[var(--foreground)]">
                {isCostMode ? "Output cost:" : "Output tokens:"}{" "}
                <span className="font-mono tabular-nums" data-testid="token-flow-output-share">
                  {formatPercent(outputPercent)}
                </span>
              </p>
              <p className="font-mono text-[11px] tabular-nums text-[var(--foreground-muted)]">
                {outputSecondaryMeta}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-2 font-mono text-[11px] text-[var(--foreground-muted)]">
          <span>{isCostMode ? "Share of monthly cost" : "Share of monthly tokens"}</span>
          <span className="tabular-nums text-[var(--foreground-secondary)]">
            Total: {totalLabel}
          </span>
        </p>
      </div>
    </div>
  );
}
