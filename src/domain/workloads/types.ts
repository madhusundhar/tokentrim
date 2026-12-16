import {
  FIELD_PROVENANCE_VALUES,
  QUALITY_REQUIREMENTS,
  SUPPORTED_PROVIDERS,
  TASK_CATEGORIES,
} from "./constants";

export type ProviderId = (typeof SUPPORTED_PROVIDERS)[number];

export type TaskCategory = (typeof TASK_CATEGORIES)[number];

export type QualityRequirement = (typeof QUALITY_REQUIREMENTS)[number];

export type FieldProvenance = (typeof FIELD_PROVENANCE_VALUES)[number];

export type WorkloadTrackedField =
  | "name"
  | "provider"
  | "modelId"
  | "monthlyRequests"
  | "averageInputTokens"
  | "averageOutputTokens"
  | "taskCategory"
  | "qualityRequirement"
  | "repeatedPrefixPercent"
  | "batchEligiblePercent";

export type WorkloadFieldOrigins = Partial<Record<WorkloadTrackedField, FieldProvenance>>;

export interface WorkloadLine {
  id: string;
  name: string;
  provider: ProviderId;
  modelId: string;
  monthlyRequests: number;
  averageInputTokens: number;
  averageOutputTokens: number;
  taskCategory: TaskCategory;
  qualityRequirement: QualityRequirement;
  repeatedPrefixPercent: number;
  batchEligiblePercent: number;
  fieldOrigins?: WorkloadFieldOrigins;
}

export interface ValidationIssue {
  path: string;
  message: string;
}

export type ValidationResult<T> =
  { success: true; data: T } | { success: false; issues: ValidationIssue[] };
