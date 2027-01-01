"use client";
import { useEffect, useMemo, useRef, useState } from "react";

const SERVICES = ["Bridal viewing", "Ring sizing & fitting", "Care & claw check", "Custom design consult", "Exchange / valuation"];
const TIMES = ["11:00 AM", "12:30 PM", "2:00 PM", "3:30 PM", "5:00 PM", "6:30 PM"];

function ServiceSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);
  return (
    <div className="cselect wide" ref={ref}>
      <button type="button" className="cselect-btn form" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{value || "Choose a service"}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className={open ? "flip" : ""}><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <ul className="cselect-list" role="listbox" aria-label="Service">
          {SERVICES.map((s) => (
            <li key={s}>
              <button type="button" role="option" aria-selected={s === value} className={s === value ? "on" : ""}
                onClick={() => { onChange(s); setOpen(false); }}>{s}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function AppointmentPage() {
  const days = useMemo(() => {
    const out: { label: string; sub: string; key: string }[] = [];
    const now = new Date();
    for (let i = 1; i <= 7; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      out.push({
        key: d.toISOString().slice(0, 10),
        label: d.toLocaleDateString("en-IN", { weekday: "short" }),
        sub: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      });
    }
    return out;
  }, []);

  const [service, setService] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!service) er.service = "Please choose what you are coming for.";
    if (!day) er.day = "Please pick a day.";
    if (!time) er.time = "Please pick a time.";
    if (name.trim().length < 2) er.name = "Please tell us your name.";
    if (!/^[+\d][\d\s-]{7,}$/.test(phone.trim())) er.phone = "Please enter a valid phone number.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setDone("AUR-APT-" + Math.random().toString(36).slice(2, 7).toUpperCase());
  };

  const dayLabel = days.find((d) => d.key === day);

  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">Appointment</span>
        <h1>A private<br />viewing</h1>
        <p>One guest, one karigar, the pieces you are dreaming of — laid out in daylight. Demo booking; no real appointment is created.</p>
      </section>
      <section className="section tight narrow">
        {done ? (
          <div className="form-success">
            <span className="eyebrow">Request received — demo</span>
            <h2>We will keep the light ready, {name.split(" ")[0]}.</h2>
            <p>
              {service} · {dayLabel?.label} {dayLabel?.sub} · {time}.
              Reference <b className="ref">{done}</b>. A real house would confirm
              on {phone} within a few hours — this demo sends nothing.
            </p>
            <button className="btn gold" onClick={() => { setDone(""); setService(""); setDay(""); setTime(""); }}>
              Book another viewing
            </button>
          </div>
        ) : (
          <form className="appt-form" onSubmit={submit} noValidate>
            <div className={`field${errors.service ? " invalid" : ""}`}>
              <span className="field-label">What are you coming for?</span>
              <ServiceSelect value={service} onChange={setService} />
              {errors.service && <p className="field-error">{errors.service}</p>}
            </div>

            <div className={`field${errors.day ? " invalid" : ""}`}>
              <span className="field-label">Choose a day</span>
              <div className="chip-row days" role="radiogroup" aria-label="Day">
                {days.map((d) => (
                  <button type="button" key={d.key} role="radio" aria-checked={day === d.key}
                    className={`chip day-chip${day === d.key ? " on" : ""}`} onClick={() => setDay(d.key)}>
                    <b>{d.label}</b><small>{d.sub}</small>
                  </button>
                ))}
              </div>
              {errors.day && <p className="field-error">{errors.day}</p>}
            </div>

            <div className={`field${errors.time ? " invalid" : ""}`}>
              <span className="field-label">Choose a time</span>
              <div className="chip-row" role="radiogroup" aria-label="Time">
                {TIMES.map((t) => (
                  <button type="button" key={t} role="radio" aria-checked={time === t}
                    className={`chip${time === t ? " on" : ""}`} onClick={() => setTime(t)}>{t}</button>
                ))}
              </div>
              {errors.time && <p className="field-error">{errors.time}</p>}
            </div>

            <div className="form-grid">
              <label className={`field${errors.name ? " invalid" : ""}`}>
                <span className="field-label">Your name</span>
                <input id="a-name" type="text" autoComplete="name" placeholder="e.g. Ayesha Khan"
                  value={name} onChange={(e) => setName(e.target.value)} />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </label>
              <label className={`field${errors.phone ? " invalid" : ""}`}>
                <span className="field-label">Phone (placeholder ok)</span>
                <input id="a-phone" type="tel" autoComplete="tel" placeholder="+91 00000 00000"
                  value={phone} onChange={(e) => setPhone(e.target.value)} />
                {errors.phone && <p className="field-error">{errors.phone}</p>}
              </label>
            </div>

            <button type="submit" className="btn gold wide">Request this viewing</button>
            <p className="bag-note center">Demo form — nothing is sent or stored on a server.</p>
          </form>
        )}
      </section>
    </>
  );
}
