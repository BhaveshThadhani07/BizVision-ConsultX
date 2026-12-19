import { useState } from "react";
import { Check } from "lucide-react";
import { BookButton, SectionHead } from "./primitives";
import { AUDIENCES } from "./data";

export const Audiences = () => {
  const [active, setActive] = useState(AUDIENCES[0].key);
  const a = AUDIENCES.find((x) => x.key === active);
  return (
    <section id="who" className="section" data-testid="audiences-section">
      <div className="wrap">
        <SectionHead
          title="Built first for founders and business owners"
          lead="Individuals and international clients are welcome too. Choose the one that sounds most like you."
        />
        <div role="tablist" aria-label="Client types" className="mt-12 inline-flex max-w-full flex-wrap gap-1 rounded-xl bg-bv-raised p-1">
          {AUDIENCES.map((x) => {
            const on = active === x.key;
            return (
              <button key={x.key} role="tab" aria-selected={on} data-testid={`audience-tab-${x.key}`} onClick={() => setActive(x.key)}
                className={`h-10 rounded-lg px-4 text-[15px] font-medium transition-colors duration-150 ${on ? "bg-white text-bv-ink shadow-[0_1px_2px_rgba(10,31,68,.08)]" : "text-bv-ink2 hover:text-bv-ink"}`}>
                {x.tab}
              </button>
            );
          })}
        </div>
        <div role="tabpanel" data-testid="audience-panel" className="surface mt-4 grid gap-10 p-6 md:grid-cols-12 md:p-10">
          <div className="md:col-span-7">
            <h3 className="h3">{a.title}</h3>
            <p className="lead mt-4">{a.text}</p>
            <BookButton label="Talk to a CA about this" className="mt-8" />
          </div>
          <ul className="md:col-span-5">
            {a.needs.map((n) => (
              <li key={n} className="flex items-center gap-3 border-b border-bv-line py-3 text-[15px] text-bv-ink first:pt-0">
                <Check className="h-4 w-4 shrink-0 text-bv-ink3" strokeWidth={1.5} />{n}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
