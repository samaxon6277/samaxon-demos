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
      <PageHero kicker="Portfolio" title={<>Har frame, <em>ek waada</em></>} sub="Category chunein, frame par click karein — lightbox khulega, peeche ki screen band rahegi. Demo frames AI-generated wedding photos hain." />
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
          {list.length === 0 && <p className="muted">Is category me abhi koi frame nahi hai.</p>}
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
                <p className="muted" style={{ marginTop: 20 }}>Asal studio yahan apni asli shaadi ki tasveer, couple ka naam aur din ki kahani lagayega.</p>
                <Link href="/contact" className="btn btn-maroon" style={{ marginTop: 10 }}>Aisi Kahani Chahiye?</Link>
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
  { id: 1, couple: "Aarav & Meera", city: "Udaipur", hue: 24, days: "3 din · Demo", title: "Jheel kinare teen din", body: "Haldi subah ki dhoop se shuru hui, sangeet me poora parivaar naacha, aur pheras ke waqt suraj jheel ke peeche doob raha tha. Humne 2,400 se zyada frames liye — demo kahani hai, asal studio apni sachchi story yahan likhega.", moments: ["Haldi ki hasi", "Sangeet ka jashn", "Golden-hour pheras", "Vidaai ke aansu"] },
  { id: 2, couple: "Kabir & Sana", city: "Lucknow", hue: 340, days: "2 din · Demo", title: "Haveli wali shaam", body: "Purani haveli ki mehraabon ke neeche nikah ki roshni kuch aur hi thi. Mehndi, qawwali aur do anguthiyon ka woh pal — sab ek hi film me bandha gaya. Ye bhi demo case-study hai.", moments: ["Mehndi ka rang", "Qawwali ki raat", "Ring ceremony", "Rukhsati"] },
  { id: 3, couple: "Rohan & Priya", city: "Jaipur", hue: 46, days: "4 din · Demo", title: "Gulabi sheher, sunehri yaadein", body: "Baraat purane sheher ki galiyon se guzri, reception palace lawn par hua. Chaar din, teen sheher ke mehman, ek hi kahani. Demo content — numbers aur naam sample hain.", moments: ["Baraat beats", "Palace pheras", "Reception lights", "Pehla dance"] },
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
      <PageHero kicker="Stories · Demo Case Studies" title={<>Teen shaadiyan, <em>teen kahaniyan</em></>} sub="Har story par click karein — poori case-study khulegi. Naam, sheher aur numbers demo ke liye hain." />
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
                  <span className="btn btn-ghost btn-sm" style={{ marginTop: 20 }}>Poori Kahani Padhein</span>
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
                <h4 className="serif" style={{ fontSize: 21, color: "var(--maroon)", margin: "20px 0 10px" }}>Khaas pal</h4>
                <div className="chip-row">{open.moments.map(m => <span className="chip" key={m}>{m}</span>)}</div>
                <Link href="/contact" className="btn btn-maroon" style={{ marginTop: 26 }}>Apni Story Shuru Karein</Link>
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
  { name: "Shagun", price: "₹65,000", note: "Demo price", featured: false, items: ["1 din coverage (8 ghante)", "1 photographer + 1 assistant", "400+ edited photos (demo)", "Online gallery link", "Teaser reel 60 second"] },
  { name: "Vow Signature", price: "₹1,25,000", note: "Demo price", featured: true, items: ["2 din coverage (haldi + shaadi)", "2 photographers + cinematographer", "800+ edited photos (demo)", "Cinematic film 4–5 minute", "Premium album 40 page", "Pre-wedding shoot included"] },
  { name: "Royal Light", price: "₹2,40,000", note: "Demo price", featured: false, items: ["3–4 din poora jashn", "3 photographers + 2 cinematographers", "1,500+ edited photos (demo)", "Film + teaser + reels pack", "2 premium albums + parent copies", "Drone coverage (jahan allowed)"] },
];
export function PackagesPage() {
  return (
    <>
      <PageHero kicker="Packages · Demo Prices" title={<>Teen vaade, <em>teen daam</em></>} sub="Ye demo prices hain — asal studio apne sachche packages yahan lagayega. Koi chhupa charge nahi, ye usool asal hai." />
      <section className="section" style={{ paddingTop: 46 }}>
        <div className="wrap">
          <div className="grid grid-3">
            {PKGS.map(p => (
              <Reveal key={p.name}>
                <article className={`pkg ${p.featured ? "featured" : ""}`}>
                  {p.featured && <span className="pop">Sabse Zyada Chuna Gaya · Demo</span>}
                  <h3>{p.name}</h3>
                  <p className="price">{p.price}</p>
                  <span className="demo-tag">{p.note}</span>
                  <ul>{p.items.map(i => <li key={i}>{tick}<span>{i}</span></li>)}</ul>
                  <Link href={`/contact?pkg=${encodeURIComponent(p.name)}`} className={`btn ${p.featured ? "btn-gold" : "btn-maroon"}`}>Is Package Ke Liye Date Check Karein</Link>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="muted" style={{ textAlign: "center", marginTop: 36 }}>Travel aur stay sheher ke hisaab se alag ho sakta hai — enquiry par saaf bataya jayega. Demo website hai, asal booking nahi hoti.</p>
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
      <PageHero kicker="About The Studio" title={<>Roshni ke peeche <em>log</em></>} sub="Demo studio ki kahani — asal team apni tasveerein, tajurba aur sachche numbers yahan lagayegi." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap split">
          <Reveal>
            <p className="kicker">Hamara Usool</p>
            <h2 className="serif" style={{ fontSize: "clamp(32px,4.6vw,52px)", color: "var(--maroon2)" }}>Pose kam, <em style={{ color: "var(--maroon)" }}>pal zyada</em></h2>
            <p className="lead" style={{ marginTop: 16 }}>Shaadi ek din ka jashn hai, lekin tasveerein umar bhar ka saath. Isliye hum beech me nahi aate — hum kinare khade hokar woh pakadte hain jo aap jee rahe hote hain.</p>
            <div className="stat-row">
              <div className="stat"><b>480+</b><span>Weddings · Demo</span></div>
              <div className="stat"><b>9</b><span>Saal · Demo</span></div>
              <div className="stat"><b>26</b><span>Sheher · Demo</span></div>
            </div>
          </Reveal>
          <Reveal><div className="frame-card"><ArtFrame work={WORKS[0]} /><figcaption><b>Golden Hour Vows</b><span>Udaipur</span></figcaption></div></Reveal>
        </div>
        <div className="wrap" style={{ marginTop: 70 }}>
          <Reveal><div className="sec-head"><p className="kicker">Team · Demo</p><h2>Teen log, <em>ek nazar</em></h2></div></Reveal>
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
  { q: "Tasveerein dekh kar ammi ro padi — vidaai wala pal bilkul waisa hi tha jaisa jiya tha. Ye sample review hai.", n: "Sample Couple 1", c: "Udaipur · Demo" },
  { q: "Team itni shaant thi ki pata hi nahi chala camera kahan hai. Film dekh kar laga shaadi dobara jee li. Sample review.", n: "Sample Couple 2", c: "Jaipur · Demo" },
  { q: "Haldi ki hasi, sangeet ka shor, pheras ki khamoshi — sab ek kahani me. Paise vasool, ye bhi sample hai.", n: "Sample Couple 3", c: "Delhi · Demo" },
  { q: "Album ki quality dekh kar rishtedaar poochte reh gaye studio kahan hai. Demo review — asal reviews yahan aayenge.", n: "Sample Couple 4", c: "Lucknow · Demo" },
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
      <PageHero kicker="Reviews · Sample" title={<>Couples kya <em>kehte hain</em></>} sub="Ye sample reviews hain, demo ke liye saaf labelled. Asal studio apne sachche reviews yahan lagayega." />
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
  ["Booking kitne pehle karni chahiye?", "Muhurat ki dates 6–10 mahine pehle book ho jaati hain. Date pakki hote hi enquiry bhejein — calendar me khaali date dekh kar hum turant jawab denge. (Demo jawab)"],
  ["Advance kitna hota hai?", "Demo policy: 30% advance se date lock hoti hai, baaki shaadi ke din se pehle. Asal studio apni sachchi policy yahan likhega."],
  ["Photos kab milti hain?", "Teaser 7 din me, poori gallery demo ke hisaab se 4–6 hafte me. Album uske baad 3 hafte aur le sakta hai."],
  ["Doosre sheher aate hain kya?", "Haan, demo studio 26 shehron me kaam karta hai. Travel aur stay package me saaf likha jata hai, chhupa charge nahi."],
  ["Raw photos milti hain?", "Edited photos hi kahani hoti hain, isliye raw files demo policy me nahi di jaati. Khaas wajah ho to baat ho sakti hai."],
  ["Date badalni pade to?", "Ek baar date change demo policy me muft hai, agar nayi date khaali ho. Advance nayi date par adjust ho jata hai."],
];
export function FaqPage() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero kicker="FAQ" title={<>Sawaal, <em>saaf jawab</em></>} sub="Jo aksar poochha jata hai. Jawab demo policy ke hain — asal studio apne niyam yahan lagayega." />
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
            <p className="muted">Sawaal bacha hai?</p>
            <Link href="/contact" className="btn btn-maroon">Date Enquiry Bhejein</Link>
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
      <label>Shaadi Ki Date Chunein (Custom Calendar)</label>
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
          <span><i style={{ background: "var(--maroon)" }} />Chuni hui date</span>
          <span><i style={{ background: "#c0392b" }} />Demo booked</span>
          <span><i style={{ background: "var(--gold)" }} />Aaj</span>
        </div>
      </div>
      {error && <small className="field-err">{error}</small>}
      {value && <small style={{ color: "var(--maroon)", fontWeight: 700 }}>Chuni date: {value.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</small>}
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
    if (name.trim().length < 2) er.name = "Apna naam likhein, taaki hum sahi se bula sakein.";
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\s/g, ""))) er.phone = "10 digit ka sahi mobile number likhein.";
    if (!pkg) er.pkg = "Ek package chunein.";
    if (!city) er.city = "Shaadi ka sheher chunein.";
    if (!date) er.date = "Calendar me apni date chunein.";
    setErrors(er);
    if (Object.keys(er).length === 0) setDone(true);
  };
  return (
    <>
      <PageHero kicker="Date Enquiry · Demo Form" title={<>Apni date <em>lock karein</em></>} sub="Calendar me date chunein, package aur sheher batayein. Ye demo form hai — enquiry kahin bheji nahi jaati, koi asal booking nahi hoti." />
      <section className="section" style={{ paddingTop: 26 }}>
        <div className="wrap" style={{ maxWidth: 920 }}>
          {done ? (
            <div className="form-card success">
              <div className="seal"><svg viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              <span className="demo-tag">Demo Enquiry Complete</span>
              <h2 className="serif" style={{ fontSize: "clamp(30px,4.6vw,44px)", color: "var(--maroon2)", marginTop: 16 }}>Shukriya, {name.trim().split(" ")[0]}!</h2>
              <p className="muted" style={{ maxWidth: 520, margin: "14px auto 8px" }}>
                {pkg} package · {city} · {date?.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                {guests ? ` · ${guests} mehman` : ""}. Asal studio yahan WhatsApp par turant jawab bhejega — demo me kuch bheja nahi gaya.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
                <button className="btn btn-ghost" onClick={() => setDone(false)}>Enquiry Badlein</button>
                <Link href="/packages" className="btn btn-maroon">Packages Dobara Dekhein</Link>
              </div>
            </div>
          ) : (
            <form className="form-card" onSubmit={submit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="vl-name">Aapka Naam</label>
                  <input id="vl-name" value={name} onChange={e => setName(e.target.value)} placeholder="Jaise: Aarav Sharma" className={errors.name ? "err" : ""} autoComplete="name" />
                  {errors.name && <small className="field-err">{errors.name}</small>}
                </div>
                <div className="field">
                  <label htmlFor="vl-phone">Mobile / WhatsApp</label>
                  <input id="vl-phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="10 digit number" inputMode="numeric" className={errors.phone ? "err" : ""} autoComplete="tel" />
                  {errors.phone && <small className="field-err">{errors.phone}</small>}
                </div>
                <CustomSelect label="Package (Demo Prices)" value={pkg} onChange={setPkg} error={errors.pkg}
                  options={["Shagun — ₹65,000 demo", "Vow Signature — ₹1,25,000 demo", "Royal Light — ₹2,40,000 demo", "Abhi tay nahi, salah chahiye"]} />
                <CustomSelect label="Shaadi Ka Sheher" value={city} onChange={setCity} error={errors.city}
                  options={["Delhi NCR", "Jaipur", "Udaipur", "Lucknow", "Mumbai", "Indore", "Agra", "Doosra sheher"]} />
                <CustomSelect label="Mehman Kitne Honge?" value={guests} onChange={setGuests}
                  options={["100 se kam", "100–300", "300–600", "600 se zyada"]} />
                <CustomSelect label="Coverage Kitne Din?" value={note} onChange={setNote}
                  options={["Sirf shaadi wala din", "Haldi + shaadi (2 din)", "Poora jashn (3–4 din)"]} />
                <Calendar value={date} onChange={setDate} error={errors.date} />
                <div className="field full">
                  <label htmlFor="vl-note">Kuch Khaas Batana Hai? (Optional)</label>
                  <textarea id="vl-note" placeholder="Venue, theme, ya koi khaas pal jo zaroor capture ho…" />
                </div>
              </div>
              <button type="submit" className="btn btn-maroon" style={{ width: "100%", marginTop: 26 }}>Demo Enquiry Bhejein</button>
              <p className="muted" style={{ textAlign: "center", fontSize: 13, marginTop: 14 }}>Demo form hai — aapki jaankari kahin save ya bheji nahi jaati.</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
