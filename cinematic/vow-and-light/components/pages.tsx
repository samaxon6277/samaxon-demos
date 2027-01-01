"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArtFrame, CATS, CustomSelect, PageHero, Reveal, WORKS, useLock, type Work } from "./ui";

const tick = <svg viewBox="0 0 24 24" aria-hidden><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const star = <svg viewBox="0 0 24 24" aria-hidden><path d="M12 2l2.4 6.2L21 9l-5 4.4 1.6 6.6L12 16.5 6.4 20 8 13.4 3 9l6.6-.8z" fill="currentColor" /></svg>;

/* ---------------- Portfolio ---------------- */
export function PortfolioPage() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Work | null>(null);
  const list = useMemo(() => cat === "All" ? WORKS : WORKS.filter(w => w.cat === cat), [cat]);
  useLock(!!open);
  useEffect(() => {
    const close = () => setOpen(null);
    window.addEventListener("vl-close", close);
    return () => window.removeEventListener("vl-close", close);
  }, []);
  const step = (d: number) => {
    if (!open) return;
    const i = list.findIndex(w => w.id === open.id);
    setOpen(list[(i + d + list.length) % list.length]);
  };
  return (
    <>
      <PageHero kicker="Portfolio" title={<>Every frame, <em>a vow</em></>} sub="Choose a category and click a frame — the lightbox opens while the screen behind stays still. Demo frames are AI-generated wedding photos." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="filters" role="tablist" aria-label="Portfolio categories">
            {CATS.map(c => (
              <button key={c} role="tab" aria-selected={cat === c} className={`filter-btn ${cat === c ? "on" : ""}`} onClick={() => setCat(c)}>
                {c} · {c === "All" ? WORKS.length : WORKS.filter(w => w.cat === c).length}
              </button>
            ))}
          </div>
          <div className="grid grid-3">
            {list.map(w => (
              <button key={w.id} className="work-card" onClick={() => setOpen(w)} aria-label={`Open ${w.title}`}>
                <ArtFrame work={w} />
                <div className="work-meta">
                  <h3>{w.title}</h3><p>{w.note}</p>
                  <div className="chip-row"><span className="chip">{w.cat}</span><span className="chip">{w.city}</span></div>
                </div>
              </button>
            ))}
          </div>
          {list.length === 0 && <p className="muted">There are no frames in this category yet.</p>}
        </div>
      </section>
      {open && (
        <div className="modal-wrap" role="dialog" aria-modal="true" aria-label={open.title}>
          <button className="modal-bg" aria-label="Close lightbox" onClick={() => setOpen(null)} />
          <div className="modal">
            <button className="icon-btn modal-close" aria-label="Close" onClick={() => setOpen(null)}>
              <svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
            <button className="arrow-btn lb-nav lb-prev" aria-label="Previous frame" onClick={() => step(-1)}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg></button>
            <button className="arrow-btn lb-nav lb-next" aria-label="Next frame" onClick={() => step(1)}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg></button>
            <div className="modal-grid">
              <ArtFrame work={open} tall />
              <div className="modal-body">
                <span className="demo-tag">Procedural Art Frame</span>
                <h3 style={{ marginTop: 16 }}>{open.title}</h3>
                <p className="muted">{open.note}</p>
                <div className="chip-row"><span className="chip">{open.cat}</span><span className="chip">{open.city}</span><span className="chip">Demo</span></div>
                <p className="muted" style={{ marginTop: 20 }}>A real studio would place its actual wedding photograph, the names of the couple and the story of the day here.</p>
                <Link href="/contact" className="btn btn-maroon" style={{ marginTop: 10 }}>Want a story like this?</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------------- Stories ---------------- */
const STORIES = [
  { id: 1, couple: "Aarav & Meera", city: "Udaipur", hue: 24, days: "3 days · Demo", title: "Three days by the lake", body: "The haldi began in morning sunlight, the whole family danced at the sangeet, and as the pheras began the sun was setting behind the lake. We captured more than 2,400 frames — this is a demo story; a real studio would write its true story here.", moments: ["Laughter in haldi", "The joy of sangeet", "Golden-hour pheras", "Tears at the vidaai"] },
  { id: 2, couple: "Kabir & Sana", city: "Lucknow", hue: 340, days: "2 days · Demo", title: "An evening at the haveli", body: "Beneath the arches of an old haveli, the light of the nikah felt different. Mehndi, qawwali and that moment of two rings — all woven into one film. This too is a demo case study.", moments: ["The colour of mehndi", "A night of qawwali", "Ring ceremony", "Rukhsati"] },
  { id: 3, couple: "Rohan & Priya", city: "Jaipur", hue: 46, days: "4 days · Demo", title: "The pink city, golden memories", body: "The baraat passed through the lanes of the old city, and the reception was held on a palace lawn. Four days, guests from three cities, one story. Demo content — numbers and names are samples.", moments: ["Baraat beats", "Palace pheras", "Reception lights", "The first dance"] },
];
export function StoriesPage() {
  const [open, setOpen] = useState<typeof STORIES[0] | null>(null);
  useLock(!!open);
  useEffect(() => {
    const close = () => setOpen(null);
    window.addEventListener("vl-close", close);
    return () => window.removeEventListener("vl-close", close);
  }, []);
  return (
    <>
      <PageHero kicker="Stories · Demo Case Studies" title={<>Three weddings, <em>three stories</em></>} sub="Click any story to open the full case study. Names, cities and numbers are for the demo." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap grid" style={{ gap: 28 }}>
          {STORIES.map(s => (
            <Reveal key={s.id}>
              <button className="story-card" onClick={() => setOpen(s)} aria-label={`Open story ${s.couple}`}>
                <ArtFrame work={{ id: 100 + s.id, title: s.couple, cat: "Story", city: s.city, hue: s.hue, note: "" }} />
                <div className="story-body">
                  <span className="demo-tag">Demo Story</span>
                  <h3 style={{ marginTop: 14 }}>{s.couple}</h3>
                  <p className="serif" style={{ fontSize: 21, color: "var(--gold)", fontStyle: "italic", margin: "4px 0 10px" }}>{s.title}</p>
                  <p className="muted">{s.body}</p>
                  <div className="chip-row"><span className="chip">{s.city}</span><span className="chip">{s.days}</span></div>
                  <span className="btn btn-ghost btn-sm" style={{ marginTop: 20 }}>Read the Full Story</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>
      {open && (
        <div className="modal-wrap" role="dialog" aria-modal="true" aria-label={open.couple}>
          <button className="modal-bg" aria-label="Close story" onClick={() => setOpen(null)} />
          <div className="modal">
            <button className="icon-btn modal-close" aria-label="Close" onClick={() => setOpen(null)}>
              <svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
            <div className="modal-grid">
              <ArtFrame work={{ id: 100 + open.id, title: open.couple, cat: "Story", city: open.city, hue: open.hue, note: "" }} tall />
              <div className="modal-body">
                <span className="demo-tag">Demo Case Study</span>
                <h3 style={{ marginTop: 16 }}>{open.couple}</h3>
                <p className="serif" style={{ fontSize: 21, color: "var(--gold)", fontStyle: "italic" }}>{open.title} · {open.city}</p>
                <p className="muted">{open.body}</p>
                <h4 className="serif" style={{ fontSize: 21, color: "var(--maroon)", margin: "20px 0 10px" }}>Special moments</h4>
                <div className="chip-row">{open.moments.map(m => <span className="chip" key={m}>{m}</span>)}</div>
                <Link href="/contact" className="btn btn-maroon" style={{ marginTop: 26 }}>Begin Your Story</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------------- Packages ---------------- */
const PKGS = [
  { name: "Shagun", price: "₹65,000", note: "Demo price", featured: false, items: ["1 day of coverage (8 hours)", "1 photographer + 1 assistant", "400+ edited photos (demo)", "Online gallery link", "60-second teaser reel"] },
  { name: "Vow Signature", price: "₹1,25,000", note: "Demo price", featured: true, items: ["2 days of coverage (haldi + wedding)", "2 photographers + cinematographer", "800+ edited photos (demo)", "Cinematic film, 4–5 minutes", "Premium 40-page album", "Pre-wedding shoot included"] },
  { name: "Royal Light", price: "₹2,40,000", note: "Demo price", featured: false, items: ["3–4 days, the whole celebration", "3 photographers + 2 cinematographers", "1,500+ edited photos (demo)", "Film + teaser + reels pack", "2 premium albums + parent copies", "Drone coverage (where permitted)"] },
];
export function PackagesPage() {
  return (
    <>
      <PageHero kicker="Packages · Demo Prices" title={<>Three promises, <em>three prices</em></>} sub="These are demo prices — a real studio would place its true packages here. No hidden charges: that principle is real." />
      <section className="section" style={{ paddingTop: 46 }}>
        <div className="wrap">
          <div className="grid grid-3">
            {PKGS.map(p => (
              <Reveal key={p.name}>
                <article className={`pkg ${p.featured ? "featured" : ""}`}>
                  {p.featured && <span className="pop">Most Chosen · Demo</span>}
                  <h3>{p.name}</h3>
                  <p className="price">{p.price}</p>
                  <span className="demo-tag">{p.note}</span>
                  <ul>{p.items.map(i => <li key={i}>{tick}<span>{i}</span></li>)}</ul>
                  <Link href={`/contact?pkg=${encodeURIComponent(p.name)}`} className={`btn ${p.featured ? "btn-gold" : "btn-maroon"}`}>Check Your Date for This Package</Link>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="muted" style={{ textAlign: "center", marginTop: 36 }}>Travel and stay may differ by city — everything is stated clearly on enquiry. This is a demo website; no real booking takes place.</p>
        </div>
      </section>
    </>
  );
}

/* ---------------- About ---------------- */
export function AboutPage() {
  const team = [
    { n: "Demo Photographer", r: "Lead Photographer", c: "#6e1423", i: "V" },
    { n: "Demo Cinematographer", r: "Film Director", c: "#c9a24b", i: "L" },
    { n: "Demo Editor", r: "Colour & Album", c: "#b83a52", i: "S" },
  ];
  return (
    <>
      <PageHero kicker="About The Studio" title={<>The people <em>behind the light</em></>} sub="The story of a demo studio — a real team would place its photographs, experience and true numbers here." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap split">
          <Reveal>
            <p className="kicker">Our Principle</p>
            <h2 className="serif" style={{ fontSize: "clamp(32px,4.6vw,52px)", color: "var(--maroon2)" }}>Fewer poses, <em style={{ color: "var(--maroon)" }}>more moments</em></h2>
            <p className="lead" style={{ marginTop: 16 }}>A wedding is a celebration of one day, but photographs are companions for a lifetime. That is why we never step in the way — we stand at the edge and capture what you are living.</p>
            <div className="stat-row">
              <div className="stat"><b>480+</b><span>Weddings · Demo</span></div>
              <div className="stat"><b>9</b><span>Years · Demo</span></div>
              <div className="stat"><b>26</b><span>Cities · Demo</span></div>
            </div>
          </Reveal>
          <Reveal><div className="frame-card"><ArtFrame work={WORKS[0]} /><figcaption><b>Golden Hour Vows</b><span>Udaipur</span></figcaption></div></Reveal>
        </div>
        <div className="wrap" style={{ marginTop: 70 }}>
          <Reveal><div className="sec-head"><p className="kicker">Team · Demo</p><h2>Three people, <em>one eye</em></h2></div></Reveal>
          <div className="team">
            {team.map(t => (
              <Reveal key={t.r}>
                <div className="person">
                  <div className="avatar" style={{ background: `linear-gradient(140deg, ${t.c}, #33141a)` }}>{t.i}</div>
                  <h3 className="serif" style={{ fontSize: 24, color: "var(--maroon2)" }}>{t.n}</h3>
                  <p className="muted" style={{ margin: "6px 0 0" }}>{t.r}</p>
                  <span className="demo-tag" style={{ marginTop: 14 }}>Sample Profile</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Reviews ---------------- */
const REVIEWS = [
  { q: "When my mother saw the photographs, she cried — the vidaai moment was exactly as we had lived it. This is a sample review.", n: "Sample Couple 1", c: "Udaipur · Demo" },
  { q: "The team was so quiet we never knew where the camera was. Watching the film felt like living the wedding again. Sample review.", n: "Sample Couple 2", c: "Jaipur · Demo" },
  { q: "The laughter of haldi, the music of sangeet, the silence of the pheras — all in one story. Worth every rupee; this too is a sample.", n: "Sample Couple 3", c: "Delhi · Demo" },
  { q: "Seeing the quality of the album, relatives kept asking where the studio was. Demo review — real reviews would appear here.", n: "Sample Couple 4", c: "Lucknow · Demo" },
];
export function ReviewsPage() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % REVIEWS.length), 5200);
    return () => clearInterval(t);
  }, []);
  const r = REVIEWS[i];
  return (
    <>
      <PageHero kicker="Reviews · Sample" title={<>What couples <em>say</em></>} sub="These are sample reviews, clearly labelled for the demo. A real studio would place its true reviews here." />
      <section className="section dark" style={{ paddingTop: 60 }}>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div className="review-card" key={i}>
            <span className="demo-tag">Sample Review</span>
            <div className="stars" style={{ marginTop: 18 }}>{[0, 1, 2, 3, 4].map(s => <span key={s}>{star}</span>)}</div>
            <blockquote>“{r.q}”</blockquote>
            <p style={{ margin: 0 }}><b>{r.n}</b><br /><span className="muted">{r.c}</span></p>
          </div>
          <div className="strip-nav" style={{ justifyContent: "center" }}>
            <button className="arrow-btn" aria-label="Previous review" onClick={() => setI((i - 1 + REVIEWS.length) % REVIEWS.length)}><svg viewBox="0 0 24 24"><path d="M20 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
            {REVIEWS.map((_, d) => (
              <button key={d} aria-label={`Review ${d + 1}`} onClick={() => setI(d)} style={{ width: d === i ? 30 : 9, height: 9, borderRadius: 99, background: d === i ? "var(--gold2)" : "rgba(255,238,221,.35)", transition: ".4s" }} />
            ))}
            <button className="arrow-btn" aria-label="Next review" onClick={() => setI((i + 1) % REVIEWS.length)}><svg viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- FAQ ---------------- */
const FAQS = [
  ["How far in advance should we book?", "Auspicious muhurat dates book 6–10 months ahead. As soon as your date is fixed, send an enquiry — we check the calendar for a free date and reply at once. (Demo answer)"],
  ["How much is the advance?", "Demo policy: a 30% advance locks your date, and the balance is due before the wedding day. A real studio would state its true policy here."],
  ["When do we receive the photos?", "A teaser within 7 days, and the full gallery in 4–6 weeks in this demo. The album may take three more weeks after that."],
  ["Do you travel to other cities?", "Yes, the demo studio works in 26 cities. Travel and stay are written clearly in the package, with no hidden charges."],
  ["Do we get the raw photos?", "Edited photographs are the story, so raw files are not included in the demo policy. For a special reason, we can always talk."],
  ["What if our date has to change?", "One date change is free under the demo policy, if the new date is free. The advance adjusts to the new date."],
];
export function FaqPage() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero kicker="FAQ" title={<>Questions, <em>clear answers</em></>} sub="What people ask most often. Answers follow the demo policy — a real studio would place its own rules here." />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap" style={{ maxWidth: 880 }}>
          {FAQS.map(([q, a], i) => (
            <div className={`faq-item ${open === i ? "open" : ""}`} key={q}>
              <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{q}</span>
                <span className="plus"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg></span>
              </button>
              <div className="faq-a"><div><p>{a}</p></div></div>
            </div>
          ))}
          <div style={{ textAlign: "center", marginTop: 44 }}>
            <p className="muted">Still have a question?</p>
            <Link href="/contact" className="btn btn-maroon">Send a Date Enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Contact / Date Enquiry ---------------- */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function Calendar({ value, onChange, error }: { value: Date | null; onChange: (d: Date) => void; error?: string }) {
  const today = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }, []);
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const startDay = (first.getDay() + 6) % 7; // Monday first
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: startDay }, () => null),
    ...Array.from({ length: days }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1)),
  ];
  const booked = (d: Date) => (d.getDate() * 7 + d.getMonth() * 3) % 11 === 0; // demo booked marks
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
  return (
    <div className="field full">
      <label>Choose Your Wedding Date (Custom Calendar)</label>
      <div className="cal" style={error ? { borderColor: "#c0392b" } : undefined}>
        <div className="cal-head">
          <b>{MONTHS[view.getMonth()]} {view.getFullYear()}</b>
          <div className="cal-nav">
            <button type="button" aria-label="Previous month" disabled={!canPrev} onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}>
              <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
            <button type="button" aria-label="Next month" onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}>
              <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
        <div className="cal-grid">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => <span className="dow" key={d}>{d}</span>)}
          {cells.map((d, i) => d === null
            ? <span key={i} />
            : (
              <button
                key={i} type="button"
                className={`day ${value && d.getTime() === value.getTime() ? "sel" : ""} ${d.getTime() === today.getTime() ? "today" : ""} ${booked(d) && d >= today ? "booked" : ""}`}
                disabled={d < today || booked(d)}
                aria-label={d.toDateString()}
                onClick={() => onChange(d)}
              >{d.getDate()}</button>
            ))}
        </div>
        <div className="cal-legend">
          <span><i style={{ background: "var(--maroon)" }} />Selected date</span>
          <span><i style={{ background: "#c0392b" }} />Demo booked</span>
          <span><i style={{ background: "var(--gold)" }} />Today</span>
        </div>
      </div>
      {error && <small className="field-err">{error}</small>}
      {value && <small style={{ color: "var(--maroon)", fontWeight: 700 }}>Selected date: {value.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</small>}
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pkg, setPkg] = useState("");
  const [city, setCity] = useState("");
  const [guests, setGuests] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("pkg");
    const map: Record<string, string> = {
      "Shagun": "Shagun — ₹65,000 demo",
      "Vow Signature": "Vow Signature — ₹1,25,000 demo",
      "Royal Light": "Royal Light — ₹2,40,000 demo",
    };
    if (p && map[p]) setPkg(map[p]);
  }, []);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (name.trim().length < 2) er.name = "Please enter your name so we can address you properly.";
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\s/g, ""))) er.phone = "Please enter a valid 10-digit mobile number.";
    if (!pkg) er.pkg = "Please choose a package.";
    if (!city) er.city = "Please choose the wedding city.";
    if (!date) er.date = "Please choose your date in the calendar.";
    setErrors(er);
    if (Object.keys(er).length === 0) setDone(true);
  };
  return (
    <>
      <PageHero kicker="Date Enquiry · Demo Form" title={<>Lock in <em>your date</em></>} sub="Choose a date in the calendar and tell us your package and city. This is a demo form — the enquiry is not sent anywhere and no real booking takes place." />
      <section className="section" style={{ paddingTop: 26 }}>
        <div className="wrap" style={{ maxWidth: 920 }}>
          {done ? (
            <div className="form-card success">
              <div className="seal"><svg viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              <span className="demo-tag">Demo Enquiry Complete</span>
              <h2 className="serif" style={{ fontSize: "clamp(30px,4.6vw,44px)", color: "var(--maroon2)", marginTop: 16 }}>Thank you, {name.trim().split(" ")[0]}!</h2>
              <p className="muted" style={{ maxWidth: 520, margin: "14px auto 8px" }}>
                {pkg} package · {city} · {date?.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                {guests ? ` · ${guests} guests` : ""}. A real studio would reply here on WhatsApp at once — in this demo, nothing was sent.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
                <button className="btn btn-ghost" onClick={() => setDone(false)}>Edit Enquiry</button>
                <Link href="/packages" className="btn btn-maroon">View Packages Again</Link>
              </div>
            </div>
          ) : (
            <form className="form-card" onSubmit={submit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="vl-name">Your Name</label>
                  <input id="vl-name" value={name} onChange={e => setName(e.target.value)} placeholder="E.g. Aarav Sharma" className={errors.name ? "err" : ""} autoComplete="name" />
                  {errors.name && <small className="field-err">{errors.name}</small>}
                </div>
                <div className="field">
                  <label htmlFor="vl-phone">Mobile / WhatsApp</label>
                  <input id="vl-phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="10-digit number" inputMode="numeric" className={errors.phone ? "err" : ""} autoComplete="tel" />
                  {errors.phone && <small className="field-err">{errors.phone}</small>}
                </div>
                <CustomSelect label="Package (Demo Prices)" value={pkg} onChange={setPkg} error={errors.pkg}
                  options={["Shagun — ₹65,000 demo", "Vow Signature — ₹1,25,000 demo", "Royal Light — ₹2,40,000 demo", "Not decided yet — I would like advice"]} />
                <CustomSelect label="Wedding City" value={city} onChange={setCity} error={errors.city}
                  options={["Delhi NCR", "Jaipur", "Udaipur", "Lucknow", "Mumbai", "Indore", "Agra", "Another city"]} />
                <CustomSelect label="How Many Guests?" value={guests} onChange={setGuests}
                  options={["Under 100", "100–300", "300–600", "Over 600"]} />
                <CustomSelect label="How Many Days of Coverage?" value={note} onChange={setNote}
                  options={["The wedding day only", "Haldi + wedding (2 days)", "The whole celebration (3–4 days)"]} />
                <Calendar value={date} onChange={setDate} error={errors.date} />
                <div className="field full">
                  <label htmlFor="vl-note">Anything Special to Tell Us? (Optional)</label>
                  <textarea id="vl-note" placeholder="The venue, the theme, or a special moment that must be captured…" />
                </div>
              </div>
              <button type="submit" className="btn btn-maroon" style={{ width: "100%", marginTop: 26 }}>Send Demo Enquiry</button>
              <p className="muted" style={{ textAlign: "center", fontSize: 13, marginTop: 14 }}>This is a demo form — your information is neither saved nor sent anywhere.</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
