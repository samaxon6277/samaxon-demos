'use client';
import Link from 'next/link';
import { useState } from 'react';
import Film, { StorySections } from '@/components/Film';
import Lab from '@/components/Lab';
import { COLORS, useStore } from '@/components/store';

const FEATURES=[
 ['Live temperature label','19°C crisp or 42°C warm — the display counts with the water, not the weather.','M12 3v10m0 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z'],
 ['Purity sensing','A sensor ring reads clarity and dissolved solids after every refill. Demo score: 98%.','M4 14c3-6 13-6 16 0M7 18c2.4-3.6 7.6-3.6 10 0M12 5v3'],
 ['Sip reminders','The cap glows softly when your body is due a drink. No buzzing, no nagging.','M12 4a6 6 0 0 1 6 6c0 5 2 6 2 6H4s2-1 2-6a6 6 0 0 1 6-6Zm-2.5 15a2.5 2.5 0 0 0 5 0'],
 ['Carbon filter','Replaceable filter layer with a litre counter. Demo life: 90 days per cartridge.','M5 5h14l-5.5 7v6l-3 2v-8L5 5Z'],
];
export default function Home(){
 const {color,setColor,add,setBagOpen}=useStore();const [added,setAdded]=useState(false);
 return(<>
  <Film/>
  <div className="page-body">
  <StorySections/>
  <section className="section lab-section">
   <div className="section-head"><span className="eyebrow">Hands on</span>
    <h2>Do not just watch it.<br/><em>Turn the temperature.</em></h2></div>
   <Lab/>
  </section>
  <section className="section">
   <div className="section-head"><span className="eyebrow">Features</span>
    <h2>Quiet technology,<br/><em>loud results.</em></h2>
    <Link className="text-link" href="/features">All features →</Link></div>
   <div className="cards">{FEATURES.map(([t,b,d])=>(
    <article className="card" key={t}>
     <span className="card-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg></span>
     <h3>{t}</h3><p>{b}</p></article>))}
   </div>
  </section>
  <section className="section shop-band">
   <div className="shop-band-copy">
    <span className="eyebrow">Smart Bottle Pro · 750 ml</span>
    <h2>Yours for <em>$69</em><small> demo price</small></h2>
    <p>Pick a finish and add it to the bag and try the demo checkout.</p>
    <div className="swatches" role="radiogroup" aria-label="Bottle colour">
     {COLORS.map(c=><button key={c.id} role="radio" aria-checked={color===c.id} aria-label={`Colour ${c.name}`}
       className={color===c.id?'sw on':'sw'} style={{background:`linear-gradient(150deg,${c.sw},${c.dark})`}} onClick={()=>setColor(c.id)}/>)}
    </div>
    <span className="colour-name">{COLORS.find(c=>c.id===color)?.name}</span>
    <div className="hero-cta">
     <button className="btn primary" onClick={()=>{add(color,1);setAdded(true);setTimeout(()=>setBagOpen(true),450)}}>{added?'Added to bag':'Add to bag · $69 demo'}</button>
     <Link className="btn ghost" href="/shop">Full shop page</Link>
    </div>
   </div>
   <div className="band-stats">
    <div><b>750 ml</b><span>one fill, half a day · demo</span></div>
    <div><b>24 h</b><span>cold hold claim · demo</span></div>
    <div><b>12 h</b><span>warm hold claim · demo</span></div>
    <div><b>USB-C</b><span>cap charging · demo</span></div>
   </div>
  </section>
  </div>
 </>);
}