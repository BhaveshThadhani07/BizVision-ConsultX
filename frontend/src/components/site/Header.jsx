import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { BookButton } from "./primitives";
import { FIRM } from "./data";

const NAV = [
  ["Services", "#services"], ["How we work", "#process"], ["Who we help", "#who"],
  ["Your CA", "#advisor"], ["FAQ", "#faq"],
];

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-bv-line bg-white shadow-[0_8px_24px_-18px_rgba(10,31,68,.45)]">
      <div className="wrap flex h-[60px] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-8 xl:flex">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} data-testid={`nav-${h.slice(1)}`} className="group relative font-display text-[15px] font-semibold text-bv-navy">
              {l}
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-bv-orange transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-5 xl:flex">
          <a href={`tel:${FIRM.tel}`} data-testid="header-phone" className="flex items-center gap-2 font-display text-[15px] font-bold text-bv-blue">
            <Phone className="h-4 w-4" strokeWidth={1.5} /> {FIRM.phone}
          </a>
          <BookButton testId="header-book-btn" label="Book a consultation" />
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-bv-line xl:hidden" aria-expanded={open} aria-label="Menu"
          data-testid="mobile-menu-toggle" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-5 w-5 text-bv-navy" /> : <Menu className="h-5 w-5 text-bv-navy" />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="wrap flex flex-col gap-1 pb-6 xl:hidden" data-testid="mobile-menu">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="border-b border-bv-line py-4 font-display text-lg font-bold text-bv-navy">{l}</a>
          ))}
          <a href={`tel:${FIRM.tel}`} className="py-4 font-display font-bold text-bv-blue">{FIRM.phone}</a>
        </nav>
      )}
    </header>
  );
};
