import { faqs } from "@/data/faqs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function FAQSection() {
  return (
    <section id="faq" className="section-padding bg-cloud" aria-labelledby="faq-title">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <SectionLabel number="08">FAQ</SectionLabel>
          <h2 id="faq-title" className="font-heading text-5xl leading-[1.02] tracking-[-0.055em] text-navy md:text-6xl">
            Before you begin the preview.
          </h2>
          <p className="mt-6 max-w-sm leading-8 text-muted">
            A few clear answers so the frontend-only experience still feels transparent and intentional.
          </p>
        </Reveal>
        <Reveal>
          <FAQAccordion faqs={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
