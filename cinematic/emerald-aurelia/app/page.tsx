'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { rooms, dining, experiences, testimonials, inr } from '@/lib/data';
import { ArtScene, Tilt, Reveal, Icon, icons } from '@/components/ui';

const FilmSequence = dynamic(()=>import('@/components/FilmSequence'), { ssr:false });

function Loader(){
  const [pct,setPct]=useState(0);
  const [done,setDone]=useState(false);
  useEffect(()=>{
    let v=0;
    const iv=setInterval(()=>{
      v += Math.random()*16+7;
      if(v>=100){ v=100; clearInterval(iv); setTimeout(()=>setDone(true),420); }
      setPct(Math.floor(v));
    },130);
    return ()=>clearInterval(iv);
  },[]);
  const name='EMERALD AURELIA';
  return (
    <div className={`loader ${done?'done':''}`} aria-hidden={done}>
      <div className="loader-inner">
        <svg width="72" height="72" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 4 L42 20 L24 44 L6 20 Z" fill="none" stroke="#c6a15b" strokeWidth="1.6"/>
          <path d="M6 20 H42 M24 4 L16 20 L24 44 L32 20 Z" fill="none" stroke="#12805f" strokeWidth="1.2"/>
          <circle cx="24" cy="20" r="3" fill="#c6a15b"/>
        </svg>
        <div className="loader-name">{name.split('').map((c,i)=><span key={i} style={{animationDelay:`${i*55}ms`}}>{c===' '?'\u00A0':c}</span>)}</div>
        <div className="loader-sub">Luxury Hotel Resort</div>
        <div className="loader-bar"><i style={{width:`${pct}%`}}/></div>
        <div className="loader-pct">{pct}%</div>
      </div>
    </div>
  );
}

const fade=(p:number,a:number,b:number,c:number,d:number)=>{
  if(p<a||p>d) return 0;
  if(p<b) return (p-a)/(b-a);
  if(p>c) return 1-(p-c)/(d-c);
  return 1;
};

