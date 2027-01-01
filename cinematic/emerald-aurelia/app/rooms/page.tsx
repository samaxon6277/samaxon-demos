'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { rooms, inr } from '@/lib/data';
import { ArtScene, Tilt, Reveal, Icon, icons } from '@/components/ui';
import { PageHero } from '@/components/Chrome';

const FILTERS=['All','Room','Suite','Villa'];
const SORTS=[
  {id:'featured',label:'Featured first'},
  {id:'low',label:'Price · low to high'},
  {id:'high',label:'Price · high to low'},
  {id:'size',label:'Largest first'},
  {id:'guests',label:'Most guests'},
];

export default function RoomsPage(){
  const [filter,setFilter]=useState('All');
  const [sort,setSort]=useState('featured');
  const [sortOpen,setSortOpen]=useState(false);
  const sortRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const on=(e:MouseEvent)=>{ if(sortRef.current && !sortRef.current.contains(e.target as Node)) setSortOpen(false); };
    document.addEventListener('mousedown',on);
    return ()=>document.removeEventListener('mousedown',on);
  },[]);
  const list=useMemo(()=>{
    let l=rooms.filter(r=>filter==='All'||r.type===filter);
    if(sort==='low') l=[...l].sort((a,b)=>a.price-b.price);
    if(sort==='high') l=[...l].sort((a,b)=>b.price-a.price);
    if(sort==='size') l=[...l].sort((a,b)=>b.size-a.size);
    if(sort==='guests') l=[...l].sort((a,b)=>b.guests-a.guests);
    return l;
  },[filter,sort]);
  return (
    <>
      <PageHero kicker="Rooms & Suites · Demo Prices" title="Sleep inside the painting" sub="Six ways to stay at Emerald Aurelia — filter by type, sort your way, and reserve with a live price estimate."/>
      <section className="section">
        <div className="filters" role="group" aria-label="Filter rooms">
          {FILTERS.map(f=>(
            <button key={f} className={`chip ${filter===f?'on':''}`} onClick={()=>setFilter(f)} aria-pressed={filter===f}>
              {f==='All'?'All Stays':f+'s'} · {f==='All'?rooms.length:rooms.filter(r=>r.type===f).length}
            </button>
          ))}
          <div className="spacer"/>
          <div className="sort-wrap" ref={sortRef}>
            <button className="sort-btn" onClick={()=>setSortOpen(!sortOpen)} aria-expanded={sortOpen}>
              {SORTS.find(s=>s.id===sort)?.label}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" style={{transform:sortOpen?'rotate(180deg)':'none',transition:'transform .3s'}}><path d="M6 9l6 6 6-6"/></svg>
            </button>
            <div className={`sort-menu ${sortOpen?'show':''}`} role="listbox">
              {SORTS.map(s=>(
                <button key={s.id} className={sort===s.id?'on':''} onClick={()=>{setSort(s.id);setSortOpen(false);}}>
                  {s.label}{sort===s.id && <Icon d={icons.check} size={16}/>}
                </button>
              ))}
            </div>
          </div>
        </div>
        {list.length===0 ? (
          <div className="empty-state"><h3>No stays in this category</h3><p>Try another filter above.</p></div>
        ) : (
          <div className="grid grid-3">
            {list.map((r,i)=>(
              <Reveal key={r.id} delay={(i%3)*100}>
                <Tilt><article className="card">
                  <div className="card-art"><ArtScene scene={r.type==='Villa'?'villa':r.type==='Suite'?'terrace':'lobby'} frame={r.frame} title={r.name}/>{r.tag && <span className="card-tag">{r.tag}</span>}</div>
                  <div className="card-body">
                    <span className="card-kind">{r.type} · {r.view}</span>
                    <h3>{r.name}</h3><p>{r.desc}</p>
                    <div className="meta-row">
                      <span><Icon d={icons.area} size={16}/>{r.size} m²</span>
                      <span><Icon d={icons.users} size={16}/>Up to {r.guests} guests</span>
                      <span><Icon d={icons.bed} size={16}/>{r.bed}</span>
                      <span><Icon d={icons.eye} size={16}/>{r.view}</span>
                    </div>
                    <div className="price-row">
                      <div className="price"><small>From · per night · demo</small><b>{inr(r.price)}</b></div>
                      <Link href={`/reserve?room=${r.id}`} className="btn btn-emerald btn-sm">Reserve</Link>
                    </div>
                  </div>
                </article></Tilt>
              </Reveal>
            ))}
          </div>
        )}
        <Reveal>
          <p style={{textAlign:'center',marginTop:48,color:'var(--muted)'}}>
            All demo prices include breakfast, pool &amp; garden access. Taxes calculated live on the reserve page.
          </p>
        </Reveal>
      </section>
    </>
  );
}
