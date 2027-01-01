"use client";
import { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const CARE = [
  { q: "How do I clean my jewellery at home?", a: "Warm water, a drop of mild soap and the softest brush you own. Rinse, pat dry with a lint-free cloth. Never use toothpaste or harsh chemicals on gold or stones." },
  { q: "How should I store each piece?", a: "Separately, in its own soft pouch or lined box. Diamonds can scratch other stones — and each other — if they rest together." },
  { q: "When should I take my ring off?", a: "For heavy lifting, gardening, swimming and applying perfume or lotion. Gold is strong, but claws and settings appreciate gentleness." },
  { q: "How often should claws be checked?", a: "Once a year. A two-minute check at the atelier catches a loosening claw long before a stone is ever at risk. (Demo service note)" },
  { q: "What if my ring size is wrong?", a: "Most AUREYA bands can be resized within one size. Bring the piece in — or measure with our sizing guide before ordering. (Demo service note)" },
];

const CERTS = [
  { t: "Independent lab certificate", d: "Every centre stone above 0.30 ct would carry a certificate from an independent gemmological laboratory, matching the stone's laser inscription. (Demo note)" },
  { t: "Metal purity mark", d: "Gold pieces would carry the official hallmark for their purity — 18K, 14K or platinum 950 — stamped inside the band. (Demo note)" },
  { t: "Lifetime exchange", d: "A written exchange and buy-back note would travel with every piece, so its value is never a matter of memory. (Demo note)" },
];

export default function CarePage() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">Care &amp; Certification</span>
        <h1>Keep it<br />brilliant</h1>
        <p>Small habits, once a week, keep gold warm and stones loud with light. Certification notes below are demo content.</p>
      </section>
      <section className="section tight">
        <div className="collection-cards">
          {CERTS.map((c, i) => (
            <Reveal key={c.t} delay={i * 110}>
              <div className="collection-card static">
                <span className="cc-num">0{i + 1}</span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section tight narrow">
        <Reveal><h2 className="section-title small">Care questions</h2></Reveal>
        <div className="accordion">
          {CARE.map((item, i) => (
            <div key={item.q} className={`acc-item${open === i ? " open" : ""}`}>
              <button className="acc-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{item.q}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <div className="acc-body"><p>{item.a}</p></div>
            </div>
          ))}
        </div>
        <div className="center-cta">
          <Link href="/appointment" className="btn gold">Book a care check</Link>
        </div>
      </section>
    </>
  );
}
