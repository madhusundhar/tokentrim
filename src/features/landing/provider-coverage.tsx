import { PageContainer } from "@/components/layout/page-container";
import { PLANNED_PROVIDERS } from "@/data/landing/content";

export function ProviderCoverage() {
  return (
    <section
      aria-labelledby="provider-coverage-heading"
      className="border-b border-[var(--border)] bg-[var(--background-subtle)] py-7 sm:py-8"
    >
      <PageContainer>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="shrink-0">
            <h2
              id="provider-coverage-heading"
              className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--foreground-secondary)]"
            >
              Supported AI providers
            </h2>
            <p className="mt-1 text-xs text-[var(--foreground-muted)]">
              Coverage across six model ecosystems · preview uses illustrative rates
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:gap-x-7 lg:gap-y-2">
            {PLANNED_PROVIDERS.map((provider) => (
              <li
                key={provider.name}
                className="border-l border-[var(--border)] pl-3 first:border-l-0 first:pl-0 lg:first:border-l lg:first:pl-3"
              >
                <p className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
                  {provider.name}
                </p>
                <p className="text-[11px] text-[var(--foreground-muted)]">{provider.coverage}</p>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}
