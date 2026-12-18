import { PageContainer } from "@/components/layout/page-container";
import { Accordion } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { FAQ_ITEMS } from "@/data/landing/content";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[var(--border)] py-14 sm:py-18"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-12">
          <div>
            <SectionHeading
              id="faq-heading"
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              title="Honest answers on data, models, and math."
              description="Clear details on how calculations, illustrative pricing, and browser privacy work."
            />
          </div>

          <div>
            <Accordion items={FAQ_ITEMS} defaultOpenIds={["data-stored"]} />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
