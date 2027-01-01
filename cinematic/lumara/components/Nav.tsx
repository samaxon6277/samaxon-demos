'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
const LINKS=[['Home','/'],['Material','/material'],['Technology','/technology'],['Applications','/applications'],['Sustainability','/sustainability'],['Contact','/contact']];
export function LogoMark(){return(<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="10" fill="none" stroke="#0e7c86" strokeWidth="4"/><circle cx="24" cy="24" r="4.5" fill="#e9b44c"/><path d="M24 3v8M24 37v8M3 24h8M37 24h8M9 9l6 6M33 33l6 6M39 9l-6 6M15 33l-6 6" stroke="#12a5a0" strokeWidth="3.4" strokeLinecap="round"/></svg>)}
export default function Nav(){
 const [open,setOpen]=useState(false);const [scrolled,setScrolled]=useState(false);const [hidden,setHidden]=useState(false);
 const lastY=useRef(0);const accum=useRef(0);const openRef=useRef(false);openRef.current=open;
 useEffect(()=>{
  lastY.current=scrollY;
  const f=()=>{
   const y=scrollY;setScrolled(y>40);
   const dy=y-lastY.current;lastY.current=y;
   if(openRef.current||y<140){setHidden(false);accum.current=0;return;}
   // accumulate in one direction so tiny jitter never flips the bar (zero jhatka)
   accum.current=(Math.sign(dy)===Math.sign(accum.current))?accum.current+dy:dy;
   if(accum.current>26)setHidden(true);
   else if(accum.current<-14)setHidden(false);
  };
  f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f);
 },[]);
 useEffect(()=>{document.body.classList.toggle('lock',open);if(open)setHidden(false);
  const k=(e:KeyboardEvent)=>e.key==='Escape'&&setOpen(false);addEventListener('keydown',k);
  return()=>{document.body.classList.remove('lock');removeEventListener('keydown',k)}},[open]);
 return(<>
  <header className={`nav${scrolled?' scrolled':''}${hidden&&!open?' hidden':''}`} onFocus={()=>setHidden(false)}>
   <Link className="logo" href="/" aria-label="Lumara home"><LogoMark/>LUMARA</Link>
   <nav className="nav-links" aria-label="Primary">{LINKS.slice(1,5).map(([l,h])=><Link key={h} href={h}>{l}</Link>)}</nav>
   <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={()=>setOpen(true)}>MENU<span className="burger"><i/><i/><i/></span></button>
  </header>
  <div className={`drawer-wrap${open?' open':''}`} aria-hidden={!open}>
   <div className="scrim" onClick={()=>setOpen(false)}/>
   <aside className="drawer" aria-label="Site menu">
    <div className="drawer-head"><span className="logo"><LogoMark/>LUMARA</span>
     <button className="close-x" aria-label="Close menu" onClick={()=>setOpen(false)}><svg width="18" height="18" viewBox="0 0 18 18"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg></button></div>
    {LINKS.map(([l,h],i)=>(<Link key={h} href={h} className="drawer-link" style={{transitionDelay:open?`${0.08*i+0.1}s`:'0s'}} onClick={()=>setOpen(false)}><span className="num">0{i+1}</span><span className="lbl">{l}</span></Link>))}
    <div className="drawer-foot">Innovative material for a sustainable future.<br/><span className="demo-tag">Concept demo</span></div>
   </aside>
  </div>
 </>);
}
