"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { COLLECTIONS, PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ShopGrid";
import Reveal from "@/components/Reveal";
import HeroVideo from "@/components/HeroVideo";

/* Full-screen ring film hero + AI-generated jewellery photographs.
   No code-drawn ring, no frame-sequence scrub. */
const PIECES = [
  { key: "ring", label: "Diamond Ring", src: "/ring.webp", alt: "Diamond solitaire ring on ivory silk" },
  { key: "bridal", label: "Bridal Set", src: "/bridal.webp", alt: "Bride wearing AUREYA gold bridal jewellery set" },
  { key: "necklace", label: "Gold Necklace", src: "/necklace.webp", alt: "Indian gold temple necklace with ruby and emerald drops" },
  { key: "earrings", label: "Earrings", src: "/earrings.webp", alt: "Diamond chandelier drop earrings" },
] as const;
type PieceKey = (typeof PIECES)[number]["key"];

function Count({ to, suffix = "", dec = 0 }: { to: number; suffix?: string; dec?: number }) {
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
        setV(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <b ref={ref}>{v.toFixed(dec)}{suffix}</b>;
}

export default function Home() {
  const [piece, setPiece] = useState<PieceKey>("ring");

  return (
    <>
      <section className="fs-hero" aria-label="Aureya diamond ring film">
        <HeroVideo label="Diamond solitaire ring film — ring turning slowly in warm golden light" />
        <div className="fs-copy">
          <div className="fs-kicker">Aureya · Luxury Jewellery House</div>
          <h1 className="fs-title">Light,<br />held <em>gently.</em></h1>
          <p className="fs-sub">
            A diamond ring, a gold necklace, a bridal set — the true beauty
            of every piece, in large, clear photographs. Scroll, and the collection opens before you.
          </p>
          <div className="fs-ctas">
            <Link href="/shop" className="btn gold">Shop the pieces</Link>
            <Link href="/appointment" className="btn ghost-light">Book a private viewing</Link>
          </div>
          <div className="fs-stats" aria-label="House highlights, demo figures">
            <div><b>27</b><span>years of the house*</span></div>
            <div><b>14</b><span>artisans in the atelier*</span></div>
            <div><b>3</b><span>collections — Bridal, Signature, Everyday</span></div>
          </div>
          <p className="fs-note">*Demo figures · AI demo visuals</p>
        </div>
        <div className="fs-scrollcue" aria-hidden="true"><i />Scroll</div>
      </section>

      <div className="page-body">
      <section className="section piece-section">
        <div className="piece-split">
          <Reveal>
            <span className="eyebrow">The Ring</span>
            <h2 className="section-title">One diamond,<br />a thousand sparkles</h2>
            <p className="section-sub" style={{ margin: 0 }}>
              A lone solitaire on a champagne gold band — like the first light
              of morning resting on your finger. Use the buttons below to switch between
              the ring, necklace, earrings and bridal set.
            </p>
            <div className="fs-counters">
              <div><Count to={2.4} dec={2} /><span>carat centre stone*</span></div>
              <div><Count to={27} /><span>years of the house*</span></div>
              <div><Count to={14} /><span>artisans in the atelier*</span></div>
            </div>
            <small className="demo-note">* Demo figures, shown to illustrate the craft.</small>
          </Reveal>
          <Reveal delay={120}>
            <div className="piece-stage2">
              {PIECES.map((pc) => (
                <img key={pc.key} src={pc.src} alt={pc.alt} data-piece={pc.key}
                  className={`piece-img2${piece === pc.key ? " on" : ""}`} />
              ))}
              <span className="panel-caption2">
                {PIECES.find((x) => x.key === piece)?.label}
                <small>AI demo photo · see the real piece in store</small>
              </span>
            </div>
            <div className="gem-switch2" aria-label="Choose a jewellery piece">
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
          </Reveal>
        </div>
      </section>

      <section className="section worn-section">
        <div className="piece-split rev">
          <Reveal>
            <figure className="story-fig">
              <img src="/bridal.webp" alt="Bride wearing AUREYA gold bridal jewellery set — demo photograph" />
              <figcaption>Bridal set · demo photo</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={120}>
            <span className="eyebrow">As Worn</span>
            <h2 className="section-title">Jewellery comes alive<br />when it is worn</h2>
            <p className="section-sub" style={{ margin: 0 }}>
              The bridal set in this photograph — a layered necklace, jhumka earrings and a
              maang tikka (forehead ornament). In a real store, you would try it with your own face and outfit
              before choosing. (Demo photos are AI-generated)
            </p>
            <p className="section-sub">
              Necklaces that fall like light, earrings that move when you
              laugh. Bridal, Signature and Everyday — three tempers of the
              same gold.
            </p>
            <Link href="/collections" className="btn gold" style={{ marginTop: 8 }}>Enter the collections</Link>
          </Reveal>
        </div>
      </section>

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
            Fourteen artisans, one bench each, no piece hurried. Visit the
            atelier page to see how a ring is born — sketch, wax, gold, stone, light. (Demo story)
          </p>
          <Link href="/atelier" className="btn gold">Inside the atelier</Link>
        </Reveal>
      </section>
      </div>
    </>
  );
}
