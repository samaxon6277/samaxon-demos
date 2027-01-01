'use client';
import {useEffect,useRef} from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Configurator from '@/components/Configurator';
import {COLLECTIONS,inr} from '@/lib/data';
import HeroVideo from '@/components/HeroVideo';
const NOTES=[
 {name:'Mulberry Silk',note:'Liquid drape · 19 momme · soft sheen',grad:'linear-gradient(135deg,#7c3aed,#2e1065)'},
 {name:'Royal Brocade',note:'Raised gold motifs woven into cloth',grad:'repeating-linear-gradient(45deg,#92400e 0 10px,#451a03 10px 20px)'},
 {name:'Cotton Velvet',note:'Deep pile · drinks light, glows violet',grad:'linear-gradient(135deg,#3b0764,#12061f)'},
 {name:'Duchess Satin',note:'Sculptural firmness, architectural fall',grad:'linear-gradient(120deg,#efe6d8,#b8862f)'},
];
export default function Home(){
 const wrap=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const ctx=gsap.context(()=>{
   gsap.utils.toArray<HTMLElement>('.reveal').forEach((el,i)=>{
    gsap.fromTo(el,{opacity:0,y:44},{opacity:1,y:0,duration:1.15,ease:'expo.out',delay:(i%3)*0.07,
      scrollTrigger:{trigger:el,start:'top 88%'}});
   });
   // counters count up once when they arrive — nothing is scroll-scrubbed
   [{el:'#c2',to:10},{el:'#c3',to:48}].forEach(({el,to})=>{
    const o={v:0};
    gsap.to(o,{v:to,duration:1.8,ease:'power3.out',
      scrollTrigger:{trigger:el,start:'top 92%',once:true},
      onUpdate:()=>{const n=document.querySelector(el);if(n)n.textContent=String(Math.round(o.v));}});
   });
  },wrap);
  return()=>ctx.revert();
 },[]);
 return <div ref={wrap}>
  {/* ===== FULL-SCREEN FILM HERO ===== */}
  <section className="hero" aria-label="Atelier Noir couture film">
   <HeroVideo label="Camera slowly orbiting a designer evening gown with gold embroidery"/>
   <div className="hero-copy" data-hero-fade>
    <p className="eyebrow hero-in" style={{animationDelay:'.15s'}}>Atelier Noir · Couture Film</p>
    <h1 className="hero-in" style={{animationDelay:'.3s'}}>Real cloth. Real light.<br/>One slow <em>orbit.</em></h1>
    <p className="hero-sub hero-in" style={{animationDelay:'.5s'}}>The camera circles a designer evening gown, gold embroidery catching the light fold by fold. Then design your own below.</p>
    <div className="ov-actions hero-in" style={{animationDelay:'.68s'}}>
      <a className="btn-primary" href="#studio">Enter the 3D Studio</a>
      <Link className="btn-ghost" href="/collections">View Collections</Link>
    </div>
   </div>
   <div className="scroll-hint">SCROLL<i/></div>
  </section>

  <div className="page-body">
  <section className="section notes-section">
   <div className="section-head reveal">
    <p className="eyebrow">Fabric Notes · The Light Journey</p>
    <h2>Cloth with a memory</h2>
    <p>Hand-finished folds, sheen that answers the light — every angle of the cloth checked honestly before cutting begins.</p>
    <div className="counters">
      <div><strong>8s</strong><span>Orbit film</span></div>
      <div><strong><span id="c2">0</span></strong><span>Colours live</span></div>
      <div><strong><span id="c3">0</span>h</strong><span>First fitting*</span></div>
    </div>
   </div>
   <div className="notes-grid">
    {NOTES.map(n=><div className="note-card reveal" key={n.name}>
      <div className="note-swatch" style={{background:n.grad}}/>
      <div><strong>{n.name}</strong><span>{n.note}</span></div></div>)}
   </div>
   <Link className="btn-ghost reveal" href="/fabrics" style={{marginTop:'1.6rem'}}>Explore all fabrics</Link>
  </section>
  <section className="section" id="studio">
   <div className="section-head reveal">
    <p className="eyebrow">Now In Your Hands</p>
    <h2>Drag it. Recolour it. Make it yours.</h2>
    <p>This is a real interactive 3D garment — not a video. Rotate a full 360°, switch gown, blazer or dress, change colour, fabric, pattern and accessories, and watch the estimate move live.</p>
   </div>
   <Configurator/>
  </section>
  <section className="section">
   <div className="section-head reveal">
    <p className="eyebrow">The Collection</p>
    <h2>Six signatures of the house</h2>
    <p>Tap any piece to load it straight into the 3D Studio with its colour and pattern already set. Demo prices, labelled as such.</p>
   </div>
   <div className="grid3">
    {COLLECTIONS.map(c=><article className="card reveal" key={c.name}>
      <div className="card-visual" style={{background:c.grad}}><span>{c.name}</span></div>
      <div className="card-body"><p>{c.note}. Made to measure, finished by hand.</p>
       <div className="card-meta"><strong>{inr(c.price)}*</strong>
        <Link className="card-link" href={`/studio?garment=${c.garment}&color=${c.color}&pattern=${c.pattern}`}>Open in 3D Studio →</Link></div>
      </div></article>)}
   </div>
   <p className="muted" style={{marginTop:'1.4rem',fontSize:'.88rem'}}>* Demo prices for illustration only.</p>
  </section>
  </div>
 </div>;
}
