"use client";
import Link from "next/link";
import { useState } from "react";
import Reveal from "@/components/Reveal";

const SERVICES = [
  {
    n: "01",
    t: "Architecture",
    p: "Homes, workplaces and mixed-use buildings designed around light and site. Concept sketches at the drafting table, a lit scale model you can walk around, then full drawings through approval and construction.",
    items: ["Site study & concept design", "Lit scale model, built by hand", "Design development & drawings", "Approvals support", "Site visits until handover"],
  },
  {
    n: "02",
    t: "Interior Design",
    p: "Rooms finished from the material library — real stone, timber and fabric chosen in your hands, in evening light. Layouts, lighting and custom furniture drawn as one calm whole.",
    items: ["Material palette from the studio wall", "Layout & lighting design", "Custom furniture drawings", "Vendor & site coordination", "Styling at handover"],
  },
  {
    n: "03",
    t: "Masterplanning",
    p: "Neighbourhoods and campuses composed on the model table before they exist in concrete — towers, streets and trees tested for height, shadow and evening skyline together.",
    items: ["1:500 lit context model", "Height & shadow studies", "Street and open-space layout", "Phasing plan", "Approval presentation support"],
  },
  {
    n: "04",
    t: "Models & Visualisation",
    p: "Physical scale models and dusk visualisations that show a building the way people will actually meet it — in evening light, from the street, window by window.",
    items: ["Hand-built lit scale models", "Dusk exterior visualisations", "Interior light studies", "Walkthrough films", "Competition boards"],
  },
];

const STEPS = [
  { n: "01", t: "Brief & site", p: "We walk the plot or floor with you and agree what the space must do — on paper, before any design." },
  { n: "02", t: "Concept & model", p: "Sketches become a lit scale model. You walk around your building before drawings begin." },
  { n: "03", t: "Design development", p: "Plans, materials and lighting locked together at the material library wall, room by room." },
  { n: "04", t: "Drawings & approvals", p: "Construction drawings and approval sets, coordinated with structure and services." },
  { n: "05", t: "Site & handover", p: "Site visits through construction, finishing checks at dusk, and a calm handover." },
];

const TIERS = [
  {
    tier: "Concept · Demo price",
    amt: "₹85,000",
    per: "from / concept design",
    featured: false,
    items: ["Site study & concept sketches", "Lit scale model of the proposal", "Material palette direction", "Cost estimate range", "2 revision rounds"],
  },
  {
    tier: "Studio · Demo price",
    amt: "₹1,85,000",
    per: "from / full design",
    featured: true,
    items: ["Architecture + interior design", "Scale model & dusk visualisations", "Material library selection sessions", "Construction drawing set", "Site visits until handover"],
  },
  {
    tier: "Masterplan · Demo price",
    amt: "₹3,50,000",
    per: "from / neighbourhood",
    featured: false,
    items: ["Everything in Studio", "1:500 lit context model", "Height, shadow & phasing studies", "Approval presentation support", "Priority support, 60 days"],
  },
];

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ServicesPage() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <section className="page-hero">
        <Reveal>
          <div className="sec-tag">Services</div>
          <h1>
            What we <em>design</em>
          </h1>
          <p className="sec-lead">
            Architecture, interiors, masterplans and the models that prove
            them. Open each service to see exactly what is inside — no vague
            packages, no hidden line items.
          </p>
        </Reveal>
        <Reveal delay={140}>
          <figure className="page-banner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/stills/detail-shelf.webp" alt="The EmberGrid material library wall" loading="eager" decoding="async" draggable={false} />
            <figcaption>The material library — every finish chosen in hand, in evening light</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="acc">
          {SERVICES.map((s, i) => (
            <div key={s.n} className={`acc-item${open === i ? " open" : ""}`}>
              <button
                className="acc-head"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <span className="num">{s.n}</span>
                <h3>{s.t}</h3>
                <span className="plus" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24">
                    <path d="M12 4v16M4 12h16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
              <div className="acc-body">
                <div>
                  <div className="acc-inner">
                    <p>{s.p}</p>
                    <ul>
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section alt">
        <Reveal>
          <div className="sec-head">
            <div className="sec-tag">The process</div>
            <h2 className="sec-title">
              Sketch to site, <em>never rushed</em>
            </h2>
          </div>
        </Reveal>
        <div className="steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 110}>
              <div className="step" style={{ height: "100%" }}>
                <div className="n">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal>
          <div className="sec-head">
            <div className="sec-tag">Pricing · Demo figures</div>
            <h2 className="sec-title">
              Honest design, <em>honest price</em>
            </h2>
            <p className="sec-lead">
              Sample pricing for this demo studio. Every tier includes the
              scale model and a plainly reported cost estimate.
            </p>
          </div>
        </Reveal>
        <div className="price-grid">
          {TIERS.map((t, i) => (
            <Reveal key={t.tier} delay={i * 110}>
              <div className={`price-card${t.featured ? " featured" : ""}`} style={{ height: "100%" }}>
                <div className="tier">{t.tier}</div>
                <div className="amt">
                  {t.amt} <small>{t.per}</small>
                </div>
                <ul>
                  {t.items.map((it) => (
                    <li key={it}>
                      <Check /> {it}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={`btn ${t.featured ? "btn-solid" : "btn-ghost"}`} style={{ justifyContent: "center" }}>
                  Choose {t.tier.split(" ")[0]}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
