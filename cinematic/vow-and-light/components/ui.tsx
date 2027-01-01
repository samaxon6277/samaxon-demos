"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const NAV = [
  ["01", "Home", "/"], ["02", "Portfolio", "/portfolio"], ["03", "Stories", "/stories"],
  ["04", "Packages", "/packages"], ["05", "About", "/about"], ["06", "Reviews", "/reviews"],
  ["07", "FAQ", "/faq"], ["08", "Date Enquiry", "/contact"],
] as const;

export function useLock(open: boolean) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") window.dispatchEvent(new CustomEvent("vl-close")); };
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", esc); };
  }, [open ]);
}

export function Chrome({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const path = usePathname();
  useLock(menu);
  useEffect(() => { setMenu(false); }, [path]);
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
    const close = () => setMenu(false);
    window.addEventListener("vl-close", close);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("vl-close", close); };
  }, []);
  return (
    <>
      <div className="loader" aria-hidden><div className="loader-in"><span className="loader-ring" /><p>VOW <i>&amp;</i> LIGHT</p><small>Wedding Photography Studio</small><div className="loader-line"><b /></div></div></div>
      <header className={`topbar ${scrolled ? "solid" : ""}${hidden && !menu ? " topbar-hidden" : ""}`}>
        <Link href="/" className="brand" aria-label="Vow and Light home">
          <svg viewBox="0 0 48 48" aria-hidden><circle cx="19" cy="27" r="12" fill="none" stroke="#c9a24b" strokeWidth="3" /><circle cx="31" cy="27" r="12" fill="none" stroke="#6e1423" strokeWidth="3" /><path d="M24 4l5 8-5 6-5-6z" fill="#e8c877" /></svg>
          <span>VOW <i>&amp;</i> LIGHT<small>Wedding Photography</small></span>
        </Link>
        <nav className="topnav" aria-label="Primary">
          {NAV.slice(1, 5).map(([n, label, href]) => <Link key={href} href={href} className={path === href ? "on" : ""}>{label}</Link>)}
        </nav>
        <div className="top-actions">
          <Link href="/contact" className="btn btn-gold btn-sm">Check Your Date</Link>
          <button className="menu-btn" onClick={() => setMenu(true)} aria-label="Open menu">
            <span className="burger"><b /><b /><b /></span> MENU
          </button>
        </div>
      </header>

      <div className={`drawer-wrap ${menu ? "open" : ""}`} aria-hidden={!menu}>
        <button className="drawer-bg" aria-label="Close menu" onClick={() => setMenu(false)} />
        <aside className="drawer">
          <div className="drawer-head">
            <span>VOW <i>&amp;</i> LIGHT</span>
            <button className="icon-btn" onClick={() => setMenu(false)} aria-label="Close menu">
              <svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
          <nav className="drawer-nav">
            {NAV.map(([n, label, href]) => (
              <Link key={href} href={href} className={path === href ? "on" : ""} onClick={() => setMenu(false)}>
                <small>{n}</small><span>{label}</span>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </Link>
            ))}
          </nav>
          <p className="drawer-note">Demo studio website — packages, reviews and numbers are sample content, clearly labelled.</p>
          <Link href="/contact" className="btn btn-maroon" onClick={() => setMenu(false)}>Enquire for Your Date</Link>
        </aside>
      </div>

      <main>{children}</main>
      <footer className="footer">
        <div className="wrap foot-grid">
          <div>
            <p className="foot-brand">VOW <i>&amp;</i> LIGHT</p>
            <p className="muted">Wedding photography studio — demo website. Shaadi ki roshni, waade ki kahani.</p>
          </div>
          <div><h4>Explore</h4>{NAV.slice(1, 5).map(([, l, h]) => <Link key={h} href={h}>{l}</Link>)}</div>
          <div><h4>Studio</h4>{NAV.slice(5).map(([, l, h]) => <Link key={h} href={h}>{l}</Link>)}</div>
          <div>
            <h4>Begin</h4>
            <p className="muted">Apni date pehle check karein — popular muhurat dates jaldi book hoti hain.</p>
            <Link href="/contact" className="btn btn-gold btn-sm">Date Enquiry</Link>
          </div>
        </div>
        <div className="wrap foot-base">
          <span>© 2027 Vow &amp; Light — demo content, sample prices &amp; reviews.</span>
          <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden><path d="M12 2l2.4 6.2L21 9l-5 4.4 1.6 6.6L12 16.5 6.4 20 8 13.4 3 9l6.6-.8z" fill="currentColor" /></svg>
            Crafted by SamaXon Digital Solutions
          </a>
        </div>
      </footer>
    </>
  );
}

