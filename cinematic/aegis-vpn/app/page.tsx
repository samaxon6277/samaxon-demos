"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { film, seg } from "@/lib/film";
import { CITIES, PLANS, FAQS } from "@/lib/data";
import { ShieldMark } from "@/components/Chrome";

type SceneComp = React.ComponentType;
const CHECKS = ["Shield geometry", "Digital Earth map", "Server cities placed", "First frame rendered", "Typography loaded"];
const fmtTime = (s: number) => [s / 3600, (s / 60) % 60, s % 60].map((v) => String(Math.floor(v)).padStart(2, "0")).join(":");

/* ---------------- Working phone mockup ---------------- */
function PhoneDemo() {
  const [status, setStatus] = useState<"off" | "connecting" | "on">("off");
  const [secs, setSecs] = useState(0);
  const [cityIdx, setCityIdx] = useState(0);
  const [drop, setDrop] = useState(false);
  const [down, setDown] = useState(0);
  const [up, setUp] = useState(0);
  const [dataMb, setDataMb] = useState(0);
  const city = CITIES[cityIdx];
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("aegis-city");
    if (saved) { const i = CITIES.findIndex((c) => c.city === saved); if (i >= 0) setCityIdx(i); }
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  useEffect(() => {
    if (status !== "on") return;
    const base = Math.max(180, 960 - city.ping * 2.1);
    setDown(Math.round(base)); setUp(Math.round(base * 0.62));
    const iv = setInterval(() => {
      setSecs((s) => s + 1);
      setDown((d) => Math.max(120, Math.min(980, Math.round(d + (Math.random() - 0.48) * 46))));
      setUp((u) => Math.max(80, Math.min(640, Math.round(u + (Math.random() - 0.48) * 30))));
      setDataMb((m) => m + base / 64);
    }, 1000);
    return () => clearInterval(iv);
  }, [status, city.ping]);

  const connect = () => {
    if (status === "on") { setStatus("off"); setSecs(0); setDown(0); setUp(0); setDataMb(0); return; }
    if (status === "connecting") return;
    setStatus("connecting");
    timer.current = setTimeout(() => setStatus("on"), 1100);
  };
  const pickCity = (i: number) => {
    setCityIdx(i); setDrop(false);
    localStorage.setItem("aegis-city", CITIES[i].city);
    if (status === "on") { setStatus("connecting"); setSecs(0); timer.current = setTimeout(() => setStatus("on"), 900); }
  };

  return (
    <div className="phone" role="group" aria-label="Aegis app interactive demo">
      <div className="phone-notch" />
      <div className="phone-head">
        <ShieldMark size={24} />
        <span>A E G I S</span>
        <span className={`phone-pill ${status}`}>{status === "on" ? "Protected" : status === "connecting" ? "Connecting" : "Unprotected"}</span>
      </div>
      <button className={`power ${status}`} onClick={connect} aria-label={status === "on" ? "Disconnect Aegis demo" : "Connect Aegis demo"}>
        <span className="power-ring" /><span className="power-ring r2" />
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M6.3 6.5a8 8 0 1 0 11.4 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
      <p className="phone-status" aria-live="polite">
        {status === "on" ? <>Connected to <b>{city.city}</b></> : status === "connecting" ? "Raising your shield…" : "Tap to connect"}
      </p>
      <p className="phone-timer" aria-label="Connection timer">{fmtTime(secs)}</p>

      <div className="phone-loc">
        <button className="loc-btn" onClick={() => setDrop(!drop)} aria-expanded={drop} aria-haspopup="listbox">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" stroke="#38bdf8" strokeWidth="1.8" /><circle cx="12" cy="10" r="2.6" fill="#38bdf8" /></svg>
          <span><b>{city.city}</b><small>{city.country} · {city.ping} ms demo ping</small></span>
          <svg className={`chev${drop ? " up" : ""}`} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        {drop && (
          <ul className="loc-list" role="listbox" aria-label="Choose demo location">
            {CITIES.map((c, i) => (
              <li key={c.city}>
                <button role="option" aria-selected={i === cityIdx} className={i === cityIdx ? "sel" : ""} onClick={() => pickCity(i)}>
                  <span>{c.city}<small>{c.country}</small></span><em>{c.ping} ms</em>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="phone-stats">
        <div><small>Download</small><b className="speed-down">{status === "on" ? down : "—"}</b><span>Mbps demo</span></div>
        <div><small>Upload</small><b className="speed-up">{status === "on" ? up : "—"}</b><span>Mbps demo</span></div>
        <div><small>Data shielded</small><b>{status === "on" ? (dataMb / 1024).toFixed(2) : "0.00"}</b><span>GB demo</span></div>
      </div>
      <p className="phone-ip">{status === "on" ? `Visible IP ${city.ip} · ${city.city}` : "Your real IP is visible right now (demo)"}</p>
    </div>
  );
}

/* ---------------- Pricing + checkout modal ---------------- */
function Pricing() {
  const [yearly, setYearly] = useState(true);
  const [plan, setPlan] = useState<(typeof PLANS)[number] | null>(null);
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = plan ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setPlan(null);
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [plan]);

  const submit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr("Please enter a valid email so we can send your demo shield."); return; }
    setErr(""); setDone(true);
  };

  return (
    <>
      <div className="toggle-row">
        <span className={!yearly ? "on" : ""}>Monthly</span>
        <button className={`switch${yearly ? " on" : ""}`} role="switch" aria-checked={yearly} aria-label="Toggle yearly billing" onClick={() => setYearly(!yearly)}><i /></button>
        <span className={yearly ? "on" : ""}>Yearly</span>
        <span className="save-badge">Save 50% demo</span>
      </div>
      <div className="plans">
        {PLANS.map((pl) => (
          <article key={pl.id} className={`plan${pl.id === "plus" ? " featured" : ""}`}>
            {pl.id === "plus" && <span className="plan-flag">Most loved</span>}
            <h3>{pl.name}</h3><p className="plan-tag">{pl.tag}</p>
            <p className="price"><span className="rupee">₹</span><span className="price-amount" key={String(yearly)}>{yearly ? pl.yearly : pl.monthly}</span><small>/ month</small></p>
            <p className="bill-note">{yearly ? `Billed yearly · ₹${(pl.yearly * 12).toLocaleString("en-IN")} demo` : "Billed monthly · cancel anytime"}</p>
            <ul>{pl.features.map((f) => (
              <li key={f}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>{f}</li>
            ))}</ul>
            <button className={`btn ${pl.id === "plus" ? "btn-primary" : "btn-ghost"} btn-block`} onClick={() => { setPlan(pl); setDone(false); setErr(""); }}>
              Choose {pl.name.replace("Aegis ", "")}
            </button>
          </article>
        ))}
      </div>
      <p className="demo-note">Demo prices in INR, illustrative only — Aegis is a concept, not yet a purchasable service.</p>

      {plan && (
        <div className="modal-wrap" role="dialog" aria-modal="true" aria-label={`Join ${plan.name}`}>
          <button className="modal-scrim" aria-label="Close checkout" onClick={() => setPlan(null)} />
          <div className="modal">
            <button className="modal-x" aria-label="Close" onClick={() => setPlan(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
            {done ? (
              <div className="success">
                <ShieldMark size={54} />
                <h3>Your shield is reserved</h3>
                <p>{plan.name} demo confirmation is on its way to <b>{email}</b>. No payment was taken — this is a concept checkout.</p>
                <button className="btn btn-primary" onClick={() => setPlan(null)}>Done</button>
              </div>
            ) : (
              <>
                <p className="kicker">Demo checkout</p>
                <h3>{plan.name}</h3>
                <p className="modal-price">₹{yearly ? plan.yearly : plan.monthly}<small>/month · {yearly ? "yearly" : "monthly"} billing · demo price</small></p>
                <label className="field"><span>Email for your account</span>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
                  {err && <em className="err">{err}</em>}
                </label>
                <button className="btn btn-primary btn-block" onClick={submit}>Reserve my shield</button>
                <p className="modal-fine">30-day money-back promise in the concept offer. No card is asked for in this demo.</p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {FAQS.map((f, i) => (
        <div key={f.q} className={`faq-item${open === i ? " open" : ""}`}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
          <div className="faq-panel"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

const FEATURES = [
  { t: "No-logs, by design", d: "No browsing history, no traffic content, no timestamps stored. The shield forgets, on purpose.", icon: "M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3Z" },
  { t: "One tap, protected", d: "No settings maze. Open Aegis, tap the ring, and the tunnel is up before your coffee cools.", icon: "M13 2 4 14h6l-1 8 9-12h-6l1-8Z" },
  { t: "Kill switch guard", d: "If the tunnel ever drops, Aegis pauses traffic instead of leaking it. Silence over exposure.", icon: "M12 3v8M6.3 6.5a8 8 0 1 0 11.4 0" },
  { t: "Every screen covered", d: "Phone, laptop, tablet, TV and router — one account wraps the whole home in the dome.", icon: "M4 5h16v11H4zM2 20h20" },
];

export default function Home() {
  const [Scene, setScene] = useState<SceneComp | null>(null);
  const [checks, setChecks] = useState<boolean[]>(CHECKS.map(() => false));
  const [loaded, setLoaded] = useState(false);
  const [chapter, setChapter] = useState(0);
  const filmRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const serversRef = useRef<HTMLSpanElement>(null);
  const countriesRef = useRef<HTMLSpanElement>(null);
  const chapterRef = useRef(0);

  useEffect(() => {
    let alive = true;
    const mark = (i: number) => alive && setChecks((c) => { const n = [...c]; n[i] = true; return n; });
    mark(0); mark(1); mark(2);
    import("@/components/AegisScene").then((m) => { if (alive) setScene(() => m.default); });
    document.fonts.ready.then(() => mark(4));
    const iv = setInterval(() => { if (film.firstFrame) { mark(3); clearInterval(iv); } }, 90);
    const safety = setTimeout(() => { mark(3); mark(4); }, 3500);
    return () => { alive = false; clearInterval(iv); clearTimeout(safety); };
  }, []);

  const doneCount = checks.filter(Boolean).length;
  useEffect(() => {
    if (doneCount === CHECKS.length) { const t = setTimeout(() => setLoaded(true), 380); return () => clearTimeout(t); }
  }, [doneCount]);
  useEffect(() => {
    document.body.style.overflow = loaded ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [loaded]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    const st = ScrollTrigger.create({
      trigger: filmRef.current, start: "top top", end: "bottom bottom", scrub: true,
      onUpdate: (self) => {
        const p = self.progress; film.progress = p;
        if (railRef.current) railRef.current.style.transform = `scaleX(${p})`;
        if (serversRef.current) serversRef.current.textContent = Math.round(3240 * seg(p, 0.45, 0.66)).toLocaleString("en-IN");
        if (countriesRef.current) countriesRef.current.textContent = String(Math.round(94 * seg(p, 0.47, 0.68)));
        const next = p < 0.2 ? 0 : p < 0.42 ? 1 : p < 0.7 ? 2 : 3;
        if (next !== chapterRef.current) { chapterRef.current = next; setChapter(next); }
      },
    });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.14 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { st.kill(); io.disconnect(); gsap.ticker.remove(tick); lenis.destroy(); film.progress = 0; };
  }, []);

  const pct = Math.round((doneCount / CHECKS.length) * 100);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <div className={`loader${loaded ? " done" : ""}`} role="status" aria-label="Loading Aegis VPN">
        <div className="loader-box">
          <ShieldMark size={52} />
          <div className="loader-letters">{"AEGIS".split("").map((l, i) => <span key={i} style={{ animationDelay: `${i * 0.12}s` }}>{l}</span>)}</div>
          <div className="loader-bar"><i style={{ width: `${pct}%` }} /></div>
          <p>{CHECKS[Math.min(doneCount, CHECKS.length - 1)]} · {pct}%</p>
        </div>
      </div>

      <section className="film" ref={filmRef} aria-label="Aegis VPN scroll story">
        <div className="film-sticky">
          <div className="film-canvas">{Scene && <Scene />}</div>
          <div className="film-vignette" />

          <div className={`scene-copy hero-copy${chapter === 0 ? " show" : " gone"}`}>
            <p className="kicker">A VPN that simply works · live demo map</p>
            <h1 className="aegis-letters" aria-label="AEGIS">{"AEGIS".split("").map((l, i) => <span key={i}>{l}</span>)}</h1>
            <p className="tagline">Fast. <span>Reliable.</span> Safe.</p>
            <p className="hero-sub">That is the real Earth, with Aegis server cities on it. One tap wraps everything you do online in an encrypted shield — no logs, no drama, no settings maze.</p>
            <div className="map-legend" aria-label="How to read the demo map">
              <span><i className="dot dot-server" />Server city — Mumbai, Singapore, Frankfurt and 9 more, placed by real latitude and longitude</span>
              <span><i className="dot dot-user" />Gold pulse — people using Aegis there right now (demo activity)</span>
              <span><i className="dot dot-route" />Blue arc — an encrypted route carrying their traffic</span>
            </div>
            <div className="cta-row">
              <button className="btn btn-primary" onClick={() => scrollTo("phone")}>Try the live demo</button>
              <button className="btn btn-ghost" onClick={() => scrollTo("pricing")}>See pricing</button>
            </div>
            <p className="scroll-hint"><i /> Scroll — watch a route go anonymous · drag the Earth to spin it</p>
          </div>

          <div className={`scene-copy${chapter === 1 ? " show" : chapter > 1 ? " gone" : ""}`}>
            <p className="kicker">Chapter 01 — Your location, hidden</p>
            <h2>Completely<br /><span>anonymous.</span></h2>
            <p>Connect from Mumbai and choose Frankfurt: websites see a Frankfurt address, your provider sees only the encrypted arc. Trackers see the shadow — never the source.</p>
            <ul className="mini-list"><li>No-logs policy</li><li>RAM-only demo servers</li><li>Anonymous sign-up</li></ul>
          </div>

          <div className={`scene-copy${chapter === 2 ? " show" : chapter > 2 ? " gone" : ""}`}>
            <p className="kicker">Chapter 02 — The digital Earth</p>
            <h2>Everywhere,<br /><span>in one tap.</span></h2>
            <p>Drag the Earth. Every glowing point is a server city at its true place on the map — pick one and your visible location changes with it.</p>
            <div className="counters">
              <div><b><span ref={serversRef}>0</span></b><small>demo servers</small></div>
              <div><b><span ref={countriesRef}>0</span></b><small>demo countries</small></div>
              <div><b>10<span className="unit"> Gbps</span></b><small>demo backbone</small></div>
            </div>
            <p className="drag-hint">Drag the globe to spin it</p>
          </div>

          <div className={`scene-copy${chapter === 3 ? " show" : ""}`}>
            <p className="kicker">Chapter 03 — Data protection</p>
            <h2>A dome over<br /><span>your data.</span></h2>
            <p>Banking on café Wi-Fi, streaming abroad, working from anywhere — the dome stays up, and the kill switch guards the edges.</p>
            <div className="cta-row">
              <Link href="/join" className="btn btn-primary">Join Aegis</Link>
              <Link href="/locations" className="btn btn-ghost">Explore locations</Link>
            </div>
          </div>

          <div className="film-hud">
            <span>0{chapter + 1} / 04</span>
            <div className="progress-rail"><i ref={railRef} /></div>
            <span className="hide-m">Demo concept</span>
          </div>
        </div>
      </section>

      <section className="section" id="phone">
        <div className="split">
          <div className="reveal">
            <p className="kicker">The app, in your hand</p>
            <h2 className="h2">Tap. Connected.<br /><span>That is the whole manual.</span></h2>
            <p className="lead">This phone is alive — connect it, watch the timer and speeds move, then switch cities and feel the reconnect. Exactly how the real app should behave.</p>
            <div className="feature-grid">
              {FEATURES.map((f) => (
                <article key={f.t} className="feature">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={f.icon} stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <h3>{f.t}</h3><p>{f.d}</p>
                </article>
              ))}
            </div>
            <div className="cta-row">
              <Link href="/download" className="btn btn-primary">Download the app</Link>
              <Link href="/locations" className="btn btn-ghost">All locations</Link>
            </div>
          </div>
          <div className="phone-stage reveal"><PhoneDemo /></div>
        </div>
      </section>

      <section className="section alt" id="pricing">
        <div className="center reveal">
          <p className="kicker">Pricing</p>
          <h2 className="h2">A shield for<br /><span>every pocket.</span></h2>
          <p className="lead center-lead">Every plan includes the no-logs promise, kill switch and unlimited bandwidth in this concept.</p>
        </div>
        <div className="reveal"><Pricing /></div>
      </section>

      <section className="section" id="faq">
        <div className="split faq-split">
          <div className="reveal">
            <p className="kicker">Questions</p>
            <h2 className="h2">Asked often,<br /><span>answered plainly.</span></h2>
            <p className="lead">Still curious? The join page takes a minute, and the demo phone above answers faster than we can.</p>
            <Link href="/join" className="btn btn-primary">Join Aegis</Link>
          </div>
          <div className="reveal"><Faq /></div>
        </div>
      </section>

      <section className="cta-band">
        <div className="reveal">
          <ShieldMark size={58} />
          <h2>Fast. Reliable. Safe.</h2>
          <p>Raise your shield today — demo concept, real craftsmanship.</p>
          <div className="cta-row center-row">
            <Link href="/join" className="btn btn-primary">Get Aegis now</Link>
            <Link href="/download" className="btn btn-ghost">Download apps</Link>
          </div>
        </div>
      </section>
    </>
  );
}
