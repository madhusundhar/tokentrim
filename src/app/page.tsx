export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--tt-bg)] text-[var(--tt-text-primary)]">
      <header className="border-b border-[var(--tt-border)] bg-[var(--tt-bg-secondary)]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--tt-accent-primary)]/40 bg-[var(--tt-surface)] font-mono text-sm font-semibold text-[var(--tt-accent-primary)]"
            >
              TT
            </span>
            <div>
              <span className="text-base font-semibold tracking-tight text-[var(--tt-text-primary)]">
                TokenTrim
              </span>
              <span className="ml-2 text-xs text-[var(--tt-text-secondary)]">by Meterline</span>
            </div>
          </div>
          <span className="rounded border border-[var(--tt-border)] bg-[var(--tt-surface)] px-2.5 py-1 font-mono text-xs text-[var(--tt-accent-secondary)]">
            Phase 0 · Foundation
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        <section
          aria-labelledby="tokentrim-heading"
          className="rounded-lg border border-[var(--tt-border)] bg-[var(--tt-surface)] p-6 sm:p-10"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--tt-accent-primary)]">
            Every token accounted for.
          </p>
          <h1
            id="tokentrim-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-[var(--tt-text-primary)] sm:text-4xl"
          >
            LLM Cost Intelligence &amp; Optimisation Platform
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--tt-text-secondary)]">
            TokenTrim helps engineering teams audit current LLM API expenditure, evaluate
            task-eligible model alternatives, and quantify deterministic savings across prompt
            caching, batch processing, and request routing without login or fabricated estimates.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[var(--tt-border)] pt-6 sm:grid-cols-3">
            <div className="rounded border border-[var(--tt-border)] bg-[var(--tt-bg-secondary)] p-4">
              <dt className="font-mono text-xs text-[var(--tt-text-secondary)]">WORKLOAD SCHEMA</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--tt-text-primary)]">
                Typed domain validation active
              </dd>
            </div>
            <div className="rounded border border-[var(--tt-border)] bg-[var(--tt-bg-secondary)] p-4">
              <dt className="font-mono text-xs text-[var(--tt-text-secondary)]">COST ENGINE</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--tt-text-primary)]">
                Scheduled for Phase 3
              </dd>
            </div>
            <div className="rounded border border-[var(--tt-border)] bg-[var(--tt-bg-secondary)] p-4">
              <dt className="font-mono text-xs text-[var(--tt-text-secondary)]">AI INTAKE</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--tt-text-primary)]">
                Scheduled for Phase 4
              </dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="border-t border-[var(--tt-border)] bg-[var(--tt-bg-secondary)]">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-[var(--tt-text-secondary)] sm:px-6 lg:px-8">
          <span>TokenTrim · Product by Meterline</span>
          <span className="font-mono">Deterministic engine · Zero dark patterns</span>
        </div>
      </footer>
    </div>
  );
}
