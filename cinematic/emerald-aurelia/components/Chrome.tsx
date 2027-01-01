'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon, icons } from './ui';

const NAV = [
  { href:'/', label:'Home', sub:'The film' },
  { href:'/rooms', label:'Rooms & Suites', sub:'Stay' },
  { href:'/dining', label:'Dining', sub:'Taste' },
  { href:'/experiences', label:'Experiences', sub:'Days & nights' },
  { href:'/gallery', label:'Gallery', sub:'Moments' },
  { href:'/offers', label:'Offers', sub:'Demo offers' },
  { href:'/reserve', label:'Contact & Reserve', sub:'Book a stay' },
];

export function Logo(){
  return (
    <Link href="/" className="logo" aria-label="Emerald Aurelia home">
      <svg width="38" height="38" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 4 L42 20 L24 44 L6 20 Z" fill="none" stroke="#c6a15b" strokeWidth="2"/>
        <path d="M6 20 H42 M24 4 L16 20 L24 44 L32 20 Z" fill="none" stroke="#12805f" strokeWidth="1.6"/>
        <circle cx="24" cy="20" r="3" fill="#c6a15b"/>
      </svg>
      <span className="logo-text"><strong>EMERALD</strong><em>AURELIA</em></span>
    </Link>
  );
}

export function Header(){
  const [open,setOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const [hidden,setHidden]=useState(false);
  const path=usePathname();
  useEffect(()=>{ setOpen(false); },[path]);
  useEffect(()=>{
    let lastY=window.scrollY, ticking=false;
    const update=()=>{
      const y=window.scrollY, dy=y-lastY;
      setScrolled(y>40);
      // hide on scroll down, return on scroll up — small dead-zone = zero jhatka
      if(y<120) setHidden(false);
      else if(dy>7) setHidden(true);
      else if(dy<-5) setHidden(false);
      if(Math.abs(dy)>2) lastY=y;
      ticking=false;
    };
    const on=()=>{ if(!ticking){ ticking=true; requestAnimationFrame(update); } };
    update(); window.addEventListener('scroll',on,{passive:true});
    return ()=>window.removeEventListener('scroll',on);
  },[]);
  useEffect(()=>{ if(open) setHidden(false); },[open]);
  useEffect(()=>{
    document.body.style.overflow = open ? 'hidden' : '';
    return ()=>{ document.body.style.overflow=''; };
  },[open]);
  return (
    <>
      <header className={`header ${scrolled?'scrolled':''} ${hidden&&!open?'nav-hidden':''}`}>
        <Logo/>
        <nav className="header-links" aria-label="Primary">
          {NAV.slice(1,6).map(n=>(
            <Link key={n.href} href={n.href} className={path===n.href?'active':''}>{n.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link href="/reserve" className="btn btn-gold btn-sm">Reserve</Link>
          <button className="menu-btn" onClick={()=>setOpen(true)} aria-label="Open menu">
            <span className="menu-lines"><i/><i/><i/></span> MENU
          </button>
        </div>
      </header>
      <div className={`drawer-backdrop ${open?'show':''}`} onClick={()=>setOpen(false)} aria-hidden={!open}/>
      <aside className={`drawer ${open?'show':''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <Logo/>
          <button className="icon-btn" onClick={()=>setOpen(false)} aria-label="Close menu"><Icon d={icons.x}/></button>
        </div>
        <nav className="drawer-nav" aria-label="Menu">
          {NAV.map((n,i)=>(
            <Link key={n.href} href={n.href} className={path===n.href?'active':''} style={{transitionDelay: open? `${80+i*55}ms`:'0ms'}}>
              <span className="drawer-num">{String(i+1).padStart(2,'0')}</span>
              <span className="drawer-label">{n.label}<small>{n.sub}</small></span>
              <Icon d={icons.arrow} size={18}/>
            </Link>
          ))}
        </nav>
        <div className="drawer-foot">
          <p>Demo resort concept · Prices &amp; offers are demo values</p>
          <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">Crafted by SamaXon Digital Solutions</a>
        </div>
      </aside>
    </>
  );
}

export function Footer(){
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Logo/>
          <p className="footer-note">A luxury resort concept film — ivory, emerald and gold. Every price, rating and testimonial on this demo is a labelled demo value.</p>
        </div>
        <div>
          <h4>Explore</h4>
          {NAV.slice(1).map(n=><Link key={n.href} href={n.href}>{n.label}</Link>)}
        </div>
        <div>
          <h4>Visit (Demo)</h4>
          <p><Icon d={icons.pin} size={16}/> Aurelia Gardens Road, Demo City</p>
          <p><Icon d={icons.phone} size={16}/> +91 00000 00000 (demo)</p>
          <p><Icon d={icons.mail} size={16}/> stay@emerald-aurelia.demo</p>
          <p><Icon d={icons.clock} size={16}/> Front desk · 24 hours</p>
        </div>
        <div>
          <h4>Reserve</h4>
          <p>Check dates, guests and a live price estimate in under a minute.</p>
          <Link href="/reserve" className="btn btn-gold">Check Availability <Icon d={icons.arrow} size={16}/></Link>
        </div>
      </div>
      <div className="footer-base">
        <span>© 2027 Emerald Aurelia · Demo website</span>
        <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">
          <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 L42 20 L24 44 L6 20 Z" fill="none" stroke="currentColor" strokeWidth="3"/></svg>
          Crafted by SamaXon Digital Solutions
        </a>
      </div>
    </footer>
  );
}

export function PageHero({kicker,title,sub}:{kicker:string;title:string;sub:string}){
  return (
    <section className="page-hero">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <p className="page-hero-sub">{sub}</p>
      <div className="hero-rule"><span/></div>
    </section>
  );
}
