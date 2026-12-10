import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { BookButton, ease } from "./primitives";
import { FIRM, SERVICE_OPTIONS } from "./data";
import { submitLead } from "./LeadForm";

const LINES = ["A qualified CA", "owns your file.", "You talk to them directly."];
const EMPTY_HERO_LEAD = { full_name: "", email: "", phone: "", service: "", consent: false };

export const Hero = () => {
  const [lead, setLead] = useState(EMPTY_HERO_LEAD);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const reduceMotion = useReducedMotion();
  const updateLead = (key) => (event) => {
    setLead((current) => ({ ...current, [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      await submitLead({
        full_name: lead.full_name,
        email: lead.email,
        phone: lead.phone,
        role: null,
        services: [lead.service],
        city: "",
        description: "",
        timeline: null,
        consent: lead.consent,
        website: "",
      });
      setDone(true);
      setLead(EMPTY_HERO_LEAD);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please call or WhatsApp us.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="dark hero-section relative isolate overflow-hidden bg-bv-navy pb-0 pt-10 lg:pt-16 text-white" data-testid="hero-section">
      <video className="hero-background-video" autoPlay muted loop playsInline aria-hidden="true" tabIndex="-1">
        <source src="/videos/7581172-hd_1920_1080_30fps.mp4" type="video/mp4" />
      </video>
      <div className="hero-video-overlay pointer-events-none absolute inset-0" />
      <div className="ticks pointer-events-none absolute inset-0 opacity-30 [filter:invert(1)] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h1 className="h1 mt-7" data-testid="hero-heading">
            {LINES.map((l, i) => (
              <span key={l} className="line-mask">
                <motion.span className={`block ${i === 2 ? "hero-accent" : ""}`} initial={{ y: "110%" }} animate={{ y: "0%" }}
                  transition={{ duration: 1.05, delay: 0.15 + i * 0.13, ease }}>
                  {i === 1 ? <>owns <span className="relative inline-block">your file.<motion.span className="absolute -bottom-1 left-0 h-[5px] w-full origin-left bg-bv-orange" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 1.05, ease }} /></span></> : l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75, ease }}>
            <p className="mt-8 max-w-[560px] text-[17px] text-bv-dbody md:text-lg">
              BizVision consultX is a chartered accountancy and business advisory firm led by CA Kushagra Agarwal.
              Tax, GST, company setup, books and CFO advice, prepared around your business. Never from a template.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <BookButton testId="hero-book-btn" />
              <a href={FIRM.wa} target="_blank" rel="noreferrer" data-testid="hero-whatsapp-btn" className="btn btn-secondary">
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} /> WhatsApp {FIRM.phone}
              </a>
            </div>
            <p className="mt-6 text-sm text-bv-dbody">Replies within 30 minutes, {FIRM.hours.replace(" IST", "")}.</p>
          </motion.div>
        </div>

        <div className="relative mt-6 lg:col-span-5 lg:self-end">
          <motion.div
            className="hero-contact-card relative rounded-2xl border border-white/60 bg-white p-5 shadow-[0_28px_70px_-24px_rgba(10,31,68,.6)] sm:p-7"
            initial={reduceMotion ? false : { opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45, ease }}
          >
            {done ? (
              <div className="flex min-h-[360px] flex-col items-start justify-center" data-testid="hero-contact-success">
                <CheckCircle2 className="h-10 w-10 text-bv-blue" strokeWidth={1.5} />
                <h2 className="h3 mt-6">Thanks. We have your request.</h2>
                <p className="mt-3 text-[15px] text-bv-charcoal">Our team will contact you within 4 business hours.</p>
                <button className="link-t mt-6 py-2" onClick={() => setDone(false)} data-testid="hero-contact-reset">Send another request</button>
              </div>
            ) : (
              <>
                <div className="mb-4 sm:mb-6">
                  <h2 className="h3">Talk to a CA about your business</h2>
                  <p className="mt-2 text-sm text-bv-charcoal">Share a few details and we’ll be in touch.</p>
                </div>
                <form onSubmit={submit} className="grid gap-3 sm:gap-4 sm:grid-cols-2" data-testid="hero-contact-form">
                  <div className="field">
                    <label htmlFor="hero-full-name">Full name *</label>
                    <input id="hero-full-name" type="text" required minLength={2} value={lead.full_name} onChange={updateLead("full_name")} autoComplete="name" data-testid="hero-contact-name" />
                  </div>
                  <div className="field">
                    <label htmlFor="hero-phone">Phone / WhatsApp *</label>
                    <input id="hero-phone" type="tel" required pattern={"[0-9+\\s\\x28\\x29\\x2d]{7,20}"} value={lead.phone} onChange={updateLead("phone")} autoComplete="tel" data-testid="hero-contact-phone" />
                  </div>
                  <div className="field">
                    <label htmlFor="hero-email">Email *</label>
                    <input id="hero-email" type="email" required value={lead.email} onChange={updateLead("email")} autoComplete="email" data-testid="hero-contact-email" />
                  </div>
                  <div className="field">
                    <label htmlFor="hero-service">Service needed *</label>
                    <select id="hero-service" required value={lead.service} onChange={updateLead("service")} data-testid="hero-contact-service">
                      <option value="">Choose one</option>
                      {SERVICE_OPTIONS.map((service) => <option key={service} value={service}>{service}</option>)}
                    </select>
                  </div>
                  <label className="flex items-start gap-2 text-[12px] leading-snug text-bv-charcoal sm:col-span-2">
                    <input type="checkbox" required checked={lead.consent} onChange={updateLead("consent")} className="mt-0.5 h-4 w-4 shrink-0 accent-[#004BAD]" data-testid="hero-contact-consent" />
                    <span>I agree to be contacted about this request and accept the <a href="#privacy" className="font-semibold text-bv-blue underline">privacy policy</a>.</span>
                  </label>
                  <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-60 sm:col-span-2" data-testid="hero-contact-submit">
                    {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    {busy ? "Sending request..." : "Request a call back"}
                  </button>
                  <p className="text-center text-xs text-bv-charcoal sm:col-span-2">No obligation. Your details stay with our team.</p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
