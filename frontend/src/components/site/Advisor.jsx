import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { Reveal, ease } from "./primitives";
import { FIRM } from "./data";

export const Advisor = () => (
  <section id="advisor" className="section" data-testid="advisor-section">
    <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="relative lg:col-span-5">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
        <motion.div variants={{ hidden: { clipPath: "inset(0% 0% 100% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)" } }}
          transition={{ duration: 1.2, ease }}>
          <div className="photo-slot relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-bv-line" data-testid="advisor-photo-slot">
            <img src="/img/ca-kushagra-agarwal.png" alt="CA Kushagra Agarwal, founder and lead advisor"
              className="h-full w-full object-cover object-[center_80%]" loading="lazy" decoding="async" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bv-navy/25 to-transparent" />
            <span className="absolute left-4 top-4 h-6 w-6 border-l-2 border-t-2 border-bv-orange" />
            <span className="absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-bv-orange" />
          </div>
        </motion.div>
        </motion.div>
        <div className="ruler mt-4" />
      </div>
      <div className="lg:col-span-7">
        <Reveal>
          <h2 className="h2">You will know the name of the person doing your work.</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 rounded-xl border border-bv-line bg-white p-7 md:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="h3">CA Kushagra Agarwal</h3>
            <span className="rounded-full bg-bv-otint px-3 py-1 font-display text-xs font-bold text-bv-otext">Chartered Accountant</span>
          </div>
          <p className="mt-1 text-[15px] font-medium text-bv-blue">Founder and lead advisor</p>
          <p className="mt-5 text-[16.5px] text-bv-charcoal">
            Kushagra takes every first conversation personally and stays involved in the key decisions on your file.
            Day-to-day work is handled by qualified professionals, and you get their contact details too.
          </p>
          <div className="mt-7 grid gap-3 border-t border-dashed border-bv-line pt-6 sm:grid-cols-3">
            <a href={`tel:${FIRM.tel}`} data-testid="advisor-call" className="flex items-center gap-2 text-[15px] font-semibold text-bv-blue hover:text-bv-otext"><Phone className="h-4 w-4" strokeWidth={1.5} />Call</a>
            <a href={FIRM.wa} target="_blank" rel="noreferrer" data-testid="advisor-whatsapp" className="flex items-center gap-2 text-[15px] font-semibold text-bv-blue hover:text-bv-otext"><MessageCircle className="h-4 w-4" strokeWidth={1.5} />WhatsApp</a>
            <a href={`mailto:${FIRM.email}`} data-testid="advisor-email" className="flex items-center gap-2 text-[15px] font-semibold text-bv-blue hover:text-bv-otext"><Mail className="h-4 w-4" strokeWidth={1.5} />{FIRM.email}</a>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
