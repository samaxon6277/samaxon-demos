'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll(){
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration:1.2, smoothWheel:true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time:number)=> lenis.raf(time*1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as any).__lenis = lenis;
    return ()=>{ gsap.ticker.remove(tick); lenis.destroy(); };
  },[]);
  return null;
}
export function lockScroll(lock:boolean){
  const lenis=(window as any).__lenis;
  if(lock){ lenis?.stop(); document.body.style.overflow='hidden'; }
  else { lenis?.start(); document.body.style.overflow=''; }
}
