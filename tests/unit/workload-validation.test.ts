import { describe, expect, it } from "vitest";
import {
  QUALITY_REQUIREMENTS,
  SUPPORTED_PROVIDERS,
  TASK_CATEGORIES,
  WORKLOAD_BOUNDS,
  validateWorkloadCollection,
  validateWorkloadLine,
  type WorkloadLine,
} from "@/domain/workloads";

function makeValidWorkload(overrides: Partial<WorkloadLine> = {}): WorkloadLine {
  return {
    id: "wl-support-chat",
    name: "Customer Support Chat",
    provider: "openai",
    modelId: "gpt-4o",
    monthlyRequests: 40_000,
    averageInputTokens: 1_800,
    averageOutputTokens: 320,
    taskCategory: "chat",
    qualityRequirement: "good_enough",
    repeatedPrefixPercent: 60,
    batchEligiblePercent: 0,
    ...overrides,
  };
}

describe("WorkloadLine validation", () => {
  it("accepts a valid workload and trims text fields", () => {
    const input = makeValidWorkload({
      id: "  wl-chat-1  ",
      name: "  Support Assistant  ",
      modelId: "  gpt-4o  ",
    });

    const result = validateWorkloadLine(input);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.id).toBe("wl-chat-1");
      expect(result.data.name).toBe("Support Assistant");
      expect(result.data.modelId).toBe("gpt-4o");
    }
  });

  it("supports all required providers, task categories, and quality preferences", () => {
    expect(SUPPORTED_PROVIDERS).toContain("openai");
    expect(SUPPORTED_PROVIDERS).toContain("anthropic");
    expect(SUPPORTED_PROVIDERS).toContain("google");
    expect(SUPPORTED_PROVIDERS).toContain("mistral");
    expect(SUPPORTED_PROVIDERS).toContain("deepseek");
    expect(SUPPORTED_PROVIDERS).toContain("groq");

    for (const taskCategory of TASK_CATEGORIES) {
      for (const qualityRequirement of QUALITY_REQUIREMENTS) {
        const result = validateWorkloadLine(
          makeValidWorkload({ taskCategory, qualityRequirement }),
        );
        expect(result.success).toBe(true);
      }
    }
  });

  it("accepts zero-request workloads and 0% / 100% percentage boundaries", () => {
    const result = validateWorkloadLine(
      makeValidWorkload({
        monthlyRequests: 0,
        averageInputTokens: 0,
        averageOutputTokens: 0,
        repeatedPrefixPercent: 0,
        batchEligiblePercent: 100,
      }),
    );

    expect(result.success).toBe(true);
  });

  it("rejects negative request counts and token averages", () => {
    const negRequests = validateWorkloadLine(makeValidWorkload({ monthlyRequests: -1 }));
    const negInput = validateWorkloadLine(makeValidWorkload({ averageInputTokens: -10 }));
    const negOutput = validateWorkloadLine(makeValidWorkload({ averageOutputTokens: -1 }));

    expect(negRequests.success).toBe(false);
    expect(negInput.success).toBe(false);
    expect(negOutput.success).toBe(false);

    if (!negRequests.success) {
      expect(negRequests.issues[0]?.path).toBe("monthlyRequests");
    }
  });

  it("rejects out-of-range, NaN, and infinite percentages", () => {
    const cases = [
      makeValidWorkload({ repeatedPrefixPercent: -0.5 }),
      makeValidWorkload({ repeatedPrefixPercent: 100.1 }),
      makeValidWorkload({ batchEligiblePercent: -1 }),
      makeValidWorkload({ batchEligiblePercent: 101 }),
      makeValidWorkload({ repeatedPrefixPercent: Number.NaN }),
      makeValidWorkload({ batchEligiblePercent: Number.POSITIVE_INFINITY }),
    ];

    for (const testCase of cases) {
      const result = validateWorkloadLine(testCase);
      expect(result.success).toBe(false);
    }
  });

  it("rejects fractional counts and numbers exceeding safe upper bounds", () => {
    const fractional = validateWorkloadLine(makeValidWorkload({ monthlyRequests: 12.5 }));
    const tooManyRequests = validateWorkloadLine(
      makeValidWorkload({ monthlyRequests: WORKLOAD_BOUNDS.maxMonthlyRequests + 1 }),
    );
    const tooManyInputTokens = validateWorkloadLine(
      makeValidWorkload({ averageInputTokens: WORKLOAD_BOUNDS.maxAverageInputTokens + 1 }),
    );
    const tooManyOutputTokens = validateWorkloadLine(
      makeValidWorkload({ averageOutputTokens: WORKLOAD_BOUNDS.maxAverageOutputTokens + 1 }),
    );

    expect(fractional.success).toBe(false);
    expect(tooManyRequests.success).toBe(false);
    expect(tooManyInputTokens.success).toBe(false);
    expect(tooManyOutputTokens.success).toBe(false);
  });

  it("rejects unsupported providers, invalid model identifiers, and unknown fields", () => {
    const badProvider = validateWorkloadLine({
      ...makeValidWorkload(),
      provider: "unknown-vendor",
    });
    const badModelChars = validateWorkloadLine(
      makeValidWorkload({ modelId: "gpt-4o <script>alert(1)</script>" }),
    );
    const extraField = validateWorkloadLine({
      ...makeValidWorkload(),
      unexpectedField: "ignored?",
    });

    expect(badProvider.success).toBe(false);
    expect(badModelChars.success).toBe(false);
    expect(extraField.success).toBe(false);
  });

  it("validates optional field provenance metadata", () => {
    const validOrigins = validateWorkloadLine(
      makeValidWorkload({
        fieldOrigins: {
          provider: "user_provided",
          averageInputTokens: "ai_inferred",
          batchEligiblePercent: "defaulted",
        },
      }),
    );

    const invalidOrigin = validateWorkloadLine({
      ...makeValidWorkload(),
      fieldOrigins: {
        provider: "guessed_by_magic",
      },
    });

    expect(validOrigins.success).toBe(true);
    expect(invalidOrigin.success).toBe(false);
  });
});

describe("WorkloadCollection validation", () => {
  it("accepts multiple distinct workload lines", () => {
    const result = validateWorkloadCollection([
      makeValidWorkload({ id: "wl-1", name: "Support Bot" }),
      makeValidWorkload({
        id: "wl-2",
        name: "Nightly Ticket Tagger",
        taskCategory: "classification_extraction",
        monthlyRequests: 200_000,
        batchEligiblePercent: 100,
      }),
    ]);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toHaveLength(2);
    }
  });

  it("rejects empty collections, duplicate IDs, and oversized collections", () => {
    const empty = validateWorkloadCollection([]);
    const duplicate = validateWorkloadCollection([
      makeValidWorkload({ id: "wl-dup", name: "Line A" }),
      makeValidWorkload({ id: "wl-dup", name: "Line B" }),
    ]);
    const oversized = validateWorkloadCollection(
      Array.from({ length: WORKLOAD_BOUNDS.maxWorkloadLines + 1 }, (_, i) =>
        makeValidWorkload({ id: `wl-${i + 1}`, name: `Line ${i + 1}` }),
      ),
    );

    expect(empty.success).toBe(false);
    expect(duplicate.success).toBe(false);
    expect(oversized.success).toBe(false);

    if (!duplicate.success) {
      expect(duplicate.issues[0]?.path).toBe("1.id");
    }
  });
});
