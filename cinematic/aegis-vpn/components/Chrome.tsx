"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const ShieldMark = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M24 3 41 9v13c0 11-7.4 19.4-17 23C14.4 41.4 7 33 7 22V9L24 3Z" stroke="#38bdf8" strokeWidth="2.4" fill="rgba(37,99,235,.18)" />
    <path d="M15 24.5 21.5 31 34 17" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LINKS = [
  { n: "01", label: "Home", href: "/", desc: "The Aegis film" },
  { n: "02", label: "Locations", href: "/locations", desc: "94 demo countries" },
  { n: "03", label: "Download", href: "/download", desc: "Every device you own" },
  { n: "04", label: "Join Aegis", href: "/join", desc: "Start your shield" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    let last = window.scrollY, acc = 0, raf = 0;
    const on = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0;
      const y = window.scrollY; setScrolled(y > 40);
      const d = y - last; last = y;
      if (y < 140) { setHidden(false); acc = 0; return; }
      acc += d;
      if (acc > 26) { setHidden(true); acc = 0; }
      else if (acc < -18) { setHidden(false); acc = 0; }
    }); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [open ]);
  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}${hidden && !open ? " nav-hidden" : ""}`}>
        <Link href="/" className="brand" aria-label="Aegis VPN home">
          <ShieldMark />
          <span className="brand-word">A E G I S</span>
          <span className="brand-sub">VPN</span>
        </Link>
        <nav className="nav-links" aria-label="Primary">
          {LINKS.slice(1).map((l) => (
            <Link key={l.href} href={l.href} className={path === l.href ? "active" : ""}>{l.label}</Link>
          ))}
          <Link href="/join" className="btn btn-primary btn-sm">Get Aegis</Link>
        </nav>
        <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="menu-word">MENU</span>
          <span className={`burger${open ? " x" : ""}`}><i /><i /><i /></span>
        </button>
      </header>
      <div className={`drawer-wrap${open ? " open" : ""}`} aria-hidden={!open}>
        <button className="drawer-scrim" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} />
        <aside className="drawer" role="dialog" aria-label="Site menu">
          <p className="drawer-kicker">Navigate the shield</p>
          {LINKS.map((l, i) => (
            <Link key={l.href} href={l.href} className="drawer-link" style={{ transitionDelay: open ? `${0.06 + i * 0.07}s` : "0s" }} tabIndex={open ? 0 : -1}>
              <span className="num">{l.n}</span>
              <span className="lbl">{l.label}<small>{l.desc}</small></span>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          ))}
          <div className="drawer-foot">
            <p>Fast. Reliable. Safe.</p>
            <span>Concept demo — illustrative numbers</span>
          </div>
        </aside>
      </div>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link href="/" className="brand"><ShieldMark /><span className="brand-word">A E G I S</span><span className="brand-sub">VPN</span></Link>
          <p className="footer-copy">Fast. Reliable. Safe. A cinematic concept for a VPN that simply works — designed as a demo, with illustrative prices and server numbers.</p>
        </div>
        <div>
          <h4>Explore</h4>
          {LINKS.map((l) => <Link key={l.href} href={l.href} className="footer-link">{l.label}</Link>)}
        </div>
        <div>
          <h4>On this page</h4>
          <Link href="/#phone" className="footer-link">Try the app demo</Link>
          <Link href="/#pricing" className="footer-link">Pricing</Link>
          <Link href="/#faq" className="footer-link">Questions</Link>
        </div>
        <div>
          <h4>The promise</h4>
          <p className="footer-copy">No logs. No trackers. No drama.<br />Just a shield that stays up.</p>
          <Link href="/join" className="btn btn-primary btn-sm">Join Aegis</Link>
        </div>
      </div>
      <div className="footer-bar">
        <span>© 2027 Aegis VPN — concept demo. Not a real service yet.</span>
        <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2l2.4 6.2L21 9l-5 4.4 1.6 6.6L12 16.5 6.4 20 8 13.4 3 9l6.6-.8L12 2Z" fill="currentColor" /></svg>
          Crafted by SamaXon Digital Solutions
        </a>
      </div>
    </footer>
  );
}
