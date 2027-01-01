"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const PLATFORMS = [
  { id: "android", name: "Android", ver: "Demo v3.2 · 24 MB", req: "Android 9 or newer", icon: "M7 10h10v9a1 1 0 0 1-1 1h-1v3h-2v-3H11v3H9v-3H8a1 1 0 0 1-1-1v-9ZM6 4l1.5 2M18 4l-1.5 2M5 10v6M19 10v6" },
  { id: "ios", name: "iPhone & iPad", ver: "Demo v3.2 · 31 MB", req: "iOS 16 or newer", icon: "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM11 18h2" },
  { id: "windows", name: "Windows", ver: "Demo v3.2 · 58 MB", req: "Windows 10 or newer", icon: "M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z" },
  { id: "mac", name: "macOS", ver: "Demo v3.2 · 52 MB", req: "macOS 13 or newer", icon: "M5 5h14v10H5zM2 19h20" },
  { id: "tv", name: "Smart TV", ver: "Demo v2.8 · 18 MB", req: "Android TV / Fire TV", icon: "M3 5h18v12H3zM9 21h6" },
  { id: "router", name: "Router", ver: "Demo guide · OpenWrt", req: "WireGuard-capable router", icon: "M4 14h16v5H4zM7 10a5 5 0 0 1 10 0M12 14v.01" },
];

export default function Download() {
  const [sel, setSel] = useState<(typeof PLATFORMS)[number] | null>(null);
  useEffect(() => {
    document.body.style.overflow = sel ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [sel]);

  return (
    <section className="page">
      <p className="kicker">Download</p>
      <h1 className="h2">Your shield,<br /><span>on every screen.</span></h1>
      <p className="lead">One account, every device. Choose your platform — in this concept demo the button opens install guidance instead of a real file.</p>
      <div className="city-grid">
        {PLATFORMS.map((p) => (
          <article key={p.id} className="dl-card">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={p.icon} stroke="#38bdf8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <h3>{p.name}</h3>
            <p>{p.ver}<br />{p.req}</p>
            <button className="btn btn-primary btn-block" onClick={() => setSel(p)}>Get Aegis for {p.name.split(" ")[0]}</button>
          </article>
        ))}
      </div>

      <div className="steps">
        <h2 className="h2 small">Protected in three steps</h2>
        <div className="step-grid">
          {["Create your account on the join page — email only, no card for the demo.", "Install Aegis on your device and sign in with the same account.", "Tap the ring. The dome is up; pick any city, any time."].map((s, i) => (
            <article key={s} className="step"><span>0{i + 1}</span><p>{s}</p></article>
          ))}
        </div>
        <div className="cta-row"><Link href="/join" className="btn btn-primary">Create free demo account</Link><Link href="/locations" className="btn btn-ghost">Browse locations</Link></div>
      </div>

      {sel && (
        <div className="modal-wrap" role="dialog" aria-modal="true" aria-label={`Install Aegis for ${sel.name}`}>
          <button className="modal-scrim" aria-label="Close install guide" onClick={() => setSel(null)} />
          <div className="modal">
            <button className="modal-x" aria-label="Close" onClick={() => setSel(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
            <p className="kicker">Demo install guide</p>
            <h3>Aegis for {sel.name}</h3>
            <p className="modal-fine" style={{ textAlign: "left" }}>
              {sel.ver} · {sel.req}. In the finished product this button would start the real download.
              For this concept, no file is fetched — head to the join page to reserve your shield instead.
            </p>
            <Link href="/join" className="btn btn-primary btn-block" onClick={() => setSel(null)}>Join Aegis instead</Link>
          </div>
        </div>
      )}
    </section>
  );
}