/* ---------- AI wedding photo frames ---------- */
export type Work = { id: number; title: string; cat: string; city: string; hue: number; note: string };
export const WORKS: Work[] = [
  { id: 1, title: "Golden Hour Vows", cat: "Wedding", city: "Udaipur", hue: 24, note: "Mandap ke neeche shaam ki aakhri roshni — bina pose, sirf pal." },
  { id: 2, title: "Haldi ki Subah", cat: "Haldi", city: "Jaipur", hue: 46, note: "Genda phool, hasi aur peeli roshni ka tyohar." },
  { id: 3, title: "Do Anguthiyan", cat: "Wedding", city: "Delhi", hue: 350, note: "Ring ceremony ka woh pal jab waqt ruk gaya." },
  { id: 4, title: "Palace Pre-Wedding", cat: "Pre-Wedding", city: "Lucknow", hue: 18, note: "Purani haveli ki seedhiyon par ek shaam." },
  { id: 5, title: "Reception Lights", cat: "Reception", city: "Mumbai", hue: 330, note: "Chandeliers ke neeche pehla dance." },
  { id: 6, title: "Bride Portrait", cat: "Portrait", city: "Indore", hue: 8, note: "Laal joda, sunehri kinari, aur khamosh muskurahat." },
  { id: 7, title: "Baraat Beats", cat: "Wedding", city: "Agra", hue: 36, note: "Dhol ki thaap par naachte dost aur roshni." },
  { id: 8, title: "Mehndi Hands", cat: "Haldi", city: "Bhopal", hue: 90, note: "Mehndi ke rang me chhupa naam." },
  { id: 9, title: "Lake Side Promise", cat: "Pre-Wedding", city: "Udaipur", hue: 200, note: "Jheel kinare suraj doobne se pehle ka waada." },
  { id: 10, title: "Vidaai Tears", cat: "Wedding", city: "Kanpur", hue: 280, note: "Sabse mushkil, sabse sachcha pal — izzat ke saath." },
  { id: 11, title: "Groom Portrait", cat: "Portrait", city: "Delhi", hue: 210, note: "Sherwani, safa aur intezaar ki shaan." },
  { id: 12, title: "Sangeet Night", cat: "Reception", city: "Jaipur", hue: 300, note: "Stage lights aur parivaar ka jashn." },
];
export const CATS = ["All", "Wedding", "Pre-Wedding", "Haldi", "Reception", "Portrait"];

/* AI-generated wedding photographs (demo portfolio) — no code-drawn portraits */
const WORK_IMG: Record<string, string> = {
  Wedding: "/wedding-hero.webp", Haldi: "/wedding-haldi.webp",
  "Pre-Wedding": "/wedding-reception.webp", Reception: "/wedding-reception.webp",
  Portrait: "/wedding-bride.webp", Story: "/wedding-hero.webp",
};
const WORK_POS = ["50% 30%", "50% 18%", "38% 42%", "62% 30%", "50% 55%", "50% 22%"];
export function ArtFrame({ work, tall }: { work: Work; tall?: boolean }) {
  const src = WORK_IMG[work.cat] ?? "/wedding-hero.webp";
  return (
    <img src={src} alt={`${work.title} — ${work.cat} wedding photograph, ${work.city}`}
      className={`art art-photo${tall ? " tall" : ""}`} loading="lazy"
      style={{ objectPosition: WORK_POS[work.id % WORK_POS.length] }} />
  );
}

export function PageHero({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub: string }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lead">{sub}</p>
      </div>
      <div className="hero-arch" aria-hidden />
    </section>
  );
}

export function CustomSelect({ label, value, options, onChange, error }: {
  label: string; value: string; options: string[]; onChange: (v: string) => void; error?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", on);
    return () => document.removeEventListener("mousedown", on);
  }, []);
  return (
    <div className="field" ref={ref}>
      <label>{label}</label>
      <button type="button" className={`select-btn ${open ? "open" : ""} ${error ? "err" : ""}`} onClick={() => setOpen(o => !o)} aria-haspopup="listbox" aria-expanded={open}>
        <span className={value ? "" : "ph"}>{value || "Chunein…"}</span>
        <svg viewBox="0 0 24 24" aria-hidden><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      {open && (
        <ul className="select-list" role="listbox">
          {options.map(o => (
            <li key={o}><button type="button" className={o === value ? "on" : ""} onClick={() => { onChange(o); setOpen(false); }}>{o}</button></li>
          ))}
        </ul>
      )}
      {error && <small className="field-err">{error}</small>}
    </div>
  );
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }), { threshold: 0.14 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
