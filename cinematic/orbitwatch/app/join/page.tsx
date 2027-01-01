"use client";
import { useState } from "react";

const ROLES = ["Observer", "Engineer", "Student", "Operator", "Supporter"];

export default function JoinPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Observer");
  const [listOpen, setListOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: { name?: string; email?: string } = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Please enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  return (
    <div className="page">
      <p className="kicker">04 — Join</p>
      <h1>Watch the sky<br /><span>with us</span></h1>
      <p className="lede">
        OrbitWatch publishes a monthly census of the orbital shell — new launches,
        break-ups, removals, and the curve that decides whether 2049 looks like the film.
      </p>
      <span className="demo-tag">Demo form — nothing is sent or stored</span>

      {sent ? (
        <div className="success" role="status">
          <h3>Signal received, {name.trim().split(" ")[0]}.</h3>
          <p>
            You are on the demo roster as {role.toLowerCase()}. In the live version,
            the first census would arrive at {email.trim()} with the next monthly update.
          </p>
          <button className="btn btn-ghost" style={{ marginTop: 24 }} onClick={() => setSent(false)}>
            Send another
          </button>
        </div>
      ) : (
        <form className="form" onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="ow-name">Your name</label>
            <input id="ow-name" value={name} onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ayesha Khan" autoComplete="name" />
            {errors.name && <p className="err">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="ow-email">Email</label>
            <input id="ow-email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com" autoComplete="email" inputMode="email" />
            {errors.email && <p className="err">{errors.email}</p>}
          </div>
          <div className="field">
            <label>I am joining as</label>
            <div className="select-wrap" style={{ margin: 0, maxWidth: "none" }}>
              <button type="button" className={`select-btn${listOpen ? " open" : ""}`}
                onClick={() => setListOpen(!listOpen)} aria-haspopup="listbox" aria-expanded={listOpen}>
                {role}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 5l5 5 5-5" stroke="#ff2a1e" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
              {listOpen && (
                <div className="select-list" role="listbox">
                  {ROLES.map((r) => (
                    <button type="button" key={r} role="option" aria-selected={r === role}
                      className={r === role ? "sel" : ""}
                      onClick={() => { setRole(r); setListOpen(false); }}>
                      {r}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="field">
            <label htmlFor="ow-msg">What should we track first? (optional)</label>
            <textarea id="ow-msg" value={message} onChange={(e) => setMessage(e.target.value)}
              placeholder="A constellation, a derelict rocket body, a clean-up mission…" />
          </div>
          <button type="submit" className="btn btn-red" style={{ justifySelf: "start" }}>
            Join the census
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 7h9M8 3l4 4-4 4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </form>
      )}
    </div>
  );
}
