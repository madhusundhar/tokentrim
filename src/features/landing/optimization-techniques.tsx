"use client";

import { ChevronDown } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { OPTIMIZATION_TECHNIQUES, type TechniqueId } from "@/data/landing/content";
import { BatchingVisual } from "@/features/landing/visuals/batching-visual";
import { CachingVisual } from "@/features/landing/visuals/caching-visual";
import { CommitmentVisual } from "@/features/landing/visuals/commitment-visual";
import { ModelSelectionVisual } from "@/features/landing/visuals/model-selection-visual";
import { RoutingVisual } from "@/features/landing/visuals/routing-visual";

function TechniqueDiagram({ id }: { id: TechniqueId }) {
  switch (id) {
    case "model-selection":
      return <ModelSelectionVisual />;
    case "prompt-caching":
      return <CachingVisual />;
    case "batch-processing":
      return <BatchingVisual />;
    case "intelligent-routing":
      return <RoutingVisual />;
    case "committed-capacity":
      return <CommitmentVisual />;
  }
}

export function OptimizationTechniques() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeTechnique = OPTIMIZATION_TECHNIQUES[activeIndex] ?? OPTIMIZATION_TECHNIQUES[0];
  if (!activeTechnique) {
    return null;
  }

  const selectTab = (index: number) => {
    setActiveIndex(index);
    setDetailsOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = OPTIMIZATION_TECHNIQUES.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectTab(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="levers"
      aria-labelledby="levers-heading"
      className="border-b border-[var(--border)] bg-[var(--background-subtle)] py-14 sm:py-18"
    >
      <PageContainer>
        <SectionHeading
          id="levers-heading"
          eyebrow="HOW YOU SAVE"
          title="Five ways to cut your monthly AI bill."
          description="Explore each cost-saving lever, when it fits your workload, and what trade-offs to weigh."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-8">
          {/* Left selector list */}
          <div
            role="tablist"
            aria-label="Cost optimisation techniques"
            className="flex flex-col gap-2"
          >
            {OPTIMIZATION_TECHNIQUES.map((technique, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={technique.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`${baseId}-tab-${technique.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${technique.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={`flex flex-col gap-0.5 rounded-[var(--radius-md)] border px-4 py-3 text-left transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] cursor-pointer ${
                    selected
                      ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--foreground)]"
                      : "border-[var(--border)] bg-transparent text-[var(--foreground-secondary)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="text-sm font-semibold">{technique.label}</span>
                  <span
                    className={`text-xs ${
                      selected ? "text-[var(--accent)]" : "text-[var(--foreground-muted)]"
                    }`}
                  >
                    {technique.shortTag}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right dynamic explanatory panel */}
          <div
            id={`${baseId}-panel-${activeTechnique.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeTechnique.id}`}
            tabIndex={0}
            className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-5 transition-opacity duration-[var(--duration-normal)] ease-[var(--ease-standard)] sm:p-7"
          >
            <div className="space-y-5">
              {/* Concise intro + larger balanced visual side-by-side on wide screens */}
              <div className="grid grid-cols-1 items-center gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--accent)]">
                    {activeTechnique.shortTag}
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold leading-snug text-[var(--foreground)]">
                    {activeTechnique.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-secondary)] sm:text-[15px]">
                    {activeTechnique.explanation}
                  </p>
                </div>

                <div className="min-w-0">
                  <TechniqueDiagram id={activeTechnique.id} />
                </div>
              </div>

              {/* Concise Benefits & Limitations */}
              <dl className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
                <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-3.5">
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--accent)]">
                    Benefits
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-[var(--foreground-secondary)] sm:text-[13px]">
                    {activeTechnique.benefits}
                  </dd>
                </div>
                <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-3.5">
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--warning)]">
                    Limitations
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-[var(--foreground-secondary)] sm:text-[13px]">
                    {activeTechnique.limitations}
                  </dd>
                </div>
              </dl>

              {/* Expandable technical details */}
              <div className="border-t border-[var(--border)] pt-3">
                <button
                  type="button"
                  aria-expanded={detailsOpen}
                  aria-controls={`${baseId}-details-${activeTechnique.id}`}
                  onClick={() => setDetailsOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between gap-2 text-left text-xs font-medium text-[var(--foreground-secondary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--foreground)] cursor-pointer"
                >
                  <span>Technical details &amp; trade-offs</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 transition-transform duration-[var(--duration-normal)] ${
                      detailsOpen ? "rotate-180 text-[var(--accent)]" : ""
                    }`}
                  />
                </button>
                <div
                  id={`${baseId}-details-${activeTechnique.id}`}
                  hidden={!detailsOpen}
                  className="mt-2.5 text-xs leading-relaxed text-[var(--foreground-muted)] sm:text-[13px]"
                >
                  {activeTechnique.technicalDetails}
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
