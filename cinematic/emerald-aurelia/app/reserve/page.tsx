'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { rooms, offers, inr } from '@/lib/data';
import { Reveal, Icon, icons } from '@/components/ui';
import { PageHero } from '@/components/Chrome';
import { lockScroll } from '@/components/SmoothScroll';

const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DOW=['Su','Mo','Tu','We','Th','Fr','Sa'];
const DISCOUNT:Record<string,number>={ AURELIA3:33, GOLDEN25:25, ESCAPE20:20, FAMILY:10 };
const sameDay=(a:Date|null,b:Date|null)=>!!a&&!!b&&a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
const fmt=(d:Date|null)=>d?`${d.getDate()} ${MONTHS[d.getMonth()].slice(0,3)} ${d.getFullYear()}`:'—';

function ReserveInner(){
  const params=useSearchParams();
  const today=useMemo(()=>{ const t=new Date(); t.setHours(0,0,0,0); return t; },[]);
  const [roomId,setRoomId]=useState(params.get('room')||rooms[0].id);
  const [checkIn,setCheckIn]=useState<Date|null>(null);
  const [checkOut,setCheckOut]=useState<Date|null>(null);
  const [viewMonth,setViewMonth]=useState(()=>new Date(today.getFullYear(),today.getMonth(),1));
  const [adults,setAdults]=useState(2);
  const [children,setChildren]=useState(0);
  const [code,setCode]=useState((params.get('offer')||'').toUpperCase());
  const [codeMsg,setCodeMsg]=useState('');
  const [name,setName]=useState(''); const [phone,setPhone]=useState(''); const [email,setEmail]=useState(''); const [notes,setNotes]=useState('');
  const [errors,setErrors]=useState<Record<string,string>>({});
  const [success,setSuccess]=useState(false);

  const room=rooms.find(r=>r.id===roomId)||rooms[0];
  const nights=checkIn&&checkOut?Math.round((checkOut.getTime()-checkIn.getTime())/86400000):0;
  const extraGuests=Math.max(0,adults+children-2);
  const roomTotal=nights*room.price;
  const guestFee=nights*extraGuests*1500;
  const discountPct=DISCOUNT[code]||0;
  const discount=Math.round((roomTotal+guestFee)*discountPct/100);
  const taxes=Math.round((roomTotal+guestFee-discount)*0.12);
  const total=roomTotal+guestFee-discount+taxes;

  useEffect(()=>{ lockScroll(success); return ()=>lockScroll(false); },[success]);

  const pickDay=(d:Date)=>{
    if(!checkIn||(checkIn&&checkOut)){ setCheckIn(d); setCheckOut(null); }
    else if(d.getTime()>checkIn.getTime()) setCheckOut(d);
    else { setCheckIn(d); setCheckOut(null); }
    setErrors(e=>({...e,dates:''}));
  };
  const applyCode=()=>{
    const c=code.trim().toUpperCase(); setCode(c);
    if(!c){ setCodeMsg(''); return; }
    setCodeMsg(DISCOUNT[c]?`Applied — ${DISCOUNT[c]}% off your estimate.`:'That code is not a demo offer. Try AURELIA3 or GOLDEN25.');
  };
  const submit=()=>{
    const e:Record<string,string>={};
    if(!checkIn||!checkOut) e.dates='Please pick your check-in and check-out dates on the calendar.';
    if(name.trim().length<3) e.name='Please enter your full name.';
    if(phone.replace(/\D/g,'').length<10) e.phone='Please enter a valid 10-digit WhatsApp number.';
    if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email='That email does not look right — please check it.';
    setErrors(e);
    if(Object.keys(e).length===0) setSuccess(true);
    else document.querySelector('.field-error')?.scrollIntoView({behavior:'smooth',block:'center'});
  };

  const firstDow=new Date(viewMonth.getFullYear(),viewMonth.getMonth(),1).getDay();
  const daysInMonth=new Date(viewMonth.getFullYear(),viewMonth.getMonth()+1,0).getDate();
  const canPrev=viewMonth.getTime()>new Date(today.getFullYear(),today.getMonth(),1).getTime();
  const maxMonth=new Date(today.getFullYear(),today.getMonth()+11,1);
  const canNext=viewMonth.getTime()<maxMonth.getTime();

  const Stepper=({label,sub,val,set,min,max}:{label:string;sub:string;val:number;set:(n:number)=>void;min:number;max:number})=>(
    <div className="stepper">
      <div><b>{label}</b><small>{sub}</small></div>
      <div className="stepper-ctl">
        <button onClick={()=>set(Math.max(min,val-1))} disabled={val<=min} aria-label={`Decrease ${label}`}>−</button>
        <span>{val}</span>
        <button onClick={()=>set(Math.min(max,val+1))} disabled={val>=max} aria-label={`Increase ${label}`}>+</button>
      </div>
    </div>
  );

  return (
    <>
      <PageHero kicker="Contact & Reserve" title="Reserve your golden evening" sub="Pick a room, choose dates on our custom calendar, add guests — the price estimate updates live. Demo prices, no real payment."/>
      <section className="section">
        <div className="contact-cards">
          {[
            {ic:icons.phone,t:'Call / WhatsApp (Demo)',d:'+91 00000 00000 — demo number placeholder'},
            {ic:icons.mail,t:'Email (Demo)',d:'stay@emerald-aurelia.demo'},
            {ic:icons.pin,t:'Visit (Demo)',d:'Aurelia Gardens Road, Demo City · Front desk 24 hours'},
          ].map((c,i)=>(
            <Reveal key={c.t} delay={i*100}><div className="contact-card">
              <div className="ic"><Icon d={c.ic} size={24}/></div><h3>{c.t}</h3><p>{c.d}</p>
            </div></Reveal>
          ))}
        </div>

        <div className="reserve-grid">
          <div style={{display:'flex',flexDirection:'column',gap:30}}>
            <Reveal><div className="panel">
              <h3>1 · Choose your stay</h3>
              <p className="panel-sub">Demo nightly prices, breakfast included.</p>
              <div className="room-pick">
                {rooms.map(r=>(
                  <button key={r.id} className={`room-opt ${roomId===r.id?'on':''}`} onClick={()=>setRoomId(r.id)} aria-pressed={roomId===r.id}>
                    <b>{r.name}</b><span>{r.type} · {r.size} m² · up to {r.guests} guests</span>
                    <em>{inr(r.price)} / night</em>
                  </button>
                ))}
              </div>
            </div></Reveal>

            <Reveal><div className="panel">
              <h3>2 · Pick your dates</h3>
              <p className="panel-sub">Tap check-in, then check-out. Past dates are locked.</p>
              <div className="calendar">
                <div className="cal-head">
                  <b>{MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}</b>
                  <div className="cal-nav">
                    <button disabled={!canPrev} onClick={()=>setViewMonth(new Date(viewMonth.getFullYear(),viewMonth.getMonth()-1,1))} aria-label="Previous month">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M15 5l-7 7 7 7"/></svg>
                    </button>
                    <button disabled={!canNext} onClick={()=>setViewMonth(new Date(viewMonth.getFullYear(),viewMonth.getMonth()+1,1))} aria-label="Next month">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M9 5l7 7-7 7"/></svg>
                    </button>
                  </div>
                </div>
                <div className="cal-grid">
                  {DOW.map(d=><div key={d} className="cal-dow">{d}</div>)}
                  {Array.from({length:firstDow},(_,i)=><div key={'b'+i}/>)}
                  {Array.from({length:daysInMonth},(_,i)=>{
                    const d=new Date(viewMonth.getFullYear(),viewMonth.getMonth(),i+1);
                    const past=d.getTime()<today.getTime();
                    const sel=sameDay(d,checkIn)||sameDay(d,checkOut);
                    const inRange=!!checkIn&&!!checkOut&&d.getTime()>checkIn.getTime()&&d.getTime()<checkOut.getTime();
                    return (
                      <button key={i} disabled={past} onClick={()=>pickDay(d)}
                        className={`cal-day ${sel?'sel':''} ${inRange?'in-range':''} ${sameDay(d,today)?'today':''}`}
                        aria-label={fmt(d)} aria-pressed={sel}>{i+1}</button>
                    );
                  })}
                </div>
                <p className="cal-hint">
                  {checkIn&&checkOut?`${fmt(checkIn)} → ${fmt(checkOut)} · ${nights} night${nights>1?'s':''}`
                    :checkIn?`Check-in ${fmt(checkIn)} — now pick check-out`
                    :'No dates picked yet'}
                </p>
              </div>
              {errors.dates && <p className="field-error"><Icon d={icons.x} size={14}/>{errors.dates}</p>}
            </div></Reveal>

            <Reveal><div className="panel">
              <h3>3 · Guests &amp; offer</h3>
              <p className="panel-sub">Extra guests beyond two add {inr(1500)} per night (demo).</p>
              <div className="steppers">
                <Stepper label="Adults" sub="Age 13+" val={adults} set={setAdults} min={1} max={6}/>
                <Stepper label="Children" sub="Age 0–12" val={children} set={setChildren} min={0} max={4}/>
              </div>
              <div className="field" style={{marginTop:22,marginBottom:0}}>
                <label htmlFor="offer-code">Demo offer code</label>
                <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
                  <input id="offer-code" className="input" style={{flex:'1 1 200px',textTransform:'uppercase'}} value={code}
                    onChange={e=>setCode(e.target.value.toUpperCase())} placeholder="e.g. AURELIA3" autoComplete="off"/>
                  <button className="btn btn-outline" onClick={applyCode}>Apply</button>
                </div>
                {codeMsg && <p style={{marginTop:10,fontSize:'.9rem',color:discountPct?'var(--emerald2)':'#b03a2e',fontWeight:600}}>{codeMsg}</p>}
                <p style={{marginTop:10,fontSize:'.85rem',color:'var(--muted)'}}>
                  Demo codes: {offers.map(o=>o.code).join(' · ')} — <Link href="/offers" style={{color:'var(--emerald2)',fontWeight:700}}>see offers</Link>
                </p>
              </div>
            </div></Reveal>

            <Reveal><div className="panel">
              <h3>4 · Your details</h3>
              <p className="panel-sub">Demo form — nothing is sent or stored anywhere.</p>
              <div className="field">
                <label htmlFor="guest-name">Full name</label>
                <input id="guest-name" className={`input ${errors.name?'err':''}`} value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" autoComplete="name"/>
                {errors.name && <p className="field-error"><Icon d={icons.x} size={14}/>{errors.name}</p>}
              </div>
              <div className="field">
                <label htmlFor="guest-phone">WhatsApp number</label>
                <input id="guest-phone" className={`input ${errors.phone?'err':''}`} value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 ..." inputMode="tel" autoComplete="tel"/>
                {errors.phone && <p className="field-error"><Icon d={icons.x} size={14}/>{errors.phone}</p>}
              </div>
              <div className="field">
                <label htmlFor="guest-email">Email (optional)</label>
                <input id="guest-email" className={`input ${errors.email?'err':''}`} value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" inputMode="email" autoComplete="email"/>
                {errors.email && <p className="field-error"><Icon d={icons.x} size={14}/>{errors.email}</p>}
              </div>
              <div className="field" style={{marginBottom:0}}>
                <label htmlFor="guest-notes">Special requests (optional)</label>
                <textarea id="guest-notes" className="input" rows={3} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="High floor, early check-in, flowers in the room…"/>
              </div>
            </div></Reveal>
          </div>

          <Reveal delay={120}>
            <aside className="summary" aria-label="Price estimate">
              <span className="demo-tag">Live Demo Estimate</span>
              <h3 style={{marginTop:14}}>{room.name}</h3>
              <p style={{color:'rgba(247,242,231,.72)',fontSize:'.92rem'}}>{room.type} · {room.view} · {room.size} m²</p>
              <div className="sum-rows">
                <div className="sum-row"><span>Check-in</span><b>{fmt(checkIn)}</b></div>
                <div className="sum-row"><span>Check-out</span><b>{fmt(checkOut)}</b></div>
                <div className="sum-row"><span>Guests</span><b>{adults} adult{adults>1?'s':''}{children?` · ${children} child${children>1?'ren':''}`:''}</b></div>
                <div className="sum-row"><span>{inr(room.price)} × {nights} night{nights===1?'':'s'}</span><b>{nights?inr(roomTotal):'Pick dates'}</b></div>
                {guestFee>0 && <div className="sum-row"><span>Extra guests ({extraGuests})</span><b>{inr(guestFee)}</b></div>}
                {discount>0 && <div className="sum-row"><span>Offer {code} (−{discountPct}%)</span><b style={{color:'var(--gold2)'}}>−{inr(discount)}</b></div>}
                <div className="sum-row"><span>Taxes (12% demo)</span><b>{nights?inr(taxes):'—'}</b></div>
              </div>
              <div className="sum-total"><span>Total estimate</span><b>{nights?inr(total):'—'}</b></div>
              <button className="btn btn-gold" onClick={submit}>Request Reservation <Icon d={icons.arrow} size={16}/></button>
              <p className="summary-note">Demo only — no real booking, payment or WhatsApp message is sent.</p>
            </aside>
          </Reveal>
        </div>
      </section>

      <div className={`modal ${success?'show':''}`} role="dialog" aria-modal="true" aria-label="Reservation request received">
        {success && (
          <div className="modal-card">
            <div className="modal-check"><Icon d={icons.check} size={38}/></div>
            <h3>The evening is yours, {name.trim().split(' ')[0]}</h3>
            <p>Your demo reservation request is ready. In a live resort, this is where our team would confirm on WhatsApp.</p>
            <div className="modal-rows">
              <div className="sum-row"><span>Stay</span><b>{room.name}</b></div>
              <div className="sum-row"><span>Dates</span><b>{fmt(checkIn)} → {fmt(checkOut)}</b></div>
              <div className="sum-row"><span>Nights · Guests</span><b>{nights} · {adults+children}</b></div>
              <div className="sum-row"><span>Demo estimate</span><b>{inr(total)}</b></div>
            </div>
            <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
              <button className="btn btn-emerald" onClick={()=>setSuccess(false)}>Done</button>
              <Link href="/gallery" className="btn btn-outline" onClick={()=>setSuccess(false)}>View Gallery</Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function ReservePage(){
  return <Suspense fallback={<PageHero kicker="Contact & Reserve" title="Reserve your golden evening" sub="Loading the booking calendar…"/>}><ReserveInner/></Suspense>;
}
