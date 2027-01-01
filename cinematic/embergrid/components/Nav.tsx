"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { lockScroll } from "@/lib/film";

const LINKS = [
  { href: "/", num: "01", label: "Home", sub: "The studio film" },
  { href: "/work", num: "02", label: "Work", sub: "Homes & buildings" },
  { href: "/studio", num: "03", label: "Studio", sub: "Who we are" },
  { href: "/services", num: "04", label: "Services", sub: "What we design" },
  { href: "/contact", num: "05", label: "Contact", sub: "Start a project" },
];

// Arch-and-sun mark: a doorway arch with the evening sun inside it.
export function ArchMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M7 36V19a13 13 0 0 1 26 0v17" fill="none" stroke="#ff6a1a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M14 36V21a6 6 0 0 1 12 0v15" fill="none" stroke="#ffb347" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="20" cy="24" r="2.8" fill="#ff6a1a" />
      <path d="M3 36h34" stroke="#ffb347" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    setOpen(false);
    setHidden(false);
    lastY.current = 0;
  }, [pathname]);

  // Hide on scroll down, bring back on scroll up. Always visible near
  // the top and while the menu drawer is open.
  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        ticking.current = false;
        const y = window.scrollY;
        const delta = y - lastY.current;
        if (y < 90 || open) setHidden(false);
        else if (delta > 6) setHidden(true);
        else if (delta < -6) setHidden(false);
        if (Math.abs(delta) > 6 || y < 90) lastY.current = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open ]);

  useEffect(() => {
    lockScroll(open);
    if (open) setHidden(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open ]);

  return (
    <>
      <header className={`nav${hidden && !open ? " nav-hidden" : ""}`}>
        <Link href="/" className="brand" aria-label="EmberGrid Architecture and Design Studio — home">
          <ArchMark />
          <span>
            EMBERGRID
            <small>ARCHITECTURE &amp; DESIGN STUDIO</small>
          </span>
        </Link>
        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span>{open ? "CLOSE" : "MENU"}</span>
          <span className={`burger${open ? " open" : ""}`} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      </header>

      <div className={`drawer${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="drawer-scrim" onClick={() => setOpen(false)} />
        <nav className="drawer-panel" aria-label="Main menu">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`drawer-link${pathname === l.href ? " active" : ""}`}
              tabIndex={open ? 0 : -1}
            >
              <span className="num">{l.num}</span>
              <span className="lbl">{l.label}</span>
              <span className="sub">{l.sub}</span>
            </Link>
          ))}
          <div className="drawer-foot">
            EmberGrid is a <b>demo architecture studio</b> — every project and
            number on this site is sample content, built to show the craft.
          </div>
        </nav>
      </div>
    </>
  );
}
