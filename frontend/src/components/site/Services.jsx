import { ArrowRight } from "lucide-react";
import { SectionHead } from "./primitives";
import { SERVICES } from "./data";

// Seven areas as one ledger: number, name, what we do, what is included.
const Row = ({ s, i }) => (
  <article className="ledger-row group" data-testid={`service-card-${s.key}`}>
    <p className="mono pt-1 text-[13px] text-bv-ink3">{String(i + 1).padStart(2, "0")}</p>
    <div>
      <h3 className="h3">{s.name}</h3>
      <a href="#consultation" className="link-t mt-4 hidden text-[14px] lg:inline-block" data-testid={`service-cta-${s.key}`}>
        Ask about {s.name}
      </a>
    </div>
    <div>
      <p className="body-2">{s.text}</p>
      {s.intl && (
        <p className="meta mt-3">International: QuickBooks, Xero and Zoho Books for the US, Canada, UK and UAE</p>
      )}
    </div>
    <ul className="space-y-1">
      {s.items.map((it) => <li key={it} className="text-[14px] leading-6 text-bv-ink2">{it}</li>)}
    </ul>
    <a href="#consultation" className="link-t text-[14px] lg:hidden">Ask about {s.name}</a>
  </article>
);

export const Services = () => (
  <section id="services" className="section" data-testid="services-section">
    <div className="wrap">
      <SectionHead
        title="Seven areas, one qualified CA on your file"
        lead="Each engagement starts from your requirement. Documents are prepared for your business, not adapted from someone else's."
      />
      <div className="mt-16 border-b border-bv-line">
        {SERVICES.map((s, i) => <Row key={s.key} s={s} i={i} />)}
      </div>
      <a href="#consultation" data-testid="service-card-not-sure"
        className="surface-raised mt-8 flex flex-col gap-6 p-6 transition-colors duration-150 hover:bg-[#ECE7DE] md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <h3 className="h3">Not sure which one you need?</h3>
          <p className="body-2 mt-2 max-w-2xl">Most first calls start here. Tell us where your business is and what is worrying you. We will tell you what applies, in plain language.</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 font-display text-[15px] font-semibold text-bv-otext">
          Book a free 30-minute consultation <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </span>
      </a>
    </div>
  </section>
);
