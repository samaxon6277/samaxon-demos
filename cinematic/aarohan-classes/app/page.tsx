'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CtaBand, I, Reveal } from '../components/ui';
import { COURSES, GalleryArt } from '../components/pages';
import SeqCanvas from '../components/SeqCanvas';

const LabCanvas = dynamic(() => import('../components/Scene3D').then(m => m.LabCanvas), { ssr: false });

const CHAPTERS = [
  { at: 0, eyebrow: 'Aarohan Classes — Demo Website', title: <>Har seedhi,<br /><span className="grad">manzil ke kareeb.</span></>, body: 'JEE, NEET, Boards aur Foundation ke liye teacher-led premium classroom aur personal mentorship — chhote batches, roz practice, har doubt ka jawab. Scroll karo, seedhiyan chadho.' },
  { at: 0.24, eyebrow: 'Step 01 — Foundation', title: <>Neev mazboot,<br />toh imarat unchi.</>, body: 'Class 8–10 me Maths aur Science ke concept itne saaf ki aage ki har class aasan lage. Ratta nahi — samajh.' },
  { at: 0.48, eyebrow: 'Step 02 — JEE & NEET', title: <>Mentor saath,<br />focus manzil par.</>, body: 'Physics, Chemistry, Maths, Biology — har chapter ke formula cards, roz DPP aur hafte me do test. Teacher har galti pakadta hai, sudhaarta hai, aage badhata hai.' },
  { at: 0.72, eyebrow: 'Step 03 — Boards', title: <>Answer-writing hi<br />number laati hai.</>, body: 'Class 10 aur 12 ke liye board pattern ki practice, sample papers aur teen daur revision — exam hall me koi ghabrahat nahi.' },
  { at: 0.9, eyebrow: 'Manzil — Aarohan', title: <>Upar se nazara<br />kuch aur hi hai.</>, body: 'Neeche ke number demo sample hain — asal institute apne verified aankde yahan dikhayega. Pehli seedhi muft hai: ek free demo class.' },
];

