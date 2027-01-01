'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import HeroVideo from './HeroVideo';

const LAYERS = [
  ['01', 'Smart cap', 'Temperature display, glow ring, sip reminder — tap to wake'],
  ['02', 'Sensor ring', 'Reads temperature + purity at the neck after every refill'],
  ['03', 'Carbon filter', 'Replaceable cartridge · demo life 90 days'],
  ['04', 'Inner steel chamber', 'Food-grade steel that actually holds your water'],
  ['05', 'Outer steel body', 'Double-wall matte shell — cold stays cold, hands stay dry'],
];

/* Full-screen film hero. The bottle video is the website itself —
   no framed panel, no scroll scrub. */
export default function Film() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  return (
    <section className="fs-hero" aria-label="HydraPulse Smart Bottle Pro film">
      <HeroVideo label="HydraPulse smart bottle film — matte teal bottle with water droplets, rotating in studio light" />
      <div className="fs-copy">
        <span className="eyebrow">HydraPulse Smart Bottle Pro · 750 ml</span>
        <h1 className="fs-title">Because you<br /><em>deserve better</em><br />hydration.</h1>
        <p>A matte steel smart bottle — a temperature display in the cap, a purity sensor at the neck, and an account of every sip. The bottle tells its own story.</p>
        <div className="hero-cta">
          <Link className="btn primary" href="/shop">Shop · $69 demo</Link>
          <Link className="btn ghost" href="/features">See features</Link>
        </div>
        <div className="fs-stats" aria-label="Highlights, demo figures">
          <div><b>98%</b><span>purity score · demo</span></div>
          <div><b>19–42°C</b><span>live temperature · demo</span></div>
          <div><b>750 ml</b><span>tracked per fill · demo</span></div>
        </div>
      </div>
      <div className="fs-scrollcue" aria-hidden="true"><i />Scroll</div>
    </section>
  );
}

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
        const p = Math.min(1, (t - t0) / 1600);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <b ref={ref}>{v}{suffix}</b>;
}

/* The old scroll-story chapters, now calm premium sections that slide
   over the film with a solid background. */
export function StorySections() {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = wrap.current?.querySelectorAll('.reveal');
    if (!els) return;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.16 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap}>
      <section className="section story-split">
        <div className="reveal">
          <span className="eyebrow">01 · Purity, measured</span>
          <h2>Every sip,<br /><em>accounted for.</em></h2>
          <p className="story-p">The cap sensor reads the water as it rises — purity, sips and refills, quietly kept in sync. No buzzing, no nagging, only clear information.</p>
          <div className="counters">
            <div><Count to={98} suffix="%" /><span>purity score · demo</span></div>
            <div><Count to={750} /><span>ml tracked per fill · demo</span></div>
            <div><Count to={12} /><span>sip reminders a day · demo</span></div>
          </div>
        </div>
        <div className="reveal story-card">
          <span className="eyebrow">02 · Temperature, live</span>
          <h3>From <em>19°C</em> crisp<br />to <em>42°C</em> warm.</h3>
          <p>The cap display changes with the water, not with the weather — degree by degree, with you.</p>
          <div className="temp-card">
            <div className="on"><b>19°C</b><span>crisp &amp; cold</span></div>
            <div className="temp-now"><b>Live</b><span>right now · demo</span></div>
            <div className="on"><b>42°C</b><span>warm &amp; ready</span></div>
          </div>
        </div>
      </section>

      <section className="section layers-split">
        <div className="reveal">
          <span className="eyebrow">03 · Inside the bottle</span>
          <h2>Five layers.<br /><em>One quiet machine.</em></h2>
          <ul className="layer-list">
            {LAYERS.map(([n, t, d]) => (
              <li key={n}><b><em>{n}</em>{t}</b><span>{d}</span></li>
            ))}
          </ul>
        </div>
        <figure className="reveal exploded-fig">
          <img src="/exploded.webp" alt="HydraPulse exploded view: smart cap, sensor ring, carbon filter, inner steel chamber and outer steel body" />
          <figcaption>Exploded view · demo visual</figcaption>
        </figure>
      </section>
    </div>
  );
}
