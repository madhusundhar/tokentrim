import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FaqSection } from "@/features/landing/faq-section";
import { FinalCta } from "@/features/landing/final-cta";
import { HeroSection } from "@/features/landing/hero-section";
import { MethodologySection } from "@/features/landing/methodology-section";
import { OptimizationTechniques } from "@/features/landing/optimization-techniques";
import { ProviderCoverage } from "@/features/landing/provider-coverage";
import { WorkflowSection } from "@/features/landing/workflow-section";
import { WorkloadStarter } from "@/features/landing/workload-starter";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-foreground)]"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <ProviderCoverage />
        <WorkflowSection />
        <OptimizationTechniques />
        <WorkloadStarter />
        <MethodologySection />
        <FaqSection />
        <FinalCta />
      </main>

      <SiteFooter />
    </div>
  );
}
