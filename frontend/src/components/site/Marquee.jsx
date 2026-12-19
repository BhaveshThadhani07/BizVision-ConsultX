// Was a looping outlined-text marquee. Now a static index of the seven areas.
const WORDS = ["Income Tax", "GST", "Company Registration", "Startup Compliance", "Accounting and Bookkeeping", "Virtual CFO", "Audit and Notices"];

export const Marquee = () => (
  <section aria-label="Services we offer" className="border-t border-bv-line" data-testid="services-marquee">
    <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-6">
      <p className="meta mr-2">Seven areas</p>
      {WORDS.map((w) => (
        <a key={w} href="#services" className="text-[15px] text-bv-ink2 transition-colors duration-150 hover:text-bv-ink">{w}</a>
      ))}
    </div>
  </section>
);
