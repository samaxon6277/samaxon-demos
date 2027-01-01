"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArtFrame, Reveal, WORKS } from "@/components/ui";
import SeqCanvas from "@/components/SeqCanvas";


function Counter({ to, suffix, run }: { to: number; suffix: string; run: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    const obj = { n: 0 };
    const tween = gsap.to(obj, { n: to, duration: 1.9, ease: "power3.out", onUpdate: () => setV(Math.round(obj.n)) });
    return () => { tween.kill(); };
  }, [run, to]);
  return <>{v.toLocaleString("en-IN")}{suffix}</>;
}

export default function Home() {
    const seqRef = useRef(0);
  const filmRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const strip = useRef({ x: 0, tx: 0, down: false, startX: 0, startTx: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const st = ScrollTrigger.create({
      trigger: filmRef.current, start: "top top", end: "bottom bottom", scrub: 0.6,
      onUpdate: self => {
        seqRef.current = self.progress;
        const s = self.progress < 0.3 ? 0 : self.progress < 0.58 ? 1 : self.progress < 0.84 ? 2 : 3;
        setStage(prev => (prev === s ? prev : s));
      },
    });
    // strip inertia loop
    let rafId = 0;
    const loop = () => {
      const s = strip.current;
      s.x += (s.tx - s.x) * 0.085;
      if (stripRef.current) {
        const max = Math.max(0, stripRef.current.scrollWidth - stripRef.current.parentElement!.clientWidth + 44);
        s.tx = Math.max(-max, Math.min(0, s.tx));
        const tilt = Math.max(-9, Math.min(9, (s.tx - s.x) * 0.06));
        stripRef.current.style.transform = `translate3d(${s.x}px,0,0) rotateY(${tilt}deg)`;
      }
      rafId = requestAnimationFrame(loop);
    };
    loop();
    return () => { st.kill(); gsap.ticker.remove(raf); lenis.destroy(); cancelAnimationFrame(rafId); };
  }, []);

  const stripBy = (dir: number) => { strip.current.tx += dir * 356; };

  return (
    <>
      <section className="film" ref={filmRef} aria-label="Cinematic wedding film">
        <div className="film-sticky">
          <div className="film-grid">
            <div className="film-copy">
              <div className={`stage ${stage === 0 ? "on" : ""}`}>
                <p className="kicker">Vow &amp; Light · Wedding Photography</p>
                <h1>Where light<br /><em>keeps the vow.</em></h1>
                <p>Elegant destination wedding photography aur film — safed gown, sunehri roshni, safed phool. Scroll karein, ye film aage badhegi. Neeche gallery me Indian celebrations bhi hain — mandap, haldi, reception.</p>
                <div className="row">
                  <Link href="/contact" className="btn btn-maroon">Check Your Date</Link>
                  <Link href="/portfolio" className="btn btn-ghost">Portfolio Dekhein</Link>
                </div>
              </div>
              <div className={`stage ${stage === 1 ? "on" : ""}`}>
                <p className="kicker">Scene 02 · Golden Hour</p>
                <h2>Har pal, <em>film jaisa.</em></h2>
                <p>Arched windows se aati shaam ki roshni, haath me haath — hum pose nahi, asal pal pakadte hain. Roshni, rang aur ehsaas, teeno saath.</p>
              </div>
              <div className={`stage ${stage === 2 ? "on" : ""}`}>
                <p className="kicker">Scene 03 · Demo Numbers</p>
                <h2>Waadon ka <em>hisaab</em></h2>
                <div className="counters">
                  <div className="counter"><b><Counter to={480} suffix="+" run={stage >= 2} /></b><span>Weddings · Demo</span></div>
                  <div className="counter"><b><Counter to={9} suffix="" run={stage >= 2} /></b><span>Saal · Demo</span></div>
                  <div className="counter"><b><Counter to={26} suffix="" run={stage >= 2} /></b><span>Sheher · Demo</span></div>
                </div>
                <p style={{ marginTop: 18 }}>Ye numbers demo ke liye hain — asal studio apne sachche numbers yahan lagayega.</p>
              </div>
              <div className={`stage ${stage === 3 ? "on" : ""}`}>
                <p className="kicker">Scene 04 · Frames</p>
                <h2>Aapki kahani,<br /><em>agle frame me.</em></h2>
                <p>Film ke har frame ki tarah, aapki shaadi ki har tasveer ek kahani banegi.</p>
                <div className="row">
                  <Link href="/packages" className="btn btn-gold">Packages Dekhein</Link>
                  <Link href="/stories" className="btn btn-ghost">Stories Padhein</Link>
                </div>
              </div>
            </div>
            <div className="film-col">
              <div className="seq-panel">
                <SeqCanvas progress={seqRef} range={[0, 0.88]} label="Destination wedding film — bride in white gown and groom in tuxedo holding hands in golden light, scroll to play" />
                <span className="seq-tag">Scroll — film chalegi</span>
              </div>
              <div className="film-caption">
                <span>Destination wedding film · Scene 0{stage + 1} / 04</span>
                <span className="demo-tag">Demo Studio · Sample Content</span>
              </div>
            </div>
          </div>
          <div className="film-progress" aria-hidden>{[0, 1, 2, 3].map(i => <b key={i} className={stage === i ? "on" : ""} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <p className="kicker">Gallery Film</p>
              <h2>Frames jo <em>udte hain,</em> pal jo rukte hain</h2>
              <p className="lead">Drag karke gallery ghumayein. Ye frames Indian celebrations ke hain — lakeside mandap, haldi ki subah, dulhan ka joda aur reception ka pehla dance. Demo photos AI-generated hain.</p>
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
          <Link href="/portfolio" className="btn btn-ghost btn-sm">Poora Portfolio</Link>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap split">
          <Reveal>
            <p className="kicker">Studio Ka Vaada</p>
            <h2 className="serif" style={{ fontSize: "clamp(34px,5vw,56px)" }}>Hum tasveer nahi,<br /><em style={{ color: "var(--gold2)" }}>ehsaas</em> le jaate hain</h2>
            <p className="lead" style={{ marginTop: 18 }}>Do photographers, ek cinematographer aur ek hi usool — aap apna din jiyein, hum use hamesha ke liye sambhal lenge.</p>
            <div className="row" style={{ display: "flex", gap: 13, flexWrap: "wrap", marginTop: 26 }}>
              <Link href="/about" className="btn btn-gold">Studio Se Milein</Link>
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
            <h2 className="serif" style={{ fontSize: "clamp(36px,5.6vw,64px)", color: "var(--maroon2)" }}>Aapki date <em style={{ color: "var(--maroon)" }}>khaali hai?</em></h2>
            <p className="lead" style={{ margin: "18px auto 30px" }}>Popular dates pehle book hoti hain. Calendar me apni date chunein aur enquiry bhejein — demo form, koi asal booking nahi.</p>
            <Link href="/contact" className="btn btn-maroon">Calendar Kholein</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
