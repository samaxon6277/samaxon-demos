"use client";
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CtaBand, I, Reveal } from '../components/ui';
import { COURSES, GalleryArt } from '../components/pages';
import HeroVideo from '../components/HeroVideo';

const LabCanvas = dynamic(() => import('../components/Scene3D').then(m => m.LabCanvas), { ssr: false });

const STEPS = [
  { eyebrow: 'Step 01 — Foundation', title: 'Strong foundations, taller buildings.', body: 'In Classes 8–10, Maths and Science concepts are taught so clearly that every class ahead feels easier. Understanding, not rote learning.' },
  { eyebrow: 'Step 02 — JEE & NEET', title: 'A mentor beside you, eyes on the goal.', body: 'Physics, Chemistry, Maths and Biology — formula cards for every chapter, daily practice sheets and two tests a week. Your teacher catches every mistake, corrects it and moves you forward.' },
  { eyebrow: 'Step 03 — Boards', title: 'Answer-writing is what scores marks.', body: 'Board-pattern practice, sample papers and three rounds of revision for Classes 10 and 12 — so there is no nervousness in the exam hall.' },
  { eyebrow: 'The Summit — Aarohan', title: 'The view from the top is different.', body: 'The numbers below are demo samples — a real institute would show its own verified figures here. The first step is free: one free demo class.' },
];

function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1700);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <b ref={ref}>{v.toLocaleString('en-IN')}{suffix}</b>;
}

