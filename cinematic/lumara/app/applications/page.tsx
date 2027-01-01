'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { APPS, CATS } from '@/components/data';
export default function Applications(){
 const [cat,setCat]=useState('All'); const [open,setOpen]=useState<typeof APPS[number]|null>(null);
 useEffect(()=>{document.body.classList.toggle('lock',!!open);
  const k=(e:KeyboardEvent)=>e.key==='Escape'&&setOpen(null);addEventListener('keydown',k);
  return()=>{document.body.classList.remove('lock');removeEventListener('keydown',k)}},[open]);
 const list=APPS.filter(a=>cat==='All'||a.cat===cat);
 return(<>
  <div className="page-hero">
   <span className="eyebrow">Applications</span>
   <h1>One material, eight everyday miracles</h1>
   <p className="lead">Filter by world, then open any story. Every figure inside is labelled demo data for this concept.</p>
   <div className="tabs" role="tablist" aria-label="Application categories">
    {CATS.map(c=><button key={c} role="tab" aria-selected={cat===c} className={`tab${cat===c?' on':''}`} onClick={()=>setCat(c)}>{c}</button>)}
   </div>
   <p aria-live="polite" style={{color:'var(--ink2)',fontWeight:700}}>{list.length} application{list.length!==1?'s':''} in {cat}</p>
   <div className="cards">
    {list.map(a=>(<button key={a.id} className="card" onClick={()=>setOpen(a)} aria-haspopup="dialog">
     <div className="art" style={{background:`radial-gradient(240px 160px at 28% 22%,#ffffffb8,transparent),${a.grad}`}}/>
     <span className="chip" style={{marginTop:'1.1rem'}}>{a.cat}</span>
     <h3>{a.name}</h3><p>{a.desc}</p>
     <p style={{marginTop:'1rem',fontWeight:800,color:'var(--teal)'}}>Open story →</p></button>))}
   </div>
  </div>
  <div className={`modal-wrap${open?' open':''}`} role="dialog" aria-modal="true" aria-hidden={!open}>
   <div className="scrim" style={{opacity:open?1:0}} onClick={()=>setOpen(null)}/>
   {open&&(<div className="modal">
    <button className="close-x" aria-label="Close story" onClick={()=>setOpen(null)}>
     <svg width="18" height="18" viewBox="0 0 18 18"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg></button>
    <div className="art" style={{height:190,borderRadius:20,background:`radial-gradient(320px 200px at 28% 22%,#ffffffb8,transparent),${open.grad}`}}/>
    <span className="chip" style={{marginTop:'1.3rem'}}>{open.cat}</span>
    <h3>{open.name}</h3><p>{open.detail}</p>
    <p style={{marginTop:'1.1rem'}}><span className="demo-tag">Demo story · illustrative figures</span></p>
    <div className="hero-cta"><Link className="btn" href="/contact" onClick={()=>setOpen(null)}>Build this with us</Link></div>
   </div>)}
  </div>
 </>);
}
