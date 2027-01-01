"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, PROJECTS, type Project } from "@/lib/data";
import { lockScroll } from "@/lib/film";
import ProjectArt from "@/components/ProjectArt";
import Reveal from "@/components/Reveal";

export default function WorkPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All Work");
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const list = useMemo(
    () => (cat === "All Work" ? PROJECTS : PROJECTS.filter((p) => p.category === cat)),
    [cat]
  );
  const openIndex = openSlug ? list.findIndex((p) => p.slug === openSlug) : -1;
  const open: Project | null = openIndex >= 0 ? list[openIndex] : null;

  useEffect(() => {
    lockScroll(!!open);
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") setOpenSlug(null);
      if (e.key === "ArrowRight") setOpenSlug(list[(openIndex + 1) % list.length].slug);
      if (e.key === "ArrowLeft")
        setOpenSlug(list[(openIndex - 1 + list.length) % list.length].slug);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open, openIndex, list]);

  return (
    <>
      <section className="page-hero">
        <Reveal>
          <div className="sec-tag">Work · Demo portfolio</div>
          <h1>
            Selected <em>spaces</em>
          </h1>
          <p className="sec-lead">
            Eight sample projects across homes, workplaces, interiors and
            neighbourhoods — one rule throughout: design around the evening
            light. Filter by type, open any project to read its story.
          </p>
        </Reveal>
        <Reveal delay={140}>
          <figure className="page-banner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/stills/still-05.webp" alt="EmberGrid studio at dusk with the scale-model table" loading="eager" decoding="async" draggable={false} />
            <figcaption>The EmberGrid studio at dusk — model table, material library, city beyond the glass</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="filter-row" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              className={`filter-pill${cat === c ? " active" : ""}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="work-grid" key={cat}>
          {list.map((p, i) => (
            <button
              key={p.slug}
              className="work-card"
              style={{ animationDelay: `${i * 80}ms` }}
              onClick={() => setOpenSlug(p.slug)}
              aria-haspopup="dialog"
            >
              <div className="work-art">
                <ProjectArt src={p.image} title={p.title} />
                <span className="yr">{p.year}</span>
              </div>
              <div className="work-body">
                <div className="cat">{p.category}</div>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                <span className="open-hint">
                  Open case
                  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 5v14m-7-7h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>

        <p className="footer-note" style={{ marginTop: 44 }}>
          Showing {list.length} of {PROJECTS.length} demo projects · All names,
          numbers and results are sample content.
        </p>
      </section>

      <section className="cta-band">
        <Reveal>
          <h2>
            Want a space
            <br />
            <em>like these?</em>
          </h2>
          <p>One model on the table. One evening of light. A space people remember.</p>
          <Link className="btn btn-solid" href="/contact">
            Start a project
          </Link>
        </Reveal>
      </section>

      {open && (
        <div className="modal-wrap" role="dialog" aria-modal="true" aria-label={`${open.title} case study`}>
          <div className="modal-scrim" onClick={() => setOpenSlug(null)} />
          <div className="modal" key={open.slug}>
            <button className="modal-close" onClick={() => setOpenSlug(null)} aria-label="Close case study">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
            <div className="modal-art">
              <ProjectArt src={open.image} title={open.title} eager />
            </div>
            <div className="modal-body">
              <div className="cat">
                {open.category} · {open.year} · Demo case
              </div>
              <h3>{open.title}</h3>
              <p>{open.detail}</p>
              <div className="modal-stats">
                {open.stats.map(([k, v]) => (
                  <div key={k}>
                    <div className="v">{v}</div>
                    <div className="k">{k}</div>
                  </div>
                ))}
              </div>
              <div className="modal-nav">
                <button
                  onClick={() =>
                    setOpenSlug(list[(openIndex - 1 + list.length) % list.length].slug)
                  }
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 12H5m6-7-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Previous
                </button>
                <Link className="btn btn-solid" href="/contact" style={{ padding: "13px 24px" }}>
                  Design mine
                </Link>
                <button onClick={() => setOpenSlug(list[(openIndex + 1) % list.length].slug)}>
                  Next
                  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h15m-6-7 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
