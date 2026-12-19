import { BookButton } from "./primitives";

const STEPS = [
  { t: "A free 30-minute consultation", d: "Speak with CA Kushagra Agarwal. Explain where your business is and what you need. No preparation required." },
  { t: "A written proposal", d: "Scope, timeline and fee, in writing. You decide with everything in front of you." },
  { t: "Your CA takes the file", d: "A named professional owns the work, tracks your deadlines and follows up before anything is due." },
];

export const Process = () => (
  <section id="process" className="section" data-testid="process-section">
    <div className="wrap">
      <h2 className="h2 max-w-[20ch]">Three steps, nothing hidden between them</h2>
      <ol className="mt-16 grid md:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.t} data-testid={`process-step-${i + 1}`}
            className={`border-t border-bv-line py-8 md:pr-8 ${i > 0 ? "md:border-l md:pl-8" : ""}`}>
            <span className={`stamp ${i === 0 ? "stamp-due" : ""}`}>Step {i + 1}</span>
            <h3 className="h3 mt-6">{s.t}</h3>
            <p className="body-2 mt-3">{s.d}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <BookButton testId="process-book-btn" />
        <a href="#faq" className="link-t self-start py-2 text-[15px] sm:self-auto" data-testid="process-faq-link">Read the common questions</a>
      </div>
    </div>
  </section>
);
