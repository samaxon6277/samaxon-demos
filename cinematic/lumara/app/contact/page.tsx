'use client';
import { useEffect, useRef, useState } from 'react';
const TOPICS=['Request a sample kit','Architecture project','Packaging project','Mobility project','Partnership','Something else'];
export default function Contact(){
 const [topic,setTopic]=useState(TOPICS[0]); const [dd,setDd]=useState(false);
 const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [msg,setMsg]=useState('');
 const [bad,setBad]=useState<Record<string,boolean>>({}); const [sent,setSent]=useState(false);
 const ddRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{const f=(e:MouseEvent)=>{if(ddRef.current&&!ddRef.current.contains(e.target as Node))setDd(false)};
  addEventListener('mousedown',f);return()=>removeEventListener('mousedown',f)},[]);
 const submit=(e:React.FormEvent)=>{e.preventDefault();
  const b={name:name.trim().length<2,email:!/.+@.+\..+/.test(email),msg:msg.trim().length<10};
  setBad(b); if(!Object.values(b).some(Boolean)) setSent(true);};
 return(<div className="page-hero">
  <span className="eyebrow">Contact</span>
  <h1>Tell us what you are building</h1>
  <p className="lead">Sample kits, project matching or partnership ideas — one short form and the right grade finds you. This demo form validates on the spot and sends nothing anywhere.</p>
  <div className="split" style={{marginTop:'2.8rem',alignItems:'start'}}>
   {sent?(<div className="card success" role="status">
     <div className="ring"><svg width="42" height="42" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
     <h3>Thank you, {name.split(' ')[0]}.</h3>
     <p>Your “{topic}” note is noted in this demo. In the live brand, a materials specialist would reply within two working days.</p>
     <div className="hero-cta" style={{justifyContent:'center'}}><button className="btn ghost" onClick={()=>{setSent(false);setMsg('');}}>Write another</button></div>
    </div>):(
   <form className="form card" noValidate onSubmit={submit}>
    <div className={`field${bad.name?' bad':''}`}><label htmlFor="f-name">Your name</label>
     <input id="f-name" value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Ayesha Khan" autoComplete="name"/>
     <p className="err">Please tell us your name (at least 2 letters).</p></div>
    <div className={`field${bad.email?' bad':''}`}><label htmlFor="f-email">Email</label>
     <input id="f-email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@studio.com" autoComplete="email"/>
     <p className="err">That email does not look complete — check for an @ and a domain.</p></div>
    <div className="field"><label id="dd-label">I am here to</label>
     <div className={`dropdown${dd?' open':''}`} ref={ddRef}>
      <button type="button" className="dd-btn" aria-haspopup="listbox" aria-expanded={dd} aria-labelledby="dd-label" onClick={()=>setDd(!dd)}>
       {topic}<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
      <div className="dd-list" role="listbox">{TOPICS.map(t=>(<button type="button" key={t} role="option" aria-selected={topic===t}
        className={`dd-opt${topic===t?' on':''}`} onClick={()=>{setTopic(t);setDd(false);}}>{t}{topic===t&&<span>✓</span>}</button>))}</div>
     </div></div>
    <div className={`field${bad.msg?' bad':''}`}><label htmlFor="f-msg">About your project</label>
     <textarea id="f-msg" rows={4} value={msg} onChange={e=>setMsg(e.target.value)} placeholder="What are you making, how big, and when do you need it?"/>
     <p className="err">Give us a little more detail (at least 10 characters).</p></div>
    <button className="btn" type="submit" style={{justifyContent:'center'}}>Send to Lumara</button>
   </form>)}
   <div>
    <div className="card"><h3>Sample studio</h3><p>Concept address for this demo: Lumara Materials Studio, Innovation District. Visits by appointment in the live brand.</p></div>
    <div className="card" style={{marginTop:'1.2rem'}}><h3>What happens next?</h3><p>1 · We match a grade and colour to your brief.<br/>2 · A sample kit ships with spec cards.<br/>3 · We tune the finish together in the lab.</p></div>
    <p style={{marginTop:'1.2rem'}}><span className="demo-tag">Concept demo · no data leaves this page</span></p>
   </div>
  </div>
 </div>);
}
