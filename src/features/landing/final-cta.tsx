import { ArrowRight } from "lucide-react";
import { TokenTrimSymbol } from "@/components/brand/token-trim-symbol";
import { PageContainer } from "@/components/layout/page-container";
import { ButtonLink } from "@/components/ui/button";
import { FINAL_CTA_COPY } from "@/data/landing/content";

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="border-b border-[var(--border)] bg-[var(--background-subtle)] py-16 sm:py-20"
    >
      <PageContainer>
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] px-6 py-10 sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -bottom-8 text-[var(--border)] opacity-35"
          >
            <TokenTrimSymbol monochrome className="h-44 w-44 sm:h-52 sm:w-52" />
          </div>

          <div className="relative max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
              Every token accounted for.
            </p>
            <h2
              id="final-cta-heading"
              className="mt-3 text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--foreground)]"
            >
              {FINAL_CTA_COPY.headline}
            </h2>
            <p className="mt-3.5 max-w-xl text-base leading-relaxed text-[var(--foreground-secondary)]">
              {FINAL_CTA_COPY.subheadline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="#starter" size="lg">
                {FINAL_CTA_COPY.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#explorer" variant="secondary" size="lg">
                {FINAL_CTA_COPY.secondaryCta}
              </ButtonLink>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
