'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import Lab from '@/components/Lab';

const GROUPS=[
 {id:'sense',label:'Sense',items:[
  ['Live temperature','The label shows the water temperature in real time — try 19°C and 42°C in the lab below.'],
  ['Purity score','Clarity estimated after each refill, shown as one honest number. Demo: 98%.'],
  ['TDS in plain words','Dissolved solids translated to soft, balanced or mineral-heavy. Demo: 142 ppm.']]},
 {id:'remind',label:'Remind',items:[
  ['Glow, not buzz','The cap ring glows aqua when a sip is due. It never vibrates in a meeting.'],
  ['Sip counting','Every tilt is counted, so the day total is measured — not remembered.'],
  ['Refill nudge','Near empty, the label asks for a refill before you are stranded thirsty.']]},
 {id:'care',label:'Care',items:[
  ['Carbon filter','A replaceable layer that counts litres. Demo cartridge life: 90 days.'],
  ['Self-clean light','A short UV cycle in the cap on charge. Concept feature, demo only.'],
  ['Leak lock','The cap seals with a quarter turn and confirms with a soft light pulse.']]},
];
export default function Features(){
 const [g,setG]=useState(GROUPS[0]);const [weight,setWeight]=useState(70);const [act,setAct]=useState(1);
 const ml=useMemo(()=>Math.round(weight*33*[1,1.18,1.42][act]/10)*10,[weight,act]);
 return(<div className="page">
  <header className="page-hero"><span className="eyebrow">Features</span>
   <h1>Everything the water<br/><em>wanted to tell you.</em></h1>
   <p>Sense, remind, care — three quiet jobs, done by one bottle. Figures are demo values; every control below really works.</p></header>
  <div className="tabs big" role="tablist" aria-label="Feature groups">
   {GROUPS.map(x=><button key={x.id} role="tab" aria-selected={g.id===x.id} className={g.id===x.id?'on':''} onClick={()=>setG(x)}>{x.label}</button>)}
  </div>
  <div className="cards three" key={g.id}>{g.items.map(([t,b],i)=>(
   <article className="card" key={t}><span className="card-num">0{i+1}</span><h3>{t}</h3><p>{b}</p></article>))}
  </div>
  <section className="section flush">
   <div className="section-head"><span className="eyebrow">Hydration calculator · demo</span>
    <h2>How much water<br/><em>is your day?</em></h2></div>
   <div className="calc">
    <div className="calc-controls">
     <label className="range-label"><span>Body weight</span><b>{weight} kg</b></label>
     <input className="range" type="range" min={40} max={120} value={weight} aria-label="Body weight in kilograms"
      onChange={e=>setWeight(+e.target.value)} style={{'--fill':`${(weight-40)/80*100}%`} as React.CSSProperties}/>
     <span className="range-label"><span>Activity today</span></span>
     <div className="segmented" role="radiogroup" aria-label="Activity level">
      {['Desk day','On my feet','Training'].map((l,i)=><button key={l} role="radio" aria-checked={act===i} className={act===i?'on':''} onClick={()=>setAct(i)}>{l}</button>)}
     </div>
    </div>
    <div className="calc-result"><b>{ml.toLocaleString()} ml</b><span>demo daily target</span>
     <p>That is about <b>{(ml/750).toFixed(1)} HydraPulse fills</b>. The bottle would pace it into gentle sips across your day.</p>
     <Link className="btn primary" href="/shop">Get the bottle · $69 demo</Link></div>
   </div>
  </section>
  <section className="section flush">
   <div className="section-head"><span className="eyebrow">Try the label</span><h2>Temperature lab</h2></div>
   <Lab compact/>
  </section>
 </div>);
}
