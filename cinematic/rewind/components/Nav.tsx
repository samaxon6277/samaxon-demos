"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
const links = [["Film", "/"], ["Product", "/product"], ["Specs", "/specs"], ["Buy", "/buy"]] as const;
export default function Nav() {
  const [open, setOpen] = useState(false); const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0); const accum = useRef(0); const lastRun = useRef(0); const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    lastY.current = window.scrollY;
    const update = () => {
      lastRun.current = performance.now();
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 40);
      const dy = y - lastY.current;
      lastY.current = y;
      if (y < 90) { accum.current = 0; setHidden(false); return; }
      /* Change direction only once the movement is definite, so the navbar
         does not dance up and down on small jitters. */
      if ((dy > 0) !== (accum.current > 0)) accum.current = 0;
      accum.current += dy;
      if (accum.current > 10 && y > 160) { setHidden(true); accum.current = 0; }
      else if (accum.current < -8) { setHidden(false); accum.current = 0; }
    };
    /* Not dependent on rAF: even on a slow device or busy main thread, the
       navbar reacts to scrolling immediately. 32ms throttle plus trailing update. */
    const on = () => {
      const wait = 32 - (performance.now() - lastRun.current);
      if (wait <= 0) update();
      else if (!timer.current) timer.current = setTimeout(() => { timer.current = null; update(); }, wait);
    };
    update(); window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); if (timer.current) clearTimeout(timer.current); };
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return <>
    <header className={`nav ${scrolled ? "scrolled" : ""} ${hidden && !open ? "navHidden" : ""}`}>
      <Link href="/" className="logo" aria-label="Rewind home"><i />REWIND</Link>
      <nav className="navlinks">{links.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</nav>
      <button className="menuBtn" onClick={() => setOpen(true)} aria-label="Open menu">MENU<span><b /><b /><b /></span></button>
    </header>
    {open && <div className="mobileMenu" role="dialog" aria-modal="true" aria-label="Menu">
      <button className="closeBtn" onClick={() => setOpen(false)}>CLOSE ✕</button>
      <nav>{links.map(([t, h], i) => <Link key={h} href={h} onClick={() => setOpen(false)}><em>0{i + 1}</em>{t}</Link>)}</nav>
      <p className="eyebrow" style={{ color: "#ffb37a" }}>Unleash the beat</p>
    </div>}
  </>;
}
