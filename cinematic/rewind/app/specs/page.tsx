"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stats: [number, string, string][] = [[40, "hrs", "Playback per charge"], [90, "min", "Chrome tape, both sides"], [20, "Hz–20k", "Frequency response"], [186, "g", "Featherweight body"]];
const rows: [string, string][] = [
  ["Shell", "Crystal-clear polycarbonate, hard-coat anti-scratch finish, visible mechanism"],
  ["Tape", "Type-II chrome cassette, 90 minutes, Dolby NR noise reduction"],
  ["Motor", "Brushless direct-drive capstan, wow & flutter below 0.08%"],
  ["Audio", "3.5 mm headphone out + Bluetooth 5.3, custom 40 mm driver tuning"],
  ["Battery", "USB-C fast charge — 15 minutes for 6 hours, 40 hours full"],
  ["Controls", "Chunky mechanical keys: play, stop, rewind, fast-forward, record"],
  ["In the box", "REWIND player, Chrome 90 cassette, USB-C cable, foam headphones, blueprint poster"],
  ["Warranty", "2-year demo warranty — this is a concept demo, not a real product listing"],
];
export default function Specs() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ref.current?.querySelectorAll<HTMLElement>("[data-count]").forEach(el => {
        const end = Number(el.dataset.count); const obj = { v: 0 };
        gsap.to(obj, { v: end, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => { el.textContent = String(Math.round(obj.v)); } });
      });
      gsap.utils.toArray<HTMLElement>(".spec,.specTable div").forEach((el, i) => {
        gsap.fromTo(el, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: (i % 4) * 0.06, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return <div className="page" ref={ref}>
    <div className="eyebrow">Specifications</div>
    <h1>Numbers<br /><span>that sing.</span></h1>
    <p className="lead">Demo specifications for the REWIND concept — engineered on paper, drawn in blueprint, and built to be believed.</p>
    <div className="specGrid">
      {stats.map(([n, unit, label]) => (
        <div className="spec" key={label}><b><span data-count={n}>0</span><em> {unit}</em></b><span>{label}</span></div>
      ))}
    </div>
    <dl className="specTable">
      {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
    <div style={{ marginTop: 44, display: "flex", gap: 14, flexWrap: "wrap" }}>
      <Link className="btn orange" href="/buy">Buy Rewind — demo ₹7,999</Link>
      <Link className="btn" href="/product">Hear it play</Link>
    </div>
  </div>;
}
