"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PlayerState } from "@/components/Player3D";
const Player3D = dynamic(() => import("@/components/Player3D"), { ssr: false, loading: () => <div aria-hidden="true" style={{ position: "absolute", inset: 0 }} /> });

const mk = (): PlayerState => ({ rotate: -0.4, tilt: 0.08, explode: 0, playing: true, shell: "#cfe0c4", cassette: "#4d7c4f", drag: 0 });

function useNear<T extends HTMLElement>() {
  const ref = useRef<T>(null); const [near, setNear] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setNear(true); }), { rootMargin: "600px" });
    io.observe(ref.current); return () => io.disconnect();
  }, []);
  return { ref, near };
}

export default function Home() {
  const stage = useRef(mk()); const exploded = useRef({ ...mk(), rotate: -0.55, tilt: 0.32 });
  const pctRef = useRef<HTMLDivElement>(null); const barRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null); const waveRef = useRef<HTMLCanvasElement>(null);
  const giantRef = useRef<HTMLDivElement>(null); const labelsRef = useRef<HTMLDivElement>(null);
  const stageBox = useNear<HTMLDivElement>(); const explodeBox = useNear<HTMLDivElement>();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const drawWave = (p: number) => {
      const cv = waveRef.current; if (!cv) return;
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.5 : 2);
      const w = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== w * dpr) { cv.width = w * dpr; cv.height = h * dpr; }
      const x = cv.getContext("2d")!; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
      const bars = Math.floor(w / 14);
      for (let i = 0; i < bars; i++) {
        const t = i / bars;
        const amp = (Math.abs(Math.sin(i * 0.55)) * 0.55 + Math.abs(Math.sin(i * 0.13 + 2)) * 0.45) * h * 0.44 + 8;
        x.fillStyle = t <= p ? "#101410" : "rgba(16,20,16,.16)";
        const bw = 7, bx = i * 14 + 3;
        x.beginPath(); x.roundRect(bx, h / 2 - amp, bw, amp * 2, 4); x.fill();
      }
      const px = p * w;
      x.fillStyle = "#ff5a00"; x.fillRect(px - 2, 8, 4, h - 16);
      x.beginPath(); x.arc(px, 14, 9, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#fff"; x.beginPath(); x.moveTo(px - 3, 9); x.lineTo(px + 5, 14); x.lineTo(px - 3, 19); x.fill();
    };
    drawWave(0.02);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ".blueprintWrap", start: "top top", end: "bottom bottom", scrub: 0.4,
        onUpdate: self => {
          const p = self.progress;
          if (pctRef.current) pctRef.current.textContent = `${String(Math.round(p * 100)).padStart(3, "0")}%`;
          if (barRef.current) barRef.current.style.width = `${p * 100}%`;
          svgRef.current?.querySelectorAll<SVGGeometryElement>(".draw").forEach((el, i, all) => {
            const local = Math.min(1, Math.max(0, 0.58 + p * 1.05 - (i / all.length) * 0.55));
            el.style.strokeDashoffset = String(100 - local * 100);
          });
          svgRef.current?.querySelectorAll<SVGElement>(".fadeIn").forEach(el => { el.style.opacity = String(Math.min(1, Math.max(0, (p - 0.55) * 2.4))); });
        }
      });
      /* initial blueprint seed: hero right side is never blank at 000% */
      svgRef.current?.querySelectorAll<SVGGeometryElement>(".draw").forEach((el, i, all) => {
        const local = Math.min(1, Math.max(0, 0.58 - (i / all.length) * 0.55));
        el.style.strokeDashoffset = String(100 - local * 100);
      });
      ScrollTrigger.create({
        trigger: ".waveWrap", start: "top top", end: "bottom bottom", scrub: 0.3,
        onUpdate: self => drawWave(Math.max(0.02, self.progress))
      });
      ScrollTrigger.create({
        trigger: ".stageWrap", start: "top top", end: "bottom bottom", scrub: 0.5,
        onUpdate: self => {
          const p = self.progress;
          stage.current.rotate = -0.9 + p * Math.PI * 2;
          stage.current.tilt = 0.22 - Math.sin(p * Math.PI) * 0.3;
          if (giantRef.current) giantRef.current.style.transform = `translateX(${(0.5 - p) * 14}vw)`;
        }
      });
      ScrollTrigger.create({
        trigger: ".explodeWrap", start: "top top", end: "bottom bottom", scrub: 0.5,
        onUpdate: self => {
          const p = self.progress;
          const e = Math.min(1, Math.max(0, (p - 0.12) / 0.55));
          exploded.current.explode = e * e * (3 - 2 * e);
          exploded.current.rotate = -0.7 + p * 1.5;
          exploded.current.tilt = 0.38 - p * 0.18;
          labelsRef.current?.querySelectorAll<HTMLElement>(".exLabel").forEach((el, i) => {
            const lp = Math.min(1, Math.max(0, (p - 0.38 - i * 0.09) * 5));
            el.style.opacity = String(lp);
            el.style.transform = `translateY(${(1 - lp) * 18}px)`;
          });
        }
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach(el => {
        gsap.fromTo(el, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
    });
    const onResize = () => drawWave(0.02);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("resize", onResize); ctx.revert(); };
  }, []);

  const drawProps = { className: "draw", pathLength: 100, strokeDasharray: 100, fill: "none", stroke: "#101410", strokeWidth: 2.4 } as const;
  /* First paint is the seeded drawing, so there is no jump when JS arrives. */
  const seed = (i: number) => 100 - Math.min(1, Math.max(0, 0.58 - (i / 17) * 0.55)) * 100;

  return <>
    {/* SCENE 1 — BLUEPRINT */}
    <section className="blueprintWrap">
      <div className="sticky">
        <div className="blueprintInner">
          <div>
            <div className="eyebrow">Scene 01 — The blueprint</div>
            <h1>Drawn<br /><span>before</span><br />it sings.</h1>
            <p>Every line of the REWIND transparent cassette player begins as ink on sage paper. Keep scrolling — watch the drawing complete itself, percentage by percentage.</p>
            <div className="percent" ref={pctRef}>000%</div>
            <div className="progressTrack"><i ref={barRef as any} /></div>
            <div className="waveMeta"><span>DWG No. RW-90</span><span>Scale 1:1</span></div>
          </div>
          <svg ref={svgRef} className="blueprintSvg" viewBox="0 0 640 460" role="img" aria-label="Blueprint drawing of the Rewind cassette player">
            <rect {...drawProps} strokeDashoffset={seed(0)} x="70" y="70" width="500" height="320" rx="34" />
            <rect {...drawProps} strokeDashoffset={seed(1)} x="105" y="105" width="430" height="215" rx="24" stroke="#ff5a00" />
            <rect {...drawProps} strokeDashoffset={seed(2)} x="160" y="140" width="320" height="105" rx="52" />
            <circle {...drawProps} strokeDashoffset={seed(3)} cx="225" cy="192" r="42" />
            <circle {...drawProps} strokeDashoffset={seed(4)} cx="415" cy="192" r="42" />
            <circle {...drawProps} strokeDashoffset={seed(5)} cx="225" cy="192" r="13" stroke="#ff5a00" />
            <circle {...drawProps} strokeDashoffset={seed(6)} cx="415" cy="192" r="13" stroke="#ff5a00" />
            <path {...drawProps} strokeDashoffset={seed(7)} d="M225 192 L415 192" strokeDasharray="100" />
            <path {...drawProps} strokeDashoffset={seed(8)} d="M110 70 L110 38 M530 70 L530 38 M110 48 L530 48" strokeWidth={1.4} />
            <path {...drawProps} strokeDashoffset={seed(9)} d="M70 390 L38 390 M70 70 L38 70 M48 70 L48 390" strokeWidth={1.4} />
            {[150, 225, 300, 375, 450].map((x, bi) => <rect key={x} {...drawProps} strokeDashoffset={seed(10 + bi)} x={x} y="34" width="52" height="26" rx="7" stroke={x === 300 ? "#ff5a00" : "#101410"} />)}
            
            <g className="fadeIn" opacity="0" fontFamily="monospace" fontSize="17" fill="#101410">
              <text x="252" y="42">500 mm</text><text x="8" y="238" transform="rotate(-90 18 238)">320 mm</text>
              <text x="118" y="362" fontWeight="bold">REWIND · CHROME 90 · SIDE A</text>
              <text x="430" y="428" fill="#ff5a00" fontWeight="bold">TOL ±0.1</text>
            </g>
            <path {...drawProps} strokeDashoffset={seed(15)} d="M480 320 L560 415" stroke="#ff5a00" strokeWidth={1.6} />
            <circle {...drawProps} strokeDashoffset={seed(16)} cx="480" cy="320" r="7" stroke="#ff5a00" />
          </svg>
        </div>
        <div className="scrollHint">Scroll</div>
      </div>
    </section>

    {/* SCENE 2 — WAVEFORM */}
    <section className="waveWrap">
      <div className="sticky">
        <div className="waveInner">
          <div className="eyebrow">Scene 02 — The waveform</div>
          <h2>Your scroll<br />is the playhead.</h2>
          <canvas ref={waveRef} className="waveCanvas" aria-label="Audio waveform filling as you scroll" />
          <div className="waveMeta"><span>00:00</span><span style={{ color: "#ff5a00" }}><i className="recDot" />REC — Side A</span><span>45:00</span></div>
        </div>
      </div>
    </section>

    {/* SCENE 3 — 3D PLAYER */}
    <section className="stageWrap" ref={stageBox.ref}>
      <div className="sticky">
        <div className="giant" ref={giantRef}><span className="outline">Unleash</span><span>the <span className="beat">Beat</span></span></div>
        {stageBox.near && <Player3D state={stage} />}
        <div className="dragBadge">DRAG TO ROTATE</div>
        <div className="stageHud">
          <div className="eyebrow">Scene 03 — Real 3D</div>
          <h3>Glass shell. Green heart.</h3>
          <p>A transparent shell over a sage-green chrome cassette. Scroll to spin it a full turn — or grab it and drag. The reels never stop.</p>
        </div>
      </div>
    </section>

    {/* SCENE 4 — EXPLODED */}
    <section className="explodeWrap" ref={explodeBox.ref}>
      <div className="sticky">
        <div className="giant"><span>Inside</span><span>Rewind</span></div>
        {explodeBox.near && <Player3D state={exploded} />}
        <div className="explodeLabels" ref={labelsRef}>
          <div className="exLabel right" style={{ right: "4%", top: "20%" }}><span><b>01</b> Upper lid — crystal shell</span></div>
          <div className="exLabel right" style={{ right: "4%", top: "38%" }}><span><b>02</b> Chrome 90 cassette</span></div>
          <div className="exLabel" style={{ left: "4%", top: "56%" }}><span><b>03</b> Power + processor PCB</span></div>
          <div className="exLabel" style={{ left: "4%", top: "74%" }}><span><b>04</b> Lower part — battery bay</span></div>
        </div>
        <div className="stageHud" style={{ background: "rgba(16,20,16,.72)", color: "#eef2e6", borderColor: "rgba(255,255,255,.2)" }}>
          <div className="eyebrow" style={{ color: "#ffb37a" }}>Scene 04 — Exploded view</div>
          <h3>Four layers. Zero secrets.</h3>
          <p>Scroll and the player opens itself — lid, cassette, board and battery drifting apart in real 3D space.</p>
        </div>
      </div>
    </section>

    {/* SCENE 5 — BUY NOW */}
    <section className="scene buyScene">
      <div className="eyebrow reveal" style={{ color: "#fff" }}>Scene 05 — The drop</div>
      <h2 className="reveal">Buy<br />Now</h2>
      <svg className="buyWave" viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 72 }).map((_, i) => {
          const h = 18 + Math.abs(Math.sin(i * 0.6)) * 105;
          return <rect key={i} x={i * 16.6} y={75 - h / 2} width="8" height={h} rx="4" fill="#fff" opacity={0.35 + (i / 72) * 0.65} />;
        })}
      </svg>
      <p className="reveal">Transparent shell, chrome tape, forty hours of playback and a beat you can hold in your hand.</p>
      <div><span className="priceTag">Demo price — ₹7,999</span></div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <Link className="btn dark" href="/buy">Buy Rewind
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
        <Link className="btn" href="/product" style={{ borderColor: "#fff", color: "#fff" }}>Play it first</Link>
      </div>
    </section>

    <section className="cardsSection">
      <div className="eyebrow reveal">Why Rewind</div>
      <h2 className="reveal">Analog soul.<br />Digital manners.</h2>
      <div className="cards">
        {[
          ["01", "Crystal shell", "A clear polycarbonate body with a hard-coat finish — every gear, belt and reel on show.", "M4 20V8l8-4 8 4v12l-8 4z M4 8l8 4 8-4 M12 12v12"],
          ["02", "Chrome 90 tape", "Type-II chrome cassette with Dolby NR for a warm, hiss-kissed top end.", "M3 7h18v10H3z M7 12a2 2 0 104 0 2 2 0 00-4 0 M13 12a2 2 0 104 0 2 2 0 00-4 0"],
          ["03", "40-hour battery", "USB-C fast charge, forty hours of playback, and a motor that never wavers.", "M13 2L4 14h6l-1 8 9-12h-6z"]
        ].map(([n, t, d, path]) => (
          <article className="card reveal" key={n}>
            <span className="num">{n}</span>
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" style={{ marginTop: 22 }}><path d={path} /></svg>
            <h3>{t}</h3><p>{d}</p>
          </article>
        ))}
      </div>
    </section>
  </>;
}
