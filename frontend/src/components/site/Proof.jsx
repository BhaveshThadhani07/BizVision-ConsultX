import { UserCheck, FileSignature, CalendarClock, PhoneCall, Shield } from "lucide-react";

const POINTS = [
  { icon: UserCheck, t: "A named CA on every file", d: "Only qualified professionals with valid degrees are responsible for client work. You know who that person is from day one." },
  { icon: FileSignature, t: "A written proposal first", d: "Scope, timeline and fee in writing before you commit. No surprises on the invoice." },
  { icon: CalendarClock, t: "Deadlines tracked for you", d: "We track every filing date and follow up for documents before it becomes urgent." },
  { icon: PhoneCall, t: "Direct access", d: "Phone, WhatsApp and email of the professional handling your file. No call centre in between." },
];

export const Proof = () => (
  <section className="section" data-testid="proof-section">
    <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5 lg:pr-8">
        <h2 className="h2">Four things we put in writing, one we stand behind</h2>
        <p className="lead mt-6">We compete on quality, expertise and value. Not on being the cheapest quote you will get this week.</p>
        <div className="surface mt-10 p-6 md:p-8" data-testid="compliance-shield-card">
          <div className="flex items-center gap-3">
            <Shield className="h-[18px] w-[18px] text-bv-otext" strokeWidth={1.5} />
            <h3 className="h3">Complete Compliance Shield</h3>
          </div>
          <p className="body-2 mt-4">If a notice relates to a return BizVision consultX filed, we handle the response at no extra cost.</p>
          <p className="meta mt-4">Terms and exclusions are set out in your proposal</p>
        </div>
      </div>
      <ol className="border-b border-bv-line lg:col-span-7">
        {POINTS.map((p, i) => (
          <li key={p.t} data-testid={`proof-point-${i}`} className="grid grid-cols-[32px_1fr] gap-x-4 border-t border-bv-line py-8 sm:grid-cols-[48px_1fr_auto] sm:gap-x-6">
            <span className="mono pt-1 text-[13px] text-bv-ink3">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="h3">{p.t}</h3>
              <p className="body-2 mt-2 max-w-lg">{p.d}</p>
            </div>
            <p.icon className="hidden h-[18px] w-[18px] text-bv-ink3 sm:block" strokeWidth={1.5} />
          </li>
        ))}
      </ol>
    </div>
  </section>
);
