import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BookButton, ease } from "./primitives";
import { FIRM } from "./data";

export const CtaBand = () => (
  <section className="dark relative overflow-hidden bg-bv-navy py-20 md:py-28" data-testid="cta-band">
    <div className="absolute inset-x-0 bottom-0 flex h-full items-end justify-end gap-3 pr-6 opacity-60 md:gap-5 md:pr-16" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span key={i} className={`w-6 origin-bottom rounded-t-sm md:w-12 ${i === 4 ? "bg-bv-dlink" : "bg-bv-card"}`} style={{ height: `${18 + i * 15}%` }}
          initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1, delay: 0.2 + i * 0.1, ease }} />
      ))}
    </div>
    <div className="wrap relative">
      <h2 className="h2 max-w-3xl text-white md:text-5xl">Start with a conversation, not a contract.</h2>
      <p className="mt-6 max-w-xl text-[17px] text-bv-dbody">Tell us what you need. If we are the right fit, you get a written proposal. If not, we will say so.</p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <BookButton testId="cta-band-book-btn" />
        <a href={FIRM.wa} target="_blank" rel="noreferrer" className="btn btn-secondary" data-testid="cta-band-whatsapp">
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} /> Message on WhatsApp
        </a>
      </div>
    </div>
  </section>
);
