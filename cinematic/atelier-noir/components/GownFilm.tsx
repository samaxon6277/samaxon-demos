'use client';
import {useEffect,useRef} from 'react';

/* Scroll-controlled image sequence of the real designer gown film.
   Desktop: 80 frames 1280x720 WebP. Mobile: 40 portrait frames 480x720 WebP.
   Frames preload progressively; the canvas always draws the nearest loaded
   frame, and a lerp toward the scroll target keeps forward AND reverse
   scrubbing buttery (zero jhatka). */
const SETS={
 desktop:{dir:'/frames/gown-d',count:80},
 mobile:{dir:'/frames/gown-m',count:40},
};
const src=(dir:string,i:number)=>`${dir}/frame-${String(i+1).padStart(3,'0')}.webp`;

export default function GownFilm({progress}:{progress:React.RefObject<number>}){
 const canvasRef=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=canvasRef.current; if(!canvas) return;
  const ctx=canvas.getContext('2d'); if(!ctx) return;
  ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality='high';
  const mobile=window.matchMedia('(max-width:760px)').matches
    || (navigator as any).connection?.saveData===true;
  const {dir,count}=mobile?SETS.mobile:SETS.desktop;
  const imgs:(HTMLImageElement|null)[]=Array(count).fill(null);
  const loaded:boolean[]=Array(count).fill(false);
  let cur=0;              // lerped progress 0..1
  let drawn=-1;           // last drawn frame index
  let raf=0, alive=true;

  const resize=()=>{
   const dpr=Math.min(window.devicePixelRatio||1, mobile?1.5:1.75);
   const w=canvas.clientWidth, h=canvas.clientHeight;
   canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
   drawn=-1;
  };
  const nearest=(want:number)=>{
   if(loaded[want]) return want;
   for(let d=1;d<count;d++){
    if(want-d>=0&&loaded[want-d]) return want-d;
    if(want+d<count&&loaded[want+d]) return want+d;
   }
   return -1;
  };
  const draw=(idx:number)=>{
   const img=imgs[idx]; if(!img) return;
   const cw=canvas.width, ch=canvas.height;
   const s=Math.min(cw/img.naturalWidth, ch/img.naturalHeight); /* contain: whole gown, no crop */
   ctx.fillStyle='#0a0510'; ctx.fillRect(0,0,cw,ch);
   const w=img.naturalWidth*s, h=img.naturalHeight*s;
   ctx.drawImage(img,(cw-w)/2,(ch-h)/2,w,h);
   drawn=idx;
  };
  const tick=()=>{
   if(!alive) return;
   const target=Math.min(1,Math.max(0,progress.current??0));
   cur+=(target-cur)*0.14;
   if(Math.abs(target-cur)<0.0004) cur=target;
   const want=Math.round(cur*(count-1));
   const idx=nearest(want);
   if(idx>=0&&idx!==drawn) draw(idx);
   raf=requestAnimationFrame(tick);
  };

  /* Progressive preload: first frame first, then the rest in small
     parallel batches so scrolling early still finds nearby frames. */
  let next=0;
  const loadOne=(i:number)=>new Promise<void>(res=>{
   const img=new Image();
   img.decoding='async';
   img.onload=()=>{imgs[i]=img;loaded[i]=true;res();};
   img.onerror=()=>res();
   img.src=src(dir,i);
  });
  (async()=>{
   await loadOne(0);
   const workers=Array.from({length:6},async()=>{
    while(alive&&next<count){const i=++next; if(i<count) await loadOne(i);}
   });
   await Promise.all(workers);
  })();

  resize();
  window.addEventListener('resize',resize);
  raf=requestAnimationFrame(tick);
  return()=>{alive=false;cancelAnimationFrame(raf);window.removeEventListener('resize',resize);};
 },[progress]);
 return <canvas ref={canvasRef} className="gown-canvas" aria-label="Designer evening gown, camera orbiting as you scroll" role="img"/>;
}
