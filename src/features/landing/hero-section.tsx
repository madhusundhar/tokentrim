"use client";

import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { Button, ButtonLink } from "@/components/ui/button";
import { HERO_COPY } from "@/data/landing/content";
import { CostExplorer } from "@/features/landing/cost-explorer";

export function HeroSection() {
  const requestInputRef = useRef<HTMLInputElement | null>(null);

  const handleExploreSample = () => {
    const explorerEl = document.getElementById("explorer");
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    explorerEl?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
    });
    requestInputRef.current?.focus({ preventScroll: true });
  };

  return (
    <section
      id="top"
      className="relative border-b border-[var(--border)] pt-6 pb-8 sm:pt-8 sm:pb-10 lg:py-8 xl:py-10"
    >
      <div
        aria-hidden="true"
        className="tt-precision-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:linear-gradient(to_bottom,black_20%,transparent_95%)]"
      />

      <PageContainer className="relative">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,46%)_minmax(0,54%)] lg:gap-9 xl:gap-12">
          {/* Left column: Value proposition */}
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {HERO_COPY.eyebrow}
            </p>

            <h1 className="mt-3 text-[clamp(2.375rem,4.4vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--foreground)]">
              {`${HERO_COPY.headlinePrefix} `}
              <span className="text-[var(--accent)]">{HERO_COPY.headlineAccent}</span>
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--foreground-secondary)] sm:text-[18px]">
              {HERO_COPY.subheadline}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="#starter" size="lg">
                {HERO_COPY.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <Button variant="secondary" size="lg" onClick={handleExploreSample}>
                {HERO_COPY.secondaryCta}
              </Button>
            </div>

            <p className="mt-3.5 font-mono text-xs text-[var(--foreground-muted)]">
              {HERO_COPY.trustNote}
            </p>
          </div>

          {/* Right column: Interactive Token Cost Explorer */}
          <div className="min-w-0">
            <CostExplorer requestInputRef={requestInputRef} />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
