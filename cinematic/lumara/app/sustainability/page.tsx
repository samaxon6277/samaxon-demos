'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
function Count({to,suffix}:{to:number;suffix:string}){
 const [v,setV]=useState(0); const ref=useRef<HTMLSpanElement>(null);
 useEffect(()=>{const el=ref.current!;let raf=0;
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();const t0=performance.now();
   const tick=(t:number)=>{const k=Math.min(1,(t-t0)/1600);setV(Math.round(to*(1-Math.pow(1-k,3))));if(k<1)raf=requestAnimationFrame(tick);};
   raf=requestAnimationFrame(tick);}},{threshold:.4});
  io.observe(el);return()=>{io.disconnect();cancelAnimationFrame(raf)}},[to]);
 return <span ref={ref}>{v}{suffix}</span>;
}
export default function Sustainability(){
 return(<>
  <div className="page-hero">
   <span className="eyebrow">Sustainability</span>
   <h1>Light on the planet, honest about the numbers</h1>
   <p className="lead">Lumara is a concept demo, so every figure here is illustrative — but the design principles are real: grow from residue, form with little heat, and always take the product back.</p>
   <div className="spec-grid" style={{marginTop:'2.6rem'}}>
    <div className="spec"><div className="v"><Count to={71} suffix="%"/></div><div className="k">CO₂ saved vs baseline (demo)</div></div>
    <div className="spec"><div className="v"><Count to={92} suffix="%"/></div><div className="k">Avg recycled content (demo)</div></div>
    <div className="spec"><div className="v"><Count to={300} suffix="+"/></div><div className="k">Return cycles per crate (demo)</div></div>
    <div className="spec"><div className="v"><Count to={90} suffix=" days"/></div><div className="k">Industrial compost time (demo)</div></div>
   </div>
  </div>
  <section className="section" style={{paddingTop:'1rem'}}>
   <span className="eyebrow">Our Loop</span><h2>Nothing leaves the circle</h2>
   <div className="cards">
    {[['Residue in','Husks, fibres and post-consumer streams that would have been burned become feedstock.'],
      ['Little heat','Low-temperature forming uses a fraction of the energy of virgin plastic production.'],
      ['Long life','Repairable design and spare-part promise keep products working for years.'],
      ['Take-back','At end of life we re-heat, re-compose and re-issue. The material is never "waste".']]
     .map(([t,x])=>(<div className="card" key={t}><h3>{t}</h3><p>{x}</p></div>))}
   </div>
   <div className="hero-cta" style={{marginTop:'2.6rem'}}><Link className="btn" href="/contact">Join the loop</Link>
    <Link className="btn ghost" href="/technology">See the lab</Link></div>
  </section>
 </>);
}
