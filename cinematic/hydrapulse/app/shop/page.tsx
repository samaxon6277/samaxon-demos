'use client';
import { useState } from 'react';
import BottleCanvas from '@/components/Bottle';
import { COLORS, colorOf, useStore } from '@/components/store';

export default function Shop(){
 const {color,setColor,temp,add,setBagOpen}=useStore();
 const [qty,setQty]=useState(1);const [added,setAdded]=useState(false);
 const c=colorOf(color);
 return(<div className="page">
  <header className="page-hero"><span className="eyebrow">Shop · demo store</span>
   <h1>HydraPulse<br/><em>Smart Bottle Pro</em></h1>
   <p>750 ml matte steel, live temperature label, purity sensing and a replaceable carbon filter. Demo price — no real checkout.</p></header>
  <section className="shop-grid">
   <div className="shop-stage">
    <BottleCanvas color={color} temp={temp}/>
    <span className="lab-live"><i/>{c.name} · label {temp}°C</span>
   </div>
   <div className="shop-panel">
    <div className="price-row"><b>$69</b><span>demo price</span><em>was $89 · demo</em></div>
    <h3>Choose your finish</h3>
    <div className="colour-cards" role="radiogroup" aria-label="Bottle colour">
     {COLORS.map(x=><button key={x.id} role="radio" aria-checked={color===x.id} aria-label={`Colour ${x.name}`}
       className={color===x.id?'colour-card on':'colour-card'} onClick={()=>setColor(x.id)}>
       <span className="cc-sw" style={{background:`linear-gradient(150deg,${x.sw},${x.dark})`}}/>
       <span>{x.name}</span>{color===x.id&&<b>Selected</b>}</button>)}
    </div>
    <h3>Quantity</h3>
    <div className="qty big">
     <button aria-label="Decrease quantity" onClick={()=>setQty(Math.max(1,qty-1))}>−</button><b>{qty}</b>
     <button aria-label="Increase quantity" onClick={()=>setQty(Math.min(9,qty+1))}>+</button>
     <span className="qty-total">Total <b>${qty*69}</b> demo</span>
    </div>
    <button className="btn primary wide big-btn" onClick={()=>{add(color,qty);setAdded(true);setTimeout(()=>setBagOpen(true),500)}}>
     {added?`Added ${qty} × ${c.name} to bag`:`Add to bag · $${qty*69} demo`}</button>
    <ul className="shop-points">
     <li>Free demo shipping, arrives in imagination in 2–3 days</li>
     <li>30-day demo returns — keep the glow, return the bottle</li>
     <li>Filter cartridge included · demo 90-day life</li>
     <li>USB-C cable in the box · cap charges in about an hour (demo)</li>
    </ul>
   </div>
  </section>
  <section className="section flush">
   <div className="section-head"><span className="eyebrow">In the box · demo</span><h2>Everything included</h2></div>
   <div className="cards">
    {[['Smart Bottle Pro','750 ml matte steel body in your chosen finish, sensor cap fitted.'],
      ['Carbon filter','One cartridge installed, litre counter at zero.'],
      ['USB-C cable','Braided, 1 metre, for the cap. Demo spec.'],
      ['Quick-start card','Three taps to pair, one sip to begin.']].map(([t,b],i)=>(
     <article className="card" key={t}><span className="card-num">0{i+1}</span><h3>{t}</h3><p>{b}</p></article>))}
   </div>
  </section>
 </div>);
}
