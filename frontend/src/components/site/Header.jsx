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
    <header id="top" className="sticky top-0 z-50 border-b border-bv-line bg-bv-paper/95 backdrop-blur-sm">
      <div className="wrap flex h-16 items-center justify-between gap-8">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} data-testid={`nav-${h.slice(1)}`} className="whitespace-nowrap text-[15px] font-medium text-bv-ink2 transition-colors duration-150 hover:text-bv-ink">
              {l}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-6 xl:flex">
          <a href={`tel:${FIRM.tel}`} data-testid="header-phone" className="tnum flex items-center gap-2 whitespace-nowrap text-[15px] font-medium text-bv-ink transition-colors duration-150 hover:text-bv-otext">
            <Phone className="h-4 w-4 text-bv-ink3" strokeWidth={1.5} /> {FIRM.phone}
          </a>
          <BookButton testId="header-book-btn" label="Book a consultation" size="btn-sm" />
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-bv-line xl:hidden" aria-expanded={open} aria-label="Menu"
          data-testid="mobile-menu-toggle" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-5 w-5 text-bv-ink" strokeWidth={1.5} /> : <Menu className="h-5 w-5 text-bv-ink" strokeWidth={1.5} />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="wrap flex flex-col pb-4 xl:hidden" data-testid="mobile-menu">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="border-b border-bv-line py-4 text-[16px] font-medium text-bv-ink">{l}</a>
          ))}
          <a href={`tel:${FIRM.tel}`} className="tnum py-4 font-medium text-bv-ink">{FIRM.phone}</a>
        </nav>
      )}
    </header>
  );
};
