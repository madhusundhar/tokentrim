import type { TokenRateCard } from "@/domain/costing/baseline";
import type { QualityRequirement, TaskCategory } from "@/domain/workloads";

export interface IllustrativeWorkloadExample {
  id: string;
  name: string;
  monthlyRequests: number;
  averageInputTokens: number;
  averageOutputTokens: number;
  taskCategory: TaskCategory;
  qualityRequirement: QualityRequirement;
  rates: TokenRateCard;
  sliderControls: {
    minRequests: number;
    sliderMaxRequests: number;
    inputMaxRequests: number;
    step: number;
  };
}

/**
 * Hypothetical baseline example used for the landing preview. Rates are
 * explicitly illustrative and never attributed to any live provider.
 */
export const ILLUSTRATIVE_WORKLOAD_EXAMPLE: IllustrativeWorkloadExample = {
  id: "illustrative-support-assistant",
  name: "Customer support assistant",
  monthlyRequests: 100_000,
  averageInputTokens: 1_200,
  averageOutputTokens: 300,
  taskCategory: "chat",
  qualityRequirement: "good_enough",
  rates: {
    inputPricePerMillionUsd: 2,
    outputPricePerMillionUsd: 8,
    currency: "USD",
    isIllustrative: true,
    rateLabel: "Illustrative example rates (not attributed to any provider)",
  },
  sliderControls: {
    minRequests: 0,
    sliderMaxRequests: 500_000,
    inputMaxRequests: 10_000_000,
    step: 1_000,
  },
};
