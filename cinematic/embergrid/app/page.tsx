"use client";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import ProjectArt from "@/components/ProjectArt";
import Reveal from "@/components/Reveal";
import HeroVideo from "@/components/HeroVideo";

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15m-6-7 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ROOMS = [
  {
    tag: "02 · Material Library", title: <>Stone, timber, <em>light.</em></>,
    body: "Every project starts at this wall. Clients hold the real stone, timber and fabric in their hands — finishes chosen in evening light, exactly as they will live in the finished room.",
    counters: [["480+", "Material samples on the studio wall (demo)"], ["12", "Stone & timber families (demo)"]],
  },
  {
    tag: "03 · The Model Table", title: <>A city, <em>by hand.</em></>,
    body: "Before a single drawing is issued, the neighbourhood is built on this table — towers, streets and trees, lit window by window. Heights and shadows are decided here, together.",
    counters: [["36", "Buildings in the model (demo)"], ["140+", "Lit model windows (demo)"]],
  },
  {
    tag: "04 · City Light", title: <>Glass, floor <em>to ceiling.</em></>,
    body: "The studio floor is wrapped in glass so the city becomes the fourth wall. We design homes and workplaces the same way — planned around the hour when the light turns amber.",
    counters: [["270°", "Of glass around the studio floor (demo)"]],
  },
];

export default function Home() {
  return (
    <>
      {/* ===== FULL-SCREEN STUDIO FILM HERO ===== */}
      <section className="hero" aria-label="EmberGrid studio film">
        <HeroVideo label="Camera gliding into the EmberGrid architecture studio at dusk" />
        <div className="hero-copy show" data-hero-fade>
          <div className="hero-kicker">EmberGrid · Architecture &amp; Design Studio</div>
          <h1 className="hero-title">
            {["We", "design", "spaces"].map((w, i) => (
              <span className="w" key={w}>
                <span style={{ transitionDelay: `${0.15 + i * 0.13}s` }}>{w}&nbsp;</span>
              </span>
            ))}
            <br />
            {["that", "glow."].map((w, i) => (
              <span className="w" key={w}>
                <span
                  className={w === "glow." ? "glow-word" : ""}
                  style={{ transitionDelay: `${0.54 + i * 0.13}s` }}
                >
                  {w}&nbsp;
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-sub">
            Walk into our studio at dusk — past the material library, around
            the scale model, to the drafting table where every building begins.
          </p>
          <div className="cta-row hero-in" style={{ animationDelay: ".85s" }}>
            <Link className="btn btn-solid" href="/work">See the work <Arrow /></Link>
            <Link className="btn btn-ghost" href="/contact">Start a project <Arrow /></Link>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <span className="track"><i /></span>
        </div>
      </section>

      <div className="page-body">
      {/* ===== INSIDE THE STUDIO ===== */}
      <section className="section">
        <Reveal>
          <div className="sec-head">
            <div className="sec-tag">Inside the studio</div>
            <h2 className="sec-title">Three rooms, <em>one evening</em></h2>
            <p className="sec-lead">
              The film above is our studio as the light turns. These are the
              rooms it passes through — where materials are chosen, cities are
              modelled by hand, and buildings begin.
            </p>
          </div>
        </Reveal>
        <div className="room-grid">
          {ROOMS.map((r, i) => (
            <Reveal key={r.tag} delay={i * 110}>
              <article className="room-card">
                <div className="tag">{r.tag}</div>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
                <div className="counters">
                  {r.counters.map(([num, lbl]) => (
                    <div className="counter" key={lbl}>
                      <div className="num">{num}</div>
                      <div className="lbl">{lbl}</div>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="drafting-band">
            <div className="tag">05 · The Drafting Table</div>
            <h3>Where buildings <em>begin.</em></h3>
            <p>
              Everything after this — homes, workplaces, neighbourhoods —
              starts at this table, with a pencil and the evening light.
            </p>
            <div className="cta-row">
              <Link className="btn btn-solid" href="/work">See the work <Arrow /></Link>
              <Link className="btn btn-ghost" href="/contact">Start a project <Arrow /></Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* After the film */}
      <section className="section">
        <Reveal>
          <div className="sec-head">
            <div className="sec-tag">Selected work · Demo projects</div>
            <h2 className="sec-title">
              Spaces we have <em>designed</em>
            </h2>
            <p className="sec-lead">
              Every project below is sample content for this demo — homes,
              workplaces, interiors and neighbourhoods, all photographed in
              the same evening light as the studio film.
            </p>
          </div>
        </Reveal>
        <div className="work-grid">
          {PROJECTS.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 110}>
              <Link href="/work" className="work-card" style={{ display: "block" }}>
                <div className="work-art">
                  <ProjectArt src={p.image} title={p.title} />
                  <span className="yr">{p.year}</span>
                </div>
                <div className="work-body">
                  <div className="cat">{p.category}</div>
                  <h3>{p.title}</h3>
                  <p>{p.blurb}</p>
                  <span className="open-hint">
                    View in work <Arrow />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section alt">
        <Reveal>
          <div className="sec-head">
            <div className="sec-tag">The studio in numbers · Demo figures</div>
            <h2 className="sec-title">
              Small studio. <em>Warm light.</em>
            </h2>
          </div>
        </Reveal>
        <Reveal>
          <div className="big-stats">
            <div>
              <div className="v">40+</div>
              <div className="k">Homes &amp; buildings designed (demo)</div>
            </div>
            <div>
              <div className="v">9</div>
              <div className="k">Cities with EmberGrid projects (demo)</div>
            </div>
            <div>
              <div className="v">12</div>
              <div className="k">Architects &amp; designers in studio (demo)</div>
            </div>
            <div>
              <div className="v">01</div>
              <div className="k">Scale model before every building. Always.</div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="cta-band">
        <Reveal>
          <h2>
            Your home,
            <br />
            <em>in evening light.</em>
          </h2>
          <p>
            Tell us the space you want to live or work in. We will build it
            on the model table first, so you can walk around it before it
            exists.
          </p>
          <Link className="btn btn-solid" href="/contact">
            Start a project <Arrow />
          </Link>
        </Reveal>
      </section>
      </div>
    </>
  );
}
