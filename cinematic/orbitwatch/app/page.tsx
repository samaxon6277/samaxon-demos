"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { film, filmAt, formatCount } from "@/lib/film";
import EarthSequence, { FRAME_COUNT } from "@/components/EarthSequence";
import MissionControl from "@/components/MissionControl";


const CHAPTERS = [
  {
    from: 0.07, to: 0.2, kicker: "Chapter 01 — 1957", title: "The first signal",
    body: "One small metal sphere crosses the night sky. Humanity has entered orbit — and left its first object behind.",
    inset: { tag: "Inset / Object 0001", name: "Sputnik-1 class", text: "83 kg · 58 cm sphere · the first tracked object in Earth orbit." },
  },
  {
    from: 0.2, to: 0.36, kicker: "Chapter 02 — The crowded dawn", title: "Everyone launches",
    body: "Weather satellites, spy cameras, communication relays. Every rocket leaves stages, bolts and paint flakes spinning at 28,000 km/h.",
    inset: { tag: "Inset / Relay class", name: "Comms satellite", text: "Solar wings span 10 m. One dead relay becomes a permanent hazard." },
  },
  {
    from: 0.36, to: 0.52, kicker: "Chapter 03 — Fragmentation", title: "The sky shatters",
    body: "Exploding fuel tanks and anti-satellite tests turn single objects into clouds of shrapnel. Each fragment is a bullet that never slows down.",
    inset: { tag: "Inset / Fragment cloud", name: "Break-up event", text: "A single explosion can scatter 3,000+ tracked pieces in one second." },
  },
  {
    from: 0.52, to: 0.68, kicker: "Chapter 04 — 2009", title: "Collision course",
    body: "Two satellites meet at a combined 42,000 km/h. The crash proves the warning: orbit is now dense enough to destroy itself.",
    inset: { tag: "Inset / Collision", name: "Iridium-class impact", text: "790 km altitude · two spacecraft · thousands of new fragments." },
  },
  {
    from: 0.68, to: 0.84, kicker: "Chapter 05 — Today", title: "The constellation era",
    body: "Thousands of internet satellites join the shell. Tracking networks watch what they can — most fragments are too small to see, big enough to kill.",
    inset: { tag: "Inset / Constellation", name: "Broadband shell", text: "A 1 cm fragment at orbital speed carries the energy of a grenade." },
  },
  {
    from: 0.84, to: 0.905, kicker: "Chapter 06 — 2049 projection", title: "If nothing changes",
    body: "Demo projection: collisions breed collisions. The red shell thickens until launching through it becomes a gamble no mission can take.",
    inset: { tag: "Inset / Projection", name: "Kessler cascade", text: "Runaway chain reaction model — illustrative demo scenario." },
  },
];

const CHECKS = [
  "Orbit analysis engine",
  "Realistic Earth frames",
  "Satellite tracking overlay",
  "Debris census sync",
  "Typography loaded",
];

function SatelliteSvg({ variant }: { variant: number }) {
  const tilt = [-14, 10, -6, 18, -20, 8][variant % 6];
  return (
    <svg width="150" height="92" viewBox="0 0 150 92" fill="none" aria-hidden="true">
      <g transform={`rotate(${tilt} 75 46)`}>
        <rect x="6" y="34" width="46" height="24" fill="#123a63" stroke="#3d8bff" strokeWidth="1" />
        <rect x="98" y="34" width="46" height="24" fill="#123a63" stroke="#3d8bff" strokeWidth="1" />
        {[18, 30, 42].map((x) => <line key={x} x1={x} y1="34" x2={x} y2="58" stroke="#3d8bff" strokeWidth="0.7" />)}
        {[110, 122, 134].map((x) => <line key={x} x1={x} y1="34" x2={x} y2="58" stroke="#3d8bff" strokeWidth="0.7" />)}
        <rect x="60" y="28" width="30" height="36" fill="#1a1e23" stroke="#f4f4f2" strokeWidth="1.2" />
        <circle cx="75" cy="46" r="6" stroke="#ff2a1e" strokeWidth="1.4" />
        <circle cx="75" cy="46" r="2" fill="#ff2a1e" />
        <line x1="75" y1="28" x2="75" y2="14" stroke="#f4f4f2" strokeWidth="1.2" />
        <circle cx="75" cy="11" r="3" fill="#ff2a1e" />
      </g>
      <ellipse cx="75" cy="46" rx="70" ry="20" stroke="#ff2a1e" strokeWidth="0.8" strokeDasharray="3 5" opacity="0.65" transform="rotate(-12 75 46)" />
    </svg>
  );
}