export default function Home(){
  const progress=useRef(0);
  const filmRef=useRef<HTMLElement>(null);
  const s1=useRef<HTMLDivElement>(null), s2=useRef<HTMLDivElement>(null), s3=useRef<HTMLDivElement>(null), s4=useRef<HTMLDivElement>(null);
  const barRef=useRef<HTMLElement>(null);
  const hintRef=useRef<HTMLDivElement>(null);
  const cRooms=useRef<HTMLElement>(null), cAcres=useRef<HTMLElement>(null), cRating=useRef<HTMLElement>(null);
  const [filmActive,setFilmActive]=useState(true);
  useEffect(()=>{
    const el=filmRef.current; if(!el) return;
    const io=new IntersectionObserver(([e])=>setFilmActive(e.isIntersecting),{rootMargin:'80px'});
    io.observe(el); return ()=>io.disconnect();
  },[]);

  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const apply=(p:number)=>{
      progress.current=p;
      const set=(el:HTMLDivElement|null,o:number,y=0)=>{ if(el){ el.style.opacity=String(o); el.style.transform=`translateY(${y}px)`; el.style.pointerEvents=o>0.6?'auto':'none'; } };
      set(s1.current, fade(p,-0.01,0.0,0.10,0.17), (1-fade(p,-0.01,0,0.10,0.17))*-34);
      set(s2.current, fade(p,0.22,0.29,0.42,0.48), (1-fade(p,0.22,0.29,0.42,0.48))*40);
      set(s3.current, fade(p,0.50,0.57,0.68,0.75), (1-fade(p,0.50,0.57,0.68,0.75))*40);
      set(s4.current, fade(p,0.76,0.84,1.01,1.02), (1-fade(p,0.76,0.84,1.01,1.02))*40);
      if(barRef.current) barRef.current.style.height=`${p*100}%`;
      if(hintRef.current) hintRef.current.style.opacity=p>0.04?'0':'1';
      const cp=Math.min(1,Math.max(0,(p-0.50)/0.09));
      const e=1-Math.pow(1-cp,3);
      if(cRooms.current) cRooms.current.textContent=String(Math.round(128*e));
      if(cAcres.current) cAcres.current.textContent=String(Math.round(40*e));
      if(cRating.current) cRating.current.textContent=(4.9*e).toFixed(1);
    };
    apply(0);
    const st=ScrollTrigger.create({
      trigger:filmRef.current, start:'top top', end:'bottom bottom', scrub:0.6,
      onUpdate:self=>apply(self.progress),
    });
    return ()=>st.kill();
  },[]);

  return (
    <>
      <Loader/>
      {/* ===== THE FILM ===== */}
      <section className="film" ref={filmRef} aria-label="Emerald Aurelia cinematic resort film">
        <div className="film-sticky">
          <div className="film-canvas"><FilmSequence progress={progress} active={filmActive}/></div>
          <div className="film-vignette"/>

          <div className="film-scene" ref={s1}>
            <p className="kicker">Luxury Hotel &amp; Resort · Demo</p>
            <h1>Step inside a<br/>palace of <em>light</em></h1>
            <p>A five-star luxury hotel walkthrough. Scroll — and walk with the camera from the grand chandelier lobby, down the marble corridor, into a sea-view suite.</p>
            <div className="film-cta">
              <Link href="/reserve" className="btn btn-gold">Reserve Your Stay <Icon d={icons.arrow} size={16}/></Link>
              <Link href="/rooms" className="btn btn-ghost">Explore Rooms</Link>
            </div>
          </div>

          <div className="film-scene side" ref={s2}>
            <p className="kicker">Scene Two · The Grand Lobby</p>
            <h2>Marble, gold &amp;<br/><em>chandeliers</em></h2>
            <p>The camera glides across polished marble under cascading chandeliers, past the concierge and palm courts. Scroll back and the walk rewinds, frame for frame.</p>
          </div>

          <div className="film-scene" ref={s3}>
            <p className="kicker">Scene Three · The Numbers <span className="demo-tag">Demo Values</span></p>
            <h2>Grand, yet <em>personal</em></h2>
            <div className="film-counters">
              <div className="counter"><b ref={cRooms}>0</b><span>Rooms &amp; Suites</span></div>
              <div className="counter"><b ref={cAcres}>0</b><span>Acres of Gardens</span></div>
              <div className="counter"><b ref={cRating}>0.0</b><span>Guest Rating · Demo</span></div>
            </div>
          </div>

          <div className="film-scene" ref={s4}>
            <p className="kicker">Scene Four · The Sea-View Suite</p>
            <h2>Your suite<br/>faces the <em>sea</em></h2>
            <p>Down the carpeted corridor, through the suite doors — a king bed, a chandelier, and the ocean filling the window wall.</p>
            <div className="film-cta">
              <Link href="/reserve" className="btn btn-gold">Check Availability <Icon d={icons.arrow} size={16}/></Link>
              <Link href="/experiences" className="btn btn-ghost">See Experiences</Link>
            </div>
          </div>

          <div className="scroll-hint" ref={hintRef}>Scroll the film</div>
          <div className="film-progress"><i ref={barRef} style={{height:'0%'}}/></div>
        </div>
      </section>

      {/* ===== SUITE DIORAMA ===== */}
      <section className="dark-band">
        <div className="section">
          <Reveal>
            <div className="section-head">
              <p className="kicker">Inside the Suite</p>
              <h2>The walk ends <em style={{color:'var(--gold2)'}}>at the ocean</em></h2>
              <p>The final frame of the hotel film — the sea-view suite exactly as the camera finds it at the end of the corridor.</p>
            </div>
          </Reveal>
          <Reveal delay={120}><figure className="suite-still"><picture><source media="(max-width: 768px)" srcSet="/film/mobile/048.webp" /><img src="/film/desktop/096.webp" alt="Emerald Aurelia sea-view luxury suite with king bed and ocean window" loading="lazy" /></picture><figcaption>Sea-view suite · final frame of the walkthrough film · demo</figcaption></figure></Reveal>
          <div className="suite-points">
            {[
              ['Ocean window wall','Floor-to-ceiling glass frames the sea; evenings arrive in amber, mornings in ivory.'],
              ['Chandelier lounge','Warm brass and crystal above the sitting corner, with the ocean as your only audience.'],
              ['A bed made for slow days','Emerald headboard, gold cushions and lamps that glow like the windows outside.'],
            ].map(([t,d],i)=>(
              <Reveal key={t} delay={i*110}><div className="suite-point"><b>{t}</b><p>{d}</p></div></Reveal>
            ))}
          </div>
          <div className="showcase-strip">
            {[
              [18,'Chandelier Hall','Cascading crystal over marble'],
              [30,'Lobby Lounge','Designer armchairs, brass & stone'],
              [52,'The Corridor','Patterned carpet, warm sconces'],
              [90,'King Suite','Ocean light, tailored bedding'],
            ].map(([f,t2,d2],i)=>(
              <Reveal key={t2 as string} delay={i*110}>
                <figure className="showcase-card">
                  <picture><source media="(max-width: 768px)" srcSet={`/film/mobile/${String(Math.ceil((f as number)/2)).padStart(3,'0')}.webp`} /><img src={`/film/desktop/${String(f).padStart(3,'0')}.webp`} alt={`${t2} — Emerald Aurelia luxury hotel interior`} loading="lazy" /></picture>
                  <figcaption><b>{t2}</b><span>{d2}</span></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ROOMS PREVIEW ===== */}
      <section className="section">
        <Reveal>
          <div className="section-head">
            <p className="kicker">Rooms &amp; Suites <span className="demo-tag">Demo Prices</span></p>
            <h2>Sleep inside the painting</h2>
            <p>From quiet garden rooms to the grand Aurelia Residence — every stay includes breakfast, pool access and the golden hour, free of charge.</p>
          </div>
        </Reveal>
        <div className="grid grid-3">
          {rooms.slice(0,3).map((r,i)=>(
            <Reveal key={r.id} delay={i*110}>
              <Tilt><article className="card">
                <div className="card-art"><ArtScene scene={r.type==='Villa'?'villa':'terrace'} frame={r.frame} title={r.name}/>{r.tag && <span className="card-tag">{r.tag}</span>}</div>
                <div className="card-body">
                  <span className="card-kind">{r.type} · {r.view}</span>
                  <h3>{r.name}</h3><p>{r.desc}</p>
                  <div className="meta-row">
                    <span><Icon d={icons.area} size={16}/>{r.size} m²</span>
                    <span><Icon d={icons.users} size={16}/>{r.guests} guests</span>
                    <span><Icon d={icons.bed} size={16}/>{r.bed}</span>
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
        <Reveal><div style={{textAlign:'center',marginTop:44}}><Link href="/rooms" className="btn btn-outline">View All Rooms &amp; Suites <Icon d={icons.arrow} size={16}/></Link></div></Reveal>
      </section>

      {/* ===== DINING + EXPERIENCES ===== */}
      <section style={{background:'linear-gradient(180deg,var(--ivory2),var(--ivory))'}}>
        <div className="section">
          <Reveal>
            <div className="section-head">
              <p className="kicker">Dining &amp; Experiences</p>
              <h2>Days that taste like evenings feel</h2>
              <p>Hover or tap — every card tilts in 3D. Four restaurants and a garden full of rituals, from dawn yoga to the star deck.</p>
            </div>
          </Reveal>
          <div className="grid grid-3">
            {[...dining.slice(0,2).map(d=>({name:d.name,kind:d.kind,desc:d.desc,frame:d.frame,scene:'dining',meta:d.time,href:'/dining'})),
              ...experiences.slice(0,1).map(e=>({name:e.name,kind:e.kind,desc:e.desc,frame:e.frame,scene:'fountain',meta:e.dur,href:'/experiences'})),
              ...dining.slice(2,3).map(d=>({name:d.name,kind:d.kind,desc:d.desc,frame:d.frame,scene:'night',meta:d.time,href:'/dining'})),
              ...experiences.slice(2,4).map(e=>({name:e.name,kind:e.kind,desc:e.desc,frame:e.frame,scene:'pool',meta:e.dur,href:'/experiences'})),
            ].map((c,i)=>(
              <Reveal key={c.name} delay={(i%3)*110}>
                <Tilt><article className="card">
                  <div className="card-art"><ArtScene scene={c.scene} frame={c.frame} title={c.name}/></div>
                  <div className="card-body">
                    <span className="card-kind">{c.kind}</span>
                    <h3>{c.name}</h3><p>{c.desc}</p>
                    <div className="price-row">
                      <span className="meta-row"><span><Icon d={icons.clock} size={16}/>{c.meta}</span></span>
                      <Link href={c.href} className="btn btn-outline btn-sm">Explore</Link>
                    </div>
                  </div>
                </article></Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section">
        <Reveal>
          <div className="section-head center">
            <p className="kicker">Guest Words <span className="demo-tag">Demo Testimonials</span></p>
            <h2>Evenings people carry home</h2>
          </div>
        </Reveal>
        <div className="grid grid-3">
          {testimonials.map((t,i)=>(
            <Reveal key={t.name} delay={i*110}>
              <Tilt><blockquote className="quote-card">
                <div className="stars">{Array.from({length:5},(_,s)=><Icon key={s} d={icons.star} size={17}/>)}</div>
                <p>{t.text}</p>
                <footer><b>{t.name}</b><span>{t.meta}</span></footer>
              </blockquote></Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-band">
        <Reveal>
          <p className="kicker">Your Evening Awaits</p>
          <h2>The pool is already <em>turning gold</em></h2>
          <p>Pick your dates and see a live price estimate — demo prices, real feeling.</p>
          <div className="film-cta">
            <Link href="/reserve" className="btn btn-gold">Reserve Your Stay <Icon d={icons.arrow} size={16}/></Link>
            <Link href="/offers" className="btn btn-ghost">See Demo Offers</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
