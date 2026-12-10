import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { ease } from "./primitives";

// [CONFIRM] Figures come from the old site and are unverified. Confirm with the client before launch.
const STATS = [
  { n: 8, s: "+", l: "Years of practice" },
  { n: 200, s: "+", l: "Companies registered" },
  { n: 500, s: "+", l: "Clients served" },
  { n: 5000, s: "+", l: "Returns filed" },
];

const Count = ({ to }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, { duration: 1.8, ease, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v.toLocaleString("en-IN")}</span>;
};

export const Stats = () => (
  <section className="dark bg-bv-navy py-16 md:py-24" data-testid="stats-strip">
    <div className="wrap">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <p className="text-sm text-bv-dbody">Markets served: India · United States · Canada · United Kingdom · UAE</p>
      </div>
      <div className="mt-12 grid grid-cols-2 items-end gap-x-6 gap-y-12 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.l} data-testid={`stat-${i}`}>
            <motion.div className={`mb-6 w-full origin-bottom rounded-sm ${i === 3 ? "bg-bv-dlink" : "bg-bv-dline"}`}
              style={{ height: 18 + i * 22 }} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, delay: i * 0.12, ease }} />
            <p className="font-display text-5xl font-extrabold tracking-[-0.03em] text-white md:text-6xl">
              <Count to={s.n} /><span className="text-bv-dorange">{s.s}</span>
            </p>
            <p className="mt-2 text-[15px] text-bv-dbody">{s.l}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
