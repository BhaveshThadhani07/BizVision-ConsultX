import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import { Reveal, ease } from "./primitives";
import { SERVICES } from "./data";

const Card = ({ s, i }) => {
  const Icon = s.icon;
  return (
    <motion.article data-testid={`service-card-${s.key}`}
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease }}
      className={`service-rail-card group isolate relative flex h-full flex-col rounded-xl border border-bv-line bg-white p-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-bv-blue ${s.span}`}>
      <span aria-hidden="true" className={`service-rail-outline ${i % 2 === 0 ? "service-rail-outline-orange" : "service-rail-outline-blue"}`} />
      <div className="flex items-start justify-between">
        <Icon className="h-7 w-7 text-bv-blue" strokeWidth={1.5} />
        <span className="font-display text-xs font-bold text-bv-charcoal">0{i + 1}</span>
      </div>
      <h3 className="h3 mt-8">{s.name}</h3>
      <p className="mt-3 text-[15.5px] text-bv-charcoal">{s.text}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {s.items.map((it) => <li key={it} className="rounded-md bg-bv-btint px-2.5 py-1 text-[13px] font-medium text-bv-navy">{it}</li>)}
      </ul>
      {s.intl && (
        <p className="mt-5 border-t border-dashed border-bv-line pt-4 text-[13.5px] text-bv-charcoal">
          <span className="font-semibold text-bv-navy">International:</span> QuickBooks, Xero and Zoho Books for the US, Canada, UK and UAE.
        </p>
      )}
      <a href="#consultation" className="mt-auto flex items-center gap-1.5 pt-7 font-display text-sm font-bold text-bv-otext" data-testid={`service-cta-${s.key}`}>
        Ask about {s.name} <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </motion.article>
  );
};

export const Services = () => {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [travelDistance, setTravelDistance] = useState(0);

  useLayoutEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const measure = () => {
      const tallEnough = window.matchMedia("(min-height: 601px)").matches;
      const track = trackRef.current;
      const viewport = viewportRef.current;
      setTravelDistance(
        tallEnough && !reducedMotionQuery.matches && track && viewport
          ? Math.max(0, track.scrollWidth - viewport.clientWidth)
          : 0,
      );
    };

    measure();
    window.addEventListener("resize", measure);
    reducedMotionQuery.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      reducedMotionQuery.removeEventListener("change", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travelDistance]);

  return (
    <>
      <section
        id="services"
        ref={sectionRef}
        className="services-scroll-section"
        style={{ "--services-scroll-distance": `${travelDistance}px` }}
        data-testid="services-section"
      >
        <div className="services-scroll-sticky">
          <div className="wrap services-scroll-content">
            <Reveal className="mx-auto max-w-4xl text-center">
              <h2 className="h2 services-title">
                Seven areas.<br className="services-title-break" /> One qualified CA on your file.
              </h2>
              <p className="mx-auto mt-6 max-w-3xl text-lg text-bv-charcoal md:text-xl">
                Each engagement starts from your requirement. Documents are prepared for your business, not adapted from someone else's.
              </p>
            </Reveal>
            <div ref={viewportRef} className="services-rail-viewport">
              <motion.div ref={trackRef} style={{ x }} className="services-rail-track">
                {SERVICES.map((s, i) => <Card key={s.key} s={s} i={i} />)}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap services-bottom-cta-wrap">
        <motion.a
          href="#consultation"
          data-testid="service-card-not-sure"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease }}
          className="services-bottom-cta dark group isolate relative flex flex-col gap-6 rounded-xl bg-bv-navy p-7 md:flex-row md:items-center md:justify-between md:p-9"
        >
          <span aria-hidden="true" className="service-rail-outline service-rail-outline-orange" />
          <div className="ticks pointer-events-none absolute inset-0 opacity-[0.35] [filter:invert(1)]" />
          <div className="relative flex items-start gap-5">
            <Compass className="mt-1 h-7 w-7 shrink-0 text-bv-dlink" strokeWidth={1.5} />
            <div>
              <h3 className="h3 text-white">Not sure which one you need?</h3>
              <p className="mt-3 max-w-2xl text-[15.5px] text-bv-dbody">Most first calls start here. Tell us where your business is and what is worrying you. We will tell you what applies, in plain language.</p>
            </div>
          </div>
          <span className="relative inline-flex shrink-0 items-center gap-2 font-display font-bold text-bv-dorange">
            Book a free 30-minute consultation <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </motion.a>
      </div>
    </>
  );
};
