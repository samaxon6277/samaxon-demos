'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SeqCanvas from './SeqCanvas';

const clamp=(v:number,a=0,b=1)=>Math.min(b,Math.max(a,v));
const seg=(p:number,a:number,b:number)=>clamp((p-a)/(b-a));
const LAYERS=[
 ['01','Smart cap','Temperature display, glow ring, sip reminder — tap to wake'],
 ['02','Sensor ring','Reads temperature + purity at the neck after every refill'],
 ['03','Carbon filter','Replaceable cartridge · demo life 90 days'],
 ['04','Inner steel chamber','Food-grade steel that actually holds your water'],
 ['05','Outer steel body','Double-wall matte shell — cold stays cold, hands stay dry'],
];
export default function Film(){
 const wrap=useRef<HTMLDivElement>(null);const progress=useRef(0);
 const [p,setP]=useState(0);
 const temp=p<.45?19:Math.round(19+seg(p,.45,.62)*23);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis({duration:1.25,smoothWheel:true});
  lenis.on('scroll',ScrollTrigger.update);
  const raf=(t:number)=>lenis.raf(t*1000);gsap.ticker.add(raf);gsap.ticker.lagSmoothing(0);
  const st=ScrollTrigger.create({trigger:wrap.current,start:'top top',end:'bottom bottom',scrub:.35,
   onUpdate:s=>{progress.current=s.progress;setP(Math.round(s.progress*1000)/1000)}});
  return()=>{st.kill();gsap.ticker.remove(raf);lenis.destroy()};
 },[]);
 const hero=1-seg(p,.1,.2),story=seg(p,.16,.26)*(1-seg(p,.4,.48)),
  tempS=seg(p,.44,.54)*(1-seg(p,.64,.7)),boom=seg(p,.68,.8);
 const count=seg(p,.15,.27);
 const panel=(o:number)=>({opacity:o,transform:`translateY(${(1-o)*36}px)`,pointerEvents:o>.55?'auto' as const:'none' as const});
 return(
  <section className="film" ref={wrap} aria-label="HydraPulse scroll story">
   <div className="stage">
    <div className="stage-bg"><i className="orb o1"/><i className="orb o2"/><i className="grid-lines"/></div>
    <div className="stage-grid">
     <div className="copy-col">
      <div className="copy-stack">
       <div className="panel hero-copy" style={panel(hero)} aria-hidden={hero<.5}>
        <span className="eyebrow">HydraPulse Smart Bottle Pro · 750 ml</span>
        <h1 className="hero-title">Because you<br/><em>deserve better</em><br/>hydration.</h1>
        <p>Matte steel smart bottle — scroll karo, cap khulega, sensor jag jayega. Bottle khud apni kahani sunayegi.</p>
        <div className="hero-cta"><Link className="btn primary" href="/shop">Shop · $69 demo</Link>
         <Link className="btn ghost" href="/features">See features</Link></div>
        <span className="scroll-cue"><i/>Scroll the film</span>
       </div>

       <div className="panel side" style={panel(story)} aria-hidden={story<.5}>
        <span className="eyebrow">01 · Purity, measured</span>
        <h2>Every sip,<br/><em>accounted for.</em></h2>
        <p>The cap sensor reads the water as it rises — purity, sips and refills, synced to this scroll.</p>
        <div className="counters">
         <div><b>{Math.round(count*98)}%</b><span>purity score · demo</span></div>
         <div><b>{Math.round(count*750)}<small> ml</small></b><span>tracked per fill · demo</span></div>
         <div><b>{Math.round(count*12)}</b><span>sip reminders a day · demo</span></div>
        </div>
       </div>

       <div className="panel side" style={panel(tempS)} aria-hidden={tempS<.5}>
        <span className="eyebrow">02 · Temperature, live</span>
        <h2>From <em>19°C</em> crisp<br/>to <em>42°C</em> warm.</h2>
        <p>Scroll ke saath cap khulta hai aur temperature badhta hai — degree by degree, aapke saath.</p>
        <div className="temp-card">
         <div className={temp<=24?'on':''}><b>19°C</b><span>crisp &amp; cold</span></div>
         <div className="temp-now"><b>{temp}°C</b><span>right now · demo</span></div>
         <div className={temp>=40?'on':''}><b>42°C</b><span>warm &amp; ready</span></div>
        </div>
       </div>

       <div className="panel boom-copy" style={panel(boom)} aria-hidden={boom<.5}>
        <span className="eyebrow">03 · Inside the bottle</span>
        <h2>Five layers.<br/><em>One quiet machine.</em></h2>
        <ul className="layer-list">
         {LAYERS.map(([n,t,d],i)=>{const o=seg(boom,i*.13,i*.13+.34);
          return(<li key={n} style={{opacity:o,transform:`translateX(${(1-o)*-24}px)`}}>
           <b><em>{n}</em>{t}</b><span>{d}</span></li>)})}
        </ul>
       </div>
      </div>
     </div>

     <div className="film-col">
      <div className="seq-panel" style={{opacity:1-boom}} aria-hidden={boom>.5}>
       <SeqCanvas progress={progress} range={[0,.68]} label="HydraPulse bottle film — cap opens as you scroll" />
       <span className="seq-tag">Scroll — cap khulta hai</span>
      </div>
      <div className="exploded-panel" style={{opacity:boom,transform:`scale(${.96+boom*.04})`}} aria-hidden={boom<.5}>
       <img src="/exploded.webp" alt="HydraPulse exploded view: smart cap, sensor ring, carbon filter, inner steel chamber and outer steel body" />
      </div>
      <div className="film-caption">
       <span>{p<.16?'Scene 01 · Hero':p<.44?'Scene 02 · Purity':p<.68?'Scene 03 · Temperature':'Scene 04 · Exploded layers'}</span>
       <span className="film-caption-r">Smart Bottle Pro · 750 ml · $69 demo</span>
      </div>
     </div>
    </div>
    <div className="film-progress"><i style={{transform:`scaleX(${p})`}}/></div>
   </div>
  </section>);
}
