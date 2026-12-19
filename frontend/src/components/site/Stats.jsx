// [CONFIRM] Figures come from the old site and are unverified. Confirm with the client before launch,
// then remove the footnote below.
const STATS = [
  { n: "8+", l: "Years of practice" },
  { n: "200+", l: "Companies registered" },
  { n: "500+", l: "Clients served" },
  { n: "5,000+", l: "Returns filed" },
];

export const Stats = () => (
  <section className="dark bg-bv-navy py-16 md:py-24" data-testid="stats-strip">
    <div className="wrap">
      <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.l} className={i > 0 ? "lg:border-l lg:border-bv-navyline lg:pl-8" : ""} data-testid={`stat-${i}`}>
            <p className="tnum font-display text-[44px] font-medium leading-none tracking-[-0.02em] text-bv-onnavy md:text-[56px]">{s.n}</p>
            <p className="mt-4 text-[15px] text-bv-onnavy2">{s.l}</p>
          </div>
        ))}
      </div>
      <div className="mt-16 flex flex-col justify-between gap-2 border-t border-bv-navyline pt-6 text-[13px] text-bv-onnavy2 md:flex-row">
        <p>Markets served: India · United States · Canada · United Kingdom · UAE</p>
        <p className="mono" data-testid="stats-confirm-note">[figures to confirm before launch]</p>
      </div>
    </div>
  </section>
);
