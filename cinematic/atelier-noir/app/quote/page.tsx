'use client';
import {Suspense,useEffect,useMemo,useRef,useState} from 'react';
import {useSearchParams} from 'next/navigation';
import Link from 'next/link';
import {GARMENTS,COLORS,PATTERNS,FABRICS,ACCESSORIES,inr,estimate,type GarmentId,type PatternId} from '@/lib/data';

function Select({label,value,options,onChange}:{label:string;value:string;options:{id:string;name:string}[];onChange:(id:string)=>void}){
 const [open,setOpen]=useState(false); const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const f=(e:MouseEvent)=>{if(ref.current&&!ref.current.contains(e.target as Node))setOpen(false);};
  document.addEventListener('mousedown',f);return()=>document.removeEventListener('mousedown',f);},[]);
 const cur=options.find(o=>o.id===value);
 return <div className="field" ref={ref}><label>{label}</label>
  <button type="button" className="select-btn" onClick={()=>setOpen(o=>!o)} aria-expanded={open}>
   <span>{cur?.name}</span>
   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
     style={{transform:open?'rotate(180deg)':'none',transition:'.3s'}}><path d="m6 9 6 6 6-6"/></svg></button>
  {open&&<div className="select-menu">{options.map(o=>
   <button key={o.id} type="button" className={o.id===value?'on':''}
     onClick={()=>{onChange(o.id);setOpen(false);}}>{o.name}</button>)}</div>}
 </div>;
}
function Inner(){
 const q=useSearchParams();
 const [garment,setGarment]=useState<GarmentId>((GARMENTS.find(g=>g.id===q.get('garment'))?.id)||'gown');
 const [color,setColor]=useState(q.get('color')&&COLORS.some(c=>c.id===q.get('color'))?q.get('color')!:'violet');
 const [pattern,setPattern]=useState<PatternId>((PATTERNS.find(p=>p.id===q.get('pattern'))?.id)||'brocade');
 const [fabricId,setFabricId]=useState(q.get('fabric')&&FABRICS.some(f=>f.id===q.get('fabric'))?q.get('fabric')!:'silk');
 const [timeline,setTimeline]=useState('standard');
 const [name,setName]=useState('');const [phone,setPhone]=useState('');const [city,setCity]=useState('');
 const [errs,setErrs]=useState<Record<string,string>>({});
 const [sent,setSent]=useState<string|null>(null);
 const fabric=FABRICS.find(f=>f.id===fabricId)!;
 const acc=(q.get('acc')||'belt,brooch').split(',').filter(a=>ACCESSORIES.some(x=>x.id===a));
 const price=useMemo(()=>estimate(garment,fabric.mult,pattern,acc)+(timeline==='express'?6000:0),[garment,fabric,pattern,timeline]); // eslint-disable-line
 useEffect(()=>{document.body.style.overflow=sent?'hidden':'';return()=>{document.body.style.overflow='';};},[sent]);
 const submit=(e:React.FormEvent)=>{
  e.preventDefault();const er:Record<string,string>={};
  if(name.trim().length<2)er.name='Please tell us your name.';
  if(!/^[+\d][\d\s-]{9,14}$/.test(phone.trim()))er.phone='Please enter a valid phone / WhatsApp number.';
  if(city.trim().length<2)er.city='Please enter your city for the fitting.';
  setErrs(er);
  if(Object.keys(er).length===0)setSent('AN-'+Math.random().toString(36).slice(2,8).toUpperCase());
 };
 return <>
  <div className="page-hero"><p className="eyebrow">Get a Quote</p>
   <h1>From floating cloth to fitted garment.</h1>
   <p>Tell us the design and where to fit you. The estimate updates live — demo pricing, final quote after measurement.</p></div>
  <section className="section" style={{paddingTop:'1.5rem'}}><div className="quote-grid">
   <form className="form-card" onSubmit={submit} noValidate>
    <Select label="Garment" value={garment} options={GARMENTS} onChange={id=>setGarment(id as GarmentId)}/>
    <Select label="Colour" value={color} options={COLORS} onChange={setColor}/>
    <Select label="Fabric" value={fabricId} options={FABRICS} onChange={setFabricId}/>
    <Select label="Pattern" value={pattern} options={PATTERNS} onChange={id=>setPattern(id as PatternId)}/>
    <Select label="Timeline" value={timeline} onChange={setTimeline}
      options={[{id:'standard',name:'Standard — made to measure'},{id:'express',name:'Express — priority atelier (+₹6,000)'}]}/>
    <div className="field"><label>Your name</label>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Ayesha Khan" autoComplete="name"/>
      {errs.name&&<p className="err">{errs.name}</p>}</div>
    <div className="field"><label>Phone / WhatsApp</label>
      <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 …" inputMode="tel" autoComplete="tel"/>
      {errs.phone&&<p className="err">{errs.phone}</p>}</div>
    <div className="field"><label>City</label>
      <input value={city} onChange={e=>setCity(e.target.value)} placeholder="e.g. Gurugram" autoComplete="address-level2"/>
      {errs.city&&<p className="err">{errs.city}</p>}</div>
    <button type="submit" className="btn-primary full">Request My Quote</button>
    <p className="muted" style={{marginTop:'1rem',fontSize:'.88rem'}}>Demo form — nothing is sent anywhere. In a live store this would reach the atelier on WhatsApp/email.</p>
   </form>
   <aside className="summary-card"><p className="eyebrow">Your Design</p><h2>Estimate Summary</h2>
    <div className="sum-row"><span>Garment</span><strong>{GARMENTS.find(g=>g.id===garment)!.name}</strong></div>
    <div className="sum-row"><span>Colour</span><strong>{COLORS.find(c=>c.id===color)!.name}</strong></div>
    <div className="sum-row"><span>Fabric</span><strong>{fabric.name}</strong></div>
    <div className="sum-row"><span>Pattern</span><strong>{PATTERNS.find(p=>p.id===pattern)!.name}</strong></div>
    <div className="sum-row"><span>Accessories</span><strong>{acc.length?ACCESSORIES.filter(a=>acc.includes(a.id)).map(a=>a.name).join(', '):'None'}</strong></div>
    <div className="sum-row"><span>Timeline</span><strong>{timeline==='express'?'Express':'Standard'}</strong></div>
    <div className="sum-total"><span>Live estimate*</span><strong>{inr(price)}</strong></div>
    <p className="muted" style={{marginTop:'.8rem',fontSize:'.88rem'}}>* Demo price. Final quote after measurement &amp; fabric confirmation.</p>
    <Link className="btn-ghost" href="/studio" style={{marginTop:'1.2rem'}}>Back to 3D Studio</Link>
   </aside>
  </div></section>
  {sent&&<div className="modal-wrap" role="dialog" aria-modal="true">
    <button type="button" className="modal-scrim" aria-label="Close" onClick={()=>setSent(null)}/>
    <div className="modal">
     <div className="seal"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m4 12.5 5 5L20 6.5"/></svg></div>
     <h2>Request received, {name.split(' ')[0]}.</h2>
     <p>Your {GARMENTS.find(g=>g.id===garment)!.name} in {COLORS.find(c=>c.id===color)!.name} is noted. Estimated {inr(price)} (demo). The atelier would confirm your fitting in {city} shortly.</p>
     <div className="ref">Reference · {sent}</div>
     <button type="button" className="btn-primary" onClick={()=>setSent(null)}>Done</button>
    </div></div>}
 </>;
}
export default function Quote(){
 return <Suspense fallback={<div className="page-hero"><p className="muted">Preparing…</p></div>}><Inner/></Suspense>;
}