function Steps() {
  return (
    <section className="section steps-section">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Step by Step</span>
            <h2>From foundation to the summit,<br />every step is clear.</h2>
          </div>
        </Reveal>
        <div className="steps-grid">
          {STEPS.map((c, i) => (
            <Reveal key={c.eyebrow} delay={i * 110}>
              <article className="step-card">
                <span className="step-num">0{i + 1}</span>
                <span className="eyebrow">{c.eyebrow}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="steps-band">
            <div className="counters2">
              <div className="counter2"><Count to={1200} suffix="+" /><span>Students (demo sample)</span></div>
              <div className="counter2"><Count to={12} suffix=" yrs" /><span>Teaching experience (demo)</span></div>
              <div className="counter2"><Count to={28} /><span>Running batches (demo)</span></div>
            </div>
            <Link href="/admission" className="btn btn-amber">First Step Free — Book a Demo {I.arrow}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Lab() {
  const [mode, setMode] = useState('globe');
  const rotRef = useRef({ x: 0.08, y: 0.4, vx: 0, vy: 0 });
  const drag = useRef<{ on: boolean; lx: number; ly: number }>({ on: false, lx: 0, ly: 0 });
  const modes: [string, string, string][] = [
    ['globe', 'Globe', 'Spin the world — from Geography to your dreams, every goal should first come into view.'],
    ['atom', 'Atom', 'The heart of Physics and Chemistry — a tiny thing, yet the whole world is built from it.'],
    ['book', 'Open Book', 'Every page is a new step. Open the book, wake the atom, and the goal draws closer on its own.'],
  ];
  const active = modes.find(m => m[0] === mode)!;
  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <Reveal>
          <div className="lab">
            <div className="lab-grid">
              <div>
                <span className="eyebrow" style={{ color: '#FCD34D' }}>Knowledge Lab — 3D</span>
                <div className="section-head" style={{ marginBottom: 24 }}>
                  <h2>Hold it, spin it,<br />explore it yourself.</h2>
                  <p>{active[2]} Choose below and drag the model with your finger or mouse to spin it.</p>
                </div>
                <div className="seg" role="tablist" aria-label="Choose a 3D model">
                  {modes.map(([id, label]) => (
                    <button key={id} role="tab" aria-selected={mode === id} className={mode === id ? 'on' : ''} onClick={() => setMode(id)}>{label}</button>
                  ))}
                </div>
                <ul className="lab-points">
                  <li><span className="dot">{I.check}</span>A real 3D model — not a photo or video; it is built live in your browser.</li>
                  <li><span className="dot">{I.check}</span>It spins as you drag, and settles with its own momentum when you let go.</li>
                  <li><span className="dot">{I.check}</span>The Globe, the Atom and the Book — the three symbols of Aarohan.</li>
                </ul>
              </div>
              <div
                className="lab-canvas"
                role="application"
                aria-label="3D model — drag to spin"
                onPointerDown={e => { drag.current = { on: true, lx: e.clientX, ly: e.clientY }; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); }}
                onPointerMove={e => {
                  if (!drag.current.on) return;
                  const dx = e.clientX - drag.current.lx, dy = e.clientY - drag.current.ly;
                  drag.current.lx = e.clientX; drag.current.ly = e.clientY;
                  rotRef.current.y += dx * 0.008;
                  rotRef.current.x += dy * 0.005;
                  rotRef.current.vx = dx * 0.008;
                  rotRef.current.vy = dy * 0.005;
                }}
                onPointerUp={() => { drag.current.on = false; }}
                onPointerCancel={() => { drag.current.on = false; }}
              >
                <LabCanvas mode={mode} rotRef={rotRef} />
                <span className="lab-hint">DRAG TO SPIN</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="fs-hero" aria-label="Aarohan classroom film">
        <HeroVideo label="Demo classroom film — teacher-led premium lesson, students learning at their desks" />
        <div className="fs-copy">
          <span className="eyebrow fs-eyebrow">Aarohan Classes — Demo Website</span>
          <h1 className="fs-title">Every step,<br /><span className="grad">closer to the goal.</span></h1>
          <p className="fs-sub">A teacher-led premium classroom and personal mentorship for JEE, NEET, Boards and Foundation — small batches, daily practice, and an answer to every doubt.</p>
          <div className="hero-ctas">
            <Link href="/admission" className="btn btn-amber">Free Demo Class {I.arrow}</Link>
            <Link href="/courses" className="btn btn-ghost fs-ghost">Explore Courses</Link>
          </div>
          <div className="fs-stats" aria-label="Highlights, demo figures">
            <div><b>1,200+</b><span>Students*</span></div>
            <div><b>12 yrs</b><span>Experience*</span></div>
            <div><b>28</b><span>Running batches*</span></div>
          </div>
          <p className="fs-note">*Demo sample figures — a real institute would show its own verified numbers.</p>
        </div>
        <div className="fs-courses" aria-label="Courses">
          <span><b>JEE</b>Main + Advanced</span>
          <span><b>NEET</b>NEET-UG</span>
          <span><b>Boards</b>Class 10 &amp; 12</span>
          <span><b>Foundation</b>Class 8–10</span>
        </div>
        <div className="fs-scrollcue" aria-hidden="true"><i />Scroll</div>
      </section>

      <div className="page-body">
      <Steps />
      <Lab />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Courses</span>
            <h2>Choose your goal,<br />we will build the steps.</h2>
            <p>Every course has a small batch, daily practice and correction after every test. Timings and fees are demo samples.</p>
          </div>
          <div className="grid2">
            {COURSES.map((c, i) => (
              <Reveal key={c.name} delay={(i % 2) * 110}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="ic" style={{ background: c.color }}>{c.icon}</div>
                  <h3>{c.name}</h3>
                  <p style={{ color: 'var(--teal)', fontWeight: 800, fontSize: 14, marginBottom: 10 }}>{c.cls}</p>
                  <p>{c.desc}</p>
                  <div className="meta-row">
                    {c.batches.map(([b, t]) => <span key={b} className="teal">{b}: {t}</span>)}
                  </div>
                  <Link href="/courses" style={{ display: 'inline-flex', gap: 8, alignItems: 'center', marginTop: 20, color: 'var(--indigo)', fontWeight: 800 }}>
                    Full details {I.arrow}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Campus Glimpse</span>
            <h2>Colour, light and<br />daily hard work.</h2>
            <p>The images below are demo art. Open the full gallery to see them larger.</p>
          </div>
          <div className="gal-grid">
            {[['Morning on the steps', 0], ['Atom lab', 1], ['Open book', 2]].map(([t, kind]: any, i) => (
              <Reveal key={t} delay={i * 100}>
                <Link href="/gallery" className="gal-tile" style={{ display: 'block' }} aria-label="Open gallery">
                  <span className="art"><GalleryArt kind={kind} seed={i} /></span>
                  <span className="gal-cap"><b>{t}</b><span>Demo art — view in gallery</span></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="grid3" style={{ marginTop: 26 }}>
            {[
              [I.users, 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'Meet the faculty', 'See how our teachers teach, through demo profiles.', '/faculty'],
              [I.trophy, 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'Results — stated plainly', 'Demo samples — no fake topper or rank claims.', '/results'],
              [I.target, 'linear-gradient(140deg,#14B8A6,#0D9488)', 'Fees & Scholarships', 'Demo fees and scholarship rules, in plain words.', '/fees'],
            ].map(([icon, bg, t, d, href]: any, i) => (
              <Reveal key={t} delay={i * 110}>
                <Link href={href} className="card" style={{ display: 'block', height: '100%' }}>
                  <div className="ic" style={{ background: bg }}>{icon}</div>
                  <h3>{t}</h3><p>{d}</p>
                  <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center', marginTop: 16, color: 'var(--indigo)', fontWeight: 800 }}>Open {I.arrow}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      </div>
    </>
  );
}
