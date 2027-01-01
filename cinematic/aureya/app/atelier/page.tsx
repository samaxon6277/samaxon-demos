import Link from "next/link";
import Reveal from "@/components/Reveal";

const STEPS = [
  { n: "01", t: "Sketch", d: "Every piece begins as a pencil line — the curve of a band, the height a stone should sit above the hand." },
  { n: "02", t: "Wax", d: "An artisan carves the design in wax at true scale. If it does not feel right in wax, it never meets gold." },
  { n: "03", t: "Gold", d: "Champagne gold is cast, filed and polished by hand until the surface holds a reflection like still water." },
  { n: "04", t: "Stone", d: "The centre stone is set in soft claws — held firmly, touched gently — so light enters from every side." },
  { n: "05", t: "Light", d: "Final polish under the atelier lamp. If the piece does not glow in ordinary light, it goes back to the bench." },
];

export default function AtelierPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">The Atelier</span>
        <h1>Where hands<br />make light</h1>
        <p>Fourteen artisans, twenty-seven years, one rule — no piece is hurried. (Demo story and figures)</p>
      </section>
      <section className="section tight">
        <div className="stat-band">
          <div><b>27</b><span>years of the house*</span></div>
          <div><b>14</b><span>artisans at the bench*</span></div>
          <div><b>5</b><span>hands touch every ring*</span></div>
          <div><b>18</b><span>days, sketch to light*</span></div>
        </div>
        <small className="demo-note center">* Demo figures, shown to illustrate the craft.</small>
      </section>
      <section className="section tight">
        <Reveal><h2 className="section-title small">How a ring is born</h2></Reveal>
        <div className="steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="step-card">
                <span className="cc-num">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="center-cta">
          <Link href="/appointment" className="btn gold">See it in person — book a viewing</Link>
        </div>
      </section>
    </>
  );
}
