import { WORKLOAD_BOUNDS } from "@/domain/workloads";

const MICRO_USD_PER_USD = 1_000_000;
const TOKENS_PER_MILLION = BigInt(1_000_000);
const ZERO_BIG = BigInt(0);
const TWO_BIG = BigInt(2);
const TWELVE_BIG = BigInt(12);
const THOUSAND_BIG = BigInt(1_000);
const MAX_RATE_PER_MILLION_USD = 10_000;

export interface TokenRateCard {
  inputPricePerMillionUsd: number;
  outputPricePerMillionUsd: number;
  currency: "USD";
  isIllustrative: boolean;
  rateLabel: string;
}

export interface BaselineCostInput {
  monthlyRequests: number;
  averageInputTokens: number;
  averageOutputTokens: number;
  rates: TokenRateCard;
}

export interface BaselineCostBreakdown {
  monthlyInputTokens: number;
  monthlyOutputTokens: number;
  monthlyTotalTokens: number;
  monthlyInputCostMicroUsd: number;
  monthlyOutputCostMicroUsd: number;
  estimatedMonthlyTotalMicroUsd: number;
  monthlyInputCostUsd: number;
  monthlyOutputCostUsd: number;
  estimatedMonthlyTotalUsd: number;
  estimatedAnnualTotalUsd: number;
  inputCostSharePercent: number;
  outputCostSharePercent: number;
  inputTokenSharePercent: number;
  outputTokenSharePercent: number;
}

function assertBoundedInteger(value: number, label: string, min: number, max: number): void {
  if (!Number.isFinite(value) || !Number.isInteger(value) || value < min || value > max) {
    throw new RangeError(`${label} must be an integer between ${min} and ${max}.`);
  }
}

function assertBoundedRate(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0 || value > MAX_RATE_PER_MILLION_USD) {
    throw new RangeError(
      `${label} must be a finite number between 0 and ${MAX_RATE_PER_MILLION_USD}.`,
    );
  }
}

/**
 * Rounded integer division for positive BigInt quantities so fractional
 * micro-dollars never introduce IEEE-754 drift.
 */
function divideRoundHalfUp(numerator: bigint, denominator: bigint): bigint {
  return (numerator + denominator / TWO_BIG) / denominator;
}

/**
 * Computes clean 0.1%-precision proportional percentages from two positive
 * BigInt magnitudes without division-by-zero or summing drift.
 */
function computeSharePercents(
  partA: bigint,
  total: bigint,
): { firstPercent: number; secondPercent: number } {
  if (total <= ZERO_BIG) {
    return { firstPercent: 0, secondPercent: 0 };
  }
  const firstTenths = Number(divideRoundHalfUp(partA * THOUSAND_BIG, total));
  const clampedFirstTenths = Math.min(Math.max(firstTenths, 0), 1000);
  const secondTenths = 1000 - clampedFirstTenths;
  return {
    firstPercent: clampedFirstTenths / 10,
    secondPercent: secondTenths / 10,
  };
}

/**
 * Pure deterministic baseline cost calculation using scaled integer (micro-USD)
 * arithmetic. Exposes both cost share and token share percentages so UI visuals
 * never confuse token proportions with expenditure proportions.
 */
export function calculateBaselineCost(input: BaselineCostInput): BaselineCostBreakdown {
  assertBoundedInteger(
    input.monthlyRequests,
    "monthlyRequests",
    WORKLOAD_BOUNDS.minMonthlyRequests,
    WORKLOAD_BOUNDS.maxMonthlyRequests,
  );
  assertBoundedInteger(
    input.averageInputTokens,
    "averageInputTokens",
    WORKLOAD_BOUNDS.minAverageTokens,
    WORKLOAD_BOUNDS.maxAverageInputTokens,
  );
  assertBoundedInteger(
    input.averageOutputTokens,
    "averageOutputTokens",
    WORKLOAD_BOUNDS.minAverageTokens,
    WORKLOAD_BOUNDS.maxAverageOutputTokens,
  );
  assertBoundedRate(input.rates.inputPricePerMillionUsd, "inputPricePerMillionUsd");
  assertBoundedRate(input.rates.outputPricePerMillionUsd, "outputPricePerMillionUsd");

  const monthlyInputTokensBig = BigInt(input.monthlyRequests) * BigInt(input.averageInputTokens);
  const monthlyOutputTokensBig = BigInt(input.monthlyRequests) * BigInt(input.averageOutputTokens);
  const monthlyTotalTokensBig = monthlyInputTokensBig + monthlyOutputTokensBig;

  const inputRateMicroUsd = BigInt(
    Math.round(input.rates.inputPricePerMillionUsd * MICRO_USD_PER_USD),
  );
  const outputRateMicroUsd = BigInt(
    Math.round(input.rates.outputPricePerMillionUsd * MICRO_USD_PER_USD),
  );

  const monthlyInputCostMicroBig = divideRoundHalfUp(
    monthlyInputTokensBig * inputRateMicroUsd,
    TOKENS_PER_MILLION,
  );
  const monthlyOutputCostMicroBig = divideRoundHalfUp(
    monthlyOutputTokensBig * outputRateMicroUsd,
    TOKENS_PER_MILLION,
  );
  const totalCostMicroBig = monthlyInputCostMicroBig + monthlyOutputCostMicroBig;

  const monthlyInputCostMicroUsd = Number(monthlyInputCostMicroBig);
  const monthlyOutputCostMicroUsd = Number(monthlyOutputCostMicroBig);
  const estimatedMonthlyTotalMicroUsd = Number(totalCostMicroBig);

  const monthlyInputCostUsd = monthlyInputCostMicroUsd / MICRO_USD_PER_USD;
  const monthlyOutputCostUsd = monthlyOutputCostMicroUsd / MICRO_USD_PER_USD;
  const estimatedMonthlyTotalUsd = estimatedMonthlyTotalMicroUsd / MICRO_USD_PER_USD;
  const estimatedAnnualTotalUsd = Number(totalCostMicroBig * TWELVE_BIG) / MICRO_USD_PER_USD;

  const costShares = computeSharePercents(monthlyInputCostMicroBig, totalCostMicroBig);
  const tokenShares = computeSharePercents(monthlyInputTokensBig, monthlyTotalTokensBig);

  return {
    monthlyInputTokens: Number(monthlyInputTokensBig),
    monthlyOutputTokens: Number(monthlyOutputTokensBig),
    monthlyTotalTokens: Number(monthlyTotalTokensBig),
    monthlyInputCostMicroUsd,
    monthlyOutputCostMicroUsd,
    estimatedMonthlyTotalMicroUsd,
    monthlyInputCostUsd,
    monthlyOutputCostUsd,
    estimatedMonthlyTotalUsd,
    estimatedAnnualTotalUsd,
    inputCostSharePercent: costShares.firstPercent,
    outputCostSharePercent: costShares.secondPercent,
    inputTokenSharePercent: tokenShares.firstPercent,
    outputTokenSharePercent: tokenShares.secondPercent,
  };
}
