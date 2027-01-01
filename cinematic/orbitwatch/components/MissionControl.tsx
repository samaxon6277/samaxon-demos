"use client";
import { useEffect, useMemo, useRef, useState } from "react";

// Mission-control features (all figures are illustrative demo data, labelled).
type Sat = { id: string; name: string; type: string; alt: number; inc: string; status: "Active" | "Watch" | "Critical"; risk: number; note: string };

const SATS: Sat[] = [
  { id: "OW-101", name: "Aurora Relay 4", type: "Communications", alt: 550, inc: "53.0°", status: "Watch", risk: 62, note: "Two fragment clouds cross its shell every orbit. Manoeuvre window opens twice a day in this demo model." },
  { id: "OW-118", name: "Terra Eye 9", type: "Earth imaging", alt: 610, inc: "97.8°", status: "Active", risk: 34, note: "Sun-synchronous imaging satellite. Clear corridor in the current demo tracking pass." },
  { id: "OW-204", name: "Polar Weather 2", type: "Weather", alt: 820, inc: "98.7°", status: "Critical", risk: 88, note: "Oldest bird in the fleet, flying through the densest fragment band in this demo scenario." },
  { id: "OW-317", name: "NavStar K7", type: "Navigation", alt: 20200, inc: "55.0°", status: "Active", risk: 12, note: "Far above the debris shell. Risk stays low unless a disposal orbit fails." },
  { id: "OW-402", name: "Ocean Watch 1", type: "Earth imaging", alt: 450, inc: "97.2°", status: "Watch", risk: 57, note: "Shares its altitude with a dead rocket body in this demo catalogue — closest approach in 41 hours." },
  { id: "OW-455", name: "Relay Deep 3", type: "Communications", alt: 35786, inc: "0.1°", status: "Active", risk: 9, note: "Geostationary slot, tightly station-kept. Graveyard-orbit plan already filed in the demo registry." },
];

const BANDS = [
  { id: "leo-low", label: "400–600 km", name: "Low shell", objects: "6,420,000", density: 78, note: "Constellation highway — most active satellites, fastest-growing fragment count." },
  { id: "leo-high", label: "600–1,200 km", name: "Fragment belt", objects: "4,910,000", density: 92, note: "Where break-ups linger for centuries. The demo risk peak sits here." },
  { id: "meo", label: "2,000–20,200 km", name: "Navigation ring", objects: "1,180,000", density: 31, note: "Sparser, but every dead satellite stays up for thousands of years." },
  { id: "geo", label: "35,786 km", name: "Geostationary arc", objects: "940,000", density: 24, note: "One priceless ring. Retired satellites must park in the graveyard orbit." },
];

const STATUS_COLOR: Record<Sat["status"], string> = { Active: "#3ddc84", Watch: "#ffb020", Critical: "#ff2a1e" };

function RiskGauge({ value }: { value: number }) {
  // Semicircle gauge; the needle sweeps smoothly (CSS transition, no jerk).
  const angle = -90 + (value / 100) * 180;
  const label = value < 35 ? "LOW" : value < 65 ? "ELEVATED" : value < 85 ? "HIGH" : "SEVERE";
  return (
    <div className="gauge" role="img" aria-label={`Collision risk meter: ${value} out of 100, ${label.toLowerCase()}`}>
      <svg viewBox="0 0 220 128" width="100%" aria-hidden="true">
        <path d="M20 118 A90 90 0 0 1 200 118" fill="none" stroke="#1c2024" strokeWidth="14" />
        <path d="M20 118 A90 90 0 0 1 74 40" fill="none" stroke="#3ddc84" strokeWidth="14" opacity="0.85" />
        <path d="M74 40 A90 90 0 0 1 146 40" fill="none" stroke="#ffb020" strokeWidth="14" opacity="0.85" />
        <path d="M146 40 A90 90 0 0 1 200 118" fill="none" stroke="#ff2a1e" strokeWidth="14" opacity="0.9" />
        <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "110px 118px", transition: "transform .8s cubic-bezier(.7,0,.2,1)" }}>
          <line x1="110" y1="118" x2="110" y2="46" stroke="#f4f4f2" strokeWidth="3" strokeLinecap="round" />
        </g>
        <circle cx="110" cy="118" r="8" fill="#f4f4f2" />
        <circle cx="110" cy="118" r="3.5" fill="#ff2a1e" />
      </svg>
      <div className="gauge-val">{value}<span>/100</span></div>
      <div className="gauge-lbl" style={{ color: value < 35 ? "#3ddc84" : value < 65 ? "#ffb020" : "#ff2a1e" }}>{label} RISK</div>
    </div>
  );
}

