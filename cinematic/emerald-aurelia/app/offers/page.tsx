'use client';
import Link from 'next/link';
import { useState } from 'react';
import { offers } from '@/lib/data';
import { Tilt, Reveal, Icon, icons } from '@/components/ui';
import { PageHero } from '@/components/Chrome';

export default function OffersPage(){
  const [copied,setCopied]=useState('');
  const copy=async(code:string)=>{
    try{ await navigator.clipboard.writeText(code); }catch{}
    setCopied(code);
    setTimeout(()=>setCopied(''),2200);
  };
  return (
    <>
      <PageHero kicker="Offers · Demo" title="Golden reasons to stay longer" sub="Demo offers for this concept resort — tap a code to copy it, then use it while reserving to see the estimate change."/>
      <section className="section">
        <div className="grid grid-2">
          {offers.map((o,i)=>(
            <Reveal key={o.code} delay={(i%2)*110}>
              <Tilt><article className="offer-card">
                <span className="demo-tag">Demo Offer</span>
                <div className="offer-off" style={{marginTop:16}}>{o.off}</div>
                <h3>{o.name}</h3>
                <p>{o.desc}</p>
                <div style={{display:'flex',gap:14,flexWrap:'wrap',alignItems:'center',position:'relative',zIndex:1}}>
                  <button className="offer-code" onClick={()=>copy(o.code)} aria-label={`Copy code ${o.code}`}>
                    {copied===o.code ? <><Icon d={icons.check} size={16}/> COPIED</> : o.code}
                  </button>
                  <Link href={`/reserve?offer=${o.code}`} className="btn btn-gold btn-sm">Use This Offer</Link>
                </div>
              </article></Tilt>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p style={{textAlign:'center',marginTop:48,color:'var(--muted)',maxWidth:640,marginLeft:'auto',marginRight:'auto'}}>
            Demo terms: offers apply to the live estimate on the reserve page only. No real booking or payment happens on this demo website.
          </p>
        </Reveal>
      </section>
    </>
  );
}
