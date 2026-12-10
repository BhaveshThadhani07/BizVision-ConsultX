import { useEffect } from "react";
import Lenis from "lenis";
import { MessageCircle } from "lucide-react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Stats } from "@/components/site/Stats";
import { Services } from "@/components/site/Services";
import { Proof } from "@/components/site/Proof";
import { Advisor } from "@/components/site/Advisor";
import { Process } from "@/components/site/Process";
import { Audiences } from "@/components/site/Audiences";
import { Cities } from "@/components/site/Cities";
import { Faq } from "@/components/site/Faq";
import { LeadForm } from "@/components/site/LeadForm";
import { Footer } from "@/components/site/Footer";
import { MobileBar } from "@/components/site/MobileBar";
import { CookieNotice } from "@/components/site/CookieNotice";

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -64 } });
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  return (
    <div className="bv-root">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <Proof />
        <Advisor />
        <Process />
        <Audiences />
        <Cities />
        <Faq />
        <LeadForm />
      </main>
      <Footer />
      <MobileBar />
      <CookieNotice />
      <a href="https://wa.me/919536301255" target="_blank" rel="noreferrer" className="whatsapp-float" aria-label="Chat with us on WhatsApp" data-testid="floating-whatsapp-btn">
        <MessageCircle size={25} strokeWidth={2} />
        <span>WhatsApp</span>
      </a>
      <Toaster position="top-center" />
    </div>
  );
}
