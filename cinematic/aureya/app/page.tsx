"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { film } from "@/lib/film";
import { COLLECTIONS, PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ShopGrid";
import Reveal from "@/components/Reveal";
import SeqCanvas from "@/components/SeqCanvas";

/* AI-generated jewellery photographs + Flow video slot (public/ring-film.mp4).
   No code-drawn ring, no fake technology section. */
const PIECES = [
  { key: "ring", label: "Diamond Ring", src: "/ring.webp", alt: "Diamond solitaire ring on ivory silk" },
  { key: "bridal", label: "Bridal Set", src: "/bridal.webp", alt: "Bride wearing AUREYA gold bridal jewellery set" },
  { key: "necklace", label: "Gold Haar", src: "/necklace.webp", alt: "Indian gold temple necklace with ruby and emerald drops" },
  { key: "earrings", label: "Earrings", src: "/earrings.webp", alt: "Diamond chandelier drop earrings" },
] as const;
type PieceKey = (typeof PIECES)[number]["key"];

const SCENE_NAMES: [number, string][] = [
  [0.15, "01 · First Light"],
  [0.4, "02 · The Ring"],
  [0.6, "03 · Pehna Hua"],
  [0.82, "04 · The Collection"],
  [1.01, "05 · Aureya"],
];

export default function Home() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState<boolean | null>(null);
  const [pct, setPct] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [piece, setPiece] = useState<PieceKey>("ring");
  const segRef = useRef(0);
  const seqRef = useRef(0);
  const readyRef = useRef(false);
  const startRef = useRef(0);

  useEffect(() => {
    setMobile(window.innerWidth < 820 || (window.matchMedia("(pointer: coarse)").matches && window.innerWidth < 1024));
    startRef.current = performance.now();
    let raf = 0;
    const tick = () => {
      const elapsed = (performance.now() - startRef.current) / 1000;
      const p = Math.min((elapsed / 0.5) * 100, 100);
      setPct(Math.floor(p));
      if (p >= 100) { setLoaded(true); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (mobile === null) return;
    gsap.registerPlugin(ScrollTrigger);
    film.target = 0; film.current = 0;
    const ctx = gsap.context(() => {
      const railFill = document.querySelector<HTMLElement>(".rail-fill");
      const railPct = document.querySelector<HTMLElement>(".film-rail .pct");
      const sceneName = document.querySelector<HTMLElement>(".scene-name");
      let lastScene = "";
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: wrapRef.current, start: "top top", end: "bottom bottom", scrub: 0.35,
          onUpdate: (self) => {
            film.target = self.progress; seqRef.current = self.progress;
            if (railFill) railFill.style.transform = `scaleY(${self.progress})`;
            if (railPct) railPct.textContent = `${Math.round(self.progress * 100)}%`;
            const name = SCENE_NAMES.find(([lim]) => self.progress < lim)?.[1] ?? "";
            if (sceneName && name !== lastScene) { lastScene = name; sceneName.textContent = name; }
            document.querySelector(".finale")?.classList.toggle("live", self.progress > 0.88);
            document.querySelector(".gem-switch")?.classList.toggle("live", self.progress > 0.1 && self.progress < 0.86);
            const segI = self.progress < 0.4 ? 0 : self.progress < 0.62 ? 1 : self.progress < 0.85 ? 2 : 3;
            if (segI !== segRef.current) { segRef.current = segI; setPiece(PIECES[segI].key); }
          },
        },
      });
      const yPct = 0;
      const panel = (sel: string, inAt: number, outAt: number) => {
        tl.fromTo(sel, { autoAlpha: 0, y: 54, yPercent: yPct },
          { autoAlpha: 1, y: 0, yPercent: yPct, duration: 0.055, ease: "power3.out" }, inAt)
          .to(sel, { autoAlpha: 0, y: -54, yPercent: yPct, duration: 0.05, ease: "power3.in" }, outAt);
      };
      const count = (sel: string, to: number, at: number, dec = 0) => {
        const el = document.querySelector<HTMLElement>(sel);
        if (!el) return;
        const obj = { v: 0 };
        tl.to(obj, {
          v: to, duration: 0.11, ease: "power1.out",
          onUpdate: () => { el.textContent = obj.v.toFixed(dec); },
        }, at);
      };

      tl.to(".scroll-cue", { autoAlpha: 0, duration: 0.04 }, 0.03);
      tl.to(".hero-copy", { autoAlpha: 0, y: -90, duration: 0.08, ease: "power2.in" }, 0.06);

      panel(".panel-orbit", 0.18, 0.355);
      count(".c-carat", 2.4, 0.2, 2);
      count(".c-saal", 27, 0.2);
      count(".c-karigar", 14, 0.2);

      panel(".panel-anatomy", 0.43, 0.565);

      panel(".panel-collection", 0.63, 0.785);
      tl.fromTo(".finale", { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.07, ease: "power3.out" }, 0.87);
      tl.to({}, { duration: 0.04 }, 0.96);
    }, wrapRef);
    return () => { ctx.revert(); film.target = 0; film.current = 0; };
  }, [mobile]);

  return (
    <>
      <div className={`loader${loaded ? " done" : ""}`} aria-hidden={loaded}>
        <div className="loader-box">
          <div className="loader-word" aria-label="AUREYA">
            {"AUREYA".split("").map((c, i) => (
              <span key={i} style={{ animationDelay: `${i * 90}ms` }}>{c}</span>
            ))}
          </div>
          <div className="loader-row"><span>Polishing the solitaire</span><span className="pct">{pct}%</span></div>
          <div className="loader-bar"><i style={{ width: `${pct}%` }} /></div>
        </div>
      </div>

      <div className="film-wrap" ref={wrapRef}>
        <div className="film-sticky">
          <div className="film-layout">
          <div className="film-copycol">

          <div className={`hero-copy${loaded ? " show" : ""}`}>
            <div className="hero-kicker">Aureya · Luxury Jewellery House</div>
            <h1 className="hero-title">
              {["Light,", "held", "gently."].map((w, i) => (
                <span className="w" key={w}>
                  <span style={{ transitionDelay: `${0.15 + i * 0.14}s` }}>{w}&nbsp;</span>
                </span>
              ))}
            </h1>
            <p className="hero-sub">
              Diamond ring, gold haar, bridal set — har piece ki asal
              khoobsurati, badi saaf tasveeron me. Scroll karein, collection khulti jayegi.
            </p>
            <div className="hero-ctas">
              <Link href="/shop" className="btn gold">Shop the pieces</Link>
              <Link href="/appointment" className="btn outline">Book a private viewing</Link>
            </div>
            <div className="hero-stats" aria-label="House highlights, demo figures">
              <div><b>27</b><span>saal of the house*</span></div>
              <div><b>14</b><span>karigar in atelier*</span></div>
              <div><b>3</b><span>collections — Bridal, Signature, Everyday</span></div>
            </div>
            <p className="drag-hint">Scroll — ring se bridal set tak · *demo figures</p>
          </div>

          <div className="scene-panel left panel-orbit">
            <span className="panel-kicker">02 · The Ring</span>
            <h2>Ek heera, hazaar chamak</h2>
            <p>
              Champagne gold band par akela solitaire — jaise subah ki pehli
              roshni ungli par ruk gayi ho. Neeche ke buttons se ring, haar,
              earrings aur bridal set badal kar dekhein.
            </p>
            <div className="counters">
              <div><b className="c-carat">0.00</b><span>carat centre stone*</span></div>
              <div><b className="c-saal">0</b><span>saal of the house*</span></div>
              <div><b className="c-karigar">0</b><span>karigar in the atelier*</span></div>
            </div>
            <small className="demo-note">* Demo figures, shown to illustrate the craft.</small>
          </div>

          <div className="scene-panel right panel-anatomy">
            <span className="panel-kicker">03 · Pehna Hua</span>
            <h2>Zevar tabhi, jab pehna jaye</h2>
            <p>
              Tasveer me dikhne wala bridal set — layered haar, jhumke aur
              maang tikka. Asal dukaan par aap apne chehre aur jode ke saath
              try karke chunengi. (Demo photos AI-generated hain)
            </p>
          </div>
          <div className="scene-panel right panel-collection">
            <span className="panel-kicker">04 · The Collection</span>
            <h2>Not only rings</h2>
            <p>
              Necklaces that fall like light, earrings that move when you
              laugh. Bridal, Signature and Everyday — three tempers of the
              same gold.
            </p>
            <Link href="/collections" className="btn gold">Enter the collections</Link>
          </div>

          <div className="finale">
            <span className="panel-kicker light">05 · Aureya</span>
            <h2>Wear the light<br />you were promised.</h2>
            <div className="finale-ctas">
              <Link href="/shop" className="btn gold">Shop the pieces</Link>
              <Link href="/appointment" className="btn ghost-light">Book a private viewing</Link>
            </div>
            <small>Demo house — prices and figures are sample content.</small>
          </div>
          </div>

          <div className="film-mediacol">
            <div className="film-panel piece-stage">
              {PIECES.map((pc) => (
                <img key={pc.key} src={pc.src} alt={pc.alt} data-piece={pc.key}
                  className={`piece-img${piece === pc.key ? " on" : ""}`}
                  onLoad={() => { readyRef.current = true; }} />
              ))}
              <div className={`piece-seq${piece === "ring" ? " on" : ""}`} aria-hidden={piece !== "ring"}>
                <SeqCanvas progress={seqRef} range={[0, 0.62]} label="Diamond ring film — scroll to turn the ring" />
              </div>
              <span className="panel-caption">
                {PIECES.find((x) => x.key === piece)?.label}
                <small>{piece === "ring" ? "Scroll film · AI demo visual" : "AI demo photo · asal piece dukaan par dekhein"}</small>
              </span>
            </div>
            <div className="gem-switch live" aria-label="Choose a jewellery piece">
              <div className="gem-btns">
                {PIECES.map((pc) => (
                  <button key={pc.key} className={`gem-btn${piece === pc.key ? " on" : ""}`}
                    aria-pressed={piece === pc.key} onClick={() => setPiece(pc.key)}>
                    <img src={pc.src} alt="" aria-hidden="true" />
                    <span>{pc.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          </div>

          <div className="film-rail" aria-hidden="true">
            <span className="scene-name">01 · First Light</span>
            <span className="rail"><i className="rail-fill" /></span>
            <span className="pct">0%</span>
          </div>
          <div className="scroll-cue" aria-hidden="true"><span>Scroll</span><i /></div>
        </div>
      </div>

      <section className="section ivory">
        <Reveal>
          <span className="eyebrow">The Collections</span>
          <h2 className="section-title">Three tempers of gold</h2>
        </Reveal>
        <div className="collection-cards">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.name} delay={i * 110}>
              <Link href={`/collections?c=${c.name}`} className="collection-card">
                <span className="cc-num">0{i + 1}</span>
                <h3>{c.name}</h3>
                <p className="cc-line">{c.line}</p>
                <p>{c.copy}</p>
                <span className="cc-link">Explore {c.name}
                  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-7 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal>
          <span className="eyebrow">Loved First</span>
          <h2 className="section-title">Pieces people reach for</h2>
          <p className="section-sub">Demo prices in rupees — a real house would confirm metal, stone and certification with you before any order.</p>
        </Reveal>
        <div className="product-grid">
          {PRODUCTS.slice(0, 4).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
        <div className="center-cta"><Link href="/shop" className="btn dark">See every piece</Link></div>
      </section>

      <section className="section atelier-band">
        <Reveal>
          <span className="eyebrow light">The Atelier</span>
          <h2 className="section-title light">Made slowly,<br />on purpose.</h2>
          <p className="section-sub light">
            Fourteen karigar, one bench each, no piece hurried. Visit the
            atelier page to see how a ring is born — sketch, wax, gold, stone, light. (Demo story)
          </p>
          <Link href="/atelier" className="btn gold">Inside the atelier</Link>
        </Reveal>
      </section>
    </>
  );
}
