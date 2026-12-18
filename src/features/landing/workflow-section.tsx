import { ArrowRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { WORKFLOW_STEPS } from "@/data/landing/content";

function StepInputVisual() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-3 text-xs"
    >
      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--foreground-muted)]">
        <span>Usage summary</span>
        <span className="text-[var(--accent)]">Live preview</span>
      </div>
      <div className="mt-2.5 space-y-1.5 font-mono text-[11px]">
        <div className="flex items-center justify-between rounded bg-[var(--surface)] px-2.5 py-1.5">
          <span className="text-[var(--foreground-secondary)]">Task type</span>
          <span className="text-[var(--foreground)]">Support chat</span>
        </div>
        <div className="flex items-center justify-between rounded bg-[var(--surface)] px-2.5 py-1.5">
          <span className="text-[var(--foreground-secondary)]">Monthly requests</span>
          <span className="tabular-nums text-[var(--foreground)]">100,000</span>
        </div>
        <div className="flex items-center justify-between rounded bg-[var(--surface)] px-2.5 py-1.5">
          <span className="text-[var(--foreground-secondary)]">Quality bar</span>
          <span className="text-[var(--secondary-accent)]">Balanced</span>
        </div>
      </div>
    </div>
  );
}

function StepCompareVisual() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-3 text-xs"
    >
      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--foreground-muted)]">
        <span>Candidate options</span>
        <span>Illustrative</span>
      </div>
      <div className="mt-2.5 space-y-1.5 font-mono text-[11px]">
        <div className="flex items-center justify-between rounded border border-[var(--accent)]/40 bg-[var(--accent-tint)] px-2.5 py-1.5 text-[var(--foreground)]">
          <span>Suitable tier</span>
          <span className="text-[var(--accent)]">Meets quality</span>
        </div>
        <div className="flex items-center justify-between rounded bg-[var(--surface)] px-2.5 py-1.5 text-[var(--foreground-secondary)]">
          <span>Current tier</span>
          <span>Higher cost</span>
        </div>
        <div className="flex items-center justify-between rounded bg-[var(--surface)] px-2.5 py-1.5 text-[var(--foreground-muted)]">
          <span>Undersized model</span>
          <span>Excluded</span>
        </div>
      </div>
    </div>
  );
}

function StepReviewVisual() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-3 text-xs"
    >
      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--foreground-muted)]">
        <span>Cost breakdown</span>
        <span>Illustrative</span>
      </div>
      <div className="mt-2.5 space-y-2.5 py-1 font-mono text-[11px]">
        <div className="flex items-center gap-2.5">
          <span className="w-16 text-[var(--foreground-muted)]">Current</span>
          <span className="h-3 flex-1 rounded-sm bg-[var(--border-strong)]" />
        </div>
        <div className="flex items-center gap-2.5">
          <span className="w-16 text-[var(--foreground-muted)]">With levers</span>
          <span className="h-3 w-3/5 rounded-sm bg-[var(--secondary-accent)]" />
        </div>
        <div className="flex items-center gap-2.5">
          <span className="w-16 text-[var(--foreground)]">Projected</span>
          <span className="h-3 w-2/5 rounded-sm bg-[var(--accent)]" />
        </div>
      </div>
    </div>
  );
}

const STEP_VISUALS = [StepInputVisual, StepCompareVisual, StepReviewVisual] as const;

export function WorkflowSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-[var(--border)] py-14 sm:py-18"
    >
      <PageContainer>
        <SectionHeading
          id="how-it-works-heading"
          eyebrow="HOW IT WORKS"
          title="From API usage to smarter spending."
          description="One transparent workflow from raw request counts to verifiable savings assumptions."
        />

        {/* Connected horizontal sequence on desktop; vertical sequence on mobile */}
        <div className="mt-10 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)]">
          <ol className="grid grid-cols-1 divide-y divide-[var(--border)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {WORKFLOW_STEPS.map((item, index) => {
              const Visual = STEP_VISUALS[index];
              return (
                <li key={item.step} className="flex flex-col justify-between gap-5 p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent)]">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent-tint)] text-[11px]">
                          {item.step}
                        </span>
                        STEP {item.step}
                      </span>
                      {index < WORKFLOW_STEPS.length - 1 && (
                        <ArrowRight
                          aria-hidden="true"
                          className="hidden h-4 w-4 text-[var(--foreground-muted)] lg:block"
                        />
                      )}
                    </div>

                    <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--foreground)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-secondary)]">
                      {item.description}
                    </p>
                  </div>

                  {Visual && <Visual />}
                </li>
              );
            })}
          </ol>
        </div>
      </PageContainer>
    </section>
  );
}
