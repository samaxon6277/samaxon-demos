'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, ReactNode } from 'react';
import Lenis from 'lenis';

export const PAGES = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Courses & Batches' },
  { href: '/faculty', label: 'Faculty' },
  { href: '/results', label: 'Results' },
  { href: '/fees', label: 'Fees & Scholarships' },
  { href: '/admission', label: 'Admission / Free Demo' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export function useLock(open: boolean) {
  useEffect(() => {
    if (!open) return;
    document.body.classList.add('locked');
    const lenis = (window as any).__lenis;
    lenis?.stop();
    return () => { document.body.classList.remove('locked'); lenis?.start(); };
  }, [open ]);
}

export function Loader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      p = Math.min(92, p + Math.random() * 16 + 6);
      setPct(Math.floor(p));
    }, 130);
    const finish = () => {
      clearInterval(iv);
      setPct(100);
      setTimeout(() => setDone(true), 420);
    };
    if (document.readyState === 'complete') setTimeout(finish, 650);
    else { window.addEventListener('load', finish); setTimeout(finish, 2600); }
    return () => { clearInterval(iv); window.removeEventListener('load', finish); };
  }, []);
  return (
    <div className={`loader${done ? ' done' : ''}`} aria-hidden={done}>
      <div className="loader-steps"><i /><i /><i /><i /></div>
      <div className="loader-name">Aarohan <b>Classes</b></div>
      <div className="loader-bar"><i style={{ width: `${pct}%` }} /></div>
      <div className="loader-pct">SEEDHIYAN TAIYAR HO RAHI HAIN · {pct}%</div>
    </div>
  );
}

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    (window as any).__lenis = lenis;
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);
  return null;
}

