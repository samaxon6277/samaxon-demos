import Link from 'next/link';
import {FABRICS} from '@/lib/data';
export default function Fabrics(){
 return <>
  <div className="page-hero"><p className="eyebrow">Fabric Gallery</p>
   <h1>Cloth first. Everything else follows.</h1>
   <p>Six house fabrics, each chosen for how it moves in light. Pick one and it loads into the 3D Studio with its weave already on the garment.</p></div>
  <section className="section" style={{paddingTop:'1.5rem'}}><div className="grid3">
   {FABRICS.map(f=><article className="card" key={f.id}>
     <div className="card-visual" style={{background:f.grad}}><span>{f.name}</span></div>
     <div className="card-body"><p>{f.desc}</p>
      <div className="spec-row"><span>{f.gsm}</span><span>Price factor ×{f.mult.toFixed(2)}</span></div>
      <div className="card-meta"><span className="muted">Demo fabric</span>
       <Link className="card-link" href={`/studio?pattern=${f.pattern}`}>Try in 3D Studio →</Link></div>
     </div></article>)}
  </div></section>
 </>;
}
