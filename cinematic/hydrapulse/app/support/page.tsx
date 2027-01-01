'use client';
import { useState } from 'react';

const FAQ=[
 ['Is this a real store?','No — HydraPulse is a concept demo built to show cinematic 3D product storytelling. Prices, figures and checkout are illustrative and nothing is shipped.'],
 ['How do I change the temperature on the label?','Use the temperature lab on the home, features or technology page. The + and − buttons and the 19°C / 42°C presets update the 3D bottle label instantly.'],
 ['How long does the filter last?','In the demo story, one carbon cartridge lasts about 90 days and counts litres as you drink. The filter tab in the lab shows the demo estimate.'],
 ['Can I rotate the bottle?','Yes — drag sideways on any bottle on the site. On the technology page you can also pull the four layers apart with the explode slider.'],
 ['What if my demo order goes wrong?','It cannot: the demo checkout takes no payment and stores nothing. Refresh and the bag is exactly where you left it in this tab.'],
];
const TOPICS=['Bottle care','Filter & refills','Demo order help','Something else'];
export default function Support(){
 const [open,setOpen]=useState(0);const [topic,setTopic]=useState(TOPICS[0]);const [dd,setDd]=useState(false);
 const [form,setForm]=useState({name:'',email:'',msg:''});const [bad,setBad]=useState<string[]>([]);const [sent,setSent]=useState(false);
 const send=()=>{const b:string[]=[];if(form.name.trim().length<2)b.push('name');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))b.push('email');
  if(form.msg.trim().length<10)b.push('msg');setBad(b);if(!b.length)setSent(true)};
 const field=(k:keyof typeof form,label:string,ph:string,area=false)=>(
  <label className={`field${bad.includes(k)?' bad':''}`}><span>{label}</span>
   {area?<textarea rows={4} value={form[k]} placeholder={ph} onChange={e=>setForm({...form,[k]:e.target.value})}/>
    :<input value={form[k]} placeholder={ph} onChange={e=>setForm({...form,[k]:e.target.value})} autoComplete="off"/>}
   {bad.includes(k)&&<em className="err">Please add a valid {label.toLowerCase()}.</em>}</label>);
 return(<div className="page">
  <header className="page-hero"><span className="eyebrow">Support</span>
   <h1>Care for the bottle.<br/><em>Answers for you.</em></h1>
   <p>Honest demo answers first, then a working contact form — it validates on this page and sends nothing anywhere.</p></header>
  <div className="support-grid">
   <div className="accordion">
    {FAQ.map(([q,a],i)=>(
     <div className={`acc${open===i?' open':''}`} key={q}>
      <button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}><span>{q}</span><i className="acc-icon"/></button>
      <div className="acc-body"><p>{a}</p></div>
     </div>))}
   </div>
   <div className="contact-card">
    {sent?(
     <div className="success"><span className="success-ring"><svg width="34" height="34" viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="#5eead4" strokeWidth="2.6" strokeLinecap="round"/></svg></span>
      <h3>Thank you, {form.name.split(' ')[0]}.</h3>
      <p>Your “{topic}” message passed validation on this demo page. Nothing was sent or stored.</p>
      <button className="btn ghost" onClick={()=>{setSent(false);setForm({name:'',email:'',msg:''})}}>Write another</button></div>
    ):(<>
     <h3>Ask HydraPulse</h3>
     {field('name','Your name','Your name')}
     {field('email','Email','you@example.com')}
     <div className="field"><span>Topic</span>
      <div className={`dd${dd?' open':''}`}>
       <button className="dd-btn" aria-haspopup="listbox" aria-expanded={dd} onClick={()=>setDd(!dd)}>{topic}<i/></button>
       {dd&&<div className="dd-list" role="listbox">{TOPICS.map(t=>(
        <button key={t} role="option" aria-selected={topic===t} className={topic===t?'on':''}
         onClick={()=>{setTopic(t);setDd(false)}}>{t}</button>))}</div>}
      </div></div>
     {field('msg','Message','Tell us what your bottle is doing…',true)}
     <button className="btn primary wide" onClick={send}>Send to HydraPulse</button>
     <p className="demo-note">Demo form — custom validation, no browser popups, nothing leaves this page.</p>
    </>)}
   </div>
  </div>
 </div>);
}
