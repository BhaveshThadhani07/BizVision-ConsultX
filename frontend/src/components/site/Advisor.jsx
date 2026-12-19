import { Phone, Mail, MessageCircle } from "lucide-react";
import { FIRM } from "./data";

const CONTACTS = [
  { href: `tel:${FIRM.tel}`, icon: Phone, label: FIRM.phone, testId: "advisor-call" },
  { href: FIRM.wa, icon: MessageCircle, label: "WhatsApp", testId: "advisor-whatsapp", external: true },
  { href: `mailto:${FIRM.email}`, icon: Mail, label: FIRM.email, testId: "advisor-email" },
];

export const Advisor = () => (
  <section id="advisor" className="section" data-testid="advisor-section">
    <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-bv-blue" data-testid="advisor-photo-slot">
          <img src="/img/ca-kushagra-agarwal.png" alt="CA Kushagra Agarwal, founder and lead advisor"
            width="768" height="963" className="h-full w-full object-cover object-[center_80%]" loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="lg:col-span-7">
        <h2 className="h2 max-w-[18ch]">You will know the name of the person doing your work</h2>
        <div className="mt-10 border-t border-bv-line pt-8">
          <h3 className="h3">CA Kushagra Agarwal</h3>
          <p className="body-2 mt-1">Chartered Accountant · Founder and lead advisor</p>
          <p className="lead mt-6">
            Kushagra takes every first conversation personally and stays involved in the key decisions on your file.
            Day-to-day work is handled by qualified professionals, and you get their contact details too.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-8">
            {CONTACTS.map(({ href, icon: Icon, label, testId, external }) => (
              <a key={testId} href={href} data-testid={testId} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="tnum flex items-center gap-2 text-[15px] font-medium text-bv-ink transition-colors duration-150 hover:text-bv-otext">
                <Icon className="h-4 w-4 text-bv-ink3" strokeWidth={1.5} />{label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