export default function Home() {
  const [framesLoaded, setFramesLoaded] = useState(0);
  const [checks, setChecks] = useState<boolean[]>([false, false, false, false, false]);
  const [loaded, setLoaded] = useState(false);
  const [chapter, setChapter] = useState(-2); // -2 dream, -1 none, 0..5 chapters, 99 finale
  const filmRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const chapterRef = useRef(-2);

  // Real loading milestones: first Earth frame, frame stream, first paint, fonts.
  // Remaining frames keep streaming in behind the film (nearest-frame fallback).
  useEffect(() => {
    let alive = true;
    const mark = (i: number) => alive && setChecks((c) => { const n = [...c]; n[i] = true; return n; });
    mark(0);
    document.fonts.ready.then(() => mark(4));
    const iv = setInterval(() => {
      if (film.textureReady) mark(1);
      if (film.firstFrame) mark(2);
      if (film.framesLoaded >= Math.floor(FRAME_COUNT * 0.55)) { mark(3); clearInterval(iv); }
    }, 90);
    return () => { alive = false; clearInterval(iv); };
  }, []);

  const doneCount = checks.filter(Boolean).length;
  useEffect(() => {
    if (doneCount === CHECKS.length) {
      const t = setTimeout(() => setLoaded(true), 420);
      return () => clearTimeout(t);
    }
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
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const st = ScrollTrigger.create({
      trigger: filmRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        film.progress = p;
        const { year, count } = filmAt(p);
        if (counterRef.current) {
          const s = formatCount(count);
          counterRef.current.innerHTML = `${s.slice(0, 7)}<em>${s.slice(7)}</em>`;
        }
        if (yearRef.current) yearRef.current.textContent = String(year);
        if (railRef.current) railRef.current.style.width = `${p * 100}%`;
        let next = -1;
        if (p < 0.07) next = -2;
        else if (p >= 0.905) next = 99;
        else CHAPTERS.forEach((c, i) => { if (p >= c.from && p < c.to) next = i; });
        if (next !== chapterRef.current) { chapterRef.current = next; setChapter(next); }
      },
    });
    return () => { st.kill(); gsap.ticker.remove(tick); lenis.destroy(); film.progress = 0; };
  }, []);

  const pct = Math.round((doneCount / CHECKS.length) * 100);

  return (
    <>
      <div className={`loader${loaded ? " done" : ""}`} role="status" aria-label="Loading OrbitWatch">
        <div className="loader-box">
          <div className="loader-head">
            <span className="t">ORBITWATCH</span>
            <span className="pct">{pct}%</span>
          </div>
          {CHECKS.map((label, i) => (
            <div key={label} className={`check${checks[i] ? " on" : ""}`}>
              <span className="box">
                {checks[i] && (
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6.5 4.8 9 10 3" stroke="#ff2a1e" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                )}
              </span>
              {label}
              <span className="st">{checks[i] ? "OK" : "···"}</span>
            </div>
          ))}
          <div className="loader-bar"><i style={{ width: `${pct}%` }} /></div>
          <p className="loader-frames">Earth frames {framesLoaded}/{FRAME_COUNT} · realistic orbit sequence</p>
        </div>
      </div>

      <section className="film" ref={filmRef} aria-label="Space debris scroll story, 1957 to 2049">
        <div className="film-sticky">
          <div className="film-canvas">
            <EarthSequence onProgress={(n) => { film.framesLoaded = n; setFramesLoaded(n); }} />
          </div>
          <div className="reticles" aria-hidden="true">
            <span className="reticle r1"><i />TRK-01 · SAT</span>
            <span className="reticle r2"><i />TRK-02 · DEBRIS</span>
            <span className="reticle r3"><i />TRK-03 · RELAY</span>
          </div>
          <div className="film-vignette" />
          <div className="hud">
            <div className="hud-top">
              <span>Orbital census <b>/ live scroll</b></span>
              <span className="hide-m">Alt 400–2,000 km</span>
              <span>Demo data</span>
            </div>

            <div className={`dream${chapter === -2 ? " show" : ""}`}>
              <div>
                <h1>[SPACE IS THE DREAM<br />OF <span>HUMANITY</span>]</h1>
                <p className="scroll-hint">Scroll — 1957 to 2049</p>
              </div>
            </div>

            {CHAPTERS.map((c, i) => (
              <article key={c.kicker} className={`chapter${chapter === i ? " show" : chapter > i ? " hide-up" : ""}`}>
                <p className="kicker">{c.kicker}</p>
                <h2>{c.title}</h2>
                <p>{c.body}</p>
              </article>
            ))}
            {CHAPTERS.map((c, i) => (
              <aside key={c.inset.name} className={`inset${chapter === i ? " show" : ""}`} aria-hidden={chapter !== i}>
                <span className="tag">{c.inset.tag}</span>
                <SatelliteSvg variant={i} />
                <h4>{c.inset.name}</h4>
                <p>{c.inset.text}</p>
              </aside>
            ))}

            <div className={`finale${chapter === 99 ? " show" : ""}`}>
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

            <div className="hud-bottom" style={{ opacity: chapter === 99 ? 0 : 1, transition: "opacity .5s" }}>
              <div>
                <p className="counter-label">Debris objects — demo census</p>
                <div className="counter" ref={counterRef}>000.000.<em>001</em></div>
              </div>
              <div className="year-box">
                <p className="counter-label">Year</p>
                <div className="year" ref={yearRef}>1957</div>
              </div>
            </div>
            <div className="progress-rail"><i ref={railRef} /></div>
          </div>
        </div>
      </section>
      <MissionControl />
    </>
  );
}
