"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { n: "01", href: "/", label: "The Film", sub: "1957 → 2049" },
  { n: "02", href: "/data", label: "Data", sub: "Orbit census" },
  { n: "03", href: "/solutions", label: "Solutions", sub: "Clean-up tech" },
  { n: "04", href: "/join", label: "Join", sub: "Take action" },
];

export function OrbitMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="8.5" stroke="#f4f4f2" strokeWidth="1.6" />
      <ellipse cx="24" cy="24" rx="21" ry="8" stroke="#ff2a1e" strokeWidth="1.6" transform="rotate(-24 24 24)" />
      <circle cx="41.5" cy="15.5" r="2.6" fill="#ff2a1e" />
      <circle cx="24" cy="24" r="1.8" fill="#f4f4f2" />
    </svg>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY.current;
        if (y < 90) setHidden(false);
        else if (delta > 6) setHidden(true);       // scrolling down: slide away
        else if (delta < -6) setHidden(false);     // scrolling up: come back
        if (Math.abs(delta) > 6) lastY.current = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <>
      <header className={`nav${hidden && !open ? " nav-hidden" : ""}`}>
        <Link href="/" className="brand" aria-label="OrbitWatch home">
          <OrbitMark />
          <span>ORBITWATCH<small>SPACE DEBRIS OBSERVATORY</small></span>
        </Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? "CLOSE" : "MENU"}
          <span className={`burger${open ? " open" : ""}`} aria-hidden="true"><i /><i /><i /></span>
        </button>
      </header>
      <div className={`drawer${open ? " open" : ""}`} onClick={() => setOpen(false)} aria-hidden={!open}>
        <nav className="drawer-panel" onClick={(e) => e.stopPropagation()} aria-label="Main menu">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="drawer-link">
              <span className="num">{l.n}</span>
              <span className="lbl">{l.label}</span>
              <span className="sub">{l.sub}</span>
            </Link>
          ))}
          <div className="drawer-foot">
            Tracking the sky since <b>1957</b><br />
            Environmental harm can be stopped
          </div>
        </nav>
      </div>
    </>
  );
}
