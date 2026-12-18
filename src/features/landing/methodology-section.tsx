"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { METHODOLOGY_PRINCIPLES } from "@/data/landing/content";
import { ILLUSTRATIVE_WORKLOAD_EXAMPLE } from "@/data/samples/illustrative-workload";
import { calculateBaselineCost } from "@/domain/costing/baseline";
import { formatInteger, formatUsd } from "@/lib/format";

export function MethodologySection() {
  const [exampleExpanded, setExampleExpanded] = useState(false);
  const [technicalOpen, setTechnicalOpen] = useState(false);

  const workedExample = calculateBaselineCost({
    monthlyRequests: ILLUSTRATIVE_WORKLOAD_EXAMPLE.monthlyRequests,
    averageInputTokens: ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageInputTokens,
    averageOutputTokens: ILLUSTRATIVE_WORKLOAD_EXAMPLE.averageOutputTokens,
    rates: ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates,
  });

  return (
    <section
      id="methodology"
      aria-labelledby="methodology-heading"
      className="border-b border-[var(--border)] bg-[var(--background-subtle)] py-14 sm:py-18"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div>
            <SectionHeading
              id="methodology-heading"
              eyebrow="METHODOLOGY"
              title="Every number should have a reason."
              description="TokenTrim keeps cost math deterministic, makes every assumption visible, and never invents savings."
            />

            {/* Expandable worked calculation example */}
            <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5">
              <button
                type="button"
                aria-expanded={exampleExpanded}
                aria-controls="methodology-worked-example"
                onClick={() => setExampleExpanded((prev) => !prev)}
                className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
                    Worked example
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                    See how {formatUsd(workedExample.estimatedMonthlyTotalUsd)}/mo is calculated
                  </p>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-[var(--foreground-muted)] transition-transform duration-[var(--duration-normal)] ${
                    exampleExpanded ? "rotate-180 text-[var(--accent)]" : ""
                  }`}
                />
              </button>

              <div
                id="methodology-worked-example"
                hidden={!exampleExpanded}
                className="mt-4 space-y-3 border-t border-[var(--border)] pt-4"
              >
                <dl className="space-y-2 font-mono text-xs tabular-nums">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--foreground-muted)]">Monthly requests</dt>
                    <dd className="text-[var(--foreground)]">
                      {formatInteger(ILLUSTRATIVE_WORKLOAD_EXAMPLE.monthlyRequests)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--foreground-muted)]">Total token consumption</dt>
                    <dd className="text-[var(--foreground)]">
                      {formatInteger(workedExample.monthlyInputTokens)} in +{" "}
                      {formatInteger(workedExample.monthlyOutputTokens)} out
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--foreground-muted)]">Illustrative rates</dt>
                    <dd className="text-[var(--foreground)]">
                      ${ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.inputPricePerMillionUsd}/1M in · $
                      {ILLUSTRATIVE_WORKLOAD_EXAMPLE.rates.outputPricePerMillionUsd}/1M out
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--foreground-muted)]">Input cost</dt>
                    <dd className="text-[var(--secondary-accent)]">
                      {formatUsd(workedExample.monthlyInputCostUsd)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--foreground-muted)]">Output cost</dt>
                    <dd className="text-[var(--accent)]">
                      {formatUsd(workedExample.monthlyOutputCostUsd)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[var(--border)] pt-2 font-semibold">
                    <dt className="text-[var(--foreground)]">Monthly total</dt>
                    <dd className="text-[var(--foreground)]">
                      {formatUsd(workedExample.estimatedMonthlyTotalUsd)}
                    </dd>
                  </div>
                </dl>
                <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">
                  This preview uses illustrative rates to demonstrate the exact formula without
                  attributing prices to any live provider.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {METHODOLOGY_PRINCIPLES.map((principle) => (
                <div
                  key={principle.id}
                  className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[210px_1fr] sm:gap-6"
                >
                  <dt className="flex items-baseline gap-2.5 text-sm font-semibold text-[var(--foreground)]">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {principle.number}
                    </span>
                    <span>{principle.title}</span>
                  </dt>
                  <dd className="text-sm leading-relaxed text-[var(--foreground-secondary)]">
                    {principle.summary}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
              <button
                type="button"
                aria-expanded={technicalOpen}
                aria-controls="methodology-technical-details"
                onClick={() => setTechnicalOpen((prev) => !prev)}
                className="flex w-full items-center justify-between gap-3 text-left text-xs font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--foreground)] cursor-pointer"
              >
                <span>Expand advanced methodology details</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 transition-transform duration-[var(--duration-normal)] ${
                    technicalOpen ? "rotate-180 text-[var(--accent)]" : ""
                  }`}
                />
              </button>

              <div
                id="methodology-technical-details"
                hidden={!technicalOpen}
                className="mt-4 space-y-3 border-t border-[var(--border)] pt-4"
              >
                {METHODOLOGY_PRINCIPLES.map((principle) => (
                  <div key={principle.id} className="text-xs leading-relaxed">
                    <p className="font-semibold text-[var(--foreground)]">
                      {principle.number}. {principle.title}
                    </p>
                    <p className="mt-0.5 text-[var(--foreground-muted)]">{principle.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
