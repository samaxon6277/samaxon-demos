'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { colorOf, useStore } from './store';
const LINKS=[['Home','/'],['Features','/features'],['Technology','/technology'],['Shop','/shop'],['Support','/support']];
export function DropMark({size=30}:{size?:number}){
 return(<svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4c7 10 13 17.4 13 25a13 13 0 1 1-26 0c0-7.6 6-15 13-25Z" fill="none" stroke="#5eead4" strokeWidth="3.4"/><path d="M17 30c2.4 3.4 5.8 5 9.6 4.6" fill="none" stroke="#f0fdfa" strokeWidth="3" strokeLinecap="round"/></svg>);
}
const X=()=>(<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg>);
export function Nav(){
 const [open,setOpen]=useState(false);const [scrolled,setScrolled]=useState(false);const [hidden,setHidden]=useState(false);
 const {count,setBagOpen}=useStore();const path=usePathname();
 useEffect(()=>{let last=scrollY,acc=0,raf=0;const f=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const y=scrollY;setScrolled(y>40);const d=y-last;last=y;if(y<120){setHidden(false);acc=0;return}acc+=d;if(acc>16){setHidden(true);acc=0}else if(acc<-10){setHidden(false);acc=0}})};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 useEffect(()=>{document.body.classList.toggle('lock',open);const k=(e:KeyboardEvent)=>e.key==='Escape'&&setOpen(false);addEventListener('keydown',k);return()=>{document.body.classList.remove('lock');removeEventListener('keydown',k)}},[open]);
 return(<>
  <header className={`nav${scrolled?' scrolled':''}${hidden&&!open?' nav-hidden':''}`}>
   <Link className="logo" href="/" aria-label="HydraPulse home"><DropMark/>HYDRAPULSE</Link>
   <nav className="nav-links" aria-label="Primary">{LINKS.slice(1).map(([l,h])=><Link key={h} href={h} className={path===h?'on':''}>{l}</Link>)}</nav>
   <div className="nav-actions">
    <button className="bag-btn" aria-label={`Open bag, ${count} items`} onClick={()=>setBagOpen(true)}>
     <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2L5 8Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
     <span>Bag</span>{count>0&&<b>{count}</b>}
    </button>
    <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={()=>setOpen(true)}>MENU<span className="burger"><i/><i/><i/></span></button>
   </div>
  </header>
  <div className={`drawer-wrap${open?' open':''}`} aria-hidden={!open}>
   <div className="scrim" onClick={()=>setOpen(false)}/>
   <aside className="drawer" aria-label="Site menu">
    <div className="drawer-head"><span className="logo"><DropMark/>HYDRAPULSE</span>
     <button className="close-x" aria-label="Close menu" onClick={()=>setOpen(false)}><X/></button></div>
    {LINKS.map(([l,h],i)=>(<Link key={h} href={h} className={`drawer-link${path===h?' on':''}`} style={{transitionDelay:open?`${0.07*i+0.08}s`:'0s'}} onClick={()=>setOpen(false)}><span className="num">0{i+1}</span><span className="lbl">{l}</span><span className="arr">→</span></Link>))}
    <div className="drawer-foot">Because you deserve better hydration.<br/><span className="demo-tag">Concept demo · demo prices</span></div>
   </aside>
  </div>
 </>);
}
export function BagDrawer(){
 const {bag,bagOpen,setBagOpen,setQty,remove,clear}=useStore();
 const [view,setView]=useState<'cart'|'checkout'|'done'>('cart');
 const [form,setForm]=useState({name:'',email:'',address:''});const [bad,setBad]=useState<string[]>([]);
 const [order,setOrder]=useState('');
 const total=bag.reduce((a,b)=>a+b.qty*69,0);
 useEffect(()=>{document.body.classList.toggle('lock',bagOpen);const k=(e:KeyboardEvent)=>e.key==='Escape'&&setBagOpen(false);addEventListener('keydown',k);return()=>{document.body.classList.remove('lock');removeEventListener('keydown',k)}},[bagOpen]);
 useEffect(()=>{if(bagOpen&&view==='done')setView('cart')},[bagOpen]); // eslint-disable-line
 const close=()=>setBagOpen(false);
 const place=()=>{
  const b:string[]=[];if(form.name.trim().length<2)b.push('name');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))b.push('email');
  if(form.address.trim().length<8)b.push('address');setBad(b);
  if(b.length)return;
  setOrder(`HP-DEMO-${Math.floor(1000+Math.random()*9000)}`);setView('done');clear();
 };
 const field=(k:keyof typeof form,label:string,ph:string)=>(
  <label className={`field${bad.includes(k)?' bad':''}`}><span>{label}</span>
   <input value={form[k]} placeholder={ph} onChange={e=>setForm({...form,[k]:e.target.value})} autoComplete="off"/>
   {bad.includes(k)&&<em className="err">Please add a valid {label.toLowerCase()}.</em>}</label>);
 return(<div className={`drawer-wrap bag-wrap${bagOpen?' open':''}`} aria-hidden={!bagOpen}>
  <div className="scrim" onClick={close}/>
  <aside className="drawer bag-drawer" aria-label="Shopping bag">
   <div className="drawer-head"><span className="bag-title">{view==='done'?'Order placed':view==='checkout'?'Demo checkout':'Your bag'}</span>
    <button className="close-x" aria-label="Close bag" onClick={close}><X/></button></div>
   {view==='done'?(
    <div className="success"><span className="success-ring"><svg width="34" height="34" viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="#5eead4" strokeWidth="2.6" strokeLinecap="round"/></svg></span>
     <h3>Thank you, {form.name.split(' ')[0]||'friend'}.</h3>
     <p>Demo order <b>{order}</b> is confirmed on this page only. No payment was taken and nothing will be shipped — this is a concept demo.</p>
     <button className="btn primary" onClick={close}>Keep exploring</button></div>
   ):view==='checkout'?(
    <div className="checkout">
     <p className="demo-note">Demo checkout — no real payment, no real order.</p>
     {field('name','Full name','Your name')}{field('email','Email','you@example.com')}{field('address','Delivery address','House, street, city')}
     <div className="bag-total"><span>Total (demo)</span><b>${total}</b></div>
     <button className="btn primary wide" onClick={place}>Place demo order · ${total}</button>
     <button className="btn ghost wide" onClick={()=>setView('cart')}>Back to bag</button>
    </div>
   ):bag.length===0?(
    <div className="bag-empty"><DropMark size={54}/><h3>Your bag is thirsty.</h3><p>Add a HydraPulse Smart Bottle and it will appear here.</p>
     <Link className="btn primary" href="/shop" onClick={close}>Shop the bottle · $69 demo</Link></div>
   ):(
    <>
     <div className="bag-items">{bag.map(i=>{const c=colorOf(i.color);return(
      <div className="bag-item" key={i.color}>
       <span className="bag-swatch" style={{background:`linear-gradient(160deg,${c.sw},${c.dark})`}}><DropMark size={22}/></span>
       <div className="bag-meta"><b>HydraPulse Smart Bottle</b><span>{c.name} · 750 ml · demo</span>
        <div className="qty"><button aria-label="Decrease quantity" onClick={()=>setQty(i.color,i.qty-1)}>−</button><b>{i.qty}</b><button aria-label="Increase quantity" onClick={()=>setQty(i.color,i.qty+1)}>+</button></div></div>
       <div className="bag-price"><b>${i.qty*69}</b><button className="remove" onClick={()=>remove(i.color)}>Remove</button></div>
      </div>)})}</div>
     <div className="bag-total"><span>Subtotal (demo price)</span><b>${total}</b></div>
     <p className="demo-note">Free demo shipping. Taxes shown at real checkout — this one is only a demo.</p>
     <button className="btn primary wide" onClick={()=>setView('checkout')}>Checkout · ${total}</button>
     <button className="btn ghost wide" onClick={close}>Continue browsing</button>
    </>)}
  </aside>
 </div>);
}
export function Footer(){
 return(<footer className="footer">
  <div className="foot-grid">
   <div><span className="logo"><DropMark/>HYDRAPULSE</span>
    <p>Because you deserve better hydration. A concept smart-bottle demo — every price and figure on this site is illustrative.</p></div>
   <div><h4>Explore</h4>{LINKS.map(([l,h])=><Link key={h} href={h}>{l}</Link>)}</div>
   <div><h4>The bottle</h4><Link href="/shop">Smart Bottle Pro · $69 demo</Link><Link href="/technology">Temperature lab</Link><Link href="/features">Purity &amp; filter</Link><Link href="/support">Care &amp; support</Link></div>
  </div>
  <div className="foot-base"><span>© 2027 HydraPulse concept demo</span>
   <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">Crafted by SamaXon Digital Solutions</a></div>
 </footer>);
}
