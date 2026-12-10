import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { UserCheck, FileSignature, CalendarClock, PhoneCall, Shield } from "lucide-react";
import { Reveal, ease } from "./primitives";

const POINTS = [
  { icon: UserCheck, t: "A named CA on every file", d: "Only qualified professionals with valid degrees are responsible for client work. You know who that person is from day one." },
  { icon: FileSignature, t: "A written proposal first", d: "Scope, timeline and fee in writing before you commit. No surprises on the invoice." },
  { icon: CalendarClock, t: "Deadlines tracked for you", d: "We track every filing date and follow up for documents before it becomes urgent." },
  { icon: PhoneCall, t: "Direct access", d: "Phone, WhatsApp and email of the professional handling your file. No call centre in between." },
];

const ProofPoint = ({ p, i, progress }) => {
  const y = useSpring(
    useTransform(progress, [0, 1], [12 - i * 8, -12 + i * 8]),
    { stiffness: 80, damping: 24, mass: 0.6 },
  );
  return (
    <motion.li data-testid={`proof-point-${i}`}
      initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: i * 0.08, ease }} style={{ y }}
      className="group grid grid-cols-[auto_1fr] gap-x-6 border-t border-bv-navy/15 py-8 last:border-b">
      <span className="font-display text-sm font-bold text-bv-otext">0{i + 1}</span>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-bv-navy md:text-2xl">{p.t}</h3>
          <p className="mt-2 max-w-lg text-[16px] text-bv-charcoal">{p.d}</p>
        </div>
        <p.icon className="h-7 w-7 shrink-0 text-bv-blue transition-transform duration-500 group-hover:rotate-[-8deg]" strokeWidth={1.5} />
      </div>
    </motion.li>
  );
};

export const Proof = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

  return (
    <section ref={sectionRef} className="section bg-bv-btint" data-testid="proof-section">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="h2">Four things we put in writing. One we stand behind.</h2>
            <p className="mt-6 text-[17px] text-bv-charcoal">We compete on quality, expertise and value. Not on being the cheapest quote you will get this week.</p>
          </Reveal>
          <Reveal delay={0.1} className="dark mt-10 rounded-xl border-2 border-bv-orange bg-bv-navy p-7">
            <div data-testid="compliance-shield-card">
              <Shield className="h-8 w-8 text-bv-dorange" strokeWidth={1.5} />
              <h3 className="h3 mt-6 text-white">Complete Compliance Shield</h3>
              <p className="mt-3 text-[15.5px] text-bv-dbody">If a notice relates to a return BizVision consultX filed, we handle the response at no extra cost.</p>
              <p className="mt-4 text-[13px] text-bv-dbody/80">Terms and exclusions are set out in your proposal.</p>
            </div>
          </Reveal>
        </div>
        <ol className="lg:col-span-7">
          {POINTS.map((p, i) => <ProofPoint key={p.t} p={p} i={i} progress={scrollYProgress} />)}
        </ol>
      </div>
    </section>
  );
};
