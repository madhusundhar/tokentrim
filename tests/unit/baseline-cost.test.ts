import { describe, expect, it } from "vitest";
import { ILLUSTRATIVE_WORKLOAD_EXAMPLE } from "@/data/samples/illustrative-workload";
import { calculateBaselineCost } from "@/domain/costing/baseline";
import { formatCompactTokens, formatInteger, formatPercent, formatUsd } from "@/lib/format";

describe("calculateBaselineCost", () => {
  it("reproduces the $480 baseline, 50/50 cost share, and 80/20 token share", () => {
    const result = calculateBaselineCost({
      monthlyRequests: ILLUSTRATIVE_WORKLOAD_EXAMPLE.monthlyRequests,
      averageInputTokens: ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageInputTokens,
      averageOutputTokens: ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageOutputTokens,
      rates: ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates,
    });

    expect(result.monthlyInputTokens).toBe(120_000_000);
    expect(result.monthlyOutputTokens).toBe(30_000_000);
    expect(result.monthlyTotalTokens).toBe(150_000_000);
    expect(result.monthlyInputCostUsd).toBe(240);
    expect(result.monthlyOutputCostUsd).toBe(240);
    expect(result.estimatedMonthlyTotalUsd).toBe(480);
    expect(result.estimatedAnnualTotalUsd).toBe(5_760);
    expect(result.inputCostSharePercent).toBe(50);
    expect(result.outputCostSharePercent).toBe(50);
    expect(result.inputTokenSharePercent).toBe(80);
    expect(result.outputTokenSharePercent).toBe(20);
  });

  it("scales linearly to $960/month when monthly requests double to 200,000", () => {
    const result = calculateBaselineCost({
      monthlyRequests: 200_000,
      averageInputTokens: ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageInputTokens,
      averageOutputTokens: ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageOutputTokens,
      rates: ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates,
    });

    expect(result.monthlyInputTokens).toBe(240_000_000);
    expect(result.monthlyOutputTokens).toBe(60_000_000);
    expect(result.monthlyInputCostUsd).toBe(480);
    expect(result.monthlyOutputCostUsd).toBe(480);
    expect(result.estimatedMonthlyTotalUsd).toBe(960);
    expect(result.estimatedAnnualTotalUsd).toBe(11_520);
    expect(result.inputCostSharePercent).toBe(50);
    expect(result.outputCostSharePercent).toBe(50);
    expect(result.inputTokenSharePercent).toBe(80);
    expect(result.outputTokenSharePercent).toBe(20);
  });

  it("returns zero expenditure and 0% cost and token shares for zero monthly requests", () => {
    const result = calculateBaselineCost({
      monthlyRequests: 0,
      averageInputTokens: 1_200,
      averageOutputTokens: 300,
      rates: ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates,
    });

    expect(result.monthlyInputTokens).toBe(0);
    expect(result.monthlyOutputTokens).toBe(0);
    expect(result.monthlyInputCostUsd).toBe(0);
    expect(result.monthlyOutputCostUsd).toBe(0);
    expect(result.estimatedMonthlyTotalUsd).toBe(0);
    expect(result.estimatedAnnualTotalUsd).toBe(0);
    expect(result.inputCostSharePercent).toBe(0);
    expect(result.outputCostSharePercent).toBe(0);
    expect(result.inputTokenSharePercent).toBe(0);
    expect(result.outputTokenSharePercent).toBe(0);
  });

  it("avoids floating-point drift on fractional prices and asymmetric workloads", () => {
    const result = calculateBaselineCost({
      monthlyRequests: 333_333,
      averageInputTokens: 750,
      averageOutputTokens: 125,
      rates: {
        inputPricePerMillionUsd: 0.15,
        outputPricePerMillionUsd: 0.6,
        currency: "USD",
        isIllustrative: true,
        rateLabel: "Test fractional rate",
      },
    });

    expect(result.estimatedMonthlyTotalMicroUsd).toBe(
      result.monthlyInputCostMicroUsd + result.monthlyOutputCostMicroUsd,
    );
    expect(result.inputCostSharePercent + result.outputCostSharePercent).toBeCloseTo(100, 1);
    expect(result.inputTokenSharePercent + result.outputTokenSharePercent).toBeCloseTo(100, 1);
  });

  it("rejects negative values, fractional token counts, and non-finite rates", () => {
    expect(() =>
      calculateBaselineCost({
        monthlyRequests: -1,
        averageInputTokens: 1_200,
        averageOutputTokens: 300,
        rates: ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates,
      }),
    ).toThrow(RangeError);

    expect(() =>
      calculateBaselineCost({
        monthlyRequests: 100,
        averageInputTokens: 12.5,
        averageOutputTokens: 300,
        rates: ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates,
      }),
    ).toThrow(RangeError);

    expect(() =>
      calculateBaselineCost({
        monthlyRequests: 100,
        averageInputTokens: 1_200,
        averageOutputTokens: 300,
        rates: {
          ...ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates,
          inputPricePerMillionUsd: Number.NaN,
        },
      }),
    ).toThrow(RangeError);
  });
});

describe("presentation formatting helpers", () => {
  it("formats thousands separators, compact token units, USD totals, and percentages", () => {
    expect(formatInteger(100_000)).toBe("100,000");
    expect(formatInteger(120_000_000)).toBe("120,000,000");
    expect(formatUsd(5_760)).toBe("$5,760");
    expect(formatCompactTokens(120_000_000)).toBe("120M");
    expect(formatCompactTokens(30_000_000)).toBe("30M");
    expect(formatPercent(50)).toBe("50%");
    expect(formatPercent(80)).toBe("80%");
  });
});
