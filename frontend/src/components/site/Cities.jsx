import { Globe2, MapPin } from "lucide-react";
import { SectionHead } from "./primitives";

const LOCATIONS = [
  { title: "Delhi / NCR", icon: MapPin, text: "Founders and growing companies across Delhi, Gurugram and Noida. Video calls, WhatsApp, and a CA a few hours away." },
  { title: "Bengaluru", icon: MapPin, text: "Startup setup, DPIIT registration and investor-ready books for early-stage teams." },
  { title: "Indore", icon: MapPin, text: "GST, income tax and bookkeeping for business owners and self-employed professionals." },
  { title: "International", icon: Globe2, text: "Remote bookkeeping for the US, Canada, UK and UAE.", tools: "QuickBooks · Xero · Zoho Books" },
];

export const Cities = () => (
  <section className="section" data-testid="cities-section">
    <div className="wrap">
      <SectionHead
        title="Based in Agra, working with businesses across India"
        lead="You do not need to visit the office. Documents, calls and reviews happen online, with the same CA every time."
      />
      <div className="coverage-grid mt-16">
        {LOCATIONS.map(({ title, icon: Icon, text, tools }) => (
          <div key={title} className="coverage-item">
            <Icon className="h-[18px] w-[18px] text-bv-ink3" strokeWidth={1.5} />
            <h3 className="h3 mt-6">{title}</h3>
            <p className="body-2 mt-3">{text}</p>
            {tools && <p className="mono mt-4 text-[12px] text-bv-ink3">{tools}</p>}
          </div>
        ))}
      </div>
    </div>
  </section>
);
