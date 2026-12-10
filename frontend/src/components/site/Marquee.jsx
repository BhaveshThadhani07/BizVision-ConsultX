const WORDS = ["Income Tax", "GST", "Company Registration", "Startup Compliance", "Accounting and Bookkeeping", "Virtual CFO", "Audit and Notices"];

const Row = () => (
  <div className="flex shrink-0 items-center" aria-hidden="true">
    {WORDS.map((w, i) => (
      <span key={w} className="flex items-center">
        <span className={`font-display text-[26px] font-extrabold tracking-[-0.03em] md:text-[40px] ${i % 2 ? "outline-text" : "text-bv-navy"}`}>{w}</span>
        <span className="mx-5 inline-block h-2.5 w-2.5 rotate-45 bg-bv-orange md:mx-8" />
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section aria-label="Services we offer" className="marquee overflow-hidden border-y border-bv-line bg-bv-otint py-4 md:py-5" data-testid="services-marquee">
    <p className="sr-only">{WORDS.join(", ")}</p>
    <div className="marquee-track"><Row /><Row /></div>
  </section>
);
