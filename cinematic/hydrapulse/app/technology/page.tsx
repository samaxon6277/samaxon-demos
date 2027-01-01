'use client';
import { useRef, useState } from 'react';
import BottleCanvas from '@/components/Bottle';
import Lab from '@/components/Lab';
import { useStore } from '@/components/store';

const SPECS=[
 ['Capacity','750 ml','One fill covers roughly half a demo day.'],
 ['Body','Double-wall steel','Matte powder-coat finish in four colours. Vacuum gap holds temperature.'],
 ['Sensor ring','Temperature + TDS','Reads the water at the neck after every refill. Demo accuracy ±0.5°C.'],
 ['Filter','Carbon cartridge','Counts litres through the straw path. Demo life 90 days.'],
 ['Battery','USB-C cap','Demo claim: 14 days per charge with glow reminders on.'],
 ['Display','Curved label','Temperature, purity and sip state — readable in daylight, dim at night.'],
];
export default function Technology(){
 const {color,temp}=useStore();const explode=useRef(0);const [ex,setEx]=useState(0);
 const [open,setOpen]=useState(0);
 return(<div className="page">
  <header className="page-hero"><span className="eyebrow">Technology</span>
   <h1>Five layers.<br/><em>Pull them apart.</em></h1>
   <p>Drag the slider — the smart cap, sensor ring, carbon filter, inner chamber and outer body separate and pull apart, each part named as it goes. Then turn the temperature and watch the label obey.</p></header>
  <section className="explode-stage">
   <div className="explode-bottle">
    <div style={{position:'absolute',inset:0,opacity:1-Math.max(0,(ex-55)/45),transition:'opacity .25s linear'}}><BottleCanvas color={color} temp={temp} explodeRef={explode}/></div>
    <img src="/exploded.webp" alt="HydraPulse exploded view with five labelled layers" className="explode-img"
     style={{opacity:Math.max(0,(ex-55)/45),transform:`scale(${.96+Math.max(0,(ex-55)/45)*.04})`}} />
   </div>
   <div className="explode-side">
    <label className="range-label"><span>Explode the bottle</span><b>{ex}%</b></label>
    <input className="range" type="range" min={0} max={100} value={ex} aria-label="Explode bottle layers"
     onChange={e=>{setEx(+e.target.value);explode.current=+e.target.value/100}}
     style={{'--fill':`${ex}%`} as React.CSSProperties}/>
    <ul className="spec-list">
     <li className={ex>15?'on':''}><b>01 · Smart cap</b><span>Glow ring, sip counting, USB-C charging.</span></li>
     <li className={ex>38?'on':''}><b>02 · Sensor ring</b><span>Temperature and purity, read at the neck.</span></li>
     <li className={ex>60?'on':''}><b>03 · Carbon filter</b><span>Replaceable, litre-counted, demo 90-day life.</span></li>
     <li className={ex>74?'on':''}><b>04 · Inner steel chamber</b><span>Food-grade steel that holds the water.</span></li>
     <li className={ex>88?'on':''}><b>05 · Outer steel body</b><span>Double-wall matte shell, 750 ml.</span></li>
    </ul>
    <p className="demo-note">At the end of the slider, an AI-generated exploded photograph appears — every part separate, with its name. Demo concept, figures illustrative.</p>
   </div>
  </section>
  <section className="section flush">
   <div className="section-head"><span className="eyebrow">Temperature lab</span><h2>19°C to 42°C,<br/><em>under your thumb.</em></h2></div>
   <Lab/>
  </section>
  <section className="section flush">
   <div className="section-head"><span className="eyebrow">Specifications · demo</span><h2>The fine print,<br/><em>made readable.</em></h2></div>
   <div className="accordion">
    {SPECS.map(([t,v,b],i)=>(
     <div className={`acc${open===i?' open':''}`} key={t}>
      <button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}>
       <span>{t}</span><b>{v}</b><i className="acc-icon"/></button>
      <div className="acc-body"><p>{b}</p></div>
     </div>))}
   </div>
  </section>
 </div>);
}
