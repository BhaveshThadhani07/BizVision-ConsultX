import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { ease } from "./primitives";
import { AUDIENCES } from "./data";

export const Audiences = () => {
  const [active, setActive] = useState(AUDIENCES[0].key);
  const a = AUDIENCES.find((x) => x.key === active);
  return (
    <section id="who" className="section bg-bv-btint" data-testid="audiences-section">
      <div className="wrap">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="h2">Built first for founders and business owners.</h2>
          <p className="mx-auto mt-5 max-w-3xl text-[17px] text-bv-charcoal">Individuals and international clients are welcome too. Choose the one that sounds most like you.</p>
        </div>
        <div role="tablist" aria-label="Client types" className="mt-12 flex flex-wrap justify-center gap-2">
          {AUDIENCES.map((x, i) => (
            <button key={x.key} role="tab" aria-selected={active === x.key} data-testid={`audience-tab-${x.key}`} onClick={() => setActive(x.key)}
              className={`audience-tab relative isolate shrink-0 rounded-lg px-5 py-3 font-display text-[15px] font-bold transition-colors duration-300 ${active === x.key ? "text-white" : "text-bv-navy hover:bg-white"}`}>
              <span aria-hidden="true" className={`audience-tab-outline ${i % 2 === 0 ? "audience-tab-outline-left" : "audience-tab-outline-right"}`} />
              {active === x.key && <motion.span layoutId="aud-pill" className="absolute inset-0 rounded-lg bg-bv-navy" transition={{ duration: 0.45, ease }} />}
              <span className="relative z-10">{x.tab}</span>
            </button>
          ))}
        </div>
        <div className="relative mt-8 min-h-[320px] overflow-hidden rounded-xl border border-bv-line bg-white md:min-h-[260px]">
          <AnimatePresence initial={false}>
            <motion.div key={a.key} role="tabpanel" data-testid="audience-panel" className="grid gap-8 p-7 md:grid-cols-12 md:p-10"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, position: "absolute", inset: 0 }} transition={{ duration: 0.45, ease }}>
              <div className="md:col-span-7">
                <h3 className="h3">{a.title}</h3>
                <p className="mt-4 text-[16.5px] text-bv-charcoal">{a.text}</p>
                <a href="#consultation" className="link-t mt-7 inline-block py-2">Talk to a CA about this</a>
              </div>
              <ul className="space-y-3 md:col-span-5">
                {a.needs.map((n) => (
                  <li key={n} className="flex items-center gap-3 border-b border-bv-line pb-3 text-[15.5px] font-medium text-bv-ink">
                    <Check className="h-4 w-4 text-bv-blue" strokeWidth={2} />{n}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
