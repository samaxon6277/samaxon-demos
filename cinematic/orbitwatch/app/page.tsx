"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Lenis from "lenis";
import { formatCount } from "@/lib/film";
import HeroVideo from "@/components/HeroVideo";
import MissionControl from "@/components/MissionControl";

const CHAPTERS = [
  {
    kicker: "Chapter 01 — 1957", title: "The first signal",
    body: "One small metal sphere crosses the night sky. Humanity has entered orbit — and left its first object behind.",
    inset: { tag: "Inset / Object 0001", name: "Sputnik-1 class", text: "83 kg · 58 cm sphere · the first tracked object in Earth orbit." },
  },
  {
    kicker: "Chapter 02 — The crowded dawn", title: "Everyone launches",
    body: "Weather satellites, spy cameras, communication relays. Every rocket leaves stages, bolts and paint flakes spinning at 28,000 km/h.",
    inset: { tag: "Inset / Relay class", name: "Comms satellite", text: "Solar wings span 10 m. One dead relay becomes a permanent hazard." },
  },
  {
    kicker: "Chapter 03 — Fragmentation", title: "The sky shatters",
    body: "Exploding fuel tanks and anti-satellite tests turn single objects into clouds of shrapnel. Each fragment is a bullet that never slows down.",
    inset: { tag: "Inset / Fragment cloud", name: "Break-up event", text: "A single explosion can scatter 3,000+ tracked pieces in one second." },
  },
  {
    kicker: "Chapter 04 — 2009", title: "Collision course",
    body: "Two satellites meet at a combined 42,000 km/h. The crash proves the warning: orbit is now dense enough to destroy itself.",
    inset: { tag: "Inset / Collision", name: "Iridium-class impact", text: "790 km altitude · two spacecraft · thousands of new fragments." },
  },
  {
    kicker: "Chapter 05 — Today", title: "The constellation era",
    body: "Thousands of internet satellites join the shell. Tracking networks watch what they can — most fragments are too small to see, big enough to kill.",
    inset: { tag: "Inset / Constellation", name: "Broadband shell", text: "A 1 cm fragment at orbital speed carries the energy of a grenade." },
  },
  {
    kicker: "Chapter 06 — 2049 projection", title: "If nothing changes",
    body: "Demo projection: collisions breed collisions. The red shell thickens until launching through it becomes a gamble no mission can take.",
    inset: { tag: "Inset / Projection", name: "Kessler cascade", text: "Runaway chain reaction model — illustrative demo scenario." },
  },
];

export default function Home() {
  const counterRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);

    // census counter counts up once on arrival (2025 demo figure)
    const target = 14820000, t0 = performance.now(), dur = 2200;
    let cRaf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      if (counterRef.current) {
        const s = formatCount(Math.round(target * e));
        counterRef.current.innerHTML = `${s.slice(0, 7)}<em>${s.slice(7)}</em>`;
      }
      if (p < 1) cRaf = requestAnimationFrame(tick);
    };
    cRaf = requestAnimationFrame(tick);

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    rootRef.current?.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { cancelAnimationFrame(raf); cancelAnimationFrame(cRaf); lenis.destroy(); io.disconnect(); };
  }, []);

  return (
    <div ref={rootRef}>
      {/* ===== FULL-SCREEN EARTH FILM HERO ===== */}
      <section className="hero" aria-label="Earth orbiting in space — OrbitWatch film">
        <HeroVideo label="Earth turning slowly in orbit, city lights and atmosphere rim" />
        <div className="reticles" aria-hidden="true">
          <span className="reticle r1"><i />TRK-01 · SAT</span>
          <span className="reticle r2"><i />TRK-02 · DEBRIS</span>
          <span className="reticle r3"><i />TRK-03 · RELAY</span>
        </div>
        <div className="hud-top hero-in" style={{ animationDelay: ".2s" }}>
          <span>Orbital census <b>/ demo data</b></span>
          <span className="hide-m">Alt 400–2,000 km</span>
          <span>1957 — 2049</span>
        </div>
        <div className="hero-copy" data-hero-fade>
          <p className="hero-kicker hero-in" style={{ animationDelay: ".15s" }}>[ Space is the dream of <span>humanity</span> ]</p>
          <h1 className="hero-in" style={{ animationDelay: ".32s" }}>Orbit is filling up.<br /><em>Fast.</em></h1>
          <p className="hero-sub hero-in" style={{ animationDelay: ".52s" }}>
            From one small sphere in 1957 to millions of fragments today — the story of
            everything we have left circling the planet, and what happens if nothing changes.
          </p>
          <div className="cta-row hero-in" style={{ animationDelay: ".7s" }}>
            <Link href="/solutions" className="btn btn-red">See the solutions</Link>
            <Link href="/data" className="btn btn-ghost">Explore the data</Link>
          </div>
        </div>
        <div className="hud-bottom" data-hero-fade>
          <div>
            <p className="counter-label">Debris objects — demo census</p>
            <div className="counter" ref={counterRef}>000.000.<em>000</em></div>
          </div>
          <div className="year-box">
            <p className="counter-label">Year</p>
            <div className="year">2025</div>
          </div>
        </div>
      </section>

      <div className="page-body">
        {/* ===== CHAPTERS ===== */}
        <section className="chapters" aria-label="The orbital debris story, chapter by chapter">
          <div className="chapters-head reveal">
            <p className="kicker">The Story · 1957 — 2049</p>
            <h2>Six chapters of a <span>crowded sky</span></h2>
          </div>
          <div className="chapter-grid">
            {CHAPTERS.map((c, i) => (
              <article key={c.kicker} className="chapter-card reveal" style={{ transitionDelay: `${(i % 3) * 110}ms` }}>
                <p className="kicker">{c.kicker}</p>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <aside className="chapter-inset">
                  <span className="tag">{c.inset.tag}</span>
                  <h4>{c.inset.name}</h4>
                  <p>{c.inset.text}</p>
                </aside>
              </article>
            ))}
          </div>
        </section>

        {/* ===== FINALE ===== */}
        <section className="finale-band">
          <div className="reveal">
            <div className="big-num">123.001.210</div>
            <h2>Environmental harm<br />can be stopped</h2>
            <p>
              That is the demo-projected fragment count for 2049 if orbit keeps filling
              the way it has since 1957. It is a projection, not a destiny — removal
              technology and responsible launches can bend the curve.
            </p>
            <div className="cta-row">
              <Link href="/solutions" className="btn btn-red">See the solutions</Link>
              <Link href="/data" className="btn btn-ghost">Explore the data</Link>
            </div>
          </div>
        </section>

        <MissionControl />
      </div>
    </div>
  );
}
