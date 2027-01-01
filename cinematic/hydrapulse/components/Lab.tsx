'use client';
import { useMemo, useRef, useState } from 'react';
import BottleCanvas from './Bottle';
import { useStore } from './store';

const TABS=[
 {id:'purity',label:'Purity',title:'Purity score',value:'98%',demo:'demo reading',body:'The sensor ring estimates clarity after every refill and shows it on the label. In this demo the score is illustrative — the interaction is real.',bar:98},
 {id:'tds',label:'TDS',title:'Dissolved solids',value:'142 ppm',demo:'demo reading',body:'Total dissolved solids, translated into plain language: soft, balanced or mineral-heavy. Tap water in the demo sits in the balanced band.',bar:46},
 {id:'filter',label:'Filter',title:'Filter life',value:'63 days',demo:'demo estimate',body:'The carbon filter counts litres, not guesses. When life runs low the cap glows amber and the app view here would nudge you to swap it.',bar:70},
];
export default function Lab({compact=false}:{compact?:boolean}){
 const {color,temp,setTemp}=useStore();
 const [tab,setTab]=useState(TABS[0]);const [history,setHistory]=useState<number[]>([19,19,20,19,21,20,19]);
 const water=useRef(.72);
 const set=(t:number)=>{const v=Math.min(60,Math.max(5,Math.round(t)));setTemp(v);setHistory(h=>[...h.slice(-13),v])};
 const pts=useMemo(()=>history.map((v,i)=>`${(i/(Math.max(history.length-1,1)))*320},${92-((v-5)/55)*80}`).join(' '),[history]);
 const status=temp<=24?'Crisp & cold — morning water, exactly as poured.':temp>=36?'Warm & ready — tea-hour temperature, held by the steel walls.':'Perfect sip — the gentle middle most people actually drink.';
 return(<div className={`lab${compact?' compact':''}`}>
  <div className="lab-bottle">
   <BottleCanvas color={color} temp={temp} waterRef={water}/>
   <span className="lab-live"><i/>Label live · {temp}°C</span>
  </div>
  <div className="lab-panel">
   <span className="eyebrow">Temperature lab · try it</span>
   <h3>The bottle obeys<br/><em>your thumb.</em></h3>
   <div className="temp-controls">
    <button className="temp-btn" aria-label="Decrease temperature" onClick={()=>set(temp-1)}>−</button>
    <div className="temp-read"><b>{temp}°C</b><span>{status}</span></div>
    <button className="temp-btn" aria-label="Increase temperature" onClick={()=>set(temp+1)}>+</button>
   </div>
   <div className="preset-row">
    <button className={temp===19?'chip on':'chip'} onClick={()=>set(19)}>19°C · Crisp</button>
    <button className={temp===28?'chip on':'chip'} onClick={()=>set(28)}>28°C · Perfect sip</button>
    <button className={temp===42?'chip on':'chip'} onClick={()=>set(42)}>42°C · Warm</button>
   </div>
   <div className="graph" aria-label={`Temperature graph, currently ${temp} degrees`}>
    <svg viewBox="0 0 320 104" preserveAspectRatio="none">
     <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2dd4bf"/><stop offset="1" stopColor="#fbbf24"/></linearGradient></defs>
     {[24,52,80].map(y=><line key={y} x1="0" x2="320" y1={y} y2={y} stroke="rgba(153,246,228,.16)" strokeDasharray="4 6"/>)}
     <polyline points={pts} fill="none" stroke="url(#lg)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <div className="graph-scale"><span>5°C</span><span>temperature history · demo</span><span>60°C</span></div>
   </div>
   <div className="tabs" role="tablist" aria-label="Water readings">
    {TABS.map(t=><button key={t.id} role="tab" aria-selected={tab.id===t.id} className={tab.id===t.id?'on':''} onClick={()=>setTab(t)}>{t.label}</button>)}
   </div>
   <div className="tab-body" key={tab.id}>
    <div className="tab-head"><span>{tab.title}</span><b>{tab.value}</b><em>{tab.demo}</em></div>
    <div className="bar"><i style={{width:`${tab.bar}%`}}/></div>
    <p>{tab.body}</p>
   </div>
  </div>
 </div>);
}
