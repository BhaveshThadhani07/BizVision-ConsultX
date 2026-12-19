import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "./data";

const schema = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const Faq = () => (
  <section id="faq" className="section" data-testid="faq-section">
    <script type="application/ld+json">{JSON.stringify(schema)}</script>
    <div className="wrap grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 className="h2">Before you book</h2>
        <p className="lead mt-5">Something else on your mind? Ask it on the call.</p>
      </div>
      <div className="lg:col-span-8">
        <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-bv-line">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-b border-bv-line">
              <AccordionTrigger data-testid={`faq-trigger-${i}`} className="py-6 text-left font-display text-[18px] font-medium text-bv-ink hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="body-2 max-w-2xl pb-6">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);
