'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

const GRADES=[
 {id:'aero',name:'Aero',color:'#7fd4e8',grad:'linear-gradient(135deg,#7fd4e8,#12a5a0)',strength:34,weight:.62,flex:1.15,compost:90},
 {id:'terra',name:'Terra',color:'#e9b44c',grad:'linear-gradient(135deg,#e9b44c,#f2604c)',strength:61,weight:1.05,flex:.72,compost:240},
 {id:'coral',name:'Coral',color:'#f2604c',grad:'linear-gradient(135deg,#f2604c,#f2a7c3)',strength:42,weight:.8,flex:1.5,compost:150},
 {id:'violet',name:'Violet',color:'#7b6cf0',grad:'linear-gradient(135deg,#7b6cf0,#7fd4e8)',strength:54,weight:.92,flex:.9,compost:300},
];
const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v));

/* smooth animated number — counts to the new value, never jumps */
function AnimNum({value,decimals=0,suffix=''}:{value:number;decimals?:number;suffix?:string}){
 const [shown,setShown]=useState(value);const from=useRef(value);
 useEffect(()=>{
  const start=from.current,t0=performance.now();let raf=0;
  const tick=(t:number)=>{const k=clamp((t-t0)/650,0,1);const e=1-Math.pow(1-k,3);
   const v=start+(value-start)*e;from.current=v;setShown(v);
   if(k<1)raf=requestAnimationFrame(tick);};
  raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);
 },[value]);
 return <>{shown.toFixed(decimals)}{suffix}</>;
}

