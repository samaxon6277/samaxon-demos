'use client';
import { useEffect, useRef } from 'react';

/* Real AI hotel imagery — stills taken from the walkthrough film itself.
   No code-drawn palace/items anywhere. Frame numbers from the old data map
   onto the film stills so early scenes show the lobby, late ones the suite. */
const STILLS = ['/film/still-0.4.jpg','/film/still-1.6.jpg','/film/still-2.8.jpg','/film/still-4.0.jpg','/film/still-5.2.jpg','/film/still-6.4.jpg','/film/still-7.6.jpg'];
const SCENE_FRAMES: Record<string, number[]> = {
  resort:[6,18,30], lobby:[10,18,24,32], pool:[14,22,28], fountain:[16,26,34],
  villa:[84,92,96], terrace:[80,88,94], dining:[18,26,32], cafe:[12,20,28], night:[44,56,68],
};
export function ArtScene({scene='resort', title='', frame}:{scene?:string;hue?:string;title?:string;frame?:number}){
  const list = SCENE_FRAMES[scene] || SCENE_FRAMES.resort;
  const hash = [...title].reduce((a,c)=>a+c.charCodeAt(0),0);
  const n = frame ?? list[hash % list.length];
  const src = STILLS[Math.min(STILLS.length-1, Math.max(0, Math.round(n/16)))];
  return (
    <img className="art-svg art-photo" src={src} alt={title ? `${title} — Emerald Aurelia luxury hotel` : 'Emerald Aurelia luxury hotel interior'} loading="lazy" />
  );
}

export function Tilt({children, className=''}:{children:React.ReactNode; className?:string}){
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el = ref.current; if(!el) return;
    if(window.matchMedia('(hover: none)').matches) return;
    const move=(e:MouseEvent)=>{
      const r=el.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-0.5, y=(e.clientY-r.top)/r.height-0.5;
      el.style.transform=`perspective(900px) rotateY(${x*9}deg) rotateX(${-y*9}deg) translateY(-4px)`;
    };
    const leave=()=>{ el.style.transform='perspective(900px) rotateY(0) rotateX(0)'; };
    el.addEventListener('mousemove',move); el.addEventListener('mouseleave',leave);
    return ()=>{ el.removeEventListener('mousemove',move); el.removeEventListener('mouseleave',leave); };
  },[]);
  return <div ref={ref} className={`tilt ${className}`}>{children}</div>;
}

export function Reveal({children, delay=0, className=''}:{children:React.ReactNode; delay?:number; className?:string}){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    const io=new IntersectionObserver(([e])=>{ if(e.isIntersecting){ el.classList.add('in'); io.disconnect(); } },{threshold:0.14});
    io.observe(el); return ()=>io.disconnect();
  },[]);
  return <div ref={ref} className={`reveal ${className}`} style={{transitionDelay:`${delay}ms`}}>{children}</div>;
}

export const Icon = ({d, size=20}:{d:string; size?:number})=>(
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>
);
export const icons = {
  star:'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z',
  bed:'M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M3 21v-3M21 21v-3M6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3',
  users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  area:'M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M16 21h3a2 2 0 0 0 2-2v-3M8 21H5a2 2 0 0 1-2-2v-3',
  eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  arrow:'M5 12h14M13 6l6 6-6 6',
  check:'M20 6L9 17l-5-5',
  x:'M18 6L6 18M6 6l12 12',
  cal:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4',
  phone:'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z',
  mail:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6',
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  spark:'M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8',
  leaf:'M11 20A7 7 0 0 1 4 13c0-5 4-9 10-9 3 0 6 1 6 1s0 4-1 7c-1.5 4.5-4.5 8-8 8zM4 21c4-6 8-9 12-11',
};