function Film() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [counts, setCounts] = useState([0, 0, 0]);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: wrapRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.6,
      onUpdate: self => {
        progressRef.current = self.progress;
        let ch = 0;
        CHAPTERS.forEach((c, i) => { if (self.progress >= c.at - 0.04) ch = i; });
        setChapter(prev => (prev === ch ? prev : ch));
        setHint(self.progress < 0.03);
        const t = Math.min(1, Math.max(0, (self.progress - 0.84) / 0.1));
        const e = 1 - Math.pow(1 - t, 3);
        setCounts([Math.round(1200 * e), Math.round(12 * e), Math.round(28 * e)]);
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section className="film" ref={wrapRef} aria-label="Aarohan classroom film">
      <div className="film-sticky">
        <div className="film-layout">
        <div className="chapter-col">
        {CHAPTERS.map((c, i) => (
          <div key={i} className={`chapter${chapter === i ? ' show' : ''}`} aria-hidden={chapter !== i}>
            <div className="chapter-in">
              <div className="chapter-card">
                <span className="eyebrow">{c.eyebrow}</span>
                {i === 0 ? <h1>{c.title}</h1> : <h2>{c.title}</h2>}
                <p>{c.body}</p>
                {i === 0 && (
                  <>
                    <div className="hero-ctas">
                      <Link href="/admission" className="btn btn-primary">Free Demo Class {I.arrow}</Link>
                      <Link href="/courses" className="btn btn-ghost">Courses Dekho</Link>
                    </div>
                    <div className="hero-stats">
                      <div><b>1,200+</b><span>Students*</span></div>
                      <div><b>12 saal</b><span>Tajurba*</span></div>
                      <div><b>28</b><span>Chalte batches*</span></div>
                    </div>
                    <p className="demo-note">*Demo sample figures — asal institute apne verified aankde dikhayega.</p>
                  </>
                )}
                {i === CHAPTERS.length - 1 && (
                  <>
                    <div className="counters">
                      <div className="counter"><b>{counts[0].toLocaleString('en-IN')}+</b><span>Students (demo sample)</span></div>
                      <div className="counter"><b>{counts[1]} saal</b><span>Padhane ka tajurba (demo)</span></div>
                      <div className="counter"><b>{counts[2]}</b><span>Chalte batches (demo)</span></div>
                    </div>
                    <div className="hero-ctas">
                      <Link href="/admission" className="btn btn-amber">Pehli Seedhi Muft — Demo Lo {I.arrow}</Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
        </div>
        <div className="film-mediacol">
          <div className="film-panel">
            <SeqCanvas progress={progressRef} range={[0, 0.92]} label="Demo classroom film — teacher-led lesson, scroll to play" />
            <span className="panel-caption">Teacher-led premium classroom<small>Demo film · scroll karke lesson aage badhao</small></span>
          </div>
          <div className="course-strip" aria-label="Courses">
            <span><b>JEE</b>Main + Advanced</span>
            <span><b>NEET</b>NEET-UG</span>
            <span><b>Boards</b>Class 10 &amp; 12</span>
            <span><b>Foundation</b>Class 8–10</span>
          </div>
        </div>
        </div>
        <div className="film-rail" aria-hidden>
          {CHAPTERS.map((_, i) => <i key={i} className={chapter === i ? 'on' : ''} />)}
        </div>
        <div className="scroll-hint" style={{ opacity: hint ? 1 : 0 }}><i />SCROLL KARO</div>
      </div>
    </section>
  );
}

function Lab() {
  const [mode, setMode] = useState('globe');
  const rotRef = useRef({ x: 0.08, y: 0.4, vx: 0, vy: 0 });
  const drag = useRef<{ on: boolean; lx: number; ly: number }>({ on: false, lx: 0, ly: 0 });
  const modes: [string, string, string][] = [
    ['globe', 'Globe', 'Duniya ghumao — Geography se lekar sapno tak, har manzil pehle nazar me aani chahiye.'],
    ['atom', 'Atom', 'Physics aur Chemistry ka dil — chhoti si cheez, lekin poori duniya isi se bani hai.'],
    ['book', 'Khuli Kitaab', 'Har page ek nayi seedhi. Kitaab kholo, atom jagao, manzil khud kareeb aayegi.'],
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
                  <h2>Pakdo, ghumao,<br />khud explore karo.</h2>
                  <p>{active[2]} Neeche se chuno aur model ko ungli ya mouse se drag karke ghumao.</p>
                </div>
                <div className="seg" role="tablist" aria-label="3D model chuno">
                  {modes.map(([id, label]) => (
                    <button key={id} role="tab" aria-selected={mode === id} className={mode === id ? 'on' : ''} onClick={() => setMode(id)}>{label}</button>
                  ))}
                </div>
                <ul className="lab-points">
                  <li><span className="dot">{I.check}</span>Asal 3D model — photo ya video nahi, browser me live banta hai.</li>
                  <li><span className="dot">{I.check}</span>Drag karne par ghumta hai, chhodne par apni raftaar se rukta hai.</li>
                  <li><span className="dot">{I.check}</span>Globe, Atom aur Kitaab — teeno Aarohan ki pehchan hain.</li>
                </ul>
              </div>
              <div
                className="lab-canvas"
                role="application"
                aria-label="3D model — drag karke ghumao"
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
                <span className="lab-hint">DRAG KARKE GHUMAO</span>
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
      <Film />
      <Lab />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Courses</span>
            <h2>Apni manzil chuno,<br />seedhi hum banayenge.</h2>
            <p>Har course me chhota batch, roz practice aur test ke baad sudhaar. Timings aur fees demo sample hain.</p>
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
                    Poori jaankari {I.arrow}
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
            <span className="eyebrow">Campus jhalak</span>
            <h2>Rang, roshni aur<br />roz ki mehnat.</h2>
            <p>Neeche ki tasveerein demo art hain. Poori gallery me bada karke dekho.</p>
          </div>
          <div className="gal-grid">
            {[['Seedhiyon wali subah', 0], ['Atom lab', 1], ['Khuli kitaab', 2]].map(([t, kind]: any, i) => (
              <Reveal key={t} delay={i * 100}>
                <Link href="/gallery" className="gal-tile" style={{ display: 'block' }} aria-label="Gallery kholo">
                  <span className="art"><GalleryArt kind={kind} seed={i} /></span>
                  <span className="gal-cap"><b>{t}</b><span>Demo art — gallery me dekho</span></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="grid3" style={{ marginTop: 26 }}>
            {[
              [I.users, 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'Faculty se milo', 'Demo profiles ke saath teachers ka tareeka samjho.', '/faculty'],
              [I.trophy, 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'Results — saaf baat', 'Demo sample, koi nakli topper ya rank ka daava nahi.', '/results'],
              [I.target, 'linear-gradient(140deg,#14B8A6,#0D9488)', 'Fees & Scholarships', 'Demo fees aur scholarship ke niyam saaf shabdon me.', '/fees'],
            ].map(([icon, bg, t, d, href]: any, i) => (
              <Reveal key={t} delay={i * 110}>
                <Link href={href} className="card" style={{ display: 'block', height: '100%' }}>
                  <div className="ic" style={{ background: bg }}>{icon}</div>
                  <h3>{t}</h3><p>{d}</p>
                  <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center', marginTop: 16, color: 'var(--indigo)', fontWeight: 800 }}>Kholo {I.arrow}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
