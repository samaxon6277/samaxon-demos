'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
const ShapesScene=dynamic(()=>import('./ShapesScene'),{ssr:false});

const Daisy=({size=74,petal='#ffffff',core='#e9b44c',style}:{size?:number;petal?:string;core?:string;style?:React.CSSProperties})=>(
 <svg className="flower" width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden="true">
  {[0,45,90,135,180,225,270,315].map(a=><ellipse key={a} cx="50" cy="24" rx="13" ry="22" fill={petal} opacity=".92" transform={`rotate(${a} 50 50)`}/>)}
  <circle cx="50" cy="50" r="13" fill={core}/></svg>);
const Clover=({size=58,style}:{size?:number;style?:React.CSSProperties})=>(
 <svg className="flower" width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden="true">
  <circle cx="36" cy="36" r="22" fill="#57c98b"/><circle cx="64" cy="36" r="22" fill="#3cb371"/><circle cx="36" cy="64" r="22" fill="#3cb371"/><circle cx="64" cy="64" r="22" fill="#57c98b"/>
  <path d="M50 62 Q56 86 44 98" stroke="#2e8b57" strokeWidth="5" fill="none" strokeLinecap="round"/></svg>);
const Icon=({d,bg}:{d:string;bg:string})=>(<span className="ic" style={{background:bg}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d={d} stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/></svg></span>);

export default function Film(){
 const progress=useRef(0); const wrap=useRef<HTMLDivElement>(null);
 const [p,setP]=useState(0); const [ready,setReady]=useState(false);
 const [mobile,setMobile]=useState(false);
 useEffect(()=>{
  setMobile(matchMedia('(max-width:900px)').matches); /* Portrait tablets too: the shapes sit below the copy. */
  /* No blocking preloader: copy paints immediately, words rise on mount. */
  const raf=requestAnimationFrame(()=>requestAnimationFrame(()=>setReady(true)));
  return()=>cancelAnimationFrame(raf);
 },[]);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis({lerp:.085,smoothWheel:true});
  lenis.on('scroll',ScrollTrigger.update);
  const syncNative=()=>{if(Math.abs(scrollY-lenis.scroll)>240)lenis.scrollTo(scrollY,{immediate:true});};
  addEventListener('scroll',syncNative,{passive:true});
  const raf=(t:number)=>lenis.raf(t*1000);
  gsap.ticker.add(raf); /* Default lag smoothing: no jump when returning to the tab. */
  /* Update React state only when the phase or counter changes — re-rendering
     the whole hero on every scroll frame was the main source of stutter.
     The 3D scene reads progress smoothly from the ref on every frame. */
  let lastKey='';
  const st=ScrollTrigger.create({trigger:wrap.current,start:'top top',end:'bottom bottom',scrub:true,
   onUpdate:self=>{progress.current=self.progress;const q=self.progress;
    const ph=q<.14?0:q<.38?1:q<.62?2:q<.85?3:4;
    const c=Math.round(71*Math.min(1,Math.max(0,(q-.36)/.14)));
    const key=ph+':'+c;
    if(key!==lastKey){lastKey=key;setP(q);}}});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  return()=>{st.kill();io.disconnect();removeEventListener('scroll',syncNative);gsap.ticker.remove(raf);lenis.destroy();};
 },[]);
 const phase=p<.14?0:p<.38?1:p<.62?2:p<.85?3:4;
 const cnt=(from:number,to:number,a:number,b:number)=>Math.round(from+(to-from)*Math.min(1,Math.max(0,(p-a)/(b-a))));
 const words=['Innovative','material','for','a','sustainable','future'];
 return(<>
  <div className={`film${ready?' ready':''}`} ref={wrap}>
   <div className="film-sticky">
    <div className="cloud" style={{width:520,height:300,left:'-6%',top:'6%'}}/>
    <div className="cloud" style={{width:640,height:340,right:'-8%',bottom:'2%'}}/>
    <div className="film-canvas"><ShapesScene progress={progress} mobile={mobile}/></div>
    <Daisy style={{left:'44%',top:'13%',opacity:phase===0?1:0,transition:'opacity .7s'}}/>
    <Daisy size={46} petal="#ffd9e8" core="#f2604c" style={{left:'6%',bottom:'16%',animationDelay:'1.2s',opacity:phase===0?1:0,transition:'opacity .7s'}}/>
    <Clover style={{right:'30%',bottom:'12%',animationDelay:'.6s',opacity:phase===0?1:0,transition:'opacity .7s'}}/>
    {/* Scene 1 hero */}
    <div className="hero-copy" style={{opacity:phase===0?1:0,transform:`translateY(${phase===0?-52:-64}%)`,transition:'opacity .7s,transform .7s',pointerEvents:phase===0?'auto':'none'}}>
     <span className="eyebrow fade-up">Lumara · Sustainable Material</span>
     <h1>{words.map((w,i)=>(<span className="w" key={i}><span style={{transitionDelay:`${.15+i*.11}s`}}>{w==='sustainable'?<em>{w}</em>:w}&nbsp;</span></span>))}</h1>
     <p className="fade-up" style={{transitionDelay:'.85s'}}>Glassy, feather-light and grown from what the world throws away. Scroll — and watch the shapes take their journey.</p>
     <div className="hero-cta fade-up" style={{transitionDelay:'1s'}}>
      <Link className="btn" href="/material">Explore the material</Link>
      <Link className="btn ghost" href="/applications">See applications</Link></div>
    </div>
    <div className="feature-stack" style={{opacity:phase===0?1:0,transition:'opacity .6s',pointerEvents:phase===0?'auto':'none'}}>
     {[
      ['M12 3v18M5 8c4 0 7 3 7 7M19 8c-4 0-7 3-7 7','linear-gradient(140deg,#12a5a0,#57c98b)','Grown, not mined','Bio-based feedstock from agricultural residue and captured carbon.'],
      ['M4 14c5-7 11-7 16 0M6 19h12','linear-gradient(140deg,#e9b44c,#f2604c)','Feather-light, seriously strong','Up to 40% lighter than the materials it replaces in demo testing.'],
      ['M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5','linear-gradient(140deg,#7b6cf0,#7fd4e8)','Made to return','Every grade is designed for take-back, re-melt and rebirth.'],
     ].map(([d,bg,t,x],i)=>(<div className="fcard" key={t} style={{transitionDelay:`${.7+i*.18}s`}}><Icon d={d} bg={bg}/><h3>{t}</h3><p>{x}</p></div>))}
    </div>
    {/* Scene 2 orbit */}
    <div className={`panel left${phase===1?' show':''}`}>
     <span className="eyebrow">01 · The Journey</span><h2>Shapes in orbit, ideas in motion</h2>
     <p>Every Lumara grade begins as a simple form — a ring, a spiral, a sphere. As you scroll, they travel around you the way raw residue travels through our process: sorted, softened, reborn.</p>
     <p style={{marginTop:'1rem'}}><span className="chip">Bio-feedstock</span> <span className="chip">Low-heat forming</span> <span className="chip">Zero virgin plastic</span></p>
    </div>
    {/* Scene 3 counters */}
    <div className={`panel center${phase===2?' show':''}`}>
     <span className="eyebrow">02 · One Material, Measured</span><h2>The sphere takes centre stage</h2>
     <div className="counters">
      <div className="counter-item"><div className="big">{cnt(0,71,.36,.5)}%</div><div className="lbl">CO₂ saved vs baseline</div></div>
      <div className="counter-item"><div className="big">{cnt(0,92,.36,.5)}%</div><div className="lbl">Recycled content</div></div>
      <div className="counter-item"><div className="big">{cnt(0,61,.36,.5)}<small style={{fontSize:'.45em'}}> MPa</small></div><div className="lbl">Peak strength</div></div>
     </div>
     <p style={{marginTop:'1.2rem'}}><span className="demo-tag">Demo figures · illustrative</span></p>
    </div>
    {/* Scene 4 layers */}
    <div className={`panel right${phase===3?' show':''}`}>
     <span className="eyebrow">03 · Inside the Material</span><h2>Four layers, one calm surface</h2>
     <p>The shapes stack into Lumara's anatomy — a glassy skin, a mineral heart, a flexible ribbon core and a living green base. Keep scrolling to see them settle, or pull the layers apart below.</p>
     <div className="hero-cta"><Link className="btn" href="/technology">Inside the lab</Link></div>
    </div>
    {/* Scene 5 settle */}
    <div className={`panel center${phase===4?' show':''}`} style={{top:'auto',bottom:'10%'}}>
     <span className="eyebrow">04 · Ready When You Are</span><h2>Light on the planet.<br/>Heavy on possibility.</h2>
     <div className="hero-cta" style={{justifyContent:'center'}}><Link className="btn" href="/contact">Start a project</Link><Link className="btn ghost" href="/sustainability">Our footprint</Link></div>
    </div>
    <div className={`fish-hint${phase===0?'':' gone'}`} aria-hidden={phase!==0}>
     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12c3.2-4.4 7-6.6 11-6.6 3 0 5.4 1.4 7 3.4-1 1.2-2.2 2-3.6 2.4 1.4.4 2.6 1.2 3.6 2.4-1.6 2-4 3.4-7 3.4-4 0-7.8-2.2-11-6.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><circle cx="8" cy="10.6" r="1.15" fill="currentColor"/><path d="M13.5 7.2c1.2 1.6 1.2 7.6 0 9.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
     <span>{mobile?'Tap near a shape — it darts away like a fish, then drifts back.':'Move close or click — the shapes dart away like fish, then drift back.'}</span>
    </div>
    <div className="progress-rail">{[0,1,2,3,4].map(i=><i key={i} className={phase===i?'on':''}/>)}</div>
    {phase===0&&<div className="scroll-hint"><span className="mouse"><i/></span>SCROLL</div>}
   </div>
  </div>
 </>);
}
