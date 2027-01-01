'use client';
import {useEffect,useRef,useState} from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {GARMENTS,COLORS,PATTERNS,ACCESSORIES,FABRICS,inr,estimate,type GarmentId,type PatternId} from '@/lib/data';
const Scene=dynamic(()=>import('./Scene'),{ssr:false,loading:()=><div className="canvas-loading">Preparing the atelier…</div>});

export default function Configurator({initial}:{initial?:{garment?:string;color?:string;pattern?:string}}){
 const [garment,setGarment]=useState<GarmentId>((GARMENTS.find(g=>g.id===initial?.garment)?.id)||'gown');
 const [color,setColor]=useState(COLORS.find(c=>c.id===initial?.color)||COLORS[0]);
 const [pattern,setPattern]=useState<PatternId>((PATTERNS.find(p=>p.id===initial?.pattern)?.id)||'brocade');
 const [fabric,setFabric]=useState(FABRICS[0]);
 const [acc,setAcc]=useState<string[]>(['belt','brooch']);
 const [auto,setAuto]=useState(true);
 const angleRef=useRef<HTMLSpanElement>(null);
 const spin=useRef(0),tilt=useRef(0),zoom=useRef(5.6);
 const drag=useRef<{x:number;y:number;v:number;on:boolean}>({x:0,y:0,v:0,on:false});
 const autoRef=useRef(auto); autoRef.current=auto;
 useEffect(()=>{
  let raf=0,last=performance.now();
  const loop=(now:number)=>{
   const dt=Math.min(50,now-last);last=now;
   if(!drag.current.on){
    if(Math.abs(drag.current.v)>0.0004){spin.current+=drag.current.v*dt;drag.current.v*=Math.pow(0.92,dt/16);}
    else if(autoRef.current)spin.current+=dt*0.00028;
   }
   if(angleRef.current)angleRef.current.textContent=Math.round(((spin.current*180/Math.PI)%360+360)%360)+'°';
   raf=requestAnimationFrame(loop);
  };
  raf=requestAnimationFrame(loop);return()=>cancelAnimationFrame(raf);
 },[]);
 const down=(e:React.PointerEvent)=>{drag.current={x:e.clientX,y:e.clientY,v:0,on:true};(e.target as HTMLElement).setPointerCapture?.(e.pointerId);};
 const move=(e:React.PointerEvent)=>{
  if(!drag.current.on)return;
  const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;
  spin.current+=dx*0.011; drag.current.v=dx*0.00065;
  tilt.current=Math.max(-0.32,Math.min(0.32,tilt.current+dy*0.003));
  drag.current.x=e.clientX;drag.current.y=e.clientY;
 };
 const up=()=>{drag.current.on=false;};
 const toggle=(id:string)=>setAcc(a=>a.includes(id)?a.filter(x=>x!==id):[...a,id]);
 const price=estimate(garment,fabric.mult,pattern,acc);
 const g=GARMENTS.find(x=>x.id===garment)!;
 return <div className="config">
  <div className="config-stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
    role="application" aria-label="3D garment viewer. Drag to rotate 360 degrees.">
   <Scene spin={spin} tilt={tilt} zoom={zoom} type={garment} color={color.hex} pattern={pattern} accessories={acc}/>
   <div className="stage-hud top">
     <span className="hud-chip">{g.name}</span>
     <span className="hud-chip gold" ref={angleRef}>0°</span>
   </div>
   <div className="stage-hud bottom">
     <span className="drag-hint">
       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 12H3m0 0 3-3M3 12l3 3M16 12h5m0 0-3-3m3 3-3 3"/></svg>
       Drag to rotate 360°
     </span>
     <div className="stage-btns">
       <button type="button" aria-label="Zoom in" onClick={()=>zoom.current=Math.max(4,zoom.current-0.6)}>+</button>
       <button type="button" aria-label="Zoom out" onClick={()=>zoom.current=Math.min(8,zoom.current+0.6)}>−</button>
       <button type="button" className={auto?'on':''} onClick={()=>setAuto(a=>!a)}>{auto?'Auto-rotate on':'Auto-rotate'}</button>
       <button type="button" onClick={()=>{spin.current=0;tilt.current=0;zoom.current=5.6;}}>Reset view</button>
     </div>
   </div>
  </div>
  <aside className="config-panel">
   <p className="eyebrow">3D Studio — Live Configurator</p>
   <h2>{g.name}</h2><p className="muted">{g.sub} · Made to measure in {g.days}</p>
   <h3>Garment</h3>
   <div className="seg">{GARMENTS.map(x=><button key={x.id} type="button" className={garment===x.id?'on':''}
     onClick={()=>setGarment(x.id)}>{x.name.replace('Noir ','').replace('Atelier ','').replace('Violet ','')}</button>)}</div>
   <h3>Colour — <span className="gold-text">{color.name}</span></h3>
   <div className="swatches">{COLORS.map(c=><button key={c.id} type="button" title={c.name} aria-label={c.name}
     className={'swatch'+(color.id===c.id?' on':'')} style={{background:`radial-gradient(circle at 32% 28%, ${c.hex}dd, ${c.hex})`}}
     onClick={()=>setColor(c)}/>)}</div>
   <h3>Fabric</h3>
   <div className="chip-grid">{FABRICS.map(f=><button key={f.id} type="button" className={'chip'+(fabric.id===f.id?' on':'')}
     onClick={()=>setFabric(f)}>{f.name}</button>)}</div>
   <h3>Pattern</h3>
   <div className="chip-grid">{PATTERNS.map(p=><button key={p.id} type="button" className={'chip'+(pattern===p.id?' on':'')}
     onClick={()=>setPattern(p.id)}>{p.name}{p.add?` +${inr(p.add)}`:''}</button>)}</div>
   <h3>Accessories</h3>
   <div className="chip-grid">{ACCESSORIES.map(a=><button key={a.id} type="button" className={'chip'+(acc.includes(a.id)?' on':'')}
     onClick={()=>toggle(a.id)}>{acc.includes(a.id)?'✓ ':''}{a.name} +{inr(a.add)}</button>)}</div>
   <div className="estimate">
     <div><span>Live estimate</span><strong>{inr(price)}</strong></div>
     <small>Demo price for illustration. Final quote after measurement &amp; fabric confirmation.</small>
   </div>
   <Link className="btn-primary full" href={`/quote?garment=${garment}&color=${color.id}&pattern=${pattern}&fabric=${fabric.id}&acc=${acc.join(',')}`}>
     Get a Quote for This Design</Link>
  </aside>
 </div>;
}