export default function MissionControl() {
  const [band, setBand] = useState(BANDS[1]);
  const [filter, setFilter] = useState<"All" | Sat["status"]>("All");
  const [selected, setSelected] = useState<Sat | null>(null);
  const [year, setYear] = useState(2025);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Demo risk model: grows with year and band density.
  const risk = useMemo(() => {
    const base = band.density * 0.55;
    const growth = ((year - 2025) / 24) * 42;
    return Math.max(4, Math.min(98, Math.round(base + growth)));
  }, [band, year]);

  const sats = filter === "All" ? SATS : SATS.filter((s) => s.status === filter);

  // Modal lock: background cannot scroll/move behind the open panel.
  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [selected]);

  // Custom slider (no browser-default control): pointer drag + keyboard.
  const setFromPointer = (clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    setYear(Math.round(2025 + t * 24));
  };
  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setFromPointer(e.clientX);
    const move = (ev: PointerEvent) => setFromPointer(ev.clientX);
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <section className="mc" aria-label="Mission control demo panels">
      <div className="mc-head">
        <p className="kicker">Mission control — live demo panels</p>
        <h2>Track the <span>shell</span></h2>
        <p className="lede">
          The same orbit you just scrolled through, as an operator sees it. Pick an altitude
          band, filter the fleet, drag the year — watch the risk move.
        </p>
        <span className="demo-tag">Illustrative demo data — not live agency tracking</span>
      </div>

      <div className="mc-grid">
        {/* Debris tracker panel */}
        <article className="panel panel-wide">
          <header className="panel-head">
            <span className="panel-tag">Panel 01 / Debris tracker</span>
            <span className="live-dot"><i /> DEMO FEED</span>
          </header>
          <div className="band-row" role="tablist" aria-label="Altitude band">
            {BANDS.map((b) => (
              <button key={b.id} role="tab" aria-selected={band.id === b.id}
                className={`band-btn${band.id === b.id ? " sel" : ""}`} onClick={() => setBand(b)}>
                {b.label}
              </button>
            ))}
          </div>
          <div className="tracker-body">
            <div>
              <p className="tracker-name">{band.name}</p>
              <p className="tracker-num">{band.objects}<span> demo objects</span></p>
              <p className="tracker-note">{band.note}</p>
            </div>
            <div className="density" aria-label={`Fragment density ${band.density} percent`}>
              <div className="density-track"><i style={{ width: `${band.density}%` }} /></div>
              <p>Fragment density <b>{band.density}%</b></p>
            </div>
          </div>
        </article>

        {/* Risk meter */}
        <article className="panel">
          <header className="panel-head">
            <span className="panel-tag">Panel 02 / Risk meter</span>
            <span className="live-dot"><i /> DEMO MODEL</span>
          </header>
          <RiskGauge value={risk} />
          <p className="risk-note">
            Collision risk in the <b>{band.name}</b> by <b>{year}</b> if launches continue
            unchanged. Drag the year to see the curve bend.
          </p>
          <div className="year-slider" ref={sliderRef} onPointerDown={onPointerDown}
            role="slider" tabIndex={0} aria-label="Projection year" aria-valuemin={2025} aria-valuemax={2049} aria-valuenow={year}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setYear((y) => Math.min(2049, y + 1));
              if (e.key === "ArrowLeft") setYear((y) => Math.max(2025, y - 1));
            }}>
            <div className="ys-track"><i style={{ width: `${((year - 2025) / 24) * 100}%` }} /></div>
            <div className="ys-thumb" style={{ left: `${((year - 2025) / 24) * 100}%` }} />
          </div>
          <div className="ys-labels"><span>2025</span><b>{year}</b><span>2049</span></div>
        </article>

        {/* Satellite list */}
        <article className="panel panel-wide">
          <header className="panel-head">
            <span className="panel-tag">Panel 03 / Satellite fleet</span>
            <span className="live-dot"><i /> {sats.length} SHOWN</span>
          </header>
          <div className="band-row" aria-label="Filter by status">
            {(["All", "Active", "Watch", "Critical"] as const).map((f) => (
              <button key={f} className={`band-btn${filter === f ? " sel" : ""}`}
                aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <ul className="sat-list">
            {sats.map((s) => (
              <li key={s.id}>
                <button className="sat-row" onClick={() => setSelected(s)} aria-haspopup="dialog">
                  <span className="sat-dot" style={{ background: STATUS_COLOR[s.status] }} />
                  <span className="sat-main">
                    <b>{s.name}</b>
                    <small>{s.id} · {s.type} · {s.alt.toLocaleString("en-IN")} km · {s.inc}</small>
                  </span>
                  <span className="sat-risk">
                    <span className="sat-risk-bar"><i style={{ width: `${s.risk}%`, background: STATUS_COLOR[s.status] }} /></span>
                    <small>risk {s.risk}</small>
                  </span>
                  <span className="sat-status" style={{ color: STATUS_COLOR[s.status] }}>{s.status}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="tracker-note">Tap any satellite for its demo tracking card.</p>
        </article>
      </div>

      {selected && (
        <div className="modal-back" onClick={() => setSelected(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={`${selected.name} tracking card`}
            onClick={(e) => e.stopPropagation()}>
            <p className="idx">{selected.id} / {selected.type}</p>
            <h3>{selected.name}</h3>
            <p>{selected.note}</p>
            <ul>
              <li>Altitude — {selected.alt.toLocaleString("en-IN")} km</li>
              <li>Inclination — {selected.inc}</li>
              <li>Status — <b style={{ color: STATUS_COLOR[selected.status] }}>{selected.status}</b></li>
              <li>Demo collision risk — {selected.risk}/100</li>
            </ul>
            <p className="tracker-note">Illustrative demo card. Not a real spacecraft.</p>
            <button className="btn btn-red modal-close" onClick={() => setSelected(null)}>Close card</button>
          </div>
        </div>
      )}
    </section>
  );
}
