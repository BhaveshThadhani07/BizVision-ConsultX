import { useState } from "react";
import { toast } from "sonner";
import { Loader2, CheckCircle2, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Reveal } from "./primitives";
import { FIRM, ROLES, SERVICE_OPTIONS, TIMELINES } from "./data";

const EMPTY = { full_name: "", email: "", phone: "", role: "", services: [], city: "", description: "", timeline: "", consent: false, website: "" };
const API = process.env.REACT_APP_BACKEND_URL;

export const submitLead = async (lead) => {
  if (!API) throw new Error("The form is not connected yet. Please call or WhatsApp us.");
  const res = await fetch(`${API}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(typeof data?.detail === "string" ? data.detail : "Please check the required fields.");
  return data;
};

const Chips = ({ options, value, onToggle, testId }) => (
  <div className="flex flex-wrap gap-2">
    {options.map((o) => {
      const on = Array.isArray(value) ? value.includes(o) : value === o;
      return <button type="button" key={o} className="chip" aria-pressed={on} onClick={() => onToggle(o)} data-testid={`${testId}-${o.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{o}</button>;
    })}
  </div>
);

const Info = () => (
  <div className="space-y-5 text-[15.5px]">
    <p className="flex gap-3"><Phone className="mt-1 h-4 w-4 shrink-0 text-bv-blue" strokeWidth={1.5} /><a className="font-semibold text-bv-blue" href={`tel:${FIRM.tel}`}>{FIRM.phone}</a></p>
    <p className="flex gap-3"><Mail className="mt-1 h-4 w-4 shrink-0 text-bv-blue" strokeWidth={1.5} /><a className="font-semibold text-bv-blue" href={`mailto:${FIRM.email}`}>{FIRM.email}</a></p>
    <p className="flex gap-3 text-bv-charcoal"><Clock className="mt-1 h-4 w-4 shrink-0 text-bv-blue" strokeWidth={1.5} />{FIRM.hours}</p>
    <p className="flex gap-3 text-bv-charcoal"><MapPin className="mt-1 h-4 w-4 shrink-0 text-bv-blue" strokeWidth={1.5} />{FIRM.address}</p>
  </div>
);

export const LeadForm = () => {
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const toggleService = (s) => setF((p) => ({ ...p, services: p.services.includes(s) ? p.services.filter((x) => x !== s) : [...p.services, s] }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await submitLead({ ...f, role: f.role || null, timeline: f.timeline || null });
      setDone(true);
      setF(EMPTY);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please call or WhatsApp us.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="consultation" className="section bg-bv-btint" data-testid="lead-form-section">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 className="h2">Tell us what you need.</h2>
          <p className="mt-5 text-[16.5px] text-bv-charcoal">We reply to form inquiries within 4 business hours. Messages after hours are answered the next business morning.</p>
          <div className="mt-10"><Info /></div>
          <div className="mt-8 overflow-hidden rounded-xl border border-bv-line bg-white shadow-sm" data-testid="contact-map">
            <iframe
              title="Map showing the BizVision consultX office in Agra"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(FIRM.address)}&output=embed`}
              className="block h-56 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FIRM.address)}`}
              target="_blank"
              rel="noreferrer"
              className="block border-t border-bv-line px-4 py-3 text-sm font-semibold text-bv-blue hover:text-bv-otext"
            >
              Open in Google Maps
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          {done ? (
            <div className="flex min-h-[420px] flex-col items-start justify-center rounded-xl border border-bv-line bg-white p-8 md:p-12" data-testid="lead-form-success">
              <CheckCircle2 className="h-10 w-10 text-bv-blue" strokeWidth={1.5} />
              <h3 className="h3 mt-6">Thank you. Your request is with us.</h3>
              <p className="mt-3 max-w-lg text-bv-charcoal">A member of our team will contact you within 4 business hours to schedule your consultation with CA Kushagra Agarwal.</p>
              <button className="link-t mt-8 py-2" onClick={() => setDone(false)} data-testid="lead-form-reset">Send another request</button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-6 rounded-xl border border-bv-line bg-white p-6 md:grid-cols-2 md:p-10" data-testid="lead-form" noValidate={false}>
              <div className="field"><label htmlFor="full_name">Full name *</label><input id="full_name" type="text" required minLength={2} value={f.full_name} onChange={set("full_name")} autoComplete="name" data-testid="lead-name-input" /></div>
              <div className="field"><label htmlFor="email">Email *</label><input id="email" type="email" required value={f.email} onChange={set("email")} autoComplete="email" data-testid="lead-email-input" /></div>
              <div className="field"><label htmlFor="phone">Phone / WhatsApp *</label><input id="phone" type="tel" required pattern={"[0-9+\\s\\x28\\x29\\x2d]{7,20}"} value={f.phone} onChange={set("phone")} autoComplete="tel" data-testid="lead-phone-input" /></div>
              <div className="field"><label htmlFor="city">City</label><input id="city" type="text" value={f.city} onChange={set("city")} data-testid="lead-city-input" /></div>
              <fieldset className="field md:col-span-2"><legend className="mb-3 font-display text-sm font-bold text-bv-navy">I am a</legend>
                <Chips options={ROLES} value={f.role} onToggle={(o) => setF((p) => ({ ...p, role: p.role === o ? "" : o }))} testId="lead-role" /></fieldset>
              <fieldset className="field md:col-span-2"><legend className="mb-3 font-display text-sm font-bold text-bv-navy">Service needed <span className="font-normal text-bv-charcoal">(choose any)</span></legend>
                <Chips options={SERVICE_OPTIONS} value={f.services} onToggle={toggleService} testId="lead-service" /></fieldset>
              <div className="field md:col-span-2"><label htmlFor="description">Brief description of the requirement</label><textarea id="description" rows={4} maxLength={2000} value={f.description} onChange={set("description")} data-testid="lead-description-input" /></div>
              <fieldset className="field md:col-span-2"><legend className="mb-3 font-display text-sm font-bold text-bv-navy">Timeline</legend>
                <Chips options={TIMELINES} value={f.timeline} onToggle={(o) => setF((p) => ({ ...p, timeline: p.timeline === o ? "" : o }))} testId="lead-timeline" /></fieldset>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} className="absolute left-[-9999px] h-0 w-0 opacity-0" aria-hidden="true" />
              <label className="flex items-start gap-3 text-[14.5px] text-bv-charcoal md:col-span-2">
                <input type="checkbox" required checked={f.consent} onChange={set("consent")} className="mt-1 h-5 w-5 shrink-0 accent-[#004BAD]" data-testid="lead-consent-checkbox" />
                <span>I agree to be contacted by BizVision consultX about this request, and I accept the <a href="#privacy" className="font-semibold text-bv-blue underline">privacy policy</a>. *</span>
              </label>
              <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
                <button type="submit" disabled={busy} className="btn btn-primary disabled:opacity-60" data-testid="lead-submit-btn">
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Request my free consultation
                </button>
                <p className="text-[13px] text-bv-charcoal">Fields marked * are required.</p>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
};
