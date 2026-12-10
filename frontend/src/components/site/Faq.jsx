import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "./primitives";
import { FAQS } from "./data";

const schema = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const Faq = () => (
  <section id="faq" className="section" data-testid="faq-section">
    <script type="application/ld+json">{JSON.stringify(schema)}</script>
    <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
      <Reveal className="lg:col-span-4">
        <h2 className="h2">Before you book.</h2>
        <p className="mt-5 text-[16.5px] text-bv-charcoal">Something else on your mind? Ask it on the call.</p>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-8">
        <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-bv-line">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-bv-line">
              <AccordionTrigger data-testid={`faq-trigger-${i}`} className="py-6 text-left font-display text-lg font-bold text-bv-navy hover:no-underline md:text-xl">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-[16.5px] leading-relaxed text-bv-charcoal">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