export default function MaterialLab(){
 const [grade,setGrade]=useState(GRADES[1]);
 const [recycled,setRecycled]=useState(92);
 const [thick,setThick]=useState(6);
 const [flex,setFlex]=useState(55);
 const [bend,setBend]=useState(0);          /* 0..1 press-and-hold bend */
 const [dropPhase,setDropPhase]=useState<'idle'|'up'|'down'>('idle');
 const [verdict,setVerdict]=useState('Tune the recipe, then press and hold Bend test — or drop the tile and see how it lands.');
 const [toast,setToast]=useState('');
 const toastTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const bendRaf=useRef(0);const bendTarget=useRef(0);const bendVal=useRef(0);

 /* demo model — deterministic, labelled illustrative on the page */
 const out=useMemo(()=>{
  const strength=grade.strength*(0.72+thick/22)*(1.08-recycled/420)*(1.12-flex/260);
  const weight=grade.weight*thick*118*(1.04-recycled/900);
  const co2=clamp(18+recycled*.62-(thick-2)*1.1,4,96);
  const bendAngle=clamp((flex/100)*118*grade.flex*(7/(thick+2.4)),4,132);
  const compost=Math.round(grade.compost*(1.25-recycled/260)*(0.8+thick/16));
  return {strength,weight,co2,bendAngle,compost};
 },[grade,recycled,thick,flex]);

 const showToast=(msg:string)=>{
  setToast(msg);
  if(toastTimer.current)clearTimeout(toastTimer.current);
  toastTimer.current=setTimeout(()=>setToast(''),3200);
 };
 /* springy bend: eases toward the target every frame, soft release */
 const driveBend=()=>{
  cancelAnimationFrame(bendRaf.current);
  let last=performance.now();
  const tick=(now:number)=>{
   const dt=Math.min((now-last)/1000,.05);last=now;
   bendVal.current+=(bendTarget.current-bendVal.current)*(1-Math.exp(-9*dt));
   if(Math.abs(bendTarget.current-bendVal.current)<.002)bendVal.current=bendTarget.current;
   setBend(bendVal.current);
   if(bendVal.current!==bendTarget.current)bendRaf.current=requestAnimationFrame(tick);
  };
  bendRaf.current=requestAnimationFrame(tick);
 };
 const bendDown=()=>{bendTarget.current=1;driveBend();
  setVerdict(`Bending ${grade.name} to ${Math.round(out.bendAngle)}° in this demo — release and watch it spring back flat.`);};
 const bendUp=()=>{if(bendTarget.current===1){bendTarget.current=0;driveBend();
  setVerdict('Released — the tile springs back flat with no crease. That is the ribbon core doing its job (demo).');}};
 const dropTest=()=>{
  if(dropPhase!=='idle')return;setDropPhase('up');
  setVerdict(`Dropping the ${grade.name} tile from 1.2 m (demo)…`);
  setTimeout(()=>setDropPhase('down'),430);
  setTimeout(()=>{setDropPhase('idle');
   setVerdict(out.strength>38
    ?`Landed clean — ${grade.name} at ${thick} mm absorbs the demo drop with no crack. Demo result, illustrative.`
    :`That recipe is delicate — try a thicker tile or a stiffer grade for the drop. Demo result, illustrative.`);},1150);
 };
 const copySpec=async()=>{
  const spec=`Lumara ${grade.name} (concept demo spec)\nRecycled content: ${recycled}% · Thickness: ${thick} mm · Flex: ${flex}%\nStrength ≈ ${out.strength.toFixed(0)} MPa · Weight ≈ ${Math.round(out.weight)} g/m² · CO₂ saved ≈ ${Math.round(out.co2)}%\nMax bend ≈ ${Math.round(out.bendAngle)}° · Compost ≈ ${out.compost} days\nDemo figures — illustrative only.`;
  try{await navigator.clipboard.writeText(spec);showToast('Demo spec copied — paste it anywhere.');}
  catch{
   const ta=document.createElement('textarea');ta.value=spec;ta.style.position='fixed';ta.style.opacity='0';
   document.body.appendChild(ta);ta.select();
   let ok=false;try{ok=document.execCommand('copy');}catch{ok=false;}
   ta.remove();
   showToast(ok?'Demo spec copied — paste it anywhere.':'Copy was blocked by the browser — the spec stays on this page.');
  }
 };
 const bendDeg=bend*out.bendAngle*.55;
 return(<section className="section" id="lab" style={{paddingTop:0}}>
  <span className="eyebrow reveal">Material Lab · Interactive</span>
  <h2 className="reveal">Mix your own Lumara recipe</h2>
  <p className="lead reveal">Pick a grade, slide the recipe, then bend it and drop it. Every number below is computed live in your browser from a demo model — illustrative, not a lab certificate.</p>
  <div className="lab reveal">
   <div className="lab-grid">
    <div className="lab-stage" aria-hidden="true">
     <span className="chip">Lumara {grade.name} · {thick} mm</span>
     <div className="lab-tile" style={{background:grade.grad,
       transform:dropPhase==='up'
        ?'translateY(-96px) rotateX(24deg) rotateZ(-7deg)'
        :`rotateX(${18+bendDeg}deg) rotateY(${-14+bendDeg*.35}deg) scale(${1-bend*.05})`,
       borderRadius:`${28+bend*46}px`,
       transition:dropPhase==='up'?'transform .4s cubic-bezier(.3,.7,.4,1)':dropPhase==='down'?'transform .55s cubic-bezier(.2,.9,.3,1.35),border-radius .3s':'transform .5s cubic-bezier(.2,.9,.3,1.25),border-radius .3s'}}>
      <span>LUMARA {grade.name.toUpperCase()}<small>{recycled}% recycled · flex {flex}%</small></span>
     </div>
     <div className="lab-thick" style={{width:`${90+thick*17}px`,height:`${4+thick*1.1}px`}}/>
    </div>
    <div>
     <span className="demo-tag">Demo lab · illustrative model</span>
     <div className="lab-grades" style={{marginTop:'1.2rem'}} role="tablist" aria-label="Lab grade">
      {GRADES.map(g=>(<button key={g.id} role="tab" aria-selected={grade.id===g.id}
        className={`lab-grade${grade.id===g.id?' on':''}`} onClick={()=>setGrade(g)}>
        <i style={{background:g.grad}}/>{g.name}</button>))}
     </div>
     <div className="slider-row" style={{marginTop:0}}>
      <label><span>Recycled content</span><span>{recycled}%</span></label>
      <input type="range" min={30} max={100} value={recycled} aria-label="Recycled content percent"
       style={{'--fill':`${((recycled-30)/70)*100}%`} as React.CSSProperties}
       onChange={e=>setRecycled(+e.target.value)}/>
     </div>
     <div className="slider-row">
      <label><span>Tile thickness</span><span>{thick} mm</span></label>
      <input type="range" min={2} max={14} value={thick} aria-label="Tile thickness in millimetres"
       style={{'--fill':`${((thick-2)/12)*100}%`} as React.CSSProperties}
       onChange={e=>setThick(+e.target.value)}/>
     </div>
     <div className="slider-row">
      <label><span>Flex (softness)</span><span>{flex}%</span></label>
      <input type="range" min={0} max={100} value={flex} aria-label="Flex softness percent"
       style={{'--fill':`${flex}%`} as React.CSSProperties}
       onChange={e=>setFlex(+e.target.value)}/>
     </div>
     <div className="lab-out">
      <div className="spec"><div className="v"><AnimNum value={out.strength} suffix=" MPa"/></div><div className="k">Strength (demo)</div>
       <div className="gauge"><i style={{width:`${clamp(out.strength/85*100,3,100)}%`}}/></div></div>
      <div className="spec"><div className="v"><AnimNum value={out.weight} suffix=" g/m²"/></div><div className="k">Weight (demo)</div>
       <div className="gauge"><i style={{width:`${clamp(out.weight/1900*100,3,100)}%`}}/></div></div>
      <div className="spec"><div className="v"><AnimNum value={out.co2} suffix="%"/></div><div className="k">CO₂ saved (demo)</div>
       <div className="gauge"><i style={{width:`${clamp(out.co2,3,100)}%`}}/></div></div>
      <div className="spec"><div className="v"><AnimNum value={out.bendAngle} suffix="°"/></div><div className="k">Max bend (demo)</div>
       <div className="gauge"><i style={{width:`${clamp(out.bendAngle/132*100,3,100)}%`}}/></div></div>
      <div className="spec"><div className="v"><AnimNum value={out.compost} suffix=" days"/></div><div className="k">Compost time (demo)</div>
       <div className="gauge"><i style={{width:`${clamp(100-out.compost/4.2,3,100)}%`}}/></div></div>
      <div className="spec"><div className="v">{grade.name}</div><div className="k">Grade in the lab</div>
       <div className="gauge"><i style={{width:'100%',background:grade.grad}}/></div></div>
     </div>
     <div className="lab-actions">
      <button className="btn" aria-label="Press and hold bend test"
       onPointerDown={bendDown} onPointerUp={bendUp} onPointerLeave={bendUp} onPointerCancel={bendUp}
       onKeyDown={e=>{if(e.key===' '||e.key==='Enter')bendDown();}}
       onKeyUp={e=>{if(e.key===' '||e.key==='Enter')bendUp();}}>
       <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 17c6 0 15-1 18-9M3 17v3h18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
       Hold to bend</button>
      <button className="btn ghost" onClick={dropTest}>
       <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v11M7 10l5 5 5-5M4 21h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
       Drop test</button>
      <button className="btn ghost" onClick={copySpec}>
       <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="2.2"/><path d="M16 8V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>
       Copy demo spec</button>
     </div>
     <p className="lab-verdict" aria-live="polite">{verdict}</p>
     <p style={{marginTop:'.6rem'}}><Link href="/technology" style={{fontWeight:800,color:'var(--teal)'}}>Open the temperature lab →</Link></p>
    </div>
   </div>
  </div>
  <div className={`toast${toast?' show':''}`} role="status" aria-live="polite">{toast}</div>
 </section>);
}
