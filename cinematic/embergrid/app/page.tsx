"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { film } from "@/lib/film";
import { PROJECTS } from "@/lib/data";
import ProjectArt from "@/components/ProjectArt";
import Reveal from "@/components/Reveal";
import StudioSequence from "@/components/StudioSequence";

const SCENE_NAMES: [number, string][] = [
  [0.15, "01 · The Studio"],
  [0.37, "02 · Material Library"],
  [0.59, "03 · The Model Table"],
  [0.82, "04 · City Light"],
  [1.01, "05 · Drafting Table"],
];

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15m-6-7 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState<boolean | null>(null);
  const [framesLoaded, setFramesLoaded] = useState(0);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    setMobile(
      window.innerWidth < 820 ||
        (window.matchMedia("(pointer: coarse)").matches && window.innerWidth < 1024)
    );
    // Never trap the visitor behind the loader on a slow network:
    // the poster frame is already painted and frames keep streaming in.
    const t = setTimeout(() => setTimedOut(true), 6000);
    return () => clearTimeout(t);
  }, []);

  // Loader completes once enough of the opening glide is on the device
  // (42 of 96 desktop frames, 30 of 72 on mobile); the rest stream in.
  const frameThreshold = mobile ? 30 : 42;
  const pct = Math.min(100, Math.floor((framesLoaded / frameThreshold) * 100));
  const loaded = pct >= 100 || timedOut;

  useEffect(() => {
    if (mobile === null) return;
    gsap.registerPlugin(ScrollTrigger);
    film.target = 0;
    film.current = 0;
    const ctx = gsap.context(() => {
      const railFill = document.querySelector<HTMLElement>(".rail-fill");
      const railPct = document.querySelector<HTMLElement>(".film-rail .pct");
      const sceneName = document.querySelector<HTMLElement>(".scene-name");
      let lastScene = "";
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.35,
          onUpdate: (self) => {
            film.target = self.progress;
            if (railFill) railFill.style.transform = `scaleY(${self.progress})`;
            if (railPct) railPct.textContent = `${Math.round(self.progress * 100)}%`;
            const name = SCENE_NAMES.find(([lim]) => self.progress < lim)?.[1] ?? "";
            if (sceneName && name !== lastScene) {
              lastScene = name;
              sceneName.textContent = name;
            }
            const finale = document.querySelector(".finale");
            finale?.classList.toggle("live", self.progress > 0.82);
          },
        },
      });

      const yPct = mobile ? 0 : -50;
      const panel = (sel: string, inAt: number, outAt: number) => {
        tl.fromTo(
          sel,
          { autoAlpha: 0, y: 56, yPercent: yPct },
          { autoAlpha: 1, y: 0, yPercent: yPct, duration: 0.055, ease: "power3.out" },
          inAt
        ).to(sel, { autoAlpha: 0, y: -56, yPercent: yPct, duration: 0.05, ease: "power3.in" }, outAt);
      };
      const count = (sel: string, to: number, at: number, dur = 0.11) => {
        const el = document.querySelector<HTMLElement>(sel);
        if (!el) return;
        const obj = { v: 0 };
        tl.to(
          obj,
          {
            v: to,
            duration: dur,
            ease: "power1.out",
            onUpdate: () => {
              el.textContent = Math.round(obj.v).toLocaleString("en-IN");
            },
          },
          at
        );
      };

      // Scene 1 — hero copy lifts away as the walk-in begins
      tl.to(".scroll-cue", { autoAlpha: 0, duration: 0.04 }, 0.03);
      tl.to(".hero-copy", { autoAlpha: 0, y: -90, duration: 0.08, ease: "power2.in" }, 0.06);

      // Scene 2 — the material library
      panel(".panel-library", 0.17, 0.325);
      count(".c-materials", 480, 0.19);
      count(".c-families", 12, 0.19, 0.07);

      // Scene 3 — the scale-model table
      panel(".panel-model", 0.41, 0.555);
      count(".c-buildings", 36, 0.43, 0.09);
      count(".c-lights", 140, 0.43);

      // Scene 4 — glass and city light
      panel(".panel-city", 0.625, 0.745);
      count(".c-glass", 270, 0.645, 0.09);

      // Scene 5 — the drafting table: finale
      tl.fromTo(
        ".finale",
        { autoAlpha: 0, y: 70 },
        { autoAlpha: 1, y: 0, duration: 0.07, ease: "power3.out" },
        0.85
      );
      tl.to({}, { duration: 0.04 }, 0.96); // hold the final frame
    }, wrapRef);
    return () => {
      ctx.revert();
      film.target = 0;
      film.current = 0;
    };
  }, [mobile]);

  return (
    <>
      {/* Loader */}
      <div className={`loader${loaded ? " done" : ""}`} aria-hidden={loaded}>
        <div className="loader-box">
          <div className="loader-word" aria-label="EmberGrid">
            {"EMBER".split("").map((c, i) => (
              <span key={i} style={{ animationDelay: `${i * 70}ms` }}>{c}</span>
            ))}
            {"GRID".split("").map((c, i) => (
              <span key={i} className="hot" style={{ animationDelay: `${(i + 5) * 70}ms` }}>{c}</span>
            ))}
          </div>
          <div className="loader-row">
            <span>Opening the studio</span>
            <span className="pct">{pct}%</span>
          </div>
          <div className="loader-bar">
            <i style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {/* The film */}
      <div className="film-wrap" ref={wrapRef}>
        <div className="film-sticky">
          <div className="film-canvas">
            {mobile !== null && (
              <StudioSequence
                mobile={mobile}
                onProgress={(n) => setFramesLoaded((prev) => Math.max(prev, n))}
              />
            )}
          </div>
          <div className="film-vignette" />

          <div className={`hero-copy${loaded ? " show" : ""}`}>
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
              Scroll, and walk into our studio at dusk — past the material
              library, around the scale model, to the drafting table where
              every building begins.
            </p>
          </div>

          <div className="scene-panel left panel-library">
            <div className="tag">02 · Material Library</div>
            <h2>
              Stone, timber, <em>light.</em>
            </h2>
            <p>
              Every project starts at this wall. Clients hold the real stone,
              timber and fabric in their hands — finishes chosen in evening
              light, exactly as they will live in the finished room.
            </p>
            <div className="counters">
              <div className="counter">
                <div className="num">
                  <span className="c-materials">0</span>+
                </div>
                <div className="lbl">Material samples
                  <br />on the studio wall (demo)</div>
              </div>
              <div className="counter">
                <div className="num c-families">0</div>
                <div className="lbl">Stone &amp; timber
                  <br />families (demo)</div>
              </div>
            </div>
          </div>

          <div className="scene-panel right panel-model">
            <div className="tag">03 · The Model Table</div>
            <h2>
              A city, <em>by hand.</em>
            </h2>
            <p>
              Before a single drawing is issued, the neighbourhood is built
              on this table — towers, streets and trees, lit window by
              window. Heights and shadows are decided here, together.
            </p>
            <div className="counters">
              <div className="counter">
                <div className="num c-buildings">0</div>
                <div className="lbl">Buildings in
                  <br />the model (demo)</div>
              </div>
              <div className="counter">
                <div className="num">
                  <span className="c-lights">0</span>+
                </div>
                <div className="lbl">Lit model
                  <br />windows (demo)</div>
              </div>
            </div>
          </div>

          <div className="scene-panel left panel-city">
            <div className="tag">04 · City Light</div>
            <h2>
              Glass, floor <em>to ceiling.</em>
            </h2>
            <p>
              The studio floor is wrapped in glass so the city becomes the
              fourth wall. We design homes and workplaces the same way —
              planned around the hour when the light turns amber.
            </p>
            <div className="counters">
              <div className="counter">
                <div className="num">
                  <span className="c-glass">0</span>°
                </div>
                <div className="lbl">Of glass around
                  <br />the studio floor (demo)</div>
              </div>
            </div>
          </div>

          <div className="finale">
            <div className="tag">05 · The Drafting Table</div>
            <h2>
              Where buildings <em>begin.</em>
            </h2>
            <p>
              You just walked through our studio. Everything after this —
              homes, workplaces, neighbourhoods — starts at this table,
              with a pencil and the evening light.
            </p>
            <div className="cta-row">
              <Link className="btn btn-solid" href="/work">
                See the work <Arrow />
              </Link>
              <Link className="btn btn-ghost" href="/contact">
                Start a project <Arrow />
              </Link>
            </div>
          </div>

          <div className="film-rail" aria-hidden="true">
            <span className="scene-name">01 · The Studio</span>
            <div className="rail-track">
              <div className="rail-fill" />
            </div>
            <span className="pct">0%</span>
          </div>

          <div className="scroll-cue" aria-hidden="true">
            <span>Scroll</span>
            <span className="track">
              <i />
            </span>
          </div>
        </div>
      </div>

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
              the same evening light you just scrolled through.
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
    </>
  );
}
