import { TokenTrimLogo } from "@/components/brand/token-trim-logo";
import { PageContainer } from "@/components/layout/page-container";

const FOOTER_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#levers", label: "How you save" },
  { href: "#starter", label: "Usage calculator" },
  { href: "#methodology", label: "Methodology" },
  { href: "#faq", label: "Privacy & FAQ" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-[var(--background)] py-10">
      <PageContainer>
        <div className="flex flex-col gap-8 border-b border-[var(--border)] pb-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-2.5">
            <TokenTrimLogo showParent />
            <p className="font-mono text-xs text-[var(--accent)]">Every token accounted for.</p>
            <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">
              Built for the fictional company Meterline. All preview calculations run locally in
              your browser using illustrative rates without storing personal data.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[var(--foreground-secondary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--foreground)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/madhusundhar/tokentrim"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--foreground-secondary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--foreground)]"
            >
              GitHub
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-[var(--foreground-muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>TokenTrim · Product by Meterline</span>
          <span className="font-mono">Deterministic calculations · Illustrative rate preview</span>
        </div>
      </PageContainer>
    </footer>
  );
}
