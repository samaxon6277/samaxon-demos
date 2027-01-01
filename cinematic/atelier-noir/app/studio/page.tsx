'use client';
import {Suspense} from 'react';
import {useSearchParams} from 'next/navigation';
import Configurator from '@/components/Configurator';
function Inner(){
 const q=useSearchParams();
 return <Configurator initial={{garment:q.get('garment')||undefined,color:q.get('color')||undefined,pattern:q.get('pattern')||undefined}}/>;
}
export default function Studio(){
 return <>
  <div className="page-hero"><p className="eyebrow">3D Studio</p>
   <h1>Your garment, your rules.</h1>
   <p>Drag to rotate a full 360°. Change the garment, colour, fabric, pattern and accessories — the cloth, light and estimate respond instantly.</p></div>
  <section className="section" style={{paddingTop:'1.5rem'}}>
   <Suspense fallback={<p className="muted">Preparing the atelier…</p>}><Inner/></Suspense>
  </section>
 </>;
}
