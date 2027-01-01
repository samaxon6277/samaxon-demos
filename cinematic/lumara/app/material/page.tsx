'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState } from 'react';
import { GRADES, SWATCHES } from '@/components/data';
const MiniOrb=dynamic(()=>import('@/components/MiniOrb'),{ssr:false});
export default function Material(){
 const [grade,setGrade]=useState(GRADES[0]); const [sw,setSw]=useState(SWATCHES[0]);
 const pick=(g:typeof GRADES[number])=>{setGrade(g);setSw({name:g.name.replace('Lumara ','')+' signature',hex:g.color});};
 return(<>
  <div className="page-hero">
   <span className="eyebrow">Material</span>
   <h1>Four grades. One gentle footprint.</h1>
   <p className="lead">Switch grades and paint the material live — the orb, ring and prism respond in real 3D, exactly as a sample would in your hand.</p>
   <div className="tabs" role="tablist" aria-label="Material grades">
    {GRADES.map(g=><button key={g.id} role="tab" aria-selected={grade.id===g.id} className={`tab${grade.id===g.id?' on':''}`} onClick={()=>pick(g)}>{g.name}</button>)}
   </div>
   <div className="split">
    <div className="orb-stage"><MiniOrb color={sw.hex}/>
     <span className="chip" style={{position:'absolute',left:'1.2rem',bottom:'1.2rem'}}>{grade.name} · {sw.name}</span></div>
    <div>
     <span className="demo-tag">Demo figures · illustrative</span>
     <h2 style={{fontSize:'2.4rem',margin:'.8rem 0 .4rem'}}>{grade.name}</h2>
     <p className="eyebrow">{grade.tag}</p>
     <p className="lead" style={{marginTop:'1rem'}}>{grade.desc}</p>
     <div className="spec-grid">
      <div className="spec"><div className="v">{grade.density}</div><div className="k">Density</div></div>
      <div className="spec"><div className="v">{grade.recycled}</div><div className="k">Recycled content</div></div>
      <div className="spec"><div className="v">{grade.strength}</div><div className="k">Strength</div></div>
      <div className="spec"><div className="v">{grade.co2}</div><div className="k">CO₂ vs baseline</div></div>
     </div>
     <h3 style={{marginTop:'2rem',fontSize:'1.15rem'}}>Paint it live — {sw.name}</h3>
     <div className="swatches">{SWATCHES.map(s=>(<button key={s.hex} className={`swatch${sw.hex===s.hex?' on':''}`} style={{background:s.hex}}
       aria-label={`Colour ${s.name}`} title={s.name} onClick={()=>setSw(s)}/>))}</div>
     <div className="hero-cta"><Link className="btn" href="/contact">Request this grade</Link>
      <Link className="btn ghost" href="/applications">See it in use</Link></div>
    </div>
   </div>
  </div>
  <section className="section">
   <span className="eyebrow">How To Choose</span><h2>Light, warm, flexible or clear?</h2>
   <div className="cards">
    {GRADES.map(g=>(<button key={g.id} className="card" onClick={()=>{pick(g);scrollTo({top:0,behavior:'smooth'});}}>
     <div className="art" style={{background:`radial-gradient(220px 150px at 30% 25%,#ffffffcc,transparent),linear-gradient(140deg,${g.color},#12a5a0)`}}/>
     <h3>{g.name}</h3><p>{g.tag}. {g.desc}</p></button>))}
   </div>
  </section>
 </>);
}
