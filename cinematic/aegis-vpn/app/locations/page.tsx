"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CITIES, REGIONS, type City } from "@/lib/data";

export default function Locations() {
  const [region, setRegion] = useState("All regions");
  const [drop, setDrop] = useState(false);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState<City | null>(null);
  const router = useRouter();

  const list = useMemo(() => CITIES.filter((c) =>
    (region === "All regions" || c.region === region) &&
    `${c.city} ${c.country}`.toLowerCase().includes(query.toLowerCase())), [region, query]);

  useEffect(() => {
    document.body.style.overflow = sel ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [sel]);

  const useCity = (c: City) => { localStorage.setItem("aegis-city", c.city); router.push("/#phone"); };

  return (
    <section className="page">
      <p className="kicker">Locations</p>
      <h1 className="h2">94 demo countries.<br /><span>One tap away.</span></h1>
      <p className="lead">A sample of the Aegis map. Ping and load below are illustrative demo figures — pick a city and try it in the live phone demo.</p>

      <div className="filter-row">
        <label className="search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a city or country" aria-label="Search locations" />
        </label>
        <div className="custom-select">
          <button className="select-btn" aria-expanded={drop} aria-haspopup="listbox" onClick={() => setDrop(!drop)}>
            {region}
            <svg className={`chev${drop ? " up" : ""}`} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
          {drop && (
            <ul className="select-list" role="listbox" aria-label="Filter by region">
              {REGIONS.map((r) => (
                <li key={r}><button role="option" aria-selected={r === region} className={r === region ? "sel" : ""} onClick={() => { setRegion(r); setDrop(false); }}>{r}</button></li>
              ))}
            </ul>
          )}
        </div>
        <span className="count-note">{list.length} of {CITIES.length} demo cities</span>
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <h3>No city matches that search</h3>
          <p>Try another spelling, or clear the filter to see the whole demo map.</p>
          <button className="btn btn-ghost" onClick={() => { setQuery(""); setRegion("All regions"); }}>Clear filters</button>
        </div>
      ) : (
        <div className="city-grid">
          {list.map((c) => (
            <button key={c.city} className="city-card" onClick={() => setSel(c)}>
              <span className="city-top">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" stroke="#38bdf8" strokeWidth="1.8" /><circle cx="12" cy="10" r="2.6" fill="#38bdf8" /></svg>
                <em>{c.region}</em>
              </span>
              <b>{c.city}</b><small>{c.country}</small>
              <span className="ping-row"><span>{c.ping} ms demo ping</span><span className="bars" aria-hidden="true">{[1, 2, 3, 4].map((i) => <i key={i} className={c.ping < 60 ? "on" : c.ping < 120 && i < 4 ? "on" : c.ping < 200 && i < 3 ? "on" : i < 2 ? "on" : ""} />)}</span></span>
              <span className="load"><i style={{ width: `${c.load}%` }} /></span>
              <span className="load-note">{c.load}% demo load</span>
            </button>
          ))}
        </div>
      )}

      {sel && (
        <div className="modal-wrap" role="dialog" aria-modal="true" aria-label={`${sel.city} details`}>
          <button className="modal-scrim" aria-label="Close city details" onClick={() => setSel(null)} />
          <div className="modal">
            <button className="modal-x" aria-label="Close" onClick={() => setSel(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
            <p className="kicker">{sel.region} · demo server</p>
            <h3>{sel.city}, {sel.country}</h3>
            <div className="modal-stats">
              <div><small>Demo ping</small><b>{sel.ping} ms</b></div>
              <div><small>Demo load</small><b>{sel.load}%</b></div>
              <div><small>Visible IP</small><b>{sel.ip}</b></div>
            </div>
            <p className="modal-fine">Connecting here makes websites see {sel.city} as your location. Figures are illustrative for this concept.</p>
            <button className="btn btn-primary btn-block" onClick={() => useCity(sel)}>Try {sel.city} in the phone demo</button>
          </div>
        </div>
      )}
      <p className="demo-note" style={{ marginTop: 28 }}>Want the full story first? <Link href="/" className="text-link">Watch the Aegis film</Link></p>
    </section>
  );
}
