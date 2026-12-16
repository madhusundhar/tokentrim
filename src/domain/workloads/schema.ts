import { z } from "zod";
import {
  FIELD_PROVENANCE_VALUES,
  QUALITY_REQUIREMENTS,
  SUPPORTED_PROVIDERS,
  TASK_CATEGORIES,
  WORKLOAD_BOUNDS,
} from "./constants";
import type { ValidationIssue, ValidationResult, WorkloadLine } from "./types";

const MODEL_ID_PATTERN = /^[a-zA-Z0-9._:/-]+$/;

const boundedInteger = (label: string, min: number, max: number) =>
  z
    .number({ error: `${label} must be a valid number.` })
    .finite({ error: `${label} must be a finite number.` })
    .int({ error: `${label} must be a whole integer.` })
    .min(min, { error: `${label} cannot be less than ${min}.` })
    .max(max, { error: `${label} cannot exceed ${max.toLocaleString("en-US")}.` });

const percentageSchema = (label: string) =>
  z
    .number({ error: `${label} must be a valid number.` })
    .finite({ error: `${label} must be a finite number.` })
    .min(WORKLOAD_BOUNDS.minPercent, {
      error: `${label} must be between ${WORKLOAD_BOUNDS.minPercent}% and ${WORKLOAD_BOUNDS.maxPercent}%.`,
    })
    .max(WORKLOAD_BOUNDS.maxPercent, {
      error: `${label} must be between ${WORKLOAD_BOUNDS.minPercent}% and ${WORKLOAD_BOUNDS.maxPercent}%.`,
    });

export const FieldProvenanceSchema = z.enum(FIELD_PROVENANCE_VALUES, {
  error: "Field origin must be a recognised provenance state.",
});

export const WorkloadFieldOriginsSchema = z
  .object({
    name: FieldProvenanceSchema.optional(),
    provider: FieldProvenanceSchema.optional(),
    modelId: FieldProvenanceSchema.optional(),
    monthlyRequests: FieldProvenanceSchema.optional(),
    averageInputTokens: FieldProvenanceSchema.optional(),
    averageOutputTokens: FieldProvenanceSchema.optional(),
    taskCategory: FieldProvenanceSchema.optional(),
    qualityRequirement: FieldProvenanceSchema.optional(),
    repeatedPrefixPercent: FieldProvenanceSchema.optional(),
    batchEligiblePercent: FieldProvenanceSchema.optional(),
  })
  .strict();

export const WorkloadLineSchema = z
  .object({
    id: z
      .string({ error: "Workload ID is required." })
      .trim()
      .min(1, { error: "Workload ID cannot be empty." })
      .max(WORKLOAD_BOUNDS.maxIdLength, {
        error: `Workload ID cannot exceed ${WORKLOAD_BOUNDS.maxIdLength} characters.`,
      }),
    name: z
      .string({ error: "Workload name is required." })
      .trim()
      .min(1, { error: "Workload name cannot be empty." })
      .max(WORKLOAD_BOUNDS.maxNameLength, {
        error: `Workload name cannot exceed ${WORKLOAD_BOUNDS.maxNameLength} characters.`,
      }),
    provider: z.enum(SUPPORTED_PROVIDERS, {
      error: "Select a supported LLM provider.",
    }),
    modelId: z
      .string({ error: "Model identifier is required." })
      .trim()
      .min(1, { error: "Model identifier cannot be empty." })
      .max(WORKLOAD_BOUNDS.maxModelIdLength, {
        error: `Model identifier cannot exceed ${WORKLOAD_BOUNDS.maxModelIdLength} characters.`,
      })
      .regex(MODEL_ID_PATTERN, {
        error: "Model identifier contains unsupported characters.",
      }),
    monthlyRequests: boundedInteger(
      "Monthly request volume",
      WORKLOAD_BOUNDS.minMonthlyRequests,
      WORKLOAD_BOUNDS.maxMonthlyRequests,
    ),
    averageInputTokens: boundedInteger(
      "Average input tokens",
      WORKLOAD_BOUNDS.minAverageTokens,
      WORKLOAD_BOUNDS.maxAverageInputTokens,
    ),
    averageOutputTokens: boundedInteger(
      "Average output tokens",
      WORKLOAD_BOUNDS.minAverageTokens,
      WORKLOAD_BOUNDS.maxAverageOutputTokens,
    ),
    taskCategory: z.enum(TASK_CATEGORIES, {
      error: "Select a supported task category.",
    }),
    qualityRequirement: z.enum(QUALITY_REQUIREMENTS, {
      error: "Select a valid quality requirement.",
    }),
    repeatedPrefixPercent: percentageSchema("Repeated prefix share"),
    batchEligiblePercent: percentageSchema("Batch eligible share"),
    fieldOrigins: WorkloadFieldOriginsSchema.optional(),
  })
  .strict();

export const WorkloadCollectionSchema = z
  .array(WorkloadLineSchema, {
    error: "Workloads must be provided as a list.",
  })
  .min(WORKLOAD_BOUNDS.minWorkloadLines, {
    error: "At least one workload line is required.",
  })
  .max(WORKLOAD_BOUNDS.maxWorkloadLines, {
    error: `A single analysis supports at most ${WORKLOAD_BOUNDS.maxWorkloadLines} workload lines.`,
  })
  .superRefine((workloads, ctx) => {
    const seenIds = new Set<string>();
    workloads.forEach((workload, index) => {
      if (seenIds.has(workload.id)) {
        ctx.addIssue({
          code: "custom",
          path: [index, "id"],
          message: `Duplicate workload ID "${workload.id}". Each workload line must have a unique ID.`,
        });
      }
      seenIds.add(workload.id);
    });
  });

function formatZodIssues(issues: readonly z.core.$ZodIssue[]): ValidationIssue[] {
  return issues.map((issue) => ({
    path: issue.path.length > 0 ? issue.path.join(".") : "root",
    message: issue.message,
  }));
}

/**
 * Validates a single workload line without throwing, returning normalised
 * values or structured field-level issues for form and API handlers.
 */
export function validateWorkloadLine(input: unknown): ValidationResult<WorkloadLine> {
  const result = WorkloadLineSchema.safeParse(input);
  if (!result.success) {
    return {
      success: false,
      issues: formatZodIssues(result.error.issues),
    };
  }
  return {
    success: true,
    data: result.data,
  };
}

/**
 * Validates an entire multi-line workload collection including uniqueness
 * across workload line identifiers.
 */
export function validateWorkloadCollection(input: unknown): ValidationResult<WorkloadLine[]> {
  const result = WorkloadCollectionSchema.safeParse(input);
  if (!result.success) {
    return {
      success: false,
      issues: formatZodIssues(result.error.issues),
    };
  }
  return {
    success: true,
    data: result.data,
  };
}
