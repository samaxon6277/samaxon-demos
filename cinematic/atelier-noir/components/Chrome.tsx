'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
const LINKS=[['/','Home Film'],['/studio','3D Studio'],['/fabrics','Fabrics'],['/collections','Collections'],['/quote','Get a Quote']];
export function Nav(){
 const path=usePathname(); const [open,setOpen]=useState(false); const [scrolled,setScrolled]=useState(false);
 const [hidden,setHidden]=useState(false); const lastY=useRef(0);
 /* Hide on scroll down, return on scroll up — smooth, with hysteresis so it never flickers. */
 useEffect(()=>{
  lastY.current=window.scrollY;
  const f=()=>{
   const y=window.scrollY;
   setScrolled(y>40);
   if(y<140) setHidden(false);
   else if(y>lastY.current+8) setHidden(true);
   else if(y<lastY.current-8) setHidden(false);
   lastY.current=y;
  };
  window.addEventListener('scroll',f,{passive:true});
  return()=>window.removeEventListener('scroll',f);
 },[]);
 useEffect(()=>{if(open)setHidden(false);},[open]);
 useEffect(()=>{document.body.style.overflow=open?'hidden':'';return()=>{document.body.style.overflow='';};},[open]);
 useEffect(()=>setOpen(false),[path]);
 return <>
  <header className={'nav'+(scrolled?' scrolled':'')+(hidden&&!open?' nav-hidden':'')}>
   <Link href="/" className="brand"><span className="brand-mark">AN</span>
     <span>ATELIER<em>NOIR</em></span></Link>
   <nav className="nav-links">{LINKS.map(([h,l])=><Link key={h} href={h} className={path===h?'on':''}>{l}</Link>)}</nav>
   <button type="button" className="menu-btn" onClick={()=>setOpen(true)} aria-label="Open menu">
     <span className="burger"><i/><i/><i/></span>MENU</button>
  </header>
  <div className={'drawer-wrap'+(open?' open':'')} aria-hidden={!open}>
   <button type="button" className="drawer-scrim" aria-label="Close menu" onClick={()=>setOpen(false)}/>
   <aside className="drawer">
    <div className="drawer-head"><span>ATELIER NOIR</span>
      <button type="button" className="drawer-close" onClick={()=>setOpen(false)} aria-label="Close menu">
       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 5l14 14M19 5L5 19"/></svg>
      </button></div>
    <nav>{LINKS.map(([h,l],i)=><Link key={h} href={h} className={path===h?'on':''}>
      <small>0{i+1}</small><span>{l}</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
    </Link>)}</nav>
    <p className="drawer-note">Couture, configured live in 3D.<br/>Demo experience by SamaXon.</p>
   </aside>
  </div>
 </>;
}
export function Footer(){
 return <footer className="footer">
  <div className="footer-grid">
   <div><p className="footer-brand">ATELIER <em>NOIR</em></p>
    <p className="muted">A cinematic 3D couture house. Garments float, turn and change colour at your touch — before a single stitch is cut.</p></div>
   <div><h4>Explore</h4>{LINKS.map(([h,l])=><Link key={h} href={h}>{l}</Link>)}</div>
   <div><h4>Atelier</h4><p className="muted">Demo prices shown for illustration.<br/>Made-to-measure fittings by appointment.<br/>hello@atelier-noir.example</p></div>
  </div>
  <div className="footer-bottom">
   <span>© 2027 Atelier Noir — demo concept</span>
   <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">
     Crafted by <strong>SamaXon Digital Solutions</strong>
     <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M9 7h8v8"/></svg></a>
  </div>
 </footer>;
}
