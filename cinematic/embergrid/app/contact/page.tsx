"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";

const TYPES = [
  "New Home / Residence",
  "Workplace / Commercial",
  "Interior Design",
  "Masterplan / Township",
  "Something else entirely",
];
const BUDGETS = ["Under ₹1 lakh", "₹1–2 lakh", "₹2–4 lakh", "₹4 lakh+"];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState(TYPES[0]);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [message, setMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [sent, setSent] = useState<string | null>(null);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (name.trim().length < 2) errs.name = "Please tell us your name — two letters or more.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      errs.email = "That email looks incomplete. Check it once, please.";
    if (message.trim().length < 12)
      errs.message = "Give us a little more — at least a sentence about your space.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const ref =
      "EG-" +
      Math.abs(
        [...(name + email + type)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)
      )
        .toString(36)
        .toUpperCase()
        .slice(0, 6);
    setSent(ref);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className="page-hero">
        <Reveal>
          <div className="sec-tag">Contact</div>
          <h1>
            Start your <em>space</em>
          </h1>
          <p className="sec-lead">
            Tell us about the home, workplace or neighbourhood you want to
            design. This is a demo form — nothing is sent anywhere, but every
            control works exactly as it would live.
          </p>
        </Reveal>
        <Reveal delay={140}>
          <figure className="page-banner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/stills/detail-desk.webp" alt="Drafting table inside the EmberGrid studio" loading="eager" decoding="async" draggable={false} />
            <figcaption>The drafting table — where every EmberGrid building begins</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="section" style={{ paddingTop: 26 }}>
        <div className="form-grid">
          <Reveal>
            {sent ? (
              <div className="form-success" role="status">
                <div className="ring">
                  <svg width="36" height="36" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Signal received, {name.split(" ")[0]}.</h3>
                <p>
                  Your {type.toLowerCase()} enquiry ({budget}) is on the
                  studio table. In a live build, an architect would reply
                  within one working day with first next steps.
                </p>
                <div className="ref">REFERENCE · {sent} · DEMO</div>
                <button
                  className="btn btn-ghost"
                  style={{ marginTop: 30 }}
                  onClick={() => {
                    setSent(null);
                    setMessage("");
                  }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className={`field${errors.name ? " invalid" : ""}`}>
                  <label htmlFor="f-name">Your name</label>
                  <input
                    id="f-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Samar Khan"
                    autoComplete="name"
                  />
                  <p className="err">{errors.name}</p>
                </div>

                <div className={`field${errors.email ? " invalid" : ""}`}>
                  <label htmlFor="f-email">Email</label>
                  <input
                    id="f-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                  <p className="err">{errors.email}</p>
                </div>

                <div className="field">
                  <label id="f-type-label">Project type</label>
                  <div className="select-wrap" ref={selectRef}>
                    <button
                      type="button"
                      className={`select-btn${menuOpen ? " open" : ""}`}
                      aria-haspopup="listbox"
                      aria-expanded={menuOpen}
                      aria-labelledby="f-type-label"
                      onClick={() => setMenuOpen(!menuOpen)}
                    >
                      <span>{type}</span>
                      <svg className="chev" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <div className={`select-menu${menuOpen ? " open" : ""}`} role="listbox" aria-label="Project type">
                      {TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          role="option"
                          aria-selected={type === t}
                          className={`select-opt${type === t ? " sel" : ""}`}
                          onClick={() => {
                            setType(t);
                            setMenuOpen(false);
                          }}
                        >
                          <span>{t}</span>
                          {type === t && (
                            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="field">
                  <label>Budget range · Demo</label>
                  <div className="pill-row" role="radiogroup" aria-label="Budget range">
                    {BUDGETS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        role="radio"
                        aria-checked={budget === b}
                        className={`budget-pill${budget === b ? " active" : ""}`}
                        onClick={() => setBudget(b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`field${errors.message ? " invalid" : ""}`}>
                  <label htmlFor="f-msg">Your space, in a few lines</label>
                  <textarea
                    id="f-msg"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="The plot / floor is… We want the evenings to feel… The one room that matters most is…"
                  />
                  <p className="err">{errors.message}</p>
                </div>

                <button type="submit" className="btn btn-solid" style={{ width: "100%", justifyContent: "center" }}>
                  Send the enquiry
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h15m-6-7 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <p className="footer-note" style={{ marginTop: 18 }}>
                  Demo form — no data leaves your browser.
                </p>
              </form>
            )}
          </Reveal>

          <Reveal delay={120}>
            <div className="contact-aside">
              <div className="row">
                <div className="k">The studio</div>
                <div className="v">
                  EmberGrid Architecture &amp; Design Studio
                  <small>Demo address — a real build would carry the studio&apos;s actual location here.</small>
                </div>
              </div>
              <div className="row">
                <div className="k">Email</div>
                <div className="v">
                  hello@embergrid.example
                  <small>Sample inbox for this demonstration.</small>
                </div>
              </div>
              <div className="row">
                <div className="k">Response</div>
                <div className="v">
                  One working day
                  <small>With questions about your site and light, not a sales script.</small>
                </div>
              </div>
              <div className="row">
                <div className="k">Before you write</div>
                <div className="v">
                  One evening, imagined
                  <small>
                    If you can describe how the space should feel at dusk,
                    you are already halfway to a design.
                  </small>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
