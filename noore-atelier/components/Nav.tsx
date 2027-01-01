'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const LINKS = [
  ['01', 'Home', '/'],
  ['02', 'Collection', '/collection'],
  ['03', 'Kahani', '/kahani'],
  ['04', 'Notes', '/notes'],
  ['05', 'Contact', '/contact'],
] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      setHidden(y > 320 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`nav${hidden && !open ? ' hidden' : ''}${solid ? ' solid' : ''}`}>
        <Link href="/" className="logo">NOORÉ<small>ATELIER</small></Link>
        <nav className="navlinks">
          {LINKS.slice(1).map(([, label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <button className="burger" onClick={() => setOpen(true)} aria-label="Menu kholo"><i />Menu</button>
      </header>
      <div className={`drawer${open ? ' open' : ''}`} aria-hidden={!open}>
        <button className="close" onClick={() => setOpen(false)}>Band karo ✕</button>
        {LINKS.map(([n, label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}><span>{n}</span>{label}</Link>
        ))}
      </div>
    </>
  );
}