export const I = {
  steps: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 20h5v-4h4v-4h4V8h5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/><circle cx="20" cy="4.5" r="1.8" fill="#FBBF24"/></svg>),
  book: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6c-2-1.6-4.8-2-8-2v14c3.2 0 6 .4 8 2 2-1.6 4.8-2 8-2V4c-3.2 0-6 .4-8 2Z"/><path d="M12 6v14"/></svg>),
  atom: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="1.8" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></svg>),
  flask: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3h4M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7.5 15h9"/></svg>),
  sigma: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 4H7l6 8-6 8h11"/></svg>),
  target: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>),
  clock: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>),
  check: (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5EEAD4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12.5 5 5L20 6.5"/></svg>),
  arrow: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-7 7 7-7 7"/></svg>),
  chev: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 9 7 7 7-7"/></svg>),
  close: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>),
  phone: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>),
  pin: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>),
  mail: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>),
  trophy: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4M12 14v3m-4 4h8m-8 0 1-4h6l1 4"/></svg>),
  users: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 20a6.2 6.2 0 0 1 12.4 0M16 5.2a3.4 3.4 0 0 1 0 5.9M17.8 14.4A6.2 6.2 0 0 1 21.2 20"/></svg>),
  spark: (<svg width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2Z"/></svg>),
};

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  useLock(open);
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
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}${hidden && !open ? ' hidden' : ''}`}>
        <div className="nav-in">
          <Link href="/" className="logo" aria-label="Aarohan Classes home">
            <span className="logo-mark">{I.steps}</span>
            <span className="logo-txt"><b>Aarohan Classes</b><span>JEE · NEET · Boards</span></span>
          </Link>
          <nav className="nav-links" aria-label="Main">
            {PAGES.slice(1, 7).map(p => (
              <Link key={p.href} href={p.href} className={path === p.href ? 'active' : ''}>{p.label.replace(' & Batches', '').replace(' / Free Demo', '')}</Link>
            ))}
          </nav>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <Link href="/admission" className="btn btn-amber nav-cta">Free Demo Class</Link>
            <button className="menu-btn" onClick={() => setOpen(true)} aria-label="Menu kholo">
              MENU <span className="bars"><i /><i /><i /></span>
            </button>
          </div>
        </div>
      </header>
      <div className={`drawer-scrim${open ? ' open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`drawer${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <span>MENU — AAROHAN CLASSES</span>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Menu band karo">{I.close}</button>
        </div>
        <nav>
          {PAGES.map((p, i) => (
            <Link key={p.href} href={p.href} className={`dlink${path === p.href ? ' active' : ''}`}>
              <small>{String(i + 1).padStart(2, '0')}</small>{p.label}
            </Link>
          ))}
        </nav>
        <div className="drawer-foot">
          <Link href="/admission" className="btn btn-primary" style={{ width: '100%' }}>Free Demo Class Book Karo {I.arrow}</Link>
          <span className="demo-tag" style={{ justifyContent: 'center' }}>Demo website — saari jaankari sample hai</span>
        </div>
      </aside>
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="foot-in">
        <div className="foot-grid">
          <div>
            <Link href="/" className="logo" style={{ marginBottom: 16 }}>
              <span className="logo-mark">{I.steps}</span>
              <span className="logo-txt"><b style={{ color: '#fff' }}>Aarohan Classes</b><span>JEE · NEET · Boards</span></span>
            </Link>
            <p style={{ lineHeight: 1.7, fontSize: 15, maxWidth: 320 }}>
              Har seedhi, manzil ke kareeb. Chhote batches, roz practice aur har student par personal dhyaan — yahi Aarohan ka tareeka hai.
            </p>
            <p style={{ marginTop: 14 }}><span className="demo-tag">Demo website — sample jaankari</span></p>
          </div>
          <div>
            <h4>Courses</h4>
            <Link href="/courses">JEE (Main + Advanced)</Link>
            <Link href="/courses">NEET-UG</Link>
            <Link href="/courses">Boards Class 10 &amp; 12</Link>
            <Link href="/courses">Foundation Class 8–10</Link>
          </div>
          <div>
            <h4>Institute</h4>
            <Link href="/faculty">Faculty</Link>
            <Link href="/results">Results (Demo Sample)</Link>
            <Link href="/fees">Fees &amp; Scholarships</Link>
            <Link href="/gallery">Gallery</Link>
          </div>
          <div>
            <h4>Sampark</h4>
            <Link href="/admission">Admission / Free Demo</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">Contact</Link>
            <a href="tel:+910000000000">+91 00000 00000 (Demo)</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2027 Aarohan Classes — Demo website. Naam, fees aur results sample hain.</span>
          <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">
            {I.spark} Crafted by SamaXon Digital Solutions
          </a>
        </div>
      </div>
    </footer>
  );
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function PageHero({ crumb, title, sub }: { crumb: string; title: ReactNode; sub: string }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <div className="crumbs"><Link href="/">Home</Link><span>/</span><span style={{ color: 'var(--indigo)' }}>{crumb}</span></div>
        <h1>{title}</h1>
        <p>{sub}</p>
        <p style={{ marginTop: 18 }}><span className="demo-tag">Demo sample — asal jaankari institute se confirm karein</span></p>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="section" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <Reveal>
          <div className="cta-band">
            <span className="eyebrow" style={{ color: '#FCD34D' }}>Pehli seedhi muft hai</span>
            <h2>Ek free demo class me<br />khud dekh lo farq.</h2>
            <p>Koi fees nahi, koi zabardasti nahi. Class attend karo, teachers se milo, phir faisla karo. (Demo website — booking sample hai.)</p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
              <Link href="/admission" className="btn btn-amber">Free Demo Book Karo {I.arrow}</Link>
              <Link href="/courses" className="btn btn-ghost">Courses Dekho</Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Select({ label, value, onChange, options, placeholder, error }: {
  label: string; value: string; onChange: (v: string) => void; options: string[]; placeholder: string; error?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', on);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', on); document.removeEventListener('keydown', esc); };
  }, []);
  return (
    <div className="field" ref={ref}>
      <label>{label}</label>
      <div className="select">
        <button type="button" className={`select-btn${open ? ' open' : ''}${value ? '' : ' placeholder'}`} onClick={() => setOpen(o => !o)} aria-haspopup="listbox" aria-expanded={open}>
          <span>{value || placeholder}</span>{I.chev}
        </button>
        <div className={`select-list${open ? ' open' : ''}`} role="listbox">
          {options.map(o => (
            <button type="button" key={o} role="option" aria-selected={o === value} className={o === value ? 'sel' : ''}
              onClick={() => { onChange(o); setOpen(false); }}>
              <span>{o}</span>{o === value && I.check}
            </button>
          ))}
        </div>
      </div>
      {error && <div className="err">{error}</div>}
    </div>
  );
}

export function Toast({ msg }: { msg: string }) {
  return <div className={`toast${msg ? ' show' : ''}`} role="status">{msg}</div>;
}
