import Link from "next/link";
import Reveal from "@/components/Reveal";

const PRINCIPLES = [
  {
    n: "01",
    t: "Design around dusk",
    p: "Every plan is tested at the hour the light turns amber. If a room glows at 6:40 in the evening, it will feel right all day.",
  },
  {
    n: "02",
    t: "Model before drawings",
    p: "The building is built on the model table first — towers, streets, trees — so clients walk around it before a single drawing is issued.",
  },
  {
    n: "03",
    t: "Real materials, in hand",
    p: "Finishes are chosen standing at the material library, holding actual stone and timber — never from a catalogue photograph.",
  },
  {
    n: "04",
    t: "Glass where it earns it",
    p: "Floor-to-ceiling glass only where the view and light repay it; solid warm walls where a room needs quiet and privacy.",
  },
  {
    n: "05",
    t: "Numbers we can prove",
    p: "Areas, costs and timelines are reported plainly and updated as the design moves. No inflated claims, ever.",
  },
  {
    n: "06",
    t: "One team, start to site",
    p: "The architects who sketch the first line stay on the project through drawings, approvals and site visits until handover.",
  },
];

const TEAM = [
  { name: "Aarav Mehta", role: "Principal Architect", note: "Sketches every project by hand at the drafting table before it touches a screen." },
  { name: "Sara Khan", role: "Interior Design Lead", note: "Runs the material library — stone, timber and fabric palettes for every room." },
  { name: "Dev Patel", role: "Model & Visualisation Lead", note: "Builds the lit scale models clients walk around before drawings begin." },
  { name: "Mira Joseph", role: "Project Producer", note: "Keeps budgets and timelines honest, from first sketch to site handover." },
];

export default function StudioPage() {
  return (
    <>
      <section className="page-hero">
        <Reveal>
          <div className="sec-tag">Studio · Demo brand</div>
          <h1>
            An architecture studio
            <br />
            built around <em>evening light</em>
          </h1>
          <p className="sec-lead">
            EmberGrid is a demonstration architecture and design studio
            created for this site — but the philosophy is the real product.
            Homes, workplaces and neighbourhoods, designed on the model
            table and finished in stone, timber and glass.
          </p>
        </Reveal>
        <Reveal delay={140}>
          <figure className="page-banner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/stills/still-02.webp" alt="Inside the EmberGrid architecture studio" loading="eager" decoding="async" draggable={false} />
            <figcaption>Inside the studio — material library, model table and the city beyond the glass</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="section" style={{ paddingTop: 30 }}>
        <Reveal>
          <div className="big-stats">
            <div><div className="v">2019</div><div className="k">Founded (demo)</div></div>
            <div><div className="v">12</div><div className="k">Architects &amp; designers (demo)</div></div>
            <div><div className="v">40+</div><div className="k">Homes &amp; buildings designed (demo)</div></div>
            <div><div className="v">9</div><div className="k">Cities with projects (demo)</div></div>
          </div>
        </Reveal>
      </section>

      <section className="section alt">
        <Reveal>
          <div className="sec-head">
            <div className="sec-tag">How we work</div>
            <h2 className="sec-title">
              Six rules, <em>no exceptions</em>
            </h2>
          </div>
        </Reveal>
        <div className="grid-3">
          {PRINCIPLES.map((pr, i) => (
            <Reveal key={pr.n} delay={(i % 3) * 110}>
              <div className="card" style={{ height: "100%" }}>
                <div className="num">{pr.n}</div>
                <h3 style={{ marginTop: 16 }}>{pr.t}</h3>
                <p>{pr.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal>
          <div className="sec-head">
            <div className="sec-tag">The studio team · Sample people</div>
            <h2 className="sec-title">
              Hands on <em>the model</em>
            </h2>
            <p className="sec-lead">
              Fictional team members for this demo — the roles, however, are
              exactly the four every architecture project needs.
            </p>
          </div>
        </Reveal>
        <div className="grid-3">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={(i % 3) * 110}>
              <div className="card" style={{ height: "100%" }}>
                <div className="ic" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 40 40">
                    <path d="M7 36V19a13 13 0 0 1 26 0v17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    <circle cx="20" cy="24" r="3.2" fill="currentColor" />
                  </svg>
                </div>
                <h3>{m.name}</h3>
                <p className="mono" style={{ color: "var(--ember)", fontSize: 11, letterSpacing: ".26em", textTransform: "uppercase", marginBottom: 12 }}>
                  {m.role}
                </p>
                <p>{m.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <Reveal>
          <h2>
            Meet us at
            <br />
            <em>the model table.</em>
          </h2>
          <p>Bring a plot, a floor or just a feeling. We will bring the model.</p>
          <Link className="btn btn-solid" href="/contact">Start a project</Link>
        </Reveal>
      </section>
    </>
  );
}
