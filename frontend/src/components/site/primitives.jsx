import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const ease = [0.2, 0.7, 0.2, 1];

export const Reveal = ({ children, delay = 0, y = 24, className = "", as = "div" }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </M>
  );
};

export const BookButton = ({ testId, label = "Book a free 30-minute consultation", className = "" }) => (
  <a href="#consultation" data-testid={testId} className={`btn btn-primary ${className}`}>
    {label} <ArrowRight className="arr h-4 w-4" strokeWidth={2} />
  </a>
);

export const SectionHead = ({ title, lead, className = "" }) => (
  <div className={`grid gap-6 lg:grid-cols-12 lg:items-start ${className}`}>
    <Reveal className="lg:col-span-7">
      <h2 className="h2">{title}</h2>
    </Reveal>
    {lead && (
      <Reveal delay={0.1} className="lg:col-span-5">
        <p className="text-[17px] text-bv-charcoal">{lead}</p>
      </Reveal>
    )}
  </div>
);
