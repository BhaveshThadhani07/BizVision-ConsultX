import { motion } from "framer-motion";
import { BookButton, Reveal, ease } from "./primitives";

const STEPS = [
  { t: "A free 30-minute consultation", d: "Speak with CA Kushagra Agarwal. Explain where your business is and what you need. No preparation required." },
  { t: "A written proposal", d: "Scope, timeline and fee, in writing. You decide with everything in front of you." },
  { t: "Your CA takes the file", d: "A named professional owns the work, tracks your deadlines and follows up before anything is due." },
];

export const Process = () => (
  <section id="process" className="section border-t border-bv-line" data-testid="process-section">
    <div className="wrap">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="h2">Three steps.<br />Nothing hidden between them.</h2>
      </Reveal>
      <div className="relative mt-12 grid gap-6 md:mt-16 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <div key={s.t} className="relative max-md:!mt-0" style={{ marginTop: `${i * 32}px` }}>
            <span aria-hidden="true"
              className={`absolute -inset-1 rounded-xl border-2 ${i === 1 ? "rotate-[1deg] border-bv-blue" : "rotate-[-1deg] border-bv-orange"} transition-transform duration-500`} />
            <motion.div data-testid={`process-step-${i + 1}`}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: i * 0.15, ease }}
              className="relative rounded-xl border border-bv-line bg-white p-7">
              <div className="flex items-end gap-1.5">
                {[0, 1, 2].map((b) => (
                  <span key={b} className={`w-2.5 rounded-sm ${b <= i ? (b === i ? "bg-bv-orange" : "bg-bv-navy") : "bg-bv-line"}`} style={{ height: 10 + b * 10 }} />
                ))}
                <span className="ml-3 font-display text-sm font-bold text-bv-charcoal">Step {i + 1}</span>
              </div>
              <h3 className="h3 mt-7">{s.t}</h3>
              <p className="mt-3 text-[16px] text-bv-charcoal">{s.d}</p>
            </motion.div>
          </div>
        ))}
      </div>
      <div className="mt-14 flex flex-col items-center gap-3 text-center">
        <BookButton testId="process-book-btn" />
        <a href="#faq" className="link-t px-1 py-2" data-testid="process-faq-link">Read the common questions</a>
      </div>
    </div>
  </section>
);
