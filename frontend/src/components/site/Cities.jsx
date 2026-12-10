import { Globe2, MapPin } from "lucide-react";
import { Reveal } from "./primitives";

const LOCATIONS = [
  { title: "Delhi / NCR", icon: MapPin, text: "Founders and growing companies across Delhi, Gurugram and Noida. Video calls, WhatsApp, and a CA a few hours away." },
  { title: "Bengaluru", icon: MapPin, text: "Startup setup, DPIIT registration and investor-ready books for early-stage teams." },
  { title: "Indore", icon: MapPin, text: "GST, income tax and bookkeeping for business owners and self-employed professionals." },
  { title: "International", icon: Globe2, text: "Remote bookkeeping for the US, Canada, UK and UAE.", tools: ["QuickBooks", "Xero", "Zoho Books"] },
];

export const Cities = () => (
  <section className="section" data-testid="cities-section">
    <div className="wrap">
      <div className="grid gap-8 pb-12 md:grid-cols-12 md:items-center md:pb-16">
        <Reveal className="md:col-span-7">
          <h2 className="h2 coverage-title max-w-2xl">Based in Agra, Working with businesses across India.</h2>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-5">
          <p className="text-[17px] text-bv-charcoal">You do not need to visit the office. Documents, calls and reviews happen online, with the same CA every time.</p>
        </Reveal>
      </div>
      <div className="coverage-grid">
        {LOCATIONS.map(({ title, icon: Icon, text, tools }) => (
          <Reveal key={title} className="coverage-item">
            <Icon className="h-7 w-7 text-bv-blue" strokeWidth={1.5} />
            <h3 className="h3 mt-6">{title}</h3>
            <p className="mt-3 text-[16px] text-bv-charcoal">{text}</p>
            {tools && <div className="mt-5 flex flex-wrap gap-2">
              {tools.map((tool) => <span key={tool} className="rounded-md bg-bv-otint px-2 py-1 text-[13px] font-semibold text-bv-otext">{tool}</span>)}
            </div>}
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
