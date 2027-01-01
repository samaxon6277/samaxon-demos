'use client';
import { useCallback, useEffect, useState } from 'react';
import { gallery } from '@/lib/data';
import { ArtScene, Reveal, Icon, icons } from '@/components/ui';
import { PageHero } from '@/components/Chrome';
import { lockScroll } from '@/components/SmoothScroll';

export default function GalleryPage(){
  const [open,setOpen]=useState<number|null>(null);
  const close=useCallback(()=>setOpen(null),[]);
  const step=useCallback((dir:number)=>setOpen(o=>o===null?o:(o+dir+gallery.length)%gallery.length),[]);
  useEffect(()=>{
    lockScroll(open!==null);
    const on=(e:KeyboardEvent)=>{
      if(open===null) return;
      if(e.key==='Escape') close();
      if(e.key==='ArrowRight') step(1);
      if(e.key==='ArrowLeft') step(-1);
    };
    window.addEventListener('keydown',on);
    return ()=>{ window.removeEventListener('keydown',on); lockScroll(false); };
  },[open,close,step]);
  const item=open!==null?gallery[open]:null;
  return (
    <>
      <PageHero kicker="Gallery" title="Moments in emerald & gold" sub="Procedural art scenes of the resort — no stock photos. Tap any frame to open it full-screen; the page behind stays locked."/>
      <section className="section">
        <div className="gallery-grid">
          {gallery.map((g,i)=>(
            <Reveal key={g.title} delay={(i%3)*100}>
              <button className="gallery-item" onClick={()=>setOpen(i)} aria-label={`Open ${g.title}`}>
                <ArtScene scene={g.scene} frame={g.frame} title={g.title}/>
                <span className="gallery-cap"><small>{g.kind}</small><b>{g.title}</b></span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>
      <div className={`lightbox ${item?'show':''}`} onClick={close} role="dialog" aria-modal="true" aria-label={item?.title||'Gallery image'}>
        {item && (
          <div className="lightbox-inner" onClick={e=>e.stopPropagation()}>
            <div className="lightbox-art"><ArtScene scene={item.scene} frame={item.frame} title={item.title}/></div>
            <div className="lightbox-bar">
              <div><small>{item.kind} · {(open??0)+1} / {gallery.length}</small><b>{item.title}</b></div>
              <div className="lb-btns">
                <button className="lb-btn" onClick={()=>step(-1)} aria-label="Previous image">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M15 5l-7 7 7 7"/></svg>
                </button>
                <button className="lb-btn" onClick={()=>step(1)} aria-label="Next image">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M9 5l7 7-7 7"/></svg>
                </button>
                <button className="lb-btn" onClick={close} aria-label="Close gallery"><Icon d={icons.x} size={20}/></button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
