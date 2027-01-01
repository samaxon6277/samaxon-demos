"use client";
import { useState } from "react";
import Link from "next/link";
import { PLANS } from "@/lib/data";
import { ShieldMark } from "@/components/Chrome";

export default function Join() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState("Aegis Plus — ₹249/month yearly (demo)");
  const [drop, setDrop] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [done, setDone] = useState(false);
  const options = PLANS.map((p) => `${p.name} — ₹${p.yearly}/month yearly (demo)`);

  const submit = () => {
    const e: typeof errors = {};
    if (name.trim().length < 2) e.name = "Please tell us your name (at least 2 letters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "That email does not look complete — check for an @ and a domain.";
    setErrors(e);
    if (Object.keys(e).length === 0) setDone(true);
  };

  return (
    <section className="page join-page">
      <div className="split">
        <div>
          <p className="kicker">Join Aegis</p>
          <h1 className="h2">Raise your<br /><span>shield today.</span></h1>
          <p className="lead">Email only to reserve your demo account. No card, no spam, no logs — the promise starts at sign-up.</p>
          <ul className="mini-list big">
            <li>30-day money-back promise (concept offer)</li>
            <li>Cancel in two taps, any time</li>
            <li>Works on phone, laptop, TV and router</li>
          </ul>
          <p className="demo-note">Prefer to look around first? <Link href="/locations" className="text-link">See locations</Link> or <Link href="/" className="text-link">replay the film</Link>.</p>
        </div>
        <div className="form-card">
          {done ? (
            <div className="success">
              <ShieldMark size={58} />
              <h3>Welcome under the dome, {name.trim().split(" ")[0]}</h3>
              <p>Your <b>{plan.split(" — ")[0]}</b> demo account is reserved for <b>{email}</b>. In the finished product, the next step would be downloading the app.</p>
              <div className="cta-row center-row">
                <Link href="/download" className="btn btn-primary">Get the app</Link>
                <Link href="/#phone" className="btn btn-ghost">Try the phone demo</Link>
              </div>
            </div>
          ) : (
            <>
              <h3 className="form-title">Create your demo account</h3>
              <label className="field"><span>Your name</span>
                <input id="join-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Samar" autoComplete="name" />
                {errors.name && <em className="err">{errors.name}</em>}
              </label>
              <label className="field"><span>Email</span>
                <input id="join-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
                {errors.email && <em className="err">{errors.email}</em>}
              </label>
              <div className="field"><span>Choose a plan (demo prices)</span>
                <div className="custom-select block">
                  <button className="select-btn" aria-expanded={drop} aria-haspopup="listbox" onClick={() => setDrop(!drop)}>
                    {plan}
                    <svg className={`chev${drop ? " up" : ""}`} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                  </button>
                  {drop && (
                    <ul className="select-list" role="listbox" aria-label="Choose a plan">
                      {options.map((o) => (
                        <li key={o}><button role="option" aria-selected={o === plan} className={o === plan ? "sel" : ""} onClick={() => { setPlan(o); setDrop(false); }}>{o}</button></li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              <button className="btn btn-primary btn-block" onClick={submit}>Create my shield</button>
              <p className="modal-fine">Demo form — nothing is sent or stored. Prices are illustrative.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
