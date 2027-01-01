'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { rooms, dining, experiences, testimonials, inr } from '@/lib/data';
import { ArtScene, Tilt, Reveal, Icon, icons } from '@/components/ui';
import HeroVideo from '@/components/HeroVideo';

export default function Home(){
  const cRooms=useRef<HTMLElement>(null), cAcres=useRef<HTMLElement>(null), cRating=useRef<HTMLElement>(null);
  useEffect(()=>{
    // gentle count-up once, on arrival — no scroll scrubbing
    const t0=performance.now(), dur=1900;
    let raf=0;
    const tick=(t:number)=>{
      const p=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-p,3);
      if(cRooms.current) cRooms.current.textContent=String(Math.round(128*e));
      if(cAcres.current) cAcres.current.textContent=String(Math.round(40*e));
      if(cRating.current) cRating.current.textContent=(4.9*e).toFixed(1);
      if(p<1) raf=requestAnimationFrame(tick);
    };
    raf=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(raf);
  },[]);

  return (
    <>
      {/* ===== FULL-SCREEN FILM HERO ===== */}
      <section className="hero" aria-label="Emerald Aurelia luxury hotel film">
        <HeroVideo label="Walking through the Emerald Aurelia grand lobby to a sea-view suite" />
        <div className="hero-copy" data-hero-fade>
          <p className="kicker hero-in" style={{animationDelay:'.15s'}}>Luxury Hotel &amp; Resort · Demo</p>
          <h1 className="hero-in" style={{animationDelay:'.3s'}}>Step inside a palace of <em>light</em></h1>
          <p className="hero-sub hero-in" style={{animationDelay:'.5s'}}>A five-star walkthrough — from the grand chandelier lobby, down the marble corridor, into a sea-view suite.</p>
          <div className="film-cta hero-in" style={{animationDelay:'.68s'}}>
            <Link href="/reserve" className="btn btn-gold">Reserve Your Stay <Icon d={icons.arrow} size={16}/></Link>
            <Link href="/rooms" className="btn btn-ghost">Explore Rooms</Link>
          </div>
        </div>
        <div className="hero-stats" data-hero-fade>
          <div className="counter"><b ref={cRooms}>0</b><span>Rooms &amp; Suites</span></div>
          <div className="counter"><b ref={cAcres}>0</b><span>Acres of Gardens</span></div>
          <div className="counter"><b ref={cRating}>0.0</b><span>Guest Rating · Demo</span></div>
        </div>
        <div className="scroll-hint">Scroll</div>
      </section>

      <div className="page-body">
      {/* ===== SUITE DIORAMA ===== */}
      <section className="dark-band">
        <div className="section">
          <Reveal>
            <div className="section-head">
              <p className="kicker">Inside the Suite</p>
              <h2>The walk ends <em style={{color:'var(--gold2)'}}>at the ocean</em></h2>
              <p>The sea-view suite exactly as the camera finds it at the end of the corridor.</p>
            </div>
          </Reveal>
          <Reveal delay={120}><figure className="suite-still"><img src="/film/still-7.6.jpg" alt="Emerald Aurelia sea-view luxury suite with king bed and ocean window" loading="lazy" /><figcaption>Sea-view suite · from the walkthrough film · demo</figcaption></figure></Reveal>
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
              ['/film/still-1.6.jpg','Chandelier Hall','Cascading crystal over marble'],
              ['/film/still-2.8.jpg','Lobby Lounge','Designer armchairs, brass & stone'],
              ['/film/still-4.0.jpg','The Corridor','Patterned carpet, warm sconces'],
              ['/film/still-6.4.jpg','King Suite','Ocean light, tailored bedding'],
            ].map(([f,t2,d2],i)=>(
              <Reveal key={t2} delay={i*110}>
                <figure className="showcase-card">
                  <img src={f} alt={`${t2} — Emerald Aurelia luxury hotel interior`} loading="lazy" />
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
      </div>
    </>
  );
}
