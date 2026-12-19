import { ArrowRight } from "lucide-react";

export const ease = [0.22, 1, 0.36, 1];

// Content renders immediately. The old scroll reveals left whole sections blank
// for seconds; the page now has one entrance on load (the hero) and nothing else.
export const Reveal = ({ children, className = "", as: Tag = "div" }) => (
  <Tag className={className}>{children}</Tag>
);

export const BookButton = ({ testId, label = "Book a free 30-minute consultation", className = "", size = "" }) => (
  <a href="#consultation" data-testid={testId} className={`btn btn-primary ${size} ${className}`}>
    {label} <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
  </a>
);

export const SectionHead = ({ title, lead, className = "" }) => (
  <div className={`grid gap-6 lg:grid-cols-12 lg:items-end ${className}`}>
    <h2 className="h2 lg:col-span-7">{title}</h2>
    {lead && <p className="lead lg:col-span-5">{lead}</p>}
  </div>
);
