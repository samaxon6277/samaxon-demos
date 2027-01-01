"use client";
import { useEffect, useState } from "react";

type Sol = { idx: string; title: string; cat: string; short: string; body: string[]; points: string[] };
const SOLUTIONS: Sol[] = [
  {
    idx: "S.01", title: "Capture & deorbit", cat: "Removal",
    short: "Robotic arms and nets grapple dead satellites and drag them into the atmosphere to burn up safely.",
    body: [
      "The most dangerous objects are the biggest: spent rocket bodies and dead satellites that can shatter into thousands of fragments. Capture missions rendezvous with them, match their tumble, and pull them down.",
      "Each large object removed today prevents a fragment cloud tomorrow — the highest-leverage clean-up in orbit.",
    ],
    points: ["Targets 1–3 tonne derelict objects first", "Controlled re-entry over open ocean", "One removal can prevent 3,000+ future fragments (demo estimate)"],
  },
  {
    idx: "S.02", title: "Drag sails & tethers", cat: "Prevention",
    short: "Deployable sails make dead satellites fall out of orbit in years instead of centuries.",
    body: [
      "A satellite at 800 km can orbit for centuries after it dies. A lightweight drag sail multiplies its surface area so the thin upper atmosphere pulls it down within a few years.",
      "Cheap, passive, and fitted before launch — prevention that needs no rescue mission later.",
    ],
    points: ["Cuts orbital lifetime from centuries to under 5 years", "No fuel or propulsion required", "Fits CubeSats to large platforms"],
  },
  {
    idx: "S.03", title: "Laser nudging", cat: "Removal",
    short: "Ground-based lasers gently push small fragments into lower orbits where they burn up.",
    body: [
      "Millions of centimetre-sized fragments are too small to grapple and too fast to ignore. Short laser pulses vaporise a speck of surface material, nudging the fragment's orbit downward pass by pass.",
      "It is slow, precise work — best aimed at the densest shells where collision risk is highest.",
    ],
    points: ["Works on 1–10 cm fragments", "No spacecraft needs to touch the debris", "Best for crowded altitude bands"],
  },
  {
    idx: "S.04", title: "Design for demise", cat: "Prevention",
    short: "Satellites built to burn up completely on re-entry, leaving nothing to fall or fragment.",
    body: [
      "Materials and joints chosen so a spacecraft disintegrates fully in the atmosphere. Tanks are vented, batteries safed, and nothing is left to explode after the mission ends.",
      "Responsible design is the cheapest debris policy there is: never create the fragment in the first place.",
    ],
    points: ["Full burn-up on re-entry", "Passivation stops post-mission explosions", "Required by modern licensing in many regions"],
  },
  {
    idx: "S.05", title: "Traffic coordination", cat: "Tracking",
    short: "Shared tracking data lets operators dodge collisions before they create new clouds.",
    body: [
      "Radar and optical networks catalogue tens of thousands of objects. When two paths converge, operators manoeuvre — thousands of avoidance burns happen every year.",
      "Open, shared conjunction warnings turn near-misses into routine traffic management.",
    ],
    points: ["Catalogue of tracked objects updated daily", "Automated collision warnings for operators", "Every dodge prevents a potential fragment cloud"],
  },
  {
    idx: "S.06", title: "Servicing & refuelling", cat: "Prevention",
    short: "Extend satellite life in orbit instead of abandoning and replacing whole spacecraft.",
    body: [
      "Many satellites die with healthy electronics and empty fuel tanks. Servicing vehicles can refuel, repair, or tow them to a graveyard orbit — keeping working hardware working.",
      "Fewer replacements launched means fewer rocket bodies and dead satellites left behind.",
    ],
    points: ["Life extension of 5+ years per service visit", "Towing to graveyard orbits for end-of-life craft", "Cuts replacement launches and their debris"],
  },
];
const CATS = ["All solutions", "Removal", "Prevention", "Tracking"];

export default function SolutionsPage() {
  const [cat, setCat] = useState("All solutions");
  const [listOpen, setListOpen] = useState(false);
  const [active, setActive] = useState<Sol | null>(null);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setActive(null); setListOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [active]);

  const shown = SOLUTIONS.filter((s) => cat === "All solutions" || s.cat === cat);

  return (
    <div className="page">
      <p className="kicker">03 — Solutions</p>
      <h1>Clean the<br /><span>sky</span></h1>
      <p className="lede">
        The red shell is not inevitable. Six families of technology — some flying today,
        some in testing — can bend the curve from 123 million fragments back down.
      </p>
      <span className="demo-tag">Concept demo — descriptions simplified for illustration</span>

      <div className="select-wrap">
        <button className={`select-btn${listOpen ? " open" : ""}`} onClick={() => setListOpen(!listOpen)}
          aria-haspopup="listbox" aria-expanded={listOpen}>
          {cat}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 5l5 5 5-5" stroke="#ff2a1e" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        {listOpen && (
          <div className="select-list" role="listbox">
            {CATS.map((c) => (
              <button key={c} role="option" aria-selected={c === cat} className={c === cat ? "sel" : ""}
                onClick={() => { setCat(c); setListOpen(false); }}>
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="cards">
        {shown.map((s) => (
          <button key={s.idx} className="card" onClick={() => setActive(s)}>
            <span className="idx">{s.idx} / {s.cat.toUpperCase()}</span>
            <h3>{s.title}</h3>
            <p>{s.short}</p>
            <span className="more">
              Open brief
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h9M8 3l4 4-4 4" stroke="#ff2a1e" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div className="modal-back" onClick={() => setActive(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={active.title}
            onClick={(e) => e.stopPropagation()}>
            <span className="idx">{active.idx} / {active.cat.toUpperCase()}</span>
            <h3>{active.title}</h3>
            {active.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <ul>
              {active.points.map((pt) => (
                <li key={pt}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="5.5" stroke="#ff2a1e" strokeWidth="1.4" />
                    <circle cx="7" cy="7" r="1.8" fill="#ff2a1e" />
                  </svg>
                  {pt}
                </li>
              ))}
            </ul>
            <button className="btn btn-red modal-close" onClick={() => setActive(null)}>Close brief</button>
          </div>
        </div>
      )}
    </div>
  );
}
