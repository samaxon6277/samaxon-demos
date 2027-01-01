'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState } from 'react';
const MiniOrb=dynamic(()=>import('@/components/MiniOrb'),{ssr:false});
function stateFor(t:number){
 if(t<-10)return{label:'Deep-freeze rigid',color:'#7fd4e8',note:'At arctic temperatures Lumara locks stiff and glassy — ideal for cold-chain packaging that must not flex.'};
 if(t<25)return{label:'Calm & structural',color:'#12a5a0',note:'Room temperature is Lumara\u2019s home ground: full strength, calm colour, ready to carry load.'};
 if(t<70)return{label:'Warm & workable',color:'#e9b44c',note:'Gentle heat softens the ribbon core. This is the forming window — sheets bend into shape without cracking.'};
 if(t<100)return{label:'Soft & reshaping',color:'#f2604c',note:'Near boiling, the material relaxes and can be re-moulded into a brand-new product. Nothing is wasted.'};
 return{label:'Rebirth temperature',color:'#7b6cf0',note:'At rebirth temperature Lumara returns to a pourable state for take-back recycling — the loop closes.'};
}
export default function Technology(){
 const [temp,setTemp]=useState(24); const s=stateFor(temp);
 return(<>
  <div className="page-hero">
   <span className="eyebrow">Technology · The Lab</span>
   <h1>Drag the temperature. Watch the material answer.</h1>
   <p className="lead">Our demo lab slider sweeps from arctic cold to rebirth heat. The orb changes colour and posture live — the same behaviour our engineers tune for every grade.</p>
   <div className="split" style={{marginTop:'2.6rem'}}>
    <div className="orb-stage"><MiniOrb color={s.color} temp={temp}/>
     <span className="chip" style={{position:'absolute',left:'1.2rem',bottom:'1.2rem'}}>{temp}°C · {s.label}</span></div>
    <div>
     <span className="demo-tag">Demo lab · illustrative behaviour</span>
     <h2 style={{fontSize:'2.3rem',margin:'.8rem 0 .6rem'}}>{temp}°C — {s.label}</h2>
     <p className="lead">{s.note}</p>
     <div className="slider-row">
      <label><span>−30°C arctic</span><span>{temp}°C</span><span>120°C rebirth</span></label>
      <input type="range" min={-30} max={120} value={temp} aria-label="Lab temperature in Celsius"
       style={{'--fill':`${((temp+30)/150)*100}%`} as React.CSSProperties} onChange={e=>setTemp(+e.target.value)}/>
     </div>
     <div className="spec-grid">
      <div className="spec"><div className="v">{temp<25?'61':temp<70?'48':temp<100?'29':'—'} MPa</div><div className="k">Strength now</div></div>
      <div className="spec"><div className="v">{temp<-10?'Rigid':temp<25?'Firm':temp<70?'Bendable':'Pourable'}</div><div className="k">Flex state</div></div>
      <div className="spec"><div className="v">{temp>=100?'Open':'Closed'}</div><div className="k">Recycle loop</div></div>
     </div>
     <div className="hero-cta"><Link className="btn" href="/material">Back to grades</Link></div>
    </div>
   </div>
  </div>
  <section className="section">
   <span className="eyebrow">The Process</span><h2>From residue to radiance in four moves</h2>
   <div className="cards">
    {[['01 · Gather','Agricultural residue and post-consumer streams are sorted and cleaned with low-water washing.'],
      ['02 · Soften','Low-heat forming loosens fibres without burning them — a fraction of virgin plastic energy.'],
      ['03 · Compose','Mineral, ribbon and glassy layers are pressed into the four-layer Lumara stack.'],
      ['04 · Return','Take-back products are re-heated to rebirth temperature and composed again. The loop never ends.']]
     .map(([t,x])=>(<div className="card" key={t}><h3>{t}</h3><p>{x}</p></div>))}
   </div>
  </section>
 </>);
}
