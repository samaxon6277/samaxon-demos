'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Configurator from '@/components/Configurator';
import {COLLECTIONS,inr} from '@/lib/data';
import GownFilm from '@/components/GownFilm';
const NOTES=[
 {name:'Mulberry Silk',note:'Liquid drape · 19 momme · soft sheen',grad:'linear-gradient(135deg,#7c3aed,#2e1065)'},
 {name:'Royal Brocade',note:'Raised gold motifs woven into cloth',grad:'repeating-linear-gradient(45deg,#92400e 0 10px,#451a03 10px 20px)'},
 {name:'Cotton Velvet',note:'Deep pile · drinks light, glows violet',grad:'linear-gradient(135deg,#3b0764,#12061f)'},
 {name:'Duchess Satin',note:'Sculptural firmness, architectural fall',grad:'linear-gradient(120deg,#efe6d8,#b8862f)'},
];
export default function Home(){
 const film=useRef(0);
 const wrap=useRef<HTMLDivElement>(null);
 const [load,setLoad]=useState(0);
 const [done,setDone]=useState(false);
 useEffect(()=>{
  let v=0;const iv=setInterval(()=>{v+=Math.random()*16+8;if(v>=100){v=100;clearInterval(iv);setTimeout(()=>setDone(true),350);}setLoad(Math.floor(v));},130);
  return()=>clearInterval(iv);
 },[]);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const ctx=gsap.context(()=>{
   const tl=gsap.timeline({scrollTrigger:{trigger:wrap.current,start:'top top',end:'bottom bottom',scrub:0.6,
     onUpdate:self=>{film.current=self.progress;
       const bar=document.querySelector('.film-progress i') as HTMLElement|null;
       if(bar)bar.style.width=(self.progress*100)+'%';}}});
   tl.to('.ov-hero',{opacity:0,y:-60,duration:0.16,ease:'power2.in'},0.1)
     .fromTo('.ov-orbit',{opacity:0,y:50},{opacity:1,y:0,duration:0.14,ease:'power2.out'},0.24)
     .to('.ov-orbit',{opacity:0,y:-50,duration:0.12,ease:'power2.in'},0.5)
     .fromTo('.ov-notes',{opacity:0,x:70},{opacity:1,x:0,duration:0.16,ease:'power2.out'},0.64)
     .fromTo('.note-card',{opacity:0,x:60},{opacity:1,x:0,duration:0.1,stagger:0.035,ease:'power2.out'},0.66)
     .to('.scroll-hint',{opacity:0,duration:0.08},0.06);
   const nums=[{el:'#c1',to:8},{el:'#c2',to:10},{el:'#c3',to:48}];
   nums.forEach(({el,to})=>{
    const o={v:0};
    gsap.to(o,{v:to,ease:'none',scrollTrigger:{trigger:wrap.current,start:'22% top',end:'52% top',scrub:0.6},
      onUpdate:()=>{const n=document.querySelector(el);if(n)n.textContent=String(Math.round(o.v));}});
   });
   gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>{
    gsap.fromTo(el,{opacity:0,y:44},{opacity:1,y:0,duration:0.9,ease:'power3.out',
      scrollTrigger:{trigger:el,start:'top 86%'}});
   });
  },wrap);
  return()=>ctx.revert();
 },[]);
 return <>
  <div className={'loader'+(done?' done':'')} aria-hidden={done}>
   <div className="letters">{'ATELIER NOIR'.split('').map((c,i)=>
     <span key={i} style={{animationDelay:(i*0.07)+'s'}}>{c===' '?'\u00A0':c}</span>)}</div>
   <div className="loader-bar"><i style={{width:load+'%'}}/></div>
   <small>RAISING THE CURTAIN · {load}%</small>
  </div>
  <div className="film-wrap" ref={wrap}>
   <div className="film-sticky">
    <div className="film-bigtext" aria-hidden="true"><span>ATELIER</span><span className="fill">NOIR</span></div>
    <div className="film-canvas">
     <picture>
      <source media="(max-width:760px)" srcSet="/frames/gown-m/frame-001.webp"/>
      <img className="gown-poster" src="/frames/gown-d/frame-001.webp" alt="" fetchPriority="high"/>
     </picture>
     <GownFilm progress={film}/>
     <div className="film-scrim" aria-hidden="true"/>
    </div>
    <div className="film-overlay ov-hero">
     <p className="eyebrow">Couture Film · Scroll the Orbit</p>
     <h1>Real cloth. Real light.<br/>One slow orbit.</h1>
     <p>Scroll — the camera circles a designer evening gown, gold embroidery catching the light fold by fold. Scroll back and it rewinds just as smoothly. Then design your own below.</p>
     <div className="ov-actions">
       <a className="btn-primary" href="#studio">Enter the 3D Studio</a>
       <Link className="btn-ghost" href="/collections">View Collections</Link>
     </div>
    </div>
    <div className="film-overlay ov-orbit">
     <p className="eyebrow">The Light Journey</p>
     <h2>One garment.<br/>Every angle, honest.</h2>
     <p>Hand-finished folds, sheen that answers the light — every angle of the cloth checked honestly before cutting begins.</p>
     <div className="counters">
       <div><strong><span id="c1">0</span>s</strong><span>Orbit film</span></div>
       <div><strong><span id="c2">0</span></strong><span>Colours live</span></div>
       <div><strong><span id="c3">0</span>h</strong><span>First fitting*</span></div>
     </div>
    </div>
    <div className="film-overlay ov-notes">
     <p className="eyebrow">Fabric Notes</p>
     <h2>Cloth with a memory</h2>
     {NOTES.map(n=><div className="note-card" key={n.name}>
       <div className="note-swatch" style={{background:n.grad}}/>
       <div><strong>{n.name}</strong><span>{n.note}</span></div></div>)}
     <Link className="btn-ghost" href="/fabrics" style={{marginTop:'.6rem',pointerEvents:'auto'}}>Explore all fabrics</Link>
    </div>
    <div className="scroll-hint">SCROLL<i/></div>
    <div className="film-progress"><i/></div>
   </div>
  </div>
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
 </>;
}
