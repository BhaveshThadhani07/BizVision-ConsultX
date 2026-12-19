import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BookButton, ease } from "./primitives";
import { FIRM } from "./data";

// Illustrative client file. The data is a sample, the promise is real:
// one named CA owns the file and tracks every date on it.
const DEADLINES = [
  { form: "GSTR-1", period: "November", stamp: "Filed 11 Dec", state: "done" },
  { form: "GSTR-3B", period: "November", stamp: "Due 20 Dec", state: "due" },
  { form: "TDS return", period: "Q3", stamp: "Due 31 Jan", state: "next" },
  { form: "Advance tax", period: "4th instalment", stamp: "Due 15 Mar", state: "next" },
];

const FileCard = () => (
  <div className="relative isolate mx-auto w-full max-w-[480px] pt-3" aria-label="Example of a client file at BizVision consultX" role="img">
    <div className="file-sheet" aria-hidden="true" />
    <div className="file-card p-6 sm:p-8">
      <span className="file-tab" aria-hidden="true" />
      <div className="flex items-baseline justify-between gap-4">
        <p className="meta">Client file</p>
        <p className="mono text-[12px] text-bv-ink3">BV / 2026 / 0418</p>
      </div>
      <p className="mt-2 font-display text-[24px] font-medium leading-tight tracking-[-0.01em] text-bv-ink">Your Company Pvt Ltd</p>

      <div className="mt-6 flex items-center gap-4 rounded-xl bg-bv-raised p-4">
        <img src="/img/ca-kushagra-agarwal.png" alt="" width="44" height="44" decoding="async"
          className="h-11 w-11 shrink-0 rounded-full bg-bv-blue object-cover object-top" />
        <div className="min-w-0">
          <p className="text-[15px] font-medium leading-5 text-bv-ink">CA Kushagra Agarwal</p>
          <p className="text-[13px] leading-5 text-bv-ink2">Owns this file · direct line</p>
        </div>
      </div>

      <p className="meta mt-8 mb-1">Coming up on this file</p>
      <div>
        {DEADLINES.map((d) => (
          <div key={d.form} className="file-row">
            <p className="text-[15px] leading-6 text-bv-ink">
              {d.form} <span className="text-bv-ink3">· {d.period}</span>
            </p>
            <span className={`stamp ${d.state === "due" ? "stamp-due" : d.state === "done" ? "stamp-done" : ""}`}>{d.stamp}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const Hero = () => {
  const reduce = useReducedMotion();
  const enter = (i) => (reduce ? {} : {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay: 0.05 + i * 0.05, ease },
  });

  return (
    <section className="hero-section relative" data-testid="hero-section">
      <div className="wrap grid min-h-[calc(100svh-64px)] items-center gap-16 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="lg:col-span-6">
          <motion.h1 className="h1 max-w-[12ch]" data-testid="hero-heading" {...enter(0)}>
            A qualified CA owns your file<span className="sr-only">. </span>
            <span className="mt-2 block text-bv-ink3">You talk to them directly</span>
          </motion.h1>
          <motion.p className="lead mt-8" {...enter(1)}>
            BizVision consultX is a chartered accountancy and business advisory firm led by CA Kushagra Agarwal.
            Tax, GST, company setup, books and CFO advice, prepared around your business. Never from a template.
          </motion.p>
          <motion.div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" {...enter(2)}>
            <BookButton testId="hero-book-btn" />
            <a href={FIRM.wa} target="_blank" rel="noreferrer" data-testid="hero-whatsapp-btn" className="btn btn-secondary">
              <MessageCircle className="h-4 w-4 text-bv-ink3" strokeWidth={1.5} /> WhatsApp us
            </a>
          </motion.div>
          <motion.p className="meta mt-6" {...enter(3)}>
            Replies within 30 minutes on phone and WhatsApp, Monday to Saturday, 9 AM to 9 PM
          </motion.p>
        </div>

        <motion.div className="lg:col-span-6 lg:pl-8" {...enter(2)}>
          <FileCard />
        </motion.div>
      </div>
    </section>
  );
};
