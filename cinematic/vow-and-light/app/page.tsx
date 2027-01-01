"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { ArtFrame, Reveal, WORKS } from "@/components/ui";
import HeroVideo from "@/components/HeroVideo";

function Counter({ to, suffix }: { to: number; suffix: string }) {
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
        const p = Math.min(1, (t - t0) / 1800);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <b ref={ref}>{v.toLocaleString("en-IN")}{suffix}</b>;
}

export default function Home() {
  const stripRef = useRef<HTMLDivElement>(null);
  const strip = useRef({ x: 0, tx: 0, down: false, startX: 0, startTx: 0 });

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      const s = strip.current;
      s.x += (s.tx - s.x) * 0.085;
      if (stripRef.current && stripRef.current.parentElement) {
        const max = Math.max(0, stripRef.current.scrollWidth - stripRef.current.parentElement.clientWidth + 44);
        s.tx = Math.max(-max, Math.min(0, s.tx));
        const tilt = Math.max(-9, Math.min(9, (s.tx - s.x) * 0.06));
        stripRef.current.style.transform = `translate3d(${s.x}px,0,0) rotateY(${tilt}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  const stripBy = (dir: number) => { strip.current.tx += dir * 356; };

  return (
    <>
      <section className="fs-hero" aria-label="Destination wedding film">
        <HeroVideo label="Destination wedding film — bride in white gown and groom in tuxedo, holding hands in golden light" />
        <div className="fs-copy">
          <p className="kicker fs-kicker">Vow &amp; Light · Wedding Photography</p>
          <h1 className="fs-title">Where light<br /><em>keeps the vow.</em></h1>
          <p className="fs-sub">Elegant destination wedding photography and film — a white gown, golden light, white flowers. Below, the gallery also holds Indian celebrations — mandap, haldi and reception.</p>
          <div className="row fs-row">
            <Link href="/contact" className="btn btn-maroon">Check Your Date</Link>
            <Link href="/portfolio" className="btn btn-ghost fs-ghost">View Portfolio</Link>
          </div>
        </div>
        <div className="fs-meta" aria-hidden="true">Destination wedding film · Demo studio</div>
        <div className="fs-scrollcue" aria-hidden="true"><i />Scroll</div>
      </section>

      <div className="page-body">
      <section className="section">
        <div className="wrap story-split">
          <Reveal>
            <p className="kicker">Golden Hour</p>
            <h2 className="story-h">Every moment, <em>like a film.</em></h2>
            <p className="lead" style={{ marginTop: 18 }}>Evening light through arched windows, hand in hand — we do not chase poses, we capture real moments. Light, colour and feeling, all together.</p>
            <div className="counters">
              <div className="counter"><Counter to={480} suffix="+" /><span>Weddings · Demo</span></div>
              <div className="counter"><Counter to={9} suffix="" /><span>Years · Demo</span></div>
              <div className="counter"><Counter to={26} suffix="" /><span>Cities · Demo</span></div>
            </div>
            <p className="muted" style={{ marginTop: 16, fontSize: 14 }}>These numbers are for the demo — a real studio would place its own true figures here.</p>
          </Reveal>
          <Reveal>
            <figure className="story-fig">
              <img src="/wedding-hero.webp" alt="Bride and groom in golden light at a destination wedding — demo photograph" />
              <figcaption>Golden hour · demo photo</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section frames-band">
        <div className="wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <p className="kicker" style={{ display: "inline-block" }}>Frames</p>
            <h2 className="story-h">Your story, <em>in the next frame.</em></h2>
            <p className="lead" style={{ margin: "18px auto 30px" }}>Like every frame of a film, every photograph of your wedding will become a story.</p>
            <div className="row" style={{ display: "flex", gap: 13, flexWrap: "wrap", justifyContent: "center" }}>
              <Link href="/packages" className="btn btn-gold">View Packages</Link>
              <Link href="/stories" className="btn btn-ghost">Read Stories</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <p className="kicker">Gallery Film</p>
              <h2>Frames that <em>float,</em> moments that stay</h2>
              <p className="lead">Drag to move through the gallery. These frames are from Indian celebrations — a lakeside mandap, a haldi morning, the bridal outfit and the first dance at the reception. Demo photos are AI-generated.</p>
            </div>
          </Reveal>
        </div>
        <div className="strip-shell">
          <div
            className="strip" ref={stripRef}
            onPointerDown={e => { strip.current.down = true; strip.current.startX = e.clientX; strip.current.startTx = strip.current.tx; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); }}
            onPointerMove={e => { if (strip.current.down) strip.current.tx = strip.current.startTx + (e.clientX - strip.current.startX); }}
            onPointerUp={() => (strip.current.down = false)}
            onPointerCancel={() => (strip.current.down = false)}
          >
            {WORKS.slice(0, 8).map(w => (
              <figure className="frame-card" key={w.id} style={{ margin: 0 }}>
                <ArtFrame work={w} />
                <figcaption><b>{w.title}</b><span>{w.cat}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="wrap strip-nav">
          <button className="arrow-btn" aria-label="Previous frames" onClick={() => stripBy(1)}><svg viewBox="0 0 24 24"><path d="M20 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
          <button className="arrow-btn" aria-label="Next frames" onClick={() => stripBy(-1)}><svg viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
          <Link href="/portfolio" className="btn btn-ghost btn-sm">Full Portfolio</Link>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap split">
          <Reveal>
            <p className="kicker">The Studio Promise</p>
            <h2 className="serif" style={{ fontSize: "clamp(34px,5vw,56px)" }}>We take home more than photographs —<br /><em style={{ color: "var(--gold2)" }}>feelings</em> that stay with you</h2>
            <p className="lead" style={{ marginTop: 18 }}>Two photographers, one cinematographer and a single principle — you live your day, and we preserve it forever.</p>
            <div className="row" style={{ display: "flex", gap: 13, flexWrap: "wrap", marginTop: 26 }}>
              <Link href="/about" className="btn btn-gold">Meet the Studio</Link>
              <Link href="/reviews" className="btn btn-ghost" style={{ color: "#ffeedd", borderColor: "rgba(255,238,221,.45)", background: "transparent" }}>Sample Reviews</Link>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid grid-2">
              {WORKS.slice(8, 12).map(w => (
                <div className="frame-card" key={w.id}><ArtFrame work={w} /><figcaption><b>{w.title}</b><span>{w.city}</span></figcaption></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <p className="kicker" style={{ display: "inline-block" }}>Date Enquiry</p>
            <h2 className="serif" style={{ fontSize: "clamp(36px,5.6vw,64px)", color: "var(--maroon2)" }}>Is your date <em style={{ color: "var(--maroon)" }}>still free?</em></h2>
            <p className="lead" style={{ margin: "18px auto 30px" }}>Popular dates book first. Choose your date in the calendar and send an enquiry — demo form, no real booking.</p>
            <Link href="/contact" className="btn btn-maroon">Open the Calendar</Link>
          </Reveal>
        </div>
      </section>
      </div>
    </>
  );
}
