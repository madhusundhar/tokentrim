/**
 * Presentation-layer numeric and USD currency formatting helpers.
 * Monetary calculations remain purely numeric inside src/domain/.
 */

export function formatUsd(amountUsd: number): string {
  const safeAmount = Number.isFinite(amountUsd) ? amountUsd : 0;
  const hasFractionalCents = Math.abs(safeAmount - Math.round(safeAmount)) >= 0.005;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: hasFractionalCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(safeAmount);
}

export function formatInteger(value: number): string {
  const safeValue = Number.isFinite(value) ? Math.round(value) : 0;
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(safeValue);
}

export function formatCompactTokens(tokens: number): string {
  const safeTokens = Number.isFinite(tokens) ? Math.max(0, tokens) : 0;
  if (safeTokens >= 1_000_000_000) {
    const billions = safeTokens / 1_000_000_000;
    return `${Number(billions.toFixed(2))}B`;
  }
  if (safeTokens >= 1_000_000) {
    const millions = safeTokens / 1_000_000;
    return `${Number(millions.toFixed(1))}M`;
  }
  if (safeTokens >= 1_000) {
    const thousands = safeTokens / 1_000;
    return `${Number(thousands.toFixed(1))}K`;
  }
  return formatInteger(safeTokens);
}

export function formatPercent(percent: number): string {
  const safePercent = Number.isFinite(percent) ? percent : 0;
  const rounded = Math.round(safePercent * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1)}%`;
}
