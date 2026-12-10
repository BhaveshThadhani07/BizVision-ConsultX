import { Instagram, Heart } from "lucide-react";
import { Logo } from "./Logo";
import { FIRM } from "./data";

const COLS = [
  ["Services", ["Income Tax", "GST", "Company Registration", "Startup Compliance", "Accounting and Bookkeeping", "Virtual CFO", "Audit and Notices"].map((s) => [s, "#services"])],
  ["Firm", [["How we work", "#process"], ["Who we help", "#who"], ["Your CA", "#advisor"], ["FAQ", "#faq"], ["Book a consultation", "#consultation"]]],
  ["Legal", [["Privacy policy", "#privacy"], ["Terms", "#terms"], ["Disclaimer", "#disclaimer"], ["Cookie policy", "#cookies"]]],
];

export const Footer = () => (
  <footer className="dark bg-bv-navy pb-28 pt-20 text-bv-dbody lg:pb-12" data-testid="site-footer">
    <div className="wrap">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo chip />
          <p className="mt-6 max-w-xs text-[15px]">{FIRM.address}</p>
          <p className="mt-3 text-[15px]">{FIRM.hours}</p>
          <div className="mt-6 space-y-1 text-[15px]">
            <a href={`tel:${FIRM.tel}`} className="block font-semibold text-bv-dlink hover:text-white">{FIRM.phone}</a>
            <a href={`mailto:${FIRM.email}`} className="block font-semibold text-bv-dlink hover:text-white">{FIRM.email}</a>
            <a href={FIRM.insta} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-semibold text-bv-dlink hover:text-white" data-testid="footer-instagram">
              <Instagram className="h-4 w-4" strokeWidth={1.5} /> @bizvisionconsultx
            </a>
          </div>
        </div>
        {COLS.map(([h, links]) => (
          <nav key={h} aria-label={h} className="lg:col-span-2 [&:nth-child(2)]:lg:col-span-3 [&:nth-child(2)]:lg:col-start-6">
            <p className="font-display text-[13px] font-bold uppercase tracking-[0.1em] text-white">{h}</p>
            <ul className="mt-5 space-y-3 text-[15px]">
              {links.map(([l, href]) => <li key={l}><a href={href} className="transition-colors hover:text-white">{l}</a></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <p className="mt-14 flex items-start gap-2 border-t border-bv-dline pt-6 text-[14px]" data-testid="footer-pledge">
        <Heart className="mt-0.5 h-4 w-4 shrink-0 text-bv-dorange" strokeWidth={1.5} />
        1% of every engagement fee goes to children's education and environmental sustainability programs.
      </p>
      <div className="mt-6 flex flex-col justify-between gap-3 text-[13px] md:flex-row">
        <p>© {new Date().getFullYear()} BizVision consultX. All rights reserved.</p>
        <p className="max-w-xl md:text-right">Content on this site is general information, not advice for a specific case.</p>
      </div>
    </div>
  </footer>
);
